import Link from "next/link";
import { ArrowRight, BookOpen, Newspaper } from "lucide-react";
import { SearchCommandBox } from "@/components/search/SearchCommandBox";
import { TriageLinks, type TriageLane } from "./TriageLinks";
import { Panel } from "@/components/ui/panel";
import { Eyebrow } from "@/components/ui/eyebrow";
import { formatDate, titleCaseLabel } from "@/lib/format";
import type { GuideItem, NewsItem } from "@/lib/content/types";

/**
 * Balanced 2-column editorial masthead:
 *   Left  (7 cols): catalog index meta, Newsreader display H1, value prop,
 *                   elevated ⌘K search bar, and three triage shortcuts.
 *   Right (5 cols): live editorial desk brief showcasing a flagship guide and
 *                   the two latest primary-sourced AI news dispatches so real
 *                   editorial content is immediately visible above the fold.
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
    <section className="grid grid-cols-1 gap-8 border-b border-border pb-12 pt-4 lg:grid-cols-12 lg:items-center lg:gap-12 lg:pb-16 lg:pt-8">
      <div className="lg:col-span-7">
        <p className="font-mono text-xs tabular-nums text-muted-foreground">
          {stats}
        </p>

        <h1 className="mt-4 max-w-3xl font-serif text-4xl font-medium leading-[1.06] tracking-[-0.025em] text-foreground sm:text-5xl lg:text-6xl">
          The field guide to building with AI.
          <br />
          <span className="italic text-primary">Read. Build. Ship.</span>
        </h1>

        <p className="measure mt-6 text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
          In-depth guides, a curated AI tool directory, and a plain-language
          glossary for anyone working with AI — plus ready-to-use agents,
          skills, and commands if you build with Claude Code.
        </p>

        <SearchCommandBox total={total} className="mt-8" />

        <TriageLinks lanes={lanes} />
      </div>

      {(featuredGuide || briefNews.length > 0) && (
        <aside aria-label="Featured from AgentsCamp" className="lg:col-span-5">
          <Panel
            variant="raised"
            padding="none"
            className="overflow-hidden shadow-raised"
          >
            {featuredGuide && (
              <Link
                href={featuredGuide.href}
                className="group block border-b border-border bg-card p-6 transition-colors hover:bg-secondary"
              >
                <div className="flex items-center justify-between gap-2">
                  <Eyebrow
                    as="span"
                    className="inline-flex items-center gap-1.5 text-primary"
                  >
                    <BookOpen className="size-3.5" aria-hidden />
                    Featured guide · {titleCaseLabel(featuredGuide.category)}
                  </Eyebrow>
                  <span className="font-mono text-xs tabular-nums text-muted-foreground">
                    {featuredGuide.readingTime} min
                  </span>
                </div>
                <h2 className="mt-3 font-serif text-2xl font-medium leading-snug tracking-tight text-foreground transition-colors group-hover:text-primary">
                  {featuredGuide.title}
                </h2>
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
            )}

            {briefNews.length > 0 && (
              <div className="bg-background">
                <div className="flex items-center justify-between border-b border-border px-6 py-3">
                  <Eyebrow
                    as="span"
                    className="inline-flex items-center gap-1.5 text-foreground"
                  >
                    <Newspaper
                      className="size-3.5 text-type-indigo-ink"
                      aria-hidden
                    />
                    Latest AI dispatches
                  </Eyebrow>
                  <Link
                    href="/news"
                    className="font-mono text-xs text-primary transition-colors hover:text-primary-hover"
                  >
                    All news →
                  </Link>
                </div>
                <ul className="divide-y divide-border">
                  {briefNews.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="group flex items-start justify-between gap-3 px-6 py-4 transition-colors hover:bg-card"
                      >
                        <div className="min-w-0">
                          <span className="block text-sm font-medium leading-snug text-foreground transition-colors group-hover:text-primary">
                            {item.title}
                          </span>
                          <span className="mt-1 flex flex-wrap items-center gap-2 font-mono text-xs text-muted-foreground">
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
                        </div>
                        <ArrowRight
                          className="mt-1 size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary"
                          aria-hidden
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </Panel>
        </aside>
      )}
    </section>
  );
}
