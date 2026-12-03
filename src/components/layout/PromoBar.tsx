"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { externalLinkProps } from "@/lib/utils";
import { PromoDismiss } from "./PromoDismiss";

const promoHref = "https://sureprompts.com";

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
 * A client component only to read the route. Static generation still renders
 * it into each page's HTML at its final height, so it never pops in.
 *
 * Previously this was a client component whose `show` state started false and
 * was set in an effect, so the bar was absent on first paint and then popped in,
 * pushing the whole document down — an unbounded layout shift on every route.
 * Dismissal is now applied before paint by the inline script in layout.tsx,
 * which stamps `data-promo="off"` on <html>; the CSS rule in globals.css hides
 * the bar with no shift.
 */
export function PromoBar() {
  const pathname = usePathname();
  if (!isListing(pathname)) return null;

  return (
    <div className="promo-bar relative bg-secondary">
      <div className="mx-auto flex max-w-6xl items-center justify-center gap-2 px-12 py-2 text-center text-sm text-muted-foreground">
        <span>
          Level up your prompts with{" "}
          <Link
            href={promoHref}
            {...externalLinkProps(promoHref)}
            className="font-medium text-foreground underline underline-offset-2"
          >
            SurePrompts
          </Link>{" "}
          — curated prompts for every workflow.
        </span>
        <PromoDismiss />
      </div>
    </div>
  );
}
