import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { site } from "@/lib/site";
import { getCountsByType } from "@/lib/content";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Panel } from "@/components/ui/panel";
import { Breadcrumbs } from "@/components/content/Breadcrumbs";
import { sectionHeading } from "@/components/ui/typography";
import { jsonLdHtml } from "@/lib/seo/jsonld";
import { authorFor } from "@/lib/authors";
import { externalLinkProps } from "@/lib/utils";

const title = "About & Editorial Standards";
const description =
  "How AgentsCamp researches, writes, verifies, updates, and corrects its AI agent guides, tool profiles, skills, commands, and glossary entries.";

export const metadata: Metadata = buildPageMetadata({
  title,
  description,
  path: "/about",
});

const author = authorFor("Imtiaz Rayhan");

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AboutPage",
      "@id": `${site.url}/about#webpage`,
      url: `${site.url}/about`,
      name: title,
      description,
      isPartOf: { "@id": `${site.url}/#website` },
      breadcrumb: { "@id": `${site.url}/about#breadcrumb` },
      about: { "@id": `${site.url}/#organization` },
      mainEntity: { "@id": `${site.url}/#organization` },
      inLanguage: "en",
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${site.url}/about#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
        { "@type": "ListItem", position: 2, name: "About" },
      ],
    },
    ...(author
      ? [
          {
            "@type": "Person",
            "@id": `${site.url}/about#imtiaz-rayhan`,
            name: author.name,
            jobTitle: author.role,
            description: author.bio,
            url: `${site.url}${author.url}`,
            worksFor: { "@id": `${site.url}/#organization` },
            sameAs: author.profiles.map((p) => p.url),
          },
        ]
      : []),
  ],
};

const STANDARDS = [
  {
    num: "01",
    title: "Primary-source research",
    body: "Time-sensitive product claims are checked against first-party documentation, specifications, changelogs, or maintained source repositories. Cornerstone guides list primary sources used for verification, separate durable advice from fast-changing pricing, and avoid invented benchmarks.",
  },
  {
    num: "02",
    title: "Build-time validated installables",
    body: "Agents, skills, and commands mirror real coding-agent file formats, stripping editorial metadata from downloadable artifacts. A build-time validator checks frontmatter schemas, typed related links, internal anchors, dates, structured data, and route coverage on every build.",
  },
  {
    num: "03",
    title: "Trade-off-driven tool comparisons",
    body: "Tool pages document category, pricing model, operating surfaces, strengths, limitations, and best fit. Comparisons organize around user intent and real trade-offs — inclusion is never a claim that one product is universally best.",
  },
  {
    num: "04",
    title: "Honest updates & corrections",
    body: "Material revisions receive an updated date reflecting a real editorial change — never an automated build stamp. Found an outdated claim or broken example? Send the URL and primary evidence via our contact form.",
  },
  {
    num: "05",
    title: "AI-assisted work with human standards",
    body: "Automation and AI may assist research, drafting, formatting, or validation. The bar stays identical regardless of tooling: practical value, verified facts, repository checks, and zero scaled search-only filler pages.",
  },
  {
    num: "06",
    title: "Commercial independence & disclosure",
    body: "AgentsCamp is funded by direct banner sponsorships and occasional paid product placements. Banner slots carry a visible Sponsor label and rel=\"sponsored\" links; new paid editorial placements carry rel=\"sponsored\" and are fact-checked against primary docs. DotCamp LLC also builds OptimizeCamp, GritShip, SurePrompts, and FramesField, noted when covered.",
  },
];

export default function AboutPage() {
  const counts = getCountsByType();
  const total = Object.values(counts).reduce((a, b) => a + b, 0);
  const initials = author
    ? author.name
        .split(/\s+/)
        .map((w) => w[0])
        .join("")
        .slice(0, 2)
    : "IR";

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdHtml(jsonLd) }}
      />
      <Breadcrumbs
        items={[{ label: "Home", href: "/" }, { label: "About" }]}
      />

      {/* Split Apple × Swiss Masthead */}
      <header className="mb-12 grid grid-cols-1 gap-8 border-b-2 border-foreground pb-12 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-8">
          <Eyebrow className="mb-3 text-primary">About AgentsCamp</Eyebrow>
          <h1 className="text-3xl font-bold leading-[1.06] tracking-[-0.032em] text-foreground sm:text-4xl lg:text-5xl">
            Useful AI resources, with the work shown
          </h1>
          <p className="measure mt-4 text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            AgentsCamp is a curated public library for people building with AI —
            developers working with coding agents first, alongside AI, DevOps,
            and security engineers, founders, marketers, designers, and
            analysts. Every guide, tool profile, glossary term, and installable
            file can be inspected before adopting.
          </p>
        </div>

        <Panel
          variant="raised"
          padding="md"
          className="border-t-2 border-t-primary shadow-raised lg:col-span-4"
        >
          <Eyebrow className="mb-4 text-primary">Catalog snapshot</Eyebrow>
          <dl className="grid grid-cols-2 gap-4">
            <div>
              <dt className="font-mono text-xs text-muted-foreground">
                Total indexed
              </dt>
              <dd className="mt-1 text-3xl font-semibold tracking-[-0.03em] tabular-nums text-foreground">
                {total.toLocaleString("en-US")}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-xs text-muted-foreground">
                Guides &amp; news
              </dt>
              <dd className="mt-1 text-3xl font-semibold tracking-[-0.03em] tabular-nums text-foreground">
                {(counts.guide + counts.news).toLocaleString("en-US")}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-xs text-muted-foreground">
                AI tools
              </dt>
              <dd className="mt-1 text-3xl font-semibold tracking-[-0.03em] tabular-nums text-foreground">
                {counts.tool.toLocaleString("en-US")}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-xs text-muted-foreground">
                Claude Code files
              </dt>
              <dd className="mt-1 text-3xl font-semibold tracking-[-0.03em] tabular-nums text-foreground">
                {(counts.agent + counts.skill + counts.command).toLocaleString(
                  "en-US",
                )}
              </dd>
            </div>
          </dl>
        </Panel>
      </header>

      {/* 2x3 Editorial Standards Grid */}
      <section aria-labelledby="editorial-standards" className="mb-12">
        <div className="mb-6 border-b border-border pb-4">
          <h2 id="editorial-standards" className={sectionHeading}>
            Editorial standards
          </h2>
          <p className="measure mt-1.5 text-sm text-muted-foreground sm:text-base">
            Every page should help a reader complete a real job or make a better
            decision — favoring direct answers, working examples, explicit
            trade-offs, and primary documentation.
          </p>
        </div>

        <ol className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {STANDARDS.map((s) => (
            <li key={s.num}>
              <Panel variant="raised" padding="md" className="h-full">
                <span className="font-mono text-sm font-semibold tabular-nums text-primary">
                  {s.num}
                </span>
                <h3 className="mt-3 text-base font-semibold leading-snug text-foreground">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {s.body}
                </p>
              </Panel>
            </li>
          ))}
        </ol>
      </section>

      {/* Author & Maintainer Spotlight */}
      <section aria-labelledby="who-writes-this" className="mb-12">
        <Panel
          variant="raised"
          padding="none"
          className="overflow-hidden shadow-raised"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div
              id="imtiaz-rayhan"
              className="p-6 lg:col-span-8 lg:p-8"
            >
              <Eyebrow className="mb-3 text-primary">
                Editor &amp; maintainer
              </Eyebrow>
              <div className="flex items-start gap-4">
                <span
                  aria-hidden
                  className="flex size-14 shrink-0 items-center justify-center rounded-full border border-foreground bg-foreground font-mono text-base font-medium text-card"
                >
                  {initials}
                </span>
                <div>
                  <h2 id="who-writes-this" className={sectionHeading}>
                    {author?.name ?? "Imtiaz Rayhan"}
                  </h2>
                  {author?.role && (
                    <p className="mt-0.5 text-sm text-muted-foreground">
                      {author.role}
                    </p>
                  )}
                </div>
              </div>
              <p className="measure mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {author?.bio ??
                  "AgentsCamp is written and maintained by Imtiaz Rayhan, who builds the site and its sibling projects."}
              </p>
              <p className="measure mt-3 text-sm leading-relaxed text-muted-foreground">
                Guides carry his byline; the verification standards above apply
                to every page across the hub.
              </p>
            </div>

            <div className="flex flex-col justify-between gap-6 border-t border-border bg-secondary p-6 lg:col-span-4 lg:border-l lg:border-t-0 lg:p-8">
              <div>
                <Eyebrow className="mb-3">Profiles &amp; contact</Eyebrow>
                <ul className="divide-y divide-border text-sm">
                  {author?.profiles.map((profile) => (
                    <li key={profile.url}>
                      <a
                        href={profile.url}
                        {...externalLinkProps(profile.url, { vouch: true })}
                        className="group flex items-center justify-between py-2 font-medium text-foreground transition-colors first:pt-0 hover:text-primary"
                      >
                        <span>{profile.label}</span>
                        <ArrowUpRight
                          className="size-3.5 text-muted-foreground group-hover:text-primary"
                          aria-hidden
                        />
                      </a>
                    </li>
                  ))}
                  <li>
                    <a
                      href={`mailto:${site.contactEmail}`}
                      className="flex items-center justify-between py-2 font-mono text-xs text-muted-foreground transition-colors hover:text-primary"
                    >
                      <span>{site.contactEmail}</span>
                      <ArrowUpRight className="size-3.5" aria-hidden />
                    </a>
                  </li>
                </ul>
              </div>

              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
              >
                Send a correction or inquiry
                <ArrowRight className="size-4" aria-hidden />
              </Link>
            </div>
          </div>
        </Panel>
      </section>

      {/* Explore the library & Machine-readable feeds */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <Panel variant="recessed" padding="md">
          <Eyebrow className="mb-2 text-primary">Explore the library</Eyebrow>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Start with the{" "}
            <Link href="/guides" className="font-medium text-primary hover:underline">
              guides
            </Link>{" "}
            for deep-dives and decision support, browse{" "}
            <Link href="/tools" className="font-medium text-primary hover:underline">
              the tool directory
            </Link>{" "}
            or{" "}
            <Link href="/glossary" className="font-medium text-primary hover:underline">
              glossary
            </Link>
            , or install{" "}
            <Link href="/skills" className="font-medium text-primary hover:underline">
              skills
            </Link>{" "}
            and{" "}
            <Link href="/agents" className="font-medium text-primary hover:underline">
              agents
            </Link>{" "}
            into Claude Code via{" "}
            <a
              href="https://www.npmjs.com/package/agentscamp"
              {...externalLinkProps("https://www.npmjs.com/package/agentscamp", {
                vouch: true,
              })}
              className="font-mono text-xs font-medium text-primary hover:underline"
            >
              npx agentscamp
            </a>{" "}
            or the public{" "}
            <a
              href="https://github.com/imtiazrayhan/agentscamp-library"
              {...externalLinkProps(
                "https://github.com/imtiazrayhan/agentscamp-library",
                { vouch: true },
              )}
              className="font-medium text-primary hover:underline"
            >
              GitHub library mirror
            </a>
            .
          </p>
        </Panel>

        <Panel variant="recessed" padding="md">
          <Eyebrow className="mb-2 text-primary">Feeds &amp; AI indexes</Eyebrow>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Subscribe via{" "}
            <Link href="/feed.xml" className="font-medium text-primary hover:underline">
              RSS
            </Link>{" "}
            or the{" "}
            <Link href="/guides/feed.xml" className="font-medium text-primary hover:underline">
              guides feed
            </Link>
            , or point agents at{" "}
            <Link href="/llms.txt" className="font-mono text-xs font-medium text-primary hover:underline">
              /llms.txt
            </Link>{" "}
            and{" "}
            <Link href="/llms-full.txt" className="font-mono text-xs font-medium text-primary hover:underline">
              /llms-full.txt
            </Link>
            .
          </p>
        </Panel>
      </div>
    </div>
  );
}
