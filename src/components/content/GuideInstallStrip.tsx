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
    <li className="flex flex-wrap items-center justify-between gap-2 py-2 first:pt-0 last:pb-0">
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline gap-2">
          <Link
            href={item.href}
            className="truncate text-sm font-medium text-foreground underline-offset-4 hover:text-primary hover:underline"
          >
            {item.title}
          </Link>
          <span className="shrink-0 text-xs text-muted-foreground">
            {typeLabel}
          </span>
        </div>
        <code className="mt-0.5 block truncate font-mono text-xs text-muted-foreground">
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

/**
 * Inline one-click CLI install strip for guides that recommend AgentsCamp
 * skills, agents, or commands. Surfaces install commands early in the article
 * (where readers actually are) without repeating raw markdown across guides.
 */
export function GuideInstallStrip({ items }: { items: ContentItem[] }) {
  if (!items.length) return null;

  const visible = items.slice(0, VISIBLE_LIMIT);
  const rest = items.slice(VISIBLE_LIMIT);
  const bundleCmd = items.map(cliInstallCommand).join("\n");

  return (
    <Panel variant="recessed" className="mb-6">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Terminal className="size-4 text-primary" aria-hidden />
          <Eyebrow>Install from this guide</Eyebrow>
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

      <ul className="divide-y divide-border/70">
        {visible.map((it) => (
          <InstallRow key={it.href} item={it} />
        ))}
      </ul>

      {rest.length > 0 && (
        <details className="mt-3 border-t border-border/70 pt-2.5">
          <summary className="cursor-pointer select-none text-xs font-medium text-primary hover:underline">
            Show {rest.length} more installable{rest.length === 1 ? "" : "s"} in
            this guide
          </summary>
          <ul className="mt-2 divide-y divide-border/70">
            {rest.map((it) => (
              <InstallRow key={it.href} item={it} />
            ))}
          </ul>
        </details>
      )}

      <p className="mt-3 text-xs text-muted-foreground">
        Installs into <code className="font-mono">.claude/</code> (pass{" "}
        <code className="font-mono">-g</code> for user scope).{" "}
        <Link
          href="/how-to-use#cli"
          className="text-foreground underline underline-offset-4 hover:text-primary"
        >
          CLI docs
        </Link>
      </p>
    </Panel>
  );
}
