"use client";

import { Search } from "lucide-react";
import { useCommandPalette } from "./SearchProvider";
import { cn } from "@/lib/utils";

/**
 * Primary search trigger in the hero — crisp elevated editorial search bar
 * opening the shared ⌘K FlexSearch command palette.
 */
export function SearchCommandBox({
  total,
  className,
}: {
  total: number;
  className?: string;
}) {
  const { open, preload } = useCommandPalette();
  return (
    <button
      type="button"
      onClick={open}
      onPointerEnter={preload}
      onFocus={preload}
      aria-label={`Search ${total.toLocaleString("en-US")} resources`}
      aria-keyshortcuts="Meta+K Control+K"
      className={cn(
        "group flex h-14 w-full max-w-2xl cursor-pointer items-center gap-3 rounded-full border border-border bg-card px-6 text-left text-base text-muted-foreground shadow-raised transition-colors hover:border-foreground hover:text-foreground",
        className,
      )}
    >
      <Search className="size-4 shrink-0 text-muted-foreground transition-colors group-hover:text-primary" aria-hidden />
      <span className="flex-1 truncate">
        {`Search ${total.toLocaleString("en-US")} guides, tools, terms & skills…`}
      </span>
      <kbd
        translate="no"
        className="hidden shrink-0 rounded-md border border-border bg-secondary px-2 py-1 font-mono text-xs leading-none text-muted-foreground sm:inline"
      >
        ⌘K
      </kbd>
    </button>
  );
}
