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
import { KeyTakeaways } from "./ArticleBoxes";
import { DigestSignup } from "@/components/sections/DigestSignup";
import { extractToc } from "@/lib/toc";
import { breadcrumbsFor, graphFor, jsonLdHtml } from "@/lib/seo/jsonld";
import { canonicalUrl } from "@/lib/seo/artifact";
import { titleCaseLabel } from "@/lib/format";
import type { NewsItem, ContentItem } from "@/lib/content/types";
import { sectionHeading } from "@/components/ui/typography";
import { externalLinkProps } from "@/lib/utils";
import { PageHeader } from "./PageHeader";
import { SponsorCard, SponsorSlot } from "@/components/sponsors/SponsorSlot";
import { resolveSponsor } from "@/lib/sponsors";

const KIND_LABELS: Record<NewsItem["kind"], string> = {
  update: "Notable update",
  weekly: "Weekly recap",
  monthly: "Monthly recap",
};

function Sources({ sources }: { sources: NewsItem["sources"] }) {
  if (!sources.length) return null;
  return (
    <section className="mt-8" aria-labelledby="sources-heading">
      <h2 id="sources-heading" className={sectionHeading}>
        Primary sources
      </h2>
      <p className="mt-2 text-sm text-muted-foreground">
        Official announcements, documentation, and release notes verified for
        this report.
      </p>
      <ul className="mt-4 space-y-2 text-sm">
        {sources.map((source) => (
          <li key={source.url}>
            <a
              href={source.url}
              {...externalLinkProps(source.url, { vouch: true })}
              className="font-medium text-primary hover:underline"
            >
              {source.title}
            </a>{" "}
            <span className="text-muted-foreground">— {source.publisher}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

/**
 * News report & recap detail template (NewsArticle JSON-LD). Mirrors
 * GuideDetail's reading measure, primary-source citation block, and sticky TOC
 * rail while framing reports by cadence (notable update, weekly, monthly).
 */
export function NewsDetail({
  item,
  related,
}: {
  item: NewsItem;
  related: ContentItem[];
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
  const metaBadge =
    item.kind === "update"
      ? `${KIND_LABELS[item.kind]} · ${titleCaseLabel(item.category)}`
      : KIND_LABELS[item.kind];

  return (
    <article>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdHtml(graphFor(item)) }}
      />
      <Breadcrumbs items={breadcrumbsFor(item)} />

      <PageHeader className="measure" title={item.title} lead={item.description}>
        <ArticleMeta
          author={item.author}
          date={item.date}
          updated={item.updated}
          reviewed={item.reviewed}
          readingTime={item.readingTime}
          badge={metaBadge}
        />
      </PageHeader>

      <div
        className={
          showRail
            ? "lg:grid lg:grid-cols-[minmax(0,41rem)_18rem] lg:justify-between lg:gap-12"
            : undefined
        }
      >
        <div className="min-w-0 measure">
          <MobileToc items={toc} />

          {item.summary && (
            <p className="mb-8 text-lg leading-relaxed text-foreground">
              {item.summary}
            </p>
          )}

          {item.keyTakeaways.length > 0 && (
            <KeyTakeaways items={item.keyTakeaways} />
          )}

          {item.body && <Markdown source={item.body} />}

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
            <ShareRow url={canonicalUrl(item)} title={item.title} />
            <InstallActions item={item} />
          </div>

          <DigestSignup source="news-detail" className="mt-8" />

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
            <div className="sticky top-24 max-h-[calc(100vh-8rem)] space-y-6 overflow-y-auto overscroll-contain pr-2">
              {railCampaign && (
                <SponsorCard
                  slot="rail"
                  campaign={railCampaign}
                  layout="rail"
                />
              )}
              {withToc && <Toc items={toc} />}
            </div>
          </aside>
        )}
      </div>

      <RelatedItems items={related} />
    </article>
  );
}
