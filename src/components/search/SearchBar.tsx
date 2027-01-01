"use client";

import { Search } from "lucide-react";
import { useCommandPalette } from "./SearchProvider";
import { cn } from "@/lib/utils";

export function SearchBar({ className }: { className?: string }) {
  const { open, preload } = useCommandPalette();

  return (
    <button
      type="button"
      onClick={open}
      onPointerEnter={preload}
      onFocus={preload}
      aria-label="Search"
      aria-keyshortcuts="Meta+K Control+K"
      className={cn(
        "inline-flex h-9 cursor-pointer items-center gap-2 rounded-full border border-border bg-secondary px-3 text-sm text-muted-foreground transition-colors hover:border-border-strong hover:bg-card hover:text-foreground sm:min-w-44",
        className,
      )}
    >
      <Search className="size-4 text-muted-foreground" aria-hidden />
      <span className="hidden sm:inline">Search</span>
      <kbd
        translate="no"
        className="ml-auto hidden rounded-md border border-border bg-card px-1.5 py-0.5 font-mono text-xs leading-none text-muted-foreground sm:inline"
      >
        ⌘K
      </kbd>
    </button>
  );
}
