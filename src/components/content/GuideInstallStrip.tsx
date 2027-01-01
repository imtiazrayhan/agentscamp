import Link from "next/link";
import { Terminal } from "lucide-react";
import { Panel } from "@/components/ui/panel";
import { Eyebrow } from "@/components/ui/eyebrow";
import { CopyButton } from "./CopyButton";
import { cliInstallCommand } from "@/lib/seo/artifact";
import { contentTypes } from "@/lib/content/registry";
import type { ContentItem } from "@/lib/content/types";

const VISIBLE_LIMIT = 4;

function InstallRow({ item }: { item: ContentItem }) {
  const cmd = cliInstallCommand(item);
  const typeLabel = contentTypes[item.type].singular;
  return (
    <li className="flex flex-wrap items-center justify-between gap-2 py-3 first:pt-0 last:pb-0">
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline gap-2">
          <Link
            href={item.href}
            className="truncate text-sm font-medium text-foreground underline-offset-4 hover:text-primary hover:underline"
          >
            {item.title}
          </Link>
          <span className="shrink-0 font-mono text-xs text-muted-foreground">
            {typeLabel}
          </span>
        </div>
        <code
          translate="no"
          className="mt-0.5 block truncate font-mono text-xs text-muted-foreground"
        >
          {cmd}
        </code>
      </div>
      <CopyButton
        text={cmd}
        label="Copy CLI"
        copiedLabel="Copied"
        eventLabel={`guide_cli:${item.type}`}
      />
    </li>
  );
}

export function GuideInstallStrip({ items }: { items: ContentItem[] }) {
  if (!items.length) return null;

  const visible = items.slice(0, VISIBLE_LIMIT);
  const rest = items.slice(VISIBLE_LIMIT);
  const bundleCmd = items.map(cliInstallCommand).join("\n");

  return (
    <Panel variant="raised" padding="md" className="mb-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3">
        <div className="flex items-center gap-2">
          <Terminal className="size-4 text-primary" aria-hidden />
          <Eyebrow className="text-primary">Install from this guide</Eyebrow>
        </div>
        {items.length > 1 && (
          <CopyButton
            text={bundleCmd}
            label={`Copy all (${items.length})`}
            copiedLabel="Copied all"
            eventLabel="guide_cli:bundle"
          />
        )}
      </div>

      <ul className="divide-y divide-border">
        {visible.map((it) => (
          <InstallRow key={it.href} item={it} />
        ))}
      </ul>

      {rest.length > 0 && (
        <details className="mt-3 border-t border-border pt-3">
          <summary className="cursor-pointer select-none text-xs font-medium text-primary hover:underline">
            Show {rest.length} more installable{rest.length === 1 ? "" : "s"} in
            this guide
          </summary>
          <ul className="mt-3 divide-y divide-border">
            {rest.map((it) => (
              <InstallRow key={it.href} item={it} />
            ))}
          </ul>
        </details>
      )}

      <p className="mt-4 border-t border-border pt-3 text-xs text-muted-foreground">
        Installs into <code className="font-mono text-foreground">.claude/</code>{" "}
        (pass <code className="font-mono text-foreground">-g</code> for user
        scope).{" "}
        <Link
          href="/how-to-use#cli"
          className="font-medium text-foreground underline underline-offset-4 hover:text-primary"
        >
          CLI docs
        </Link>
      </p>
    </Panel>
  );
}
