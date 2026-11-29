import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
import type { ContentTypeId } from "@/lib/content/types";
import { contentTypes } from "@/lib/content/registry";
import { site } from "@/lib/site";

/**
 * Runtime query engine for `/.well-known/search`.
 *
 * Intentionally decoupled from `@/lib/content/index` (which reads `src/content/`
 * via gray-matter + zod) so Vercel's output file tracer only bundles the single
 * prebuilt gzipped index (`data/agent-search-index.json.gz`) into the serverless
 * route handler.
 */

export const AGENT_INDEX_REL_PATH = path.join("data", "agent-search-index.json.gz");

export const VALID_CONTENT_TYPES = Object.keys(contentTypes) as ContentTypeId[];

export interface AgentSearchDoc {
  href: string;
  type: ContentTypeId;
  category: string;
  title: string;
  description: string;
  installCmd?: string;
}

export interface AgentSearchChunk {
  /** Index into `AgentSearchIndex.docs`. */
  d: number;
  /** Optional section heading for non-lead chunks. */
  h?: string;
  /** Clean Markdown snippet returned to the calling agent. */
  t: string;
  /** Total weighted token count for BM25 length normalization. */
  l: number;
}

export interface AgentSearchIndex {
  version: 1;
  generatedAt: string;
  avgChunkLen: number;
  docs: AgentSearchDoc[];
  chunks: AgentSearchChunk[];
  /** Inverted index: stemmed token -> delta-encoded flat pairs [chunkIdDelta, weightedTf, ...]. */
  postings: Record<string, number[]>;
}

export interface AgentSearchHit {
  score: number;
  rawScore: number;
  url: string;
  markdownUrl: string;
  href: string;
  type: ContentTypeId;
  typeLabel: string;
  category: string;
  title: string;
  section?: string;
  installCmd?: string;
  content: string;
}

export interface AgentSearchResponse {
  query: string;
  typeFilter?: ContentTypeId;
  totalMatches: number;
  results: AgentSearchHit[];
}

const STOPWORDS = new Set([
  "a", "an", "and", "are", "as", "at", "be", "but", "by", "can", "do", "does",
  "for", "from", "get", "has", "have", "how", "i", "if", "in", "into", "is",
  "it", "its", "just", "may", "me", "more", "my", "no", "not", "of", "on", "or",
  "our", "out", "so", "some", "than", "that", "the", "their", "them", "then",
  "there", "these", "they", "this", "to", "up", "us", "use", "using", "was",
  "we", "what", "when", "where", "which", "who", "why", "will", "with", "would",
  "you", "your",
]);

/** Deterministic light stemmer that preserves common tech terms (redis, postgres, nextjs). */
export function stemToken(raw: string): string {
  let w = raw;
  if (w.length <= 3) return w;
  if (w.length > 4 && w.endsWith("ies")) return w.slice(0, -3) + "y";
  if (w.length > 5 && /(?:sh|x|z|ss|tch)es$/.test(w)) return w.slice(0, -2);
  if (w.length > 3 && w.endsWith("s") && !/(?:ss|us|is|js|ts|os|gres)$/.test(w)) {
    w = w.slice(0, -1);
  }
  if (w.length > 5 && w.endsWith("ing")) {
    const base = w.slice(0, -3);
    // Undo doubled trailing consonant (e.g. "running" -> "run", "logging" -> "log")
    return base.length >= 3 && base[base.length - 1] === base[base.length - 2]
      ? base.slice(0, -1)
      : base;
  }
  if (w.length > 5 && w.endsWith("ed") && !w.endsWith("eed")) {
    const base = w.slice(0, -2);
    return base.length >= 3 && base[base.length - 1] === base[base.length - 2]
      ? base.slice(0, -1)
      : base;
  }
  return w;
}

/**
 * Tokenize text into normalized, lightly stemmed terms. Also folds dotted tech
 * names (`next.js` -> `nextjs`, `llms.txt` -> `llmstxt`) so dotted and joined
 * spellings match each other.
 */
export function tokenize(text: string, { dropStopwords = true } = {}): string[] {
  const lower = text.toLowerCase();
  const rawTokens = lower.split(/[^a-z0-9+#]+/).filter((t) => t.length > 0);

  // Also capture joined dotted tech identifiers (e.g. next.js, llms.txt, node.js)
  const dotted = lower.match(/[a-z0-9]+(?:\.[a-z0-9]+)+/g);
  if (dotted) {
    for (const d of dotted) {
      const joined = d.replaceAll(".", "");
      if (joined.length >= 3 && joined.length <= 32) rawTokens.push(joined);
    }
  }

  const kept: string[] = [];
  for (const tok of rawTokens) {
    if (tok.length > 40) continue;
    if (dropStopwords && STOPWORDS.has(tok)) continue;
    kept.push(stemToken(tok));
  }

  // Fallback if every token in a query was a stopword (e.g. "how to use")
  if (kept.length === 0 && dropStopwords && rawTokens.length > 0) {
    return rawTokens.filter((t) => t.length <= 40).map(stemToken);
  }
  return kept;
}

let _cachedIndex: AgentSearchIndex | null = null;
let _cachedVocab: string[] | null = null;

/** Load and cache the prebuilt gzipped index in module memory (one ~15ms gunzip per cold start). */
export function loadAgentSearchIndex(): AgentSearchIndex | null {
  if (_cachedIndex) return _cachedIndex;
  const fullPath = path.join(process.cwd(), AGENT_INDEX_REL_PATH);
  if (!fs.existsSync(fullPath)) return null;
  const gz = fs.readFileSync(fullPath);
  const parsed = JSON.parse(zlib.gunzipSync(gz).toString("utf8")) as AgentSearchIndex;
  _cachedIndex = parsed;
  _cachedVocab = Object.keys(parsed.postings);
  return _cachedIndex;
}

export function isValidContentType(value: string): value is ContentTypeId {
  return Object.prototype.hasOwnProperty.call(contentTypes, value);
}

const BM25_K1 = 1.2;
const BM25_B = 0.75;
const MAX_CHUNKS_PER_DOC = 2;

/**
 * Run BM25 chunk retrieval with exact-phrase boosting, prefix fallback for
 * out-of-vocabulary terms, optional type filtering, and per-doc diversity cap.
 */
export function searchAgentIndex(
  index: AgentSearchIndex,
  rawQuery: string,
  options?: { type?: ContentTypeId; limit?: number },
): AgentSearchResponse {
  const query = rawQuery.trim();
  const limit = Math.min(20, Math.max(1, options?.limit ?? 10));
  const typeFilter = options?.type;
  const queryTerms = Array.from(new Set(tokenize(query, { dropStopwords: true })));

  if (!query || queryTerms.length === 0) {
    return { query, typeFilter, totalMatches: 0, results: [] };
  }

  const N = index.chunks.length;
  const avgLen = index.avgChunkLen || 1;
  const vocab = _cachedVocab ?? Object.keys(index.postings);
  const scores = new Map<number, number>();
  const matchedTermsPerChunk = new Map<number, number>();

  const scorePostings = (postings: number[], weight: number, countMatch: boolean) => {
    const df = postings.length / 2;
    const idf = Math.log(1 + (N - df + 0.5) / (df + 0.5));
    let chunkId = 0;
    for (let i = 0; i < postings.length; i += 2) {
      chunkId += postings[i]!;
      const tf = postings[i + 1]!;
      const chunk = index.chunks[chunkId]!;
      if (typeFilter && index.docs[chunk.d]!.type !== typeFilter) continue;
      const denom = tf + BM25_K1 * (1 - BM25_B + BM25_B * (chunk.l / avgLen));
      const contrib = weight * idf * ((tf * (BM25_K1 + 1)) / denom);
      scores.set(chunkId, (scores.get(chunkId) ?? 0) + contrib);
      if (countMatch) {
        matchedTermsPerChunk.set(chunkId, (matchedTermsPerChunk.get(chunkId) ?? 0) + 1);
      }
    }
  };

  for (const term of queryTerms) {
    const exact = Object.prototype.hasOwnProperty.call(index.postings, term)
      ? index.postings[term]
      : undefined;
    if (exact) {
      scorePostings(exact, 1.0, true);
      continue;
    }
    // Prefix fallback for partial words or unindexed compounds (capped to stay <2ms)
    if (term.length >= 3) {
      let expansions = 0;
      for (const v of vocab) {
        if (v.startsWith(term)) {
          scorePostings(index.postings[v]!, 0.6, true);
          expansions++;
          if (expansions >= 12) break;
        }
      }
    }
  }

  if (scores.size === 0) {
    return { query, typeFilter, totalMatches: 0, results: [] };
  }

  // Multi-term coverage boost + title/slug alignment + exact phrase boost
  const normalizedPhrase = query.toLowerCase().replace(/\s+/g, " ");
  const hasPhrase = queryTerms.length >= 2 && normalizedPhrase.length >= 5;
  const querySlug = queryTerms.join("-");
  const titleTokenCache = new Map<number, Set<string>>();

  const getTitleTokens = (docId: number): Set<string> => {
    let set = titleTokenCache.get(docId);
    if (!set) {
      set = new Set(tokenize(index.docs[docId]!.title, { dropStopwords: true }));
      titleTokenCache.set(docId, set);
    }
    return set;
  };

  const ranked: { chunkId: number; rawScore: number }[] = [];
  for (const [chunkId, baseScore] of scores) {
    let s = baseScore;
    const chunk = index.chunks[chunkId]!;
    const doc = index.docs[chunk.d]!;

    if (queryTerms.length > 1) {
      const coverage = Math.min(1, (matchedTermsPerChunk.get(chunkId) ?? 1) / queryTerms.length);
      s *= 0.75 + 0.5 * coverage;
    }

    // Reward pages whose title or slug directly matches the query intent
    const titleTokens = getTitleTokens(chunk.d);
    let titleHits = 0;
    for (const term of queryTerms) {
      if (titleTokens.has(term)) titleHits++;
    }
    if (titleHits > 0) {
      s *= 1 + 0.25 * (titleHits / queryTerms.length);
    }
    const slug = doc.href.slice(doc.href.lastIndexOf("/") + 1);
    if (slug === querySlug) {
      s *= 1.25;
    }

    if (hasPhrase) {
      const titleLower = doc.title.toLowerCase();
      const headingLower = chunk.h?.toLowerCase() ?? "";
      if (titleLower.includes(normalizedPhrase) || headingLower.includes(normalizedPhrase)) {
        s *= 1.35;
      } else if (chunk.t.toLowerCase().includes(normalizedPhrase)) {
        s *= 1.15;
      }
    }
    ranked.push({ chunkId, rawScore: s });
  }

  ranked.sort((a, b) => b.rawScore - a.rawScore);

  const topRaw = ranked[0]?.rawScore ?? 0;
  // Drop low-relevance tail (anything below 18% of top score)
  const floor = topRaw * 0.18;
  const perDocCount = new Map<number, number>();
  const results: AgentSearchHit[] = [];

  for (const entry of ranked) {
    if (entry.rawScore < floor) break;
    const chunk = index.chunks[entry.chunkId]!;
    const seen = perDocCount.get(chunk.d) ?? 0;
    if (seen >= MAX_CHUNKS_PER_DOC) continue;
    perDocCount.set(chunk.d, seen + 1);

    const doc = index.docs[chunk.d]!;
    const url = `${site.url}${doc.href}`;
    results.push({
      score: topRaw > 0 ? Math.round((entry.rawScore / topRaw) * 1000) / 1000 : 0,
      rawScore: Math.round(entry.rawScore * 1000) / 1000,
      url,
      markdownUrl: `${url}.md`,
      href: doc.href,
      type: doc.type,
      typeLabel: contentTypes[doc.type].singular,
      category: doc.category,
      title: doc.title,
      section: chunk.h,
      installCmd: doc.installCmd,
      content: chunk.t,
    });

    if (results.length >= limit) break;
  }

  return {
    query,
    typeFilter,
    totalMatches: ranked.length,
    results,
  };
}

/** Format search results as clean Markdown matching Cloudflare's Search for Agents shape. */
export function formatAgentSearchMarkdown(res: AgentSearchResponse): string {
  const filterNote = res.typeFilter ? ` (type: ${res.typeFilter})` : "";
  const lines: string[] = [`# Search results for: ${JSON.stringify(res.query)}${filterNote}`, ""];

  if (res.results.length === 0) {
    lines.push(
      `No matching content found on ${site.name}.`,
      "",
      `- Try broader keywords or remove the \`type\` filter.`,
      `- Browse the site index: ${site.url}/llms.txt`,
      "",
    );
    return lines.join("\n");
  }

  lines.push(
    `Showing ${res.results.length} of ${res.totalMatches} matching chunks across ${site.name} (${site.url}).`,
    `Filter with \`&type=guide|tool|glossary|agent|skill|command\` and \`&limit=1..20\`. Fetch any full page as Markdown via its \`.md\` URL or \`Accept: text/markdown\`.`,
    "",
  );

  res.results.forEach((hit, idx) => {
    lines.push(`## ${hit.url} (score: ${hit.score.toFixed(3)})`, "");
    const meta = [
      `**Type:** ${hit.typeLabel}`,
      `**Title:** ${hit.title}`,
    ];
    if (hit.section) meta.push(`**Section:** ${hit.section}`);
    lines.push(meta.join(" | "));
    lines.push(`**Markdown:** ${hit.markdownUrl}`);
    if (hit.installCmd) lines.push(`**Install:** \`${hit.installCmd}\``);
    lines.push("", hit.content);
    if (idx < res.results.length - 1) lines.push("", "---", "");
  });

  lines.push("");
  return lines.join("\n");
}
