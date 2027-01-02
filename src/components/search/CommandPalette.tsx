"use client";

import { useDeferredValue, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Command } from "cmdk";
import * as Dialog from "@radix-ui/react-dialog";
import { Compass, CornerDownLeft, Search as SearchIcon } from "lucide-react";
import { useSearch } from "./useSearch";
import { audiences, contentTypeList } from "@/lib/content/registry";
import { cn, getColorClasses } from "@/lib/utils";
import type { SearchRecord } from "@/lib/content/types";

function Hint({ keys, label }: { keys: string; label: string }) {
  return (
    <span className="flex items-center gap-1.5">
      <kbd
        translate="no"
        className="rounded-md border border-border bg-card px-1.5 py-0.5 font-mono text-xs leading-none text-muted-foreground"
      >
        {keys}
      </kbd>
      <span>{label}</span>
    </span>
  );
}

export function CommandPalette({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean, opts?: { restoreFocus?: boolean }) => void;
}) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);
  const { ready, error, retry, search, searchTopics } = useSearch(open);
  const results = useMemo(
    () => (ready ? search(deferredQuery) : []),
    [ready, search, deferredQuery],
  );

  function go(href: string) {
    onOpenChange(false, { restoreFocus: false });
    setQuery("");
    router.push(href);
  }

  const byType = useMemo(
    () =>
      contentTypeList
        .map((def) => ({
          def,
          items: results.filter((r) => r.type === def.id),
        }))
        .filter((g) => g.items.length > 0),
    [results],
  );

  const q = deferredQuery.trim().toLowerCase();
  const roleHits = useMemo(
    () =>
      q
        ? audiences.filter(
            (a) => a.slug.includes(q) || a.label.toLowerCase().includes(q),
          )
        : [],
    [q],
  );
  const shortcuts = [
    ...roleHits.map(({ slug, label, description }) => ({
      href: `/for/${slug}`,
      label,
      description,
    })),
    ...searchTopics(deferredQuery).map((topic) => ({
      ...topic,
      description: "Topic collection",
    })),
  ];
  const hits = results.length + shortcuts.length;
  const noMatches = Boolean(deferredQuery) && ready && hits === 0;

  return (
    <Command.Dialog
      open={open}
      onOpenChange={onOpenChange}
      label="Search AgentsCamp"
      shouldFilter={false}
      overlayClassName="search-overlay-in fixed inset-0 z-50 bg-black/45 backdrop-blur-md"
      className="search-box-in floating-surface fixed inset-x-0 top-[11vh] z-50 mx-auto flex max-h-[78vh] w-[92vw] max-w-2xl flex-col overflow-hidden border border-border bg-popover text-popover-foreground shadow-modal"
    >
      <Dialog.Title className="sr-only">Search AgentsCamp</Dialog.Title>
      <Dialog.Description className="sr-only">
        Search guides, news, tools, glossary terms, and Claude Code installables.
      </Dialog.Description>

      <div className="flex items-center gap-3 border-b border-border px-4">
        <SearchIcon className="size-4 shrink-0 text-muted-foreground" aria-hidden />
        <Command.Input
          value={query}
          onValueChange={setQuery}
          placeholder="Search guides, news, tools, glossary, agents, skills, commands…"
          // unslop-anything-ignore focus-removed
          className="h-14 flex-1 bg-transparent text-base text-foreground outline-none placeholder:text-muted-foreground"
        />
        <kbd
          translate="no"
          className="hidden rounded-md border border-border bg-secondary px-1.5 py-0.5 font-mono text-xs leading-none text-muted-foreground sm:inline"
        >
          esc
        </kbd>
      </div>

      <Command.List className="min-h-0 flex-1 overflow-y-auto p-2">
        {error ? (
          <div className="px-4 py-12 text-center">
            <p className="text-lg font-semibold tracking-tight">Search didn’t load</p>
            <p className="mt-1.5 text-sm text-muted-foreground">
              Check your connection and try again.
            </p>
            <Command.Item
              value="__retry__"
              onSelect={retry}
              className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary-hover data-[selected=true]:bg-primary-hover"
            >
              Retry
              <CornerDownLeft className="size-3.5" aria-hidden />
            </Command.Item>
          </div>
        ) : (
          !query && (
            <div className="px-4 py-12 text-center text-sm text-muted-foreground">
              {ready
                ? "Type to search 1,100+ guides, tools, glossary terms, and Claude Code installables"
                : "Building search index…"}
            </div>
          )
        )}

        {shortcuts.length > 0 && (
          <Command.Group
            heading={
              <>
                <Compass className="size-3.5 text-primary" aria-hidden />
                <span>Start here</span>
              </>
            }
            className="mb-2 [&_[cmdk-group-heading]]:flex [&_[cmdk-group-heading]]:items-center [&_[cmdk-group-heading]]:gap-2 [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-[0.08em] [&_[cmdk-group-heading]]:text-muted-foreground"
          >
            {shortcuts.map(({ href, label, description }) => (
              <Command.Item
                key={href}
                value={href}
                onSelect={() => go(href)}
                className="group flex cursor-pointer items-center gap-3 rounded-md px-3 py-2 text-sm text-foreground data-[selected=true]:bg-secondary"
              >
                <Compass
                  className="size-4 shrink-0 text-primary"
                  aria-hidden
                />
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-medium">{label}</span>
                  <span className="block truncate text-xs text-muted-foreground">
                    {description}
                  </span>
                </span>
                <CornerDownLeft
                  className="size-3.5 shrink-0 text-muted-foreground opacity-0 transition-opacity group-data-[selected=true]:opacity-100"
                  aria-hidden
                />
              </Command.Item>
            ))}
          </Command.Group>
        )}

        {query && !ready && !error && (
          <div className="px-3 py-6 text-center text-sm text-muted-foreground">
            Building search index…
          </div>
        )}

        {noMatches && (
          <div className="px-4 py-12 text-center">
            <p className="text-lg font-semibold tracking-tight">
              No matches for “{query}”
            </p>
            <p className="mt-1.5 text-sm text-muted-foreground">
              Try a shorter word, or open the full search.
            </p>
            <Command.Item
              value={`search-all-${query}`}
              onSelect={() => go(`/search?q=${encodeURIComponent(query)}`)}
              className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary-hover data-[selected=true]:bg-primary-hover"
            >
              Open full search
              <CornerDownLeft className="size-3.5" aria-hidden />
            </Command.Item>
          </div>
        )}

        {byType.map(({ def, items }) => {
          const Icon = def.icon;
          const accent = getColorClasses(def.id);
          return (
            <Command.Group
              key={def.id}
              heading={
                <>
                  <Icon className={cn("size-3.5", accent.text)} aria-hidden />
                  <span>{def.label}</span>
                  <span className="ml-auto rounded-md bg-secondary px-1.5 font-mono text-xs tabular-nums text-muted-foreground">
                    {items.length}
                  </span>
                </>
              }
              className="mb-2 [&_[cmdk-group-heading]]:flex [&_[cmdk-group-heading]]:items-center [&_[cmdk-group-heading]]:gap-2 [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-[0.08em] [&_[cmdk-group-heading]]:text-muted-foreground"
            >
              {items.map((r: SearchRecord) => (
                <Command.Item
                  key={r.href}
                  value={r.href}
                  onSelect={() => go(r.href)}
                  className="group flex cursor-pointer items-center gap-3 rounded-md px-3 py-2 text-sm text-foreground data-[selected=true]:bg-secondary"
                >
                  <Icon
                    className={cn("size-4 shrink-0", accent.text)}
                    aria-hidden
                  />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-medium">{r.title}</span>
                    <span className="block truncate text-xs text-muted-foreground">
                      {r.description}
                    </span>
                  </span>
                  <CornerDownLeft
                    className="size-3.5 shrink-0 text-muted-foreground opacity-0 transition-opacity group-data-[selected=true]:opacity-100"
                    aria-hidden
                  />
                </Command.Item>
              ))}
            </Command.Group>
          );
        })}

        {query && !noMatches && (
          <Command.Item
            key="see-all"
            value="__see_all__"
            onSelect={() => go(`/search?q=${encodeURIComponent(query)}`)}
            className="group flex cursor-pointer items-center gap-2 rounded-md px-3 py-2.5 text-sm text-muted-foreground data-[selected=true]:bg-secondary data-[selected=true]:text-foreground"
          >
            <SearchIcon className="size-4 shrink-0" aria-hidden />
            <span className="truncate">
              See all results for &ldquo;{query}&rdquo;
            </span>
            <CornerDownLeft
              className="ml-auto size-3.5 shrink-0 opacity-0 transition-opacity group-data-[selected=true]:opacity-100"
              aria-hidden
            />
          </Command.Item>
        )}
      </Command.List>

      <div className="flex items-center justify-between border-t border-border bg-secondary px-4 py-2.5 text-xs text-muted-foreground">
        <span className="font-mono tabular-nums">
          {!query
            ? "Search AgentsCamp"
            : error
              ? "Search didn’t load"
              : !ready
                ? "Loading…"
                : `${hits} result${hits === 1 ? "" : "s"}`}
        </span>
        <span className="hidden items-center gap-3 sm:flex">
          <Hint keys="↑↓" label="navigate" />
          <Hint keys="↵" label="open" />
          <Hint keys="esc" label="close" />
        </span>
      </div>
    </Command.Dialog>
  );
}
