"use client";

import { useEffect, useState } from "react";
import type { TocItem } from "@/lib/toc";
import { cn } from "@/lib/utils";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Panel } from "@/components/ui/panel";

export function Toc({ items }: { items: TocItem[] }) {
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const headings = items
      .map((i) => document.getElementById(i.id))
      .filter(Boolean) as HTMLElement[];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(e.target.id);
        }
      },
      { rootMargin: "0px 0px -75% 0px", threshold: 0 },
    );
    headings.forEach((h) => observer.observe(h));
    return () => observer.disconnect();
  }, [items]);

  if (items.length < 2) return null;

  return (
    <Panel variant="raised" padding="md" asChild>
      <nav aria-label="On this page" className="text-sm">
        <Eyebrow className="mb-3 text-foreground">On this page</Eyebrow>
        <ul className="space-y-1 border-l border-border">
          {items.map((i) => (
            <li key={i.id} style={{ paddingLeft: i.depth === 3 ? 14 : 0 }}>
              <a
                href={`#${i.id}`}
                aria-current={active === i.id ? "location" : undefined}
                className={cn(
                  "-ml-px block border-l-2 border-transparent py-1 pl-3 text-xs leading-snug text-muted-foreground transition-colors hover:text-foreground",
                  active === i.id && "border-primary font-medium text-primary",
                )}
              >
                {i.text}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </Panel>
  );
}
