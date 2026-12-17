import { cn } from "@/lib/utils";
import { pageTitle } from "@/components/ui/typography";

/**
 * Unified editorial page title block across listings, collections, detail
 * pages, and standalone views. Stays a Server Component so page headings and
 * leads always ship in static HTML.
 */
export function PageHeader({
  eyebrow,
  title,
  lead,
  className,
  children,
}: {
  eyebrow?: React.ReactNode;
  title: React.ReactNode;
  lead?: React.ReactNode;
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <header className={cn("mb-8 border-b-2 border-foreground pb-6", className)}>
      {eyebrow && <div className="mb-3">{eyebrow}</div>}
      <h1 className={pageTitle}>{title}</h1>
      {lead && (
        <p className="measure mt-3 text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
          {lead}
        </p>
      )}
      {children}
    </header>
  );
}
