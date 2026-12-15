import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Terminal } from "lucide-react";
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
import { ContentGrid } from "@/components/content/ContentGrid";
import { ContentCard } from "@/components/content/ContentCard";
import { CopyButton } from "@/components/content/CopyButton";
import { Panel } from "@/components/ui/panel";
import { Badge } from "@/components/ui/badge";
import { Eyebrow } from "@/components/ui/eyebrow";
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

function PillarTile({ def, count }: { def: ContentTypeDef; count: number }) {
  const Icon = def.icon;
  const accent = getColorClasses(def.id);
  return (
    <Panel variant="interactive" padding="md" asChild>
      <Link href={def.basePath} className="group flex h-full flex-col">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-2 font-serif text-xl font-medium leading-snug text-foreground transition-colors group-hover:text-primary">
            <Icon className={cn("size-4 shrink-0", accent.text)} aria-hidden />
            {def.label}
          </span>
          <span className="font-mono text-xs tabular-nums text-muted-foreground">
            {count.toLocaleString("en-US")}
          </span>
        </div>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          {def.tagline}
        </p>
        <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-medium text-primary">
          Browse
          <ArrowRight
            className="size-3.5 transition-transform group-hover:translate-x-0.5"
            aria-hidden
          />
        </span>
      </Link>
    </Panel>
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

      {/* Content-first: latest guides surface immediately after the masthead */}
      {latestGuides.length > 0 && (
        <Section
          title="Latest guides"
          description="Deep-dive benchmarks, side-by-side comparisons, and practical engineering playbooks."
          browseHref="/guides"
          browseLabel={`All ${counts.guide} guides`}
        >
          <ContentGrid>
            {latestGuides.map((item) => (
              <ContentCard key={item.href} item={item} showType={false} />
            ))}
          </ContentGrid>
        </Section>
      )}

      {latestNews.length > 0 && (
        <Section
          title="Latest AI news"
          description="Primary-sourced model releases, coding-agent updates, and weekly recaps."
          browseHref="/news"
          browseLabel="All news"
        >
          <ContentGrid>
            {latestNews.map((item) => (
              <ContentCard key={item.href} item={item} showType={false} />
            ))}
          </ContentGrid>
        </Section>
      )}

      {/* Symmetrical 2-tier hub directory: 4 editorial pillars + 3 Claude Code workbench pillars */}
      <Section
        title="Explore the hub"
        description="Editorial reference on top, installable Claude Code files and CLI below."
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {EDITORIAL_TYPES.map((def) => (
            <PillarTile key={def.id} def={def} count={counts[def.id]} />
          ))}
        </div>

        <Panel variant="recessed" padding="md" className="mt-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <Eyebrow className="inline-flex items-center gap-1.5 text-primary">
                <Terminal className="size-3.5" aria-hidden />
                For Claude Code
              </Eyebrow>
              <p className="mt-1 text-sm text-muted-foreground">
                Drop-in Markdown artifacts for{" "}
                <code className="font-mono text-xs text-foreground">
                  .claude/
                </code>{" "}
                — copy files directly or install with the{" "}
                <Link
                  href="/how-to-use#cli"
                  className="font-medium text-foreground underline decoration-border-strong underline-offset-4 transition-colors hover:text-primary hover:decoration-primary"
                >
                  agentscamp CLI
                </Link>
                .
              </p>
            </div>
            <div className="inline-flex max-w-full items-center gap-1 self-start rounded-md border border-border bg-card py-1.5 pl-3 pr-1.5 shadow-card lg:self-auto">
              <code className="truncate font-mono text-xs text-foreground">
                <span className="select-none text-primary">$ </span>
                {CLI_CMD}
              </code>
              <CopyButton
                text={CLI_CMD}
                iconOnly
                className="shrink-0 border-0 bg-transparent shadow-none hover:bg-secondary"
                eventLabel="home_install"
              />
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
            {CLAUDE_CODE_TYPES.map((def) => (
              <PillarTile key={def.id} def={def} count={counts[def.id]} />
            ))}
          </div>
        </Panel>
      </Section>

      {roleEntries.length > 0 && <RoleStrip roles={roleEntries} />}

      <Section
        title="Browse by topic"
        description="Cross-cutting collections across guides, tools, glossary terms, and installables."
        browseHref="/topics"
        browseLabel="All topics"
      >
        <ul className="flex flex-wrap gap-2">
          {topicEntries.map((t) => (
            <li key={t.slug}>
              <Badge size="md" variant="neutral" asChild>
                <Link
                  href={`/topics/${t.slug}`}
                  className="hover:border-primary-border hover:bg-primary-soft hover:text-primary"
                >
                  <span>{t.label}</span>
                  <span className="font-mono text-xs tabular-nums text-muted-foreground">
                    {t.count}
                  </span>
                </Link>
              </Badge>
            </li>
          ))}
        </ul>
      </Section>

      <DigestSignup source="home" layout="horizontal" className="mt-4" />
    </div>
  );
}
