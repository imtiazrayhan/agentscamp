import { cn } from "@/lib/utils";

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
    <header className={cn("mb-8", className)}>
      {eyebrow && <div className="mb-3">{eyebrow}</div>}
      <h1 className="font-serif text-3xl font-medium leading-[1.12] tracking-[-0.02em] text-foreground sm:text-4xl lg:text-5xl">
        {title}
      </h1>
      {lead && (
        <p className="measure mt-3 text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
          {lead}
        </p>
      )}
      {children}
    </header>
  );
}
