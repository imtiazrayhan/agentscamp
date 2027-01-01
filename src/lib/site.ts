export const site = {
  name: "AgentsCamp",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://agentscamp.com",
  tagline: "Your hub for everything AI",
  description:
    "Guides, an AI tool directory, and a plain-language glossary for developers, founders, marketers, designers, and analysts, plus installable Claude Code skills.",
  /** Square brand mark for schema.org Organization.logo (180×180 PNG, served at /apple-icon.png). */
  logo: "/apple-icon.png",
  /** Inbox (on Resend) that the /contact form delivers to. */
  contactEmail: "contact@agentscamp.com",
  /** Official X handle used in Twitter cards and footer/about entity links. */
  xHandle: "@agentscamp",
  /**
   * Authoritative profiles for schema.org `sameAs` (entity reconciliation / E-E-A-T).
   * The site source repo stays unpromoted; X, the npm CLI package, and the public
   * catalog mirror repo (`agentscamp-library`) are surfaced.
   */
  sameAs: [
    "https://x.com/agentscamp",
    "https://www.npmjs.com/package/agentscamp",
    "https://github.com/imtiazrayhan/agentscamp-library",
  ] as string[],
} as const;

/**
 * Sibling products in the same network — surfaced in the footer and llms.txt to
 * cross-promote across the family. Data only (no React/icons) so this module
 * stays client-safe; the Footer maps each `id` to a lucide icon locally.
 */
export const network = [
  {
    id: "optimizecamp",
    name: "OptimizeCamp",
    url: "https://optimizecamp.com",
    tagline: "Audit & optimize content for AI search",
  },
  {
    id: "gritship",
    name: "GritShip",
    url: "https://www.gritship.com",
    tagline: "Local AI agent team on Mac — bugs, PRs & SEO",
  },
  {
    id: "sureprompts",
    name: "SurePrompts",
    url: "https://sureprompts.com",
    tagline: "Free AI prompt generator & builder",
  },
  {
    id: "trimstats",
    name: "TrimStats",
    url: "https://www.trimstats.com",
    tagline: "Lightweight web, vitals & AI analytics",
  },
  {
    id: "framesfield",
    name: "FramesField",
    url: "https://framesfield.com",
    tagline: "AI video, image & 3D workflows & API rates",
  },
] as const;

export const locale = "en";

/**
 * AI-crawler policy, surfaced in robots.ts. AgentsCamp is an open hub whose moat
 * is distribution, and its audience is AI-agent builders — so we WELCOME both
 * retrieval/search bots (so AI answers can cite us) and training bots, and block
 * only the bad actor. Training ingestion is irreversible; this is a deliberate
 * product decision, not a reversible config tweak.
 */
export const aiCrawlers = {
  /** Live-retrieval / search assistants — allowing these earns answer-engine citations. */
  retrieval: [
    "OAI-SearchBot",
    "ChatGPT-User",
    "PerplexityBot",
    "Perplexity-User",
    "Claude-SearchBot",
    "Claude-User",
    "Google-Extended",
    "Applebot-Extended",
    "Amazonbot",
    "DuckAssistBot",
  ],
  /** Model-training crawlers — allowed for this open hub. */
  training: ["GPTBot", "ClaudeBot", "CCBot", "cohere-ai"],
  /** Explicitly disallowed (high-volume training / aggressive scrapers). */
  blocked: ["Bytespider", "Meta-ExternalAgent"],
} as const;
