"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Panel } from "@/components/ui/panel";
import { EmptyState } from "./EmptyState";
import { Button } from "@/components/ui/button";

export interface GlossaryEntry {
  slug: string;
  href: string;
  title: string;
  description: string;
}

/**
 * Interactive A–Z field-guide glossary index. Renders every term in static SSR
 * HTML while organizing each letter into a single hairline-ruled reference
 * sheet rather than 150+ repetitive boxed cards.
 */
export function GlossaryDirectory({ items }: { items: GlossaryEntry[] }) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q),
    );
  }, [items, query]);

  const { letters, groups } = useMemo(() => {
    const map = new Map<string, GlossaryEntry[]>();
    for (const item of filtered) {
      const letter = item.title[0]?.toUpperCase() ?? "#";
      const list = map.get(letter) ?? [];
      list.push(item);
      map.set(letter, list);
    }
    return { letters: [...map.keys()].sort(), groups: map };
  }, [filtered]);

  return (
    <div>
      <div className="mb-8 rounded-lg border border-border bg-secondary p-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:max-w-sm">
            <Search
              className="absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden
            />
            <Input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={`Filter ${items.length} terms…`}
              aria-label="Filter glossary terms"
              className="pl-8"
            />
          </div>
          <p
            className="font-mono text-xs tabular-nums text-muted-foreground"
            aria-live="polite"
          >
            {filtered.length === items.length
              ? `${items.length} terms`
              : `${filtered.length} of ${items.length} terms`}
          </p>
        </div>

        {letters.length > 0 && (
          <nav
            aria-label="Jump to letter"
            className="mt-4 flex flex-wrap gap-1.5 border-t border-border pt-4"
          >
            {letters.map((l) => (
              <a
                key={l}
                href={`#${l}`}
                className="inline-flex size-9 items-center justify-center rounded-md border border-border bg-card font-mono text-xs font-semibold text-foreground transition-colors hover:border-foreground hover:bg-foreground hover:text-card"
              >
                {l}
              </a>
            ))}
          </nav>
        )}
      </div>

      {letters.length === 0 ? (
        <EmptyState
          title={`No glossary terms match “${query}”`}
          description="Try a shorter word or clear the filter to browse every term A–Z."
          action={<Button onClick={() => setQuery("")}>Clear filter</Button>}
        />
      ) : (
        <div className="space-y-12">
          {letters.map((l) => {
            const list = groups.get(l) ?? [];
            return (
              <section
                key={l}
                id={l}
                aria-label={`Terms starting with ${l}`}
                className="scroll-mt-24"
              >
                <div className="mb-3 flex items-baseline justify-between border-t-2 border-foreground pt-4">
                  <h2 className="text-2xl font-semibold tracking-[-0.025em] text-primary sm:text-3xl">
                    {l}
                  </h2>
                  <span className="font-mono text-xs tabular-nums text-muted-foreground">
                    {list.length} {list.length === 1 ? "term" : "terms"}
                  </span>
                </div>

                <Panel
                  variant="raised"
                  padding="none"
                  className="overflow-hidden"
                >
                  <ul className="grid grid-cols-1 divide-y divide-border md:grid-cols-2">
                    {list.map((item, idx) => (
                      <li
                        key={item.slug}
                        className={
                          idx % 2 === 1 ? "md:border-l md:border-border" : ""
                        }
                      >
                        <Link
                          href={item.href}
                          className="group flex h-full items-start justify-between gap-4 p-4 transition-colors hover:bg-secondary sm:p-6"
                        >
                          <div className="min-w-0">
                            <span className="block text-base font-semibold leading-snug text-foreground transition-colors group-hover:text-primary">
                              {item.title}
                            </span>
                            <span className="mt-1 line-clamp-2 block text-sm leading-relaxed text-muted-foreground">
                              {item.description}
                            </span>
                          </div>
                          <ArrowUpRight
                            className="mt-1 size-4 shrink-0 text-border-strong transition-colors group-hover:text-primary"
                            aria-hidden
                          />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </Panel>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
