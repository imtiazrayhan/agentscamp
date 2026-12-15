import type { Metadata } from "next";
import Link from "next/link";
import { CalculatorShell } from "@/components/calculators/CalculatorShell";
import { McpStackCalculator } from "@/components/content/GuideWidget";
import { Panel } from "@/components/ui/panel";
import { sectionHeading } from "@/components/ui/typography";
import {
  CALCULATORS,
  MCP_BENCHMARK_META,
  MCP_SERVERS,
} from "@/lib/calculators/data";
import { buildPageMetadata } from "@/lib/seo/metadata";
import type { FaqEntry } from "@/lib/content/types";

const meta = CALCULATORS.find((c) => c.slug === "mcp-token-overhead")!;

export const metadata: Metadata = buildPageMetadata({
  title: "MCP Server Token Overhead Calculator",
  description:
    "Calculate exact upfront tools/list token overhead across 16 live-probed MCP servers (Supabase, Chrome DevTools, Playwright, GitHub, Context7, Ref) and spot leaner swaps.",
  path: meta.href,
});

const FAQ: FaqEntry[] = [
  {
    q: "How were these MCP server token counts measured?",
    a: "Each of the 16 servers was probed live over stdio or Streamable HTTP using the standard MCP JSON-RPC 2.0 initialize and paginated tools/list handshake on November 25, 2026. Every tool was normalized to { name, description, inputSchema } and tokenized with Python tiktoken (o200k_base and cl100k_base).",
  },
  {
    q: "Does Claude Code pay 100% of this overhead upfront?",
    a: "Claude Code enables deferred MCP tool search by default, which loads compact tool names upfront and fetches full schemas on demand. Clients without deferred loading — or custom agent harnesses that inject every tools/list schema into the system prompt — pay the full raw token total on every turn. Use the checkbox in the calculator to toggle both views.",
  },
  {
    q: "Why does Context7 cost more per tool than Ref Context or DeepWiki?",
    a: "Tool count alone does not predict token cost. Context7 exposes only 2 tools but packs long behavioral instructions inside their descriptions (1,138 o200k tokens, or 569 tokens/tool), whereas Ref Context exposes 2 tools in 172 tokens (86 tokens/tool).",
  },
  {
    q: "Can I pull this MCP benchmark dataset into my own script or article?",
    a: "Yes. Both /data/mcp-token-overhead.json and /data/mcp-token-overhead.csv are published under CC-BY-4.0 — free to download, chart, or cite with a link back to AgentsCamp.",
  },
];

export default function McpTokenOverheadCalculatorPage() {
  return (
    <CalculatorShell
      meta={meta}
      heading="MCP Server Token Overhead Calculator"
      lead="Pick the MCP servers in your workspace to see exact upfront tools/list token cost, context-window percentage, heaviest individual tool schema, and lower-token swaps."
      faq={FAQ}
      extraContent={
        <section aria-labelledby="all-servers-heading" className="mt-8">
          <div className="mb-4">
            <h2 id="all-servers-heading" className={sectionHeading}>
              All 16 measured MCP servers
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Measured {MCP_BENCHMARK_META.measuredDate} ({MCP_BENCHMARK_META.tokenizer})
              against a 200K context window baseline.
            </p>
          </div>
          <Panel variant="raised" padding="none" className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-border bg-secondary text-muted-foreground">
                <tr>
                  <th className="px-3 py-2 font-medium">Server</th>
                  <th className="px-3 py-2 font-medium">Transport</th>
                  <th className="px-3 py-2 text-right font-medium">Tools</th>
                  <th className="px-3 py-2 text-right font-medium">o200k</th>
                  <th className="px-3 py-2 text-right font-medium">Avg/tool</th>
                  <th className="px-3 py-2 text-right font-medium">% 200K</th>
                  <th className="px-3 py-2 font-medium">Heaviest tool</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {MCP_SERVERS.map((s) => (
                  <tr key={s.id}>
                    <td className="px-3 py-2 font-medium text-foreground">
                      {s.toolSlug ? (
                        <Link
                          href={`/tools/${s.toolSlug}`}
                          className="text-primary hover:underline"
                        >
                          {s.name}
                        </Link>
                      ) : (
                        s.name
                      )}
                      <span className="ml-1.5 font-mono font-normal text-muted-foreground">
                        v{s.serverVersion}
                      </span>
                    </td>
                    <td className="px-3 py-2 font-mono text-muted-foreground">
                      {s.transport}
                    </td>
                    <td className="px-3 py-2 text-right tabular-nums text-foreground">
                      {s.toolCount}
                    </td>
                    <td className="px-3 py-2 text-right font-semibold tabular-nums text-foreground">
                      {s.o200kTokens.toLocaleString("en-US")}
                    </td>
                    <td className="px-3 py-2 text-right tabular-nums text-muted-foreground">
                      {s.avgO200kPerTool}
                    </td>
                    <td className="px-3 py-2 text-right tabular-nums text-muted-foreground">
                      {s.pctOf200k}%
                    </td>
                    <td className="px-3 py-2 font-mono text-muted-foreground">
                      {s.largestTool.name} ({s.largestTool.o200kTokens.toLocaleString("en-US")})
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Panel>
        </section>
      }
    >
      <McpStackCalculator syncUrl standalone />
    </CalculatorShell>
  );
}
