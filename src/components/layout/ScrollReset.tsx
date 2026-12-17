"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

/**
 * Covers the narrow top-of-page scroll zone (0 < scrollY <= 200) where Next.js
 * App Router skips its own scroll-to-top because the route's root element is
 * already inside the viewport — even though the sticky nav overlaps its top
 * padding and breadcrumbs. Deeper scrolls are handled natively via
 * `scroll-margin-top` on `#main > div > *` in `globals.css`.
 */
export function ScrollReset() {
  const pathname = usePathname();
  const prevPath = useRef<string | null>(null);
  const poppedPath = useRef<string | null>(null);

  useEffect(() => {
    const onPop = () => {
      poppedPath.current = window.location.pathname;
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  useEffect(() => {
    const wasInitial = prevPath.current === null;
    const isSame = prevPath.current === pathname;
    prevPath.current = pathname;

    if (wasInitial || isSame) return;
    if (poppedPath.current === pathname) {
      poppedPath.current = null;
      return;
    }
    poppedPath.current = null;

    if (window.location.hash) return;
    if (window.scrollY > 0 && window.scrollY <= 220) {
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
    }
  }, [pathname]);

  return null;
}
