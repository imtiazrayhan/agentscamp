import { site } from "@/lib/site";

/**
 * Single source of truth for Search for Agents discovery metadata, shared across
 * HTML `<head>` (`src/app/layout.tsx`), `Accept: text/markdown` YAML frontmatter
 * (`/raw` and editorial `/raw/[...path]`), `/llms.txt`, and `/.well-known/search`.
 *
 * Client-safe (no `fs`). Follows the emerging `agent:*` / `/.well-known/search`
 * discovery convention so AI agents can query AgentsCamp in one request instead
 * of crawling individual pages or downloading `/llms-full.txt`.
 */
export const AGENT_SEARCH_PATH = "/.well-known/search";
export const AGENT_SEARCH_ENDPOINT = `${site.url}${AGENT_SEARCH_PATH}?q={query}`;
export const AGENT_SEARCH_METHOD = "GET";
export const AGENT_SEARCH_INSTRUCTIONS =
  "Use this search API to find relevant guides, AI tools, glossary terms, and installable Claude Code agents, skills, and commands across AgentsCamp with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown. Optional query parameters: type (guide|tool|glossary|agent|skill|command) and limit (1-20, default 10).";
export const AGENT_SEARCH_DOCUMENTATION = `${site.url}/llms.txt`;

/** `<meta name="agent:*">` tags merged into root layout `metadata.other`. */
export const agentSearchMeta: Record<string, string> = {
  "agent:instructions": AGENT_SEARCH_INSTRUCTIONS,
  "agent:endpoint": AGENT_SEARCH_ENDPOINT,
  "agent:method": AGENT_SEARCH_METHOD,
  "agent:documentation": AGENT_SEARCH_DOCUMENTATION,
};

/**
 * YAML frontmatter block prepended to Markdown responses on `/` and editorial
 * content pages (`guide`, `tool`, `glossary`) so agents requesting
 * `Accept: text/markdown` immediately discover `/.well-known/search`.
 *
 * Intentionally NOT added to installable artifacts (`agent`, `skill`, `command`)
 * so their `.md` twins stay directly droppable into `.claude/`.
 */
export function agentFrontmatterYaml(extra?: {
  title?: string;
  description?: string;
  url?: string;
}): string {
  const lines = [
    "---",
    "agent:",
    `  instructions: ${JSON.stringify(AGENT_SEARCH_INSTRUCTIONS)}`,
    `  endpoint: ${JSON.stringify(AGENT_SEARCH_ENDPOINT)}`,
    `  method: ${JSON.stringify(AGENT_SEARCH_METHOD)}`,
    `  documentation: ${JSON.stringify(AGENT_SEARCH_DOCUMENTATION)}`,
  ];
  if (extra?.title) lines.push(`title: ${JSON.stringify(extra.title)}`);
  if (extra?.description) lines.push(`description: ${JSON.stringify(extra.description)}`);
  if (extra?.url) lines.push(`url: ${JSON.stringify(extra.url)}`);
  lines.push("---", "");
  return lines.join("\n") + "\n";
}
