import { getItem } from "@/lib/content";
import { basePaths, flatTypes } from "@/lib/content/paths";
import type { ContentItem, ContentTypeId } from "@/lib/content/types";
import { toMarkdownFile, canonicalUrl } from "@/lib/seo/artifact";

/**
 * Markdown twin for every content page, served (via a `/:path*.md` rewrite in
 * next.config) at the HTML URL + ".md". Rendered on demand via ISR
 * (`dynamic = "force-static"` without `generateStaticParams`) and cached until
 * the next deploy, avoiding 1,000+ build-time prerenders.
 *
 * Duplicate-content handling: the twin is an equivalent alternate representation
 * of its HTML page, so it sends a single, non-contradictory signal — a
 * `Link: rel="canonical"` header pointing at the HTML URL. Google consolidates
 * the duplicate to the HTML page instead of indexing the .md separately, while
 * humans, LLMs, and AI agents stay free to fetch the clean Markdown. (We do NOT
 * also send X-Robots-Tag: noindex — combining noindex with a cross-URL canonical
 * is contradictory and can discourage the retrieval bots we want reading it.)
 */
export const dynamic = "force-static";

const typeBySegment = new Map<string, ContentTypeId>(
  (Object.entries(basePaths) as [ContentTypeId, string][]).map(
    ([type, base]) => [base.slice(1), type],
  ),
);

function resolveItem(path: string[]): ContentItem | undefined {
  const type = path.length >= 2 ? typeBySegment.get(path[0]) : undefined;
  if (!type) return undefined;
  if (flatTypes.has(type)) {
    return path.length === 2 ? getItem(type, "", path[1]) : undefined;
  }
  return path.length === 3 ? getItem(type, path[1], path[2]) : undefined;
}

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ path: string[] }> },
) {
  const { path } = await params;
  const item = resolveItem(path);
  if (!item) return new Response("Not found", { status: 404 });

  return new Response(toMarkdownFile(item, { includeAgentFrontmatter: true }), {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
      Link: `<${canonicalUrl(item)}>; rel="canonical"`,
      // Also served at the HTML URL to `Accept: text/markdown` requests (next.config).
      Vary: "Accept",
    },
  });
}
