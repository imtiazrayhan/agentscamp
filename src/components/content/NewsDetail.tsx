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
import { ExecutiveBrief } from "./ArticleBoxes";
import { DigestSignup } from "@/components/sections/DigestSignup";
import { extractToc } from "@/lib/toc";
import { breadcrumbsFor, graphFor, jsonLdHtml } from "@/lib/seo/jsonld";
import { canonicalUrl } from "@/lib/seo/artifact";
import { titleCaseLabel } from "@/lib/format";
import type { NewsItem, ContentItem } from "@/lib/content/types";
import { sectionHeading } from "@/components/ui/typography";
import { Badge } from "@/components/ui/badge";
import { Panel } from "@/components/ui/panel";
import { externalLinkProps } from "@/lib/utils";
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
    <section
      className="mt-12 border-t border-border pt-8"
      aria-labelledby="sources-heading"
    >
      <h2 id="sources-heading" className={sectionHeading}>
        Primary sources
      </h2>
      <p className="mt-2 text-sm text-muted-foreground">
        Official announcements, documentation, and release notes verified for
        this report.
      </p>
      <Panel variant="raised" padding="none" className="mt-4 overflow-hidden">
        <ul className="divide-y divide-border text-sm">
          {sources.map((source) => (
            <li key={source.url}>
              <a
                href={source.url}
                {...externalLinkProps(source.url, { vouch: true })}
                className="group flex items-baseline justify-between gap-4 px-4 py-3 transition-colors hover:bg-background"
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

  return (
    <article>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdHtml(graphFor(item)) }}
      />
      <Breadcrumbs items={breadcrumbsFor(item)} />

      {/* Full-width newsroom dispatch masthead */}
      <header className="mb-8 border-b border-border pb-6">
        <div className="mb-4 flex flex-wrap items-center gap-2">
          <Badge variant="brand" size="sm">
            {KIND_LABELS[item.kind]}
          </Badge>
          {item.kind === "update" && (
            <Badge variant="subtle" size="sm">
              {titleCaseLabel(item.category)}
            </Badge>
          )}
        </div>

        <h1 className="max-w-4xl font-serif text-3xl font-medium leading-[1.1] tracking-[-0.025em] text-foreground sm:text-4xl lg:text-5xl">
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

          {item.body && <Markdown source={item.body} />}

          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
            <ShareRow
              url={canonicalUrl(item)}
              title={item.title}
              contentType="news"
            />
            <InstallActions item={item} />
          </div>

          <DigestSignup
            source="news-detail"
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
