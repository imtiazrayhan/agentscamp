import type { ContentTypeId } from "@/lib/content/types";

export type SponsorSlotId =
  | "top-bar"
  | "rail"
  | "alternatives"
  | "category-banner"
  | "article-end";

export interface SponsorImage {
  /** Public path under /images/sponsors/... or absolute HTTPS URL. */
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface SponsorMatch {
  /** Exact route paths, e.g. "/tools/cursor/alternatives" or "/guides/comparisons/best-ai-video-generators-2026". */
  paths?: string[];
  /** Content types, e.g. "guide", "tool", "glossary", "agent", "skill", "command". */
  types?: ContentTypeId[];
  /** Category slugs, e.g. "video", "comparisons", "coding", "observability". */
  categories?: string[];
  /** Topic slugs, e.g. "mcp", "claude-code", "rag". */
  topics?: string[];
  /** Item or tool slugs (matches both /tools/[slug] and /tools/[slug]/alternatives). */
  slugs?: string[];
}

export interface SponsorCampaign {
  /** Stable slug for analytics & top-bar dismissal keys (e.g. "acme-2027-q1"). */
  id: string;
  /**
   * "paid" renders with "Sponsor" disclosure + rel="noopener noreferrer sponsored".
   * "house" is first-party network cross-promo or AgentsCamp self-promo (nofollow if off-site).
   */
  kind: "paid" | "house";
  /** Slots this campaign is eligible to fill. */
  slots: SponsorSlotId[];
  /** Brand or product name. */
  brand: string;
  /** Short punchy headline (5–8 words). */
  headline: string;
  /** 1–2 sentence description for rail and horizontal cards. */
  description: string;
  /** Short call-to-action label, e.g. "Try free", "Explore", "View ad spots". */
  cta: string;
  /** Destination URL (external HTTPS or internal /path). */
  href: string;
  /** Optional square/compact brand mark displayed beside the brand name on native cards. */
  logo?: SponsorImage;
  /**
   * Optional static banner creative (hybrid mode):
   * - For `rail`: clean 16:9 / 288×160 graphic at the top of the card.
   * - For horizontal slots: clean wide graphic (e.g. 728×90 / 970×90).
   */
  banner?: SponsorImage;
  /** When true (and `banner` is provided), render the framed graphic only with disclosure label. */
  imageOnly?: boolean;
  /** Omit to target site-wide within the listed `slots`. Pass an array for OR rules. */
  match?: SponsorMatch | SponsorMatch[];
  /** Optional inclusive flight dates (YYYY-MM-DD, evaluated at build time in UTC). */
  startsAt?: string;
  endsAt?: string;
  /** Optional micro-label override (defaults to "Sponsor" for paid, "From our network" / "Sponsor AgentsCamp" for house). */
  label?: string;
  /** Optional single-line copy override for the top-bar slot (prefix before linked brand name). */
  barPrefix?: string;
  /** Optional single-line copy override for the top-bar slot (suffix after linked brand name). */
  barSuffix?: string;
}

export interface SponsorContext {
  path?: string;
  type?: ContentTypeId;
  category?: string;
  topics?: string[];
  slug?: string;
}

export interface SponsorSlotSpec {
  id: SponsorSlotId;
  name: string;
  where: string;
  format: string;
  targeting: string;
  whyItWorks: string;
}

/**
 * Public slot catalog — drives /sponsor so advertised slots, dimensions, and
 * targeting options stay in sync with the actual templates.
 */
export const SPONSOR_SLOTS: readonly SponsorSlotSpec[] = [
  {
    id: "rail",
    name: "Sticky Right-Rail Card",
    where: "Guides, tool profiles, installables, and glossary pages (desktop)",
    format: "288px sticky card — native editorial card or 288×160 static graphic",
    targeting: "Site-wide, by content type, by category, by topic, or specific pages",
    whyItWorks:
      "Visible above the fold on desktop (82% of visits) and stays alongside readers through long comparisons without interrupting prose.",
  },
  {
    id: "alternatives",
    name: "Alternatives Spotlight Strip",
    where: "/tools/[slug]/alternatives pages (between comparison table and list)",
    format: "Full-width horizontal strip (~80px) — native card or 728×90 static banner",
    targeting: "Specific competitor tool slugs (e.g. Runway, OpenRouter, Cursor) or tool categories",
    whyItWorks:
      "Sits on the highest-intent pages on the site — visitors actively comparing replacements right after scanning the quick table.",
  },
  {
    id: "top-bar",
    name: "Top Sponsor Bar",
    where: "Homepage and directory listing pages (above navigation)",
    format: "Single-line dismissible text strip (brand + short pitch + link)",
    targeting: "Site-wide across home and listings (100% share of voice)",
    whyItWorks:
      "First item browsing visitors see across the hub and every directory index, without crowding mobile article titles.",
  },
  {
    id: "category-banner",
    name: "Category Listing Banner",
    where: "Category, topic, and pricing directory pages (above the card grid)",
    format: "Full-width horizontal strip — native card or 728×90 / 970×90 static banner",
    targeting: "Specific categories, topics, or directory sections",
    whyItWorks:
      "Bundles cleanly with the right rail and alternatives spotlight for exclusive category ownership.",
  },
  {
    id: "article-end",
    name: "End-of-Article Spotlight",
    where: "Below guides, tool reviews, installables, and glossary entries (mobile + desktop)",
    format: "Reading-width (656px) horizontal card — native card or static banner",
    targeting: "Site-wide, by category, by topic, or specific pages",
    whyItWorks:
      "Captures mobile readers (who do not see the desktop rail) and desktop readers right as they finish evaluating options.",
  },
] as const;

/**
 * Active paid sponsor campaigns.
 *
 * Add new sponsors here — paid entries always outrank house fallbacks, and more
 * specific targeting (paths > slugs > categories > topics > types > site-wide)
 * always wins. Run `npm run validate` after editing to verify schema & URLs.
 *
 * Example (native card + optional 288×160 rail graphic):
 * {
 *   id: "acme-video-2027-01",
 *   kind: "paid",
 *   slots: ["rail", "alternatives", "category-banner"],
 *   brand: "Acme Video",
 *   headline: "Generate production video with one API",
 *   description: "Sub-second previews, consistent characters, and predictable per-second pricing.",
 *   cta: "Try Acme free",
 *   href: "https://acme.example.com/?utm_source=agentscamp&utm_medium=sponsor",
 *   logo: { src: "/images/sponsors/acme-mark.svg", alt: "Acme Video", width: 24, height: 24 },
 *   banner: { src: "/images/sponsors/acme-rail.png", alt: "Acme Video API", width: 288, height: 160 },
 *   match: [{ categories: ["video"] }, { slugs: ["runway", "kling", "sora"] }],
 *   startsAt: "2027-01-01",
 *   endsAt: "2027-01-31",
 * }
 */
export const PAID_CAMPAIGNS: SponsorCampaign[] = [];

/**
 * Quiet house fallbacks shown when no paid sponsor matches a slot.
 * Split across sibling projects and the AgentsCamp sponsorship invite so no two
 * slots on the same page repeat each other.
 */
export const HOUSE_CAMPAIGNS: SponsorCampaign[] = [
  {
    id: "house-top-framesfield",
    kind: "house",
    slots: ["top-bar"],
    brand: "FramesField",
    headline: "Get the AI shot you actually asked for",
    description:
      "Shot Lab, reproducible AI video, image & 3D workflows, and verified per-second API pricing.",
    cta: "Explore",
    href: "https://framesfield.com",
    barPrefix: "Get the AI shot you actually asked for on",
    barSuffix: "— Shot Lab, workflows & real API rates.",
  },
  {
    id: "house-rail-gritship",
    kind: "house",
    slots: ["rail"],
    brand: "GritShip",
    headline: "Lightweight project management for makers",
    description:
      "Track issues, roadmaps, and releases without heavyweight enterprise ceremony.",
    cta: "Try GritShip",
    href: "https://gritship.com",
    match: { types: ["agent", "skill", "command"] },
    label: "From our network",
  },
  {
    id: "house-rail-optimizecamp",
    kind: "house",
    slots: ["rail"],
    brand: "OptimizeCamp",
    headline: "Audit & optimize content for AI search",
    description:
      "See how answer engines cite your pages and fix what holds back AI visibility.",
    cta: "Try OptimizeCamp",
    href: "https://optimizecamp.com",
    label: "From our network",
  },
  {
    id: "house-alternatives-optimizecamp",
    kind: "house",
    slots: ["alternatives"],
    brand: "OptimizeCamp",
    headline: "Want your product cited in AI answers?",
    description:
      "Audit how ChatGPT, Perplexity, and Google read your pages — built by the AgentsCamp team.",
    cta: "Audit with OptimizeCamp",
    href: "https://optimizecamp.com",
    label: "From our network",
  },
  {
    id: "house-category-gritship",
    kind: "house",
    slots: ["category-banner"],
    brand: "GritShip",
    headline: "Lightweight project management for makers",
    description:
      "Built by the AgentsCamp team for solo developers and small teams shipping fast.",
    cta: "Visit GritShip",
    href: "https://gritship.com",
    match: { types: ["agent", "skill", "command"] },
    label: "From our network",
  },
  {
    id: "house-category-optimizecamp",
    kind: "house",
    slots: ["category-banner"],
    brand: "OptimizeCamp",
    headline: "Audit & optimize your pages for AI search",
    description:
      "Built by the AgentsCamp team — find visibility gaps across ChatGPT, Perplexity, and Google.",
    cta: "Visit OptimizeCamp",
    href: "https://optimizecamp.com",
    label: "From our network",
  },
  {
    id: "house-article-end-sponsor",
    kind: "house",
    slots: ["article-end"],
    brand: "AgentsCamp",
    headline: "Put your AI product in front of builders comparing tools",
    description:
      "Direct monthly sponsorships across sticky rails, category directories, and high-intent alternatives pages — no ad networks.",
    cta: "View ad spots",
    href: "/sponsor",
    label: "Sponsor AgentsCamp",
  },
];

export const ALL_CAMPAIGNS: SponsorCampaign[] = [
  ...PAID_CAMPAIGNS,
  ...HOUSE_CAMPAIGNS,
];

function isActiveOnDate(campaign: SponsorCampaign, isoDate: string): boolean {
  if (campaign.startsAt && isoDate < campaign.startsAt) return false;
  if (campaign.endsAt && isoDate > campaign.endsAt) return false;
  return true;
}

function scoreSingleMatch(match: SponsorMatch, ctx: SponsorContext): number {
  let score = 0;

  if (match.paths?.length) {
    if (!ctx.path || !match.paths.includes(ctx.path)) return -1;
    score += 400;
  }
  if (match.slugs?.length) {
    if (!ctx.slug || !match.slugs.includes(ctx.slug)) return -1;
    score += 300;
  }
  if (match.categories?.length) {
    if (!ctx.category || !match.categories.includes(ctx.category)) return -1;
    score += 200;
  }
  if (match.topics?.length) {
    if (!ctx.topics?.some((t) => match.topics!.includes(t))) return -1;
    score += 100;
  }
  if (match.types?.length) {
    if (!ctx.type || !match.types.includes(ctx.type)) return -1;
    score += 50;
  }

  return score;
}

/**
 * Returns -1 if the campaign does not match `ctx`, otherwise the highest
 * specificity score among matching rules (AND within a rule, OR across an array).
 */
function matchScore(
  match: SponsorMatch | SponsorMatch[] | undefined,
  ctx: SponsorContext,
): number {
  if (!match) return 0;
  const rules = Array.isArray(match) ? match : [match];
  let best = -1;
  for (const rule of rules) {
    const score = scoreSingleMatch(rule, ctx);
    if (score > best) best = score;
  }
  return best;
}

/**
 * Deterministically picks the best active campaign for a slot + page context.
 * Paid sponsors always beat house fallbacks; narrower targets beat broader ones;
 * ties preserve declaration order in PAID_CAMPAIGNS / HOUSE_CAMPAIGNS.
 */
export function resolveSponsor(
  slot: SponsorSlotId,
  ctx: SponsorContext = {},
  opts?: {
    includeHouse?: boolean;
    today?: string;
    campaigns?: SponsorCampaign[];
  },
): SponsorCampaign | null {
  const includeHouse = opts?.includeHouse ?? true;
  const today = opts?.today ?? new Date().toISOString().slice(0, 10);
  const pool = opts?.campaigns ?? ALL_CAMPAIGNS;

  let best: SponsorCampaign | null = null;
  let bestScore = -1;

  for (const campaign of pool) {
    if (campaign.kind === "house" && !includeHouse) continue;
    if (!campaign.slots.includes(slot)) continue;
    if (!isActiveOnDate(campaign, today)) continue;

    const specificity = matchScore(campaign.match, ctx);
    if (specificity < 0) continue;

    const total = (campaign.kind === "paid" ? 1000 : 0) + specificity;
    if (total > bestScore) {
      best = campaign;
      bestScore = total;
    }
  }

  return best;
}
