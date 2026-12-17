import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { contentTypes } from "@/lib/content/registry";
import type { ContentItem } from "@/lib/content/types";
import type { AudienceGroup } from "@/lib/seo/collections";
import { Section } from "@/components/sections/Section";
import { ContentGrid } from "./ContentGrid";
import { ContentCard } from "./ContentCard";
import { Panel } from "@/components/ui/panel";
import { Eyebrow } from "@/components/ui/eyebrow";
import { cn, getColorClasses } from "@/lib/utils";

/**
 * Role path curriculum (/for/<role>): a symmetrical numbered editorial track
 * (zero orphan cards regardless of step count), followed by grouped type grids.
 */
export function RolePath({
  startHere,
  groups,
}: {
  startHere: ContentItem[];
  groups: AudienceGroup[];
}) {
  return (
    <div className="space-y-4">
      {startHere.length > 0 && (
        <Section
          title="Start here"
          description="Read these in order — each step builds on the last."
          className="border-t-0 pt-0"
        >
          <Panel variant="raised" padding="none" className="overflow-hidden">
            <ol className="divide-y divide-border">
              {startHere.map((item, i) => {
                const def = contentTypes[item.type];
                const Icon = def.icon;
                const accent = getColorClasses(item.type);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="group flex items-start gap-4 p-6 transition-colors hover:bg-secondary sm:items-center sm:gap-6"
                    >
                      <span className="w-10 shrink-0 font-mono text-2xl font-semibold tabular-nums leading-none text-primary">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="min-w-0 flex-1">
                        <Eyebrow
                          as="span"
                          className="inline-flex items-center gap-1.5"
                        >
                          <Icon
                            className={cn("size-3.5", accent.text)}
                            aria-hidden
                          />
                          {def.singular}
                        </Eyebrow>
                        <span className="mt-1 block text-base font-semibold leading-snug text-foreground transition-colors group-hover:text-primary sm:text-lg">
                          {item.title}
                        </span>
                        <span className="mt-1 line-clamp-2 block text-sm leading-relaxed text-muted-foreground">
                          {item.seoDescription ?? item.description}
                        </span>
                      </span>
                      <ArrowRight
                        className="mt-1 size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary sm:mt-0"
                        aria-hidden
                      />
                    </Link>
                  </li>
                );
              })}
            </ol>
          </Panel>
        </Section>
      )}

      {groups.map(({ def, items, total }) => (
        <Section
          key={def.id}
          title={def.label}
          count={total}
          description={def.tagline}
          browseHref={def.basePath}
          browseLabel={`All ${def.label.toLowerCase()}`}
        >
          <ContentGrid>
            {items.map((item) => (
              <ContentCard key={item.href} item={item} showType={false} />
            ))}
          </ContentGrid>
        </Section>
      ))}
    </div>
  );
}
