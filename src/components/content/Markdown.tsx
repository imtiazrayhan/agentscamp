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
import { Children, Fragment, isValidElement } from "react";
import type { ComponentProps, ReactNode } from "react";
import { Pre } from "./Pre";
import { proseClasses } from "@/components/ui/prose";
import { HEADING_ALIASES } from "@/lib/heading-aliases";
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

type HastNode = { type?: string; tagName?: string; properties?: Record<string, unknown>; children?: HastNode[] };

/** Keeps links to a renamed heading's earlier ids working (heading-aliases.ts). */
const rehypeHeadingAliases = () => (tree: HastNode) => {
  for (const node of tree.children ?? []) {
    const old = HEADING_ALIASES[String(node.properties?.id)] ?? [];
    for (const id of old)
      node.children?.unshift({
        type: "element",
        tagName: "span",
        properties: { id, className: ["scroll-mt-24"] },
        children: [],
      });
  }
};

const markdownBase = unified()
  .use(remarkParse)
  .use(remarkGfm)
  .use(remarkAlert)
  .use(remarkRehype)
  .use(rehypeSlug)
  .use(rehypeAutolinkHeadings, {
    behavior: "wrap",
    properties: { className: ["heading-anchor"] },
  })
  .use(rehypeHeadingAliases)
  .use(rehypePrettyCode, {
    theme: "github-light-high-contrast",
    keepBackground: false,
    bypassInlineCode: true,
  })
  .freeze();

const baseComponents = {
  h1: (props: ComponentProps<"h1">) => <h2 {...props} />,
  a: Anchor,
  pre: Pre as unknown as (props: ComponentProps<"pre">) => ReactNode,
  table: Table,
};

const processor = markdownBase().use(rehypeReact, {
  Fragment: prod.Fragment,
  jsx: prod.jsx,
  jsxs: prod.jsxs,
  components: baseComponents,
} as Parameters<typeof rehypeReact>[0]);

function markFirstTable(node: HastNode): boolean {
  if (node.type === "element" && node.tagName === "table") {
    node.properties = { ...node.properties, "data-first-table": "true" };
    return true;
  }
  for (const child of node.children ?? []) {
    if (markFirstTable(child)) return true;
  }
  return false;
}

const rehypeMarkFirstTable = () => (tree: HastNode) => {
  markFirstTable(tree);
};

export async function Markdown({
  source,
  className,
  afterFirstTable,
}: {
  source: string;
  className?: string;
  /** Optional React node rendered immediately after the first Markdown table. */
  afterFirstTable?: ReactNode;
}) {
  const active = afterFirstTable
    ? markdownBase()
        .use(rehypeMarkFirstTable)
        .use(rehypeReact, {
          Fragment: prod.Fragment,
          jsx: prod.jsx,
          jsxs: prod.jsxs,
          components: {
            ...baseComponents,
            table: ({
              "data-first-table": first,
              ...props
            }: ComponentProps<"table"> & { "data-first-table"?: string }) =>
              first === "true" ? (
                <Fragment>
                  <Table {...props} />
                  <div className="not-prose -mt-4 mb-8">{afterFirstTable}</div>
                </Fragment>
              ) : (
                <Table {...props} />
              ),
          },
        } as Parameters<typeof rehypeReact>[0])
    : processor;
  const file = await active.process(source);
  return (
    <div className={cn(proseClasses, className)}>
      {file.result as ReactNode}
    </div>
  );
}
