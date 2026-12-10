import Link from "next/link";
import { Clock, Wrench, ExternalLink } from "lucide-react";
import type { CardItem } from "@/lib/content/card";
import { contentTypes } from "@/lib/content/registry";
import { getColorClasses, cn } from "@/lib/utils";
import { formatDate, titleCaseLabel } from "@/lib/format";
import { Badge } from "@/components/ui/badge";
import { Panel } from "@/components/ui/panel";
import { Eyebrow } from "@/components/ui/eyebrow";

function Footer({ item }: { item: CardItem }) {
  const meta = "text-xs text-muted-foreground";
  switch (item.type) {
    case "agent":
      return (
        <div className="flex items-center gap-2">
          <Badge variant="brand" className="lowercase">
            {item.model}
          </Badge>
          {item.tools && item.tools.length > 0 && (
            <span className={`inline-flex items-center gap-1 ${meta}`}>
              <Wrench className="size-3" />
              {item.tools.length}
            </span>
          )}
        </div>
      );
    case "skill":
      return (
        <div className="flex flex-wrap items-center gap-1.5">
          {item.userInvocable && <Badge variant="outline">invocable</Badge>}
          {item.multiFile && <Badge variant="outline">multi-file</Badge>}
          {item.version && <span className={meta}>v{item.version}</span>}
        </div>
      );
    case "guide":
      return (
        <div className={`inline-flex items-center gap-1.5 ${meta}`}>
          <Clock className="size-3" />
          {item.readingTime}m read
          {item.date && <span>· {formatDate(item.date)}</span>}
          {item.author && <span>· {item.author}</span>}
        </div>
      );
    case "tool":
      return (
        <div className="flex items-center gap-2">
          <Badge variant="brand" className="lowercase">
            {item.pricing.replace("-", " ")}
          </Badge>
          <span className={`inline-flex items-center gap-1 ${meta}`}>
            <ExternalLink className="size-3" />
            {item.category}
          </span>
        </div>
      );
    case "command":
      return (
        <div className={`inline-flex items-center gap-2 ${meta}`}>
          <Badge variant="code">/{item.slug}</Badge>
          {item.argumentHint && <span>{item.argumentHint}</span>}
        </div>
      );
    case "news": {
      const label =
        item.kind === "weekly"
          ? "Weekly recap"
          : item.kind === "monthly"
            ? "Monthly recap"
            : titleCaseLabel(item.category);
      return (
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="outline">{label}</Badge>
          <span className={`inline-flex items-center gap-1.5 ${meta}`}>
            {item.date && <span>{formatDate(item.date)}</span>}
            {item.date && <span>·</span>}
            <Clock className="size-3" />
            {item.readingTime}m read
          </span>
        </div>
      );
    }
  }
}

export function ContentCard({
  item,
  showType = true,
}: {
  item: CardItem;
  /** The type eyebrow only carries information on mixed-type grids. */
  showType?: boolean;
}) {
  const def = contentTypes[item.type];
  const Icon = def.icon;
  const accent = getColorClasses(item.type);
  const footer = Footer({ item });

  return (
    <Panel
      variant="interactive"
      padding="sm"
      className="group relative flex flex-col has-[a:focus-visible]:ring-2 has-[a:focus-visible]:ring-ring has-[a:focus-visible]:ring-offset-2 has-[a:focus-visible]:ring-offset-background"
    >
      {showType && (
        <Eyebrow as="div" className="mb-3 flex items-center gap-1.5">
          <Icon className={cn("size-3.5", accent.text)} />
          {def.singular}
        </Eyebrow>
      )}

      <h3 className="font-semibold leading-snug tracking-tight">
        <Link
          href={item.href}
          className="before:absolute before:inset-0 focus-visible:outline-none group-hover:text-primary"
        >
          {item.title}
        </Link>
      </h3>
      <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
        {item.description}
      </p>

      {footer && <div className="mt-auto pt-4">{footer}</div>}
    </Panel>
  );
}
