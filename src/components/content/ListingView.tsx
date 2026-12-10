"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Search } from "lucide-react";
import type { CardItem } from "@/lib/content/card";
import { ContentCard } from "./ContentCard";
import { ContentGrid } from "./ContentGrid";
import { EmptyState } from "./EmptyState";
import { Input } from "@/components/ui/input";
import { Pagination } from "./Pagination";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { listingPageHref } from "@/lib/content/paths";

export type SortKey = "newest" | "title" | "reading-time";

export const SORT_LABELS: Record<SortKey, string> = {
  newest: "Newest",
  title: "A–Z",
  "reading-time": "Quickest read",
};

function sortItems(items: CardItem[], sort: SortKey): CardItem[] {
  const out = [...items];
  switch (sort) {
    case "title":
      return out.sort((a, b) => a.title.localeCompare(b.title));
    case "reading-time":
      return out.sort(
        (a, b) =>
          (("readingTime" in a && a.readingTime) || 0) -
            (("readingTime" in b && b.readingTime) || 0) ||
          a.title.localeCompare(b.title),
      );
    case "newest":
    default:
      // Only 22 guides and 29 tools carry `updated`, so a separate "recently
      // updated" sort would be indistinguishable from this one.
      return out.sort(
        (a, b) =>
          (b.updated ?? b.date ?? "").localeCompare(a.updated ?? a.date ?? "") ||
          a.title.localeCompare(b.title),
      );
  }
}

/**
 * `items` arrive in the server's default order. Filter/sort/page state lives in
 * the URL so a view can be shared, bookmarked and restored.
 *
 * NOTE: this deliberately does NOT use `useSearchParams`. These listings are
 * statically prerendered with PPR off; `useSearchParams` forces a Suspense
 * boundary, and on a static route Next renders the *fallback* into the
 * prerendered HTML and defers the subtree to the client — which would strip
 * every ContentCard link out of guides.html. Reading `window.location.search`
 * and writing through the History API (which the App Router patches) keeps the
 * cards in the static HTML. Same approach as SearchResults.tsx.
 *
 * Unfiltered, default-sorted browsing is paged by the URL path instead
 * (/guides, /guides/page/2, …): each page is prerendered with `initialPage` and
 * the pagination renders real links, so crawlers reach every card. Filtering or
 * re-sorting switches to client paging in `?page=`.
 */
export interface FilterOption {
  value: string;
  label: string;
  count: number;
}

export function ListingView({
  items,
  pageSize = 24,
  sorts,
  defaultSort,
  initialPage = 1,
  basePath,
  kindFilters,
  categoryFilters,
}: {
  items: CardItem[];
  pageSize?: number;
  sorts: SortKey[];
  defaultSort: SortKey;
  /** The page this route prerenders (path-based paging). */
  initialPage?: number;
  /** Listing base path; enables link pagination when browsing unfiltered. */
  basePath?: string;
  /** Optional cadence/kind filter pills (used on /news). */
  kindFilters?: FilterOption[];
  /** Optional category filter pills (used on flat types without category routes). */
  categoryFilters?: FilterOption[];
}) {
  const [query, setQuery] = useState("");
  const [kind, setKind] = useState("");
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState<SortKey>(defaultSort);
  // Page within filtered / re-sorted results; browsing uses `initialPage`.
  const [page, setPage] = useState(1);
  const hydrated = useRef(false);
  const browsing =
    !query.trim() && !kind && !category && sort === defaultSort;

  const readUrl = useCallback(() => {
    const p = new URLSearchParams(window.location.search);
    const s = p.get("sort");
    const k = p.get("kind") ?? "";
    const c = p.get("category") ?? "";
    setQuery(p.get("q") ?? "");
    setKind(
      kindFilters?.some((f) => f.value === k) ? k : "",
    );
    setCategory(
      categoryFilters?.some((f) => f.value === c) ? c : "",
    );
    setSort(s && sorts.includes(s as SortKey) ? (s as SortKey) : defaultSort);
    const n = Number(p.get("page"));
    setPage(Number.isFinite(n) && n > 0 ? n : 1);
  }, [sorts, defaultSort, kindFilters, categoryFilters]);

  // State starts at the server defaults so the hydration render matches the
  // prerendered HTML exactly; URL params are applied one frame later.
  useEffect(() => {
    readUrl();
    hydrated.current = true;
    const onPop = () => readUrl();
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, [readUrl]);

  // Write state back to the URL. Typing replaces (so it can't spam history);
  // sort and page push (so Back undoes them).
  const lastQuery = useRef(query);
  useEffect(() => {
    if (!hydrated.current) return;
    const typing = lastQuery.current !== query;
    lastQuery.current = query;

    const write = () => {
      const p = new URLSearchParams();
      if (query) p.set("q", query);
      if (kind) p.set("kind", kind);
      if (category) p.set("category", category);
      if (sort !== defaultSort) p.set("sort", sort);
      if (!browsing && page > 1) p.set("page", String(page));
      const qs = p.toString();
      const url = `${window.location.pathname}${qs ? `?${qs}` : ""}`;
      if (url === `${window.location.pathname}${window.location.search}`) return;
      if (typing) window.history.replaceState(null, "", url);
      else window.history.pushState(null, "", url);
    };

    if (!typing) return write();
    const t = setTimeout(write, 200);
    return () => clearTimeout(t);
  }, [query, kind, category, sort, page, defaultSort, browsing]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let matched = items;
    if (kind) {
      matched = matched.filter((i) => "kind" in i && i.kind === kind);
    }
    if (category) {
      matched = matched.filter((i) => i.category === category);
    }
    if (q) {
      matched = matched.filter(
        (i) =>
          i.title.toLowerCase().includes(q) ||
          i.description.toLowerCase().includes(q) ||
          i.tags.some((t) => t.toLowerCase().includes(q)),
      );
    }
    return sortItems(matched, sort);
  }, [items, query, kind, category, sort]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const current = Math.min(browsing ? initialPage : page, totalPages);
  const linkPaging = browsing && basePath !== undefined;
  const visible = filtered.slice((current - 1) * pageSize, current * pageSize);
  const rangeStart = filtered.length === 0 ? 0 : (current - 1) * pageSize + 1;
  const rangeEnd = rangeStart + visible.length - 1;

  return (
    <div>
      {kindFilters && kindFilters.length > 1 && (
        <div
          className="mb-4 flex flex-wrap gap-2"
          role="group"
          aria-label="Filter by format"
        >
          <button
            type="button"
            onClick={() => {
              setKind("");
              setPage(1);
            }}
            aria-pressed={!kind}
            className={
              !kind
                ? "cursor-pointer rounded-md bg-primary px-3 py-1.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary-hover"
                : "cursor-pointer rounded-md bg-secondary px-3 py-1.5 text-sm text-secondary-foreground transition-colors hover:bg-secondary-hover"
            }
          >
            All ({items.length})
          </button>
          {kindFilters.map((f) => {
            const active = kind === f.value;
            return (
              <button
                key={f.value}
                type="button"
                onClick={() => {
                  setKind(active ? "" : f.value);
                  setPage(1);
                }}
                aria-pressed={active}
                className={
                  active
                    ? "cursor-pointer rounded-md bg-primary px-3 py-1.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary-hover"
                    : "cursor-pointer rounded-md bg-secondary px-3 py-1.5 text-sm text-secondary-foreground transition-colors hover:bg-secondary-hover"
                }
              >
                {f.label} ({f.count})
              </button>
            );
          })}
        </div>
      )}

      {categoryFilters && categoryFilters.length > 1 && (
        <div
          className="mb-6 flex flex-wrap gap-2"
          role="group"
          aria-label="Filter by topic area"
        >
          <button
            type="button"
            onClick={() => {
              setCategory("");
              setPage(1);
            }}
            aria-pressed={!category}
            className={
              !category
                ? "cursor-pointer rounded-md bg-primary px-3 py-1.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary-hover"
                : "cursor-pointer rounded-md bg-secondary px-3 py-1.5 text-sm text-secondary-foreground transition-colors hover:bg-secondary-hover"
            }
          >
            All topics
          </button>
          {categoryFilters.map((f) => {
            const active = category === f.value;
            return (
              <button
                key={f.value}
                type="button"
                onClick={() => {
                  setCategory(active ? "" : f.value);
                  setPage(1);
                }}
                aria-pressed={active}
                className={
                  active
                    ? "cursor-pointer rounded-md bg-primary px-3 py-1.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary-hover"
                    : "cursor-pointer rounded-md bg-secondary px-3 py-1.5 text-sm text-secondary-foreground transition-colors hover:bg-secondary-hover"
                }
              >
                {f.label} ({f.count})
              </button>
            );
          })}
        </div>
      )}

      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative w-full sm:max-w-sm">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Filter by name, description or tag"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(1);
            }}
            className="pl-9"
            aria-label="Filter list"
          />
        </div>

        {sorts.length > 1 && (
          <label className="flex items-center gap-2 text-sm text-muted-foreground sm:ml-auto">
            <span>Sort</span>
            <select
              value={sort}
              onChange={(e) => {
                setSort(e.target.value as SortKey);
                setPage(1);
              }}
              aria-label="Sort"
              className="h-10 rounded-md border border-input bg-card px-2 text-sm text-foreground"
            >
              {sorts.map((s) => (
                <option key={s} value={s}>
                  {SORT_LABELS[s]}
                </option>
              ))}
            </select>
          </label>
        )}
      </div>

      <p className="mb-4 text-sm text-muted-foreground" aria-live="polite">
        {filtered.length
          ? `Showing ${rangeStart}–${rangeEnd} of ${filtered.length} ${filtered.length === 1 ? "result" : "results"}`
          : "0 results"}
      </p>

      {filtered.length ? (
        <>
          <ContentGrid>
            {visible.map((item) => (
              <ContentCard key={item.href} item={item} showType={false} />
            ))}
          </ContentGrid>
          {totalPages > 1 && (
            <Pagination
              page={current}
              totalPages={totalPages}
              hrefFor={
                linkPaging ? (p) => listingPageHref(basePath, p) : undefined
              }
              onPageChange={(p) => {
                setPage(p);
                if (typeof window !== "undefined")
                  window.scrollTo({ top: 0, behavior: "smooth" });
              }}
            />
          )}
        </>
      ) : items.length === 0 ? (
        <EmptyState
          title="No reports published yet"
          description="Notable updates and weekly or monthly recaps appear here as soon as they clear primary-source verification."
          action={
            <Button asChild variant="outline">
              <Link href="/guides">Browse guides</Link>
            </Button>
          }
        />
      ) : (
        <EmptyState
          title={
            query.trim()
              ? `No matches for \u201C${query}\u201D`
              : "No matching items"
          }
          description={`Nothing in this list matches that filter. Clear it to see all ${items.length}, or search the whole site.`}
          action={
            <>
              <Button
                onClick={() => {
                  setQuery("");
                  setKind("");
                  setCategory("");
                  setPage(1);
                }}
              >
                Clear filters
              </Button>
              {query.trim() && (
                <Button asChild variant="outline">
                  <Link href={`/search?q=${encodeURIComponent(query)}`}>
                    Search everything
                  </Link>
                </Button>
              )}
            </>
          }
        />
      )}
    </div>
  );
}
