import Link from "next/link";
import { formatDate, pageDates } from "@/lib/format";

/**
 * The guide byline. Previously the author rendered as a grey outline Badge next
 * to a reading-time Badge — but the site's E-E-A-T rests on a named author, and
 * `authorNode()` in lib/seo/jsonld.ts emits a Person with url /about#who-writes-this.
 * This makes the visible byline and the structured data agree.
 */
export function ArticleMeta({
  author,
  date,
  updated,
  reviewed,
  readingTime,
  cornerstone = false,
  badge,
}: {
  author?: string;
  date?: string;
  updated?: string;
  reviewed?: string;
  readingTime: number;
  cornerstone?: boolean;
  badge?: string;
}) {
  const dates = pageDates({ date, updated, reviewed });
  const items: React.ReactNode[] = [];
  if (author)
    items.push(
      <>
        By{" "}
        <Link
          href="/about#who-writes-this"
          className="font-medium text-foreground hover:underline"
        >
          {author}
        </Link>
      </>,
    );
  if (dates.date)
    items.push(
      <>
        {dates.label}{" "}
        <time dateTime={dates.date}>{formatDate(dates.date)}</time>
      </>,
    );
  if (dates.reviewed)
    items.push(
      <>
        Reviewed{" "}
        <time dateTime={dates.reviewed}>{formatDate(dates.reviewed)}</time>
      </>,
    );
  items.push(<>{readingTime} min read</>);
  if (badge) items.push(<span className="text-foreground">{badge}</span>);
  else if (cornerstone)
    items.push(<span className="text-foreground">In-depth guide</span>);

  // Each separator travels with the item after it, so a wrapped line on a
  // phone never ends on a dangling "·".
  return (
    <p className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted-foreground">
      {items.map((item, i) => (
        <span key={i} className="whitespace-nowrap">
          {i > 0 && (
            <span aria-hidden className="mr-2">
              ·
            </span>
          )}
          {item}
        </span>
      ))}
    </p>
  );
}
