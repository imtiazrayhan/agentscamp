import { cn } from "@/lib/utils";

/**
 * Brand mark: terminal prompt chevron `>` landing on block cursor `▍`.
 * Pure crisp geometry — inherits `currentColor` (`text-primary`).
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="4 6 22 20"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M7 8.5 L15.5 16 L7 23.5"
        stroke="currentColor"
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect
        x="19"
        y="8.5"
        width="6"
        height="15"
        rx="0.8"
        fill="currentColor"
      />
    </svg>
  );
}

/** Mark + tight neo-grotesk wordmark — horizontal lockup used in chrome. */
export function Logo({
  className,
  markClassName,
}: {
  className?: string;
  markClassName?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 font-sans font-semibold tracking-[-0.03em] text-foreground",
        className,
      )}
    >
      <LogoMark
        className={cn("h-[1em] w-auto text-primary", markClassName)}
      />
      <span translate="no">agentscamp</span>
    </span>
  );
}
