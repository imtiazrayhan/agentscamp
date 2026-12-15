import Link from "next/link";
import { ArrowLeft, ArrowRight, ExternalLink, Github } from "lucide-react";
import { Markdown } from "./Markdown";
import { Breadcrumbs } from "./Breadcrumbs";
import { RelatedItems } from "./RelatedItems";
import { InstallActions, MarkdownLink } from "./InstallActions";
import { FaqSection } from "./FaqSection";
import { FiledUnder } from "./FiledUnder";
import { MobileToc } from "./MobileToc";
import { contentTypes } from "@/lib/content/registry";
import { titleCaseLabel, formatDate, pageDates } from "@/lib/format";
import { breadcrumbsFor, graphFor, jsonLdHtml } from "@/lib/seo/jsonld";
import { categoryCollection } from "@/lib/seo/collections";
import { extractToc } from "@/lib/toc";
import type { ContentItem, ToolItem } from "@/lib/content/types";
import { KeyTakeaways, SummaryBrief } from "./ArticleBoxes";
import { DetailRail } from "./DetailRail";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Panel } from "@/components/ui/panel";
import { SponsorSlot } from "@/components/sponsors/SponsorSlot";
import { resolveSponsor } from "@/lib/sponsors";
import { cn, externalLinkProps, getColorClasses } from "@/lib/utils";

const host = (url: string) => new URL(url).hostname.replace(/^www\./, "");

function pricingVariantFor(pricing: ToolItem["pricing"]) {
  if (pricing === "open-source" || pricing === "free") return "brand" as const;
  if (pricing === "freemium") return "subtle" as const;
  return "outline" as const;
}

/** True when `summary` repeats the opening sentence of `body` (ignoring punctuation/markdown). */
function isDuplicateOfBody(summary?: string, body?: string): boolean {
  if (!summary || !body) return false;
  const norm = (s: string) =>
    s
      .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  const s = norm(summary).slice(0, 36);
  const b = norm(body).slice(0, 140);
  return s.length >= 20 && b.includes(s);
}

/**
 * Purpose-built detail templates for:
 *   - Tools (split product profile card + CTA deck + review & spec rail)
 *   - Claude Code installables (split developer workbench header + copy/CLI panel)
 *   - Glossary terms (encyclopedia definition card + deep-dive explanation)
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
  const Icon = def.icon;
  const accent = getColorClasses(item.type);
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
  const toc = item.body ? extractToc(item.body) : [];
  const hasSpecSheet = item.type !== "glossary";
  const sponsorContext = {
    path: item.href,
    type: item.type,
    category: item.category,
    topics: item.topics,
    slug: item.slug,
  };
  const railCampaign = resolveSponsor("rail", sponsorContext);
  const showRail = hasSpecSheet || Boolean(railCampaign) || toc.length >= 2;

  return (
    <article>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdHtml(graphFor(item)) }}
      />
      <Breadcrumbs items={breadcrumbsFor(item)} />

      {/* 1. TOOL PROFILE MASTHEAD */}
      {item.type === "tool" && (
        <Panel
          variant="raised"
          padding="none"
          asChild
          className="mb-8 overflow-hidden shadow-raised"
        >
          <header className="grid grid-cols-1 lg:grid-cols-12">
            <div className="p-6 lg:col-span-8 lg:p-8">
              <div className="flex flex-wrap items-center gap-2">
                {toolCategoryHref ? (
                  <Badge variant="neutral" size="sm" asChild>
                    <Link
                      href={toolCategoryHref}
                      className="hover:border-primary-border hover:bg-primary-soft hover:text-primary"
                    >
                      {titleCaseLabel(item.category)}
                    </Link>
                  </Badge>
                ) : (
                  <Badge variant="subtle" size="sm">
                    {titleCaseLabel(item.category)}
                  </Badge>
                )}
                {toolPricingHref ? (
                  <Badge
                    variant={pricingVariantFor(item.pricing)}
                    size="sm"
                    asChild
                    className="lowercase"
                  >
                    <Link href={toolPricingHref}>
                      {item.pricing.replace("-", " ")}
                    </Link>
                  </Badge>
                ) : (
                  <Badge
                    variant={pricingVariantFor(item.pricing)}
                    size="sm"
                    className="lowercase"
                  >
                    {item.pricing.replace("-", " ")}
                  </Badge>
                )}
                {item.deprecated && (
                  <Badge variant="outline" size="sm">
                    Deprecated
                  </Badge>
                )}
                <span className="font-mono text-xs text-muted-foreground">
                  {host(item.url)}
                </span>
              </div>

              <h1 className="mt-4 font-serif text-3xl font-medium leading-[1.1] tracking-[-0.02em] text-foreground sm:text-4xl lg:text-5xl">
                {item.title}
              </h1>

              <p className="measure mt-3 text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
                {item.description}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-border pt-4 font-mono text-xs text-muted-foreground">
                {item.os.length > 0 && <span>{item.os.join(" · ")}</span>}
                {item.license && <span>License: {item.license}</span>}
                {dates.date && (
                  <span>
                    {dates.label}{" "}
                    <time dateTime={dates.date}>{formatDate(dates.date)}</time>
                  </span>
                )}
              </div>
            </div>

            <div className="flex flex-col justify-center gap-3 border-t border-border bg-secondary p-6 lg:col-span-4 lg:border-l lg:border-t-0 lg:p-8">
              <Button asChild size="lg" className="w-full">
                <a href={item.url} {...externalLinkProps(item.url)}>
                  Visit {host(item.url)} <ExternalLink className="size-4" />
                </a>
              </Button>
              {item.repo && (
                <Button asChild variant="outline" className="w-full">
                  <a href={item.repo} {...externalLinkProps(item.repo)}>
                    <Github className="size-4" /> View source
                  </a>
                </Button>
              )}
              {toolAlternativesHref && (
                <Button asChild variant="outline" className="w-full">
                  <Link href={toolAlternativesHref}>
                    Compare alternatives
                    <ArrowRight className="size-4" />
                  </Link>
                </Button>
              )}
              <div className="pt-1 text-center">
                <MarkdownLink item={item} />
              </div>
            </div>
          </header>
        </Panel>
      )}

      {/* 2. GLOSSARY ENCYCLOPEDIA CARD */}
      {item.type === "glossary" && (
        <Panel
          variant="raised"
          padding="none"
          asChild
          className="mb-8 overflow-hidden shadow-raised"
        >
          <header>
            <div className="p-6 lg:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Eyebrow
                  as="div"
                  className="inline-flex items-center gap-1.5 text-primary"
                >
                  <Icon className={cn("size-3.5", accent.text)} aria-hidden />
                  AI Glossary
                </Eyebrow>
                <Link
                  href="/glossary"
                  className="inline-flex items-center gap-1 font-mono text-xs text-muted-foreground transition-colors hover:text-primary"
                >
                  <ArrowLeft className="size-3.5" aria-hidden />
                  All terms A–Z
                </Link>
              </div>

              <h1 className="mt-4 font-serif text-3xl font-medium leading-[1.1] tracking-[-0.02em] text-foreground sm:text-4xl lg:text-5xl">
                {item.title}
              </h1>

              {dates.date && (
                <p className="mt-3 font-mono text-xs text-muted-foreground">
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
            </div>

            <div className="border-t border-border bg-secondary p-6 lg:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Eyebrow className="text-primary">In plain language</Eyebrow>
                <MarkdownLink item={item} />
              </div>
              <p className="measure mt-3 text-lg leading-relaxed text-foreground sm:text-xl">
                {item.description}
              </p>
            </div>
          </header>
        </Panel>
      )}

      {/* 3. CLAUDE CODE INSTALLABLE WORKBENCH HEADER (Agent / Skill / Command) */}
      {(item.type === "agent" ||
        item.type === "skill" ||
        item.type === "command") && (
        <Panel
          variant="raised"
          padding="none"
          asChild
          className="mb-8 overflow-hidden shadow-raised"
        >
          <header className="grid grid-cols-1 lg:grid-cols-12">
            <div className="flex flex-col p-6 lg:col-span-7 lg:p-8">
              <Eyebrow as="div" className="inline-flex items-center gap-1.5">
                <Icon className={cn("size-3.5", accent.text)} aria-hidden />
                <Link
                  href={def.basePath}
                  className="transition-colors hover:text-foreground"
                >
                  {def.singular}
                </Link>
                {item.category && (
                  <>
                    <span aria-hidden>·</span>
                    {hasIndexableCategory ? (
                      <Link
                        href={categoryHref}
                        className="transition-colors hover:text-foreground"
                      >
                        {titleCaseLabel(item.category)}
                      </Link>
                    ) : (
                      <span>{titleCaseLabel(item.category)}</span>
                    )}
                  </>
                )}
              </Eyebrow>

              <h1 className="mt-4 font-serif text-3xl font-medium leading-[1.1] tracking-[-0.02em] text-foreground sm:text-4xl lg:text-5xl">
                {item.title}
              </h1>

              <p className="measure mt-3 text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
                {item.summary ?? item.description}
              </p>

              {item.summary && item.description !== item.summary && (
                <details className="mt-4 rounded-md border border-border bg-background px-4 py-3 text-sm">
                  <summary className="cursor-pointer select-none font-mono text-xs font-medium text-muted-foreground hover:text-foreground">
                    Claude trigger description
                  </summary>
                  <p className="mt-2 leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </details>
              )}

              <div className="mt-auto flex flex-wrap items-center gap-2 pt-6">
                {item.type === "agent" && (
                  <>
                    <Badge variant="brand" className="lowercase">
                      model: {item.model}
                    </Badge>
                    {item.tools?.length ? (
                      <Badge variant="subtle">
                        {item.tools.length}{" "}
                        {item.tools.length === 1 ? "tool" : "tools"}
                      </Badge>
                    ) : (
                      <Badge variant="subtle">all tools</Badge>
                    )}
                  </>
                )}
                {item.type === "skill" && (
                  <>
                    {item.userInvocable && (
                      <Badge variant="code">/{item.slug}</Badge>
                    )}
                    {item.version && (
                      <Badge variant="subtle">v{item.version}</Badge>
                    )}
                    {item.multiFile && (
                      <Badge variant="subtle">multi-file</Badge>
                    )}
                  </>
                )}
                {item.type === "command" && (
                  <>
                    <Badge variant="code">/{item.slug}</Badge>
                    {item.model && (
                      <Badge variant="brand" className="lowercase">
                        model: {item.model}
                      </Badge>
                    )}
                  </>
                )}
                {dates.date && (
                  <span className="ml-auto font-mono text-xs text-muted-foreground">
                    {dates.label}{" "}
                    <time dateTime={dates.date}>{formatDate(dates.date)}</time>
                  </span>
                )}
              </div>
            </div>

            <div className="border-t border-border bg-secondary p-6 lg:col-span-5 lg:border-l lg:border-t-0 lg:p-8">
              <InstallActions item={item} embedded />
            </div>
          </header>
        </Panel>
      )}

      {/* Body + Sticky Right Rail */}
      <div
        className={
          showRail
            ? "lg:grid lg:grid-cols-[minmax(0,1fr)_17rem] lg:gap-8 xl:grid-cols-[minmax(0,1fr)_18rem] xl:gap-12"
            : "max-w-4xl"
        }
      >
        <div className="min-w-0">
          <MobileToc items={toc} />

          {/* For tools, only surface summary card when it adds context not repeated at the start of body */}
          {item.type === "tool" &&
            item.summary &&
            !isDuplicateOfBody(item.summary, item.body) && (
              <SummaryBrief summary={item.summary} />
            )}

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
      </div>

      <RelatedItems items={related} />
    </article>
  );
}
