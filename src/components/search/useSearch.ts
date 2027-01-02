"use client";

import { startTransition, useCallback, useEffect, useState } from "react";
import type { SearchRecord } from "@/lib/content/types";
import { matchTopics } from "@/lib/search/topics";

interface SearchStore {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  index: any;
  records: SearchRecord[];
  topicSlugs: Set<string>;
}

const INDEX_CHUNK_SIZE = 100;

let cachedStore: SearchStore | null = null;
let inflight: Promise<SearchStore> | null = null;

function yieldToMain() {
  const sched = (globalThis as { scheduler?: { yield?: () => Promise<void> } })
    .scheduler;
  if (sched && typeof sched.yield === "function") return sched.yield();
  return new Promise<void>((resolve) => setTimeout(resolve, 0));
}

async function loadSearchStore(): Promise<SearchStore> {
  if (cachedStore) return cachedStore;
  if (inflight) return inflight;

  inflight = (async () => {
    const [flex, res] = await Promise.all([
      import("flexsearch"),
      fetch("/search-index.json"),
    ]);
    if (!res.ok) throw new Error(`search index: HTTP ${res.status}`);
    const records: SearchRecord[] = await res.json();
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const Document = (flex as any).default?.Document ?? (flex as any).Document;
    const index = new Document({
      tokenize: "forward",
      document: { id: "id", index: ["title", "description", "tags", "topics"] },
    });

    // Collection availability depends on the whole index, before query limits.
    const topicSlugs = new Set<string>();

    // Yield between chunks so indexing 1,100+ records doesn't stall INP when ⌘K opens.
    for (let i = 0; i < records.length; i += INDEX_CHUNK_SIZE) {
      const end = Math.min(i + INDEX_CHUNK_SIZE, records.length);
      for (let j = i; j < end; j++) {
        for (const slug of records[j].topics) topicSlugs.add(slug);
        index.add({ ...records[j], id: j });
      }
      if (end < records.length) await yieldToMain();
    }

    cachedStore = { index, records, topicSlugs };
    return cachedStore;
  })().catch((err) => {
    inflight = null;
    throw err;
  });

  return inflight;
}

/**
 * Lazy client search over the static index. Shares a single module-level
 * FlexSearch instance across CommandPalette and /search so /search-index.json
 * is fetched and indexed at most once per session.
 */
export function useSearch(enabled: boolean) {
  const [ready, setReady] = useState(() => cachedStore !== null);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (!enabled || ready || error) return;
    let active = true;
    loadSearchStore()
      .then(() => {
        if (active) startTransition(() => setReady(true));
      })
      .catch(() => {
        if (active) setError(true);
      });
    return () => {
      active = false;
    };
  }, [enabled, ready, error]);

  const retry = useCallback(() => setError(false), []);

  const search = useCallback((q: string, limit = 12): SearchRecord[] => {
    if (!cachedStore || !q.trim()) return [];
    const raw = cachedStore.index.search(q, { limit });
    const ids = new Set<number>();
    for (const field of raw) {
      for (const id of field.result) ids.add(id as number);
    }
    return [...ids].slice(0, limit).map((i) => cachedStore!.records[i]);
  }, []);

  function searchTopics(query: string) {
    return ready && cachedStore ? matchTopics(query, cachedStore.topicSlugs) : [];
  }

  return { ready, error, retry, search, searchTopics };
}
