"use client";

import { usePathname } from "next/navigation";
import { SponsorLink } from "@/components/sponsors/SponsorLink";
import type { SponsorCampaign } from "@/lib/sponsors";
import { PromoDismiss } from "./PromoDismiss";

/**
 * Home and listing pages only (owner decision, 2026-12-03). On a guide or any
 * other detail page the bar was the first tab stop after the skip link and, on
 * phones, two lines above the title a search visitor came for. The footer's
 * "Our projects" still links SurePrompts there.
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
      // /tools/<slug> is a tool page; these are the directory's listings.
      return !sub || sub === "page" || sub === "category" || sub === "pricing";
    case "guides":
    case "agents":
    case "skills":
    case "commands":
      // The index, a category, or a numbered page — not /<base>/<category>/<slug>.
      return rest.length === 0 || sub === "page";
    default:
      return false;
  }
}

/**
 * Top sponsor / announcement bar rendered on home and listing routes.
 * Static generation renders it into each page's HTML at its final height, so it
 * never causes layout shift; pre-paint dismissal in layout.tsx stamps
 * `data-promo="off"` on <html> keyed to the active campaign id.
 */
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
    <div className="promo-bar relative bg-secondary">
      <div className="mx-auto flex max-w-6xl items-center justify-center gap-2 px-12 py-2 text-center text-sm text-muted-foreground">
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
            className="font-medium text-foreground underline underline-offset-2 transition-colors hover:text-primary"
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
