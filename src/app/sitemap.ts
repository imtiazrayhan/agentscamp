import type { MetadataRoute } from "next";
import {
  getAllContent,
  getContentByType,
  getCategories,
  getByTopic,
  getByAudience,
  latestDate,
  contentTypeList,
  topics,
  audiences,
} from "@/lib/content";
import {
  categoryCollection,
  toolAlternativesCollection,
} from "@/lib/seo/collections";
import { listingPageCount } from "@/lib/seo/listing";
import { listingPageHref } from "@/lib/content/paths";
import { site } from "@/lib/site";

/**
 * Indexable HTML pages only. lastModified is derived from real content dates
 * (updated ?? date) — never build-time `now`, which would churn every deploy and
 * train crawlers to ignore it. The Markdown twins (/raw, /*.md) and llms.txt are
 * intentionally excluded (noindex / non-canonical).
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];
  const add = (path: string, lastModified?: string) =>
    entries.push({
      url: `${site.url}${path}`,
      ...(lastModified ? { lastModified } : {}),
    });

  const all = getAllContent();
  add("", latestDate(all));
  add("/how-to-use");
  add("/about");
  add("/sponsor");
  add("/contact");
  add("/topics", latestDate(all));

  // Type listing pages, plus their numbered pages (/[base]/page/[n]). Adding an
  // item reshuffles every page of a sorted list, so pages share its lastModified.
  for (const def of contentTypeList) {
    const items = getContentByType(def.id);
    add(def.basePath, latestDate(items));
    if (def.id === "glossary") continue; // one A–Z page, no pagination
    for (let n = 2; n <= listingPageCount(items.length); n++) {
      add(listingPageHref(def.basePath, n), latestDate(items));
    }
  }

  // Category landings for the categorized types (flat types have none).
  for (const def of contentTypeList) {
    if (def.id === "tool" || def.id === "glossary") continue;
    for (const c of getCategories(def.id)) {
      // The indexability threshold lives in categoryCollection, not here.
      const col = categoryCollection(def.id, c.slug);
      if (!col || col.noindex) continue;
      add(`${def.basePath}/${c.slug}`, latestDate(col.items));
    }
  }

  // Cross-type topic landings.
  for (const t of topics) {
    const items = getByTopic(t.slug);
    if (items.length) add(`/topics/${t.slug}`, latestDate(items));
  }

  // Role paths (/for/<role>), plus the index once any role has content.
  const rolePaths = audiences
    .map((a) => ({ slug: a.slug, items: getByAudience(a.slug) }))
    .filter((a) => a.items.length);
  if (rolePaths.length) add("/for", latestDate(rolePaths.flatMap((a) => a.items)));
  for (const a of rolePaths) add(`/for/${a.slug}`, latestDate(a.items));

  // Tool facets (only indexable ones, >= 2 items).
  for (const c of getCategories("tool")) {
    if (c.count < 2) continue;
    const items = getContentByType("tool").filter((i) => i.category === c.slug);
    add(`/tools/category/${c.slug}`, latestDate(items));
  }
  const byPricing = new Map<string, ReturnType<typeof getContentByType>>();
  for (const t of getContentByType("tool")) {
    const arr = byPricing.get((t as { pricing: string }).pricing) ?? [];
    arr.push(t);
    byPricing.set((t as { pricing: string }).pricing, arr);
  }
  for (const [pricing, items] of byPricing) {
    if (items.length >= 2) add(`/tools/pricing/${pricing}`, latestDate(items));
  }

  // Indexable tool "alternatives" pages (>= 2 alternatives).
  for (const t of getContentByType("tool")) {
    const c = toolAlternativesCollection(t.slug);
    if (c && !c.noindex) add(`${t.href}/alternatives`, latestDate(c.items));
  }

  // Content detail pages.
  for (const i of all) add(i.href, i.updated ?? i.date);

  return entries;
}
