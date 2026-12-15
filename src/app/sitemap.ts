import type { MetadataRoute } from "next";
import {
  getAllContent,
  getContentByType,
  getCategories,
  getByAudience,
  latestDate,
  contentTypeList,
  audiences,
} from "@/lib/content";
import {
  categoryCollection,
  toolAlternativesCollection,
  toolCategoryCollection,
} from "@/lib/seo/collections";
import { isItemIndexable } from "@/lib/seo/indexability";
import { flatTypes } from "@/lib/content/paths";
import { CALCULATORS } from "@/lib/calculators/data";
import { site } from "@/lib/site";

/**
 * Indexable HTML pages only. lastModified is derived from real content dates
 * (updated ?? date) — never build-time `now`, which would churn every deploy and
 * train crawlers to ignore it. Paginated archives (/page/[n]), /topics/*,
 * /tools/pricing/*, thin facets, gated /alternatives, thin glossary stubs,
 * quarantined items (`noindex: true`), Markdown twins (/raw, /*.md), and
 * llms*.txt are intentionally excluded.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];
  const add = (path: string, lastModified?: string) =>
    entries.push({
      url: `${site.url}${path}`,
      ...(lastModified ? { lastModified } : {}),
    });

  const all = getAllContent();
  const indexableAll = all.filter(isItemIndexable);
  add("", latestDate(indexableAll));
  add("/how-to-use", "2026-12-03");
  add("/about", "2026-12-08");
  add("/sponsor", "2026-12-08");
  add("/contact", "2026-11-24");
  add("/calculators", "2026-12-15");
  for (const calc of CALCULATORS) add(calc.href, calc.updated);

  // Type listing pages (page 1 only; /page/[n] archives are noindex, follow).
  for (const def of contentTypeList) {
    const items = getContentByType(def.id).filter(isItemIndexable);
    add(def.basePath, latestDate(items.length ? items : getContentByType(def.id)));
  }

  // Indexable category landings for the categorized types (flat types have none).
  for (const def of contentTypeList) {
    if (flatTypes.has(def.id)) continue;
    for (const c of getCategories(def.id)) {
      const col = categoryCollection(def.id, c.slug);
      if (!col || col.noindex) continue;
      add(`${def.basePath}/${c.slug}`, latestDate(col.items.filter(isItemIndexable)));
    }
  }

  // Role paths (/for/<role>), plus the index once any role has content.
  const rolePaths = audiences
    .map((a) => ({ slug: a.slug, items: getByAudience(a.slug) }))
    .filter((a) => a.items.length);
  if (rolePaths.length) add("/for", latestDate(rolePaths.flatMap((a) => a.items)));
  for (const a of rolePaths) add(`/for/${a.slug}`, latestDate(a.items));

  // Indexable tool category facets (threshold lives in toolCategoryCollection).
  for (const c of getCategories("tool")) {
    const col = toolCategoryCollection(c.slug);
    if (!col || col.noindex) continue;
    add(`/tools/category/${c.slug}`, latestDate(col.items.filter(isItemIndexable)));
  }

  // Indexable tool "alternatives" pages (gated in toolAlternativesCollection).
  for (const t of getContentByType("tool")) {
    const c = toolAlternativesCollection(t.slug);
    if (c && !c.noindex) add(`${t.href}/alternatives`, latestDate(c.items));
  }

  // Indexable content detail pages.
  for (const i of indexableAll) add(i.href, i.updated ?? i.date);

  return entries;
}
