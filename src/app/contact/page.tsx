import type { Metadata } from "next";
import Link from "next/link";
import { Mail } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { site } from "@/lib/site";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Panel } from "@/components/ui/panel";
import { Breadcrumbs } from "@/components/content/Breadcrumbs";
import { ContactForm } from "./ContactForm";
import { jsonLdHtml } from "@/lib/seo/jsonld";

const title = "Contact";
const description =
  "Contact AgentsCamp with a correction, a tool listing or sponsorship request, a partnership idea, or a question about our AI guides, tools, and skills.";

export const metadata: Metadata = buildPageMetadata({
  title,
  description,
  path: "/contact",
});

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  "@id": `${site.url}/contact#webpage`,
  url: `${site.url}/contact`,
  name: title,
  description,
  isPartOf: { "@id": `${site.url}/#website` },
  about: { "@id": `${site.url}/#organization` },
  inLanguage: "en",
};

const NOTES = [
  {
    title: "Corrections & outdated claims",
    detail:
      "Include the exact page URL and a primary-source link (docs, changelog, or pricing page) so we can verify and update quickly.",
  },
  {
    title: "Tool listings & comparisons",
    detail:
      "Share your official website, pricing page, docs, and where your product fits best. Every entry is fact-checked against primary docs.",
  },
  {
    title: "Direct sponsorships",
    detail:
      "Tell us which category, alternatives pages, or slots you want to target. See the sponsor page for specs and formats.",
  },
];

export default function ContactPage() {
  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdHtml(jsonLd) }}
      />
      <Breadcrumbs
        items={[{ label: "Home", href: "/" }, { label: "Contact" }]}
      />

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-12">
        <div className="lg:col-span-5">
          <Eyebrow className="mb-3 text-primary">Contact</Eyebrow>
          <h1 className="font-serif text-3xl font-medium leading-[1.1] tracking-[-0.02em] text-foreground sm:text-4xl lg:text-5xl">
            Get in touch
          </h1>
          <p className="mt-4 text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            Send a correction, a tool listing or sponsorship request, or a
            question about something you read here. Messages go straight to the
            AgentsCamp inbox, and we reply by email.
          </p>

          <Panel variant="recessed" padding="md" className="mt-8">
            <Eyebrow className="mb-4 text-primary">
              What helps us reply fast
            </Eyebrow>
            <ul className="divide-y divide-border text-sm">
              {NOTES.map((n) => (
                <li key={n.title} className="py-3 first:pt-0 last:pb-0">
                  <p className="font-semibold text-foreground">{n.title}</p>
                  <p className="mt-1 leading-relaxed text-muted-foreground">
                    {n.detail}
                  </p>
                </li>
              ))}
            </ul>
          </Panel>

          <Panel
            variant="raised"
            padding="sm"
            className="mt-4 flex items-center justify-between gap-4"
          >
            <div className="flex items-center gap-3 text-sm">
              <Mail className="size-4 shrink-0 text-primary" aria-hidden />
              <div>
                <span className="block text-xs text-muted-foreground">
                  Prefer direct email?
                </span>
                <a
                  href={`mailto:${site.contactEmail}`}
                  className="font-mono text-xs font-medium text-foreground underline decoration-border-strong underline-offset-4 hover:text-primary hover:decoration-primary"
                >
                  {site.contactEmail}
                </a>
              </div>
            </div>
            <Link
              href="/sponsor"
              className="font-mono text-xs font-medium text-primary hover:underline"
            >
              Sponsor specs →
            </Link>
          </Panel>
        </div>

        <div className="lg:col-span-7">
          <Panel variant="raised" padding="md" className="shadow-raised lg:p-8">
            <Eyebrow className="mb-4 text-primary">Send a message</Eyebrow>
            <ContactForm />
          </Panel>
        </div>
      </div>
    </div>
  );
}
