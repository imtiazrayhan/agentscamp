/**
 * Build-time content gate. Runs the REAL loaders (which zod-validate every
 * frontmatter), then checks cross-cutting invariants AND SEO/AEO/GEO hygiene so
 * quality is enforced at build time, not by a reviewer. Errors fail the build;
 * warnings are advisory. Because schemas are .strict() and this runs in
 * `prebuild`, every rule auto-applies to all current + future content.
 */
import { CALCULATORS, PUBLIC_DATA_ROUTES } from "../src/lib/calculators/data";
import { getCategories, getContentByType } from "../src/lib/content/index";
import {
  contentTypes,
  topics,
  topicBySlug,
  audiences,
} from "../src/lib/content/registry";
import { graphFor, siteGraph, collectionGraph } from "../src/lib/seo/jsonld";
import {
  prose,
  tierOf,
  daysOverdue,
  PRICE,
  AS_OF,
  VAGUE_AS_OF,
  MATURITY,
} from "../src/lib/content/freshness";
import {
  categoryCollection,
  topicCollection,
  audienceCollection,
  toolAlternativesCollection,
} from "../src/lib/seo/collections";
import { ALTERNATIVES_EDITORIAL } from "../src/lib/seo/alternatives-editorial";
import { HEADING_ALIASES } from "../src/lib/heading-aliases";
import {
  INDEXABLE_ALTERNATIVE_SLUGS,
  MIN_ALTERNATIVES_INDEXABLE,
} from "../src/lib/seo/indexability";
import { validateSponsorCampaigns } from "../src/lib/sponsors/schema";
import { unified } from "unified";
import remarkParse from "remark-parse";
import GithubSlugger from "github-slugger";
import { OG_ACCENT_INK, OG_SURFACE } from "../src/lib/palette";
import fs from "node:fs";
import path from "node:path";
import type {
  ContentItem,
  ContentTypeId,
  GuideItem,
  NewsItem,
  ToolItem,
} from "../src/lib/content/types";

let errors = 0;
let warnings = 0;
const err = (m: string) => {
  console.error("  ✗ " + m);
  errors++;
};
const warn = (m: string) => {
  console.warn("  ! " + m);
  warnings++;
};

const validTopics = new Set(topics.map((t) => t.slug));
const TODAY = new Date().toISOString().slice(0, 10);
const contentId = (item: ContentItem) => `${item.type}:${item.slug}`;

interface MarkdownNode {
  type: string;
  value?: string;
  url?: string;
  children?: MarkdownNode[];
}

function nodeText(node: MarkdownNode): string {
  if (node.type === "text" || node.type === "inlineCode") return node.value ?? "";
  return (node.children ?? []).map(nodeText).join("");
}

const markdownParser = unified().use(remarkParse);

function markdownLinksAndHeadings(body: string) {
  const tree = markdownParser.parse(body) as MarkdownNode;
  const links: { url: string; text: string }[] = [];
  const headings = new Set<string>();
  const linkedHeadings: string[] = [];
  const slugger = new GithubSlugger();
  const hasLink = (node: MarkdownNode): boolean =>
    node.type === "link" || (node.children ?? []).some(hasLink);
  const visit = (node: MarkdownNode) => {
    if (node.type === "link" && node.url) {
      links.push({ url: node.url, text: nodeText(node) });
    }
    if (node.type === "heading") {
      headings.add(slugger.slug(nodeText(node)));
      if (hasLink(node)) linkedHeadings.push(nodeText(node));
    }
    for (const child of node.children ?? []) visit(child);
  };
  visit(tree);
  return { links, headings, linkedHeadings };
}

function internalUrl(raw: string, from: string): URL | null {
  if (/^(mailto:|tel:|data:|javascript:)/i.test(raw) || raw.startsWith("//")) {
    return null;
  }
  const url = new URL(raw, `https://agentscamp.local${from}`);
  if (
    url.hostname !== "agentscamp.local" &&
    url.hostname !== "agentscamp.com"
  ) {
    return null;
  }
  return url;
}

/** Recursively collect defined (@type+@id) vs pure-reference (@id only) ids. */
function walkIds(node: unknown, defined: Set<string>, referenced: Set<string>) {
  if (Array.isArray(node)) {
    for (const n of node) walkIds(n, defined, referenced);
    return;
  }
  if (node && typeof node === "object") {
    const obj = node as Record<string, unknown>;
    const id = obj["@id"];
    if (typeof id === "string") {
      const keys = Object.keys(obj);
      if (obj["@type"]) defined.add(id);
      else if (keys.length === 1) referenced.add(id);
    }
    for (const k of Object.keys(obj)) walkIds(obj[k], defined, referenced);
  }
}

function checkClosedGraph(label: string, graph: unknown, siteIds: Set<string>) {
  const defined = new Set<string>(siteIds);
  const referenced = new Set<string>();
  walkIds(graph, defined, referenced);
  for (const ref of referenced) {
    if (!defined.has(ref)) err(`${label}: dangling @id reference ${ref}`);
  }
}

function run() {
  const groups: Record<string, ContentItem[]> = {};
  try {
    groups.agent = getContentByType("agent");
    groups.skill = getContentByType("skill");
    groups.guide = getContentByType("guide");
    groups.tool = getContentByType("tool");
    groups.command = getContentByType("command");
    groups.glossary = getContentByType("glossary");
    groups.news = getContentByType("news");
  } catch (e) {
    err((e as Error).message);
    return;
  }

  const all = Object.values(groups).flat();
  const ids = new Map<string, string>();

  for (const [type, items] of Object.entries(groups)) {
    const seen = new Set<string>();
    for (const item of items) {
      if (seen.has(item.slug)) err(`duplicate ${type} slug: ${item.slug}`);
      seen.add(item.slug);
      const id = contentId(item);
      if (ids.has(id)) err(`duplicate content ID: ${id}`);
      ids.set(id, item.href);
      if (!item.href || !item.href.startsWith("/"))
        err(`bad href for ${type}/${item.slug}: ${item.href}`);
    }
    console.log(`  ✓ ${type}: ${items.length}`);
  }

  // --- per-item SEO/AEO/GEO hygiene ---
  const NO_YEAR_SLUG_CUTOFF = "2026-12-13";
  for (const item of all) {
    const id = `${item.type}/${item.slug}`;

    // Owner rule (2026-12-13): keep new evergreen URL slugs timeless so pages
    // refresh in place year over year (titles/seoTitle may still carry a year;
    // legacy pre-cutoff slugs and chronological /news dispatches are exempt).
    if (
      item.type !== "news" &&
      item.date &&
      item.date >= NO_YEAR_SLUG_CUTOFF &&
      /(?:^|-)20\d{2}(?:-|$)/.test(item.slug)
    ) {
      err(
        `${id}: slug contains a year (keep new evergreen URL slugs timeless)`,
      );
    }

    // Description hygiene applies to the EDITORIAL types only. For
    // agent/skill/command the `description` is the installable artifact field
    // Claude Code uses for delegation (legitimately long); `seoDescription` is
    // the SEO escape hatch there.
    if (
      item.type === "guide" ||
      item.type === "tool" ||
      item.type === "glossary" ||
      item.type === "news"
    ) {
      const dlen = (item.seoDescription ?? item.description).length;
      if (dlen > 320) err(`${id}: description too long (${dlen} > 320)`);
      else if (dlen > 160)
        warn(`${id}: description ${dlen} chars (may truncate in SERP)`);
      else if (dlen < 70)
        warn(`${id}: description ${dlen} chars (thin for SERP)`);
    }

    // dates are required (backfilled for existing; author-supplied for new)
    if (!item.date) err(`${id}: missing a resolvable date`);
    if (item.date && item.date > TODAY) err(`${id}: date is in the future`);
    if (item.updated) {
      if (item.updated > TODAY) err(`${id}: updated is in the future`);
      if (item.date && item.updated < item.date)
        err(`${id}: updated (${item.updated}) precedes date (${item.date})`);
      if (item.date && item.updated === item.date)
        warn(`${id}: updated equals date (no revision recorded)`);
    }
    if (item.reviewed) {
      if (item.reviewed > TODAY) err(`${id}: reviewed is in the future`);
      if (item.updated && item.reviewed < item.updated)
        warn(`${id}: reviewed predates updated (edited without re-verifying)`);
    }

    // Perishable-claim hygiene. A price with no as-of date is the failure mode
    // the house rule exists to prevent, so new content can never carry one;
    // legacy offenders warn until the backfill batch clears them, after which
    // the GATE_DATE ternary below can go.
    if (item.type === "tool" || item.type === "guide") {
      const text = prose(item);
      if (PRICE.test(text) && !AS_OF.test(text)) {
        // Guides quote funding and valuations, which are dated events rather
        // than perishable prices, so they never escalate past a warning.
        (item.type === "tool" ? err : warn)(
          `${id}: dollar figure with no as-of date`,
        );
      } else if (VAGUE_AS_OF.test(text)) {
        warn(`${id}: as-of date has no month`);
      }
      if (MATURITY.test(text) && !AS_OF.test(text))
        warn(`${id}: undated beta/preview claim`);
    }

    // The scheduled refresh runner is local-only by owner rule, so this is the
    // one place a silently dead scheduler becomes visible: it fails the build.
    const overdue = daysOverdue(item, new Date(TODAY));
    if (tierOf(item) === "tier1" && overdue > 0) {
      const msg = `${id}: tier-1 page is ${overdue} day(s) past its refresh cadence`;
      if (overdue >= 90) err(msg);
      else if (overdue >= 45) warn(msg);
    }

    // topics must be part of the shared taxonomy
    for (const t of item.topics)
      if (!validTopics.has(t)) err(`${id}: unknown topic "${t}"`);

    // FAQ render-parity: entries must be non-empty (they render + are marked up)
    item.faq.forEach((f, i) => {
      if (!f.q.trim() || !f.a.trim()) err(`${id}: faq[${i}] has empty q/a`);
    });

    // answer-first summary should stay snippet-sized
    if (item.summary && item.summary.split(/\s+/).length > 70)
      warn(`${id}: summary is long (>70 words) for answer extraction`);

    // custom image must be a real path
    if (item.image && !/^(\/|https?:\/\/)/.test(item.image))
      warn(`${id}: image "${item.image}" is not an absolute path or URL`);
  }

  const markdown = new Map(
    all.map((item) => [item.href, markdownLinksAndHeadings(item.body ?? "")]),
  );

  // guide-specific
  for (const g of groups.guide as GuideItem[]) {
    g.howtoSteps.forEach((s, i) => {
      if (!s.name.trim() || !s.text.trim())
        err(`guide/${g.slug}: howtoSteps[${i}] has empty name/text`);
    });
    const sourceUrls = new Set(g.sources.map((source) => source.url));
    if (sourceUrls.size !== g.sources.length)
      err(`guide/${g.slug}: duplicate source URL`);
    if (g.depth === "cornerstone") {
      if (g.wordCount < 2000)
        err(`guide/${g.slug}: cornerstone guide is ${g.wordCount} words (< 2000)`);
      if (g.sources.length < 5)
        err(`guide/${g.slug}: cornerstone guide needs at least 5 primary sources`);
      // `reviewed` counts: a brand-new cornerstone should record that it was
      // verified at publication, not fake a revision it never had.
      if (!g.updated && !g.reviewed)
        err(
          `guide/${g.slug}: cornerstone guide needs an updated or reviewed date`,
        );
      if (g.keyTakeaways.length < 4)
        err(`guide/${g.slug}: cornerstone guide needs at least 4 key takeaways`);
      if (g.faq.length < 3)
        err(`guide/${g.slug}: cornerstone guide needs at least 3 FAQs`);
      if ((markdown.get(g.href)?.headings.size ?? 0) < 8)
        err(`guide/${g.slug}: cornerstone guide needs at least 8 descriptive headings`);
    }
  }

  // news-specific: primary source integrity, no search-redirect URLs, min depth
  const FORBIDDEN_REDIRECT =
    /vertexaisearch\.cloud\.google\.com|grounding-api-redirect/i;
  for (const n of groups.news as NewsItem[]) {
    const sourceUrls = new Set(n.sources.map((source) => source.url));
    if (sourceUrls.size !== n.sources.length)
      err(`news/${n.slug}: duplicate source URL`);
    for (const source of n.sources) {
      if (FORBIDDEN_REDIRECT.test(source.url)) {
        err(
          `news/${n.slug}: source URL must be a direct canonical link, not a grounding redirect (${source.url})`,
        );
      }
    }
    for (const link of markdown.get(n.href)?.links ?? []) {
      if (FORBIDDEN_REDIRECT.test(link.url)) {
        err(
          `news/${n.slug}: body link must be a direct canonical link, not a grounding redirect (${link.url})`,
        );
      }
    }
    if (n.wordCount < 120) {
      err(`news/${n.slug}: body too short (${n.wordCount} words < 120)`);
    }
  }

  // tool-specific: alternativeTo should resolve to a known tool slug
  const toolSlugs = new Set((groups.tool as ToolItem[]).map((t) => t.slug));
  for (const t of groups.tool as ToolItem[]) {
    for (const alt of t.alternativeTo)
      if (!toolSlugs.has(alt))
        warn(`tool/${t.slug}: alternativeTo "${alt}" is not a known tool`);
  }

  // Related refs are typed and strict: a missing edge is a broken visible link.
  for (const item of all) {
    const seen = new Set<string>();
    for (const ref of item.related) {
      if (!ids.has(ref)) err(`${contentId(item)} -> unknown related: ${ref}`);
      if (ref === contentId(item)) err(`${contentId(item)} has a self-related ref`);
      if (seen.has(ref)) err(`${contentId(item)} repeats related ref: ${ref}`);
      seen.add(ref);
    }
  }

  // Role paths: every startHere ref must exist, be unique, and carry the tag
  // (otherwise the opening sequence and the tagged set disagree).
  const byId = new Map(all.map((item) => [contentId(item), item]));
  for (const a of audiences) {
    const seen = new Set<string>();
    for (const ref of a.startHere) {
      const target = byId.get(ref);
      if (!target) err(`for/${a.slug}: unknown startHere ref ${ref}`);
      else if (!target.audience.includes(a.slug))
        err(`for/${a.slug}: startHere ${ref} is not tagged audience: ${a.slug}`);
      if (seen.has(ref)) err(`for/${a.slug}: repeats startHere ref ${ref}`);
      seen.add(ref);
    }
  }

  // --- rendered Markdown link integrity ---
  const validRoutes = new Set<string>([
    "/",
    "/about",
    "/contact",
    "/sponsor",
    "/how-to-use",
    "/calculators",
    ...CALCULATORS.map((c) => c.href),
    ...PUBLIC_DATA_ROUTES,
    "/topics",
    "/for",
    "/search",
    "/llms.txt",
    "/llms-full.txt",
    "/feed.xml",
    "/guides/feed.xml",
    "/news/feed.xml",
    "/sitemap.xml",
  ]);
  for (const def of Object.values(contentTypes)) validRoutes.add(def.basePath);
  for (const item of all) validRoutes.add(item.href);
  for (const type of ["agent", "skill", "guide", "command"] as ContentTypeId[]) {
    const def = contentTypes[type];
    for (const category of getCategories(type)) {
      validRoutes.add(`${def.basePath}/${category.slug}`);
    }
  }
  for (const category of getCategories("tool")) {
    validRoutes.add(`/tools/category/${category.slug}`);
  }
  for (const topic of topics) {
    if (topicCollection(topic.slug)) validRoutes.add(`/topics/${topic.slug}`);
  }
  for (const a of audiences) {
    if (audienceCollection(a.slug)) validRoutes.add(`/for/${a.slug}`);
  }
  for (const tool of groups.tool as ToolItem[]) {
    validRoutes.add(`/tools/pricing/${tool.pricing}`);
    if (toolAlternativesCollection(tool.slug)) {
      validRoutes.add(`${tool.href}/alternatives`);
    }
  }

  const contentHrefs = new Set(all.map((item) => item.href));
  const contextualIncoming = new Map(
    all.map((item) => [item.href, new Set<string>()]),
  );
  const oldUrlSnapshot = path.join(process.cwd(), "migration", "old-urls.txt");
  const redirects = new Set<string>();
  if (fs.existsSync(oldUrlSnapshot)) {
    for (const oldUrl of fs.readFileSync(oldUrlSnapshot, "utf8").split("\n")) {
      const route = oldUrl.trim();
      if (route && !validRoutes.has(route)) redirects.add(route);
    }
  }

  const exportSuffix = /\.(?:md|agent\.md|cursor\.mdc|cline\.md|windsurf\.md|continue\.md)$/;
  for (const item of all) {
    // Headings render wrapped in an anchor (rehype-autolink-headings "wrap"),
    // so a link inside one nests <a> in <a>. Link from the next paragraph.
    for (const heading of markdown.get(item.href)?.linkedHeadings ?? []) {
      err(`${contentId(item)} has a link inside heading "${heading}"`);
    }
    for (const link of markdown.get(item.href)?.links ?? []) {
      let url: URL | null;
      try {
        url = internalUrl(link.url, item.href);
      } catch {
        err(`${contentId(item)} has malformed link "${link.url}"`);
        continue;
      }
      if (!url) continue;
      const route = url.pathname.replace(/\/$/, "") || "/";
      if (redirects.has(route)) {
        err(`${contentId(item)} links through a redirect: ${link.url}`);
      } else if (!validRoutes.has(route) && !exportSuffix.test(route)) {
        err(`${contentId(item)} has broken internal link: ${link.url}`);
        continue;
      }
      if (contentHrefs.has(route) && route !== item.href) {
        contextualIncoming.get(route)?.add(item.href);
      }
      if (url.hash && markdown.has(route)) {
        let fragment: string;
        try {
          fragment = decodeURIComponent(url.hash.slice(1));
        } catch {
          err(`${contentId(item)} has malformed fragment: ${link.url}`);
          continue;
        }
        if (!markdown.get(route)?.headings.has(fragment)) {
          err(`${contentId(item)} has missing heading fragment: ${link.url}`);
        }
      }
    }
  }
  for (const item of all) {
    // News reports are chronological dispatches discovered via /news, the home
    // feed, and /news/feed.xml (weekly/monthly recaps backlink them afterward).
    if (item.type === "news") continue;
    if (contextualIncoming.get(item.href)?.size === 0) {
      err(`${contentId(item)} has no contextual inbound link from other content`);
    }
  }

  // --- structured-data closed-graph check (no dangling @id) ---
  const siteIds = new Set<string>();
  walkIds(siteGraph(), siteIds, new Set());
  for (const item of all)
    checkClosedGraph(`${item.type}/${item.slug} graph`, graphFor(item), siteIds);

  // listing-page collection graphs
  const typeList: ContentTypeId[] = [
    "agent",
    "skill",
    "guide",
    "tool",
    "command",
    "glossary",
    "news",
  ];
  for (const type of typeList) {
    const items = groups[type];
    const g = collectionGraph({
      path: contentTypes[type].basePath,
      name: type,
      description: "x",
      items,
      crumbs: [{ label: "Home", href: "/" }, { label: type }],
    });
    checkClosedGraph(`${type} listing graph`, g, siteIds);
  }

  // --- canonical coverage: every generated landing param renders (no 404) ---
  for (const type of ["agent", "skill", "guide", "command"] as ContentTypeId[]) {
    for (const c of getCategories(type)) {
      if (!categoryCollection(type, c.slug))
        err(`category route ${type}/${c.slug} resolves to nothing`);
    }
  }
  for (const t of topics) {
    if (topicBySlug.get(t.slug) && t.slug) {
      const col = topicCollection(t.slug);
      if (!col) warn(`topic "${t.slug}" has no content yet (no landing page)`);
    }
  }
  for (const a of audiences) {
    if (!audienceCollection(a.slug))
      warn(`audience "${a.slug}" has no content yet (no /for/${a.slug} page)`);
  }

  // alternatives-editorial: every tool slug and referenced alternative must resolve
  for (const [slug, ed] of Object.entries(ALTERNATIVES_EDITORIAL)) {
    const col = toolAlternativesCollection(slug);
    if (!col) {
      err(`alternatives-editorial: unknown tool "${slug}"`);
      continue;
    }
    const validAlts = new Set(col.items.map((t) => t.slug));
    for (const pick of ed.picks) {
      if (!validAlts.has(pick.slug)) {
        err(
          `alternatives-editorial[${slug}]: pick "${pick.slug}" is not in its alternatives list`,
        );
      }
    }
    for (const altSlug of Object.keys(ed.notes ?? {})) {
      if (!validAlts.has(altSlug)) {
        err(
          `alternatives-editorial[${slug}]: note "${altSlug}" is not in its alternatives list`,
        );
      }
    }
    if (ed.groups?.length) {
      const grouped = new Set<string>();
      const groupIds = new Set<string>();
      for (const group of ed.groups) {
        if (groupIds.has(group.id)) {
          err(`alternatives-editorial[${slug}]: duplicate group id "${group.id}"`);
        }
        groupIds.add(group.id);
        for (const altSlug of group.slugs) {
          if (!validAlts.has(altSlug)) {
            err(
              `alternatives-editorial[${slug}]: group "${group.id}" references "${altSlug}" not in its alternatives list`,
            );
          }
          if (grouped.has(altSlug)) {
            err(
              `alternatives-editorial[${slug}]: "${altSlug}" appears in multiple groups`,
            );
          }
          grouped.add(altSlug);
        }
      }
      for (const altSlug of validAlts) {
        if (!grouped.has(altSlug)) {
          err(
            `alternatives-editorial[${slug}]: "${altSlug}" is missing from groups`,
          );
        }
      }
    }
    if (ed.faq?.length) {
      for (const entry of ed.faq) {
        if (!entry.q.trim() || !entry.a.trim()) {
          err(`alternatives-editorial[${slug}]: empty FAQ question or answer`);
        }
      }
      checkClosedGraph(
        `alternatives/${slug} graph`,
        collectionGraph({
          path: `/tools/${slug}/alternatives`,
          name: col.title,
          description: ed.description ?? col.description,
          items: col.items,
          crumbs: col.crumbs,
          faq: ed.faq,
        }),
        siteIds,
      );
    }
    if (ed.description && ed.description.length > 160) {
      warn(
        `alternatives-editorial[${slug}]: description ${ed.description.length} chars (may truncate in SERP)`,
      );
    }
  }

  // Report allowlisted alternatives indexability under the >= MIN_ALTERNATIVES_INDEXABLE gate.
  let indexedAlts = 0;
  let gatedAlts = 0;
  for (const slug of INDEXABLE_ALTERNATIVE_SLUGS) {
    const col = toolAlternativesCollection(slug);
    if (!col) {
      err(`indexability: unknown INDEXABLE_ALTERNATIVE_SLUGS entry "${slug}"`);
      continue;
    }
    if (col.noindex) gatedAlts += 1;
    else indexedAlts += 1;
  }
  console.log(
    `  ✓ alternatives: ${indexedAlts} indexable (>=${MIN_ALTERNATIVES_INDEXABLE} active substitutes), ${gatedAlts} gated noindex`,
  );

  console.log(`  total: ${all.length}`);

  checkPaletteMirror();
  for (const problem of validateSponsorCampaigns()) err(problem);
  checkKeptEntries();
}

interface KeptEntry {
  name: string;
  /** Path under src/content. */
  file: string;
  /** Heading id of the entry's own section; omit for a page-level entry. */
  section?: string;
  /** Earlier ids of that heading which must keep working. */
  aliases?: string[];
  minWords?: number;
  links?: string[];
  /** Exact name to count across the whole page, and its minimum. */
  mention?: string;
  minMentions?: number;
  titleIncludes?: string;
  /** Exact position in the page's first table and among its tool sections. */
  rank?: number;
  rankUntil?: string;
  /** Tools whose /alternatives page must list this tool page. */
  listedOn?: string[];
  /** Tools whose /alternatives page must also stay indexable. */
  indexedOn?: string[];
}

/**
 * Entries a refresh must not merge, move, shrink or unlink. The list is
 * local-only (docs/ is untracked), so this runs wherever content is edited and
 * is skipped, with a note, on a checkout that does not have it.
 */
function checkKeptEntries() {
  const list = path.join(process.cwd(), "docs/kept-entries.json");
  if (!fs.existsSync(list)) {
    console.log("  - kept entries: docs/kept-entries.json not present, skipped");
    return;
  }
  const entries = JSON.parse(fs.readFileSync(list, "utf8")) as KeptEntry[];
  for (const e of entries) {
    const fail = (m: string) => err(`kept entry "${e.name}" (${e.file}): ${m}`);
    const file = path.join(process.cwd(), "src/content", e.file);
    if (!fs.existsSync(file)) {
      fail("page is missing");
      continue;
    }
    const raw = fs.readFileSync(file, "utf8");
    const end = raw.indexOf("\n---", 3);
    const front = raw.slice(0, end);
    const body = raw.slice(end + 4);

    const slugger = new GithubSlugger();
    const headings: { id: string; text: string; level: number; at: number }[] =
      [];
    const lines = body.split("\n");
    let fenced = false;
    lines.forEach((line, at) => {
      if (line.startsWith("```")) fenced = !fenced;
      const m = fenced ? null : /^(#{1,6}) (.+)$/.exec(line);
      if (!m) return;
      const text = nodeText(markdownParser.parse(line) as MarkdownNode);
      headings.push({ id: slugger.slug(text), text, level: m[1].length, at });
    });

    let scope = body;
    const own = headings.find((h) => h.id === e.section);
    if (e.section) {
      if (!own) {
        fail(`section #${e.section} is gone (merged, renamed or deleted)`);
        continue;
      }
      for (const id of e.aliases ?? [])
        if (!HEADING_ALIASES[e.section]?.includes(id))
          fail(`old link #${id} no longer opens the section`);
      const next = headings.find((h) => h.at > own.at && h.level <= own.level);
      scope = lines.slice(own.at + 1, next?.at).join("\n");
    }
    const words = scope.split(/\s+/).filter(Boolean).length;
    if (e.minWords && words < e.minWords)
      fail(`cut to ${words} words (minimum ${e.minWords})`);
    const mentions = e.mention ? raw.split(e.mention).length - 1 : 0;
    if (e.minMentions && mentions < e.minMentions)
      fail(`page names it ${mentions} times (minimum ${e.minMentions})`);
    for (const url of e.links ?? [])
      if (!scope.includes(`](${url})`)) fail(`link to ${url} is gone`);
    if (
      e.titleIncludes &&
      !/^title: (.*)$/m.exec(front)?.[1].includes(e.titleIncludes)
    )
      fail(`title no longer includes "${e.titleIncludes}"`);

    for (const on of e.listedOn ?? [])
      if (
        !toolAlternativesCollection(on)?.items.some(
          (t) => t.slug === path.basename(e.file, ".md"),
        )
      )
        fail(`no longer listed on /tools/${on}/alternatives`);
    for (const on of e.indexedOn ?? [])
      if (toolAlternativesCollection(on)?.noindex !== false)
        fail(`/tools/${on}/alternatives is no longer indexable`);

    if (e.rank && (!e.rankUntil || TODAY <= e.rankUntil)) {
      const start = lines.findIndex((l) => l.startsWith("|"));
      const names: string[] = [];
      for (let i = start + 2; lines[i]?.startsWith("|"); i++)
        names.push(
          nodeText(
            markdownParser.parse(lines[i].split("|")[1].trim()) as MarkdownNode,
          ),
        );
      const row = names.findIndex((n) => n.includes(e.name)) + 1;
      if (row !== e.rank) fail(`table row ${row || "missing"}, not #${e.rank}`);
      const tools = headings.filter((h) =>
        names.some((n) => h.text.startsWith(n)),
      );
      const place = tools.findIndex((h) => h.id === e.section) + 1;
      if (e.section && place !== e.rank)
        fail(`section is ${place || "missing"} in order, not #${e.rank}`);
    }
  }
  console.log(`  ✓ kept entries: ${entries.length} checked`);
}

/**
 * src/lib/palette.ts holds literal hex for the OG cards, because Satori has no
 * CSS variables. This is the only thing stopping it drifting away from
 * globals.css the way the generator's private accent map did.
 */
function checkPaletteMirror() {
  const css = fs.readFileSync(
    path.join(process.cwd(), "src/app/globals.css"),
    "utf8",
  );
  const ramp = new Map<string, string>();
  for (const m of css.matchAll(/^\s*(--[a-z]+-\d{2,3}):\s*(#[0-9a-f]{6});/gim))
    ramp.set(m[1], m[2].toLowerCase());

  // The .dark aliases the OG cards mirror, as ramp-step names.
  const expected: Record<string, string> = {
    background: "--stone-950",
    card: "--stone-900",
    border: "--stone-700",
    foreground: "--stone-200",
    mutedForeground: "--stone-400",
    faint: "--stone-500",
    coral: "--rose-300",
    turquoise: "--teal-300",
    mint: "--green-300",
    amber: "--amber-300",
    violet: "--violet-300",
    sky: "--sky-300",
    indigo: "--indigo-300",
  };
  const actual: Record<string, string> = {
    ...OG_SURFACE,
    ...OG_ACCENT_INK,
  };

  for (const [key, step] of Object.entries(expected)) {
    const want = ramp.get(step);
    if (!want) {
      err(`palette: globals.css no longer declares ${step}`);
      continue;
    }
    if (actual[key].toLowerCase() !== want)
      err(
        `palette: src/lib/palette.ts ${key}=${actual[key]} but globals.css ${step}=${want}`,
      );
  }
}

console.log("Validating content...");
run();
if (errors > 0) {
  console.error(`\nContent validation FAILED with ${errors} error(s), ${warnings} warning(s).`);
  process.exit(1);
}
console.log(`Content valid. ${warnings} warning(s).\n`);
