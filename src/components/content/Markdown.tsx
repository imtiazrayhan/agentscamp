import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import { remarkAlert } from "remark-github-blockquote-alert";
import remarkRehype from "remark-rehype";
import rehypeSlug from "rehype-slug";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypePrettyCode from "rehype-pretty-code";
import rehypeReact from "rehype-react";
import * as prod from "react/jsx-runtime";
import { Children, isValidElement } from "react";
import type { ComponentProps, ReactNode } from "react";
import { Pre } from "./Pre";
import { proseClasses } from "@/components/ui/prose";
import { cn, externalLinkProps } from "@/lib/utils";

function Anchor({ href, children, ...props }: ComponentProps<"a">) {
  const ext =
    typeof href === "string" ? externalLinkProps(href, { vouch: true }) : {};
  return (
    <a href={href} {...props} {...ext}>
      {children}
    </a>
  );
}

function textOf(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join("");
  if (isValidElement<{ children?: ReactNode }>(node))
    return textOf(node.props.children);
  return "";
}

function columnNames(node: ReactNode): string[] {
  return Children.toArray(node).flatMap((child) => {
    if (!isValidElement<{ children?: ReactNode }>(child)) return [];
    if (child.type === "th") return [textOf(child.props.children).trim()];
    return columnNames(child.props.children);
  });
}

/**
 * Framed, keyboard-scrollable table container. Styled via `.prose-table-wrap`
 * in globals.css so wide comparison tables expand across the full desktop
 * article column with sticky first-column labels and clean horizontal scroll.
 */
function Table({ children, ...props }: ComponentProps<"table">) {
  const head = Children.toArray(children).filter(
    (c) => isValidElement(c) && c.type === "thead",
  );
  const columns = columnNames(head).filter(Boolean);
  return (
    <div
      role="region"
      aria-label={columns.length ? `Table: ${columns.join(", ")}` : "Table"}
      tabIndex={0}
      className="prose-table-wrap"
    >
      <table {...props}>{children}</table>
    </div>
  );
}

const processor = unified()
  .use(remarkParse)
  .use(remarkGfm)
  .use(remarkAlert)
  .use(remarkRehype)
  .use(rehypeSlug)
  .use(rehypeAutolinkHeadings, {
    behavior: "wrap",
    properties: { className: ["heading-anchor"] },
  })
  .use(rehypePrettyCode, {
    theme: "github-light-high-contrast",
    keepBackground: false,
    bypassInlineCode: true,
  })
  .use(rehypeReact, {
    Fragment: prod.Fragment,
    jsx: prod.jsx,
    jsxs: prod.jsxs,
    components: {
      h1: (props: ComponentProps<"h1">) => <h2 {...props} />,
      a: Anchor,
      pre: Pre as unknown as (props: ComponentProps<"pre">) => ReactNode,
      table: Table,
    },
  } as Parameters<typeof rehypeReact>[0]);

export async function Markdown({
  source,
  className,
}: {
  source: string;
  className?: string;
}) {
  const file = await processor.process(source);
  return (
    <div className={cn(proseClasses, className)}>
      {file.result as ReactNode}
    </div>
  );
}
