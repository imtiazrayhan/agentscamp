"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { SearchRecord } from "@/lib/content/types";

/**
 * Lazy client search over the static index. Fetches /search-index.json and
 * builds a FlexSearch index the first time `enabled` is true (so it loads only
 * when the command palette opens — not site-wide).
 *
 * A failed load sets `error` rather than leaving `ready` false forever: callers
 * used to show "Building search index…" indefinitely, and every query read
 * "0 results" on a site with a thousand items. `retry` tries again.
 */
export function useSearch(enabled: boolean) {
  const [ready, setReady] = useState(false);
  const [error, setError] = useState(false);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const indexRef = useRef<any>(null);
  const recordsRef = useRef<SearchRecord[]>([]);

  useEffect(() => {
    if (!enabled || ready || error || indexRef.current) return;
    let active = true;
    (async () => {
      try {
        const [flex, res] = await Promise.all([
          import("flexsearch"),
          fetch("/search-index.json"),
        ]);
        if (!res.ok) throw new Error(`search index: HTTP ${res.status}`);
        const records: SearchRecord[] = await res.json();
        if (!active) return;
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const Document = (flex as any).default?.Document ?? (flex as any).Document;
        const index = new Document({
          tokenize: "forward",
          document: { id: "id", index: ["title", "description", "tags", "topics"] },
        });
        records.forEach((r, i) => index.add({ ...r, id: i }));
        recordsRef.current = records;
        indexRef.current = index;
        setReady(true);
      } catch {
        if (active) setError(true);
      }
    })();
    return () => {
      active = false;
    };
  }, [enabled, ready, error]);

  const retry = useCallback(() => setError(false), []);

  const search = useCallback((q: string, limit = 12): SearchRecord[] => {
    if (!indexRef.current || !q.trim()) return [];
    const raw = indexRef.current.search(q, { limit });
    const ids = new Set<number>();
    for (const field of raw) for (const id of field.result) ids.add(id as number);
    return [...ids].slice(0, limit).map((i) => recordsRef.current[i]);
  }, []);

  return { ready, error, retry, search };
}
