import type { Metadata } from "next";
import type {
  ContentItem,
  GlossaryItem,
  GuideItem,
  NewsItem,
} from "@/lib/content/types";
import { titleCaseLabel } from "@/lib/format";
import { site } from "@/lib/site";
import { isItemIndexable } from "./indexability";

/**
 * THE single per-item Metadata builder — replaces 5 byte-duplicated
 * generateMetadata bodies. Sets canonical, the Markdown-twin alternate, and
 * OG/article tags. It deliberately does NOT set `keywords` (the HTML meta tag is
 * inert and a spam signal) and does NOT set OG images: the colocated
 * `opengraph-image.tsx` per route auto-injects og:image + twitter:image.
 *
 * NEVER add an `openGraph.images` key here. Next merges file-convention OG
 * images per segment and skips them the moment the segment's own metadata
 * declares `images` — doing so would silently kill all 7 per-item generators.
 */
export function buildMetadata(item: ContentItem): Metadata {
  const title = pageTitle(item);
  const description = metaDescription(item);
  const isArticle = item.type === "guide" || item.type === "news";
  const author = (item as GuideItem | NewsItem).author ?? site.name;
  const authorMetadata = {
    name: author,
    url: author === site.name ? "/about" : "/about#who-writes-this",
  };

  return {
    // The layout template appends " — AgentsCamp" (13 chars); a title that would
    // pass 70 with it goes out bare instead of being cut off in results.
    title: title.length > MAX_TITLE - BRAND_SUFFIX ? { absolute: title } : title,
    description,
    // `alternates` replaces the layout's wholesale, so the RSS autodiscovery
    // link must be re-declared here or it only exists on `/`.
    alternates: {
      canonical: item.href,
      types: {
        "text/markdown": `${item.href}.md`,
        "application/rss+xml": `${site.url}${
          item.type === "guide"
            ? "/guides/feed.xml"
            : item.type === "news"
              ? "/news/feed.xml"
              : "/feed.xml"
        }`,
      },
    },
    ...(isArticle ? { authors: [authorMetadata] } : {}),
    // Next merges Metadata field-by-field but REPLACES object fields wholesale,
    // so we must re-declare the inherited siteName / twitter.card etc. here or
    // they are dropped from every page that uses this helper.
    openGraph: {
      title,
      description,
      url: item.href,
      siteName: site.name,
      type: isArticle ? "article" : "website",
      ...(isArticle
        ? {
            publishedTime: item.date,
            modifiedTime: item.updated ?? item.date,
            authors: [author],
            section: titleCaseLabel(item.category),
            tags: item.tags,
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      site: site.xHandle,
      title,
      description,
    },
    ...(!isItemIndexable(item) ? { robots: { index: false, follow: true } } : {}),
  };
}

const MAX_TITLE = 70;
const BRAND_SUFFIX = 13; // " — AgentsCamp", from the root layout's title template
const MAX_DESCRIPTION = 160;

/**
 * The `<title>` text. Glossary entries answer "what is X?" searches, and the
 * question also keeps a term distinct from a same-named tool or guide.
 * `seoTitle` overrides (e.g. to add an article: "What Is a Context Window?").
 */
function pageTitle(item: ContentItem): string {
  if (item.seoTitle) return item.seoTitle;
  if (item.type === "glossary") return `What Is ${(item as GlossaryItem).term}?`;
  return item.title;
}

/**
 * The meta description, at most 160 chars. For agents, skills and commands
 * `description` is the installable artifact's delegation text (often 300+
 * chars) and must not be shortened at the source, so the SERP copy is the
 * leading whole sentences that fit, else a word-boundary cut.
 */
export function metaDescription(item: ContentItem): string {
  return item.seoDescription ?? clipDescription(item.description);
}

// Bing flags descriptions under ~100 chars, so whole sentences must reach this.
const MIN_SENTENCES = 110;
const ABBREVIATION = /\b(?:vs|e\.g|i\.e|etc|approx)\.$/i;

export function clipDescription(text: string): string {
  if (text.length <= MAX_DESCRIPTION) return text;
  let sentences = "";
  for (const m of text.matchAll(/[.!?](?=\s|$)/g)) {
    const upTo = text.slice(0, m.index + 1);
    if (upTo.length > MAX_DESCRIPTION) break;
    if (!ABBREVIATION.test(upTo)) sentences = upTo;
  }
  if (sentences.length >= MIN_SENTENCES) return sentences;
  const cut = text.slice(0, MAX_DESCRIPTION - 1);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[\s,;:(—–-]+$/, "")}…`;
}

/**
 * The site-wide OG card (src/app/opengraph-image.tsx). Collection pages have no
 * colocated generator, so without this they emit `twitter:card=summary_large_image`
 * with no image at all.
 */
const siteOgImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: `${site.name} — ${site.tagline}`,
};

/** Generic Metadata for collection / landing pages (listings, categories, topics, facets). */
export function buildPageMetadata(opts: {
  title: string;
  description: string;
  path: string;
  noindex?: boolean;
  /** RSS feed advertised for autodiscovery (defaults to the site-wide feed). */
  feed?: string;
  /**
   * Override the share card. Pass this ONLY on routes with no colocated
   * `opengraph-image.tsx` — declaring `images` makes Next skip that generator.
   */
  image?: string;
}): Metadata {
  return {
    title:
      opts.title.length > MAX_TITLE - BRAND_SUFFIX
        ? { absolute: opts.title }
        : opts.title,
    description: opts.description,
    alternates: {
      canonical: opts.path,
      types: { "application/rss+xml": `${site.url}${opts.feed ?? "/feed.xml"}` },
    },
    openGraph: {
      title: opts.title,
      description: opts.description,
      url: opts.path,
      siteName: site.name,
      type: "website",
      images: [opts.image ? { url: opts.image, width: 1200, height: 630 } : siteOgImage],
    },
    twitter: {
      card: "summary_large_image",
      site: site.xHandle,
      title: opts.title,
      description: opts.description,
    },
    ...(opts.noindex ? { robots: { index: false, follow: true } } : {}),
  };
}
