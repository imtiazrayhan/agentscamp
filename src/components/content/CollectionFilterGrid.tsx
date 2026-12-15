"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import type { CardItem } from "@/lib/content/card";
import type { ContentTypeId } from "@/lib/content/types";
import { contentTypes } from "@/lib/content/registry";
import { ContentGrid } from "./ContentGrid";
import { ContentCard } from "./ContentCard";
import { EmptyState } from "./EmptyState";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const pillActive =
  "cursor-pointer rounded-md border border-primary bg-primary px-3 py-1.5 text-sm font-medium text-primary-foreground shadow-card transition-colors hover:bg-primary-hover";
const pillIdle =
  "cursor-pointer rounded-md border border-border bg-card px-3 py-1.5 text-sm text-secondary-foreground shadow-card transition-colors hover:border-border-strong hover:text-foreground";

/**
 * Interactive filterable grid for topic, category, and pricing collections.
 * Renders the full item set on initial SSR HTML (empty query/type) so crawlers
 * index every link, while letting readers narrow large collections instantly.
 */
export function CollectionFilterGrid({
  items,
  mixedTypes,
}: {
  items: CardItem[];
  mixedTypes: boolean;
}) {
  const [selectedType, setSelectedType] = useState<ContentTypeId | "">("");
  const [query, setQuery] = useState("");

  const typeTabs = useMemo(() => {
    if (!mixedTypes) return [];
    const map = new Map<ContentTypeId, number>();
    for (const item of items) {
      map.set(item.type, (map.get(item.type) ?? 0) + 1);
    }
    return [...map.entries()]
      .sort((a, b) => b[1] - a[1])
      .map(([type, count]) => ({
        type,
        label: contentTypes[type].label,
        count,
      }));
  }, [items, mixedTypes]);

  const showToolbar = mixedTypes || items.length > 9;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      if (selectedType && item.type !== selectedType) return false;
      if (
        q &&
        !item.title.toLowerCase().includes(q) &&
        !item.description.toLowerCase().includes(q) &&
        !item.tags.some((t) => t.toLowerCase().includes(q))
      ) {
        return false;
      }
      return true;
    });
  }, [items, selectedType, query]);

  return (
    <div>
      {typeTabs.length > 1 && (
        <div
          className="mb-4 flex flex-wrap gap-2"
          role="group"
          aria-label="Filter by content type"
        >
          <button
            type="button"
            onClick={() => setSelectedType("")}
            aria-pressed={!selectedType}
            className={!selectedType ? pillActive : pillIdle}
          >
            All{" "}
            <span className="ml-1 font-mono text-xs tabular-nums">
              {items.length}
            </span>
          </button>
          {typeTabs.map((t) => {
            const active = selectedType === t.type;
            return (
              <button
                key={t.type}
                type="button"
                onClick={() => setSelectedType(active ? "" : t.type)}
                aria-pressed={active}
                className={active ? pillActive : pillIdle}
              >
                {t.label}{" "}
                <span className="ml-1 font-mono text-xs tabular-nums">
                  {t.count}
                </span>
              </button>
            );
          })}
        </div>
      )}

      {showToolbar && (
        <div className="mb-6 flex flex-col gap-3 rounded-lg border border-border bg-secondary p-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:max-w-sm">
            <Search
              className="absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden
            />
            <Input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter within this collection…"
              aria-label="Filter within this collection"
              className="pl-8"
            />
          </div>
          <p
            className="font-mono text-xs tabular-nums text-muted-foreground"
            aria-live="polite"
          >
            {filtered.length === items.length
              ? `${items.length} ${items.length === 1 ? "item" : "items"}`
              : `${filtered.length} of ${items.length} shown`}
          </p>
        </div>
      )}

      {filtered.length > 0 ? (
        <ContentGrid>
          {filtered.map((item) => (
            <ContentCard
              key={item.href}
              item={item}
              showType={mixedTypes && !selectedType}
            />
          ))}
        </ContentGrid>
      ) : (
        <EmptyState
          title="No matches in this collection"
          description="Try clearing the search query or type filter."
          action={
            <Button
              onClick={() => {
                setQuery("");
                setSelectedType("");
              }}
            >
              Clear filters
            </Button>
          }
        />
      )}
    </div>
  );
}
