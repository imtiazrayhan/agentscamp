"use client";

import { track } from "@/lib/analytics";
import { externalLinkProps } from "@/lib/utils";
import { CopyButton } from "./CopyButton";

const btn =
  "inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:border-border-strong hover:bg-secondary hover:text-foreground";

/** Share links for an article — text labels only, no third-party scripts. */
export function ShareRow({
  url,
  title,
  contentType = "guide",
}: {
  url: string;
  title: string;
  contentType?: "guide" | "news";
}) {
  const u = encodeURIComponent(url);
  const links = [
    {
      method: "x",
      label: "Share on X",
      href: `https://x.com/intent/post?text=${encodeURIComponent(title)}&url=${u}`,
    },
    {
      method: "linkedin",
      label: "Share on LinkedIn",
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${u}`,
    },
  ];
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="font-mono text-xs text-muted-foreground">Share</span>
      {links.map((l) => (
        <a
          key={l.method}
          href={l.href}
          {...externalLinkProps(l.href)}
          onClick={() =>
            track("share", {
              method: l.method,
              content_type: contentType,
              item_id: url,
            })
          }
          className={btn}
        >
          {l.label}
        </a>
      ))}
      <CopyButton
        text={url}
        label="Copy link"
        copiedLabel="Link copied"
        eventLabel="share:copy_link"
      />
    </div>
  );
}
