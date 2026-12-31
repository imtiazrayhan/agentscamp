import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { Accent, ContentTypeId } from "@/lib/content/types";
import { contentTypes } from "@/lib/content/registry";
import { site } from "@/lib/site";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export interface AccentClasses {
  /** -ink shade: AA on --card, on --background and on its own -soft. */
  text: string;
}

/**
 * Per-type accents, matching the hues the OG social cards already stamp on every
 * item (see lib/seo/og.tsx).
 *
 * One field, because one is all anything consumes: type is named in words (the
 * mono label) with a tinted icon. No tinted icon squares and no coloured edge
 * stripes on cards, by owner decision (2026-12-03). The map used to carry seven
 * — bg, softBg, border, ring and accentBorder were referenced by nothing, and
 * three of them derived their shade with an opacity, which is exactly what the
 * palette rewrite removed.
 *
 * Every class here is a STATIC literal — Tailwind v4 scans source text, so these
 * can never be built by interpolation.
 */
const ACCENTS: Record<Accent, AccentClasses> = {
  coral: { text: "text-type-coral-ink" },
  turquoise: { text: "text-type-turquoise-ink" },
  mint: { text: "text-type-mint-ink" },
  amber: { text: "text-type-amber-ink" },
  violet: { text: "text-type-violet-ink" },
  sky: { text: "text-type-sky-ink" },
  indigo: { text: "text-type-indigo-ink" },
};

export function getColorClasses(type: ContentTypeId): AccentClasses {
  return ACCENTS[contentTypes[type].accent];
}

const INTERNAL_HOST = new URL(site.url).hostname;

/** Off-site? Handles protocol-relative `//host`; mailto:/tel:/#hash/relative are not links out. */
export function isExternalHref(href: string): boolean {
  if (!/^(https?:)?\/\//i.test(href)) return false;
  try {
    return new URL(href, site.url).hostname !== INTERNAL_HOST;
  } catch {
    return false;
  }
}

/**
 * Attributes for an anchor whose href may leave the site. Returns {} for internal
 * hrefs, so call sites can spread unconditionally.
 *
 * Default is nofollow — a link we render but do not vouch for (directory listings,
 * promos, share intents). Pass { vouch: true } for links the site stands behind:
 * cited primary sources, in-body editorial links, our own identity profiles.
 * Pass { sponsored: true } for paid sponsor slots; domains whose vendor requested
 * rel="sponsored" also always get rel="sponsored".
 */
export function externalLinkProps(
  href: string,
  opts?: { vouch?: boolean; sponsored?: boolean },
) {
  if (!isExternalHref(href)) return {};
  return {
    target: "_blank" as const,
    rel:
      opts?.sponsored || isSponsoredHref(href)
        ? "noopener noreferrer sponsored"
        : opts?.vouch
          ? "noopener noreferrer"
          : "noopener noreferrer nofollow",
  };
}

/**
 * Domains receiving `rel="sponsored"` across every surface (body links, cited
 * sources, and directory buttons; subdomains included). Policy effective
 * 2026-12-08: add every new paid-placement vendor domain here by default, while
 * honoring pre-existing legacy obligations through their active term.
 */
const SPONSORED_DOMAINS = [
  "usestring.ai",
  "abacus.ai",
  "seomonitor.com",
  "depot.dev",
  "blinkvm.dev",
  "tinyfish.ai",
  "semrush.sjv.io",
  "wafer.ai",
  "wave.co",
];

/**
 * Pre-2026-12-08 legacy placements on a vendor domain that later bought a new
 * placement under the `rel="sponsored"` policy. Kept unaffected per the
 * pre-existing agreement.
 */
const LEGACY_UNSPONSORED_HOSTS = new Set(["chatllm.abacus.ai"]);
const LEGACY_UNSPONSORED_URLS = new Set(["https://abacus.ai/privacy-policy"]);

export function isSponsoredHref(href: string): boolean {
  try {
    const url = new URL(href, site.url);
    const host = url.hostname.toLowerCase();
    if (LEGACY_UNSPONSORED_HOSTS.has(host)) return false;
    const normalized = `${url.protocol}//${host}${url.pathname.replace(/\/$/, "")}`;
    if (LEGACY_UNSPONSORED_URLS.has(normalized)) return false;
    return SPONSORED_DOMAINS.some((d) => host === d || host.endsWith(`.${d}`));
  } catch {
    return false;
  }
}
