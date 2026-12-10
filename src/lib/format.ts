/** Client-safe label helpers (no fs). */

// Tokens that should render as known acronyms / casings rather than Titlecase.
const ACRONYMS: Record<string, string> = {
  api: "API",
  apis: "APIs",
  ai: "AI",
  ml: "ML",
  llm: "LLM",
  cli: "CLI",
  sdk: "SDK",
  ide: "IDE",
  mcp: "MCP",
  ui: "UI",
  ux: "UX",
  css: "CSS",
  html: "HTML",
  sql: "SQL",
  qa: "QA",
  dx: "DX",
  sre: "SRE",
  ci: "CI",
  cd: "CD",
  os: "OS",
  io: "IO",
  http: "HTTP",
  json: "JSON",
  yaml: "YAML",
  oauth: "OAuth",
  openapi: "OpenAPI",
  graphql: "GraphQL",
  iot: "IoT",
  devops: "DevOps",
  js: "JS",
  ts: "TS",
  pr: "PR",
  prs: "PRs",
  php: "PHP",
  rag: "RAG",
  github: "GitHub",
  seo: "SEO",
  crm: "CRM",
};

/** Human-friendly date, e.g. "Jun 3, 2026". Pass an ISO yyyy-mm-dd string. */
export function formatDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  // UTC so a yyyy-mm-dd string renders the same day on the server and in
  // browsers west of UTC (cards are client-rendered — avoids hydration drift).
  return d.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
}

/**
 * The dates a page shows. "Updated" is reserved for a recorded editorial
 * revision (`updated`); otherwise the date is the publish date. `reviewed` (a
 * verification pass that changed nothing) shows only when it is newer.
 */
export function pageDates(item: {
  date?: string;
  updated?: string;
  reviewed?: string;
}): { label: "Updated" | "Published"; date?: string; reviewed?: string } {
  const date = item.updated ?? item.date;
  return {
    label: item.updated ? "Updated" : "Published",
    date,
    reviewed:
      item.reviewed && date && item.reviewed > date ? item.reviewed : undefined,
  };
}

export function titleCaseLabel(slug: string): string {
  return slug
    .split(/[-_\s]+/)
    .filter(Boolean)
    .map(
      (w) =>
        ACRONYMS[w.toLowerCase()] ?? w.charAt(0).toUpperCase() + w.slice(1),
    )
    .join(" ");
}
