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
      className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer rounded-full p-1 text-obsidian-muted transition-colors hover:bg-obsidian-surface hover:text-obsidian-foreground"
    >
      <X className="size-4" />
    </button>
  );
}
