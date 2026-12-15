"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Calculator,
  Database,
  Filter,
  Layers,
  SlidersHorizontal,
} from "lucide-react";
import { Panel } from "@/components/ui/panel";
import { Eyebrow } from "@/components/ui/eyebrow";
import { CopyButton } from "@/components/content/CopyButton";
import { track } from "@/lib/analytics";
import { site } from "@/lib/site";
import { cn, externalLinkProps } from "@/lib/utils";
import {
  API_MODELS,
  LLM_API_META,
  MCP_BENCHMARK_META,
  MCP_SERVERS,
  MCP_STACK_PRESETS,
  OPEN_MODELS,
  OPEN_SOURCE_META,
} from "@/lib/calculators/data";

interface WidgetProps {
  /** Keep URL query params in sync when rendered on standalone `/calculators/*` pages. */
  syncUrl?: boolean;
  /** Hide the "Open standalone calculator" footer link when already on the standalone page. */
  standalone?: boolean;
}

const pill = (active: boolean) =>
  cn(
    "rounded-md border px-2.5 py-1 text-xs font-medium transition-colors",
    active
      ? "border-primary bg-primary text-primary-foreground"
      : "border-border bg-secondary text-muted-foreground hover:border-border-strong hover:text-foreground",
  );

function replaceQuery(params: URLSearchParams) {
  if (typeof window === "undefined") return;
  const qs = params.toString();
  const next = qs ? `${window.location.pathname}?${qs}` : window.location.pathname;
  window.history.replaceState(null, "", next);
}

/* -------------------------------------------------------------------------- */
/* 1. MCP Server Token Overhead Calculator                                    */
/* -------------------------------------------------------------------------- */

const DEFAULT_MCP_IDS = MCP_STACK_PRESETS[0].servers;
const VALID_MCP_IDS = new Set(MCP_SERVERS.map((s) => s.id));
const CONTEXT_WINDOWS = [128_000, 200_000, 1_000_000] as const;
type ContextWindow = (typeof CONTEXT_WINDOWS)[number];

export function McpStackCalculator({
  syncUrl = false,
  standalone = false,
}: WidgetProps = {}) {
  const [selectedIds, setSelectedIds] = useState<string[]>(DEFAULT_MCP_IDS);
  const [contextWindow, setContextWindow] = useState<ContextWindow>(200_000);
  const [deferredSearch, setDeferredSearch] = useState(false);

  // Hydrate shareable state from URL on mount (avoids SSR/hydration mismatch).
  useEffect(() => {
    if (!syncUrl || typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const rawServers = params.get("servers");
    if (rawServers !== null) {
      const parsed = rawServers
        .split(",")
        .map((s) => s.trim())
        .filter((s) => VALID_MCP_IDS.has(s));
      setSelectedIds(parsed);
    }
    const rawCtx = Number(params.get("ctx"));
    if (rawCtx === 128_000 || rawCtx === 200_000 || rawCtx === 1_000_000) {
      setContextWindow(rawCtx);
    }
    if (params.get("deferred") === "1") setDeferredSearch(true);
  }, [syncUrl]);

  useEffect(() => {
    if (!syncUrl) return;
    const params = new URLSearchParams();
    if (selectedIds.length) params.set("servers", selectedIds.join(","));
    if (contextWindow !== 200_000) params.set("ctx", String(contextWindow));
    if (deferredSearch) params.set("deferred", "1");
    replaceQuery(params);
  }, [syncUrl, selectedIds, contextWindow, deferredSearch]);

  const selectedSet = useMemo(() => new Set(selectedIds), [selectedIds]);
  const selectedRows = useMemo(
    () => MCP_SERVERS.filter((s) => selectedSet.has(s.id)),
    [selectedSet],
  );

  const stats = useMemo(() => {
    const rawO200k = selectedRows.reduce((sum, s) => sum + s.o200kTokens, 0);
    const rawCl100k = selectedRows.reduce((sum, s) => sum + s.cl100kTokens, 0);
    const totalTools = selectedRows.reduce((sum, s) => sum + s.toolCount, 0);
    // Conservative 85% schema-deferral estimate when compact tool search is enabled.
    const effectiveO200k = deferredSearch ? Math.round(rawO200k * 0.15) : rawO200k;
    const pct = (effectiveO200k / contextWindow) * 100;
    const heaviest = selectedRows.reduce<
      { server: string; tool: string; tokens: number } | null
    >((best, s) => {
      if (!best || s.largestTool.o200kTokens > best.tokens) {
        return {
          server: s.name,
          tool: s.largestTool.name,
          tokens: s.largestTool.o200kTokens,
        };
      }
      return best;
    }, null);

    const swaps: string[] = [];
    if (selectedSet.has("chrome-devtools-mcp") && !selectedSet.has("playwright-mcp")) {
      swaps.push(
        "Swap Chrome DevTools MCP (6,924) for Playwright MCP (3,940) to save 2,984 upfront tokens.",
      );
    }
    if (selectedSet.has("context7") && !selectedSet.has("ref-tools")) {
      swaps.push(
        "Swap Context7 (1,138) for Ref Context MCP (172) to save 966 upfront tokens for docs lookup.",
      );
    }
    if (
      selectedSet.has("filesystem-mcp") ||
      selectedSet.has("git-mcp-reference")
    ) {
      const redundant =
        (selectedSet.has("filesystem-mcp") ? 2926 : 0) +
        (selectedSet.has("git-mcp-reference") ? 1451 : 0);
      swaps.push(
        `Drop reference Filesystem/Git MCP in Claude Code or Codex CLI — native file & bash tools save ${redundant.toLocaleString("en-US")} redundant tokens.`,
      );
    }
    if (selectedSet.has("supabase-mcp")) {
      swaps.push(
        "Scope Supabase MCP with read_only=true or project-level .mcp.json so create_notebook (1,263 tokens alone) does not load in unrelated repos.",
      );
    }

    return { rawO200k, rawCl100k, effectiveO200k, totalTools, pct, heaviest, swaps };
  }, [selectedRows, selectedSet, contextWindow, deferredSearch]);

  function toggleServer(id: string) {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
    track("guide_widget", { widget: "mcp_stack", action: "toggle" });
  }

  function buildShareUrl() {
    const params = new URLSearchParams();
    if (selectedIds.length) params.set("servers", selectedIds.join(","));
    if (contextWindow !== 200_000) params.set("ctx", String(contextWindow));
    if (deferredSearch) params.set("deferred", "1");
    const qs = params.toString();
    return `${site.url}/calculators/mcp-token-overhead${qs ? `?${qs}` : ""}`;
  }

  function buildMarkdownSummary() {
    const lines = [
      "| MCP Server | Tools | o200k Tokens | % of " +
        `${contextWindow / 1000}K` +
        " | Heaviest Tool |",
      "| --- | ---: | ---: | ---: | --- |",
      ...selectedRows.map(
        (s) =>
          `| ${s.name} | ${s.toolCount} | ${s.o200kTokens.toLocaleString("en-US")} | ${((s.o200kTokens / contextWindow) * 100).toFixed(2)}% | \`${s.largestTool.name}\` (${s.largestTool.o200kTokens.toLocaleString("en-US")}) |`,
      ),
      `| **Total (${selectedRows.length} servers)** | **${stats.totalTools}** | **${stats.rawO200k.toLocaleString("en-US")}** | **${((stats.rawO200k / contextWindow) * 100).toFixed(2)}%** | — |`,
      "",
      `Measured with [AgentsCamp MCP Token Overhead Calculator](${buildShareUrl()}) (raw JSON: ${site.url}/data/mcp-token-overhead.json).`,
    ];
    return lines.join("\n");
  }

  const barPct = Math.min(100, Math.max(stats.effectiveO200k > 0 ? 1 : 0, stats.pct));

  return (
    <Panel
      variant="raised"
      className="mb-8"
      aria-label="Interactive MCP server stack token overhead calculator"
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Layers className="size-4 text-primary" aria-hidden />
          <Eyebrow>Interactive MCP stack token calculator</Eyebrow>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <CopyButton
            getText={buildShareUrl}
            label="Copy shareable link"
            copiedLabel="Link copied"
            eventLabel="mcp_stack_share_link"
          />
          <CopyButton
            getText={buildMarkdownSummary}
            label="Copy Markdown table"
            copiedLabel="Table copied"
            eventLabel="mcp_stack_markdown"
          />
        </div>
      </div>

      {/* Presets + context window selector */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {MCP_STACK_PRESETS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => {
                setSelectedIds(p.servers);
                track("guide_widget", { widget: "mcp_stack", action: `preset:${p.id}` });
              }}
              className="rounded-md border border-border bg-secondary px-2.5 py-1 text-xs text-muted-foreground transition-colors hover:border-border-strong hover:text-foreground"
            >
              {p.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => {
              setSelectedIds([]);
              track("guide_widget", { widget: "mcp_stack", action: "clear" });
            }}
            className="rounded-md border border-border bg-card px-2.5 py-1 text-xs text-muted-foreground transition-colors hover:border-border-strong hover:text-foreground"
          >
            Clear
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-xs text-muted-foreground">Context window:</span>
          {CONTEXT_WINDOWS.map((cw) => (
            <button
              key={cw}
              type="button"
              onClick={() => {
                setContextWindow(cw);
                track("guide_widget", { widget: "mcp_stack", action: `ctx:${cw}` });
              }}
              className={pill(contextWindow === cw)}
            >
              {cw === 1_000_000 ? "1M" : `${cw / 1000}K`}
            </button>
          ))}
        </div>
      </div>

      {/* Live stack readout */}
      <div className="mb-4 rounded-md border border-border bg-secondary p-4">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          <div>
            <p className="font-mono text-xs text-muted-foreground">
              {deferredSearch ? "Est. deferred load" : "Upfront o200k tokens"}
            </p>
            <p className="mt-1 font-serif text-2xl font-medium tabular-nums text-foreground">
              {stats.effectiveO200k.toLocaleString("en-US")}
            </p>
            {deferredSearch && (
              <p className="text-xs tabular-nums text-muted-foreground">
                raw {stats.rawO200k.toLocaleString("en-US")}
              </p>
            )}
          </div>
          <div>
            <p className="font-mono text-xs text-muted-foreground">
              Share of {contextWindow === 1_000_000 ? "1M" : `${contextWindow / 1000}K`}
            </p>
            <p className="mt-1 font-serif text-2xl font-medium tabular-nums text-primary">
              {stats.pct.toFixed(2)}%
            </p>
          </div>
          <div>
            <p className="font-mono text-xs text-muted-foreground">Mounted tools</p>
            <p className="mt-1 font-serif text-2xl font-medium tabular-nums text-foreground">
              {stats.totalTools}
            </p>
            <p className="text-xs text-muted-foreground">
              across {selectedRows.length} {selectedRows.length === 1 ? "server" : "servers"}
            </p>
          </div>
          <div>
            <p className="font-mono text-xs text-muted-foreground">Heaviest tool</p>
            <p className="mt-1 truncate font-mono text-xs font-medium text-foreground">
              {stats.heaviest ? stats.heaviest.tool : "—"}
            </p>
            <p className="mt-1 text-xs tabular-nums text-muted-foreground">
              {stats.heaviest
                ? `${stats.heaviest.tokens.toLocaleString("en-US")} tokens`
                : "Select a server below"}
            </p>
          </div>
        </div>

        {/* Visual context budget bar */}
        <div className="mt-4">
          <div className="h-2 w-full overflow-hidden rounded-full bg-card">
            <div
              className="h-full rounded-full bg-primary transition-all"
              style={{ width: `${barPct}%` }}
            />
          </div>
          <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
            <label className="inline-flex cursor-pointer items-center gap-2 font-medium text-foreground">
              <input
                type="checkbox"
                checked={deferredSearch}
                onChange={(e) => {
                  setDeferredSearch(e.target.checked);
                  track("guide_widget", { widget: "mcp_stack", action: "deferred" });
                }}
                className="size-4 rounded border-input accent-[var(--primary)]"
              />
              Simulate deferred tool search (~85% schema reduction upfront, e.g. Claude Code)
            </label>
            <span className="tabular-nums">
              cl100k baseline: {stats.rawCl100k.toLocaleString("en-US")} tokens
            </span>
          </div>
        </div>
      </div>

      {/* Server picker grid */}
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        {MCP_SERVERS.map((s) => {
          const checked = selectedSet.has(s.id);
          return (
            <label
              key={s.id}
              className={cn(
                "flex cursor-pointer items-start justify-between gap-3 rounded-md border p-3 text-xs transition-colors",
                checked
                  ? "border-primary-border bg-primary-soft"
                  : "border-border bg-card hover:border-border-strong",
              )}
            >
              <span className="flex items-start gap-2">
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleServer(s.id)}
                  className="mt-0.5 size-4 shrink-0 rounded border-input accent-[var(--primary)]"
                />
                <span>
                  <span className="block font-semibold text-foreground">{s.name}</span>
                  <span className="mt-0.5 block text-muted-foreground">
                    {s.toolCount} {s.toolCount === 1 ? "tool" : "tools"} · {s.transport} ·{" "}
                    {s.avgO200kPerTool} tok/tool
                  </span>
                </span>
              </span>
              <span className="shrink-0 text-right tabular-nums">
                <span className="block font-semibold text-foreground">
                  {s.o200kTokens.toLocaleString("en-US")}
                </span>
                <span className="block text-muted-foreground">{s.pctOf200k}%</span>
              </span>
            </label>
          );
        })}
      </div>

      {/* Actionable trim tips */}
      {stats.swaps.length > 0 && (
        <div className="mt-4 rounded-md border border-border bg-secondary p-3 text-xs">
          <p className="font-semibold text-foreground">Quick ways to trim this stack:</p>
          <ul className="mt-1.5 list-disc space-y-1 pl-4 text-muted-foreground">
            {stats.swaps.map((tip) => (
              <li key={tip}>{tip}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
        <span>
          Measured {MCP_BENCHMARK_META.measuredDate} over live MCP{" "}
          <code>tools/list</code> ({MCP_BENCHMARK_META.tokenizer}).
        </span>
        <span className="flex flex-wrap items-center gap-3">
          <a
            href="/data/mcp-token-overhead.json"
            className="inline-flex items-center gap-1 font-mono text-primary hover:underline"
          >
            <Database className="size-3" aria-hidden />
            JSON
          </a>
          <a
            href="/data/mcp-token-overhead.csv"
            className="font-mono text-primary hover:underline"
          >
            CSV
          </a>
          {!standalone && (
            <Link
              href="/calculators/mcp-token-overhead"
              className="inline-flex items-center gap-1 font-medium text-primary hover:underline"
            >
              Standalone calculator
              <ArrowRight className="size-3" aria-hidden />
            </Link>
          )}
        </span>
      </div>
    </Panel>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. LLM API Monthly Cost Estimator                                          */
/* -------------------------------------------------------------------------- */

const USD = (n: number) =>
  n < 10 ? `$${n.toFixed(2)}` : `$${Math.round(n).toLocaleString("en-US")}`;

export function LlmCostEstimator({
  syncUrl = false,
  standalone = false,
}: WidgetProps = {}) {
  const [inputM, setInputM] = useState(50);
  const [outputM, setOutputM] = useState(10);
  const [cachePct, setCachePct] = useState(50);
  const [batch, setBatch] = useState(false);

  useEffect(() => {
    if (!syncUrl || typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const i = Number(params.get("in"));
    const o = Number(params.get("out"));
    const c = Number(params.get("cache"));
    if (Number.isFinite(i) && i >= 1 && i <= 500) setInputM(Math.round(i));
    if (Number.isFinite(o) && o >= 1 && o <= 200) setOutputM(Math.round(o));
    if (Number.isFinite(c) && c >= 0 && c <= 90) setCachePct(Math.round(c / 5) * 5);
    if (params.get("batch") === "1") setBatch(true);
  }, [syncUrl]);

  useEffect(() => {
    if (!syncUrl) return;
    const params = new URLSearchParams();
    params.set("in", String(inputM));
    params.set("out", String(outputM));
    params.set("cache", String(cachePct));
    if (batch) params.set("batch", "1");
    replaceQuery(params);
  }, [syncUrl, inputM, outputM, cachePct, batch]);

  const rows = useMemo(() => {
    const hit = cachePct / 100;
    return API_MODELS.map((m) => {
      const effectiveInRate = m.inputPerM * (1 - hit + hit * m.cacheReadFactor);
      const mult = batch ? m.batchFactor : 1;
      const monthly = (inputM * effectiveInRate + outputM * m.outputPerM) * mult;
      const uncached = inputM * m.inputPerM + outputM * m.outputPerM;
      const savingsPct =
        uncached > 0 ? Math.round(((uncached - monthly) / uncached) * 100) : 0;
      return { ...m, monthly, savingsPct };
    }).sort((a, b) => a.monthly - b.monthly);
  }, [inputM, outputM, cachePct, batch]);

  function buildShareUrl() {
    const params = new URLSearchParams({
      in: String(inputM),
      out: String(outputM),
      cache: String(cachePct),
    });
    if (batch) params.set("batch", "1");
    return `${site.url}/calculators/llm-api-cost?${params.toString()}`;
  }

  function buildMarkdownTable() {
    const lines = [
      `Monthly estimate for **${inputM}M input / ${outputM}M output tokens** (${cachePct}% cache hit${batch ? ", Batch API" : ""}):`,
      "",
      "| Model | Provider | Est. / mo | vs list |",
      "| --- | --- | ---: | ---: |",
      ...rows.map(
        (r) =>
          `| ${r.name} | ${r.provider} | ${USD(r.monthly)} | ${r.savingsPct > 0 ? `-${r.savingsPct}%` : "list"} |`,
      ),
      "",
      `Source: [AgentsCamp LLM API Cost Calculator](${buildShareUrl()}) (rates verified ${LLM_API_META.verifiedDate}).`,
    ];
    return lines.join("\n");
  }

  return (
    <Panel variant="raised" className="mb-8" aria-label="Monthly LLM API cost estimator">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Calculator className="size-4 text-primary" aria-hidden />
          <Eyebrow>Interactive monthly API cost estimator</Eyebrow>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <CopyButton
            getText={buildShareUrl}
            label="Copy shareable link"
            copiedLabel="Link copied"
            eventLabel="llm_cost_share_link"
          />
          <CopyButton
            getText={buildMarkdownTable}
            label="Copy Markdown"
            copiedLabel="Copied"
            eventLabel="llm_cost_markdown"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <label className="block text-xs">
          <span className="flex justify-between text-muted-foreground">
            <span>Input tokens / mo</span>
            <strong className="tabular-nums text-foreground">{inputM}M</strong>
          </span>
          <input
            type="range"
            min={1}
            max={500}
            step={1}
            value={inputM}
            onChange={(e) => {
              setInputM(Number(e.target.value));
              track("guide_widget", { widget: "llm_cost", action: "input" });
            }}
            className="mt-2 w-full accent-[var(--primary)]"
          />
        </label>

        <label className="block text-xs">
          <span className="flex justify-between text-muted-foreground">
            <span>Output tokens / mo</span>
            <strong className="tabular-nums text-foreground">{outputM}M</strong>
          </span>
          <input
            type="range"
            min={1}
            max={200}
            step={1}
            value={outputM}
            onChange={(e) => {
              setOutputM(Number(e.target.value));
              track("guide_widget", { widget: "llm_cost", action: "output" });
            }}
            className="mt-2 w-full accent-[var(--primary)]"
          />
        </label>

        <label className="block text-xs">
          <span className="flex justify-between text-muted-foreground">
            <span>Prompt cache hit rate</span>
            <strong className="tabular-nums text-foreground">{cachePct}%</strong>
          </span>
          <input
            type="range"
            min={0}
            max={90}
            step={5}
            value={cachePct}
            onChange={(e) => {
              setCachePct(Number(e.target.value));
              track("guide_widget", { widget: "llm_cost", action: "cache" });
            }}
            className="mt-2 w-full accent-[var(--primary)]"
          />
        </label>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-foreground">
          <input
            type="checkbox"
            checked={batch}
            onChange={(e) => {
              setBatch(e.target.checked);
              track("guide_widget", { widget: "llm_cost", action: "batch" });
            }}
            className="size-4 rounded border-input accent-[var(--primary)]"
          />
          Apply Batch API discount (50% off; 20% off on Grok)
        </label>
        <div className="flex flex-wrap gap-1.5 text-xs">
          {[
            { label: "Small app (10M / 2M)", i: 10, o: 2, c: 30 },
            { label: "Coding agent (100M / 15M, 75% cache)", i: 100, o: 15, c: 75 },
            { label: "High volume (300M / 50M)", i: 300, o: 50, c: 50 },
          ].map((p) => (
            <button
              key={p.label}
              type="button"
              onClick={() => {
                setInputM(p.i);
                setOutputM(p.o);
                setCachePct(p.c);
                track("guide_widget", { widget: "llm_cost", action: "preset" });
              }}
              className="rounded-md border border-border bg-secondary px-2 py-1 text-muted-foreground transition-colors hover:border-border-strong hover:text-foreground"
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 max-h-72 overflow-auto rounded-md border border-border">
        <table className="w-full text-left text-xs">
          <thead className="sticky top-0 bg-secondary text-muted-foreground">
            <tr>
              <th className="px-3 py-2 font-medium">Model</th>
              <th className="px-3 py-2 font-medium">Provider</th>
              <th className="px-3 py-2 text-right font-medium">Est. / mo</th>
              <th className="px-3 py-2 text-right font-medium">vs list</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {rows.map((r) => (
              <tr key={r.name}>
                <td className="px-3 py-2 font-medium text-foreground">
                  {r.name}
                  {r.note && (
                    <span className="ml-1.5 font-normal text-muted-foreground">
                      ({r.note})
                    </span>
                  )}
                </td>
                <td className="px-3 py-2 text-muted-foreground">{r.provider}</td>
                <td className="px-3 py-2 text-right font-semibold tabular-nums text-foreground">
                  {USD(r.monthly)}
                </td>
                <td className="px-3 py-2 text-right tabular-nums text-muted-foreground">
                  {r.savingsPct > 0 ? `-${r.savingsPct}%` : "list"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
        <span>
          Verified standard short-context list rates ({LLM_API_META.verifiedDate}). Cache write
          fees and long-context tiers (&gt;200K/&gt;272K) excluded.
        </span>
        <span className="flex flex-wrap items-center gap-3">
          <a
            href="/data/llm-api-pricing.json"
            className="inline-flex items-center gap-1 font-mono text-primary hover:underline"
          >
            <Database className="size-3" aria-hidden />
            JSON
          </a>
          {!standalone && (
            <Link
              href="/calculators/llm-api-cost"
              className="inline-flex items-center gap-1 font-medium text-primary hover:underline"
            >
              Standalone calculator
              <ArrowRight className="size-3" aria-hidden />
            </Link>
          )}
        </span>
      </div>
    </Panel>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. Claude Plan Picker                                                      */
/* -------------------------------------------------------------------------- */

type Scope = "solo" | "team" | "enterprise";
type Intensity = "light" | "daily" | "heavy" | "allday";

export function ClaudePlanPicker({
  syncUrl = false,
  standalone = false,
}: WidgetProps = {}) {
  const [scope, setScope] = useState<Scope>("solo");
  const [needsCodeOrCowork, setNeedsCodeOrCowork] = useState(true);
  const [intensity, setIntensity] = useState<Intensity>("daily");
  const [annual, setAnnual] = useState(true);

  useEffect(() => {
    if (!syncUrl || typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const s = params.get("scope");
    if (s === "solo" || s === "team" || s === "enterprise") setScope(s);
    const inten = params.get("intensity");
    if (inten === "light" || inten === "daily" || inten === "heavy" || inten === "allday") {
      setIntensity(inten);
    }
    if (params.get("code") === "0") setNeedsCodeOrCowork(false);
    if (params.get("annual") === "0") setAnnual(false);
  }, [syncUrl]);

  useEffect(() => {
    if (!syncUrl) return;
    const params = new URLSearchParams({
      scope,
      intensity,
      code: needsCodeOrCowork ? "1" : "0",
      annual: annual ? "1" : "0",
    });
    replaceQuery(params);
  }, [syncUrl, scope, intensity, needsCodeOrCowork, annual]);

  const rec = useMemo(() => {
    if (scope === "enterprise") {
      return {
        plan: "Enterprise",
        price: "$20/seat/mo (billed annually) + metered API-rate usage",
        savings: "20-seat minimum self-serve; annual billing only",
        why: "Adds SCIM, audit logs, RBAC, HIPAA-ready option, full Fable 5.2 access, and expanded default context.",
      };
    }
    if (scope === "team") {
      if (intensity === "heavy" || intensity === "allday") {
        return {
          plan: "Team — Mix Standard + Premium seats",
          price: annual
            ? "$20/seat/mo Standard · $100/seat/mo Premium (annual)"
            : "$25/seat/mo Standard · $125/seat/mo Premium (monthly)",
          savings: annual
            ? "Annual saves $60/yr per Standard seat and $300/yr per Premium seat"
            : "Switch to annual billing to save 20% per seat",
          why: "Put daily Claude Code / Cowork power users on Premium (~5x Standard usage + Fable 5.2) and everyone else on Standard, with SSO, shared Projects, and pooled API credits.",
        };
      }
      return {
        plan: "Team — Standard seat",
        price: annual ? "$20/seat/mo (billed annually)" : "$25/seat/mo (monthly)",
        savings: annual
          ? "Saves $60/seat/yr vs monthly ($25/seat/mo)"
          : "Annual billing drops seats to $20/seat/mo",
        why: "Covers 2–150 people with SSO, central billing, shared Projects, no training on content by default, and ~1.25x Pro usage per seat.",
      };
    }
    if (!needsCodeOrCowork && intensity === "light") {
      return {
        plan: "Free",
        price: "$0",
        savings:
          "Includes Skills (custom ZIP), Connectors, Memory, up to 5 Projects, and Claude Design/Docs/Slides",
        why: "Start on Free if you only need occasional chat, Skills, or Claude Design — upgrade to Pro when you hit session caps or need Opus 5.5 and Claude Code.",
      };
    }
    if (intensity === "allday") {
      return {
        plan: "Ultra (formerly Max 20x)",
        price: "$200/mo (monthly only)",
        savings: "Includes $200/mo in API credits — no annual discount available",
        why: "Built for all-day parallel Claude Code sessions: ~10x Pro weekly usage with relaxed/removed standard 5-hour throttling for verified accounts.",
      };
    }
    if (intensity === "heavy") {
      return {
        plan: "Max",
        price: "$100/mo (monthly only)",
        savings: "Includes $100/mo in API credits — no annual discount available",
        why: "The realistic floor for daily agentic coding in Claude Code or long Cowork runs: ~5x Pro across 5-hour and weekly windows plus Fable 5.2 access.",
      };
    }
    return {
      plan: "Pro",
      price: annual ? "$17/mo ($200 billed annually)" : "$20/mo (monthly)",
      savings: annual
        ? "Saves $40/yr compared to $20/mo monthly"
        : "Annual billing ($200/yr) saves $40/yr",
      why: "Unlocks Claude Code, Cowork, Opus 5.5, Excel/M365 add-ins, Chrome, Research, and ~5x Free per 5-hour window. Upgrade to Max if you hit rate limits twice a week.",
    };
  }, [scope, needsCodeOrCowork, intensity, annual]);

  function buildShareUrl() {
    const params = new URLSearchParams({
      scope,
      intensity,
      code: needsCodeOrCowork ? "1" : "0",
      annual: annual ? "1" : "0",
    });
    return `${site.url}/calculators/claude-plan-picker?${params.toString()}`;
  }

  return (
    <Panel variant="raised" className="mb-8" aria-label="Interactive Claude plan picker">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="size-4 text-primary" aria-hidden />
          <Eyebrow>Interactive Claude plan picker</Eyebrow>
        </div>
        <CopyButton
          getText={buildShareUrl}
          label="Copy shareable link"
          copiedLabel="Link copied"
          eventLabel="claude_plan_share_link"
        />
      </div>

      <div className="space-y-3 text-xs">
        <div>
          <p className="mb-1.5 font-medium text-muted-foreground">1. Who is this for?</p>
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                ["solo", "Just me"],
                ["team", "Team (2–150)"],
                ["enterprise", "Enterprise (20+, SCIM/HIPAA)"],
              ] as const
            ).map(([k, label]) => (
              <button
                key={k}
                type="button"
                onClick={() => {
                  setScope(k);
                  track("guide_widget", { widget: "claude_plan", action: k });
                }}
                className={pill(scope === k)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {scope === "solo" && (
          <div>
            <p className="mb-1.5 font-medium text-muted-foreground">
              2. Need Claude Code, Cowork, Excel/M365, or Opus 5.5?
            </p>
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => setNeedsCodeOrCowork(true)}
                className={pill(needsCodeOrCowork)}
              >
                Yes
              </button>
              <button
                type="button"
                onClick={() => setNeedsCodeOrCowork(false)}
                className={pill(!needsCodeOrCowork)}
              >
                No — chat, Skills &amp; Design only
              </button>
            </div>
          </div>
        )}

        {scope !== "enterprise" && (
          <div>
            <p className="mb-1.5 font-medium text-muted-foreground">
              {scope === "solo" ? "3." : "2."} Usage intensity
            </p>
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  ["light", "Occasional"],
                  ["daily", "Everyday work"],
                  ["heavy", "Daily Claude Code / Cowork"],
                  ["allday", "All-day parallel sessions"],
                ] as const
              ).map(([k, label]) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => {
                    setIntensity(k);
                    track("guide_widget", { widget: "claude_plan", action: k });
                  }}
                  className={pill(intensity === k)}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        )}

        {scope !== "enterprise" && (
          <label className="inline-flex cursor-pointer items-center gap-2 pt-1 font-medium text-foreground">
            <input
              type="checkbox"
              checked={annual}
              onChange={(e) => setAnnual(e.target.checked)}
              className="size-4 rounded border-input accent-[var(--primary)]"
            />
            Show annual billing where available
          </label>
        )}
      </div>

      <div className="mt-4 rounded-md bg-secondary p-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <p className="text-base font-semibold text-foreground">{rec.plan}</p>
          <p className="text-sm font-medium text-primary">{rec.price}</p>
        </div>
        <p className="mt-1.5 text-sm text-foreground">{rec.why}</p>
        <p className="mt-2 text-xs text-muted-foreground">{rec.savings}</p>
      </div>

      {!standalone && (
        <div className="mt-3 flex justify-end text-xs">
          <Link
            href="/calculators/claude-plan-picker"
            className="inline-flex items-center gap-1 font-medium text-primary hover:underline"
          >
            Standalone picker
            <ArrowRight className="size-3" aria-hidden />
          </Link>
        </div>
      )}
    </Panel>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. Open-Weight Model Filter                                                */
/* -------------------------------------------------------------------------- */

export function OpenSourceLlmFinder({
  syncUrl = false,
  standalone = false,
}: WidgetProps = {}) {
  const [license, setLicense] = useState<"all" | "permissive" | "custom">("all");
  const [tier, setTier] = useState<"all" | "laptop" | "mid" | "frontier">("all");
  const [multimodalOnly, setMultimodalOnly] = useState(false);

  useEffect(() => {
    if (!syncUrl || typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const l = params.get("license");
    if (l === "all" || l === "permissive" || l === "custom") setLicense(l);
    const t = params.get("tier");
    if (t === "all" || t === "laptop" || t === "mid" || t === "frontier") setTier(t);
    if (params.get("mm") === "1") setMultimodalOnly(true);
  }, [syncUrl]);

  useEffect(() => {
    if (!syncUrl) return;
    const params = new URLSearchParams();
    if (license !== "all") params.set("license", license);
    if (tier !== "all") params.set("tier", tier);
    if (multimodalOnly) params.set("mm", "1");
    replaceQuery(params);
  }, [syncUrl, license, tier, multimodalOnly]);

  const filtered = useMemo(
    () =>
      OPEN_MODELS.filter((m) => {
        if (license === "permissive" && !m.permissive) return false;
        if (license === "custom" && m.permissive) return false;
        if (tier !== "all" && m.tier !== tier) return false;
        if (multimodalOnly && !m.multimodal) return false;
        return true;
      }),
    [license, tier, multimodalOnly],
  );

  function buildShareUrl() {
    const params = new URLSearchParams();
    if (license !== "all") params.set("license", license);
    if (tier !== "all") params.set("tier", tier);
    if (multimodalOnly) params.set("mm", "1");
    const qs = params.toString();
    return `${site.url}/calculators/open-source-llms${qs ? `?${qs}` : ""}`;
  }

  return (
    <Panel variant="raised" className="mb-8" aria-label="Interactive open-weight LLM filter">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Filter className="size-4 text-primary" aria-hidden />
          <Eyebrow>Filter open-weight models by licence &amp; hardware</Eyebrow>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs tabular-nums text-muted-foreground">
            {filtered.length} of {OPEN_MODELS.length} checkpoints
          </span>
          <CopyButton
            getText={buildShareUrl}
            label="Copy shareable link"
            copiedLabel="Link copied"
            eventLabel="oss_llm_share_link"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {(
          [
            ["all", "All licences"],
            ["permissive", "MIT / Apache-2.0 only"],
            ["custom", "Custom / gated"],
          ] as const
        ).map(([k, label]) => (
          <button
            key={k}
            type="button"
            onClick={() => {
              setLicense(k);
              track("guide_widget", { widget: "oss_llm_filter", action: k });
            }}
            className={pill(license === k)}
          >
            {label}
          </button>
        ))}

        <span className="mx-1 hidden h-4 w-px bg-border sm:inline-block" aria-hidden />

        {(
          [
            ["all", "Any size"],
            ["laptop", "≤35B / single GPU"],
            ["mid", "70B–450B"],
            ["frontier", "500B+ cluster"],
          ] as const
        ).map(([k, label]) => (
          <button
            key={k}
            type="button"
            onClick={() => {
              setTier(k);
              track("guide_widget", { widget: "oss_llm_filter", action: k });
            }}
            className={pill(tier === k)}
          >
            {label}
          </button>
        ))}

        <label className="ml-auto inline-flex cursor-pointer items-center gap-1.5 text-xs text-muted-foreground">
          <input
            type="checkbox"
            checked={multimodalOnly}
            onChange={(e) => setMultimodalOnly(e.target.checked)}
            className="size-3.5 rounded border-input accent-[var(--primary)]"
          />
          Multimodal only
        </label>
      </div>

      {filtered.length === 0 ? (
        <p className="mt-4 text-sm text-muted-foreground">
          No checkpoints match all active filters. Try clearing size or multimodal.
        </p>
      ) : (
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {filtered.map((m) => (
            <li
              key={`${m.family}-${m.release}`}
              className="flex flex-col justify-between rounded-md border border-border bg-secondary p-3 text-xs"
            >
              <div className="flex items-baseline justify-between gap-2">
                <a
                  href={m.hfUrl}
                  {...externalLinkProps(m.hfUrl, { vouch: true })}
                  className="font-semibold text-foreground hover:text-primary hover:underline"
                >
                  {m.family}
                </a>
                <span
                  className={cn(
                    "shrink-0 rounded-md px-1.5 py-0.5 text-xs font-medium",
                    m.permissive
                      ? "bg-primary-soft text-primary"
                      : "bg-card text-muted-foreground",
                  )}
                >
                  {m.licenseLabel}
                </span>
              </div>
              <p className="mt-1 text-muted-foreground">
                {m.release} · {m.size} · {m.context}
              </p>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
        <span>Verified against model cards ({OPEN_SOURCE_META.verifiedDate}).</span>
        <span className="flex flex-wrap items-center gap-3">
          <a
            href="/data/open-source-llms.json"
            className="inline-flex items-center gap-1 font-mono text-primary hover:underline"
          >
            <Database className="size-3" aria-hidden />
            JSON
          </a>
          {!standalone && (
            <Link
              href="/calculators/open-source-llms"
              className="inline-flex items-center gap-1 font-medium text-primary hover:underline"
            >
              Standalone finder
              <ArrowRight className="size-3" aria-hidden />
            </Link>
          )}
        </span>
      </div>
    </Panel>
  );
}

/** Slug-scoped interactive widgets for high-crawl reference guides. */
export function GuideWidget({ slug }: { slug: string }) {
  if (slug === "mcp-server-token-overhead-benchmark") return <McpStackCalculator />;
  if (slug === "llm-api-pricing-2026") return <LlmCostEstimator />;
  if (slug === "claude-plans-compared-2026") return <ClaudePlanPicker />;
  if (slug === "best-open-source-llms-2026") return <OpenSourceLlmFinder />;
  return null;
}
