import test from "node:test";
import assert from "node:assert/strict";
import { cloneElement, isValidElement, type ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import Page from "@/app/news/[slug]/page";
import { Markdown } from "@/components/content/Markdown";
import { NewsDetail } from "@/components/content/NewsDetail";
import { loaders, loadNews } from "@/lib/content/loaders";
import type { NewsItem } from "@/lib/content/types";

async function resolveServerElements(node: ReactNode): Promise<ReactNode> {
  if (Array.isArray(node)) {
    let changed = false;
    const next = await Promise.all(
      node.map(async (child: ReactNode) => {
        const resolved = await resolveServerElements(child);
        if (resolved !== child) changed = true;
        return resolved;
      }),
    );
    return changed ? next : (node as ReactNode[]);
  }
  if (!isValidElement(node)) {
    return node;
  }
  if (node.type === NewsDetail) {
    return resolveServerElements(
      NewsDetail(node.props as Parameters<typeof NewsDetail>[0]),
    );
  }
  if (node.type === Markdown) {
    return resolveServerElements(
      await Markdown(node.props as Parameters<typeof Markdown>[0]),
    );
  }
  const props = node.props as { children?: ReactNode };
  if (props.children === undefined) {
    return node;
  }
  const children = await resolveServerElements(props.children);
  if (children === props.children) {
    return node;
  }
  return Array.isArray(children)
    ? cloneElement(node, undefined, ...children)
    : cloneElement(node, undefined, children);
}

async function checkRecaps(
  item: NewsItem,
  {
    previous,
    next,
    relatedHref,
  }: { previous?: NewsItem; next?: NewsItem; relatedHref?: string },
) {
  const page = await Page({ params: Promise.resolve({ slug: item.slug }) });
  const html = renderToStaticMarkup(await resolveServerElements(page));
  const nav = html.match(
    /<nav\b[^>]*aria-label="Weekly recaps"[^>]*>([\s\S]*?)<\/nav>/,
  );

  if (relatedHref) {
    const related = html.match(
      /<h2\b[^>]*>Continue reading<\/h2>([\s\S]*?)<\/section>/,
    );
    assert.ok(related, `Missing related cards on ${item.href}`);
    assert.ok(related[1].includes(`href="${relatedHref}"`));
    if (previous) assert.ok(!related[1].includes(`href="${previous.href}"`));
    if (next) assert.ok(!related[1].includes(`href="${next.href}"`));
  }

  if (!previous && !next) {
    assert.equal(nav, null);
    assert.doesNotMatch(html, /Previous recap|Next recap/);
    return;
  }

  assert.ok(nav, `Missing recap navigation on ${item.href}`);
  const bodyHeading = html.indexOf('id="quick-hits"');
  assert.ok(
    bodyHeading !== -1 && nav.index !== undefined && bodyHeading < nav.index,
    `Expected recap navigation after the recap body on ${item.href}`,
  );

  const links = nav[1].match(/<a\b[^>]*>[\s\S]*?<\/a>/g) ?? [];
  assert.equal(links.length, [previous, next].filter(Boolean).length);
  for (const [label, rel, issue] of [
    ["Previous recap", "prev", previous],
    ["Next recap", "next", next],
  ] as const) {
    const link = links.find((anchor) => anchor.includes(label));
    if (!issue) {
      assert.equal(link, undefined);
      continue;
    }
    assert.ok(link, `Missing ${label} on ${item.href}`);
    assert.ok(link.includes(`href="${issue.href}"`));
    assert.ok(link.includes(`rel="${rel}"`));
    assert.ok(link.includes(renderToStaticMarkup(issue.title)));
  }
}

test("news detail links weekly issues by publication date", async (t) => {
  const news = loadNews();
  function report(slug: string) {
    const item = news.find((entry) => entry.slug === slug);
    assert.ok(item, `Missing news fixture: ${slug}`);
    return item;
  }

  const first = report("weekly-recap-2026-w50");
  const middle = report("weekly-recap-2026-w51");
  const last = report("weekly-recap-2026-w52");
  const update = report("2026-12-18-mistral-5-flash-nano-preview");
  const laterUpdate = report("2026-12-23-anthropic-resumable-messages-beta");

  // Keep the endpoints fixed as new issues ship and vary the loader order.
  t.mock.method(loaders, "news", () => [
    last,
    update,
    first,
    laterUpdate,
    middle,
  ]);

  await t.test("the middle issue skips updates on both sides", () =>
    checkRecaps(middle, {
      previous: first,
      next: last,
      relatedHref: update.href,
    }),
  );
  await t.test("the earliest issue only links forward", () =>
    checkRecaps(first, { next: middle }),
  );
  await t.test("the latest issue only links back", () =>
    checkRecaps(last, { previous: middle, relatedHref: laterUpdate.href }),
  );
  await t.test("daily updates have no recap navigation", () =>
    checkRecaps(update, { relatedHref: "/tools/vllm" }),
  );
});
