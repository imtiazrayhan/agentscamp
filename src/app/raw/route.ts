import { agentFrontmatterYaml } from "@/lib/seo/agent-search";
import { buildLlmsIndex } from "@/lib/seo/llms";
import { site } from "@/lib/site";

/**
 * Homepage Markdown representation served to `Accept: text/markdown` requests
 * for `/` (via `beforeFiles` rewrite in next.config). Prepends the `agent:`
 * YAML frontmatter block so agents landing on the homepage immediately discover
 * `/.well-known/search` alongside the curated site index.
 */
export const dynamic = "force-static";

export function GET() {
  const body =
    agentFrontmatterYaml({
      title: `${site.name} — ${site.tagline}`,
      description: site.description,
      url: site.url,
    }) + buildLlmsIndex();

  return new Response(body, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
      Link: `<${site.url}>; rel="canonical"`,
      Vary: "Accept",
    },
  });
}
