"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import type { NavItem } from "./nav-items";

/**
 * Accessible disclosure menu that keeps every sub-link in server-rendered HTML
 * for organic search crawlers while keeping closed items out of the tab order
 * via `visibility: hidden`.
 */
export function NavMenu({ item }: { item: NavItem }) {
  const pathname = usePathname();
  const active =
    pathname === item.href ||
    pathname.startsWith(`${item.href}/`) ||
    (item.children ?? []).some(
      (c) => pathname === c.href || pathname.startsWith(`${c.href}/`),
    );

  const [open, setOpen] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const root = rootRef.current;
      if (e.key !== "Escape" || !root) return;
      if (!open && !root.matches(":hover")) return;
      const hadFocus = root.contains(document.activeElement);
      setOpen(false);
      setDismissed(true);
      if (hadFocus) buttonRef.current?.focus();
    }
    document.addEventListener("keydown", onKey);
    if (!open) {
      return () => document.removeEventListener("keydown", onKey);
    }
    function onPointerDown(e: PointerEvent) {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("pointerdown", onPointerDown, { passive: true });
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  const alignRight = item.href === "/how-to-use";

  return (
    <div
      ref={rootRef}
      className={cn(
        "group relative flex items-center py-1 transition-colors",
        active &&
          "after:absolute after:inset-x-0 after:-bottom-1 after:h-0.5 after:bg-primary",
      )}
      onPointerLeave={() => setDismissed(false)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <Link
        href={item.href}
        aria-current={active ? "page" : undefined}
        className={cn(
          "whitespace-nowrap pr-1 text-sm transition-colors hover:text-foreground",
          active ? "font-semibold text-foreground" : "font-medium text-muted-foreground",
        )}
      >
        {item.label}
      </Link>
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={`${item.label} menu`}
        onClick={() => {
          setDismissed(false);
          setOpen((o) => !o);
        }}
        className="inline-flex size-4 cursor-pointer items-center justify-center text-muted-foreground transition-colors hover:text-foreground"
      >
        <ChevronDown
          aria-hidden
          className={cn(
            "size-3.5 transition-transform duration-150",
            open ? "rotate-180" : !dismissed && "group-hover:rotate-180",
          )}
        />
      </button>

      <div
        id={panelId}
        className={cn(
          "absolute top-full z-50 pt-2 transition-[opacity,visibility] duration-150",
          alignRight ? "right-0" : "left-0",
          open
            ? "visible opacity-100"
            : "invisible opacity-0 group-hover:visible group-hover:opacity-100",
          dismissed && "group-hover:invisible group-hover:opacity-0",
        )}
      >
        <ul className="floating-surface w-80 border border-border bg-popover p-2 shadow-overlay">
          {item.children?.map((c) => (
            <li key={c.href}>
              <Link
                href={c.href}
                onClick={() => setOpen(false)}
                className="block rounded-md px-3 py-2 transition-colors hover:bg-secondary"
              >
                <span className="flex items-baseline justify-between gap-3">
                  <span className="text-sm font-medium text-foreground">
                    {c.label}
                  </span>
                  {c.count !== undefined && (
                    <span className="font-mono text-xs tabular-nums text-muted-foreground">
                      {c.count.toLocaleString("en-US")}
                    </span>
                  )}
                </span>
                {c.description && (
                  <span className="mt-0.5 block text-xs leading-snug text-muted-foreground">
                    {c.description}
                  </span>
                )}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
