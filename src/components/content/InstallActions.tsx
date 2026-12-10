import { Download, ExternalLink, FileText, Github } from "lucide-react";
import type { ContentItem } from "@/lib/content/types";
import { contentTypes } from "@/lib/content/registry";
import { buildArtifact, artifactFilename, cliInstallCommand } from "@/lib/seo/artifact";
import { AgentExport } from "./AgentExport";
import { CopyButton } from "./CopyButton";
import { Button } from "@/components/ui/button";
import { externalLinkProps } from "@/lib/utils";

function downloadHref(content: string) {
  return `data:text/markdown;charset=utf-8,${encodeURIComponent(content)}`;
}

/** "View as Markdown" — the page's clean .md twin, handy for humans and LLMs/agents. */
function MarkdownLink({ item }: { item: ContentItem }) {
  return (
    <a
      href={`${item.href}.md`}
      rel="nofollow"
      className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
    >
      <FileText className="size-3.5" /> View as Markdown
    </a>
  );
}

export function InstallActions({ item }: { item: ContentItem }) {
  const def = contentTypes[item.type];

  if (item.type === "tool") {
    return (
      <div className="space-y-3">
        <div className="flex flex-wrap gap-2">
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
        </div>
        <MarkdownLink item={item} />
      </div>
    );
  }

  if (item.type === "guide" || item.type === "news") {
    return <MarkdownLink item={item} />;
  }

  const file = buildArtifact(item);
  if (!file) return null;
  const filename = artifactFilename(item);
  const cliCommand = cliInstallCommand(item);

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        <CopyButton
          text={file}
          variant="primary"
          label={`Copy ${def.singular.toLowerCase()} file`}
          copiedLabel="Copied!"
          eventLabel={`file:${item.type}`}
        />
        <Button asChild variant="outline">
          <a href={downloadHref(file)} download={filename.replace("/", "-")}>
            <Download className="size-4" /> Download
          </a>
        </Button>
      </div>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        {def.installPath && (
          <p className="text-xs text-muted-foreground">
            Install to{" "}
            <code className="rounded-md bg-secondary px-1 py-0.5 font-mono">
              {def.installPath.replace("<slug>", item.slug)}
            </code>
          </p>
        )}
        <MarkdownLink item={item} />
      </div>
      {item.type === "agent" && (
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
      )}
      {item.type === "skill" && item.multiFile && (
        <p className="text-xs text-muted-foreground">
          This skill references additional resource files — see its source for
          the full bundle.
        </p>
      )}
      {/* Secondary path: the npm CLI. */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs text-muted-foreground">or via CLI:</span>
        <code className="rounded-md bg-secondary px-3 py-2 font-mono text-xs text-foreground">
          {cliCommand}
        </code>
        <CopyButton
          text={cliCommand}
          iconOnly
          className="shrink-0"
          eventLabel={`cli:${item.type}`}
        />
      </div>
    </div>
  );
}
