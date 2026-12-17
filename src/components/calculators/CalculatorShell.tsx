import Link from "next/link";
import { ArrowRight, BookOpen, Database } from "lucide-react";
import { Breadcrumbs } from "@/components/content/Breadcrumbs";
import { CopyButton } from "@/components/content/CopyButton";
import { FaqSection } from "@/components/content/FaqSection";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Panel } from "@/components/ui/panel";
import { sectionHeading } from "@/components/ui/typography";
import { CALCULATORS, type CalculatorMeta } from "@/lib/calculators/data";
import { jsonLdHtml } from "@/lib/seo/jsonld";
import { site } from "@/lib/site";
import type { FaqEntry } from "@/lib/content/types";

interface CalculatorShellProps {
  meta: CalculatorMeta;
  heading: string;
  lead: string;
  faq: FaqEntry[];
  children: React.ReactNode;
  extraContent?: React.ReactNode;
}

export function CalculatorShell({
  meta,
  heading,
  lead,
  faq,
  children,
  extraContent,
}: CalculatorShellProps) {
  const url = `${site.url}${meta.href}`;
  const citationMd = `Data & interactive calculator: [${meta.title}](${url}) by AgentsCamp${
    meta.dataJsonHref ? ` ([raw JSON](${site.url}${meta.dataJsonHref}))` : ""
  }.`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        "@id": `${url}#app`,
        name: meta.title,
        description: meta.description,
        url,
        applicationCategory: "DeveloperApplication",
        operatingSystem: "Any",
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
        },
        dateModified: meta.updated,
        publisher: { "@id": `${site.url}/#organization` },
        isPartOf: { "@id": `${site.url}/#website` },
        breadcrumb: { "@id": `${url}#breadcrumb` },
        inLanguage: "en",
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
          {
            "@type": "ListItem",
            position: 2,
            name: "Calculators",
            item: `${site.url}/calculators`,
          },
          { "@type": "ListItem", position: 3, name: meta.shortTitle },
        ],
      },
      ...(faq.length
        ? [
            {
              "@type": "FAQPage",
              "@id": `${url}#faq`,
              mainEntity: faq.map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: { "@type": "Answer", text: f.a },
              })),
            },
          ]
        : []),
    ],
  };

  const siblings = CALCULATORS.filter((c) => c.slug !== meta.slug);

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdHtml(jsonLd) }}
      />
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Calculators", href: "/calculators" },
          { label: meta.shortTitle },
        ]}
      />

      <header className="mb-8 border-b-2 border-foreground pb-8">
        <div className="mb-3 flex flex-wrap items-center gap-3">
          <Eyebrow className="text-primary">Interactive calculator</Eyebrow>
          <span className="font-mono text-xs text-muted-foreground">
            {meta.badge} · Updated {meta.updated}
          </span>
        </div>
        <h1 className="text-3xl font-bold leading-[1.06] tracking-[-0.032em] text-foreground sm:text-4xl lg:text-5xl">
          {heading}
        </h1>
        <p className="measure mt-3 text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
          {lead}
        </p>
      </header>

      {children}

      {extraContent}

      {/* Methodology, Guide Link & Open Dataset Attribution */}
      <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
        <Panel variant="recessed" padding="md">
          <div className="mb-2 flex items-center gap-2">
            <BookOpen className="size-4 text-primary" aria-hidden />
            <Eyebrow>Full analysis &amp; methodology</Eyebrow>
          </div>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Want the complete breakdown, edge cases, and primary sources behind these numbers?
          </p>
          <Link
            href={meta.guideHref}
            className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
          >
            Read: {meta.guideTitle}
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </Panel>

        <Panel variant="recessed" padding="md">
          <div className="mb-2 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Database className="size-4 text-primary" aria-hidden />
              <Eyebrow>Cite or fetch the dataset</Eyebrow>
            </div>
            <CopyButton
              text={citationMd}
              label="Copy citation"
              copiedLabel="Citation copied"
              eventLabel={`cite_${meta.slug}`}
            />
          </div>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Free to cite and reuse under <span className="font-mono text-xs">CC-BY-4.0</span>{" "}
            with a link back to this page.
          </p>
          {(meta.dataJsonHref || meta.dataCsvHref) && (
            <div className="mt-3 flex flex-wrap items-center gap-4 font-mono text-xs">
              {meta.dataJsonHref && (
                <a href={meta.dataJsonHref} className="text-primary hover:underline">
                  {meta.dataJsonHref}
                </a>
              )}
              {meta.dataCsvHref && (
                <a href={meta.dataCsvHref} className="text-primary hover:underline">
                  {meta.dataCsvHref}
                </a>
              )}
            </div>
          )}
        </Panel>
      </div>

      <FaqSection faq={faq} />

      <section aria-labelledby="more-calculators" className="mt-12 border-t border-border pt-8">
        <h2 id="more-calculators" className={sectionHeading}>
          More interactive tools
        </h2>
        <ul className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
          {siblings.map((c) => (
            <li key={c.slug}>
              <Link
                href={c.href}
                className="group flex h-full flex-col justify-between gap-3 rounded-lg border border-border bg-card p-4 transition-colors hover:border-border-strong hover:bg-secondary"
              >
                <div>
                  <p className="font-mono text-xs text-muted-foreground">{c.badge}</p>
                  <h3 className="mt-1 text-base font-semibold text-foreground transition-colors group-hover:text-primary">
                    {c.shortTitle}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                    {c.description}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-primary">
                  Open tool
                  <ArrowRight className="size-3.5" aria-hidden />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
