import type { Metadata } from "next";
import { proseClasses } from "@/components/ui/prose";
import Link from "next/link";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { site } from "@/lib/site";
import { Eyebrow } from "@/components/ui/eyebrow";
import { PageHeader } from "@/components/content/PageHeader";
import { jsonLdHtml } from "@/lib/seo/jsonld";
import { authorFor } from "@/lib/authors";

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

export default function AboutPage() {
  return (
    <article className="mx-auto measure">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdHtml(jsonLd) }}
      />

      <PageHeader
        eyebrow={<Eyebrow className="text-primary">About AgentsCamp</Eyebrow>}
        title="Useful AI resources, with the work shown"
        lead="AgentsCamp is a curated, public library for people working with AI — developers building with coding agents first, then AI, DevOps, and security engineers, and increasingly the founders, marketers, designers, and analysts putting the same tools to work. We publish practical guides and a collection of agents, skills, commands, tools, and definitions that readers can inspect before adopting."
      />

      <div className={proseClasses}>
        <h2 id="editorial-standards">Editorial standards</h2>
        <p>
          Every page should help a reader complete a real job or make a better
          decision. We favor direct answers, working examples, explicit trade-offs,
          and primary documentation over keyword repetition or inflated word counts.
          Long-form guides are expanded when the subject benefits from setup,
          alternatives, failure modes, and verification—not merely to reach a target.
        </p>

        <h3>How guides are researched</h3>
        <p>
          Time-sensitive product claims are checked against first-party
          documentation, specifications, changelogs, or maintained source
          repositories. Cornerstone guides list the primary sources used for
          verification. We separate durable advice from details likely to change,
          avoid invented benchmarks and credentials, and date material so readers
          can judge freshness for themselves.
        </p>

        <h3>How installable resources are checked</h3>
        <p>
          Agents, skills, and commands are not ordinary blog posts. Their Markdown
          frontmatter mirrors the formats used by coding-agent tools, and the site
          strips editorial metadata from downloadable artifacts. A build-time
          validator checks frontmatter schemas, typed related links, internal links,
          heading fragments, dates, structured-data references, and route coverage.
          The search index and static pages are then rebuilt from the same loaders,
          which reduces drift between what a page describes and what a reader copies.
        </p>

        <h3>Tool profiles and comparisons</h3>
        <p>
          Tool pages describe the product category, pricing model, operating
          surfaces, strengths, limitations, and likely fit. Pricing and feature
          availability can change quickly, so readers should confirm purchasing
          decisions on the linked official site. Comparisons are organized around
          user intent and trade-offs; inclusion is not a claim that one product is
          universally best.
        </p>

        <h3>Updates and corrections</h3>
        <p>
          Material revisions receive an updated date. A changed date should reflect
          a real editorial change, not an automated build or cosmetic deployment.
          If you find an outdated claim, broken example, attribution problem, or
          security concern, use the <Link href="/contact">contact form</Link> or
          email linked below and include the page URL plus the evidence for the
          correction.
        </p>

        <h3>AI-assisted work</h3>
        <p>
          Automation and AI may assist research, drafting, formatting, or validation.
          The publication standard remains the same regardless of the tool: content
          must add practical value, fit the site&apos;s audience, pass repository checks,
          and avoid presenting unverified output as fact. We do not publish scaled
          pages whose only purpose is capturing search traffic.
        </p>

        <h3>Commercial independence</h3>
        <p>
          AgentsCamp is funded by direct banner sponsorships and occasional paid
          product placements. Banner slots carry a visible <code>Sponsor</code>{" "}
          label and <code>rel=&quot;sponsored&quot;</code> links. New paid
          editorial placements and sponsored guides carry{" "}
          <code>rel=&quot;sponsored&quot;</code> links and an on-page disclosure
          note, and AgentsCamp writes and fact-checks every entry itself against
          primary vendor documentation.
        </p>
        <p>
          DotCamp LLC, the team behind AgentsCamp, also builds sibling products
          including OptimizeCamp, GritShip, SurePrompts, and FramesField. When a
          sibling product is covered in a guide or tool profile, we disclose
          that relationship directly on the page.
        </p>

        <h2>Use the library</h2>
        <p>
          Start with the <Link href="/guides">guides</Link> for explanations and
          decision support, browse <Link href="/skills">skills</Link> and{" "}
          <Link href="/agents">agents</Link> for installable artifacts, compare the{" "}
          <Link href="/tools">tool directory</Link>, or read the clean machine-facing{" "}
          <Link href="/llms.txt">llms.txt index</Link>. You can also follow new
          additions in the <Link href="/feed.xml">RSS feed</Link> or the
          guides-only <Link href="/guides/feed.xml">guides feed</Link>.
        </p>

        <h2 id="who-writes-this">Who writes this</h2>
        {author ? (
          <div id="imtiaz-rayhan">
            <p>{author.bio}</p>
            <p>
              Guides carry his byline; the verification standards above apply to
              every page regardless of how it was drafted. Profiles:{" "}
              {author.profiles.map((profile, idx) => (
                <span key={profile.url}>
                  {idx > 0 && " · "}
                  <a
                    href={profile.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {profile.label}
                  </a>
                </span>
              ))}
              .
            </p>
          </div>
        ) : (
          <p>
            AgentsCamp is written and maintained by Imtiaz Rayhan, who builds the
            site and its sibling projects. Guides carry that byline; the
            verification standards above apply to every page regardless of how it
            was drafted.
          </p>
        )}

        <h2>Contact</h2>
        <p>
          For corrections and editorial questions, use the{" "}
          <Link href="/contact">contact form</Link>, email{" "}
          <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>, or
          follow updates on{" "}
          <a
            href="https://x.com/agentscamp"
            target="_blank"
            rel="noopener noreferrer"
          >
            X ({site.xHandle})
          </a>
          .
        </p>
      </div>
    </article>
  );
}
