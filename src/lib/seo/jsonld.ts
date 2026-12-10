import type {
  ContentItem,
  GuideItem,
  NewsItem,
  ToolItem,
} from "@/lib/content/types";
import { contentTypes } from "@/lib/content/registry";
import { getContentByType } from "@/lib/content";
import { titleCaseLabel } from "@/lib/format";
import { site, locale } from "@/lib/site";
import { authorFor } from "@/lib/authors";
import { canonicalUrl, markdownUrl } from "./artifact";
import { MIN_INDEXABLE, isItemIndexable } from "./indexability";

/**
 * One @id-linked schema.org @graph per page. Every node references the shared
 * root #organization / #website nodes (rendered once in the layout), and within
 * a page WebPage -> BreadcrumbList -> primary entity are all wired by @id, so a
 * crawler reconciles one entity graph instead of disconnected islands.
 *
 * Driven entirely by ContentItem, so every current + future file gets correct
 * markup for free. Server-only (rendered in Server Components / routes).
 */

const ORG_ID = `${site.url}/#organization`;
const SITE_ID = `${site.url}/#website`;
const LOGO_ID = `${site.url}/#logo`;

type Node = Record<string, unknown>;

/**
 * Serialize a graph for `<script type="application/ld+json">`. `<` is escaped so
 * a `</script>` inside any description or FAQ answer can't end the tag early.
 */
export function jsonLdHtml(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

const abs = (path: string) => `${site.url}${path}`;
const pageId = (path: string) => `${abs(path)}#webpage`;
const crumbId = (path: string) => `${abs(path)}#breadcrumb`;
const entityId = (path: string, suffix: string) => `${abs(path)}#${suffix}`;

/** Root nodes for the site graph (layout). */
export function orgNode(): Node {
  return {
    "@type": "Organization",
    "@id": ORG_ID,
    name: site.name,
    url: site.url,
    description: site.description,
    logo: {
      "@type": "ImageObject",
      "@id": LOGO_ID,
      url: abs(site.logo),
      contentUrl: abs(site.logo),
    },
    image: { "@id": LOGO_ID },
    ...(site.sameAs.length ? { sameAs: site.sameAs } : {}),
  };
}

export function websiteNode(): Node {
  return {
    "@type": "WebSite",
    "@id": SITE_ID,
    url: site.url,
    name: site.name,
    description: site.description,
    publisher: { "@id": ORG_ID },
    inLanguage: locale,
    // Advertise on-site search to answer engines (sitelinks search box). The
    // /search page really does resolve ?q= — never declare an action that 404s.
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${site.url}/search?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

/** The whole-site graph rendered once in the root layout. */
export function siteGraph(): Node {
  return { "@context": "https://schema.org", "@graph": [orgNode(), websiteNode()] };
}

// --- breadcrumbs: single source feeding the visual <Breadcrumbs> AND JSON-LD ---

export interface Crumb {
  label: string;
  href?: string;
}

export function breadcrumbsFor(item: ContentItem): Crumb[] {
  const def = contentTypes[item.type];
  const crumbs: Crumb[] = [
    { label: "Home", href: "/" },
    { label: def.label, href: def.basePath },
  ];
  if (item.type === "glossary" || item.type === "news") {
    // Flat types with no category facet pages — Home > Type > Title.
    crumbs.push({ label: item.title });
    return crumbs;
  }
  // Only link the category page when it is indexable (>= MIN_INDEXABLE
  // indexable items, matching lib/seo/indexability); otherwise an indexable
  // page's breadcrumb would point at a noindex page. Thin categories drop it.
  const count = getContentByType(item.type).filter(
    (i) => i.category === item.category && isItemIndexable(i),
  ).length;
  if (count >= MIN_INDEXABLE) {
    crumbs.push({
      label: titleCaseLabel(item.category),
      href:
        item.type === "tool"
          ? `/tools/category/${item.category}`
          : `${def.basePath}/${item.category}`,
    });
  }
  crumbs.push({ label: item.title });
  return crumbs;
}

function breadcrumbNode(crumbs: Crumb[], id: string): Node {
  return {
    "@type": "BreadcrumbList",
    "@id": id,
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.label,
      ...(c.href ? { item: abs(c.href) } : {}),
    })),
  };
}

// --- helpers ---

/** Only emit dates that resolve (else Rich Results flags `datePublished: null`). */
function dateFields(item: ContentItem): Node {
  if (!item.date) return {};
  return { datePublished: item.date, dateModified: item.updated ?? item.date };
}

/** Org author today; Person seam for when real bylines exist (no fabricated credentials). */
function authorNode(item: ContentItem): Node {
  const author = (item as GuideItem | NewsItem).author;
  if (author && author !== site.name) {
    // One stable id per author (e.g. /about#imtiaz-rayhan), shared by every page they wrote.
    const key = author.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    // Same record as the visible author box (lib/authors.ts).
    const profile = authorFor(author);
    return {
      "@type": "Person",
      "@id": `${site.url}/about#${key}`,
      name: author,
      url: `${site.url}/about#who-writes-this`,
      ...(profile
        ? {
            description: profile.bio,
            sameAs: profile.profiles.map((p) => p.url),
          }
        : {}),
    };
  }
  return { "@id": ORG_ID };
}

function faqNode(item: ContentItem, path: string): Node | null {
  if (!item.faq.length) return null;
  return {
    "@type": "FAQPage",
    "@id": entityId(path, "faqpage"),
    isPartOf: { "@id": pageId(path) },
    mainEntity: item.faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

/**
 * Google-supported SoftwareApplication.applicationCategory values per tool
 * category. Everything developer-oriented defaults to DeveloperApplication.
 */
const TOOL_APP_CATEGORY: Record<string, string> = {
  design: "DesignApplication",
  marketing: "BusinessApplication",
  sales: "BusinessApplication",
  analytics: "BusinessApplication",
  automation: "BusinessApplication",
  workflow: "BusinessApplication",
  browser: "BrowserApplication",
  voice: "MultimediaApplication",
  assistant: "UtilitiesApplication",
};

/** The primary entity node for an item (its real-world "thing"). */
function primaryEntity(item: ContentItem, path: string): Node {
  const url = canonicalUrl(item);
  const common: Node = {
    name: item.title,
    description: item.description,
    ...(item.summary ? { abstract: item.summary } : {}),
    mainEntityOfPage: { "@id": pageId(path) },
    // The per-item card from the colocated opengraph-image route (served
    // without its ?hash too) — Article and software rich results want an image.
    image: abs(item.image ?? `${path}/opengraph-image`),
    ...(item.keywords.length ? { keywords: item.keywords.join(", ") } : {}),
    // schema.org `audience` is a CreativeWork property, so declaring it here
    // covers TechArticle, SoftwareApplication, DefinedTerm and SoftwareSourceCode
    // at once. Same strings as the visible role pills, keeping render parity.
    ...(item.audience.length
      ? {
          audience: item.audience.map((a) => ({
            "@type": "Audience",
            audienceType: titleCaseLabel(a),
          })),
        }
      : {}),
  };

  if (item.type === "guide") {
    const g = item as GuideItem;
    return {
      "@type": "TechArticle",
      "@id": entityId(path, "article"),
      url,
      headline: item.title.slice(0, 110),
      ...common,
      ...dateFields(item),
      author: authorNode(item),
      publisher: { "@id": ORG_ID },
      inLanguage: locale,
      wordCount: g.wordCount,
      articleSection: titleCaseLabel(item.category),
      ...(g.sources.length
        ? { citation: g.sources.map((source) => source.url) }
        : {}),
      publishingPrinciples: `${site.url}/about#editorial-standards`,
    };
  }

  if (item.type === "news") {
    const n = item as NewsItem;
    return {
      "@type": "NewsArticle",
      "@id": entityId(path, "article"),
      url,
      headline: item.title.slice(0, 110),
      ...common,
      ...dateFields(item),
      author: authorNode(item),
      publisher: { "@id": ORG_ID },
      inLanguage: locale,
      wordCount: n.wordCount,
      articleSection: titleCaseLabel(item.category),
      isAccessibleForFree: true,
      ...(n.sources.length
        ? { citation: n.sources.map((source) => source.url) }
        : {}),
      publishingPrinciples: `${site.url}/about#editorial-standards`,
    };
  }

  if (item.type === "tool") {
    const t = item as ToolItem;
    const sameAs = [t.repo, ...t.sameAs].filter(Boolean) as string[];
    return {
      "@type": "SoftwareApplication",
      "@id": entityId(path, "software"),
      ...common,
      url: t.url, // the official external site
      applicationCategory:
        TOOL_APP_CATEGORY[t.category] ?? "DeveloperApplication",
      ...(t.os.length ? { operatingSystem: t.os.join(", ") } : {}),
      ...(sameAs.length ? { sameAs } : {}),
      ...(t.license ? { license: t.license } : {}),
      ...dateFields(item),
      // Truthful only: a genuinely free tool. Never open-source (which has cost
      // models), never a fabricated aggregateRating (manual-action risk).
      ...(t.pricing === "free"
        ? { offers: { "@type": "Offer", price: "0", priceCurrency: "USD" } }
        : {}),
    };
  }

  if (item.type === "glossary") {
    // DefinedTerm with its DefinedTermSet defined inline (closed graph).
    return {
      "@type": "DefinedTerm",
      "@id": entityId(path, "term"),
      url,
      ...common,
      inDefinedTermSet: {
        "@type": "DefinedTermSet",
        "@id": `${site.url}/glossary#set`,
        name: `${site.name} AI Glossary`,
        url: abs("/glossary"),
      },
      ...dateFields(item),
    };
  }

  // agent / skill / command -> installable source artifact.
  return {
    "@type": "SoftwareSourceCode",
    "@id": entityId(path, "code"),
    url,
    ...common,
    codeRepository: markdownUrl(item),
    downloadUrl: markdownUrl(item),
    programmingLanguage: { "@type": "ComputerLanguage", name: "Markdown" },
    author: { "@id": ORG_ID },
    ...dateFields(item),
  };
}

/** Full @graph for a detail page. */
export function graphFor(item: ContentItem): Node {
  const path = item.href;
  const entity = primaryEntity(item, path);
  const webpage: Node = {
    "@type": "WebPage",
    "@id": pageId(path),
    url: canonicalUrl(item),
    name: item.title,
    description: item.description,
    isPartOf: { "@id": SITE_ID },
    breadcrumb: { "@id": crumbId(path) },
    mainEntity: { "@id": entity["@id"] },
    inLanguage: locale,
    ...dateFields(item),
    // A verification pass that changed nothing: not dateModified (see `reviewed`).
    ...(item.reviewed ? { lastReviewed: item.reviewed } : {}),
  };

  const nodes: Node[] = [
    webpage,
    breadcrumbNode(breadcrumbsFor(item), crumbId(path)),
    entity,
  ];
  const faq = faqNode(item, path);
  if (faq) nodes.push(faq);

  return { "@context": "https://schema.org", "@graph": nodes };
}

/** Full @graph for a listing / category / topic collection page. */
export function collectionGraph(opts: {
  path: string;
  name: string;
  description: string;
  items: ContentItem[];
  crumbs: Crumb[];
  lastModified?: string;
  faq?: { q: string; a: string }[];
}): Node {
  const { path, name, description, items, crumbs, lastModified, faq } = opts;
  const listId = entityId(path, "list");
  const collectionPage: Node = {
    "@type": "CollectionPage",
    "@id": pageId(path),
    url: abs(path),
    name,
    description,
    isPartOf: { "@id": SITE_ID },
    breadcrumb: { "@id": crumbId(path) },
    mainEntity: { "@id": listId },
    inLanguage: locale,
    ...(lastModified ? { dateModified: lastModified } : {}),
  };
  const itemList: Node = {
    "@type": "ItemList",
    "@id": listId,
    numberOfItems: items.length,
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: canonicalUrl(it),
      name: it.title,
    })),
  };
  const nodes: Node[] = [
    collectionPage,
    breadcrumbNode(crumbs, crumbId(path)),
    itemList,
  ];
  if (faq?.length) nodes.push(hubFaqNode(path, faq));
  return { "@context": "https://schema.org", "@graph": nodes };
}

/**
 * Ties a hub page's visible FAQ into its connected graph (AEO/GEO). Only
 * emitted alongside the rendered <FaqSection>, never hidden-only markup.
 */
function hubFaqNode(path: string, faq: { q: string; a: string }[]): Node {
  return {
    "@type": "FAQPage",
    "@id": entityId(path, "faqpage"),
    isPartOf: { "@id": pageId(path) },
    mainEntity: faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

/** @graph for the /glossary hub: CollectionPage + DefinedTermSet + every term. */
export function glossaryHubGraph(
  items: ContentItem[],
  description: string,
  faq: { q: string; a: string }[] = [],
): Node {
  const path = "/glossary";
  const setId = `${site.url}/glossary#set`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": pageId(path),
        url: abs(path),
        name: "AI Glossary",
        description,
        isPartOf: { "@id": SITE_ID },
        breadcrumb: { "@id": crumbId(path) },
        mainEntity: { "@id": setId },
        inLanguage: locale,
      },
      breadcrumbNode(
        [{ label: "Home", href: "/" }, { label: "Glossary" }],
        crumbId(path),
      ),
      {
        "@type": "DefinedTermSet",
        "@id": setId,
        name: `${site.name} AI Glossary`,
        url: abs(path),
        hasDefinedTerm: items.map((i) => ({
          "@type": "DefinedTerm",
          name: i.title,
          description: i.description,
          ...(isItemIndexable(i) ? { url: canonicalUrl(i) } : {}),
        })),
      },
      ...(faq.length ? [hubFaqNode(path, faq)] : []),
    ],
  };
}

/**
 * @graph for an index of landing pages (/topics, /for): CollectionPage +
 * ItemList of the hub's entries.
 */
export function hubGraph({
  path,
  name,
  description,
  entries,
}: {
  path: string;
  name: string;
  description: string;
  entries: { href: string; label: string }[];
}): Node {
  const listId = entityId(path, "list");
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": pageId(path),
        url: abs(path),
        name,
        description,
        isPartOf: { "@id": SITE_ID },
        breadcrumb: { "@id": crumbId(path) },
        mainEntity: { "@id": listId },
        inLanguage: locale,
      },
      breadcrumbNode(
        [{ label: "Home", href: "/" }, { label: name }],
        crumbId(path),
      ),
      {
        "@type": "ItemList",
        "@id": listId,
        numberOfItems: entries.length,
        itemListElement: entries.map((e, i) => ({
          "@type": "ListItem",
          position: i + 1,
          url: abs(e.href),
          name: e.label,
        })),
      },
    ],
  };
}

/** Standalone FAQPage graph (for static pages like /how-to-use). */
export function faqPageGraph(
  path: string,
  faq: { q: string; a: string }[],
): Node {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "FAQPage",
        "@id": entityId(path, "faqpage"),
        url: abs(path),
        isPartOf: { "@id": SITE_ID },
        mainEntity: faq.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };
}
