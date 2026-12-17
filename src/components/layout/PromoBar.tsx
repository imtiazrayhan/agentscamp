"use client";

import { usePathname } from "next/navigation";
import { SponsorLink } from "@/components/sponsors/SponsorLink";
import type { SponsorCampaign } from "@/lib/sponsors";
import { PromoDismiss } from "./PromoDismiss";

/**
 * Home and listing pages only (owner decision, 2026-12-03).
 */
function isListing(pathname: string): boolean {
  const [base, sub, ...rest] = pathname.split("/").filter(Boolean);
  switch (base) {
    case undefined:
      return true;
    case "topics":
    case "for":
      return rest.length === 0;
    case "glossary":
      return !sub;
    case "news":
      return !sub || sub === "page";
    case "tools":
      return !sub || sub === "page" || sub === "category" || sub === "pricing";
    case "guides":
    case "agents":
    case "skills":
    case "commands":
      return rest.length === 0 || sub === "page";
    default:
      return false;
  }
}

export function PromoBar({
  campaign,
  storageKey,
}: {
  campaign: SponsorCampaign | null;
  storageKey: string | null;
}) {
  const pathname = usePathname();
  if (!campaign || !storageKey || !isListing(pathname)) return null;

  const isPaid = campaign.kind === "paid";

  return (
    <div className="promo-bar relative border-b border-obsidian-border bg-obsidian">
      <div className="mx-auto flex max-w-7xl items-center justify-center gap-2 px-12 py-2 text-center text-xs text-obsidian-secondary sm:text-sm">
        <span>
          {isPaid && (
            <span className="mr-2 font-mono text-xs font-medium uppercase tracking-[0.08em] text-obsidian-accent">
              {campaign.label ?? "Sponsor"}
            </span>
          )}
          {campaign.barPrefix ? `${campaign.barPrefix} ` : null}
          <SponsorLink
            campaign={campaign}
            slot="top-bar"
            className="font-medium text-obsidian-foreground underline decoration-obsidian-border-strong underline-offset-4 transition-colors hover:text-obsidian-accent hover:decoration-obsidian-accent"
          >
            {campaign.brand}
          </SponsorLink>{" "}
          {campaign.barSuffix ?? `— ${campaign.headline}.`}
        </span>
        <PromoDismiss storageKey={storageKey} />
      </div>
    </div>
  );
}
