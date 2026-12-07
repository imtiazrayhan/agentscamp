import Link from "next/link";
import { Markdown } from "./Markdown";
import { Breadcrumbs } from "./Breadcrumbs";
import { RelatedItems } from "./RelatedItems";
import { InstallActions } from "./InstallActions";
import { FaqSection } from "./FaqSection";
import { FiledUnder } from "./FiledUnder";
import { contentTypes } from "@/lib/content/registry";
import { titleCaseLabel, formatDate, pageDates } from "@/lib/format";
import { breadcrumbsFor, graphFor, jsonLdHtml } from "@/lib/seo/jsonld";
import { categoryCollection } from "@/lib/seo/collections";
import type { ContentItem } from "@/lib/content/types";
import { KeyTakeaways } from "./ArticleBoxes";
import { PageHeader } from "./PageHeader";
import { DetailRail } from "./DetailRail";
import { SponsorSlot } from "@/components/sponsors/SponsorSlot";
import { resolveSponsor } from "@/lib/sponsors";

/**
 * Spec-sheet template for the five non-guide types (agent, skill, command, tool,
 * glossary). They differ only in the rail spec sheet and their install action, both of
 * which are already switch-based — so one component, not five.
 *
 * JSON-LD (`graphFor`) and breadcrumbs are carried over verbatim from the old
 * DetailView.
 */
export function ArtifactDetail({
  item,
  related,
  toolCategoryHref,
  toolPricingHref,
  toolAlternativesHref,
  toolAlternatives,
}: {
  item: ContentItem;
  related: ContentItem[];
  toolCategoryHref?: string;
  toolPricingHref?: string;
  toolAlternativesHref?: string;
  toolAlternatives?: ContentItem[];
}) {
  const def = contentTypes[item.type];
  const categoryHref =
    item.type === "tool"
      ? `/tools/category/${item.category}`
      : `${def.basePath}/${item.category}`;
  const hasIndexableCategory =
    item.type !== "tool" &&
    item.type !== "glossary" &&
    Boolean(item.category) &&
    !categoryCollection(item.type, item.category)?.noindex;
  const dates = pageDates(item);
  // Glossary entries have no spec sheet; they only open the desktop rail when a sponsor slot fills it.
  const hasSpecSheet = item.type !== "glossary";
  const sponsorContext = {
    path: item.href,
    type: item.type,
    category: item.category,
    topics: item.topics,
    slug: item.slug,
  };
  const railCampaign = resolveSponsor("rail", sponsorContext);
  const showRail = hasSpecSheet || Boolean(railCampaign);

  return (
    <article>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdHtml(graphFor(item)) }}
      />
      <Breadcrumbs items={breadcrumbsFor(item)} />

      {/* A right rail (spec sheet, alternatives, contents) sits beside the
          header and body. */}
      <div
        className={
          showRail
            ? "lg:grid lg:grid-cols-[minmax(0,41rem)_18rem] lg:justify-between lg:gap-x-12"
            : undefined
        }
      >
      <PageHeader
        className="measure"
        eyebrow={
          <span className="text-sm text-muted-foreground">
            <Link href={def.basePath} className="hover:text-foreground">
              {def.singular}
            </Link>
            {/* Tools link their category from the rail; glossary's "term" is a
                pseudo-category with no page. */}
            {item.type !== "tool" && item.type !== "glossary" && item.category && (
              <>
                {" · "}
                {hasIndexableCategory ? (
                  <Link href={categoryHref} className="hover:text-foreground">
                    {titleCaseLabel(item.category)}
                  </Link>
                ) : (
                  <span>{titleCaseLabel(item.category)}</span>
                )}
              </>
            )}
          </span>
        }
        title={item.title}
        lead={item.description}
      >
        {/* Without a spec sheet (glossary), keep dates inline in the header. */}
        {!hasSpecSheet && dates.date && (
          <p className="mt-4 text-xs text-muted-foreground">
            {dates.label}{" "}
            <time dateTime={dates.date}>{formatDate(dates.date)}</time>
            {dates.reviewed && (
              <>
                {" · Reviewed "}
                <time dateTime={dates.reviewed}>
                  {formatDate(dates.reviewed)}
                </time>
              </>
            )}
          </p>
        )}

        {item.disclosure && (
          <p className="mt-4 rounded-md border border-border bg-secondary/50 px-3.5 py-2.5 text-xs leading-relaxed text-muted-foreground">
            {item.disclosure}
          </p>
        )}

        {/* Glossary entries already lead with a one-sentence definition and open
            their body with the full definition, so rendering summary too repeats
            the same definition three times in a row. Keep summary in JSON-LD/llms.txt. */}
        {item.summary && item.type !== "glossary" && (
          <p className="mt-6 text-lg leading-relaxed text-foreground">
            {item.summary}
          </p>
        )}

        {/* The install action is the primary CTA for these types, so it stays high. */}
        <div className="mt-6">
          <InstallActions item={item} />
          {toolAlternativesHref && (
            <Link
              href={toolAlternativesHref}
              className="mt-3 inline-flex text-sm font-medium text-primary hover:underline lg:hidden"
            >
              Compare {item.title} alternatives
            </Link>
          )}
        </div>
      </PageHeader>

      {showRail && (
        <DetailRail
          item={item}
          showSpecSheet={hasSpecSheet}
          railCampaign={railCampaign}
          categoryHref={toolCategoryHref}
          pricingHref={toolPricingHref}
          alternatives={toolAlternatives}
          alternativesHref={toolAlternativesHref}
        />
      )}

      <div className="min-w-0 measure">
        <KeyTakeaways items={item.keyTakeaways} />

        {item.body && <Markdown source={item.body} />}
        <FaqSection faq={item.faq} />
        <FiledUnder item={item} />
        <SponsorSlot
          slot="article-end"
          context={sponsorContext}
          className="mt-8"
        />
      </div>
      </div>

      <RelatedItems items={related} />
    </article>
  );
}
