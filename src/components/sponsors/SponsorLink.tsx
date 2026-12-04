"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { track } from "@/lib/analytics";
import { externalLinkProps, isExternalHref } from "@/lib/utils";
import type { SponsorCampaign, SponsorSlotId } from "@/lib/sponsors";

interface SponsorLinkProps {
  campaign: Pick<SponsorCampaign, "id" | "kind" | "href">;
  slot: SponsorSlotId;
  className?: string;
  children: ReactNode;
}

/**
 * Minimal client boundary for sponsor click tracking and external rel policy.
 * Keeps all sponsor slot layout/markup server-rendered with zero CLS.
 */
export function SponsorLink({
  campaign,
  slot,
  className,
  children,
}: SponsorLinkProps) {
  const paid = campaign.kind === "paid";
  const onClick = () => {
    track("sponsor_click", {
      slot,
      campaign: campaign.id,
      kind: campaign.kind,
      destination: campaign.href,
    });
  };

  if (!isExternalHref(campaign.href)) {
    return (
      <Link href={campaign.href} onClick={onClick} className={className}>
        {children}
      </Link>
    );
  }

  return (
    <a
      href={campaign.href}
      {...externalLinkProps(campaign.href, { sponsored: paid })}
      data-sponsor-paid={paid ? "true" : undefined}
      onClick={onClick}
      className={className}
    >
      {children}
    </a>
  );
}
