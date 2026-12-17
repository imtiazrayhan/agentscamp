import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Clock, Terminal } from "lucide-react";
import {
  getCountsByType,
  getFeatured,
  getNewest,
  getByTopic,
  getByAudience,
  getAllContent,
  contentTypes,
  topics,
  audiences,
} from "@/lib/content";
import type { GuideItem, NewsItem } from "@/lib/content/types";
import type { ContentTypeDef } from "@/lib/content/registry";
import { Hero } from "@/components/sections/Hero";
import { RoleStrip } from "@/components/sections/RoleStrip";
import { Section } from "@/components/sections/Section";
import { DigestSignup } from "@/components/sections/DigestSignup";
import { CopyButton } from "@/components/content/CopyButton";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { formatDate, titleCaseLabel } from "@/lib/format";
import { cn, getColorClasses } from "@/lib/utils";
import { site } from "@/lib/site";

const CLI_CMD = "npx agentscamp add skills/dependency-audit";

const EDITORIAL_TYPES: ContentTypeDef[] = [
  contentTypes.guide,
  contentTypes.news,
  contentTypes.tool,
  contentTypes.glossary,
];

const CLAUDE_CODE_TYPES: ContentTypeDef[] = [
  contentTypes.agent,
  contentTypes.skill,
  contentTypes.command,
];

function GuideMetaLine({ item }: { item: GuideItem }) {
  return (
    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs font-medium tabular-nums text-muted-foreground">
      <span className="inline-flex items-center gap-1">
        <Clock className="size-3" aria-hidden />
        {item.readingTime} min
      </span>
      {(item.updated ?? item.date) && (
        <>
          <span aria-hidden>·</span>
          <span>{formatDate(item.updated ?? item.date ?? "")}</span>
        </>
      )}
      {item.author && (
        <>
          <span aria-hidden>·</span>
          <span className="font-sans">{item.author}</span>
        </>
      )}
    </div>
  );
}

function EditorialPillar({
  def,
  count,
  index,
}: {
  def: ContentTypeDef;
  count: number;
  index: number;
}) {
  const Icon = def.icon;
  const accent = getColorClasses(def.id);
  return (
    <Link
      href={def.basePath}
      className="group flex h-full flex-col bg-card p-6 transition-colors hover:bg-secondary lg:p-8"
    >
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-xs font-semibold tabular-nums text-muted-foreground">
          {String(index + 1).padStart(2, "0")}
        </span>
        <Icon className={cn("size-4 shrink-0", accent.text)} aria-hidden />
      </div>
      <p className="display-stat mt-6 text-foreground transition-colors group-hover:text-primary">
        {count.toLocaleString("en-US")}
      </p>
      <h3 className="mt-4 text-lg font-semibold tracking-[-0.02em] text-foreground">
        {def.label}
      </h3>
      <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
        {def.tagline}
      </p>
      <span className="mt-auto inline-flex items-center gap-1.5 pt-6 font-mono text-xs font-semibold uppercase tracking-[0.08em] text-foreground transition-colors group-hover:text-primary">
        Browse
        <ArrowRight
          className="size-3.5 text-primary transition-transform group-hover:translate-x-0.5"
          aria-hidden
        />
      </span>
    </Link>
  );
}

function DarkPillar({
  def,
  count,
}: {
  def: ContentTypeDef;
  count: number;
}) {
  const Icon = def.icon;
  return (
    <Link
      href={def.basePath}
      className="group flex h-full flex-col bg-obsidian p-6 transition-colors hover:bg-obsidian-surface lg:p-8"
    >
      <div className="flex items-center justify-between gap-2">
        <Icon
          className="size-4 shrink-0 text-obsidian-accent"
          aria-hidden
        />
        <ArrowUpRight
          className="size-4 shrink-0 text-obsidian-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-obsidian-accent"
          aria-hidden
        />
      </div>
      <p className="display-stat mt-6 text-obsidian-foreground">
        {count.toLocaleString("en-US")}
      </p>
      <h3 className="mt-4 text-lg font-semibold tracking-[-0.02em] text-obsidian-foreground transition-colors group-hover:text-obsidian-accent">
        {def.label}
      </h3>
      <p className="mt-1.5 text-sm leading-relaxed text-obsidian-muted">
        {def.tagline}
      </p>
    </Link>
  );
}

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
    types: { "application/rss+xml": `${site.url}/feed.xml` },
  },
};

export default function Home() {
  const counts = getCountsByType();
  const total = Object.values(counts).reduce((a, b) => a + b, 0);

  const allNewestGuides = getNewest(8, "guide") as GuideItem[];
  const featuredCandidates = getFeatured("guide", 1) as GuideItem[];
  const featuredGuide = featuredCandidates[0] ?? allNewestGuides[0];
  const latestGuides = allNewestGuides
    .filter((g) => g.href !== featuredGuide?.href)
    .slice(0, 6);
  const leadGuide = latestGuides[0];
  const secondaryGuides = latestGuides.slice(1, 3);
  const railGuides = latestGuides.slice(3, 6);

  const latestNews = getNewest(3, "news") as NewsItem[];

  const topicEntries = topics
    .map((t) => ({ ...t, count: getByTopic(t.slug).length }))
    .filter((t) => t.count > 0)
    .sort((a, b) => b.count - a.count || a.label.localeCompare(b.label));

  const byId = new Map(getAllContent().map((i) => [`${i.type}:${i.slug}`, i]));
  const roleEntries = audiences
    .map((a) => {
      const first = a.startHere[0];
      return {
        slug: a.slug,
        label: a.label,
        description: a.description,
        count: getByAudience(a.slug).length,
        firstStep: first ? byId.get(first)?.title : undefined,
      };
    })
    .filter((a) => a.count > 0);

  const stats = [
    `${total.toLocaleString("en-US")} resources`,
    `${counts.guide} guides`,
    ...(counts.news > 0 ? [`${counts.news} news`] : []),
    `${counts.tool} tools`,
    `${counts.glossary} glossary terms`,
  ].join(" · ");

  const lanes = [
    {
      id: "new",
      question: "New to AI?",
      label: "Start with the glossary",
      href: "/glossary",
    },
    {
      id: "claude-code",
      question: "Building with Claude Code?",
      label: "Developer path",
      href: "/for/developers",
    },
    {
      id: "compare",
      question: "Comparing tools?",
      label: "Tool directory",
      href: "/tools",
    },
  ];

  return (
    <div>
      <Hero
        total={total}
        stats={stats}
        lanes={lanes}
        featuredGuide={featuredGuide}
        briefNews={latestNews.slice(0, 2)}
      />

      {/* 01 — Asymmetric broadsheet feature layout (no uniform card soup) */}
      {leadGuide && (
        <Section
          index="01"
          title="Latest guides"
          description="Deep-dive benchmarks, side-by-side comparisons, and practical engineering playbooks."
          browseHref="/guides"
          browseLabel={`All ${counts.guide} guides`}
        >
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-0">
            <div className="lg:col-span-7 lg:border-r lg:border-border lg:pr-8">
              <article className="pb-8">
                <Link href={leadGuide.href} className="group block">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <Eyebrow as="span">
                      {titleCaseLabel(leadGuide.category)}
                    </Eyebrow>
                    {leadGuide.depth === "cornerstone" && (
                      <span className="font-mono text-xs font-semibold uppercase tracking-[0.08em] text-primary">
                        In-depth
                      </span>
                    )}
                  </div>
                  <h3 className="display-lead mt-3 text-foreground transition-colors group-hover:text-primary">
                    {leadGuide.title}
                  </h3>
                  <p className="mt-3 line-clamp-3 text-base leading-relaxed text-muted-foreground">
                    {leadGuide.description}
                  </p>
                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
                    <GuideMetaLine item={leadGuide} />
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-[0.08em] text-primary">
                      Read
                      <ArrowRight
                        className="size-3.5 transition-transform group-hover:translate-x-0.5"
                        aria-hidden
                      />
                    </span>
                  </div>
                </Link>
              </article>

              {secondaryGuides.length > 0 && (
                <div className="grid grid-cols-1 divide-y divide-border border-t border-border pt-8 sm:grid-cols-2 sm:divide-x sm:divide-y-0">
                  {secondaryGuides.map((item, idx) => (
                    <article
                      key={item.href}
                      className={cn(
                        idx === 0
                          ? "pb-6 sm:pb-0 sm:pr-6"
                          : "pt-6 sm:pl-6 sm:pt-0",
                      )}
                    >
                      <Link
                        href={item.href}
                        className="group flex h-full flex-col"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <Eyebrow as="span">
                            {titleCaseLabel(item.category)}
                          </Eyebrow>
                          {item.depth === "cornerstone" && (
                            <span className="font-mono text-xs font-semibold uppercase tracking-[0.08em] text-primary">
                              In-depth
                            </span>
                          )}
                        </div>
                        <h3 className="mt-2 text-lg font-semibold leading-snug tracking-[-0.02em] text-foreground transition-colors group-hover:text-primary">
                          {item.title}
                        </h3>
                        <p className="mb-4 mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                          {item.description}
                        </p>
                        <div className="mt-auto pt-2">
                          <GuideMetaLine item={item} />
                        </div>
                      </Link>
                    </article>
                  ))}
                </div>
              )}
            </div>

            {railGuides.length > 0 && (
              <ol className="divide-y divide-border border-t border-border pt-6 lg:col-span-5 lg:border-t-0 lg:pl-8 lg:pt-0">
                {railGuides.map((item, i) => (
                  <li
                    key={item.href}
                    className="py-6 first:pt-0 last:pb-0"
                  >
                    <Link
                      href={item.href}
                      className="group flex items-start gap-4"
                    >
                      <span className="mt-1 shrink-0 font-mono text-xs font-semibold tabular-nums text-primary">
                        {String(i + 4).padStart(2, "0")}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <Eyebrow as="span">
                            {titleCaseLabel(item.category)}
                          </Eyebrow>
                          <span className="shrink-0 font-mono text-xs font-medium tabular-nums text-muted-foreground">
                            {item.readingTime} min
                          </span>
                        </div>
                        <h3 className="mt-2 text-base font-semibold leading-snug tracking-[-0.015em] text-foreground transition-colors group-hover:text-primary sm:text-lg">
                          {item.title}
                        </h3>
                        <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                          {item.description}
                        </p>
                      </div>
                    </Link>
                  </li>
                ))}
              </ol>
            )}
          </div>
        </Section>
      )}

      {/* 02 — Full-bleed Apple studio-gray news wire */}
      {latestNews.length > 0 && (
        <div className="full-bleed border-y border-border bg-secondary">
          <Container>
            <Section
              index="02"
              title="Latest AI news"
              description="Primary-sourced model releases, coding-agent updates, and weekly recaps."
              browseHref="/news"
              browseLabel="All news"
              className="border-t-0"
            >
              <div className="grid grid-cols-1 divide-y divide-border lg:grid-cols-3 lg:divide-x lg:divide-y-0">
                {latestNews.map((item, idx) => (
                  <article
                    key={item.href}
                    className={cn(
                      "py-6 first:pt-0 last:pb-0 lg:py-0",
                      idx === 0 && "lg:pr-8",
                      idx === 1 && "lg:px-8",
                      idx === 2 && "lg:pl-8",
                    )}
                  >
                    <Link
                      href={item.href}
                      className="group flex h-full flex-col"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <Eyebrow as="span" className="text-primary">
                          {item.kind === "weekly"
                            ? "Weekly recap"
                            : item.kind === "monthly"
                              ? "Monthly recap"
                              : titleCaseLabel(item.category)}
                        </Eyebrow>
                        {item.date && (
                          <span className="font-mono text-xs font-medium tabular-nums text-muted-foreground">
                            {formatDate(item.date)}
                          </span>
                        )}
                      </div>
                      <h3 className="font-editorial mt-3 text-xl font-medium leading-snug tracking-[-0.018em] text-foreground transition-colors group-hover:text-primary sm:text-2xl">
                        {item.title}
                      </h3>
                      <p className="mb-6 mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                        {item.description}
                      </p>
                      <span className="mt-auto inline-flex items-center justify-between gap-2 font-mono text-xs font-medium tabular-nums text-muted-foreground">
                        <span>{item.readingTime} min read</span>
                        <ArrowRight
                          className="size-3.5 text-primary transition-transform group-hover:translate-x-0.5"
                          aria-hidden
                        />
                      </span>
                    </Link>
                  </article>
                ))}
              </div>
            </Section>
          </Container>
        </div>
      )}

      {/* 03 — Monumental Swiss numeral index + full-bleed dark forest-obsidian showcase */}
      <Section
        index="03"
        title="Explore the hub"
        description="Editorial reference on top, installable Claude Code files and CLI below."
        className="border-t-0"
      >
        <div className="grid grid-cols-1 divide-y divide-border border-y border-border sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {EDITORIAL_TYPES.map((def, i) => (
            <div
              key={def.id}
              className={cn(
                i % 2 === 1 && "sm:border-l sm:border-border lg:border-l-0",
                i >= 2 && "sm:border-t sm:border-border lg:border-t-0",
              )}
            >
              <EditorialPillar def={def} count={counts[def.id]} index={i} />
            </div>
          ))}
        </div>
      </Section>

      <section
        aria-label="For Claude Code"
        className="full-bleed border-y border-obsidian-border bg-obsidian py-16 text-obsidian-foreground"
      >
        <Container>
          <div className="flex flex-col gap-6 border-b border-obsidian-border pb-8 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.1em] text-obsidian-accent">
                <Terminal className="size-3.5" aria-hidden />
                For Claude Code
              </p>
              <h2 className="mt-3 text-2xl font-semibold leading-[1.1] tracking-[-0.03em] text-obsidian-foreground sm:text-3xl lg:text-4xl">
                Drop-in Markdown files for{" "}
                <span className="font-editorial font-medium italic text-obsidian-accent">
                  real workflows.
                </span>
              </h2>
              <p className="measure mt-3 text-sm leading-relaxed text-obsidian-muted sm:text-base">
                Copy files directly into{" "}
                <code className="font-mono text-xs text-obsidian-foreground">
                  .claude/
                </code>{" "}
                or install via the zero-dependency{" "}
                <Link
                  href="/how-to-use#cli"
                  className="font-medium text-obsidian-foreground underline decoration-obsidian-border-strong underline-offset-4 transition-colors hover:text-obsidian-accent hover:decoration-obsidian-accent"
                >
                  agentscamp CLI
                </Link>
                .
              </p>
            </div>
            <div className="inline-flex max-w-full items-center gap-2 self-start rounded-full border border-obsidian-border-strong bg-obsidian-surface py-1.5 pl-4 pr-1.5 lg:self-auto">
              <code className="truncate font-mono text-xs text-obsidian-foreground">
                <span className="select-none text-obsidian-accent">$ </span>
                {CLI_CMD}
              </code>
              <CopyButton
                text={CLI_CMD}
                iconOnly
                className="shrink-0 border-0 bg-transparent px-2 text-obsidian-muted shadow-none hover:bg-obsidian-border hover:text-obsidian-foreground"
                eventLabel="home_install"
              />
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-px border border-obsidian-border bg-obsidian-border md:grid-cols-3">
            {CLAUDE_CODE_TYPES.map((def) => (
              <DarkPillar key={def.id} def={def} count={counts[def.id]} />
            ))}
          </div>
        </Container>
      </section>

      {/* 04 — Razor-sharp 3×3 Swiss role matrix */}
      {roleEntries.length > 0 && <RoleStrip roles={roleEntries} index="04" />}

      {/* 05 — Ruled broadsheet topic index ledger */}
      <Section
        index="05"
        title="Browse by topic"
        description="Cross-cutting collections across guides, tools, glossary terms, and installables."
        browseHref="/topics"
        browseLabel="All topics"
      >
        <ul className="grid grid-cols-1 gap-x-8 border-t border-border sm:grid-cols-2 lg:grid-cols-3">
          {topicEntries.map((t) => (
            <li key={t.slug} className="border-b border-border">
              <Link
                href={`/topics/${t.slug}`}
                className="group flex items-baseline justify-between gap-4 py-3 transition-colors"
              >
                <span className="text-base font-semibold text-foreground transition-colors group-hover:text-primary">
                  {t.label}
                </span>
                <span className="inline-flex shrink-0 items-center gap-2 font-mono text-xs font-medium tabular-nums text-muted-foreground group-hover:text-primary">
                  <span>{t.count}</span>
                  <ArrowUpRight
                    className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden
                  />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <DigestSignup source="home" layout="horizontal" className="mt-4" />
    </div>
  );
}
