import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SearchCommandBox } from "@/components/search/SearchCommandBox";
import { TriageLinks, type TriageLane } from "./TriageLinks";
import { Eyebrow } from "@/components/ui/eyebrow";
import { formatDate, titleCaseLabel } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { GuideItem, NewsItem } from "@/lib/content/types";

/**
 * Monumental Apple × Swiss broadsheet front page:
 *   1. Double-rule publication masthead bar with live catalog counts.
 *   2. Full-width sweeping headline combining ultra-tight neo-grotesk with
 *      optical Newsreader italic in AgentsCamp's deep forest-emerald.
 *   3. Asymmetric 5/7 ruled split: editorial deck, Spotlight search pill, and
 *      indexed entry lanes on the left; borderless cover story + 2-column
 *      lower-fold AI dispatch strip on the right.
 */
export function Hero({
  total,
  stats,
  lanes,
  featuredGuide,
  briefNews,
}: {
  total: number;
  stats: string;
  lanes: TriageLane[];
  featuredGuide?: GuideItem;
  briefNews: NewsItem[];
}) {
  return (
    <section className="pb-12 pt-0 lg:pb-16">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border border-t-2 border-t-foreground py-2.5">
        <p className="font-mono text-xs font-medium uppercase tracking-[0.06em] tabular-nums text-muted-foreground">
          <span
            aria-hidden
            className="mr-2 inline-block size-1.5 -translate-y-px rounded-full bg-primary align-middle"
          />
          {stats}
        </p>
        <span className="hidden font-mono text-xs font-semibold uppercase tracking-[0.08em] text-foreground sm:inline">
          Independent AI Field Guide · 2026
        </span>
      </div>

      <div className="py-8 lg:py-12">
        <h1 className="display-hero font-semibold text-foreground">
          The field guide to building with AI.{" "}
          <span className="display-hero-accent text-primary">
            Read. Build. Ship.
          </span>
        </h1>
      </div>

      <div className="grid grid-cols-1 gap-8 border-t border-border pt-8 lg:grid-cols-12 lg:gap-0">
        <div className="flex flex-col justify-between lg:col-span-5 lg:pr-8">
          <div>
            <p className="text-pretty text-base leading-relaxed text-secondary-foreground sm:text-lg">
              In-depth guides, a curated AI tool directory, and a plain-language
              glossary for anyone working with AI — plus ready-to-use agents,
              skills, and commands if you build with Claude Code.
            </p>
            <SearchCommandBox total={total} className="mt-6" />
          </div>

          <TriageLinks lanes={lanes} />
        </div>

        {(featuredGuide || briefNews.length > 0) && (
          <aside
            aria-label="Featured from AgentsCamp"
            className="flex flex-col justify-between border-t border-border pt-8 lg:col-span-7 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0"
          >
            {featuredGuide && (
              <Link
                href={featuredGuide.href}
                className="group block pb-6 lg:pb-8"
              >
                <div className="flex items-center justify-between gap-3">
                  <Eyebrow
                    as="span"
                    className="inline-flex items-center gap-2 text-primary"
                  >
                    <span
                      aria-hidden
                      className="inline-block size-2 bg-primary"
                    />
                    Cover guide · {titleCaseLabel(featuredGuide.category)}
                  </Eyebrow>
                  <span className="font-mono text-xs font-medium uppercase tracking-[0.06em] tabular-nums text-muted-foreground">
                    {featuredGuide.readingTime} min read
                  </span>
                </div>
                <h2 className="display-cover mt-4 text-foreground transition-colors group-hover:text-primary">
                  {featuredGuide.title}
                </h2>
                <p className="mt-4 line-clamp-3 text-base leading-relaxed text-muted-foreground">
                  {featuredGuide.description}
                </p>
                <span className="mt-6 inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.08em] text-foreground underline decoration-border-strong underline-offset-4 transition-colors group-hover:text-primary group-hover:decoration-primary">
                  Read the cover guide
                  <ArrowRight
                    className="size-3.5 text-primary transition-transform group-hover:translate-x-0.5"
                    aria-hidden
                  />
                </span>
              </Link>
            )}

            {briefNews.length > 0 && (
              <div className="border-t border-border pt-6">
                <div className="mb-4 flex items-center justify-between gap-2">
                  <Eyebrow as="span" className="text-foreground">
                    Dispatches ·{" "}
                    <span className="text-muted-foreground">Latest wire</span>
                  </Eyebrow>
                  <Link
                    href="/news"
                    className="font-mono text-xs font-semibold uppercase tracking-[0.08em] text-primary transition-colors hover:text-primary-hover"
                  >
                    All news →
                  </Link>
                </div>
                <ul className="grid grid-cols-1 divide-y divide-border sm:grid-cols-2 sm:divide-x sm:divide-y-0">
                  {briefNews.map((item, idx) => (
                    <li
                      key={item.href}
                      className={cn(
                        idx === 0
                          ? "pb-4 sm:pb-0 sm:pr-6"
                          : "pt-4 sm:pl-6 sm:pt-0",
                      )}
                    >
                      <Link href={item.href} className="group block">
                        <span className="flex flex-wrap items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.06em] tabular-nums text-muted-foreground">
                          <span>
                            {item.kind === "weekly"
                              ? "Weekly recap"
                              : item.kind === "monthly"
                                ? "Monthly recap"
                                : titleCaseLabel(item.category)}
                          </span>
                          {item.date && (
                            <>
                              <span aria-hidden>·</span>
                              <span>{formatDate(item.date)}</span>
                            </>
                          )}
                        </span>
                        <span className="mt-2 block text-base font-semibold leading-snug tracking-[-0.015em] text-foreground transition-colors group-hover:text-primary">
                          {item.title}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        )}
      </div>
    </section>
  );
}
