import { loaders } from "./loaders";
import { flatTypes } from "./paths";
import type {
  ContentItem,
  ContentTypeId,
  GuideItem,
  NewsItem,
  SearchRecord,
} from "./types";

/**
 * Server-only data access. Imports the fs-backed loaders, so never import this
 * from a client component (use ./registry + ./paths for client-safe metadata).
 *
 * Every collection and derived index is memoized at module scope so static
 * generation (thousands of routes per worker) and build scripts read + Zod-parse
 * each content type at most once per process.
 */

const ALL_TYPES: readonly ContentTypeId[] = [
  "agent",
  "skill",
  "guide",
  "tool",
  "command",
  "glossary",
  "news",
];

const EMPTY: ContentItem[] = [];

const _byType: Partial<Record<ContentTypeId, ContentItem[]>> = {};
const _byKey: Partial<Record<ContentTypeId, Map<string, ContentItem>>> = {};
const _categories: Partial<Record<ContentTypeId, { slug: string; count: number }[]>> = {};

let _all: ContentItem[] | null = null;
let _counts: Record<ContentTypeId, number> | null = null;
let _byTopic: Map<string, ContentItem[]> | null = null;
let _byAudience: Map<string, ContentItem[]> | null = null;
let _byId: Map<string, ContentItem> | null = null;
let _reverseRelated: Map<string, ContentItem[]> | null = null;

export function getContentByType<T extends ContentItem = ContentItem>(
  type: ContentTypeId,
): T[] {
  let items = _byType[type];
  if (!items) {
    items = loaders[type]();
    _byType[type] = items;
  }
  return items as T[];
}

export function getAllContent(): ContentItem[] {
  if (!_all) {
    _all = ALL_TYPES.flatMap((t) => getContentByType(t));
  }
  return _all;
}

export function getItem(
  type: ContentTypeId,
  category: string,
  slug: string,
): ContentItem | undefined {
  let map = _byKey[type];
  if (!map) {
    map = new Map<string, ContentItem>();
    const isFlat = flatTypes.has(type);
    for (const item of getContentByType(type)) {
      map.set(isFlat ? item.slug : `${item.category}/${item.slug}`, item);
    }
    _byKey[type] = map;
  }
  return map.get(flatTypes.has(type) ? slug : `${category}/${slug}`);
}

export function getCountsByType(): Record<ContentTypeId, number> {
  if (!_counts) {
    _counts = {
      agent: getContentByType("agent").length,
      skill: getContentByType("skill").length,
      guide: getContentByType("guide").length,
      tool: getContentByType("tool").length,
      command: getContentByType("command").length,
      glossary: getContentByType("glossary").length,
      news: getContentByType("news").length,
    };
  }
  return _counts;
}

export function getFeatured(type?: ContentTypeId, limit = 6): ContentItem[] {
  const pool = type ? getContentByType(type) : getAllContent();
  const featured = pool.filter((i) => i.featured);
  return (featured.length ? featured : pool).slice(0, limit);
}

/** Newest items (optionally within one type) by date, undefined-last. */
export function getNewest(limit = 8, type?: ContentTypeId): ContentItem[] {
  const pool = type ? getContentByType(type) : getAllContent();
  return [...pool]
    .sort((a, b) => (b.date ?? "").localeCompare(a.date ?? ""))
    .slice(0, limit);
}

export type RecapLink = Pick<NewsItem, "title" | "href"> & {
  rel: "prev" | "next";
};

let _weeklyRecapLinks: Map<string, RecapLink[]> | null = null;

export function getWeeklyRecapLinks(item: NewsItem): RecapLink[] {
  if (item.kind !== "weekly" || !item.date) return [];

  if (!_weeklyRecapLinks) {
    const issues = getContentByType<NewsItem>("news")
      .filter((issue) => issue.kind === "weekly" && issue.date)
      .sort(
        (a, b) =>
          (a.date ?? "").localeCompare(b.date ?? "") ||
          a.slug.localeCompare(b.slug),
      )
      .map(({ title, href }) => ({ title, href }));

    _weeklyRecapLinks = new Map();
    for (const [i, issue] of issues.entries()) {
      const links: RecapLink[] = [];
      if (i > 0) links.push({ ...issues[i - 1], rel: "prev" });
      if (i + 1 < issues.length) links.push({ ...issues[i + 1], rel: "next" });
      _weeklyRecapLinks.set(issue.href, links);
    }
  }
  return _weeklyRecapLinks.get(item.href) ?? [];
}

/** Categories (with counts) within a single content type. */
export function getCategories(
  type: ContentTypeId,
): { slug: string; count: number }[] {
  let cached = _categories[type];
  if (!cached) {
    const counts = new Map<string, number>();
    for (const item of getContentByType(type)) {
      counts.set(item.category, (counts.get(item.category) ?? 0) + 1);
    }
    cached = [...counts.entries()]
      .map(([slug, count]) => ({ slug, count }))
      .sort((a, b) => b.count - a.count);
    _categories[type] = cached;
  }
  return cached;
}

/** All content tagged with a given cross-type topic slug (newest-ish order kept stable). */
export function getByTopic(topic: string): ContentItem[] {
  if (!_byTopic) {
    _byTopic = new Map<string, ContentItem[]>();
    for (const item of getAllContent()) {
      for (const t of item.topics) {
        let list = _byTopic.get(t);
        if (!list) {
          list = [];
          _byTopic.set(t, list);
        }
        list.push(item);
      }
    }
  }
  return _byTopic.get(topic) ?? EMPTY;
}

/** All content curated onto a role path (/for/<role>) via frontmatter `audience`. */
export function getByAudience(role: string): ContentItem[] {
  if (!_byAudience) {
    _byAudience = new Map<string, ContentItem[]>();
    for (const item of getAllContent()) {
      for (const a of item.audience) {
        let list = _byAudience.get(a);
        if (!list) {
          list = [];
          _byAudience.set(a, list);
        }
        list.push(item);
      }
    }
  }
  return _byAudience.get(role) ?? EMPTY;
}

/** Most recent ISO date across a set of items (for landing-page lastmod). */
export function latestDate(items: ContentItem[]): string | undefined {
  let max: string | undefined;
  for (const i of items) {
    const d = i.updated ?? i.date;
    if (d && (!max || d > max)) max = d;
  }
  return max;
}

const contentId = (item: ContentItem) => `${item.type}:${item.slug}`;

function getRelatedIndexes() {
  if (!_byId || !_reverseRelated) {
    const all = getAllContent();
    const byId = new Map<string, ContentItem>();
    const reverse = new Map<string, ContentItem[]>();
    for (const item of all) {
      byId.set(contentId(item), item);
      for (const ref of item.related) {
        let list = reverse.get(ref);
        if (!list) {
          list = [];
          reverse.set(ref, list);
        }
        list.push(item);
      }
    }
    _byId = byId;
    _reverseRelated = reverse;
  }
  return { byId: _byId, reverse: _reverseRelated };
}

/**
 * Resolve typed related refs in both directions, then rank the candidates.
 * Direct editorial choices beat backlinks; shared taxonomy breaks ties. The
 * type-aware fill prevents a large guide cluster from crowding every other
 * useful resource type out of the module.
 */
export function getRelated(item: ContentItem, limit = 8): ContentItem[] {
  const { byId, reverse } = getRelatedIndexes();
  type RelatedCandidate = {
    item: ContentItem;
    direct: boolean;
    reverse: boolean;
  };
  const candidates = new Map<string, RelatedCandidate>();

  for (const ref of item.related) {
    const found = byId.get(ref);
    if (found && found.href !== item.href) {
      candidates.set(found.href, { item: found, direct: true, reverse: false });
    }
  }

  const id = contentId(item);
  for (const other of reverse.get(id) ?? EMPTY) {
    if (other.href !== item.href) {
      const current = candidates.get(other.href);
      candidates.set(other.href, {
        item: other,
        direct: current?.direct ?? false,
        reverse: true,
      });
    }
  }

  const score = (candidate: RelatedCandidate) => {
    const sharedTopics = candidate.item.topics.filter((t) =>
      item.topics.includes(t),
    ).length;
    const sharedTags = candidate.item.tags.filter((t) =>
      item.tags.includes(t),
    ).length;
    // Audience sits at tag weight, well below topics: `developers` covers most
    // of the library, so at topic weight a generic engineering item would
    // outrank a genuinely on-topic one everywhere.
    const sharedAudience = candidate.item.audience.filter((a) =>
      item.audience.includes(a),
    ).length;
    return (
      (candidate.direct ? 100 : 0) +
      (candidate.reverse ? 40 : 0) +
      sharedTopics * 10 +
      sharedTags * 3 +
      sharedAudience * 3 +
      (candidate.item.type !== item.type ? 2 : 0)
    );
  };

  const ranked = [...candidates.values()].sort(
    (a, b) =>
      score(b) - score(a) ||
      a.item.title.localeCompare(b.item.title),
  );
  if (ranked.length <= limit) return ranked.map((c) => c.item);

  const selected: typeof ranked = [];
  const selectedHrefs = new Set<string>();
  const perType = new Map<ContentTypeId, number>();
  for (const candidate of ranked) {
    const count = perType.get(candidate.item.type) ?? 0;
    if (count >= 3) continue;
    selected.push(candidate);
    selectedHrefs.add(candidate.item.href);
    perType.set(candidate.item.type, count + 1);
    if (selected.length === limit) break;
  }
  for (const candidate of ranked) {
    if (selected.length === limit) break;
    if (!selectedHrefs.has(candidate.item.href)) selected.push(candidate);
  }
  return selected.map((c) => c.item);
}

/**
 * Installable artifacts (skills, agents, commands) featured in a guide, ordered
 * by first body mention followed by explicit `related` frontmatter refs.
 * Returns empty when a guide doesn't meaningfully feature installables.
 */
export function getGuideInstallables(
  item: GuideItem,
  limit = 12,
): ContentItem[] {
  const byHref = new Map(getAllContent().map((i) => [i.href, i]));
  const byId = new Map(getAllContent().map((i) => [`${i.type}:${i.slug}`, i]));
  const isInstallable = (c: ContentItem | undefined): c is ContentItem =>
    Boolean(
      c && (c.type === "skill" || c.type === "agent" || c.type === "command"),
    );

  const bodyFound: ContentItem[] = [];
  const seen = new Set<string>();
  const linkRe = /\]\((\/(?:skills|agents|commands)\/[a-z0-9-]+\/[a-z0-9-]+)(?:[#?][^)]*)?\)/g;
  for (const m of (item.body ?? "").matchAll(linkRe)) {
    const target = byHref.get(m[1]);
    if (isInstallable(target) && !seen.has(target.href)) {
      seen.add(target.href);
      bodyFound.push(target);
    }
  }

  const relatedFound: ContentItem[] = [];
  for (const ref of item.related) {
    const target = byId.get(ref);
    if (isInstallable(target) && !seen.has(target.href)) {
      seen.add(target.href);
      relatedFound.push(target);
    }
  }

  // Only surface the strip on guides that genuinely feature installables:
  // skills-category guides, guides explicitly declaring installable `related`
  // refs, or guides linking >= 2 installables in body prose.
  const hasExplicitRelated = item.related.some(
    (r) =>
      r.startsWith("skill:") ||
      r.startsWith("agent:") ||
      r.startsWith("command:"),
  );
  if (
    item.category !== "skills" &&
    !hasExplicitRelated &&
    bodyFound.length < 2
  ) {
    return [];
  }

  return [...bodyFound, ...relatedFound].slice(0, limit);
}

/** Lightweight records for the static search index (no body). */
export function buildSearchRecords(): SearchRecord[] {
  return getAllContent().map((i) => {
    const raw = (i.seoDescription ?? i.description).replace(/\s+/g, " ").trim();
    const description =
      raw.length > 180 ? `${raw.slice(0, 177).trimEnd()}…` : raw;
    return {
      type: i.type,
      title: i.title,
      description,
      href: i.href,
      tags: i.tags,
      topics: i.topics,
    };
  });
}

export { contentTypes, contentTypeList, topics, audiences } from "./registry";
