import { getItem } from "@/lib/content";
import { canonicalUrl } from "@/lib/seo/artifact";
import { getAgentExportFormat } from "@/lib/export/agent-formats";
import type { AgentItem } from "@/lib/content/types";

/**
 * Third-party export files for agents, served (via `/:path*.<ext>` rewrites in
 * next.config, ordered BEFORE the `/:path*.md` twin rule) at the agent's HTML URL
 * + a format suffix — e.g. /agents/<cat>/<slug>.agent.md (Copilot), .cursor.mdc.
 *
 * The trailing path segment is the format id (from the rewrite destination); the
 * rest is the agent href. Rendered on demand via ISR (`dynamic = "force-static"`
 * without `generateStaticParams`) and cached until the next deploy. Like the .md
 * twin, a `Link: rel="canonical"` points at the HTML page so the export is
 * fetchable by humans/LLMs without competing with the canonical page for indexing.
 */
export const dynamic = "force-static";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ path: string[] }> },
) {
  const { path } = await params;
  const fmt = getAgentExportFormat(path[path.length - 1]);
  const item =
    path.length === 4 && path[0] === "agents"
      ? (getItem("agent", path[1], path[2]) as AgentItem | undefined)
      : undefined;
  if (!fmt || !item) return new Response("Not found", { status: 404 });

  return new Response(fmt.build(item), {
    headers: {
      "Content-Type": fmt.contentType,
      "Cache-Control": "public, max-age=3600",
      Link: `<${canonicalUrl(item)}>; rel="canonical"`,
    },
  });
}
