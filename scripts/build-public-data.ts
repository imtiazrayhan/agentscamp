/**
 * Emits clean, citable public JSON & CSV datasets into `public/data/` from the
 * single source of truth in `src/lib/calculators/data.ts` (and detailed tool
 * breakdown from `docs/benchmarks/mcp-token-overhead-2026-11.json` when
 * available locally). Runs in `prebuild` so datasets never drift from the live
 * interactive calculators.
 *
 *   npm run data:build
 */
import fs from "node:fs";
import path from "node:path";
import {
  API_MODELS,
  LLM_API_META,
  MCP_BENCHMARK_META,
  MCP_SERVERS,
  OPEN_MODELS,
  OPEN_SOURCE_META,
} from "../src/lib/calculators/data";
import { site } from "../src/lib/site";

const OUT_DIR = path.join(process.cwd(), "public", "data");
fs.mkdirSync(OUT_DIR, { recursive: true });

function csvEscape(value: string | number | undefined): string {
  const s = value === undefined ? "" : String(value);
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

// 1. MCP Token Overhead Benchmark — JSON + CSV
const totalTools = MCP_SERVERS.reduce((sum, s) => sum + s.toolCount, 0);
const totalO200k = MCP_SERVERS.reduce((sum, s) => sum + s.o200kTokens, 0);
const sortedTokens = [...MCP_SERVERS]
  .map((s) => s.o200kTokens)
  .sort((a, b) => a - b);
const mid = Math.floor(sortedTokens.length / 2);
const medianO200k =
  sortedTokens.length % 2 === 0
    ? Math.round((sortedTokens[mid - 1] + sortedTokens[mid]) / 2)
    : sortedTokens[mid];

const mcpJson = {
  dataset: "AgentsCamp MCP Server Context-Token Overhead Benchmark",
  license: "CC-BY-4.0",
  attribution: `AgentsCamp (${MCP_BENCHMARK_META.sourceUrl})`,
  measuredAt: MCP_BENCHMARK_META.measuredAt,
  tokenizer: MCP_BENCHMARK_META.tokenizer,
  protocolVersion: MCP_BENCHMARK_META.protocolVersion,
  contextWindowBaseline: MCP_BENCHMARK_META.contextWindowBaseline,
  sourceUrl: MCP_BENCHMARK_META.sourceUrl,
  calculatorUrl: MCP_BENCHMARK_META.calculatorUrl,
  summary: {
    serverCount: MCP_SERVERS.length,
    totalTools,
    totalO200kTokens: totalO200k,
    medianO200kTokens: medianO200k,
    meanO200kTokens: Math.round(totalO200k / MCP_SERVERS.length),
    minServer: {
      id: MCP_SERVERS[MCP_SERVERS.length - 1].id,
      name: MCP_SERVERS[MCP_SERVERS.length - 1].name,
      o200kTokens: MCP_SERVERS[MCP_SERVERS.length - 1].o200kTokens,
    },
    maxServer: {
      id: MCP_SERVERS[0].id,
      name: MCP_SERVERS[0].name,
      o200kTokens: MCP_SERVERS[0].o200kTokens,
    },
  },
  servers: MCP_SERVERS.map((s) => ({
    ...s,
    profileUrl: s.toolSlug ? `${site.url}/tools/${s.toolSlug}` : null,
  })),
};

fs.writeFileSync(
  path.join(OUT_DIR, "mcp-token-overhead.json"),
  JSON.stringify(mcpJson, null, 2) + "\n",
);

const mcpCsvHeaders = [
  "id",
  "name",
  "category",
  "transport",
  "server_version",
  "tool_count",
  "json_bytes",
  "o200k_tokens",
  "cl100k_tokens",
  "avg_o200k_per_tool",
  "pct_of_200k",
  "largest_tool_name",
  "largest_tool_o200k_tokens",
  "profile_url",
];
const mcpCsvRows = MCP_SERVERS.map((s) =>
  [
    s.id,
    s.name,
    s.category,
    s.transport,
    s.serverVersion,
    s.toolCount,
    s.jsonBytes,
    s.o200kTokens,
    s.cl100kTokens,
    s.avgO200kPerTool,
    s.pctOf200k,
    s.largestTool.name,
    s.largestTool.o200kTokens,
    s.toolSlug ? `${site.url}/tools/${s.toolSlug}` : "",
  ]
    .map(csvEscape)
    .join(","),
);
fs.writeFileSync(
  path.join(OUT_DIR, "mcp-token-overhead.csv"),
  [mcpCsvHeaders.join(","), ...mcpCsvRows].join("\n") + "\n",
);

// 2. LLM API Pricing — JSON
const pricingJson = {
  dataset: "AgentsCamp LLM API Pricing",
  license: "CC-BY-4.0",
  attribution: `AgentsCamp (${LLM_API_META.sourceUrl})`,
  verifiedDate: LLM_API_META.verifiedDate,
  currency: LLM_API_META.currency,
  unit: LLM_API_META.unit,
  sourceUrl: LLM_API_META.sourceUrl,
  calculatorUrl: LLM_API_META.calculatorUrl,
  modelCount: API_MODELS.length,
  models: API_MODELS.map((m) => ({
    name: m.name,
    provider: m.provider,
    inputPerMTokensUsd: m.inputPerM,
    outputPerMTokensUsd: m.outputPerM,
    cacheReadMultiplier: Number(m.cacheReadFactor.toFixed(4)),
    batchMultiplier: m.batchFactor,
    ...(m.note ? { note: m.note } : {}),
  })),
};
fs.writeFileSync(
  path.join(OUT_DIR, "llm-api-pricing.json"),
  JSON.stringify(pricingJson, null, 2) + "\n",
);

// 3. Open-Weight LLMs — JSON
const openModelsJson = {
  dataset: "AgentsCamp Open-Weight LLM Directory",
  license: "CC-BY-4.0",
  attribution: `AgentsCamp (${OPEN_SOURCE_META.sourceUrl})`,
  verifiedDate: OPEN_SOURCE_META.verifiedDate,
  sourceUrl: OPEN_SOURCE_META.sourceUrl,
  calculatorUrl: OPEN_SOURCE_META.calculatorUrl,
  modelCount: OPEN_MODELS.length,
  models: OPEN_MODELS,
};
fs.writeFileSync(
  path.join(OUT_DIR, "open-source-llms.json"),
  JSON.stringify(openModelsJson, null, 2) + "\n",
);

console.log(
  `Built public/data datasets: mcp-token-overhead.{json,csv} (${MCP_SERVERS.length} servers), llm-api-pricing.json (${API_MODELS.length} models), open-source-llms.json (${OPEN_MODELS.length} models)`,
);
