"use client";

import { ChevronRight, Download } from "lucide-react";
import {
  AGENT_EXPORT_FORMATS,
  type AgentExportInput,
} from "@/lib/export/agent-formats";
import { CopyButton } from "./CopyButton";

/**
 * "Export for other tools" — turn a Claude Code subagent into another tool's real
 * config file (GitHub Copilot full-fidelity; Cursor/Cline/Windsurf/Continue as
 * prompt-only rules, labeled). Download links point at the static /export routes
 * (so they're crawlable / LLM-fetchable); Copy uses the same generator client-side
 * so we don't serialize five copies of the prompt into the RSC payload.
 */
export function AgentExport({ item }: { item: AgentExportInput }) {
  return (
    <details className="group">
      <summary className="inline-flex cursor-pointer list-none items-center gap-1.5 py-1 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground [&::-webkit-details-marker]:hidden">
        <ChevronRight className="size-4 text-muted-foreground transition-transform group-open:rotate-90" />
        Export for other tools
      </summary>
      <ul className="mt-2 space-y-3 pl-6">
        {AGENT_EXPORT_FORMATS.map((f) => (
          <li
            key={f.id}
            className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2"
          >
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium">{f.label}</span>
                <span className="text-xs text-muted-foreground">
                  {f.fidelity === "full"
                    ? "Full fidelity"
                    : `Prompt as rule — no ${f.drops}`}
                </span>
              </div>
              <code className="font-mono text-xs text-muted-foreground">
                {f.installPath.replace("<slug>", item.slug)}
              </code>
            </div>
            <div className="flex items-center gap-2">
              <CopyButton
                getText={() => f.build(item)}
                label="Copy"
                copiedLabel="Copied!"
              />
              <a
                href={`${item.href}.${f.routeExt}`}
                download={f.saveAs(item.slug)}
                rel="nofollow"
                className="inline-flex items-center gap-1.5 rounded-md border border-input bg-card px-2.5 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-secondary"
              >
                <Download className="size-3.5" /> Download
              </a>
            </div>
          </li>
        ))}
      </ul>
    </details>
  );
}
