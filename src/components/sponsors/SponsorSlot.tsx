import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Panel } from "@/components/ui/panel";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Button } from "@/components/ui/button";
import { cn, isExternalHref } from "@/lib/utils";
import {
  resolveSponsor,
  type SponsorCampaign,
  type SponsorContext,
  type SponsorSlotId,
} from "@/lib/sponsors";
import { SponsorLink } from "./SponsorLink";

type CardLayout = "rail" | "strip" | "measure";

function disclosureFor(campaign: SponsorCampaign): string {
  if (campaign.kind === "paid") return campaign.label ?? "Sponsor";
  return campaign.label ?? "From our network";
}

function CtaIcon({ href }: { href: string }) {
  return isExternalHref(href) ? (
    <ArrowUpRight className="size-3.5 shrink-0" aria-hidden="true" />
  ) : (
    <ArrowRight className="size-3.5 shrink-0" aria-hidden="true" />
  );
}

/**
 * Pure presentation component for a resolved sponsor campaign. Supports both
 * native editorial cards (default) and optional static banner images (`banner`
 * with or without `imageOnly`).
 */
export function SponsorCard({
  slot,
  campaign,
  layout,
  className,
}: {
  slot: SponsorSlotId;
  campaign: SponsorCampaign;
  layout: CardLayout;
  className?: string;
}) {
  const disclosure = disclosureFor(campaign);
  const showAdvertiseLink = campaign.href !== "/sponsor";
  const isPaid = campaign.kind === "paid";

  if (layout === "rail") {
    return (
      <Panel variant="raised" padding="sm" className={className}>
        <div className="flex items-center justify-between gap-2">
          <Eyebrow as="p">{disclosure}</Eyebrow>
          {showAdvertiseLink && (
            <Link
              href="/sponsor"
              className="text-xs text-muted-foreground underline-offset-2 transition-colors hover:text-foreground hover:underline"
            >
              Advertise
            </Link>
          )}
        </div>

        {campaign.banner && (
          <SponsorLink
            campaign={campaign}
            slot={slot}
            className="mt-3 block overflow-hidden rounded-md border border-border"
          >
            {/* Plain <img> preserves static HTML with explicit width/height (CLS: 0)
                and supports external advertiser-hosted creatives without remotePatterns churn. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={campaign.banner.src}
              alt={campaign.banner.alt}
              width={campaign.banner.width}
              height={campaign.banner.height}
              loading="lazy"
              decoding="async"
              className="block h-auto w-full object-cover"
            />
          </SponsorLink>
        )}

        {!campaign.imageOnly && (
          <SponsorLink
            campaign={campaign}
            slot={slot}
            className="group mt-3 block"
          >
            <div className="flex items-center gap-2">
              {campaign.logo && (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  src={campaign.logo.src}
                  alt={campaign.logo.alt}
                  width={campaign.logo.width}
                  height={campaign.logo.height}
                  loading="lazy"
                  decoding="async"
                  className="size-5 shrink-0 rounded-md object-contain"
                />
              )}
              <span className="text-xs font-medium text-muted-foreground">
                {campaign.brand}
              </span>
            </div>
            <p className="mt-1 text-sm font-semibold leading-snug text-foreground transition-colors group-hover:text-primary">
              {campaign.headline}
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
              {campaign.description}
            </p>
            <span className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-primary underline-offset-2 group-hover:underline">
              {campaign.cta}
              <CtaIcon href={campaign.href} />
            </span>
          </SponsorLink>
        )}
      </Panel>
    );
  }

  // Horizontal card for "strip" (full container width) and "measure" (656px article-end).
  return (
    <aside
      aria-label={isPaid ? `Sponsor: ${campaign.brand}` : disclosure}
      className={cn(layout === "measure" && "measure", className)}
    >
      <Panel variant="raised" padding="sm">
        {campaign.banner && campaign.imageOnly ? (
          <div>
            <div className="mb-2.5 flex items-center justify-between gap-2">
              <Eyebrow as="p">{disclosure}</Eyebrow>
              {showAdvertiseLink && (
                <Link
                  href="/sponsor"
                  className="text-xs text-muted-foreground underline-offset-2 transition-colors hover:text-foreground hover:underline"
                >
                  Sponsor this spot
                </Link>
              )}
            </div>
            <SponsorLink
              campaign={campaign}
              slot={slot}
              className="block overflow-hidden rounded-md"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={campaign.banner.src}
                alt={campaign.banner.alt}
                width={campaign.banner.width}
                height={campaign.banner.height}
                loading="lazy"
                decoding="async"
                className="mx-auto block h-auto max-w-full rounded-md"
              />
            </SponsorLink>
          </div>
        ) : (
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <Eyebrow as="p">{disclosure}</Eyebrow>
                {campaign.brand !== "AgentsCamp" && (
                  <>
                    <span aria-hidden="true" className="text-xs text-border-strong">
                      ·
                    </span>
                    <span className="text-xs font-medium text-foreground">
                      {campaign.brand}
                    </span>
                  </>
                )}
                {showAdvertiseLink && (
                  <>
                    <span aria-hidden="true" className="text-xs text-border-strong">
                      ·
                    </span>
                    <Link
                      href="/sponsor"
                      className="text-xs text-muted-foreground underline-offset-2 transition-colors hover:text-foreground hover:underline"
                    >
                      Sponsor this spot
                    </Link>
                  </>
                )}
              </div>

              <div className="mt-1.5 flex items-start gap-3">
                {campaign.logo && (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src={campaign.logo.src}
                    alt={campaign.logo.alt}
                    width={campaign.logo.width}
                    height={campaign.logo.height}
                    loading="lazy"
                    decoding="async"
                    className="mt-0.5 size-8 shrink-0 rounded-md border border-border object-contain p-1"
                  />
                )}
                {!campaign.logo && campaign.banner && (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src={campaign.banner.src}
                    alt={campaign.banner.alt}
                    width={campaign.banner.width}
                    height={campaign.banner.height}
                    loading="lazy"
                    decoding="async"
                    className="hidden h-12 w-auto shrink-0 rounded-md border border-border object-cover sm:block"
                  />
                )}
                <div className="min-w-0">
                  <p className="text-sm font-semibold leading-snug text-foreground">
                    {campaign.headline}
                  </p>
                  <p className="mt-0.5 text-sm leading-relaxed text-muted-foreground">
                    {campaign.description}
                  </p>
                </div>
              </div>
            </div>

            <div className="shrink-0">
              <Button
                asChild
                variant={isPaid ? "default" : "outline"}
                size="sm"
              >
                <SponsorLink campaign={campaign} slot={slot}>
                  {campaign.cta}
                  <CtaIcon href={campaign.href} />
                </SponsorLink>
              </Button>
            </div>
          </div>
        )}
      </Panel>
    </aside>
  );
}

const DEFAULT_LAYOUT: Record<Exclude<SponsorSlotId, "top-bar">, CardLayout> = {
  rail: "rail",
  alternatives: "strip",
  "category-banner": "strip",
  "article-end": "measure",
};

/**
 * Server Component that resolves and renders a single sponsor slot for the
 * given page context. Returns null when no campaign matches.
 */
export function SponsorSlot({
  slot,
  context,
  includeHouse = true,
  layout,
  className,
}: {
  slot: Exclude<SponsorSlotId, "top-bar">;
  context?: SponsorContext;
  includeHouse?: boolean;
  layout?: CardLayout;
  className?: string;
}) {
  const campaign = resolveSponsor(slot, context, { includeHouse });
  if (!campaign) return null;

  return (
    <SponsorCard
      slot={slot}
      campaign={campaign}
      layout={layout ?? DEFAULT_LAYOUT[slot]}
      className={className}
    />
  );
}
