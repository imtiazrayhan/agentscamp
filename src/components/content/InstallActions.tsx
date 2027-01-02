import Link from "next/link";
import { Download, ExternalLink, FileText, Github } from "lucide-react";
import type { ContentItem } from "@/lib/content/types";
import { contentTypes } from "@/lib/content/registry";
import {
  buildArtifact,
  artifactFilename,
  cliInstallCommand,
} from "@/lib/seo/artifact";
import { AgentExport } from "./AgentExport";
import { CopyButton } from "./CopyButton";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { externalLinkProps } from "@/lib/utils";

function downloadHref(content: string) {
  return `data:text/markdown;charset=utf-8,${encodeURIComponent(content)}`;
}

export function MarkdownLink({ item }: { item: ContentItem }) {
  return (
    <a
      href={`${item.href}.md`}
      rel="nofollow"
      className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground transition-colors hover:text-foreground"
    >
      <FileText className="size-3.5" aria-hidden /> View as Markdown
    </a>
  );
}

export function InstallActions({
  item,
  embedded = false,
}: {
  item: ContentItem;
  /** When embedded inside the ArtifactDetail workbench header, drop the outer card frame. */
  embedded?: boolean;
}) {
  const def = contentTypes[item.type];

  if (item.type === "tool") {
    return (
      <div className="flex flex-wrap items-center gap-3">
        <Button asChild>
          <a href={item.url} {...externalLinkProps(item.url)}>
            Visit website <ExternalLink className="size-4" />
          </a>
        </Button>
        {item.repo && (
          <Button asChild variant="outline">
            <a href={item.repo} {...externalLinkProps(item.repo)}>
              <Github className="size-4" /> Source
            </a>
          </Button>
        )}
        <MarkdownLink item={item} />
      </div>
    );
  }

  if (item.type === "guide" || item.type === "news" || item.type === "glossary") {
    return <MarkdownLink item={item} />;
  }

  const file = buildArtifact(item);
  if (!file) return null;
  const filename = artifactFilename(item);
  const cliCommand = cliInstallCommand(item);

  return (
    <div
      className={
        embedded
          ? "space-y-4"
          : "space-y-4 rounded-lg border border-border bg-card p-6 shadow-card"
      }
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Eyebrow className="text-primary">
          Install this {def.singular.toLowerCase()}
        </Eyebrow>
        <MarkdownLink item={item} />
      </div>

      <div className="flex flex-wrap gap-2">
        <CopyButton
          text={file}
          variant="primary"
          label={`Copy ${def.singular.toLowerCase()} file`}
          copiedLabel="Copied!"
          eventLabel={`file:${item.type}`}
          className="flex-1"
        />
        <Button asChild variant="outline">
          <a href={downloadHref(file)} download={filename.replace("/", "-")}>
            <Download className="size-4" /> Download
          </a>
        </Button>
      </div>

      {def.installPath && (
        <p className="text-xs text-muted-foreground">
          Personal installation (all your projects): save to{" "}
          <code className="rounded-md border border-border bg-card px-1.5 py-0.5 font-mono text-foreground">
            {def.installPath.replace("<slug>", item.slug)}
          </code>
        </p>
      )}

      <div className="space-y-1.5 border-t border-border pt-4">
        <span className="block font-mono text-xs text-muted-foreground">
          Or install via CLI
        </span>
        <div className="flex items-center gap-1 rounded-full border border-border bg-card py-1 pl-4 pr-1">
          <code
            translate="no"
            className="min-w-0 flex-1 truncate font-mono text-xs text-foreground"
          >
            <span className="select-none text-primary">$ </span>
            {cliCommand}
          </code>
          <CopyButton
            text={cliCommand}
            iconOnly
            className="shrink-0 border-0 bg-transparent shadow-none hover:bg-secondary"
            eventLabel={`cli:${item.type}`}
          />
        </div>
        <p className="text-xs text-muted-foreground">
          <code className="font-mono text-foreground">add</code> installs into
          the current project&apos;s{" "}
          <code className="font-mono text-foreground">.claude</code> directory.
          Add <code className="font-mono text-foreground">-g</code> to install
          into <code className="font-mono text-foreground">~/.claude</code> for
          all your projects.{" "}
          <Link
            href="/how-to-use#cli"
            className="font-medium text-foreground underline underline-offset-4 hover:text-primary"
          >
            CLI docs
          </Link>
        </p>
      </div>

      {item.type === "agent" && (
        <div className="border-t border-border pt-3">
          <AgentExport
            item={{
              slug: item.slug,
              href: item.href,
              title: item.title,
              description: item.description,
              body: item.body,
              tools: item.tools,
            }}
          />
        </div>
      )}

      {item.type === "skill" && item.multiFile && (
        <p className="text-xs text-muted-foreground">
          This skill references additional resource files — see its source for
          the full bundle.
        </p>
      )}
    </div>
  );
}
