import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, Terminal } from "lucide-react";
import { getContentByType, getFeatured, latestDate } from "@/lib/content";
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
import { CopyButton } from "./CopyButton";
import { toCard } from "@/lib/content/card";
import { FaqSection } from "./FaqSection";
import type {
  ContentTypeId,
  GuideItem,
  NewsItem,
  ToolItem,
} from "@/lib/content/types";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Badge } from "@/components/ui/badge";
import { Panel } from "@/components/ui/panel";
import { SponsorSlot } from "@/components/sponsors/SponsorSlot";
import { DigestSignup } from "@/components/sections/DigestSignup";
import { cn, getColorClasses } from "@/lib/utils";

const MIN_LINKABLE = MIN_INDEXABLE;

const SORTS: Record<ContentTypeId, { options: SortKey[]; default: SortKey }> = {
  guide: { options: ["newest", "title", "reading-time"], default: "newest" },
  news: { options: ["newest", "title", "reading-time"], default: "newest" },
  tool: { options: ["title", "newest"], default: "title" },
  agent: { options: ["title", "newest"], default: "title" },
  skill: { options: ["title", "newest"], default: "title" },
  command: { options: ["title", "newest"], default: "title" },
  glossary: { options: ["title"], default: "title" },
};

function sortForListing<
  T extends { title: string; date?: string; updated?: string },
>(items: T[], sort: SortKey): T[] {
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

export function listingPageParams(type: ContentTypeId): { n: string }[] {
  const pages = listingPageCount(getContentByType(type).length);
  return Array.from({ length: pages - 1 }, (_, i) => ({ n: String(i + 2) }));
}

export function listingPageMetadata(
  type: ContentTypeId,
  page: number,
): Metadata {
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
  page?: number;
}) {
  const def = contentTypes[type];
  const Icon = def.icon;
  const accent = getColorClasses(type);
  const seo = listingSeo[type];
  const sortConfig = SORTS[type];
  const first = page === 1;
  const all = sortForListing(getContentByType(type), sortConfig.default);
  const items = all.map(toCard);

  const counts = new Map<string, number>();
  const indexableCounts = new Map<string, number>();
  for (const it of all) {
    counts.set(it.category, (counts.get(it.category) ?? 0) + 1);
    if (isItemIndexable(it)) {
      indexableCounts.set(
        it.category,
        (indexableCounts.get(it.category) ?? 0) + 1,
      );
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
              type === "tool"
                ? `/tools/category/${cat}`
                : `${def.basePath}/${cat}`,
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
      pricingCounts.set(
        tool.pricing,
        (pricingCounts.get(tool.pricing) ?? 0) + 1,
      );
    }
  }
  const pricingLinks = [...pricingCounts.entries()]
    .filter(([, n]) => n >= 2)
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .map(([pricing, n]) => ({
      pricing,
      label: titleCaseLabel(pricing),
      count: n,
      href: `/tools/pricing/${pricing}`,
    }));

  const featuredGuide =
    first && type === "guide"
      ? ((getFeatured("guide", 1)[0] ?? all[0]) as GuideItem | undefined)
      : undefined;

  const isInstallable =
    type === "agent" || type === "skill" || type === "command";
  const bulkInstallCmd = `npx agentscamp install ${def.label.toLowerCase()}`;
  const sampleAddCmd = all[0]
    ? `npx agentscamp add ${def.label.toLowerCase()}/${all[0].slug}`
    : bulkInstallCmd;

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

  const hasRightSpotlight =
    first &&
    (Boolean(featuredGuide) ||
      type === "news" ||
      (type === "tool" && pricingLinks.length > 0) ||
      isInstallable);

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdHtml(graph) }}
      />
      <Breadcrumbs items={crumbs} />

      {/* Split Editorial Hub Masthead */}
      <header
        className={cn(
          "mb-8 border-b-2 border-foreground pb-8",
          hasRightSpotlight &&
            "grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center",
        )}
      >
        <div className={cn(hasRightSpotlight && "lg:col-span-7")}>
          <Eyebrow
            as="div"
            className="mb-3 inline-flex items-center gap-1.5 tabular-nums"
          >
            <Icon className={cn("size-3.5", accent.text)} aria-hidden />
            <span>
              {all.length.toLocaleString("en-US")} {def.label.toLowerCase()}
            </span>
          </Eyebrow>

          <h1 className="text-3xl font-bold leading-[1.06] tracking-[-0.032em] text-foreground sm:text-4xl lg:text-5xl">
            {first ? def.label : `${def.label}, page ${page}`}
          </h1>

          <p className="measure mt-4 text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            {first ? seo.intro : def.description}
          </p>

          {first && seo.startHere && (
            <p className="mt-4 text-sm text-muted-foreground">
              New here? Start with{" "}
              <Link
                href={seo.startHere.href}
                className="group inline-flex items-center gap-1 font-medium text-foreground underline decoration-border-strong underline-offset-4 transition-colors hover:text-primary hover:decoration-primary"
              >
                {seo.startHere.label}
                <ArrowRight
                  className="size-3.5 transition-transform group-hover:translate-x-0.5"
                  aria-hidden
                />
              </Link>
            </p>
          )}
        </div>

        {/* Context-specific right spotlight */}
        {featuredGuide && (
          <aside
            aria-label="Featured guide"
            className="lg:col-span-5"
          >
            <Panel variant="interactive" padding="md" asChild className="border-t-2 border-t-primary shadow-raised">
              <Link href={featuredGuide.href} className="group block">
                <div className="flex items-center justify-between gap-2">
                  <Eyebrow
                    as="span"
                    className="inline-flex items-center gap-1.5 text-primary"
                  >
                    <BookOpen className="size-3.5" aria-hidden />
                    Featured · {titleCaseLabel(featuredGuide.category)}
                  </Eyebrow>
                  <span className="font-mono text-xs font-medium tabular-nums text-muted-foreground">
                    {featuredGuide.readingTime} min
                  </span>
                </div>
                <p className="font-editorial mt-3 text-2xl font-medium leading-snug tracking-[-0.018em] text-foreground transition-colors group-hover:text-primary">
                  {featuredGuide.title}
                </p>
                <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                  {featuredGuide.description}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-primary">
                  Read guide
                  <ArrowRight
                    className="size-3.5 transition-transform group-hover:translate-x-0.5"
                    aria-hidden
                  />
                </span>
              </Link>
            </Panel>
          </aside>
        )}

        {first && type === "news" && (
          <div className="lg:col-span-5">
            <DigestSignup source="news-index" />
          </div>
        )}

        {first && type === "tool" && pricingLinks.length > 0 && (
          <aside aria-label="Browse tools by pricing" className="lg:col-span-5">
            <Panel variant="raised" padding="md" className="border-t-2 border-t-primary shadow-raised">
              <Eyebrow as="h2" className="mb-3 text-primary">
                By pricing model
              </Eyebrow>
              <ul className="divide-y divide-border">
                {pricingLinks.map((p) => {
                  const badgeVariant =
                    p.pricing === "open-source" || p.pricing === "free"
                      ? "brand"
                      : p.pricing === "freemium"
                        ? "subtle"
                        : "outline";
                  return (
                    <li key={p.href}>
                      <Link
                        href={p.href}
                        rel="nofollow"
                        className="group flex items-center justify-between gap-3 py-2 text-sm transition-colors first:pt-0 last:pb-0 hover:text-primary"
                      >
                        <Badge variant={badgeVariant} className="lowercase">
                          {p.label}
                        </Badge>
                        <span className="flex items-center gap-2 font-mono text-xs tabular-nums text-muted-foreground group-hover:text-primary">
                          <span>{p.count} tools</span>
                          <ArrowRight className="size-3.5" aria-hidden />
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </Panel>
          </aside>
        )}

        {first && isInstallable && (
          <aside aria-label="Install via CLI" className="lg:col-span-5">
            <Panel variant="recessed" padding="md" className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <Eyebrow className="inline-flex items-center gap-1.5 text-primary">
                  <Terminal className="size-3.5" aria-hidden />
                  Quick install via CLI
                </Eyebrow>
                <Link
                  href="/how-to-use#cli"
                  className="font-mono text-xs text-muted-foreground transition-colors hover:text-primary"
                >
                  CLI docs →
                </Link>
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Install all {all.length} {def.label.toLowerCase()} into{" "}
                <code className="font-mono text-xs text-foreground">
                  ~/.claude/
                </code>{" "}
                or pick a single file for your repo:
              </p>
              <div className="space-y-2">
                <div className="flex items-center gap-1 rounded-full border border-border bg-card py-1.5 pl-4 pr-1.5">
                  <code className="min-w-0 flex-1 truncate font-mono text-xs text-foreground">
                    <span className="select-none text-primary">$ </span>
                    {bulkInstallCmd}
                  </code>
                  <CopyButton
                    text={bulkInstallCmd}
                    iconOnly
                    className="shrink-0 border-0 bg-transparent shadow-none hover:bg-secondary"
                    eventLabel={`listing_cli:${type}_all`}
                  />
                </div>
                <div className="flex items-center gap-1 rounded-full border border-border bg-card py-1.5 pl-4 pr-1.5">
                  <code className="min-w-0 flex-1 truncate font-mono text-xs text-muted-foreground">
                    <span className="select-none text-primary">$ </span>
                    {sampleAddCmd}
                  </code>
                  <CopyButton
                    text={sampleAddCmd}
                    iconOnly
                    className="shrink-0 border-0 bg-transparent shadow-none hover:bg-secondary"
                    eventLabel={`listing_cli:${type}_one`}
                  />
                </div>
              </div>
            </Panel>
          </aside>
        )}
      </header>

      {/* Category index strip */}
      {categoryLinks.length > 1 && (
        <nav
          className="mb-8"
          aria-label={`Browse ${def.label} by category`}
        >
          <Eyebrow as="h2" className="mb-3">
            Browse by category
          </Eyebrow>
          <ul className="flex flex-wrap gap-2">
            {categoryLinks.map((c) => (
              <li key={c.href}>
                <Badge
                  variant="neutral"
                  size="md"
                  className="rounded-full hover:border-foreground hover:bg-secondary hover:text-foreground"
                  asChild
                >
                  <Link href={c.href}>
                    <span>{c.label}</span>
                    <span className="font-mono text-xs font-medium tabular-nums text-muted-foreground">
                      {c.count}
                    </span>
                  </Link>
                </Badge>
              </li>
            ))}
          </ul>
        </nav>
      )}

      {first && (
        <SponsorSlot
          slot="category-banner"
          context={{ path: def.basePath, type }}
          includeHouse={false}
          className="mb-8"
        />
      )}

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
