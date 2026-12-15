import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { site } from "@/lib/site";
import { getCountsByType } from "@/lib/content";
import { SPONSOR_SLOTS } from "@/lib/sponsors";
import { jsonLdHtml } from "@/lib/seo/jsonld";
import { Breadcrumbs } from "@/components/content/Breadcrumbs";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Panel } from "@/components/ui/panel";
import { Button } from "@/components/ui/button";
import { sectionHeading } from "@/components/ui/typography";

const title = "Sponsor AgentsCamp";
const description =
  "Direct monthly sponsorships and banner placements across AgentsCamp guides, AI tool comparisons, category directories, and alternatives pages.";

export const metadata: Metadata = buildPageMetadata({
  title,
  description,
  path: "/sponsor",
});

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": `${site.url}/sponsor#webpage`,
  url: `${site.url}/sponsor`,
  name: title,
  description,
  isPartOf: { "@id": `${site.url}/#website` },
  about: { "@id": `${site.url}/#organization` },
  inLanguage: "en",
};

const PACKAGES = [
  {
    name: "Category Sponsor",
    scope: "Sticky rail + alternatives spotlight + category listing banner",
    fit: "Best for AI SaaS teams wanting exclusive visibility across every guide, tool profile, and competitor comparison in one category.",
  },
  {
    name: "Competitor & Page Spotlight",
    scope: "Alternatives spotlight strip or sticky rail on chosen pages",
    fit: "Target specific high-intent /tools/[slug]/alternatives pages or comparison guides where readers are evaluating a switch.",
  },
  {
    name: "Site-Wide Sponsor",
    scope: "Top sponsor bar on home & directories + default sticky rail",
    fit: "100% share of voice across the hub, directory indexes, and every page without a category sponsor.",
  },
] as const;

export default function SponsorPage() {
  const counts = getCountsByType();
  const totalResources =
    counts.guide +
    counts.news +
    counts.tool +
    counts.glossary +
    counts.agent +
    counts.skill +
    counts.command;

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdHtml(jsonLd) }}
      />
      <Breadcrumbs
        items={[{ label: "Home", href: "/" }, { label: "Sponsor" }]}
      />

      {/* Split Editorial Masthead with Live Inventory Metrics */}
      <header className="mb-12 grid grid-cols-1 gap-8 border-b border-border pb-12 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7">
          <Eyebrow className="mb-3 text-primary">Sponsor AgentsCamp</Eyebrow>
          <h1 className="font-serif text-3xl font-medium leading-[1.08] tracking-[-0.025em] text-foreground sm:text-4xl lg:text-5xl">
            Reach AI builders comparing tools and workflows
          </h1>
          <p className="measure mt-4 text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            AgentsCamp runs direct, non-invasive sponsorships instead of
            third-party ad networks. Every slot is static, fast, and limited to
            one visible sponsor per viewport — with targeting down to individual
            categories or competitor alternatives pages.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Button asChild size="lg">
              <Link href="/contact?topic=listing">
                Book a slot
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a
                href={`mailto:${site.contactEmail}?subject=AgentsCamp%20sponsorship`}
              >
                Email {site.contactEmail}
              </a>
            </Button>
          </div>
        </div>

        <Panel
          variant="raised"
          padding="md"
          className="shadow-raised lg:col-span-5"
        >
          <Eyebrow as="h2" className="mb-4 text-primary">
            What your sponsorship runs across
          </Eyebrow>
          <dl className="grid grid-cols-2 gap-6">
            <div>
              <dt className="font-mono text-xs text-muted-foreground">
                Published resources
              </dt>
              <dd className="mt-1 font-serif text-3xl font-medium tabular-nums tracking-tight text-foreground">
                {totalResources.toLocaleString("en-US")}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-xs text-muted-foreground">
                In-depth guides
              </dt>
              <dd className="mt-1 font-serif text-3xl font-medium tabular-nums tracking-tight text-foreground">
                {counts.guide.toLocaleString("en-US")}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-xs text-muted-foreground">
                AI tools &amp; alternatives
              </dt>
              <dd className="mt-1 font-serif text-3xl font-medium tabular-nums tracking-tight text-foreground">
                {counts.tool.toLocaleString("en-US")}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-xs text-muted-foreground">
                Claude Code files
              </dt>
              <dd className="mt-1 font-serif text-3xl font-medium tabular-nums tracking-tight text-foreground">
                {(counts.agent + counts.skill + counts.command).toLocaleString(
                  "en-US",
                )}
              </dd>
            </div>
          </dl>
        </Panel>
      </header>

      <section aria-labelledby="packages-heading" className="mb-12">
        <div className="mb-6 border-b border-border pb-4">
          <h2 id="packages-heading" className={sectionHeading}>
            Ways to sponsor
          </h2>
          <p className="measure mt-1.5 text-sm text-muted-foreground sm:text-base">
            All banner slots are booked directly on a flat monthly basis — no
            auctions, no shared rotation, and no third-party tracking scripts.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {PACKAGES.map((pkg) => (
            <Panel
              key={pkg.name}
              variant="raised"
              padding="md"
              className="flex flex-col"
            >
              <h3 className="font-serif text-xl font-medium tracking-tight text-foreground">
                {pkg.name}
              </h3>
              <p className="mt-2 font-mono text-xs text-primary">{pkg.scope}</p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {pkg.fit}
              </p>
            </Panel>
          ))}
        </div>
      </section>

      <section aria-labelledby="slots-heading" className="mb-12">
        <div className="mb-6 border-b border-border pb-4">
          <h2 id="slots-heading" className={sectionHeading}>
            Available ad spots
          </h2>
          <p className="measure mt-1.5 text-sm text-muted-foreground sm:text-base">
            Each placement accepts a native editorial card (logo, headline,
            short pitch, CTA) or a clean static graphic sized to the slot.
          </p>
        </div>

        <div className="space-y-4">
          {SPONSOR_SLOTS.map((slot) => (
            <Panel key={slot.id} variant="raised" padding="md">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-serif text-xl font-medium tracking-tight text-foreground">
                  {slot.name}
                </h3>
                <Eyebrow as="p">{slot.id}</Eyebrow>
              </div>
              <p className="measure mt-2 text-sm leading-relaxed text-muted-foreground">
                {slot.whyItWorks}
              </p>
              <dl className="mt-4 grid gap-4 border-t border-border pt-4 text-sm sm:grid-cols-3">
                <div>
                  <dt className="font-mono text-xs text-muted-foreground">
                    Placement
                  </dt>
                  <dd className="mt-1 text-foreground">{slot.where}</dd>
                </div>
                <div>
                  <dt className="font-mono text-xs text-muted-foreground">
                    Creative format
                  </dt>
                  <dd className="mt-1 text-foreground">{slot.format}</dd>
                </div>
                <div>
                  <dt className="font-mono text-xs text-muted-foreground">
                    Targeting
                  </dt>
                  <dd className="mt-1 text-foreground">{slot.targeting}</dd>
                </div>
              </dl>
            </Panel>
          ))}
        </div>
      </section>

      <section aria-labelledby="standards-heading" className="mb-12">
        <Panel variant="raised" padding="md">
          <h2 id="standards-heading" className={sectionHeading}>
            Creative &amp; disclosure standards
          </h2>
          <ul className="mt-4 grid grid-cols-1 gap-4 border-t border-border pt-4 text-sm leading-relaxed text-muted-foreground md:grid-cols-2">
            <li>
              <strong className="font-semibold text-foreground">
                Clear disclosure:
              </strong>{" "}
              Paid banner slots carry a visible{" "}
              <code className="font-mono text-xs">Sponsor</code> label and{" "}
              <code className="font-mono text-xs">rel=&quot;sponsored&quot;</code>{" "}
              links.
            </li>
            <li>
              <strong className="font-semibold text-foreground">
                Static and respectful:
              </strong>{" "}
              No animated GIFs, popups, sticky bottom bars, or third-party ad
              trackers. Native cards match our light editorial layout.
            </li>
            <li>
              <strong className="font-semibold text-foreground">
                Click reporting:
              </strong>{" "}
              Every slot tracks outbound clicks via first-party analytics and
              supports your own UTM parameters.
            </li>
            <li>
              <strong className="font-semibold text-foreground">
                Editorial listings:
              </strong>{" "}
              We also offer fact-checked tool profiles and comparison entries —
              new paid placements carry{" "}
              <code className="font-mono text-xs">rel=&quot;sponsored&quot;</code>{" "}
              links. See{" "}
              <Link
                href="/about"
                className="font-medium text-primary hover:underline"
              >
                About &amp; editorial standards
              </Link>
              .
            </li>
          </ul>
        </Panel>
      </section>

      <Panel
        variant="recessed"
        padding="md"
        className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
      >
        <div>
          <h2 className="font-serif text-2xl font-medium tracking-tight text-foreground">
            Check availability and rates
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Tell us which slots, categories, or competitor pages you want to
            target and your preferred launch dates.
          </p>
        </div>
        <Button asChild size="lg" className="shrink-0">
          <Link href="/contact?topic=listing">
            Inquire now
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </Button>
      </Panel>
    </div>
  );
}
