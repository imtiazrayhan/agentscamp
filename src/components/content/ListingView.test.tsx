import test from "node:test";
import assert from "node:assert/strict";
import { renderToStaticMarkup } from "react-dom/server";
import type { CardItem } from "@/lib/content/card";
import { ListingView } from "./ListingView";

function withDefaultLocale<T>(locale: string, fn: () => T): T {
  const original = String.prototype.localeCompare;
  String.prototype.localeCompare = function (
    this: string,
    that: string,
    locales?: Intl.LocalesArgument,
    options?: Intl.CollatorOptions,
  ) {
    return original.call(
      this,
      that,
      (locales ?? locale) as string | string[],
      options,
    );
  } as typeof String.prototype.localeCompare;
  try {
    return fn();
  } finally {
    String.prototype.localeCompare = original;
  }
}

const TOOLS: CardItem[] = [
  {
    type: "tool",
    slug: "hugging-face",
    href: "/tools/hugging-face",
    title: "Hugging Face",
    description: "Open-source ML hub.",
    category: "mlops",
    tags: [],
    date: "2026-10-01",
    pricing: "freemium",
    host: "huggingface.co",
  },
  {
    type: "tool",
    slug: "claude",
    href: "/tools/claude",
    title: "Claude",
    description: "AI assistant.",
    category: "assistant",
    tags: [],
    date: "2026-10-01",
    pricing: "freemium",
    host: "claude.ai",
  },
  {
    type: "tool",
    slug: "chatgpt",
    href: "/tools/chatgpt",
    title: "ChatGPT",
    description: "Conversational AI.",
    category: "assistant",
    tags: [],
    date: "2026-10-01",
    pricing: "freemium",
    host: "chatgpt.com",
  },
];

const GUIDES: CardItem[] = [
  {
    type: "guide",
    slug: "hugging-face-guide",
    href: "/guides/data/hugging-face-guide",
    title: "Hugging Face Guide",
    description: "Using open weights.",
    category: "data",
    tags: [],
    date: "2026-12-20",
    readingTime: 6,
    depth: "standard",
  },
  {
    type: "guide",
    slug: "claude-guide",
    href: "/guides/data/claude-guide",
    title: "Claude Guide",
    description: "Using Claude.",
    category: "data",
    tags: [],
    date: "2026-12-20",
    readingTime: 6,
    depth: "standard",
  },
  {
    type: "guide",
    slug: "chatgpt-guide",
    href: "/guides/data/chatgpt-guide",
    title: "ChatGPT Guide",
    description: "Using ChatGPT.",
    category: "data",
    tags: [],
    date: "2026-12-20",
    readingTime: 6,
    depth: "standard",
  },
];

test("ListingView renders identical HTML across en-US and cs-CZ locales for title sort", () => {
  // Sanity check: Czech collates "Ch" after "H", so unpinned localeCompare diverges from en-US.
  assert.ok("ChatGPT".localeCompare("Hugging Face", "en-US") < 0);
  assert.ok("ChatGPT".localeCompare("Hugging Face", "cs-CZ") > 0);

  const render = () =>
    renderToStaticMarkup(
      <ListingView
        items={TOOLS}
        sorts={["title", "newest"]}
        defaultSort="title"
        basePath="/tools"
      />,
    );

  const enHtml = withDefaultLocale("en-US", render);
  const csHtml = withDefaultLocale("cs-CZ", render);

  assert.equal(csHtml, enHtml);
  assert.ok(enHtml.indexOf("ChatGPT") < enHtml.indexOf("Claude"));
  assert.ok(enHtml.indexOf("Claude") < enHtml.indexOf("Hugging Face"));
});

test("ListingView renders identical HTML across locales for newest and reading-time tie-breakers", () => {
  const renderNewest = () =>
    renderToStaticMarkup(
      <ListingView
        items={GUIDES}
        sorts={["newest", "title", "reading-time"]}
        defaultSort="newest"
        basePath="/guides"
      />,
    );

  assert.equal(
    withDefaultLocale("cs-CZ", renderNewest),
    withDefaultLocale("en-US", renderNewest),
  );

  const renderReadingTime = () =>
    renderToStaticMarkup(
      <ListingView
        items={GUIDES}
        sorts={["newest", "title", "reading-time"]}
        defaultSort="reading-time"
        basePath="/guides"
      />,
    );

  assert.equal(
    withDefaultLocale("cs-CZ", renderReadingTime),
    withDefaultLocale("en-US", renderReadingTime),
  );
});
