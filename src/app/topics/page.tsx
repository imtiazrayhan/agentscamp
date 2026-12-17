import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { topics, getByTopic, contentTypes } from "@/lib/content";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { hubGraph, jsonLdHtml } from "@/lib/seo/jsonld";
import { Breadcrumbs } from "@/components/content/Breadcrumbs";
import { Panel } from "@/components/ui/panel";
import { Eyebrow } from "@/components/ui/eyebrow";
import { PageHeader } from "@/components/content/PageHeader";
import { ContentGrid } from "@/components/content/ContentGrid";
import type { ContentTypeId } from "@/lib/content/types";

const DESCRIPTION =
  "Browse AgentsCamp by topic — cross-cutting collections of agents, skills, guides, tools, and commands for building with AI coding agents.";

export const metadata: Metadata = buildPageMetadata({
  title: "Topics",
  description: DESCRIPTION,
  path: "/topics",
  noindex: true,
});

function summarizeMix(items: { type: ContentTypeId }[]): string {
  const map = new Map<ContentTypeId, number>();
  for (const it of items) map.set(it.type, (map.get(it.type) ?? 0) + 1);
  return [...map.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([type, n]) => {
      const def = contentTypes[type];
      const noun =
        type === "glossary"
          ? n === 1
            ? "term"
            : "terms"
          : (n === 1 ? def.singular : def.label).toLowerCase();
      return `${n} ${noun}`;
    })
    .join(" · ");
}

export default function Page() {
  const entries = topics
    .map((t) => {
      const list = getByTopic(t.slug);
      return {
        ...t,
        count: list.length,
        mix: summarizeMix(list),
      };
    })
    .filter((t) => t.count > 0)
    .sort((a, b) => b.count - a.count || a.label.localeCompare(b.label));

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdHtml(
            hubGraph({
              path: "/topics",
              name: "Topics",
              description: DESCRIPTION,
              entries: entries.map((t) => ({
                href: `/topics/${t.slug}`,
                label: t.label,
              })),
            }),
          ),
        }}
      />
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Topics" }]} />
      <PageHeader
        eyebrow={<Eyebrow>{entries.length} topics</Eyebrow>}
        title="Topics"
        lead="Cross-cutting collections spanning guides, news, tools, glossary terms, and Claude Code installables."
      />
      <ContentGrid asChild>
        <ul>
          {entries.map((t) => (
            <li key={t.slug}>
              <Panel variant="interactive" padding="md" asChild>
                <Link
                  href={`/topics/${t.slug}`}
                  className="group flex h-full flex-col justify-between gap-4"
                >
                  <div>
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="text-lg font-semibold leading-snug tracking-[-0.02em] text-foreground transition-colors group-hover:text-primary">
                        {t.label}
                      </span>
                      <span className="shrink-0 font-mono text-xs tabular-nums text-muted-foreground">
                        {t.count}
                      </span>
                    </div>
                    <p className="mt-2 font-mono text-xs text-muted-foreground">
                      {t.mix}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-sm font-medium text-primary">
                    Explore topic
                    <ArrowRight
                      className="size-3.5 transition-transform group-hover:translate-x-0.5"
                      aria-hidden
                    />
                  </span>
                </Link>
              </Panel>
            </li>
          ))}
        </ul>
      </ContentGrid>
    </div>
  );
}
