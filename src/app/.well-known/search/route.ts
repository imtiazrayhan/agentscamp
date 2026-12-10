import type { ContentTypeId } from "@/lib/content/types";
import {
  VALID_CONTENT_TYPES,
  formatAgentSearchMarkdown,
  isValidContentType,
  loadAgentSearchIndex,
  searchAgentIndex,
} from "@/lib/search/agent-search";
import { AGENT_SEARCH_PATH } from "@/lib/seo/agent-search";
import { site } from "@/lib/site";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_QUERY_LENGTH = 500;
const DEFAULT_LIMIT = 10;
const MAX_LIMIT = 20;

const BASE_HEADERS: Record<string, string> = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Accept",
  "X-Robots-Tag": "noindex",
  Vary: "Accept",
};

function wantsJson(req: Request): boolean {
  const accept = req.headers.get("accept")?.toLowerCase() ?? "";
  return (
    accept.includes("application/json") &&
    !accept.includes("text/markdown") &&
    !accept.includes("text/html")
  );
}

function usageMarkdown(error?: string): string {
  const base = `${site.url}${AGENT_SEARCH_PATH}`;
  const lines: string[] = [];
  if (error) lines.push(`# Error: ${error}`, "");
  lines.push(
    `# ${site.name} Search for Agents`,
    "",
    `Search guides, AI news, AI tools, glossary terms, and installable Claude Code agents, skills, and commands across ${site.name}. Returns retrieved Markdown chunks (not an LLM-generated summary).`,
    "",
    "## Usage",
    "",
    "```sh",
    `curl --get "${base}" --data-urlencode "q=mcp context token overhead"`,
    `curl --get "${base}" --data-urlencode "q=postgres index" --data-urlencode "type=skill"`,
    "```",
    "",
    "## Parameters",
    "",
    `- \`q\` (required): keywords or natural-language query (max ${MAX_QUERY_LENGTH} characters)`,
    `- \`type\` (optional): filter by content type — one of \`${VALID_CONTENT_TYPES.join("`, `")}\``,
    `- \`limit\` (optional): max chunks to return (\`1\`–\`${MAX_LIMIT}\`, default \`${DEFAULT_LIMIT}\`)`,
    "",
    `Full site index: ${site.url}/llms.txt`,
    "",
  );
  return lines.join("\n");
}

function errorResponse(req: Request, status: number, message: string): Response {
  if (wantsJson(req)) {
    return Response.json(
      { error: message, validTypes: VALID_CONTENT_TYPES },
      { status, headers: { ...BASE_HEADERS, "Cache-Control": "no-store" } },
    );
  }
  return new Response(usageMarkdown(message), {
    status,
    headers: {
      ...BASE_HEADERS,
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}

function executeSearch(
  req: Request,
  rawQuery: string | null,
  rawType: string | null,
  rawLimit: string | number | null,
  cacheable: boolean,
): Response {
  const q = rawQuery?.trim() ?? "";
  if (!q) {
    return errorResponse(req, 400, "Missing required query parameter `q`.");
  }
  if (q.length > MAX_QUERY_LENGTH) {
    return errorResponse(req, 400, `Query exceeds maximum length of ${MAX_QUERY_LENGTH} characters.`);
  }

  let typeFilter: ContentTypeId | undefined;
  if (rawType && rawType.trim()) {
    const normalized = rawType.trim().toLowerCase();
    if (!isValidContentType(normalized)) {
      return errorResponse(
        req,
        400,
        `Invalid \`type\` parameter "${rawType}". Expected one of: ${VALID_CONTENT_TYPES.join(", ")}.`,
      );
    }
    typeFilter = normalized;
  }

  let limit = DEFAULT_LIMIT;
  if (rawLimit !== null && rawLimit !== "") {
    const parsed = typeof rawLimit === "number" ? rawLimit : Number.parseInt(rawLimit, 10);
    if (!Number.isFinite(parsed) || parsed < 1) {
      return errorResponse(req, 400, `Invalid \`limit\` parameter. Expected an integer from 1 to ${MAX_LIMIT}.`);
    }
    limit = Math.min(MAX_LIMIT, Math.floor(parsed));
  }

  const index = loadAgentSearchIndex();
  if (!index) {
    return errorResponse(
      req,
      503,
      "Search index is not available yet. Run `npm run build` (or `tsx scripts/build-search-index.ts`) to generate it.",
    );
  }

  const result = searchAgentIndex(index, q, { type: typeFilter, limit });
  const cacheControl = cacheable
    ? "public, s-maxage=3600, stale-while-revalidate=86400"
    : "no-store";

  if (wantsJson(req)) {
    return Response.json(result, {
      status: 200,
      headers: { ...BASE_HEADERS, "Cache-Control": cacheControl },
    });
  }

  return new Response(formatAgentSearchMarkdown(result), {
    status: 200,
    headers: {
      ...BASE_HEADERS,
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": cacheControl,
    },
  });
}

export function OPTIONS() {
  return new Response(null, { status: 204, headers: BASE_HEADERS });
}

export function GET(req: Request) {
  const url = new URL(req.url);
  return executeSearch(
    req,
    url.searchParams.get("q"),
    url.searchParams.get("type"),
    url.searchParams.get("limit"),
    true,
  );
}

/**
 * Pragmatic body-based search fallback alongside GET (accepts `text/plain` or
 * `application/json` `{"q": "...", "type"?: "...", "limit"?: 10}`), since
 * Next.js 16 Route Handlers do not yet support RFC 10008 HTTP `QUERY`.
 */
export async function POST(req: Request) {
  const url = new URL(req.url);
  const contentType = req.headers.get("content-type")?.toLowerCase() ?? "";

  let q = url.searchParams.get("q");
  let type = url.searchParams.get("type");
  let limit: string | number | null = url.searchParams.get("limit");

  if (contentType.includes("application/json")) {
    let body: unknown;
    try {
      body = await req.json();
    } catch {
      return errorResponse(req, 400, "Invalid JSON request body.");
    }
    if (body && typeof body === "object") {
      const obj = body as Record<string, unknown>;
      if (typeof obj.q === "string") q = obj.q;
      if (typeof obj.type === "string") type = obj.type;
      if (typeof obj.limit === "number" || typeof obj.limit === "string") limit = obj.limit;
    }
  } else {
    const text = (await req.text()).trim();
    if (text) q = text;
  }

  return executeSearch(req, q, type, limit, false);
}
