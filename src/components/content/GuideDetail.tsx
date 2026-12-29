import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Markdown } from "./Markdown";
import { Breadcrumbs } from "./Breadcrumbs";
import { RelatedItems } from "./RelatedItems";
import { InstallActions } from "./InstallActions";
import { ShareRow } from "./ShareRow";
import { FaqSection } from "./FaqSection";
import { Toc } from "./Toc";
import { MobileToc } from "./MobileToc";
import { ArticleMeta } from "./ArticleMeta";
import { FiledUnder } from "./FiledUnder";
import { AuthorBox } from "./AuthorBox";
import { ExecutiveBrief, StepsAtAGlance } from "./ArticleBoxes";
import { GuideInstallStrip } from "./GuideInstallStrip";
import { ClaudePlanPicker } from "@/components/calculators/ClaudePlanPicker";
import { GuideWidget } from "./GuideWidget";
import { hasSummaryTableCta, SummaryTableCta } from "./SummaryTableCta";
import { DigestSignup } from "@/components/sections/DigestSignup";
import { extractToc } from "@/lib/toc";
import { breadcrumbsFor, graphFor, jsonLdHtml } from "@/lib/seo/jsonld";
import { canonicalUrl } from "@/lib/seo/artifact";
import { categoryCollection } from "@/lib/seo/collections";
import { titleCaseLabel } from "@/lib/format";
import type { GuideItem, ContentItem } from "@/lib/content/types";
import { sectionHeading } from "@/components/ui/typography";
import { Badge } from "@/components/ui/badge";
import { Panel } from "@/components/ui/panel";
import { externalLinkProps } from "@/lib/utils";
import { SponsorCard, SponsorSlot } from "@/components/sponsors/SponsorSlot";
import { resolveSponsor } from "@/lib/sponsors";

function Sources({ sources }: { sources: GuideItem["sources"] }) {
  if (!sources.length) return null;
  return (
    <section
      className="mt-12 border-t border-border pt-8"
      aria-labelledby="sources-heading"
    >
      <h2 id="sources-heading" className={sectionHeading}>
        Sources and further reading
      </h2>
      <p className="mt-2 text-sm text-muted-foreground">
        Primary documentation used to verify this guide.
      </p>
      <Panel variant="raised" padding="none" className="mt-4 overflow-hidden">
        <ul className="divide-y divide-border text-sm">
          {sources.map((source) => (
            <li key={source.url}>
              <a
                href={source.url}
                {...externalLinkProps(source.url, { vouch: true })}
                className="group flex items-baseline justify-between gap-4 px-4 py-3 transition-colors hover:bg-secondary"
              >
                <span className="min-w-0">
                  <span className="font-medium text-foreground transition-colors group-hover:text-primary">
                    {source.title}
                  </span>
                  <span className="ml-2 font-mono text-xs text-muted-foreground">
                    {source.publisher}
                  </span>
                </span>
                <ArrowUpRight
                  className="size-3.5 shrink-0 text-muted-foreground transition-colors group-hover:text-primary"
                  aria-hidden
                />
              </a>
            </li>
          ))}
        </ul>
      </Panel>
    </section>
  );
}

/**
 * Long-form editorial guide template. Full-width editorial masthead above a
 * 2-column reading grid (44rem text measure with wide-breakout tables/code
 * beside a sticky 18rem TOC + sponsor rail).
 */
export function GuideDetail({
  item,
  related,
  installables = [],
}: {
  item: GuideItem;
  related: ContentItem[];
  installables?: ContentItem[];
}) {
  const toc = item.body ? extractToc(item.body) : [];
  const withToc = toc.length >= 2;
  const sponsorContext = {
    path: item.href,
    type: item.type,
    category: item.category,
    topics: item.topics,
    slug: item.slug,
  };
  const railCampaign = resolveSponsor("rail", sponsorContext);
  const showRail = withToc || Boolean(railCampaign);
  const hasIndexableCategory =
    Boolean(item.category) && !categoryCollection("guide", item.category)?.noindex;

  const body = item.body && (
    <Markdown
      source={item.body}
      afterFirstTable={
        hasSummaryTableCta(item.slug) ? (
          <SummaryTableCta
            slug={item.slug}
            sponsorContext={sponsorContext}
          />
        ) : undefined
      }
    />
  );

  return (
    <article>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdHtml(graphFor(item)) }}
      />
      <Breadcrumbs items={breadcrumbsFor(item)} />

      {/* Full-width Apple × Swiss broadsheet article masthead */}
      <header className="mb-8 border-b-2 border-foreground pb-6">
        <div className="mb-4 flex flex-wrap items-center gap-2">
          {hasIndexableCategory ? (
            <Badge variant="neutral" size="sm" asChild>
              <Link
                href={`/guides/${item.category}`}
                className="hover:border-foreground hover:bg-secondary hover:text-foreground"
              >
                {titleCaseLabel(item.category)}
              </Link>
            </Badge>
          ) : (
            <Badge variant="subtle" size="sm">
              {titleCaseLabel(item.category)}
            </Badge>
          )}
          {item.depth === "cornerstone" && (
            <Badge variant="brand" size="sm">
              In-depth guide
            </Badge>
          )}
        </div>

        <h1 className="display-article max-w-4xl text-foreground">
          {item.title}
        </h1>

        <p className="mt-4 max-w-4xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
          {item.description}
        </p>

        <ArticleMeta
          author={item.author}
          date={item.date}
          updated={item.updated}
          reviewed={item.reviewed}
          readingTime={item.readingTime}
          actions={<InstallActions item={item} />}
        />
      </header>

      <div
        className={
          showRail
            ? "lg:grid lg:grid-cols-[minmax(0,1fr)_17rem] lg:gap-8 xl:grid-cols-[minmax(0,1fr)_18rem] xl:gap-12"
            : "max-w-4xl"
        }
      >
        <div className="min-w-0">
          <MobileToc items={toc} />

          <ExecutiveBrief
            summary={item.summary}
            takeaways={item.keyTakeaways}
          />
          <StepsAtAGlance steps={item.howtoSteps} />
          {installables.length > 0 && (
            <GuideInstallStrip items={installables} />
          )}
          {item.slug === "claude-plans-compared-2026" ? (
            <ClaudePlanPicker>{body}</ClaudePlanPicker>
          ) : (
            <>
              <GuideWidget slug={item.slug} />
              {body}
            </>
          )}

          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
            <ShareRow
              url={canonicalUrl(item)}
              title={item.title}
              contentType="guide"
            />
            <InstallActions item={item} />
          </div>

          <DigestSignup
            source="guide-detail"
            feedHref="/guides/feed.xml"
            feedLabel="Guides RSS"
            layout="horizontal"
            className="mt-8"
          />

          <Sources sources={item.sources} />
          <FaqSection faq={item.faq} />
          <FiledUnder item={item} />
          <SponsorSlot
            slot="article-end"
            context={sponsorContext}
            className="mt-8"
          />
          <AuthorBox name={item.author} />
        </div>

        {showRail && (
          <aside className="hidden lg:block">
            <div className="sticky top-24 max-h-[calc(100vh-8rem)] space-y-6 overflow-y-auto overscroll-contain pr-1">
              {withToc && <Toc items={toc} />}
              {railCampaign && (
                <SponsorCard
                  slot="rail"
                  campaign={railCampaign}
                  layout="rail"
                />
              )}
            </div>
          </aside>
        )}
      </div>

      <RelatedItems items={related} />
    </article>
  );
}
