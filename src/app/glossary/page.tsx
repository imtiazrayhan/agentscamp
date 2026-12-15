import type { Metadata } from "next";
import { getContentByType } from "@/lib/content";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { glossaryHubGraph, jsonLdHtml } from "@/lib/seo/jsonld";
import { listingSeo, listingDescription } from "@/lib/seo/listing";
import { Breadcrumbs } from "@/components/content/Breadcrumbs";
import { FaqSection } from "@/components/content/FaqSection";
import { Eyebrow } from "@/components/ui/eyebrow";
import { PageHeader } from "@/components/content/PageHeader";
import { GlossaryDirectory } from "@/components/content/GlossaryDirectory";

const seo = listingSeo.glossary;

export function generateMetadata(): Metadata {
  return buildPageMetadata({
    title: seo.seoTitle,
    description: listingDescription(
      "glossary",
      getContentByType("glossary").length,
    ),
    path: "/glossary",
  });
}

export default function Page() {
  const items = [...getContentByType("glossary")].sort((a, b) =>
    a.title.localeCompare(b.title),
  );
  const description = listingDescription("glossary", items.length);
  const entries = items.map((i) => ({
    slug: i.slug,
    href: i.href,
    title: i.title,
    description: i.description,
  }));

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdHtml(glossaryHubGraph(items, description, seo.faq)),
        }}
      />
      <Breadcrumbs
        items={[{ label: "Home", href: "/" }, { label: "Glossary" }]}
      />
      <PageHeader
        eyebrow={<Eyebrow>{items.length} terms · A–Z</Eyebrow>}
        title="AI Glossary"
        lead={seo.intro}
      />

      <GlossaryDirectory items={entries} />

      <FaqSection faq={seo.faq} />
    </div>
  );
}
