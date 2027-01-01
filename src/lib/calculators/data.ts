/**
 * Single source of truth for AgentsCamp's interactive calculators and public
 * JSON/CSV datasets (`public/data/*.json`). Client-safe (no `fs` imports) so
 * React widgets, standalone `/calculators/*` pages, sitemap/llms.txt, and
 * `scripts/build-public-data.ts` can never drift.
 */

export interface CalculatorMeta {
  slug: string;
  href: string;
  title: string;
  shortTitle: string;
  description: string;
  guideHref: string;
  guideTitle: string;
  dataJsonHref?: string;
  dataCsvHref?: string;
  updated: string;
  badge: string;
}

export const CALCULATORS: CalculatorMeta[] = [
  {
    slug: "mcp-token-overhead",
    href: "/calculators/mcp-token-overhead",
    title: "MCP Server Token Overhead Calculator",
    shortTitle: "MCP Token Calculator",
    description:
      "Select the MCP servers in your stack to calculate exact upfront tools/list token overhead across 16 live-probed servers, compare context-window share, and spot lower-token swaps.",
    guideHref: "/guides/mcp/mcp-server-token-overhead-benchmark",
    guideTitle: "MCP Server Context-Token Overhead Benchmark (16 Servers Measured)",
    dataJsonHref: "/data/mcp-token-overhead.json",
    dataCsvHref: "/data/mcp-token-overhead.csv",
    updated: "2026-12-15",
    badge: "16 live-probed servers",
  },
  {
    slug: "llm-api-cost",
    href: "/calculators/llm-api-cost",
    title: "LLM API Monthly Cost Calculator",
    shortTitle: "LLM API Cost",
    description:
      "Estimate monthly API spend across 19 frontier and open-weight models from Anthropic, OpenAI, Google, Meta, DeepSeek, Mistral, and xAI — including prompt caching and Batch API discounts.",
    guideHref: "/guides/advanced/llm-api-pricing-2026",
    guideTitle: "LLM API Pricing Compared",
    dataJsonHref: "/data/llm-api-pricing.json",
    updated: "2027-01-01",
    badge: "19 models · Jan 2027 rates",
  },
  {
    slug: "claude-plan-picker",
    href: "/calculators/claude-plan-picker",
    title: "Claude Plan & Cost Calculator",
    shortTitle: "Claude Plan Picker",
    description:
      "Compare monthly Claude costs for Free, Pro, Max, Ultra, Team and Enterprise. Enter API spend and seat counts to see usable credits and savings.",
    guideHref: "/guides/getting-started/claude-plans-compared-2026",
    guideTitle: "Claude Plans Compared",
    updated: "2027-01-01",
    badge: "Solo, Team & Enterprise",
  },
  {
    slug: "open-source-llms",
    href: "/calculators/open-source-llms",
    title: "Open-Weight LLM Finder",
    shortTitle: "Open-Weight LLM Finder",
    description:
      "Filter 17 current open-weight language models by licence (MIT/Apache-2.0 vs custom), hardware footprint (single GPU to cluster), and multimodal support.",
    guideHref: "/guides/comparisons/best-open-source-llms-2026",
    guideTitle: "Best Open-Source LLMs",
    dataJsonHref: "/data/open-source-llms.json",
    updated: "2026-12-14",
    badge: "17 open checkpoints",
  },
];

export const PUBLIC_DATA_ROUTES = [
  "/data/mcp-token-overhead.json",
  "/data/mcp-token-overhead.csv",
  "/data/llm-api-pricing.json",
  "/data/open-source-llms.json",
] as const;

/* -------------------------------------------------------------------------- */
/* 1. MCP Token Overhead Benchmark (1:1 from docs/benchmarks/mcp-token-...)   */
/* -------------------------------------------------------------------------- */

export interface McpServerRow {
  id: string;
  name: string;
  toolSlug?: string;
  category: string;
  transport: "stdio" | "http";
  serverName: string;
  serverVersion: string;
  toolCount: number;
  jsonBytes: number;
  o200kTokens: number;
  cl100kTokens: number;
  avgO200kPerTool: number;
  pctOf200k: number;
  largestTool: { name: string; o200kTokens: number };
  notes?: string;
}

export const MCP_BENCHMARK_META = {
  measuredAt: "2026-11-25T05:35:24.156Z",
  measuredDate: "2026-11-25",
  tokenizer: "tiktoken (o200k_base & cl100k_base)",
  contextWindowBaseline: 200_000,
  protocolVersion: "2024-11-05",
  sourceUrl:
    "https://agentscamp.com/guides/mcp/mcp-server-token-overhead-benchmark",
  calculatorUrl: "https://agentscamp.com/calculators/mcp-token-overhead",
} as const;

export const MCP_SERVERS: McpServerRow[] = [
  {
    id: "supabase-mcp",
    name: "Supabase MCP",
    toolSlug: "supabase-mcp",
    category: "Databases & Backend",
    transport: "stdio",
    serverName: "supabase",
    serverVersion: "0.19.0",
    toolCount: 36,
    jsonBytes: 29601,
    o200kTokens: 7143,
    cl100kTokens: 7042,
    avgO200kPerTool: 198,
    pctOf200k: 3.57,
    largestTool: { name: "create_notebook", o200kTokens: 1263 },
  },
  {
    id: "chrome-devtools-mcp",
    name: "Chrome DevTools MCP",
    toolSlug: "chrome-devtools-mcp",
    category: "Browser Automation",
    transport: "stdio",
    serverName: "chrome_devtools",
    serverVersion: "1.14.0",
    toolCount: 33,
    jsonBytes: 31193,
    o200kTokens: 6924,
    cl100kTokens: 6819,
    avgO200kPerTool: 210,
    pctOf200k: 3.46,
    largestTool: { name: "emulate", o200kTokens: 577 },
  },
  {
    id: "playwright-mcp",
    name: "Playwright MCP",
    toolSlug: "playwright-mcp",
    category: "Browser Automation",
    transport: "stdio",
    serverName: "Playwright",
    serverVersion: "1.66.0-alpha-2026-11-18",
    toolCount: 25,
    jsonBytes: 18504,
    o200kTokens: 3940,
    cl100kTokens: 3862,
    avgO200kPerTool: 158,
    pctOf200k: 1.97,
    largestTool: { name: "browser_take_screenshot", o200kTokens: 327 },
  },
  {
    id: "github-mcp-reference",
    name: "GitHub MCP (npm reference)",
    toolSlug: "github-mcp-server",
    category: "Git & Code Hosting",
    transport: "stdio",
    serverName: "github-mcp-server",
    serverVersion: "0.6.2",
    toolCount: 26,
    jsonBytes: 15854,
    o200kTokens: 3548,
    cl100kTokens: 3395,
    avgO200kPerTool: 136,
    pctOf200k: 1.77,
    largestTool: { name: "create_pull_request_review", o200kTokens: 360 },
    notes:
      "Legacy @modelcontextprotocol/server-github npm package (26 tools); Go server exposes more depending on enabled toolsets.",
  },
  {
    id: "filesystem-mcp",
    name: "Filesystem MCP (Reference)",
    category: "Local System & Files",
    transport: "stdio",
    serverName: "secure-filesystem-server",
    serverVersion: "2.4.0",
    toolCount: 16,
    jsonBytes: 13790,
    o200kTokens: 2926,
    cl100kTokens: 2906,
    avgO200kPerTool: 183,
    pctOf200k: 1.46,
    largestTool: { name: "edit_file", o200kTokens: 338 },
  },
  {
    id: "repomix",
    name: "Repomix MCP",
    toolSlug: "repomix",
    category: "Docs & Code Context",
    transport: "stdio",
    serverName: "repomix-mcp-server",
    serverVersion: "1.19.0",
    toolCount: 6,
    jsonBytes: 11890,
    o200kTokens: 2519,
    cl100kTokens: 2478,
    avgO200kPerTool: 420,
    pctOf200k: 1.26,
    largestTool: { name: "pack_remote_repository", o200kTokens: 715 },
  },
  {
    id: "memory-mcp",
    name: "Memory MCP (Reference)",
    category: "Reasoning & Memory",
    transport: "stdio",
    serverName: "memory-server",
    serverVersion: "2.2.1",
    toolCount: 9,
    jsonBytes: 8048,
    o200kTokens: 1738,
    cl100kTokens: 1697,
    avgO200kPerTool: 193,
    pctOf200k: 0.87,
    largestTool: { name: "search_nodes", o200kTokens: 290 },
  },
  {
    id: "git-mcp-reference",
    name: "Git MCP (Reference)",
    category: "Git & Code Hosting",
    transport: "stdio",
    serverName: "mcp-git",
    serverVersion: "2026.11.18",
    toolCount: 14,
    jsonBytes: 6251,
    o200kTokens: 1451,
    cl100kTokens: 1412,
    avgO200kPerTool: 104,
    pctOf200k: 0.73,
    largestTool: { name: "git_log", o200kTokens: 281 },
  },
  {
    id: "context7",
    name: "Context7",
    toolSlug: "context7",
    category: "Docs & Code Context",
    transport: "stdio",
    serverName: "Context7",
    serverVersion: "4.8.0",
    toolCount: 2,
    jsonBytes: 5249,
    o200kTokens: 1138,
    cl100kTokens: 1143,
    avgO200kPerTool: 569,
    pctOf200k: 0.57,
    largestTool: { name: "resolve-library-id", o200kTokens: 572 },
  },
  {
    id: "gitmcp",
    name: "GitMCP (generic /docs)",
    toolSlug: "gitmcp",
    category: "Docs & Code Context",
    transport: "http",
    serverName: "GitMCP",
    serverVersion: "1.1.0",
    toolCount: 5,
    jsonBytes: 2880,
    o200kTokens: 612,
    cl100kTokens: 593,
    avgO200kPerTool: 122,
    pctOf200k: 0.31,
    largestTool: { name: "search_generic_code", o200kTokens: 159 },
  },
  {
    id: "sequential-thinking-mcp",
    name: "Sequential Thinking MCP",
    toolSlug: "sequential-thinking-mcp",
    category: "Reasoning & Memory",
    transport: "stdio",
    serverName: "sequential-thinking-server",
    serverVersion: "2.2.0",
    toolCount: 1,
    jsonBytes: 2230,
    o200kTokens: 491,
    cl100kTokens: 486,
    avgO200kPerTool: 491,
    pctOf200k: 0.25,
    largestTool: { name: "sequentialthinking", o200kTokens: 489 },
  },
  {
    id: "exa-mcp",
    name: "Exa MCP",
    toolSlug: "exa",
    category: "Web & Search",
    transport: "http",
    serverName: "exa-search-server",
    serverVersion: "3.5.1",
    toolCount: 2,
    jsonBytes: 2088,
    o200kTokens: 466,
    cl100kTokens: 461,
    avgO200kPerTool: 233,
    pctOf200k: 0.23,
    largestTool: { name: "web_search_exa", o200kTokens: 305 },
  },
  {
    id: "fetch-mcp",
    name: "Fetch MCP (Reference)",
    category: "Web & Search",
    transport: "stdio",
    serverName: "mcp-fetch",
    serverVersion: "2026.11.18",
    toolCount: 1,
    jsonBytes: 1346,
    o200kTokens: 298,
    cl100kTokens: 293,
    avgO200kPerTool: 298,
    pctOf200k: 0.15,
    largestTool: { name: "fetch", o200kTokens: 296 },
  },
  {
    id: "deepwiki-mcp",
    name: "DeepWiki MCP",
    toolSlug: "deepwiki-mcp",
    category: "Docs & Code Context",
    transport: "http",
    serverName: "DeepWiki",
    serverVersion: "4.0.2",
    toolCount: 3,
    jsonBytes: 1148,
    o200kTokens: 256,
    cl100kTokens: 245,
    avgO200kPerTool: 85,
    pctOf200k: 0.13,
    largestTool: { name: "ask_wiki_question", o200kTokens: 118 },
  },
  {
    id: "cloudflare-docs-mcp",
    name: "Cloudflare Docs MCP",
    toolSlug: "cloudflare-mcp",
    category: "Docs & Code Context",
    transport: "http",
    serverName: "docs-ai-search",
    serverVersion: "0.5.0",
    toolCount: 2,
    jsonBytes: 1003,
    o200kTokens: 252,
    cl100kTokens: 253,
    avgO200kPerTool: 126,
    pctOf200k: 0.13,
    largestTool: { name: "search_cloudflare_documentation", o200kTokens: 197 },
  },
  {
    id: "ref-tools",
    name: "Ref Context MCP",
    toolSlug: "ref-tools",
    category: "Docs & Code Context",
    transport: "stdio",
    serverName: "Ref",
    serverVersion: "3.0.3",
    toolCount: 2,
    jsonBytes: 805,
    o200kTokens: 172,
    cl100kTokens: 173,
    avgO200kPerTool: 86,
    pctOf200k: 0.09,
    largestTool: { name: "ref_search_documentation", o200kTokens: 101 },
  },
];

export const MCP_STACK_PRESETS: {
  id: string;
  label: string;
  servers: string[];
}[] = [
  {
    id: "typical-dev",
    label: "Typical 5-server dev stack",
    servers: [
      "supabase-mcp",
      "chrome-devtools-mcp",
      "github-mcp-reference",
      "repomix",
      "context7",
    ],
  },
  {
    id: "lean-docs",
    label: "Lean 4-server stack",
    servers: ["ref-tools", "deepwiki-mcp", "exa-mcp", "cloudflare-docs-mcp"],
  },
  {
    id: "browser-db",
    label: "Playwright + Supabase + GitHub",
    servers: ["supabase-mcp", "playwright-mcp", "github-mcp-reference", "ref-tools"],
  },
  {
    id: "redundant-local",
    label: "Redundant local ref stack",
    servers: ["filesystem-mcp", "git-mcp-reference", "memory-mcp", "fetch-mcp"],
  },
];

/* -------------------------------------------------------------------------- */
/* 2. LLM API Pricing Models (1:1 from llm-api-pricing-2026.md, Jan 1, 2027)  */
/* -------------------------------------------------------------------------- */

export interface ApiModel {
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

export const LLM_API_META = {
  verifiedDate: "2027-01-01",
  currency: "USD",
  unit: "per 1M tokens (short-context standard tier)",
  sourceUrl: "https://agentscamp.com/guides/advanced/llm-api-pricing-2026",
  calculatorUrl: "https://agentscamp.com/calculators/llm-api-cost",
} as const;

export const API_MODELS: ApiModel[] = [
  { name: "Claude Fable 5.2", provider: "Anthropic", inputPerM: 8.0, outputPerM: 40.0, cacheReadFactor: 0.025, batchFactor: 0.5 },
  { name: "Claude Opus 5.6 / 5.5", provider: "Anthropic", inputPerM: 4.0, outputPerM: 20.0, cacheReadFactor: 0.05, batchFactor: 0.5 },
  { name: "Claude Sonnet 5.6 / 5.5", provider: "Anthropic", inputPerM: 2.0, outputPerM: 10.0, cacheReadFactor: 0.05, batchFactor: 0.5 },
  { name: "Claude Haiku 5.5", provider: "Anthropic", inputPerM: 0.1, outputPerM: 0.5, cacheReadFactor: 0.1, batchFactor: 0.5, note: "≤100K ctx" },
  { name: "GPT-6.3 Astra", provider: "OpenAI", inputPerM: 8.0, outputPerM: 40.0, cacheReadFactor: 0.05, batchFactor: 0.5, note: "≤272K ctx" },
  { name: "GPT-6.2 Sol", provider: "OpenAI", inputPerM: 2.0, outputPerM: 10.0, cacheReadFactor: 0.05, batchFactor: 0.5, note: "≤272K ctx" },
  { name: "GPT-6.1 Terra", provider: "OpenAI", inputPerM: 1.0, outputPerM: 5.0, cacheReadFactor: 0.05, batchFactor: 0.5, note: "≤272K ctx" },
  { name: "GPT-6 Luna", provider: "OpenAI", inputPerM: 0.1, outputPerM: 0.5, cacheReadFactor: 0.1, batchFactor: 0.5, note: "≤272K ctx" },
  { name: "Gemini 4 Carbon", provider: "Google", inputPerM: 4.0, outputPerM: 20.0, cacheReadFactor: 0.05, batchFactor: 0.5 },
  { name: "Gemini 4 Neon", provider: "Google", inputPerM: 3.0, outputPerM: 15.0, cacheReadFactor: 0.05, batchFactor: 0.5 },
  { name: "Gemini Helium / 4 Hydrogen", provider: "Google", inputPerM: 1.5, outputPerM: 7.5, cacheReadFactor: 0.05, batchFactor: 0.5 },
  { name: "Gemini 3.8 Flash", provider: "Google", inputPerM: 1.5, outputPerM: 7.5, cacheReadFactor: 0.1, batchFactor: 0.5, note: "Doubled Jan 1; prefer Helium" },
  { name: "Gemini 3.5 Flash-Lite", provider: "Google", inputPerM: 0.3, outputPerM: 2.5, cacheReadFactor: 0.1, batchFactor: 0.5 },
  { name: "Meta Muse Ember 1.1", provider: "Meta", inputPerM: 0.07, outputPerM: 0.35, cacheReadFactor: 0.002 / 0.07, batchFactor: 1.0, note: "Flat ctx" },
  { name: "DeepSeek V4.1 Flash", provider: "DeepSeek", inputPerM: 0.3, outputPerM: 1.2, cacheReadFactor: 0.02, batchFactor: 1.0, note: "Peak (50% off-peak)" },
  { name: "DeepSeek V4 Pro", provider: "DeepSeek", inputPerM: 1.32, outputPerM: 3.96, cacheReadFactor: 0.0333, batchFactor: 1.0, note: "Peak (50% off-peak)" },
  { name: "Mistral Large 4", provider: "Mistral", inputPerM: 0.7, outputPerM: 2.1, cacheReadFactor: 0.1, batchFactor: 0.5 },
  { name: "Mistral Small 4", provider: "Mistral", inputPerM: 0.15, outputPerM: 0.6, cacheReadFactor: 1.0, batchFactor: 0.5 },
  { name: "Grok 4.7 / 4.6", provider: "xAI", inputPerM: 2.0, outputPerM: 6.0, cacheReadFactor: 0.25, batchFactor: 0.8, note: "<200K; 20% batch" },
];

/* -------------------------------------------------------------------------- */
/* 3. Open-Weight LLMs (1:1 from best-open-source-llms-2026.md)               */
/* -------------------------------------------------------------------------- */

export interface OpenModelEntry {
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

export const OPEN_SOURCE_META = {
  verifiedDate: "2026-12-14",
  sourceUrl: "https://agentscamp.com/guides/comparisons/best-open-source-llms-2026",
  calculatorUrl: "https://agentscamp.com/calculators/open-source-llms",
} as const;

export const OPEN_MODELS: OpenModelEntry[] = [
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
