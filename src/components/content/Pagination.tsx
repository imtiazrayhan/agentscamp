"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

function pageWindow(page: number, total: number): (number | "…")[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const out: (number | "…")[] = [1];
  const start = Math.max(2, page - 1);
  const end = Math.min(total - 1, page + 1);
  if (start > 2) out.push("…");
  for (let p = start; p <= end; p++) out.push(p);
  if (end < total - 1) out.push("…");
  out.push(total);
  return out;
}

export function Pagination({
  page,
  totalPages,
  onPageChange,
  hrefFor,
}: {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  hrefFor?: (page: number) => string;
}) {
  if (totalPages <= 1) return null;
  const pages = pageWindow(page, totalPages);
  const buttonProps = (p: number, disabled = false) =>
    hrefFor && !disabled
      ? { asChild: true as const }
      : { onClick: () => onPageChange(p), disabled };
  const inner = (p: number, children: ReactNode, disabled = false) =>
    hrefFor && !disabled ? (
      <Link href={hrefFor(p)}>{children}</Link>
    ) : (
      children
    );

  return (
    <nav
      aria-label="Pagination"
      className="mt-12 flex flex-wrap items-center justify-center gap-2"
    >
      <Button
        variant="outline"
        size="sm"
        {...buttonProps(page - 1, page <= 1)}
        aria-label="Previous page"
      >
        {inner(
          page - 1,
          <>
            <ChevronLeft />
            <span className="sr-only sm:not-sr-only">Previous</span>
          </>,
          page <= 1,
        )}
      </Button>

      <ul className="flex flex-wrap items-center justify-center gap-1">
        {pages.map((p, i) =>
          p === "…" ? (
            <li
              key={`gap-${i}`}
              className="px-2 font-mono text-sm text-muted-foreground"
              aria-hidden="true"
            >
              …
            </li>
          ) : (
            <li key={p}>
              <Button
                variant={p === page ? "default" : "ghost"}
                size="icon"
                className={cn(
                  "size-9 font-mono text-xs tabular-nums",
                  p === page && "pointer-events-none",
                )}
                aria-label={`Page ${p}`}
                aria-current={p === page ? "page" : undefined}
                {...buttonProps(p)}
              >
                {inner(p, p)}
              </Button>
            </li>
          ),
        )}
      </ul>

      <Button
        variant="outline"
        size="sm"
        {...buttonProps(page + 1, page >= totalPages)}
        aria-label="Next page"
      >
        {inner(
          page + 1,
          <>
            <span className="sr-only sm:not-sr-only">Next</span>
            <ChevronRight />
          </>,
          page >= totalPages,
        )}
      </Button>
    </nav>
  );
}
