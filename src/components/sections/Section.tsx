import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { sectionHeading } from "@/components/ui/typography";

interface SectionProps {
  title: string;
  description?: string;
  count?: number;
  browseHref?: string;
  browseLabel?: string;
  children: React.ReactNode;
  className?: string;
}

export function Section({
  title,
  description,
  count,
  browseHref,
  browseLabel = "Browse all",
  children,
  className,
}: SectionProps) {
  return (
    <section className={cn("py-12", className)}>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b border-border pb-4">
        <div>
          <h2 className={cn("flex items-baseline gap-3", sectionHeading)}>
            <span>{title}</span>
            {count !== undefined && (
              <span className="font-mono text-sm font-normal tabular-nums text-muted-foreground">
                {count.toLocaleString("en-US")}
              </span>
            )}
          </h2>
          {description && (
            <p className="mt-1.5 text-sm text-muted-foreground sm:text-base">
              {description}
            </p>
          )}
        </div>
        {browseHref && (
          <Link
            href={browseHref}
            className="group inline-flex items-center gap-1.5 text-sm font-medium text-primary transition-colors hover:text-primary-hover"
          >
            <span>{browseLabel}</span>
            <ArrowRight
              className="size-4 transition-transform group-hover:translate-x-0.5"
              aria-hidden
            />
          </Link>
        )}
      </div>
      {children}
    </section>
  );
}
