import type { ContentItem } from "@/lib/content/types";

/**
 * Single source of truth for search-index gating across metadata, sitemap,
 * breadcrumbs, and listing navigation. Kept import-pure (no `fs`) so any
 * server/SEO module can share the exact same indexability rules without drift.
 */

/** Minimum indexable items required before a category / tool-category facet is indexed. */
export const MIN_INDEXABLE = 5;

/**
 * Glossary pages below this body word count are short dictionary stubs that
 * stay browseable from the A–Z `/glossary` hub (and usable via internal links)
 * but are kept out of Google's index unless explicitly allowlisted below.
 */
export const MIN_GLOSSARY_INDEXABLE_WORDS = 350;

/**
 * Glossary slugs that earned organic search clicks despite being concise, kept
 * indexable so pruning thin stubs never drops existing traffic. Explicit
 * frontmatter `noindex: true` still overrides this list.
 */
export const INDEXABLE_GLOSSARY_SLUGS = new Set<string>([
  "no-code-ai",
  "llms-txt",
  "code-execution",
  "transformer",
  "design-to-code",
  "eval-dataset",
]);

/** Minimum active (non-deprecated) curated substitutes before `/tools/[slug]/alternatives` is indexed. */
export const MIN_ALTERNATIVES_INDEXABLE = 5;

/**
 * Tool slugs whose `/tools/[slug]/alternatives` page is eligible for indexing
 * (still requires >= MIN_ALTERNATIVES_INDEXABLE active curated substitutes).
 * Gated to proven click winners from GSC (all 53 slugs with >= 2 clicks over
 * Sep–Dec 2026) plus core coding-agent and AI-infra flagships, keeping thin or
 * zero-click templated alternatives pages out of the index.
 */
export const INDEXABLE_ALTERNATIVE_SLUGS = new Set<string>([
  // Top click-earning /alternatives pages (GSC Sep–Dec 2026, >= 2 clicks)
  "desktop-commander",
  "context7",
  "cloudflare-mcp",
  "serena",
  "opencode",
  "unsloth",
  "docling",
  "qwen-code",
  "claude-for-chrome",
  "kiro",
  "figma-mcp",
  "continue",
  "antigravity",
  "codex-cli",
  "lm-studio",
  "mastra",
  "mcp-inspector",
  "kilo-code",
  "zed",
  "e2b",
  "google-adk",
  "tabby",
  "deepeval",
  "dify",
  "browser-use",
  "assemblyai",
  "lancedb",
  "ollama",
  "crush",
  "jina-reader",
  "void",
  "llamaparse",
  "fal",
  "dspy",
  "pydantic-ai",
  "tavily",
  "jan",
  "base44",
  "turbopuffer",
  "baseten",
  "modal",
  "together-ai",
  "playwright-mcp",
  "goose",
  "notion-mcp",
  "tabnine",
  "deepwiki-mcp",
  "databricks-genie",
  "cartesia",
  "chrome-devtools-mcp",
  "supabase-mcp",
  "repomix",
  "claude-context",
  // High-impression / core coding-agent & AI-infra flagships
  "parallel",
  "warp",
  "vllm",
  "browserbase",
  "skyvern",
  "augment-code",
  "aider",
  "cline",
  "windsurf",
  "coderabbit",
  "devin",
  "v0",
  "qdrant",
  "crewai",
  "langsmith",
  "promptfoo",
  "claude-code",
  "cursor",
  "roo-code",
  "llamaindex",
  "n8n",
  // Low-competition MCP, coding-agent, sandbox & eval expansion (Dec 2026)
  "gitmcp",
  "ref-tools",
  "github-mcp-server",
  "atlassian-mcp",
  "linear-mcp",
  "sentry-mcp",
  "composio",
  "docker-mcp-toolkit",
  "gemini-cli",
  "amp",
  "jules",
  "factory",
  "junie",
  "spec-kit",
  "trae",
  "stagehand",
  "daytona",
  "vercel-sandbox",
  "claude-agent-sdk",
  "ragas",
  // AI video platforms with their own comparison notes (Dec 2026)
  "runway",
  "kling",
  "luma",
  "heygen",
]);

function bodyWordCount(body?: string): number {
  if (!body) return 0;
  const trimmed = body.trim();
  return trimmed ? trimmed.split(/\s+/).length : 0;
}

/** Whether a content detail page should be indexed and included in sitemap.xml. */
export function isItemIndexable(item: ContentItem): boolean {
  if (item.noindex) return false;
  if (item.type === "glossary") {
    return (
      INDEXABLE_GLOSSARY_SLUGS.has(item.slug) ||
      bodyWordCount(item.body) >= MIN_GLOSSARY_INDEXABLE_WORDS
    );
  }
  return true;
}

/** Whether `/tools/[slug]/alternatives` should be indexed and in sitemap.xml. */
export function isAlternativeIndexable(slug: string, altCount: number): boolean {
  return altCount >= MIN_ALTERNATIVES_INDEXABLE && INDEXABLE_ALTERNATIVE_SLUGS.has(slug);
}
