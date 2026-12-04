"use client";

import { X } from "lucide-react";

/** Dismisses the top announcement bar and remembers dismissal per campaign id. */
export function PromoDismiss({ storageKey }: { storageKey: string }) {
  return (
    <button
      type="button"
      onClick={() => {
        try {
          localStorage.setItem(storageKey, "1");
        } catch {
          /* private mode — dismissal just won't persist */
        }
        document.documentElement.dataset.promo = "off";
      }}
      aria-label="Dismiss announcement"
      className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-muted-foreground transition-colors hover:bg-background hover:text-foreground"
    >
      <X className="size-4" />
    </button>
  );
}
