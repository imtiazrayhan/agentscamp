"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { track } from "@/lib/analytics";
import { Section } from "@/components/sections/Section";
import { Panel } from "@/components/ui/panel";
import { ContentGrid } from "@/components/content/ContentGrid";

export interface RoleEntry {
  slug: string;
  label: string;
  description: string;
  count: number;
  /** Title of the role's first `startHere` item — far more orienting than a count. */
  firstStep?: string;
}

/**
 * Symmetrical 3×3 role directory (9 paths, zero orphan tiles).
 */
export function RoleStrip({ roles }: { roles: RoleEntry[] }) {
  return (
    <Section
      title="Start where you are"
      description="Nine curated paths by role — each opens with what to read first."
      browseHref="/for"
      browseLabel="All roles"
    >
      <ContentGrid asChild>
        <ul>
          {roles.map((r) => (
            <li key={r.slug}>
              <Panel variant="interactive" padding="md" asChild>
                <Link
                  href={`/for/${r.slug}`}
                  onClick={() => track("role_select", { role: r.slug })}
                  className="group flex h-full flex-col"
                >
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="text-base font-semibold leading-snug text-foreground transition-colors group-hover:text-primary">
                      {r.label}
                    </span>
                    <span className="shrink-0 font-mono text-xs tabular-nums text-muted-foreground">
                      {r.count.toLocaleString("en-US")}
                    </span>
                  </div>
                  <span className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                    {r.description}
                  </span>
                  <span className="mt-auto flex items-start justify-between gap-2 border-t border-border pt-3 text-xs leading-snug text-muted-foreground">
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
              </Panel>
            </li>
          ))}
        </ul>
      </ContentGrid>
    </Section>
  );
}
