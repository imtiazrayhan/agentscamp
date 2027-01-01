"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

const Toaster = dynamic(
  () => import("sonner").then((m) => m.Toaster),
  { ssr: false },
);

/**
 * Loads `sonner` during browser idle time after hydration and passes explicit
 * `dir` and `theme` so mounting never blocks initial hydration/early input or
 * triggers a synchronous `getComputedStyle` layout read.
 */
export function DeferredToaster() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const win = window as Window & {
      requestIdleCallback?: (
        cb: () => void,
        opts?: { timeout: number },
      ) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (typeof win.requestIdleCallback === "function") {
      const id = win.requestIdleCallback(() => setMounted(true), {
        timeout: 1500,
      });
      return () => win.cancelIdleCallback?.(id);
    }
    const id = window.setTimeout(() => setMounted(true), 200);
    return () => window.clearTimeout(id);
  }, []);

  if (!mounted) return null;
  return <Toaster richColors position="bottom-right" theme="light" dir="ltr" />;
}
