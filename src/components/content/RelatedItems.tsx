import Link from "next/link";
import type { ContentItem } from "@/lib/content/types";
import { contentTypes } from "@/lib/content/registry";
import { getColorClasses, cn } from "@/lib/utils";
import { sectionHeading } from "@/components/ui/typography";
import { Eyebrow } from "@/components/ui/eyebrow";
import { ContentGrid } from "./ContentGrid";

export function RelatedItems({ items }: { items: ContentItem[] }) {
  if (!items.length) return null;
  return (
    <section className="mt-16">
      <h2 className={cn("mb-4", sectionHeading)}>Related</h2>
      <ContentGrid cols={2} asChild>
        <ul>
        {items.map((item) => {
          const accent = getColorClasses(item.type);
          const def = contentTypes[item.type];
          const Icon = def.icon;
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                className="block rounded-lg bg-secondary p-4 transition-colors hover:bg-secondary-hover"
              >
                <Eyebrow as="span" className="flex items-center gap-1.5">
                  <Icon className={cn("size-3.5", accent.text)} />
                  {def.singular}
                </Eyebrow>
                <span className="mt-1 block truncate font-medium">
                  {item.title}
                </span>
                <span className="line-clamp-2 text-sm text-muted-foreground">
                  {item.description}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </ContentGrid>
    </section>
  );
}
