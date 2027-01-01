"use client";

import { isValidElement, useRef } from "react";
import { CopyButton } from "./CopyButton";
import { cn } from "@/lib/utils";

interface PreProps extends React.HTMLAttributes<HTMLPreElement> {
  "data-language"?: string;
}

export function Pre({
  className,
  children,
  "data-language": dataLanguage,
  ...props
}: PreProps) {
  const ref = useRef<HTMLPreElement>(null);
  const childLang = isValidElement<{ "data-language"?: string }>(children)
    ? children.props["data-language"]
    : undefined;
  const language = dataLanguage ?? childLang;

  return (
    <div
      translate="no"
      className="prose-code-block my-6 overflow-hidden rounded-lg border border-border bg-card"
    >
      <div className="flex items-center justify-between gap-2 border-b border-border bg-secondary px-4 py-2">
        <span className="font-mono text-xs uppercase tracking-[0.06em] text-muted-foreground">
          {language && language !== "plaintext" ? language : "code"}
        </span>
        <CopyButton
          label="Copy"
          copiedLabel="Copied"
          eventLabel="code_block"
          getText={() => ref.current?.textContent ?? ""}
          className="h-8 border-border bg-card px-2.5 text-xs shadow-none"
        />
      </div>
      <pre
        ref={ref}
        className={cn(
          "!my-0 !rounded-none !border-0 !bg-card overflow-x-auto p-4 text-sm leading-relaxed",
          className,
        )}
        {...props}
      >
        {children}
      </pre>
    </div>
  );
}
