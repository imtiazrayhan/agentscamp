import Link from "next/link";
import type { ContentItem } from "@/lib/content/types";
import { contentTypes } from "@/lib/content/registry";
import { getColorClasses, cn } from "@/lib/utils";
import { sectionHeading } from "@/components/ui/typography";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Panel } from "@/components/ui/panel";
import { ContentGrid } from "./ContentGrid";

export function RelatedItems({ items }: { items: ContentItem[] }) {
  if (!items.length) return null;
  const cols = items.length >= 3 && items.length % 3 === 0 ? 3 : 2;
  return (
    <section className="mt-16 border-t border-border pt-12">
      <h2 className={cn("mb-6", sectionHeading)}>Continue reading</h2>
      <ContentGrid cols={cols} asChild>
        <ul>
          {items.map((item) => {
            const accent = getColorClasses(item.type);
            const def = contentTypes[item.type];
            const Icon = def.icon;
            return (
              <li key={item.href}>
                <Panel variant="interactive" padding="md" asChild>
                  <Link href={item.href} className="group flex h-full flex-col">
                    <Eyebrow as="span" className="flex items-center gap-1.5">
                      <Icon
                        className={cn("size-3.5", accent.text)}
                        aria-hidden
                      />
                      {def.singular}
                    </Eyebrow>
                    <span className="mt-2 block text-base font-semibold leading-snug text-foreground transition-colors group-hover:text-primary">
                      {item.title}
                    </span>
                    <span className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                      {item.description}
                    </span>
                  </Link>
                </Panel>
              </li>
            );
          })}
        </ul>
      </ContentGrid>
    </section>
  );
}
