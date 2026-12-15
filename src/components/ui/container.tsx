import { cn } from "@/lib/utils";

/**
 * The one page-width rule across nav, main, and footer. Wide enough for
 * balanced 3-column editorial grids and comfortable reading + sticky rail
 * layouts without stranding whitespace.
 */
export function Container({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn("mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8", className)}
    >
      {children}
    </div>
  );
}
