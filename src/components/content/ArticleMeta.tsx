import Link from "next/link";
import { formatDate, pageDates } from "@/lib/format";

export function ArticleMeta({
  author,
  date,
  updated,
  reviewed,
  readingTime,
  actions,
}: {
  author?: string;
  date?: string;
  updated?: string;
  reviewed?: string;
  readingTime: number;
  cornerstone?: boolean;
  badge?: string;
  actions?: React.ReactNode;
}) {
  const dates = pageDates({ date, updated, reviewed });
  const initials = author
    ? author
        .split(/\s+/)
        .map((w) => w[0])
        .join("")
        .slice(0, 2)
    : null;

  const items: React.ReactNode[] = [];
  if (author)
    items.push(
      <span className="inline-flex items-center gap-2">
        {initials && (
          <span
            aria-hidden
            className="inline-flex size-6 shrink-0 items-center justify-center rounded-full border border-foreground bg-foreground font-mono text-xs font-medium text-card"
          >
            {initials}
          </span>
        )}
        <span>
          By{" "}
          <Link
            href="/about#who-writes-this"
            className="font-medium text-foreground underline decoration-border-strong underline-offset-4 transition-colors hover:text-primary hover:decoration-primary"
          >
            {author}
          </Link>
        </span>
      </span>,
    );
  if (dates.date)
    items.push(
      <>
        {dates.label}{" "}
        <time dateTime={dates.date} className="font-mono text-xs">
          {formatDate(dates.date)}
        </time>
      </>,
    );
  if (dates.reviewed)
    items.push(
      <>
        Reviewed{" "}
        <time dateTime={dates.reviewed} className="font-mono text-xs">
          {formatDate(dates.reviewed)}
        </time>
      </>,
    );
  items.push(
    <span className="font-mono text-xs tabular-nums">
      {readingTime} min read
    </span>,
  );

  return (
    <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-4 text-sm font-medium text-muted-foreground">
      <div className="overflow-hidden">
        <div className="-ml-4 flex flex-wrap items-center gap-y-2">
          {items.map((item, i) => (
            <span
              key={i}
              className="relative whitespace-nowrap pl-4 before:absolute before:left-1.5 before:text-border-strong before:content-['·']"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
      {actions && (
        <div className="flex flex-wrap items-center gap-3">{actions}</div>
      )}
    </div>
  );
}
