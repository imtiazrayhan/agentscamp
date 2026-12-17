import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { sectionHeading } from "@/components/ui/typography";

interface SectionProps {
  /** Optional Swiss editorial index (e.g. "01", "02") displayed beside the chapter rule. */
  index?: string;
  title: string;
  description?: string;
  count?: number;
  browseHref?: string;
  browseLabel?: string;
  children: React.ReactNode;
  className?: string;
}

export function Section({
  index,
  title,
  description,
  count,
  browseHref,
  browseLabel = "Browse all",
  children,
  className,
}: SectionProps) {
  return (
    <section
      className={cn("border-t-2 border-foreground py-12 lg:py-16", className)}
    >
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-border pb-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:gap-6">
          {index && (
            <span className="shrink-0 font-mono text-xs font-semibold uppercase tracking-[0.1em] tabular-nums text-primary">
              No. {index}
            </span>
          )}
          <div>
            <h2 className={cn("flex items-baseline gap-3", sectionHeading)}>
              <span>{title}</span>
              {count !== undefined && (
                <span className="font-mono text-sm font-medium tabular-nums text-muted-foreground">
                  {count.toLocaleString("en-US")}
                </span>
              )}
            </h2>
            {description && (
              <p className="measure mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {description}
              </p>
            )}
          </div>
        </div>
        {browseHref && (
          <Link
            href={browseHref}
            className="group inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-[0.08em] text-foreground transition-colors hover:text-primary"
          >
            <span>{browseLabel}</span>
            <ArrowRight
              className="size-3.5 text-primary transition-transform group-hover:translate-x-0.5"
              aria-hidden
            />
          </Link>
        )}
      </div>
      {children}
    </section>
  );
}
