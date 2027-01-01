"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import dynamic from "next/dynamic";

const loadPalette = () => import("./CommandPalette");

const CommandPalette = dynamic(
  () => loadPalette().then((m) => m.CommandPalette),
  { ssr: false },
);

/**
 * Owns the single global command-palette instance and its open state, plus the
 * site-wide ⌘K / Ctrl-K shortcut. Any client component can trigger the palette
 * via `useCommandPalette()`. Mounted once in the root layout; the palette chunk
 * (`cmdk` + Radix Dialog) loads lazily on first open or trigger hover/focus so
 * pages like `/contact` skip hydrating it on initial load.
 */
const PaletteContext = createContext<{
  open: () => void;
  preload: () => void;
} | null>(null);

export function useCommandPalette() {
  const ctx = useContext(PaletteContext);
  if (!ctx) {
    throw new Error("useCommandPalette must be used within <SearchProvider>");
  }
  return ctx;
}

export function SearchProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [hasOpened, setHasOpened] = useState(false);
  const openRef = useRef(false);
  const opener = useRef<HTMLElement | null>(null);

  const preload = useCallback(() => {
    void loadPalette();
  }, []);

  // cmdk's dialog returns focus to a Radix Dialog.Trigger, and this palette has
  // none (it opens from plain buttons and ⌘K), so closing it dropped focus on
  // <body> at the top of the page. Remember what opened it and return there
  // once the dialog has unmounted. Not after picking a result: that navigates.
  const onOpenChange = useCallback(
    (next: boolean, { restoreFocus = true }: { restoreFocus?: boolean } = {}) => {
      if (next) {
        if (!openRef.current) {
          const el = document.activeElement;
          opener.current = el instanceof HTMLElement ? el : null;
        }
        openRef.current = true;
        setHasOpened(true);
        setOpen(true);
        return;
      }
      openRef.current = false;
      setOpen(false);
      const el = opener.current;
      opener.current = null;
      if (restoreFocus && el) {
        setTimeout(() => {
          if (el.isConnected) el.focus();
        }, 0);
      }
    },
    [],
  );

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        onOpenChange(!openRef.current);
      }
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onOpenChange]);

  const value = useMemo(
    () => ({ open: () => onOpenChange(true), preload }),
    [onOpenChange, preload],
  );

  return (
    <PaletteContext.Provider value={value}>
      {children}
      {hasOpened && <CommandPalette open={open} onOpenChange={onOpenChange} />}
    </PaletteContext.Provider>
  );
}
