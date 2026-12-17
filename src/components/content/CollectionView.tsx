import { Breadcrumbs } from "./Breadcrumbs";
import { CollectionFilterGrid } from "./CollectionFilterGrid";
import { collectionGraph, type Crumb, jsonLdHtml } from "@/lib/seo/jsonld";
import { latestDate } from "@/lib/content";
import { toCard } from "@/lib/content/card";
import type { ContentItem, ContentTypeId, ToolItem } from "@/lib/content/types";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Panel } from "@/components/ui/panel";
import { contentTypes } from "@/lib/content/registry";
import { formatDate } from "@/lib/format";
import { cn, getColorClasses } from "@/lib/utils";

function countLabel(items: ContentItem[]): string {
  const n = items.length;
  const types = new Set(items.map((i) => i.type));
  if (types.size !== 1) return `${n} ${n === 1 ? "resource" : "resources"}`;
  const def = contentTypes[items[0].type];
  if (def.id === "news")
    return `${n} ${n === 1 ? "news report" : "news reports"}`;
  const plural = def.id === "glossary" ? "terms" : def.label;
  return `${n} ${(n === 1 ? def.singular : plural).toLowerCase()}`;
}

function CollectionSnapshot({
  items,
  typeTotals,
}: {
  items: ContentItem[];
  typeTotals?: { type: ContentTypeId; total: number }[];
}) {
  const typeCounts = new Map<ContentTypeId, number>();
  if (typeTotals && typeTotals.length > 0) {
    for (const row of typeTotals) typeCounts.set(row.type, row.total);
  } else {
    for (const it of items) {
      typeCounts.set(it.type, (typeCounts.get(it.type) ?? 0) + 1);
    }
  }
  const mixed = typeCounts.size > 1;
  const updated = latestDate(items);

  if (mixed) {
    const breakdown = [...typeCounts.entries()].sort((a, b) => b[1] - a[1]);
    return (
      <Panel variant="raised" padding="md" className="shadow-raised">
        <Eyebrow className="mb-3 text-primary">In this collection</Eyebrow>
        <ul className="divide-y divide-border text-sm">
          {breakdown.map(([type, n]) => {
            const def = contentTypes[type];
            const Icon = def.icon;
            const accent = getColorClasses(type);
            return (
              <li
                key={type}
                className="flex items-center justify-between gap-3 py-2 first:pt-0 last:pb-0"
              >
                <span className="inline-flex items-center gap-2 text-foreground">
                  <Icon className={cn("size-3.5", accent.text)} aria-hidden />
                  <span>{def.label}</span>
                </span>
                <span className="font-mono text-xs tabular-nums text-muted-foreground">
                  {n}
                </span>
              </li>
            );
          })}
        </ul>
      </Panel>
    );
  }

  const onlyType = items[0]?.type;
  if (onlyType === "tool") {
    const tools = items as ToolItem[];
    const openOrFree = tools.filter(
      (t) => t.pricing === "open-source" || t.pricing === "free",
    ).length;
    const freemium = tools.filter((t) => t.pricing === "freemium").length;
    const paid = tools.filter(
      (t) => t.pricing === "paid" || t.pricing === "enterprise",
    ).length;
    return (
      <Panel variant="raised" padding="md" className="shadow-raised">
        <Eyebrow className="mb-3 text-primary">Pricing snapshot</Eyebrow>
        <dl className="divide-y divide-border text-sm">
          <div className="flex items-center justify-between py-2 first:pt-0">
            <dt className="text-muted-foreground">Free &amp; open source</dt>
            <dd className="font-mono text-xs font-medium tabular-nums text-primary">
              {openOrFree}
            </dd>
          </div>
          <div className="flex items-center justify-between py-2">
            <dt className="text-muted-foreground">Freemium</dt>
            <dd className="font-mono text-xs tabular-nums text-foreground">
              {freemium}
            </dd>
          </div>
          <div className="flex items-center justify-between py-2 last:pb-0">
            <dt className="text-muted-foreground">Paid &amp; enterprise</dt>
            <dd className="font-mono text-xs tabular-nums text-foreground">
              {paid}
            </dd>
          </div>
        </dl>
      </Panel>
    );
  }

  return (
    <Panel variant="raised" padding="md" className="shadow-raised">
      <Eyebrow className="mb-3 text-primary">Collection details</Eyebrow>
      <dl className="divide-y divide-border text-sm">
        <div className="flex items-center justify-between py-2 first:pt-0">
          <dt className="text-muted-foreground">Entries</dt>
          <dd className="font-mono text-xs font-medium tabular-nums text-foreground">
            {items.length.toLocaleString("en-US")}
          </dd>
        </div>
        {updated && (
          <div className="flex items-center justify-between py-2 last:pb-0">
            <dt className="text-muted-foreground">Latest update</dt>
            <dd className="font-mono text-xs tabular-nums text-foreground">
              {formatDate(updated)}
            </dd>
          </div>
        )}
      </dl>
    </Panel>
  );
}

/**
 * Server-rendered collection page (category / topic / pricing / role / alternatives).
 * Emits CollectionPage + ItemList + BreadcrumbList JSON-LD in exact render parity.
 */
export function CollectionView({
  title,
  description,
  path,
  items,
  crumbs,
  intro,
  banner,
  list,
  after,
  faq,
  totalCount,
  typeTotals,
}: {
  title: string;
  description: string;
  path: string;
  items: ContentItem[];
  crumbs: Crumb[];
  intro?: React.ReactNode;
  banner?: React.ReactNode;
  list?: React.ReactNode;
  /** Optional content rendered below the list (e.g. visible FaqSection paired 1:1 with `faq`). */
  after?: React.ReactNode;
  /** Optional FAQ entries emitted as FAQPage JSON-LD inside the connected @graph. */
  faq?: { q: string; a: string }[];
  /** True uncapped total when `items` is a capped render slice (e.g. role paths). */
  totalCount?: number;
  /** True uncapped per-type breakdown for the header snapshot card. */
  typeTotals?: { type: ContentTypeId; total: number }[];
}) {
  const mixedTypes = new Set(items.map((i) => i.type)).size > 1;
  const cardItems = list ? [] : items.map(toCard);
  const headerCount =
    totalCount !== undefined
      ? `${totalCount.toLocaleString("en-US")} resources`
      : countLabel(items);

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdHtml(
            collectionGraph({
              path,
              name: title,
              description,
              items,
              crumbs,
              lastModified: latestDate(items),
              faq,
            }),
          ),
        }}
      />
      <Breadcrumbs items={crumbs} />

      <header className="mb-8 border-b-2 border-foreground pb-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-8">
            <Eyebrow className="mb-3 text-primary">{headerCount}</Eyebrow>
            <h1 className="text-3xl font-bold leading-[1.06] tracking-[-0.032em] text-foreground sm:text-4xl lg:text-5xl">
              {title}
            </h1>
            <p className="measure mt-4 text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
              {description}
            </p>
          </div>

          {items.length > 0 && (
            <div className="lg:col-span-4">
              <CollectionSnapshot items={items} typeTotals={typeTotals} />
            </div>
          )}
        </div>

        {intro && <div className="mt-6">{intro}</div>}
      </header>

      {banner}

      {list ?? (
        <>
          <Eyebrow as="h2" className="mb-4">
            {countLabel(items)}
          </Eyebrow>
          <CollectionFilterGrid items={cardItems} mixedTypes={mixedTypes} />
        </>
      )}

      {after}
    </div>
  );
}
