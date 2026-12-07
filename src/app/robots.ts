import type { MetadataRoute } from "next";
import { site, aiCrawlers } from "@/lib/site";

/**
 * Open by default. AI crawlers are explicitly welcomed (retrieval AND training)
 * so AI answers can cite AgentsCamp and the hub stays discoverable to agents —
 * only a known bad-actor scraper is blocked.
 *
 * Markdown twins (/*.md, /raw/*) and third-party agent exports (/*.cursor.mdc,
 * /export/*) remain open to `*` and all welcomed AI retrieval/training crawlers,
 * but are disallowed for `Googlebot` specifically so Google Search focuses crawl
 * budget on canonical HTML pages instead of re-crawling duplicate raw-text twins.
 * (`Google-Extended` stays explicitly allowed via the welcomed list.) Static
 * assets (`/_next/static/*`) and OG images stay fully open for rendering.
 */
export default function robots(): MetadataRoute.Robots {
  const welcomed = [...aiCrawlers.retrieval, ...aiCrawlers.training];
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      {
        userAgent: "Googlebot",
        allow: "/",
        disallow: ["/*.md", "/*.cursor.mdc", "/raw/", "/export/"],
      },
      ...welcomed.map((ua) => ({ userAgent: ua, allow: "/" })),
      { userAgent: [...aiCrawlers.blocked], disallow: "/" },
    ],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
