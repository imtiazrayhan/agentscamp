"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { track } from "@/lib/analytics";

export interface TriageLane {
  id: string;
  question: string;
  label: string;
  href: string;
}

/**
 * Three hairline-ruled Swiss index rows beneath the hero search pill so
 * first-time visitors orient immediately without competing boxed cards.
 */
export function TriageLinks({ lanes }: { lanes: TriageLane[] }) {
  return (
    <ul className="mt-8 divide-y divide-border border-y border-border text-sm">
      {lanes.map((lane, i) => (
        <li key={lane.id}>
          <Link
            href={lane.href}
            onClick={() => track("home_triage", { lane: lane.id })}
            className="group flex items-center justify-between gap-4 py-3 transition-colors"
          >
            <span className="flex min-w-0 items-baseline gap-3">
              <span className="shrink-0 font-mono text-xs font-semibold tabular-nums text-primary">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="min-w-0 truncate">
                <span className="font-mono text-xs font-medium text-muted-foreground">
                  {lane.question}
                </span>
                <span className="ml-2 font-semibold text-foreground transition-colors group-hover:text-primary">
                  {lane.label}
                </span>
              </span>
            </span>
            <ArrowUpRight
              className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
              aria-hidden
            />
          </Link>
        </li>
      ))}
    </ul>
  );
}
