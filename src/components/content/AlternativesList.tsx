import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { GuideItem, ToolItem } from "@/lib/content/types";
import { titleCaseLabel } from "@/lib/format";
import { Badge } from "@/components/ui/badge";
import { Panel } from "@/components/ui/panel";
import { pricingBadgeVariant, pricingLabel } from "./AlternativesTable";
import { sectionHeading } from "@/components/ui/typography";

/**
 * Ranked per-alternative entries for a tool's alternatives page.
 */
export function AlternativesList({
  tool,
  items,
  guides,
  notes,
}: {
  tool: ToolItem;
  items: ToolItem[];
  guides: Map<string, GuideItem[]>;
  notes?: Record<string, string>;
}) {
  if (items.length === 0) return null;
  const free = items.filter(
    (t) => t.pricing === "free" || t.pricing === "open-source",
  );

  return (
    <div className="space-y-12">
      {free.length > 0 && free.length < items.length && (
        <section>
          <h2 className={sectionHeading}>
            Free and open-source alternatives to {tool.title}
          </h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {free.map((t) => (
              <li key={t.href}>
                <Link
                  href={t.href}
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 text-sm font-medium text-foreground transition-colors hover:border-foreground hover:text-primary"
                >
                  {t.title}
                  <Badge variant="brand" className="lowercase">
                    {pricingLabel(t.pricing)}
                  </Badge>
                  {t.deprecated && <Badge variant="outline">Deprecated</Badge>}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section>
        <h2 className={sectionHeading}>
          {tool.title} alternatives in detail
        </h2>
        <ol className="mt-6 space-y-4">
          {items.map((t, i) => (
            <li key={t.href}>
              <Panel variant="raised" padding="md">
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <h3 className="text-xl font-semibold tracking-[-0.02em] text-foreground sm:text-2xl">
                    <span className="mr-2 font-mono text-xs text-muted-foreground">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <Link
                      href={t.href}
                      className="transition-colors hover:text-primary hover:underline"
                    >
                      {t.title}
                    </Link>
                  </h3>
                  <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-muted-foreground">
                    {t.deprecated && (
                      <Badge variant="outline">Deprecated</Badge>
                    )}
                    <Badge variant={pricingBadgeVariant(t.pricing)} className="lowercase">
                      {pricingLabel(t.pricing)}
                    </Badge>
                    {t.license && <span>{t.license}</span>}
                    <span>{titleCaseLabel(t.category)}</span>
                  </div>
                </div>

                {t.os.length > 0 && (
                  <p className="mt-2 font-mono text-xs text-muted-foreground">
                    Platforms: {t.os.join(", ")}
                  </p>
                )}

                {notes?.[t.slug] && (
                  <p className="measure mt-3 rounded-md border border-border bg-secondary px-4 py-3 text-sm leading-relaxed text-foreground">
                    <span className="font-semibold">
                      Compared to {tool.title}:{" "}
                    </span>
                    {notes[t.slug]}
                  </p>
                )}

                <p className="measure mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {t.summary ?? t.description}
                </p>

                {guides.get(t.slug)?.map((g) => (
                  <p key={g.href} className="mt-3 text-sm">
                    <Link
                      href={g.href}
                      className="group inline-flex items-center gap-1 font-medium text-primary hover:underline"
                    >
                      <span>Read comparison: {g.title}</span>
                      <ArrowRight
                        className="size-3.5 transition-transform group-hover:translate-x-0.5"
                        aria-hidden
                      />
                    </Link>
                  </p>
                ))}
              </Panel>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
