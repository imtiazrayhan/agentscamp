"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowRight, Search } from "lucide-react";
import { useSearch } from "./useSearch";
import { contentTypes, contentTypeList } from "@/lib/content/registry";
import type { ContentTypeId } from "@/lib/content/types";
import { ContentGrid } from "@/components/content/ContentGrid";
import { EmptyState } from "@/components/content/EmptyState";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Panel } from "@/components/ui/panel";
import { Button } from "@/components/ui/button";
import { cn, getColorClasses } from "@/lib/utils";

const SUGGESTIONS = [
  "Claude Code",
  "MCP",
  "API pricing",
  "RAG",
  "video",
  "code review",
];

const pillActive =
  "cursor-pointer rounded-full border border-foreground bg-foreground px-3 py-1.5 text-sm font-medium text-card transition-colors hover:bg-secondary-foreground";
const pillIdle =
  "cursor-pointer rounded-full border border-border bg-card px-3 py-1.5 text-sm text-secondary-foreground transition-colors hover:border-border-strong hover:text-foreground";

export function SearchResults() {
  const params = useSearchParams();
  const initial = params.get("q") ?? "";
  const [q, setQ] = useState(initial);
  const [typeFilter, setTypeFilter] = useState<ContentTypeId | "">("");
  const { ready, error, retry, search, searchTopics } = useSearch(true);
  const topicHits = searchTopics(q);

  useEffect(() => setQ(initial), [initial]);

  const results = useMemo(
    () => (ready ? search(q, 60) : []),
    [ready, search, q],
  );

  const countsByType = useMemo(() => {
    const map = new Map<ContentTypeId, number>();
    for (const r of results) {
      map.set(r.type, (map.get(r.type) ?? 0) + 1);
    }
    return map;
  }, [results]);

  const visible = useMemo(
    () =>
      typeFilter ? results.filter((r) => r.type === typeFilter) : results,
    [results, typeFilter],
  );

  const onChange = (value: string) => {
    setQ(value);
    setTypeFilter("");
    const url = value ? `/search?q=${encodeURIComponent(value)}` : "/search";
    window.history.replaceState(null, "", url);
  };

  return (
    <div>
      <Panel variant="recessed" padding="md" className="mb-8">
        <label className="group flex h-12 w-full max-w-2xl items-center gap-3 rounded-full border border-border bg-card px-4 text-base shadow-raised transition-colors hover:border-foreground focus-within:border-foreground">
          <Search className="size-4 shrink-0 text-muted-foreground transition-colors group-focus-within:text-primary" aria-hidden />
          <input
            type="search"
            value={q}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Search guides, news, tools, glossary, agents, skills, commands…"
            aria-label="Search AgentsCamp"
            autoFocus
            // unslop-anything-ignore focus-removed
            className="flex-1 bg-transparent outline-none placeholder:text-muted-foreground"
          />
        </label>

        {!q && (
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="font-mono text-xs text-muted-foreground">
              Try:
            </span>
            {SUGGESTIONS.map((term) => (
              <button
                key={term}
                type="button"
                onClick={() => onChange(term)}
                className="cursor-pointer rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-secondary-foreground transition-colors hover:border-foreground hover:text-foreground"
              >
                {term}
              </button>
            ))}
          </div>
        )}

        {results.length > 0 && (
          <div
            className="mt-4 flex flex-wrap gap-2 border-t border-border pt-4"
            role="group"
            aria-label="Filter results by type"
          >
            <button
              type="button"
              onClick={() => setTypeFilter("")}
              aria-pressed={!typeFilter}
              className={!typeFilter ? pillActive : pillIdle}
            >
              All{" "}
              <span className="ml-1 font-mono text-xs tabular-nums">
                {results.length}
              </span>
            </button>
            {contentTypeList
              .filter((def) => (countsByType.get(def.id) ?? 0) > 0)
              .map((def) => {
                const active = typeFilter === def.id;
                return (
                  <button
                    key={def.id}
                    type="button"
                    onClick={() => setTypeFilter(active ? "" : def.id)}
                    aria-pressed={active}
                    className={active ? pillActive : pillIdle}
                  >
                    {def.label}{" "}
                    <span className="ml-1 font-mono text-xs tabular-nums">
                      {countsByType.get(def.id)}
                    </span>
                  </button>
                );
              })}
          </div>
        )}
      </Panel>

      <div>
        {error && (
          <EmptyState
            title="Search didn’t load"
            description="Check your connection and try again."
            action={<Button onClick={retry}>Retry</Button>}
          />
        )}
        {!ready && !error && q && (
          <p className="font-mono text-xs text-muted-foreground">
            Loading search index…
          </p>
        )}
        {topicHits.length > 0 && (
          <nav aria-label="Topic collections" className="mb-8">
            <Eyebrow as="h2" className="mb-2">
              Topic collections
            </Eyebrow>
            <div className="flex flex-wrap gap-2">
              {topicHits.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 text-sm font-medium text-primary transition-colors hover:border-border-strong hover:text-foreground"
                >
                  {label}
                  <ArrowRight className="size-3.5 shrink-0" aria-hidden />
                </Link>
              ))}
            </div>
          </nav>
        )}
        {ready && q && results.length === 0 && topicHits.length === 0 && (
          <EmptyState
            title={`No results for \u201C${q}\u201D`}
            description="Try fewer or more general words. Every guide, news report, tool, glossary term, agent, skill and command is indexed."
            action={
              <>
                <Button asChild>
                  <Link href="/guides">Browse the guides</Link>
                </Button>
                <Button asChild variant="outline">
                  <Link href="/topics">Browse by topic</Link>
                </Button>
              </>
            }
          />
        )}
        {visible.length > 0 && (
          <ContentGrid>
            {visible.map((r) => {
              const def = contentTypes[r.type];
              const Icon = def.icon;
              const accent = getColorClasses(r.type);
              return (
                <Panel key={r.href} variant="interactive" padding="md" asChild>
                  <Link href={r.href} className="group flex h-full flex-col">
                    <Eyebrow as="div" className="mb-3 flex items-center gap-1.5">
                      <Icon
                        className={cn("size-3.5", accent.text)}
                        aria-hidden
                      />
                      {def.singular}
                    </Eyebrow>
                    <span className="font-semibold leading-snug tracking-tight text-foreground transition-colors group-hover:text-primary">
                      {r.title}
                    </span>
                    <span className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                      {r.description}
                    </span>
                  </Link>
                </Panel>
              );
            })}
          </ContentGrid>
        )}
      </div>
    </div>
  );
}
