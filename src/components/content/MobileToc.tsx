import type { TocItem } from "@/lib/toc";

export function MobileToc({ items }: { items: TocItem[] }) {
  if (items.length < 2) return null;

  return (
    <details className="mb-6 rounded-lg border border-border bg-secondary lg:hidden">
      <summary className="cursor-pointer select-none px-4 py-3 font-mono text-xs font-medium text-foreground">
        On this page ({items.length})
      </summary>
      <ol className="border-t border-border px-4 py-3 text-sm">
        {items.map((i) => (
          <li key={i.id} style={{ paddingLeft: i.depth === 3 ? 12 : 0 }}>
            <a
              href={`#${i.id}`}
              className="block py-1.5 text-muted-foreground transition-colors hover:text-primary"
            >
              {i.text}
            </a>
          </li>
        ))}
      </ol>
    </details>
  );
}
