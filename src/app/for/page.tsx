import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { audiences, getByAudience } from "@/lib/content";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { hubGraph, jsonLdHtml } from "@/lib/seo/jsonld";
import { Breadcrumbs } from "@/components/content/Breadcrumbs";
import { EmptyState } from "@/components/content/EmptyState";
import { Panel } from "@/components/ui/panel";
import { Eyebrow } from "@/components/ui/eyebrow";
import { PageHeader } from "@/components/content/PageHeader";
import { Button } from "@/components/ui/button";
import { ContentGrid } from "@/components/content/ContentGrid";

const DESCRIPTION =
  "Pick your role — developer, AI engineer, DevOps, security, sales, founder, marketer, designer, or analyst — for a curated path of guides, tools, and skills.";

export const metadata: Metadata = buildPageMetadata({
  title: "Start here",
  description: DESCRIPTION,
  path: "/for",
});

export default function Page() {
  const entries = audiences
    .map((a) => ({ ...a, count: getByAudience(a.slug).length }))
    .filter((a) => a.count > 0);

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdHtml(
            hubGraph({
              path: "/for",
              name: "Start here",
              description: DESCRIPTION,
              entries: entries.map((a) => ({
                href: `/for/${a.slug}`,
                label: a.label,
              })),
            }),
          ),
        }}
      />
      <Breadcrumbs
        items={[{ label: "Home", href: "/" }, { label: "Start here" }]}
      />
      <PageHeader
        eyebrow={<Eyebrow>{entries.length} role paths</Eyebrow>}
        title="Start here"
        lead={DESCRIPTION}
      />
      {entries.length === 0 ? (
        <EmptyState
          title="Role paths are on the way"
          description="We are curating a reading order for each role. The topic index covers the same ground in the meantime."
          action={
            <Button asChild variant="outline">
              <Link href="/topics">Browse by topic</Link>
            </Button>
          }
        />
      ) : (
        <ContentGrid cols={3} asChild>
          <ul>
            {entries.map((a) => (
              <li key={a.slug}>
                <Panel variant="interactive" padding="md" asChild>
                  <Link
                    href={`/for/${a.slug}`}
                    className="group flex h-full flex-col justify-between gap-4"
                  >
                    <div>
                      <div className="flex items-baseline justify-between gap-3">
                        <span className="text-lg font-semibold leading-snug tracking-[-0.02em] text-foreground transition-colors group-hover:text-primary">
                          {a.label}
                        </span>
                        <span className="shrink-0 font-mono text-xs tabular-nums text-muted-foreground">
                          {a.count}
                        </span>
                      </div>
                      <span className="mt-2 block text-sm leading-relaxed text-muted-foreground">
                        {a.description}
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1.5 border-t border-border pt-3 text-sm font-medium text-primary">
                      Open path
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
      )}
    </div>
  );
}
