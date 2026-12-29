import Link from "next/link";
import { ClaudeEstimateLink } from "@/components/calculators/ClaudePlanPicker";
import { ArrowRight, ArrowUpRight, Calculator } from "lucide-react";
import { Eyebrow } from "@/components/ui/eyebrow";
import { DigestSignup } from "@/components/sections/DigestSignup";
import { SponsorLink } from "@/components/sponsors/SponsorLink";
import {
  resolveSponsor,
  type SponsorCampaign,
  type SponsorContext,
} from "@/lib/sponsors";
import { isExternalHref } from "@/lib/utils";

interface CalcCtaConfig {
  eyebrow: string;
  copy: string;
  primary: { label: string; href: string };
  secondary?: { label: string; href: string };
  /** Tailored house fallback used only when no paid sponsor matches the page. */
  houseCampaign?: Pick<
    SponsorCampaign,
    "id" | "kind" | "brand" | "headline" | "cta" | "href" | "label"
  >;
}

const DEFAULT_HOUSE_SPONSOR: NonNullable<CalcCtaConfig["houseCampaign"]> = {
  id: "house-table-sponsor-agentscamp",
  kind: "house",
  brand: "AgentsCamp",
  headline: "Put your AI tool right beside this comparison table.",
  cta: "View ad spots",
  href: "/sponsor",
  label: "Sponsor this table",
};

/**
 * Top 5 evergreen AI-referred guides (TrimStats 30d; seasonal Black Friday
 * deals swapped for best-claude-code-alternatives-2026) plus the #1 cited
 * pricing guide (claude-plans-compared-2026).
 */
const TABLE_CTA_BY_SLUG: Record<string, CalcCtaConfig> = {
  "best-ai-video-generators-2026": {
    eyebrow: "Free calculators",
    copy: "Estimate LLM API spend, MCP overhead, or Claude plan tiers.",
    primary: { label: "Browse all 4 calculators", href: "/calculators" },
    secondary: { label: "LLM API cost", href: "/calculators/llm-api-cost" },
    houseCampaign: {
      id: "house-table-framesfield-video",
      kind: "house",
      brand: "FramesField",
      headline: "Verified per-second AI video API rates & Shot Lab workflows.",
      cta: "Explore FramesField",
      href: "https://framesfield.com",
      label: "From our network",
    },
  },
  "best-ai-agents-2026": {
    eyebrow: "Free calculators",
    copy: "Model monthly token spend and MCP schema bloat before shipping.",
    primary: { label: "LLM API cost calculator", href: "/calculators/llm-api-cost" },
    secondary: { label: "MCP token overhead", href: "/calculators/mcp-token-overhead" },
  },
  "best-ai-visibility-tools-2026": {
    eyebrow: "Free calculators",
    copy: "Check MCP server schema cost and monthly LLM prompt budgets.",
    primary: { label: "MCP token overhead", href: "/calculators/mcp-token-overhead" },
    secondary: { label: "LLM API cost", href: "/calculators/llm-api-cost" },
    houseCampaign: {
      id: "house-table-optimizecamp-visibility",
      kind: "house",
      brand: "OptimizeCamp",
      headline: "Audit how ChatGPT, Perplexity, and Google read your pages.",
      cta: "Try OptimizeCamp",
      href: "https://optimizecamp.com",
      label: "From our network",
    },
  },
  "claude-design-vs-figma-make": {
    eyebrow: "Free calculators",
    copy: "Compare monthly costs for your mix of Standard and Premium seats.",
    primary: { label: "Claude plan picker", href: "/calculators/claude-plan-picker" },
    secondary: { label: "All calculators", href: "/calculators" },
  },
  "best-claude-code-alternatives-2026": {
    eyebrow: "Free calculators",
    copy: "Compare Claude subscription tiers against BYOK API token spend.",
    primary: { label: "Claude plan picker", href: "/calculators/claude-plan-picker" },
    secondary: { label: "LLM API cost", href: "/calculators/llm-api-cost" },
  },
  "claude-plans-compared-2026": {
    eyebrow: "Free calculators",
    copy: "Open the picker with your figures or estimate costs from token counts.",
    primary: { label: "Standalone plan picker", href: "/calculators/claude-plan-picker" },
    secondary: { label: "Compare API cost", href: "/calculators/llm-api-cost" },
  },
};

export function hasSummaryTableCta(slug: string): boolean {
  return Object.prototype.hasOwnProperty.call(TABLE_CTA_BY_SLUG, slug);
}

/**
 * Compact 3-part utility bar rendered directly beneath the first summary table
 * on top AI-referred guides: interactive calculator link, inline weekly digest
 * signup (fires `newsletter_subscribe`), and paid/house sponsor callout (fires
 * `sponsor_click`).
 */
export function SummaryTableCta({
  slug,
  sponsorContext,
}: {
  slug: string;
  sponsorContext: SponsorContext;
}) {
  const config = TABLE_CTA_BY_SLUG[slug];
  if (!config) return null;

  const paidCampaign = resolveSponsor("rail", sponsorContext, {
    includeHouse: false,
  });
  const campaign =
    paidCampaign ?? config.houseCampaign ?? DEFAULT_HOUSE_SPONSOR;
  const disclosure =
    campaign.kind === "paid"
      ? (campaign.label ?? "Sponsor")
      : (campaign.label ?? "From our network");
  const showAdvertiseLink = campaign.href !== "/sponsor";
  const external = isExternalHref(campaign.href);
  const PrimaryLink = slug === "claude-plans-compared-2026" ? ClaudeEstimateLink : Link;

  return (
    <aside
      aria-label="Tools, newsletter, and sponsorship"
      className="overflow-hidden rounded-lg border border-border bg-secondary/40"
    >
      <div className="grid grid-cols-1 divide-y divide-border md:grid-cols-3 md:divide-x md:divide-y-0">
        {/* 1. Calculator CTA */}
        <div className="min-w-0 p-4">
          <div className="flex items-center gap-1.5">
            <Calculator className="size-3.5 shrink-0 text-primary" aria-hidden />
            <Eyebrow as="p" className="text-primary">
              {config.eyebrow}
            </Eyebrow>
          </div>
          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
            {config.copy}
          </p>
          <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
            <PrimaryLink
              href={config.primary.href}
              className="inline-flex items-center gap-1 font-medium text-primary underline-offset-2 hover:underline"
            >
              {config.primary.label}
              <ArrowRight className="size-3 shrink-0" aria-hidden />
            </PrimaryLink>
            {config.secondary && (
              <Link
                href={config.secondary.href}
                className="text-muted-foreground underline-offset-2 hover:text-foreground hover:underline"
              >
                {config.secondary.label}
              </Link>
            )}
          </div>
        </div>

        {/* 2. Compact newsletter signup */}
        <div className="min-w-0 p-4">
          <DigestSignup
            source="guide-table"
            layout="compact"
            heading="Weekly AI recap"
            description="One Sunday email with verified pricing and guide refreshes."
          />
        </div>

        {/* 3. Compact sponsor CTA */}
        <div className="min-w-0 p-4">
          <div className="flex items-center justify-between gap-2">
            <Eyebrow as="p">{disclosure}</Eyebrow>
            {showAdvertiseLink && (
              <Link
                href="/sponsor"
                className="text-xs text-muted-foreground underline-offset-2 hover:text-foreground hover:underline"
              >
                Advertise
              </Link>
            )}
          </div>
          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
            {campaign.brand !== "AgentsCamp" && (
              <span className="font-medium text-foreground">
                {campaign.brand}:{" "}
              </span>
            )}
            {campaign.headline}
          </p>
          <SponsorLink
            campaign={campaign}
            slot="article-end"
            className="mt-2.5 inline-flex items-center gap-1 text-xs font-medium text-primary underline-offset-2 hover:underline"
          >
            {campaign.cta}
            {external ? (
              <ArrowUpRight className="size-3 shrink-0" aria-hidden />
            ) : (
              <ArrowRight className="size-3 shrink-0" aria-hidden />
            )}
          </SponsorLink>
        </div>
      </div>
    </aside>
  );
}
