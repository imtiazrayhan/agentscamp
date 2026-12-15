/**
 * Benchmark Study #2: Which Domains Do Claude, ChatGPT, and Perplexity Cite
 * for AI Engineering Queries?
 *
 * Runs 75 neutral, unbranded developer queries across 5 buckets on Claude,
 * OpenAI Responses (web_search), and Perplexity Agent API, then computes
 * deterministic citation metrics (zero LLM judging):
 *   - Top cited domains overall & per engine
 *   - Domain-category share by engine (official docs, GitHub, Reddit/forums,
 *     editorial tech sites, academic, video/social, vendor/other)
 *   - Pairwise cross-engine domain overlap (Jaccard index)
 *   - Per-bucket & per-intent citation concentration (top-10 domain share)
 *   - URL path depth breakdown (root vs docs vs blog/guides)
 *
 * Supports incremental checkpointing + `--resume`, `--dry-run` pipeline
 * validation (no API keys required), and `--analyze <raw.json>` to regenerate
 * reports/public JSON without re-spending API credits.
 *
 * Usage:
 *   npm run study:ai-citations -- --dry-run
 *   npm run study:ai-citations -- --limit 5
 *   npm run study:ai-citations
 *   npm run study:ai-citations -- --resume docs/benchmarks/ai-citation-study-2026-12.json
 *   npm run study:ai-citations -- --analyze docs/benchmarks/ai-citation-study-2026-12.json
 */
import fs from "node:fs";
import path from "node:path";
import Anthropic from "@anthropic-ai/sdk";

const CLAUDE_MODEL = "claude-opus-5-5";
const OPENAI_MODEL = "gpt-6.2-astra";
const PERPLEXITY_EFFORT = "fast";

const QUESTIONS_FILE = path.join(
  process.cwd(),
  "scripts",
  "ai-citation-study-questions.json",
);
const BENCH_DIR = path.join(process.cwd(), "docs", "benchmarks");
const PUBLIC_OUT = path.join(process.cwd(), "public", "data", "ai-citation-study.json");

type EngineName = "claude" | "openai" | "perplexity";
type DomainCategory =
  | "official_docs"
  | "github_code"
  | "community_forum"
  | "editorial_publication"
  | "academic_standards"
  | "video_social"
  | "vendor_or_other";

interface StudyQuestion {
  id: string;
  bucket: string;
  intent: string;
  query: string;
}

interface Usage {
  inputTokens: number;
  outputTokens: number;
  searches: number;
}

interface Answer {
  text: string;
  citedUrls: string[];
  retrievedUrls: string[];
  usage: Usage;
}

interface StudyResult {
  engine: EngineName;
  questionId: string;
  bucket: string;
  intent: string;
  query: string;
  citedUrls?: string[];
  retrievedUrls?: string[];
  usage?: Usage;
  answerChars?: number;
  error?: string;
}

interface RawStudyRun {
  study: string;
  startedAt: string;
  updatedAt: string;
  models: Record<EngineName, string>;
  questionCount: number;
  results: StudyResult[];
}

class AuthError extends Error {}

if (fs.existsSync(".env.local")) process.loadEnvFile(".env.local");
if (fs.existsSync(".env")) process.loadEnvFile(".env");

// ---------- CLI args ----------

const argv = process.argv.slice(2);
const flagVal = (name: string): string | undefined => {
  const i = argv.indexOf(name);
  return i !== -1 && argv[i + 1] && !argv[i + 1].startsWith("--")
    ? argv[i + 1]
    : undefined;
};

const DRY_RUN = argv.includes("--dry-run");
const RESUME_PATH = flagVal("--resume");
const ANALYZE_PATH = flagVal("--analyze");
const CUSTOM_OUT = flagVal("--out");
const LIMIT = flagVal("--limit") ? Number(flagVal("--limit")) : Infinity;
const ENGINE_FILTER = flagVal("--engines")
  ? new Set(
      flagVal("--engines")!
        .split(",")
        .map((s) => s.trim().toLowerCase()),
    )
  : null;

// ---------- deterministic helpers ----------

const uniq = <T>(xs: T[]) => [...new Set(xs)];

function parseUrlSafe(raw: string): URL | null {
  try {
    return new URL(raw);
  } catch {
    return null;
  }
}

function hostOf(raw: string): string {
  const u = parseUrlSafe(raw);
  return u ? u.hostname.toLowerCase().replace(/^www\./, "") : "";
}

/** Collapse docs.foo.com -> foo.com when computing root domain concentration. */
function registrableDomain(host: string): string {
  const parts = host.split(".").filter(Boolean);
  if (parts.length <= 2) return host;
  const multiTlds = new Set(["co.uk", "org.uk", "com.au", "co.jp", "github.io"]);
  const last2 = parts.slice(-2).join(".");
  if (multiTlds.has(last2) && parts.length >= 3) return parts.slice(-3).join(".");
  return last2;
}

const COMMUNITY_HOSTS = new Set([
  "reddit.com",
  "old.reddit.com",
  "news.ycombinator.com",
  "stackoverflow.com",
  "stackexchange.com",
  "serverfault.com",
  "dev.to",
  "hashnode.dev",
  "medium.com",
  "substack.com",
  "lobste.rs",
  "quora.com",
  "discord.com",
]);

const CODE_HOSTS = new Set([
  "github.com",
  "gist.github.com",
  "gitlab.com",
  "huggingface.co",
  "npmjs.com",
  "pypi.org",
  "crates.io",
]);

const ACADEMIC_HOSTS = new Set([
  "arxiv.org",
  "openreview.net",
  "aclanthology.org",
  "ieee.org",
  "acm.org",
  "w3.org",
  "ietf.org",
  "datatracker.ietf.org",
  "wikipedia.org",
  "en.wikipedia.org",
]);

const VIDEO_SOCIAL_HOSTS = new Set([
  "youtube.com",
  "youtu.be",
  "x.com",
  "twitter.com",
  "linkedin.com",
  "bsky.app",
]);

const EDITORIAL_HOSTS = new Set([
  "agentscamp.com",
  "simonwillison.net",
  "martinfowler.com",
  "latent.space",
  "pragmaticengineer.com",
  "newsletter.pragmaticengineer.com",
  "thenewstack.io",
  "infoq.com",
  "techcrunch.com",
  "arstechnica.com",
  "venturebeat.com",
  "zdnet.com",
  "towardsdatascience.com",
  "machinelearningmastery.com",
  "lilianweng.github.io",
  "huyenchip.com",
  "eugeneyan.com",
  "hamel.dev",
  "interconnects.ai",
  "artificialanalysis.ai",
  "epoch.ai",
  "smol.ai",
]);

const OFFICIAL_DOC_PREFIXES = [
  "docs.",
  "developer.",
  "developers.",
  "platform.",
  "api.",
  "learn.",
  "spec.",
  "modelcontextprotocol.io",
];

function classifyUrl(raw: string): DomainCategory {
  const u = parseUrlSafe(raw);
  if (!u) return "vendor_or_other";
  const host = u.hostname.toLowerCase().replace(/^www\./, "");
  const root = registrableDomain(host);
  const p = u.pathname.toLowerCase();

  if (CODE_HOSTS.has(host) || CODE_HOSTS.has(root)) return "github_code";
  if (COMMUNITY_HOSTS.has(host) || COMMUNITY_HOSTS.has(root) || host.endsWith(".substack.com")) {
    return "community_forum";
  }
  if (ACADEMIC_HOSTS.has(host) || ACADEMIC_HOSTS.has(root)) return "academic_standards";
  if (VIDEO_SOCIAL_HOSTS.has(host) || VIDEO_SOCIAL_HOSTS.has(root)) return "video_social";
  if (EDITORIAL_HOSTS.has(host) || EDITORIAL_HOSTS.has(root)) return "editorial_publication";
  if (
    OFFICIAL_DOC_PREFIXES.some((pre) => host.startsWith(pre) || host === pre) ||
    /^\/(docs|documentation|reference|api|spec|manual)(\/|$)/.test(p)
  ) {
    return "official_docs";
  }
  return "vendor_or_other";
}

function classifyPathType(raw: string): "root" | "docs" | "blog_guide" | "repo_issue" | "other" {
  const u = parseUrlSafe(raw);
  if (!u) return "other";
  const host = u.hostname.toLowerCase();
  const p = u.pathname.toLowerCase();
  if (p === "/" || p === "") return "root";
  if (host.includes("github.com") && /\/(issues|discussions|pull|blob|tree)\b/.test(p)) {
    return "repo_issue";
  }
  if (
    host.startsWith("docs.") ||
    host.startsWith("developer.") ||
    host.startsWith("developers.") ||
    /^\/(docs|documentation|reference|api|spec)(\/|$)/.test(p)
  ) {
    return "docs";
  }
  if (/\/(blog|guides|guide|articles|post|posts|comparisons|compare|tutorials|news)(\/|$)/.test(p)) {
    return "blog_guide";
  }
  return "other";
}

// ---------- engine adapters (mirrors scripts/ai-visibility.ts) ----------

async function askClaude(question: string): Promise<Answer> {
  const client = new Anthropic();
  const messages: Anthropic.Beta.BetaMessageParam[] = [
    { role: "user", content: question },
  ];
  const content: Anthropic.Beta.BetaContentBlock[] = [];
  const usage: Usage = { inputTokens: 0, outputTokens: 0, searches: 0 };

  for (let turn = 0; turn < 4; turn++) {
    let res: Anthropic.Beta.BetaMessage;
    try {
      res = await client.beta.messages.create({
        model: CLAUDE_MODEL,
        max_tokens: 4096,
        betas: ["server-side-fallback-2026-07-01"],
        fallbacks: "default",
        tools: [{ type: "web_search_20260209", name: "web_search", max_uses: 5 }],
        messages,
      });
    } catch (e) {
      if (
        e instanceof Anthropic.AuthenticationError ||
        e instanceof Anthropic.PermissionDeniedError
      ) {
        throw new AuthError(e.message);
      }
      throw e;
    }
    content.push(...res.content);
    usage.inputTokens += res.usage.input_tokens;
    usage.outputTokens += res.usage.output_tokens;
    usage.searches += res.usage.server_tool_use?.web_search_requests ?? 0;

    if (res.stop_reason === "refusal") {
      throw new Error(`refusal (${res.stop_details?.category ?? "none"})`);
    }
    if (res.stop_reason !== "pause_turn") break;
    messages.push({ role: "assistant", content: res.content });
  }

  let text = "";
  const cited: string[] = [];
  const retrieved: string[] = [];
  for (const block of content) {
    if (block.type === "text") {
      text += block.text;
      for (const c of block.citations ?? []) {
        if (c.type === "web_search_result_location") cited.push(c.url);
      }
    } else if (block.type === "web_search_tool_result" && Array.isArray(block.content)) {
      for (const r of block.content) retrieved.push(r.url);
    }
  }
  return { text, citedUrls: uniq(cited), retrievedUrls: uniq(retrieved), usage };
}

type ResponsesOutput = {
  output?: Array<{
    type: string;
    content?: Array<{
      type: string;
      text?: string;
      annotations?: Array<{ type: string; url?: string }>;
    }>;
    action?: { sources?: Array<{ url?: string }> };
    results?: Array<{ url?: string }>;
  }>;
  usage?: { input_tokens?: number; output_tokens?: number };
};

async function postResponses(
  url: string,
  key: string,
  body: unknown,
): Promise<Answer> {
  const res = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });
  if (res.status === 401 || res.status === 403) {
    throw new AuthError(`HTTP ${res.status}: ${await res.text()}`);
  }
  if (!res.ok) {
    throw new Error(`HTTP ${res.status}: ${(await res.text()).slice(0, 500)}`);
  }
  const json = (await res.json()) as ResponsesOutput;

  let text = "";
  const cited: string[] = [];
  const retrieved: string[] = [];
  let searches = 0;
  for (const item of json.output ?? []) {
    if (item.type === "message") {
      for (const part of item.content ?? []) {
        if (part.type !== "output_text") continue;
        text += part.text ?? "";
        for (const a of part.annotations ?? []) {
          if (a.type === "url_citation" && a.url) cited.push(a.url);
        }
      }
    } else if (item.type === "web_search_call") {
      searches++;
      for (const s of item.action?.sources ?? []) if (s.url) retrieved.push(s.url);
    } else if (item.type === "search_results") {
      searches++;
      for (const r of item.results ?? []) if (r.url) retrieved.push(r.url);
    }
  }
  return {
    text,
    citedUrls: uniq(cited),
    retrievedUrls: uniq(retrieved),
    usage: {
      inputTokens: json.usage?.input_tokens ?? 0,
      outputTokens: json.usage?.output_tokens ?? 0,
      searches,
    },
  };
}

const askOpenAI = (question: string) =>
  postResponses("https://api.openai.com/v1/responses", process.env.OPENAI_API_KEY!, {
    model: OPENAI_MODEL,
    tools: [{ type: "web_search" }],
    include: ["web_search_call.action.sources"],
    input: question,
  });

const askPerplexity = (question: string) =>
  postResponses("https://api.perplexity.ai/v1/agent", process.env.PERPLEXITY_API_KEY!, {
    effort: PERPLEXITY_EFFORT,
    input: question,
  });

const ENGINES: {
  name: EngineName;
  envVar: string;
  key: string | undefined;
  ask: (q: string) => Promise<Answer>;
}[] = [
  {
    name: "claude",
    envVar: "ANTHROPIC_API_KEY",
    key: process.env.ANTHROPIC_API_KEY || process.env.ANTHROPIC_AUTH_TOKEN,
    ask: askClaude,
  },
  {
    name: "openai",
    envVar: "OPENAI_API_KEY",
    key: process.env.OPENAI_API_KEY,
    ask: askOpenAI,
  },
  {
    name: "perplexity",
    envVar: "PERPLEXITY_API_KEY",
    key: process.env.PERPLEXITY_API_KEY,
    ask: askPerplexity,
  },
];

// ---------- deterministic analysis ----------

interface AnalysisReport {
  generatedAt: string;
  models: Record<EngineName, string>;
  totalAnswers: number;
  errorCount: number;
  totalUniqueCitations: number;
  perEngine: Record<
    string,
    {
      answers: number;
      errors: number;
      avgCitedUrlsPerAnswer: number;
      avgRetrievedUrlsPerAnswer: number;
      uniqueDomains: number;
      top10DomainSharePct: number;
      categorySharePct: Record<DomainCategory, number>;
      pathTypeSharePct: Record<string, number>;
      topDomains: { domain: string; citations: number; sharePct: number }[];
    }
  >;
  overallTopDomains: {
    domain: string;
    totalCitations: number;
    byEngine: Record<string, number>;
    sharePct: number;
  }[];
  pairwiseDomainJaccardPct: Record<string, number>;
  perBucketTopDomains: Record<
    string,
    { domain: string; citations: number }[]
  >;
}

function analyzeRun(run: RawStudyRun): AnalysisReport {
  const ok = run.results.filter((r) => !r.error);
  const errors = run.results.filter((r) => Boolean(r.error));
  const engineNames = uniq(run.results.map((r) => r.engine));

  const overallDomainCounts = new Map<string, number>();
  const overallDomainByEngine = new Map<string, Record<string, number>>();
  const engineDomainSets = new Map<string, Set<string>>();
  const bucketDomainCounts = new Map<string, Map<string, number>>();

  let totalCitations = 0;
  const perEngine: AnalysisReport["perEngine"] = {};

  for (const eng of engineNames) {
    const mine = ok.filter((r) => r.engine === eng);
    const mineErr = errors.filter((r) => r.engine === eng).length;
    const domCounts = new Map<string, number>();
    const catCounts: Record<DomainCategory, number> = {
      official_docs: 0,
      github_code: 0,
      community_forum: 0,
      editorial_publication: 0,
      academic_standards: 0,
      video_social: 0,
      vendor_or_other: 0,
    };
    const pathCounts: Record<string, number> = {
      root: 0,
      docs: 0,
      blog_guide: 0,
      repo_issue: 0,
      other: 0,
    };

    let citedSum = 0;
    let retrievedSum = 0;
    const domSet = new Set<string>();

    for (const r of mine) {
      const urls = uniq(r.citedUrls ?? []);
      citedSum += urls.length;
      retrievedSum += uniq(r.retrievedUrls ?? []).length;

      for (const u of urls) {
        const host = hostOf(u);
        if (!host) continue;
        const root = registrableDomain(host);
        totalCitations++;
        domSet.add(root);
        domCounts.set(root, (domCounts.get(root) ?? 0) + 1);
        overallDomainCounts.set(root, (overallDomainCounts.get(root) ?? 0) + 1);
        const byEng = overallDomainByEngine.get(root) ?? {};
        byEng[eng] = (byEng[eng] ?? 0) + 1;
        overallDomainByEngine.set(root, byEng);

        const cat = classifyUrl(u);
        catCounts[cat]++;
        const pt = classifyPathType(u);
        pathCounts[pt]++;

        const bMap = bucketDomainCounts.get(r.bucket) ?? new Map<string, number>();
        bMap.set(root, (bMap.get(root) ?? 0) + 1);
        bucketDomainCounts.set(r.bucket, bMap);
      }
    }

    engineDomainSets.set(eng, domSet);
    const sortedDomains = [...domCounts.entries()].sort((a, b) => b[1] - a[1]);
    const top10Sum = sortedDomains.slice(0, 10).reduce((s, [, n]) => s + n, 0);
    const pct = (n: number, denom: number) =>
      denom > 0 ? Number(((n / denom) * 100).toFixed(1)) : 0;

    perEngine[eng] = {
      answers: mine.length,
      errors: mineErr,
      avgCitedUrlsPerAnswer: mine.length
        ? Number((citedSum / mine.length).toFixed(2))
        : 0,
      avgRetrievedUrlsPerAnswer: mine.length
        ? Number((retrievedSum / mine.length).toFixed(2))
        : 0,
      uniqueDomains: domSet.size,
      top10DomainSharePct: pct(top10Sum, citedSum),
      categorySharePct: {
        official_docs: pct(catCounts.official_docs, citedSum),
        github_code: pct(catCounts.github_code, citedSum),
        community_forum: pct(catCounts.community_forum, citedSum),
        editorial_publication: pct(catCounts.editorial_publication, citedSum),
        academic_standards: pct(catCounts.academic_standards, citedSum),
        video_social: pct(catCounts.video_social, citedSum),
        vendor_or_other: pct(catCounts.vendor_or_other, citedSum),
      },
      pathTypeSharePct: Object.fromEntries(
        Object.entries(pathCounts).map(([k, v]) => [k, pct(v, citedSum)]),
      ),
      topDomains: sortedDomains.slice(0, 15).map(([domain, citations]) => ({
        domain,
        citations,
        sharePct: pct(citations, citedSum),
      })),
    };
  }

  const pairwiseDomainJaccardPct: Record<string, number> = {};
  for (let i = 0; i < engineNames.length; i++) {
    for (let j = i + 1; j < engineNames.length; j++) {
      const a = engineDomainSets.get(engineNames[i]) ?? new Set<string>();
      const b = engineDomainSets.get(engineNames[j]) ?? new Set<string>();
      let inter = 0;
      for (const x of a) if (b.has(x)) inter++;
      const union = new Set([...a, ...b]).size;
      pairwiseDomainJaccardPct[`${engineNames[i]}_vs_${engineNames[j]}`] =
        union > 0 ? Number(((inter / union) * 100).toFixed(1)) : 0;
    }
  }

  const overallTopDomains = [...overallDomainCounts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 30)
    .map(([domain, count]) => ({
      domain,
      totalCitations: count,
      byEngine: overallDomainByEngine.get(domain) ?? {},
      sharePct:
        totalCitations > 0
          ? Number(((count / totalCitations) * 100).toFixed(1))
          : 0,
    }));

  const perBucketTopDomains: AnalysisReport["perBucketTopDomains"] = {};
  for (const [bucket, map] of bucketDomainCounts.entries()) {
    perBucketTopDomains[bucket] = [...map.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 10)
      .map(([domain, citations]) => ({ domain, citations }));
  }

  return {
    generatedAt: new Date().toISOString(),
    models: run.models,
    totalAnswers: ok.length,
    errorCount: errors.length,
    totalUniqueCitations: totalCitations,
    perEngine,
    overallTopDomains,
    pairwiseDomainJaccardPct,
    perBucketTopDomains,
  };
}

function renderMarkdownSummary(report: AnalysisReport): string {
  const engines = Object.keys(report.perEngine);
  const lines: string[] = [
    "# AI Answer-Engine Citation Study — Summary Tables",
    "",
    `- Generated: ${report.generatedAt}`,
    `- Successful answers: ${report.totalAnswers} (errors: ${report.errorCount})`,
    `- Total URL citations counted: ${report.totalUniqueCitations}`,
    "",
    "## Per-Engine Summary",
    "",
    "| Engine | Answers | Avg Cited URLs | Unique Domains | Top-10 Concentration |",
    "| --- | ---: | ---: | ---: | ---: |",
  ];

  for (const eng of engines) {
    const e = report.perEngine[eng];
    lines.push(
      `| ${eng} | ${e.answers} | ${e.avgCitedUrlsPerAnswer} | ${e.uniqueDomains} | ${e.top10DomainSharePct}% |`,
    );
  }

  lines.push(
    "",
    "## Source Category Share by Engine (%)",
    "",
    `| Category | ${engines.join(" | ")} |`,
    `| --- | ${engines.map(() => "---:").join(" | ")} |`,
  );

  const cats: DomainCategory[] = [
    "official_docs",
    "github_code",
    "community_forum",
    "editorial_publication",
    "academic_standards",
    "video_social",
    "vendor_or_other",
  ];
  for (const cat of cats) {
    lines.push(
      `| ${cat} | ${engines.map((e) => `${report.perEngine[e].categorySharePct[cat]}%`).join(" | ")} |`,
    );
  }

  if (Object.keys(report.pairwiseDomainJaccardPct).length) {
    lines.push("", "## Cross-Engine Domain Overlap (Jaccard %)", "");
    for (const [pair, pct] of Object.entries(report.pairwiseDomainJaccardPct)) {
      lines.push(`- **${pair.replace(/_/g, " ")}**: ${pct}%`);
    }
  }

  lines.push(
    "",
    "## Top 20 Most-Cited Domains Overall",
    "",
    `| # | Domain | Total | Share | ${engines.join(" | ")} |`,
    `| ---: | --- | ---: | ---: | ${engines.map(() => "---:").join(" | ")} |`,
  );
  report.overallTopDomains.slice(0, 20).forEach((d, i) => {
    lines.push(
      `| ${i + 1} | \`${d.domain}\` | ${d.totalCitations} | ${d.sharePct}% | ${engines.map((e) => d.byEngine[e] ?? 0).join(" | ")} |`,
    );
  });

  return lines.join("\n") + "\n";
}

// ---------- validation & dry-run ----------

function loadAndValidateQuestions(): StudyQuestion[] {
  const rows = JSON.parse(fs.readFileSync(QUESTIONS_FILE, "utf8")) as StudyQuestion[];
  const seenIds = new Set<string>();
  const seenQueries = new Set<string>();
  const buckets = new Map<string, number>();

  for (const q of rows) {
    if (!q.id || !q.bucket || !q.intent || !q.query) {
      throw new Error(`Invalid question row: ${JSON.stringify(q)}`);
    }
    if (seenIds.has(q.id)) throw new Error(`Duplicate question id: ${q.id}`);
    seenIds.add(q.id);
    const norm = q.query.trim().toLowerCase();
    if (seenQueries.has(norm)) throw new Error(`Duplicate query: ${q.query}`);
    seenQueries.add(norm);
    if (/agentscamp/i.test(q.query)) {
      throw new Error(`Neutrality guard failed — branded query detected: ${q.query}`);
    }
    buckets.set(q.bucket, (buckets.get(q.bucket) ?? 0) + 1);
  }

  console.log(`Validated ${rows.length} neutral study queries across ${buckets.size} buckets:`);
  for (const [b, n] of buckets.entries()) {
    console.log(`  - ${b.padEnd(26)} ${n} queries`);
  }
  return rows.slice(0, LIMIT);
}

function runDryCheck(questions: StudyQuestion[]) {
  const smokeRun: RawStudyRun = {
    study: "AI Answer-Engine Citation Study (dry-run synthetic smoke test)",
    startedAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    models: {
      claude: CLAUDE_MODEL,
      openai: OPENAI_MODEL,
      perplexity: PERPLEXITY_EFFORT,
    },
    questionCount: questions.length,
    results: [
      {
        engine: "claude",
        questionId: questions[0].id,
        bucket: questions[0].bucket,
        intent: questions[0].intent,
        query: questions[0].query,
        citedUrls: [
          "https://docs.anthropic.com/en/docs/claude-code/overview",
          "https://github.com/anthropics/claude-code",
          "https://simonwillison.net/2026/Nov/12/mcp/",
        ],
        retrievedUrls: [
          "https://docs.anthropic.com/en/docs/claude-code/overview",
          "https://github.com/anthropics/claude-code",
        ],
      },
      {
        engine: "openai",
        questionId: questions[0].id,
        bucket: questions[0].bucket,
        intent: questions[0].intent,
        query: questions[0].query,
        citedUrls: [
          "https://docs.anthropic.com/en/docs/claude-code/overview",
          "https://www.reddit.com/r/ClaudeAI/comments/example/",
        ],
        retrievedUrls: ["https://www.reddit.com/r/ClaudeAI/comments/example/"],
      },
      {
        engine: "perplexity",
        questionId: questions[0].id,
        bucket: questions[0].bucket,
        intent: questions[0].intent,
        query: questions[0].query,
        citedUrls: [
          "https://github.com/anthropics/claude-code",
          "https://www.reddit.com/r/ClaudeAI/comments/example/",
          "https://arxiv.org/abs/2501.00001",
        ],
        retrievedUrls: ["https://arxiv.org/abs/2501.00001"],
      },
    ],
  };

  const report = analyzeRun(smokeRun);
  const md = renderMarkdownSummary(report);
  const configured = ENGINES.filter((e) => Boolean(e.key)).map((e) => e.name);
  const missing = ENGINES.filter((e) => !e.key).map((e) => `${e.name} (${e.envVar})`);

  console.log("\nDry-run pipeline check PASSED (synthetic fixture):");
  console.log(`  - Classified categories & Jaccard overlap: ${JSON.stringify(report.pairwiseDomainJaccardPct)}`);
  console.log(`  - Markdown summary rendered: ${md.split("\n").length} lines`);
  console.log(`  - Live call count at full scale: ${questions.length} queries × 3 engines = ${questions.length * 3} web-search calls`);
  console.log(`  - Configured API keys: ${configured.length ? configured.join(", ") : "none"}`);
  if (missing.length) console.log(`  - Missing keys (.env.local): ${missing.join(", ")}`);
}

// ---------- main ----------

async function main() {
  if (ANALYZE_PATH) {
    const raw = JSON.parse(fs.readFileSync(ANALYZE_PATH, "utf8")) as RawStudyRun;
    const report = analyzeRun(raw);
    const md = renderMarkdownSummary(report);
    const mdPath = ANALYZE_PATH.replace(/\.json$/, "-summary.md");
    fs.writeFileSync(mdPath, md);
    fs.mkdirSync(path.dirname(PUBLIC_OUT), { recursive: true });
    fs.writeFileSync(
      PUBLIC_OUT,
      JSON.stringify(
        {
          dataset: "AgentsCamp AI Answer-Engine Citation Study",
          license: "CC-BY-4.0",
          attribution:
            "AgentsCamp (https://agentscamp.com/guides/concepts/which-domains-ai-search-engines-cite)",
          ...report,
        },
        null,
        2,
      ) + "\n",
    );
    console.log(`Wrote ${mdPath} and ${path.relative(process.cwd(), PUBLIC_OUT)}`);
    return;
  }

  const questions = loadAndValidateQuestions();
  if (DRY_RUN) {
    runDryCheck(questions);
    return;
  }

  const active = ENGINES.filter(
    (e) => Boolean(e.key) && (!ENGINE_FILTER || ENGINE_FILTER.has(e.name)),
  );
  const skipped = ENGINES.filter(
    (e) => !e.key && (!ENGINE_FILTER || ENGINE_FILTER.has(e.name)),
  );
  for (const e of skipped) {
    console.warn(`[${e.name}] SKIPPED — ${e.envVar} is not set (.env.local).`);
  }
  if (!active.length) {
    console.error(
      "No active engines have API keys set. Add ANTHROPIC_API_KEY, OPENAI_API_KEY, and/or PERPLEXITY_API_KEY to .env.local, or run with --dry-run.",
    );
    process.exit(1);
  }

  const now = new Date();
  const ym = now.toISOString().slice(0, 7);
  fs.mkdirSync(BENCH_DIR, { recursive: true });
  const outPath = RESUME_PATH
    ? path.resolve(process.cwd(), RESUME_PATH)
    : CUSTOM_OUT
      ? path.resolve(process.cwd(), CUSTOM_OUT)
      : path.join(BENCH_DIR, `ai-citation-study-${ym}.json`);

  const run: RawStudyRun =
    RESUME_PATH && fs.existsSync(outPath)
      ? (JSON.parse(fs.readFileSync(outPath, "utf8")) as RawStudyRun)
      : {
          study: "Which Domains Do Claude, ChatGPT, and Perplexity Cite for AI Engineering Queries?",
          startedAt: now.toISOString(),
          updatedAt: now.toISOString(),
          models: {
            claude: CLAUDE_MODEL,
            openai: OPENAI_MODEL,
            perplexity: PERPLEXITY_EFFORT,
          },
          questionCount: questions.length,
          results: [],
        };

  const doneKeys = new Set(
    run.results
      .filter((r) => !r.error)
      .map((r) => `${r.engine}:${r.questionId}`),
  );

  const saveCheckpoint = () => {
    run.updatedAt = new Date().toISOString();
    fs.writeFileSync(outPath, JSON.stringify(run, null, 2) + "\n");
  };

  console.log(
    `\nRunning Study #2: ${questions.length} queries × ${active.map((e) => e.name).join(", ")} -> ${path.relative(process.cwd(), outPath)}`,
  );

  await Promise.all(
    active.map(async (engine) => {
      for (const q of questions) {
        const key = `${engine.name}:${q.id}`;
        if (doneKeys.has(key)) continue;
        try {
          const ans = await engine.ask(q.query);
          // Replace any previous failed attempt for this engine+question.
          run.results = run.results.filter(
            (r) => !(r.engine === engine.name && r.questionId === q.id),
          );
          run.results.push({
            engine: engine.name,
            questionId: q.id,
            bucket: q.bucket,
            intent: q.intent,
            query: q.query,
            citedUrls: ans.citedUrls,
            retrievedUrls: ans.retrievedUrls,
            usage: ans.usage,
            answerChars: ans.text.length,
          });
          doneKeys.add(key);
          saveCheckpoint();
          process.stdout.write(".");
        } catch (e) {
          const error = e instanceof Error ? e.message : String(e);
          run.results.push({
            engine: engine.name,
            questionId: q.id,
            bucket: q.bucket,
            intent: q.intent,
            query: q.query,
            error,
          });
          saveCheckpoint();
          process.stdout.write("x");
          if (e instanceof AuthError) {
            console.error(`\n[${engine.name}] auth failed — stopping engine: ${error.slice(0, 160)}`);
            break;
          }
        }
      }
    }),
  );

  console.log("\n");
  const report = analyzeRun(run);
  const mdPath = outPath.replace(/\.json$/, "-summary.md");
  fs.writeFileSync(mdPath, renderMarkdownSummary(report));

  if (report.totalAnswers >= questions.length) {
    fs.mkdirSync(path.dirname(PUBLIC_OUT), { recursive: true });
    fs.writeFileSync(
      PUBLIC_OUT,
      JSON.stringify(
        {
          dataset: "AgentsCamp AI Answer-Engine Citation Study",
          license: "CC-BY-4.0",
          attribution:
            "AgentsCamp (https://agentscamp.com/guides/concepts/which-domains-ai-search-engines-cite)",
          ...report,
        },
        null,
        2,
      ) + "\n",
    );
    console.log(`Published public dataset -> ${path.relative(process.cwd(), PUBLIC_OUT)}`);
  }

  console.log(`Wrote raw checkpoint -> ${path.relative(process.cwd(), outPath)}`);
  console.log(`Wrote Markdown tables -> ${path.relative(process.cwd(), mdPath)}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
