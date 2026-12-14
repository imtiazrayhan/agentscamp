import type { Metadata } from "next";
import Link from "next/link";
import { getContentByType, latestDate } from "@/lib/content";
import { contentTypes } from "@/lib/content/registry";
import { collectionGraph, jsonLdHtml } from "@/lib/seo/jsonld";
import {
  LISTING_PAGE_SIZE,
  listingPageCount,
  listingSeo,
} from "@/lib/seo/listing";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { MIN_INDEXABLE, isItemIndexable } from "@/lib/seo/indexability";
import { listingPageHref } from "@/lib/content/paths";
import { titleCaseLabel } from "@/lib/format";
import { Breadcrumbs } from "./Breadcrumbs";
import { ListingView, type FilterOption, type SortKey } from "./ListingView";
import { toCard } from "@/lib/content/card";
import { FaqSection } from "./FaqSection";
import type { ContentTypeId, NewsItem, ToolItem } from "@/lib/content/types";
import { Eyebrow } from "@/components/ui/eyebrow";
import { PageHeader } from "./PageHeader";
import { SponsorSlot } from "@/components/sponsors/SponsorSlot";
import { DigestSignup } from "@/components/sections/DigestSignup";

// Category facets become indexable (and so worth crawl-linking) at >= MIN_INDEXABLE
// indexable items, matching lib/seo/indexability and lib/seo/collections.
const MIN_LINKABLE = MIN_INDEXABLE;

/**
 * Guides are a feed, so they lead with the newest. The catalog types were
 * previously rendered in `fs.readdirSync` order — effectively arbitrary — so
 * they default to A–Z, which a returning visitor can predict.
 */
const SORTS: Record<ContentTypeId, { options: SortKey[]; default: SortKey }> = {
  guide: { options: ["newest", "title", "reading-time"], default: "newest" },
  news: { options: ["newest", "title", "reading-time"], default: "newest" },
  tool: { options: ["title", "newest"], default: "title" },
  agent: { options: ["title", "newest"], default: "title" },
  skill: { options: ["title", "newest"], default: "title" },
  command: { options: ["title", "newest"], default: "title" },
  glossary: { options: ["title"], default: "title" },
};

function sortForListing<T extends { title: string; date?: string; updated?: string }>(
  items: T[],
  sort: SortKey,
): T[] {
  if (sort === "title") {
    return [...items].sort((a, b) => a.title.localeCompare(b.title));
  }
  return [...items].sort(
    (a, b) =>
      (b.updated ?? b.date ?? "").localeCompare(a.updated ?? a.date ?? "") ||
      a.title.localeCompare(b.title),
  );
}

const SORT_PHRASE: Record<SortKey, string> = {
  newest: "newest first",
  title: "A–Z",
  "reading-time": "quickest read first",
};

/** Static params for /[base]/page/[n] — pages 2..n (page 1 is the listing). */
export function listingPageParams(type: ContentTypeId): { n: string }[] {
  const pages = listingPageCount(getContentByType(type).length);
  return Array.from({ length: pages - 1 }, (_, i) => ({ n: String(i + 2) }));
}

/** Metadata for listing page `page` (>= 2): noindex, follow (kept out of sitemap). */
export function listingPageMetadata(type: ContentTypeId, page: number): Metadata {
  const def = contentTypes[type];
  const count = getContentByType(type).length;
  const pages = listingPageCount(count);
  return buildPageMetadata({
    title: `${listingSeo[type].seoTitle}, Page ${page}`,
    description: `Page ${page} of ${pages} of AgentsCamp's ${count} ${def.label.toLowerCase()}, ${SORT_PHRASE[SORTS[type].default]}. ${def.description}`,
    path: listingPageHref(def.basePath, page),
    noindex: true,
    ...(type === "guide"
      ? { feed: "/guides/feed.xml" }
      : type === "news"
        ? { feed: "/news/feed.xml" }
        : {}),
  });
}

export function TypeListing({
  type,
  page = 1,
}: {
  type: ContentTypeId;
  /** 1 = the listing itself; >= 2 renders /[base]/page/[n]. */
  page?: number;
}) {
  const def = contentTypes[type];
  const seo = listingSeo[type];
  const sortConfig = SORTS[type];
  const first = page === 1;
  // Sort ONCE, then feed the same order to both collectionGraph and the grid —
  // the ItemList positions previously described the raw loader order while the
  // page rendered something else.
  const all = sortForListing(getContentByType(type), sortConfig.default);
  // Project to the card DTO: these cross into a client component, so anything
  // left on them (faq, sources, howtoSteps, summary…) ships to every visitor.
  const items = all.map(toCard);

  // Real <a> links to indexable category landing pages — internal-linking /
  // crawl depth the client-side filter toggles can't provide.
  const counts = new Map<string, number>();
  const indexableCounts = new Map<string, number>();
  for (const it of all) {
    counts.set(it.category, (counts.get(it.category) ?? 0) + 1);
    if (isItemIndexable(it)) {
      indexableCounts.set(it.category, (indexableCounts.get(it.category) ?? 0) + 1);
    }
  }
  const categoryLinks =
    type === "news"
      ? []
      : [...counts.entries()]
          .filter(([cat]) => (indexableCounts.get(cat) ?? 0) >= MIN_LINKABLE)
          .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
          .map(([cat, n]) => ({
            label: titleCaseLabel(cat),
            count: n,
            href:
              type === "tool" ? `/tools/category/${cat}` : `${def.basePath}/${cat}`,
          }));

  let kindFilters: FilterOption[] | undefined;
  let categoryFilters: FilterOption[] | undefined;
  if (type === "news") {
    const kindLabels: Record<NewsItem["kind"], string> = {
      update: "Notable updates",
      weekly: "Weekly recaps",
      monthly: "Monthly recaps",
    };
    const kindCounts = new Map<NewsItem["kind"], number>();
    for (const n of all as NewsItem[]) {
      kindCounts.set(n.kind, (kindCounts.get(n.kind) ?? 0) + 1);
    }
    kindFilters = (["update", "weekly", "monthly"] as const)
      .filter((k) => (kindCounts.get(k) ?? 0) > 0)
      .map((k) => ({
        value: k,
        label: kindLabels[k],
        count: kindCounts.get(k) ?? 0,
      }));
    categoryFilters = [...counts.entries()]
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .map(([cat, count]) => ({
        value: cat,
        label: titleCaseLabel(cat),
        count,
      }));
  }
  const pricingCounts = new Map<string, number>();
  if (type === "tool") {
    for (const tool of all as ToolItem[]) {
      pricingCounts.set(tool.pricing, (pricingCounts.get(tool.pricing) ?? 0) + 1);
    }
  }
  const pricingLinks = [...pricingCounts.entries()]
    .filter(([, n]) => n >= 2)
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .map(([pricing, n]) => ({
      label: titleCaseLabel(pricing),
      count: n,
      href: `/tools/pricing/${pricing}`,
    }));

  // Render parity: every listing page's ItemList JSON-LD describes only the
  // cards rendered in static HTML for that page (24 per page).
  const slice = all.slice(
    (page - 1) * LISTING_PAGE_SIZE,
    page * LISTING_PAGE_SIZE,
  );
  const crumbs = first
    ? [{ label: "Home", href: "/" }, { label: def.label }]
    : [
        { label: "Home", href: "/" },
        { label: def.label, href: def.basePath },
        { label: `Page ${page}` },
      ];
  const graph = collectionGraph({
    path: listingPageHref(def.basePath, page),
    name: first ? seo.seoTitle : `${seo.seoTitle}, Page ${page}`,
    description: def.description,
    items: slice,
    crumbs,
    lastModified: latestDate(first ? all : slice),
    ...(first ? { faq: seo.faq } : {}),
  });

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdHtml(graph) }}
      />
      <Breadcrumbs items={crumbs} />
      <PageHeader
        title={first ? def.label : `${def.label}, page ${page}`}
        lead={def.description}
      >
        {/* Answer-engine explainer copy — kept, but set apart so the header
            stops reading as two stacked grey paragraphs. Page 1 only. */}
        {first && (
          <p className="measure mt-4 text-base leading-relaxed text-muted-foreground">
            {seo.intro}
          </p>
        )}
        {first && seo.startHere && (
          <p className="mt-4 text-sm">
            New here? Start with{" "}
            <Link
              href={seo.startHere.href}
              className="font-medium text-primary hover:underline"
            >
              {seo.startHere.label}
            </Link>
          </p>
        )}
        {categoryLinks.length > 1 && (
          <nav className="mt-6" aria-label={`Browse ${def.label} by category`}>
            <Eyebrow as="h2" className="mb-3">
              Browse by category
            </Eyebrow>
            <ul className="flex flex-wrap gap-x-5 gap-y-1.5">
              {categoryLinks.map((c) => (
                <li key={c.href}>
                  <Link
                    href={c.href}
                    className="inline-flex items-baseline gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <span className="underline-offset-4 hover:underline">
                      {c.label}
                    </span>
                    <span className="text-xs tabular-nums text-muted-foreground">
                      {c.count}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
        {pricingLinks.length > 1 && (
          <nav className="mt-4" aria-label="Browse Tools by pricing">
            <Eyebrow as="h2" className="mb-3">
              Browse by pricing
            </Eyebrow>
            <ul className="flex flex-wrap gap-x-5 gap-y-1.5">
              {pricingLinks.map((pricing) => (
                <li key={pricing.href}>
                  <Link
                    href={pricing.href}
                    rel="nofollow"
                    className="inline-flex items-baseline gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <span className="underline-offset-4 hover:underline">
                      {pricing.label}
                    </span>
                    <span className="text-xs tabular-nums text-muted-foreground">
                      {pricing.count}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </PageHeader>
      {first && type === "news" && (
        <DigestSignup source="news-index" className="mb-8 max-w-2xl" />
      )}
      {first && (
        <SponsorSlot
          slot="category-banner"
          context={{ path: def.basePath, type }}
          includeHouse={false}
          className="mb-8"
        />
      )}
      {/* The cards are h3s; without this they sit under "Browse by pricing". */}
      <Eyebrow as="h2" className="mb-4">
        All {def.label.toLowerCase()}
      </Eyebrow>
      <ListingView
        items={items}
        pageSize={LISTING_PAGE_SIZE}
        sorts={sortConfig.options}
        defaultSort={sortConfig.default}
        initialPage={page}
        basePath={def.basePath}
        kindFilters={kindFilters}
        categoryFilters={categoryFilters}
      />
      {first && <FaqSection faq={seo.faq} />}
    </div>
  );
}
