import Link from "next/link";
import { Clock, Wrench } from "lucide-react";
import type { CardItem } from "@/lib/content/card";
import { contentTypes } from "@/lib/content/registry";
import { getColorClasses, cn } from "@/lib/utils";
import { formatDate, titleCaseLabel } from "@/lib/format";
import { Badge } from "@/components/ui/badge";
import { Panel } from "@/components/ui/panel";
import { Eyebrow } from "@/components/ui/eyebrow";

function categoryLabel(item: CardItem): string | null {
  switch (item.type) {
    case "news":
      return item.kind === "weekly"
        ? "Weekly recap"
        : item.kind === "monthly"
          ? "Monthly recap"
          : titleCaseLabel(item.category);
    case "glossary":
      return null;
    default:
      return item.category ? titleCaseLabel(item.category) : null;
  }
}

function rightMeta(item: CardItem): string | null {
  if (item.type === "tool" && item.host) return item.host;
  if (item.type === "guide" && item.depth === "cornerstone") return "In-depth";
  return null;
}

function Footer({ item }: { item: CardItem }) {
  const meta = "font-mono text-xs font-medium tabular-nums text-muted-foreground";
  switch (item.type) {
    case "agent":
      return (
        <div className="flex items-center justify-between gap-2">
          <Badge variant="brand" className="lowercase">
            {item.model}
          </Badge>
          {item.tools && item.tools.length > 0 && (
            <span className={cn("inline-flex items-center gap-1", meta)}>
              <Wrench className="size-3" aria-hidden />
              {item.tools.length} {item.tools.length === 1 ? "tool" : "tools"}
            </span>
          )}
        </div>
      );
    case "skill":
      return (
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            {item.userInvocable && <Badge variant="subtle">invocable</Badge>}
            {item.multiFile && <Badge variant="subtle">multi-file</Badge>}
          </div>
          {item.version && <span className={meta}>v{item.version}</span>}
        </div>
      );
    case "guide":
      return (
        <div className={cn("flex flex-wrap items-center gap-x-2 gap-y-1", meta)}>
          <span className="inline-flex items-center gap-1">
            <Clock className="size-3" aria-hidden />
            {item.readingTime} min
          </span>
          {item.date && (
            <>
              <span aria-hidden>·</span>
              <span>{formatDate(item.date)}</span>
            </>
          )}
          {item.author && (
            <>
              <span aria-hidden>·</span>
              <span className="font-sans">{item.author}</span>
            </>
          )}
        </div>
      );
    case "tool": {
      const pricingVariant =
        item.pricing === "open-source" || item.pricing === "free"
          ? "brand"
          : item.pricing === "freemium"
            ? "subtle"
            : "outline";
      return (
        <div className="flex items-center justify-between gap-2">
          <Badge variant={pricingVariant} className="lowercase">
            {item.pricing.replace("-", " ")}
          </Badge>
          {item.license && (
            <span className={cn("truncate", meta)}>{item.license}</span>
          )}
        </div>
      );
    }
    case "command":
      return (
        <div className={cn("flex flex-wrap items-center gap-2", meta)}>
          <Badge variant="code">/{item.slug}</Badge>
          {item.argumentHint && (
            <span className="truncate">{item.argumentHint}</span>
          )}
        </div>
      );
    case "news":
      return (
        <div className={cn("flex flex-wrap items-center gap-x-2 gap-y-1", meta)}>
          {item.date && <span>{formatDate(item.date)}</span>}
          {item.date && <span aria-hidden>·</span>}
          <span className="inline-flex items-center gap-1">
            <Clock className="size-3" aria-hidden />
            {item.readingTime} min
          </span>
        </div>
      );
    case "glossary":
      return null;
  }
}

export function ContentCard({
  item,
  showType = true,
}: {
  item: CardItem;
  showType?: boolean;
}) {
  const def = contentTypes[item.type];
  const Icon = def.icon;
  const accent = getColorClasses(item.type);
  const category = categoryLabel(item);
  const rightTag = rightMeta(item);
  const footer = Footer({ item });

  return (
    <Panel
      variant="interactive"
      padding="md"
      className="group relative flex h-full flex-col has-[a:focus-visible]:ring-2 has-[a:focus-visible]:ring-ring has-[a:focus-visible]:ring-offset-2 has-[a:focus-visible]:ring-offset-background"
    >
      {(showType || category || rightTag) && (
        <div className="mb-3 flex items-center justify-between gap-2">
          <Eyebrow as="div" className="flex min-w-0 items-center gap-1.5">
            {showType ? (
              <>
                <Icon
                  className={cn("size-3.5 shrink-0", accent.text)}
                  aria-hidden
                />
                <span className="shrink-0">{def.singular}</span>
                {category && (
                  <>
                    <span aria-hidden>·</span>
                    <span className="truncate">{category}</span>
                  </>
                )}
              </>
            ) : (
              <span className="truncate">{category}</span>
            )}
          </Eyebrow>
          {rightTag && (
            <span
              className={cn(
                "shrink-0 font-mono text-xs",
                item.type === "guide"
                  ? "font-semibold uppercase tracking-[0.06em] text-primary"
                  : "font-medium text-muted-foreground",
              )}
            >
              {rightTag}
            </span>
          )}
        </div>
      )}

      <h3 className="text-base font-semibold leading-snug tracking-[-0.015em] text-foreground">
        <Link
          href={item.href}
          className="transition-colors before:absolute before:inset-0 focus-visible:outline-none group-hover:text-primary"
        >
          {item.title}
        </Link>
      </h3>
      <p className="mt-2 mb-4 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
        {item.description}
      </p>

      {footer && (
        <div className="mt-auto border-t border-border pt-3">{footer}</div>
      )}
    </Panel>
  );
}
