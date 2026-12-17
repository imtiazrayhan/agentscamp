"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { track } from "@/lib/analytics";
import { Section } from "@/components/sections/Section";

export interface RoleEntry {
  slug: string;
  label: string;
  description: string;
  count: number;
  /** Title of the role's first `startHere` item — far more orienting than a count. */
  firstStep?: string;
}

/**
 * Razor-sharp 3×3 Swiss hairline matrix (9 role paths, zero floating card soup).
 */
export function RoleStrip({
  roles,
  index,
}: {
  roles: RoleEntry[];
  index?: string;
}) {
  return (
    <Section
      index={index}
      title="Start where you are"
      description="Nine curated paths by role — each opens with what to read first."
      browseHref="/for"
      browseLabel="All roles"
      className="border-t-0"
    >
      <ul className="grid grid-cols-1 border-l border-t border-border sm:grid-cols-2 lg:grid-cols-3">
        {roles.map((r, i) => (
          <li key={r.slug} className="border-b border-r border-border">
            <Link
              href={`/for/${r.slug}`}
              onClick={() => track("role_select", { role: r.slug })}
              className="group flex h-full flex-col bg-card p-6 transition-colors hover:bg-secondary lg:p-8"
            >
              <div className="flex items-baseline justify-between gap-3">
                <span className="font-mono text-xs font-semibold tabular-nums text-primary">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="shrink-0 font-mono text-xs font-medium tabular-nums text-muted-foreground">
                  {r.count.toLocaleString("en-US")} items
                </span>
              </div>
              <span className="mt-3 text-lg font-semibold leading-snug tracking-[-0.02em] text-foreground transition-colors group-hover:text-primary">
                {r.label}
              </span>
              <span className="mb-6 mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                {r.description}
              </span>
              <span className="mt-auto flex items-start justify-between gap-3 border-t border-border pt-4 text-xs leading-snug text-muted-foreground">
                <span className="line-clamp-2">
                  {r.firstStep ? (
                    <>
                      Start:{" "}
                      <span className="font-medium text-foreground">
                        {r.firstStep}
                      </span>
                    </>
                  ) : (
                    <>{r.count.toLocaleString("en-US")} resources</>
                  )}
                </span>
                <ArrowRight
                  className="mt-0.5 size-3.5 shrink-0 text-primary transition-transform group-hover:translate-x-0.5"
                  aria-hidden
                />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}
