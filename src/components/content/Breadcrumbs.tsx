import Link from "next/link";
import { ChevronRight } from "lucide-react";

export function Breadcrumbs({
  items,
}: {
  items: { label: string; href?: string }[];
}) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol className="flex flex-wrap items-center gap-1.5 font-mono text-xs font-medium text-muted-foreground">
        {items.map((item, i) => (
          <li key={i} className="flex items-center gap-1.5">
            {i > 0 && (
              <ChevronRight
                className="size-3 shrink-0 text-border-strong"
                aria-hidden
              />
            )}
            {item.href ? (
              <Link
                href={item.href}
                className="py-1 transition-colors hover:text-foreground"
              >
                {item.label}
              </Link>
            ) : (
              <span
                className="py-1 font-semibold text-foreground"
                aria-current="page"
              >
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
