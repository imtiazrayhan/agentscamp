import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Calculator, Database } from "lucide-react";
import { Breadcrumbs } from "@/components/content/Breadcrumbs";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Panel } from "@/components/ui/panel";
import { sectionHeading } from "@/components/ui/typography";
import { CALCULATORS } from "@/lib/calculators/data";
import { jsonLdHtml } from "@/lib/seo/jsonld";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { site } from "@/lib/site";

const title = "AI Calculators & Public Datasets";
const description =
  "Free interactive calculators for MCP server token overhead, LLM API monthly spend, Claude plan sizing, and open-weight model filtering — backed by open CC-BY-4.0 JSON feeds.";

export const metadata: Metadata = buildPageMetadata({
  title,
  description,
  path: "/calculators",
});

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": `${site.url}/calculators#webpage`,
      url: `${site.url}/calculators`,
      name: title,
      description,
      isPartOf: { "@id": `${site.url}/#website` },
      breadcrumb: { "@id": `${site.url}/calculators#breadcrumb` },
      inLanguage: "en",
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${site.url}/calculators#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
        { "@type": "ListItem", position: 2, name: "Calculators" },
      ],
    },
    {
      "@type": "ItemList",
      itemListElement: CALCULATORS.map((c, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: c.title,
        url: `${site.url}${c.href}`,
      })),
    },
  ],
};

export default function CalculatorsPage() {
  const datasets = CALCULATORS.filter((c) => c.dataJsonHref);

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdHtml(jsonLd) }}
      />
      <Breadcrumbs
        items={[{ label: "Home", href: "/" }, { label: "Calculators" }]}
      />

      <header className="mb-12 border-b-2 border-foreground pb-8">
        <Eyebrow className="mb-3 text-primary">Interactive tools &amp; open data</Eyebrow>
        <h1 className="text-3xl font-bold leading-[1.06] tracking-[-0.032em] text-foreground sm:text-4xl lg:text-5xl">
          AI Calculators &amp; Public Datasets
        </h1>
        <p className="measure mt-4 text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
          Client-side calculators backed by verified rates and live protocol
          measurements. Every tool generates shareable URLs, Markdown tables, and
          clean <span className="font-mono text-sm">CC-BY-4.0</span> JSON feeds
          you can cite or pull directly into scripts.
        </p>
      </header>

      <section aria-labelledby="tools-heading" className="mb-12">
        <h2 id="tools-heading" className="sr-only">
          Interactive calculators
        </h2>
        <ul className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {CALCULATORS.map((c) => (
            <li key={c.slug}>
              <Panel
                variant="raised"
                padding="md"
                className="flex h-full flex-col justify-between gap-6 shadow-raised"
              >
                <div>
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-primary">
                      <Calculator className="size-3.5" aria-hidden />
                      {c.badge}
                    </span>
                    <span className="font-mono text-xs text-muted-foreground">
                      Updated {c.updated}
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold tracking-[-0.02em] text-foreground">
                    <Link href={c.href} className="hover:text-primary hover:underline">
                      {c.title}
                    </Link>
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {c.description}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4 text-xs">
                  <Link
                    href={c.href}
                    className="inline-flex items-center gap-1.5 font-semibold text-primary hover:underline"
                  >
                    Open calculator
                    <ArrowRight className="size-3.5" aria-hidden />
                  </Link>
                  <div className="flex items-center gap-3 font-mono">
                    {c.dataJsonHref && (
                      <a href={c.dataJsonHref} className="text-muted-foreground hover:text-primary hover:underline">
                        JSON
                      </a>
                    )}
                    {c.dataCsvHref && (
                      <a href={c.dataCsvHref} className="text-muted-foreground hover:text-primary hover:underline">
                        CSV
                      </a>
                    )}
                    <Link
                      href={c.guideHref}
                      className="font-sans text-muted-foreground hover:text-foreground hover:underline"
                    >
                      Guide
                    </Link>
                  </div>
                </div>
              </Panel>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="datasets-heading">
        <div className="mb-6 border-b border-border pb-4">
          <h2 id="datasets-heading" className={sectionHeading}>
            Public JSON &amp; CSV feeds
          </h2>
          <p className="measure mt-1.5 text-sm text-muted-foreground sm:text-base">
            Static endpoints rebuilt from the same data modules that drive the
            calculators above. Free to fetch, benchmark, or cite under{" "}
            <span className="font-mono text-xs">CC-BY-4.0</span> with attribution.
          </p>
        </div>

        <Panel variant="raised" padding="none" className="overflow-hidden">
          <ul className="divide-y divide-border text-sm">
            {datasets.map((d) => (
              <li
                key={d.slug}
                className="flex flex-col gap-2 p-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-start gap-3">
                  <Database className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
                  <div>
                    <p className="font-semibold text-foreground">{d.title}</p>
                    <p className="text-xs text-muted-foreground">
                      {d.badge} · Updated {d.updated}
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-4 font-mono text-xs">
                  {d.dataJsonHref && (
                    <a href={d.dataJsonHref} className="text-primary hover:underline">
                      {d.dataJsonHref}
                    </a>
                  )}
                  {d.dataCsvHref && (
                    <a href={d.dataCsvHref} className="text-primary hover:underline">
                      {d.dataCsvHref}
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </Panel>
      </section>
    </div>
  );
}
