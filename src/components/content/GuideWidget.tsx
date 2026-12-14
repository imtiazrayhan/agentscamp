"use client";

import { useMemo, useState } from "react";
import { Calculator, Filter, SlidersHorizontal } from "lucide-react";
import { Panel } from "@/components/ui/panel";
import { Eyebrow } from "@/components/ui/eyebrow";
import { track } from "@/lib/analytics";
import { cn, externalLinkProps } from "@/lib/utils";

/* -------------------------------------------------------------------------- */
/* 1. LLM API Monthly Cost Estimator — mounted on `llm-api-pricing-2026`      */
/* -------------------------------------------------------------------------- */

interface ApiModel {
  name: string;
  provider: string;
  inputPerM: number;
  outputPerM: number;
  /** Fraction of standard input price paid on prompt-cache read hits. */
  cacheReadFactor: number;
  /** Multiplier applied when Batch API is enabled (0.5 = 50% off; 0.8 = 20% off). */
  batchFactor: number;
  note?: string;
}

// 1:1 from llm-api-pricing-2026.md (verified Dec 14, 2026).
const API_MODELS: ApiModel[] = [
  { name: "Claude Fable 5.2", provider: "Anthropic", inputPerM: 8.0, outputPerM: 40.0, cacheReadFactor: 0.1, batchFactor: 0.5 },
  { name: "Claude Opus 5.5", provider: "Anthropic", inputPerM: 4.0, outputPerM: 20.0, cacheReadFactor: 0.1, batchFactor: 0.5 },
  { name: "Claude Sonnet 5.5", provider: "Anthropic", inputPerM: 2.0, outputPerM: 10.0, cacheReadFactor: 0.1, batchFactor: 0.5 },
  { name: "Claude Haiku 5.5", provider: "Anthropic", inputPerM: 0.1, outputPerM: 0.5, cacheReadFactor: 0.1, batchFactor: 0.5, note: "≤100K ctx" },
  { name: "GPT-6.3 Astra", provider: "OpenAI", inputPerM: 8.0, outputPerM: 40.0, cacheReadFactor: 0.05, batchFactor: 0.5, note: "≤272K ctx" },
  { name: "GPT-6.2 Sol", provider: "OpenAI", inputPerM: 2.0, outputPerM: 10.0, cacheReadFactor: 0.05, batchFactor: 0.5, note: "≤272K ctx" },
  { name: "GPT-6.1 Terra", provider: "OpenAI", inputPerM: 1.0, outputPerM: 5.0, cacheReadFactor: 0.05, batchFactor: 0.5, note: "≤272K ctx" },
  { name: "GPT-6 Luna", provider: "OpenAI", inputPerM: 0.1, outputPerM: 0.5, cacheReadFactor: 0.1, batchFactor: 0.5, note: "≤272K ctx" },
  { name: "Gemini 4 Argon / Carbon", provider: "Google", inputPerM: 4.0, outputPerM: 20.0, cacheReadFactor: 0.1, batchFactor: 0.5 },
  { name: "Gemini 4 Neon", provider: "Google", inputPerM: 3.0, outputPerM: 15.0, cacheReadFactor: 0.1, batchFactor: 0.5 },
  { name: "Gemini 4 Hydrogen", provider: "Google", inputPerM: 1.5, outputPerM: 7.5, cacheReadFactor: 0.1, batchFactor: 0.5 },
  { name: "Gemini 3.8 Flash", provider: "Google", inputPerM: 0.75, outputPerM: 3.75, cacheReadFactor: 0.1, batchFactor: 0.5, note: "Thru Dec 31" },
  { name: "Gemini 3.5 Flash-Lite", provider: "Google", inputPerM: 0.3, outputPerM: 2.5, cacheReadFactor: 0.1, batchFactor: 0.5 },
  { name: "Meta Muse Ember 1.1", provider: "Meta", inputPerM: 0.07, outputPerM: 0.35, cacheReadFactor: 0.002 / 0.07, batchFactor: 1.0, note: "Flat ctx" },
  { name: "DeepSeek V4.1 Flash", provider: "DeepSeek", inputPerM: 0.3, outputPerM: 1.2, cacheReadFactor: 0.02, batchFactor: 1.0, note: "Peak (50% off-peak)" },
  { name: "DeepSeek V4 Pro", provider: "DeepSeek", inputPerM: 1.32, outputPerM: 3.96, cacheReadFactor: 0.0333, batchFactor: 1.0, note: "Peak (50% off-peak)" },
  { name: "Mistral Large 4", provider: "Mistral", inputPerM: 0.7, outputPerM: 2.1, cacheReadFactor: 1.0, batchFactor: 0.5 },
  { name: "Mistral Small 4", provider: "Mistral", inputPerM: 0.15, outputPerM: 0.6, cacheReadFactor: 1.0, batchFactor: 1.0 },
  { name: "Grok 4.7 / 4.6", provider: "xAI", inputPerM: 2.0, outputPerM: 6.0, cacheReadFactor: 0.25, batchFactor: 0.8, note: "<200K; 20% batch" },
];

const USD = (n: number) =>
  n < 10
    ? `$${n.toFixed(2)}`
    : `$${Math.round(n).toLocaleString("en-US")}`;

function LlmCostEstimator() {
  const [inputM, setInputM] = useState(50);
  const [outputM, setOutputM] = useState(10);
  const [cachePct, setCachePct] = useState(50);
  const [batch, setBatch] = useState(false);

  const rows = useMemo(() => {
    const hit = cachePct / 100;
    return API_MODELS.map((m) => {
      const effectiveInRate =
        m.inputPerM * (1 - hit + hit * m.cacheReadFactor);
      const mult = batch ? m.batchFactor : 1;
      const monthly = (inputM * effectiveInRate + outputM * m.outputPerM) * mult;
      const uncached = inputM * m.inputPerM + outputM * m.outputPerM;
      const savingsPct =
        uncached > 0 ? Math.round(((uncached - monthly) / uncached) * 100) : 0;
      return { ...m, monthly, savingsPct };
    }).sort((a, b) => a.monthly - b.monthly);
  }, [inputM, outputM, cachePct, batch]);

  return (
    <Panel variant="raised" className="mb-8" aria-label="Monthly LLM API cost estimator">
      <div className="mb-4 flex items-center gap-2">
        <Calculator className="size-4 text-primary" aria-hidden />
        <Eyebrow>Interactive monthly API cost estimator</Eyebrow>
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
          <tbody className="divide-y divide-border/70">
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

      <p className="mt-3 text-xs text-muted-foreground">
        Uses verified standard short-context list rates from this guide (Dec 14,
        2026). Cache write fees, Gemini cache storage, and long-context tiers
        (&gt;200K/&gt;272K) are excluded.
      </p>
    </Panel>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. Claude Plan Picker — mounted on `claude-plans-compared-2026`            */
/* -------------------------------------------------------------------------- */

type Scope = "solo" | "team" | "enterprise";
type Intensity = "light" | "daily" | "heavy" | "allday";

function ClaudePlanPicker() {
  const [scope, setScope] = useState<Scope>("solo");
  const [needsCodeOrCowork, setNeedsCodeOrCowork] = useState(true);
  const [intensity, setIntensity] = useState<Intensity>("daily");
  const [annual, setAnnual] = useState(true);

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
    // Solo
    if (!needsCodeOrCowork && intensity === "light") {
      return {
        plan: "Free",
        price: "$0",
        savings: "Includes Skills (custom ZIP), Connectors, Memory, up to 5 Projects, and Claude Design/Docs/Slides",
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

  const pill = (active: boolean) =>
    cn(
      "rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors",
      active
        ? "border-primary bg-primary text-primary-foreground"
        : "border-border bg-secondary text-muted-foreground hover:border-border-strong hover:text-foreground",
    );

  return (
    <Panel variant="raised" className="mb-8" aria-label="Interactive Claude plan picker">
      <div className="mb-4 flex items-center gap-2">
        <SlidersHorizontal className="size-4 text-primary" aria-hidden />
        <Eyebrow>Interactive Claude plan picker</Eyebrow>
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
    </Panel>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. Open-Weight Model Filter — mounted on `best-open-source-llms-2026`      */
/* -------------------------------------------------------------------------- */

interface OpenModelEntry {
  family: string;
  release: string;
  size: string;
  context: string;
  licenseLabel: string;
  permissive: boolean;
  tier: "laptop" | "mid" | "frontier";
  multimodal: boolean;
  hfUrl: string;
}

const OPEN_MODELS: OpenModelEntry[] = [
  { family: "DeepSeek V4.1", release: "V4.1-Flash-1017", size: "552B / 8–16B active", context: "1M", licenseLabel: "MIT", permissive: true, tier: "frontier", multimodal: true, hfUrl: "https://huggingface.co/deepseek-ai" },
  { family: "Qwen4 (Alibaba)", release: "Qwen4-35B-A3B", size: "35B / 3B active", context: "1M native", licenseLabel: "Apache-2.0", permissive: true, tier: "laptop", multimodal: true, hfUrl: "https://huggingface.co/Qwen/Qwen4-35B-A3B" },
  { family: "Qwen3.8 (Alibaba)", release: "Qwen3.8-2.4T-A95B", size: "2.4T / 95B active", context: "262K–1M", licenseLabel: "Custom (Max License)", permissive: false, tier: "frontier", multimodal: false, hfUrl: "https://huggingface.co/Qwen" },
  { family: "Qwen3.8 27B", release: "Qwen3.8-27B", size: "27B dense", context: "262K–1M", licenseLabel: "Apache-2.0", permissive: true, tier: "laptop", multimodal: true, hfUrl: "https://huggingface.co/Qwen/Qwen3.8-27B" },
  { family: "GLM-5.3-Flash", release: "GLM-5.3-Flash", size: "320B / 18B active", context: "1M", licenseLabel: "MIT", permissive: true, tier: "mid", multimodal: true, hfUrl: "https://huggingface.co/zai-org" },
  { family: "GLM-5.3", release: "GLM-5.3", size: "744B / 40B active", context: "1M", licenseLabel: "Custom (GLM-5.3)", permissive: false, tier: "frontier", multimodal: false, hfUrl: "https://huggingface.co/zai-org/GLM-5.3" },
  { family: "Kimi K3.1 Pro", release: "Kimi-K3.1-Pro", size: "2.8T / ~104B active", context: "1M", licenseLabel: "Custom (Kimi K3.1)", permissive: false, tier: "frontier", multimodal: true, hfUrl: "https://huggingface.co/moonshotai/Kimi-K3.1-Pro" },
  { family: "Mistral Large 4", release: "Large 4", size: "1.05T / 52B active", context: "256K+", licenseLabel: "Modified MIT (no MaaS)", permissive: false, tier: "frontier", multimodal: true, hfUrl: "https://huggingface.co/mistralai" },
  { family: "Mistral Small 4", release: "Small 4", size: "119B / 6.5B active", context: "256K+", licenseLabel: "Apache-2.0", permissive: true, tier: "mid", multimodal: true, hfUrl: "https://huggingface.co/mistralai" },
  { family: "Meta Muse Glimmer", release: "Muse Glimmer 30B", size: "29.6B dense", context: "131K+", licenseLabel: "Apache-2.0", permissive: true, tier: "laptop", multimodal: true, hfUrl: "https://huggingface.co/meta-models/Muse-Glimmer-30B" },
  { family: "Meta Muse Spark Open", release: "816B-A42B", size: "816B / 42B active", context: "1M", licenseLabel: "Custom (Gated)", permissive: false, tier: "frontier", multimodal: true, hfUrl: "https://huggingface.co/meta-models/Muse-Spark-Open-816B-A42B" },
  { family: "OpenAI gpt-oss", release: "120b / 20b", size: "117B/5.1B · 21B/3.6B", context: "131K", licenseLabel: "Apache-2.0", permissive: true, tier: "laptop", multimodal: false, hfUrl: "https://huggingface.co/openai" },
  { family: "Google Gemma 4", release: "E2B–31B", size: "2B–31B", context: "128K–256K", licenseLabel: "Apache-2.0", permissive: true, tier: "laptop", multimodal: true, hfUrl: "https://huggingface.co/google" },
  { family: "NVIDIA Nemotron 3.5", release: "Super VL / Bolt", size: "120B/12B · 74B/9B", context: "256K–1M", licenseLabel: "OpenMDW-1.1", permissive: false, tier: "mid", multimodal: true, hfUrl: "https://huggingface.co/nvidia" },
  { family: "IBM Granite 4.2", release: "3B / 8B / 30B", size: "3B–30B dense", context: "128K–512K", licenseLabel: "Apache-2.0", permissive: true, tier: "laptop", multimodal: false, hfUrl: "https://huggingface.co/ibm-granite" },
  { family: "Ai2 OLMo 3.1", release: "Olmo 3.1 32B", size: "32B dense", context: "65K", licenseLabel: "Apache-2.0 (+ data)", permissive: true, tier: "laptop", multimodal: false, hfUrl: "https://huggingface.co/allenai" },
  { family: "MiniMax M3", release: "MiniMax-M3", size: "428B / 23B active", context: "1M", licenseLabel: "Non-commercial default", permissive: false, tier: "mid", multimodal: true, hfUrl: "https://huggingface.co/MiniMaxAI/MiniMax-M3" },
];

function OpenSourceLlmFinder() {
  const [license, setLicense] = useState<"all" | "permissive" | "custom">("all");
  const [tier, setTier] = useState<"all" | "laptop" | "mid" | "frontier">("all");
  const [multimodalOnly, setMultimodalOnly] = useState(false);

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

  const pill = (active: boolean) =>
    cn(
      "rounded-md border px-2.5 py-1 text-xs font-medium transition-colors",
      active
        ? "border-primary bg-primary text-primary-foreground"
        : "border-border bg-secondary text-muted-foreground hover:border-border-strong hover:text-foreground",
    );

  return (
    <Panel variant="raised" className="mb-8" aria-label="Interactive open-weight LLM filter">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Filter className="size-4 text-primary" aria-hidden />
          <Eyebrow>Filter open-weight models by licence &amp; hardware</Eyebrow>
        </div>
        <span className="text-xs tabular-nums text-muted-foreground">
          {filtered.length} of {OPEN_MODELS.length} checkpoints
        </span>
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
              className="flex flex-col justify-between rounded-md border border-border bg-secondary/50 p-3 text-xs"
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
                    "shrink-0 rounded px-1.5 py-0.5 text-[11px] font-medium",
                    m.permissive
                      ? "bg-primary/10 text-primary"
                      : "bg-secondary text-muted-foreground",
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
    </Panel>
  );
}

/** Slug-scoped interactive widgets for high-crawl reference guides. */
export function GuideWidget({ slug }: { slug: string }) {
  if (slug === "llm-api-pricing-2026") return <LlmCostEstimator />;
  if (slug === "claude-plans-compared-2026") return <ClaudePlanPicker />;
  if (slug === "best-open-source-llms-2026") return <OpenSourceLlmFinder />;
  return null;
}
