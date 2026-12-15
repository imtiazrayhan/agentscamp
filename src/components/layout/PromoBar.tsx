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
    <div className="promo-bar relative border-b border-border bg-secondary">
      <div className="mx-auto flex max-w-7xl items-center justify-center gap-2 px-12 py-2 text-center text-xs text-muted-foreground sm:text-sm">
        <span>
          {isPaid && (
            <span className="mr-2 font-mono text-xs font-medium text-muted-foreground">
              {campaign.label ?? "Sponsor"}
            </span>
          )}
          {campaign.barPrefix ? `${campaign.barPrefix} ` : null}
          <SponsorLink
            campaign={campaign}
            slot="top-bar"
            className="font-medium text-foreground underline decoration-border-strong underline-offset-4 transition-colors hover:text-primary hover:decoration-primary"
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
