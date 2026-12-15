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
 * Three balanced entry lanes for first-time visitors, arranged in a clean
 * symmetrical row on desktop so no link strands on an orphan line.
 */
export function TriageLinks({ lanes }: { lanes: TriageLane[] }) {
  return (
    <ul className="mt-6 grid grid-cols-1 gap-4 border-t border-border pt-4 text-sm sm:grid-cols-3">
      {lanes.map((lane) => (
        <li key={lane.id}>
          <Link
            href={lane.href}
            onClick={() => track("home_triage", { lane: lane.id })}
            className="group block"
          >
            <span className="block font-mono text-xs text-muted-foreground">
              {lane.question}
            </span>
            <span className="mt-0.5 inline-flex items-center gap-1 font-medium text-foreground underline decoration-border-strong underline-offset-4 transition-colors group-hover:text-primary group-hover:decoration-primary">
              {lane.label}
              <ArrowUpRight
                className="size-3.5 text-muted-foreground transition-colors group-hover:text-primary"
                aria-hidden
              />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
