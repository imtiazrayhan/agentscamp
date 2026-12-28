"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ChevronDown, Search } from "lucide-react";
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
      return out.sort((a, b) => a.title.localeCompare(b.title, "en-US"));
    case "reading-time":
      return out.sort(
        (a, b) =>
          (("readingTime" in a && a.readingTime) || 0) -
            (("readingTime" in b && b.readingTime) || 0) ||
          a.title.localeCompare(b.title, "en-US"),
      );
    case "newest":
    default:
      return out.sort(
        (a, b) =>
          (b.updated ?? b.date ?? "").localeCompare(
            a.updated ?? a.date ?? "",
            "en-US",
          ) || a.title.localeCompare(b.title, "en-US"),
      );
  }
}

export interface FilterOption {
  value: string;
  label: string;
  count: number;
}

const pillActive =
  "cursor-pointer rounded-full border border-foreground bg-foreground px-3 py-1.5 text-sm font-medium text-card transition-colors hover:bg-secondary-foreground";
const pillIdle =
  "cursor-pointer rounded-full border border-border bg-card px-3 py-1.5 text-sm text-secondary-foreground transition-colors hover:border-border-strong hover:text-foreground";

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
  initialPage?: number;
  basePath?: string;
  kindFilters?: FilterOption[];
  categoryFilters?: FilterOption[];
}) {
  const [query, setQuery] = useState("");
  const [kind, setKind] = useState("");
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState<SortKey>(defaultSort);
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
    setKind(kindFilters?.some((f) => f.value === k) ? k : "");
    setCategory(categoryFilters?.some((f) => f.value === c) ? c : "");
    setSort(s && sorts.includes(s as SortKey) ? (s as SortKey) : defaultSort);
    const n = Number(p.get("page"));
    setPage(Number.isFinite(n) && n > 0 ? n : 1);
  }, [sorts, defaultSort, kindFilters, categoryFilters]);

  useEffect(() => {
    readUrl();
    hydrated.current = true;
    const onPop = () => readUrl();
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, [readUrl]);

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
          className="mb-3 flex flex-wrap gap-2"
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
            className={!kind ? pillActive : pillIdle}
          >
            All{" "}
            <span className="ml-1 font-mono text-xs tabular-nums">
              {items.length}
            </span>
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
                className={active ? pillActive : pillIdle}
              >
                {f.label}{" "}
                <span className="ml-1 font-mono text-xs tabular-nums">
                  {f.count}
                </span>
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
            className={!category ? pillActive : pillIdle}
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
                className={active ? pillActive : pillIdle}
              >
                {f.label}{" "}
                <span className="ml-1 font-mono text-xs tabular-nums">
                  {f.count}
                </span>
              </button>
            );
          })}
        </div>
      )}

      <div className="mb-6 flex flex-col gap-3 rounded-lg border border-border bg-secondary p-3 sm:flex-row sm:items-center sm:gap-4">
        <div className="relative w-full sm:max-w-sm">
          <Search
            className="absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden
          />
          <Input
            type="search"
            placeholder="Filter by name, description or tag"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(1);
            }}
            className="pl-8"
            aria-label="Filter list"
          />
        </div>

        <p
          className="font-mono text-xs tabular-nums text-muted-foreground sm:ml-auto"
          aria-live="polite"
        >
          {filtered.length
            ? `Showing ${rangeStart}–${rangeEnd} of ${filtered.length}`
            : "0 results"}
        </p>

        {sorts.length > 1 && (
          <label className="flex items-center gap-2 text-sm text-muted-foreground">
            <span className="font-mono text-xs">Sort</span>
            <span className="relative inline-flex items-center">
              <select
                value={sort}
                onChange={(e) => {
                  setSort(e.target.value as SortKey);
                  setPage(1);
                }}
                aria-label="Sort"
                className="h-10 cursor-pointer appearance-none rounded-md border border-input bg-card pl-3 pr-8 text-sm text-foreground shadow-card transition-colors hover:border-foreground"
              >
                {sorts.map((s) => (
                  <option key={s} value={s}>
                    {SORT_LABELS[s]}
                  </option>
                ))}
              </select>
              <ChevronDown
                className="pointer-events-none absolute right-2.5 size-4 text-muted-foreground"
                aria-hidden
              />
            </span>
          </label>
        )}
      </div>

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
