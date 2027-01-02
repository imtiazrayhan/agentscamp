import test from "node:test";
import assert from "node:assert/strict";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { CollectionFilterGrid } from "@/components/content/CollectionFilterGrid";
import { buildSearchRecords } from "@/lib/content";
import { toCard } from "@/lib/content/card";
import { topicCollection } from "@/lib/seo/collections";
import { matchTopics } from "./topics";

const populated = new Set(["multimodal-ai", "mcp"]);
const voice = {
  href: "/topics/multimodal-ai",
  label: "Voice & Multimodal",
};

test("a topic label links to its collection even when it differs from the slug", () => {
  assert.deepEqual(matchTopics("Voice & Multimodal", populated), [voice]);
  assert.deepEqual(matchTopics("  VOICE  ", populated), [voice]);
});

test("slug matches use the registered label and appear once when both fields match", () => {
  assert.deepEqual(matchTopics("MULTIMODAL-AI", populated), [voice]);
  assert.deepEqual(matchTopics("multimodal", populated), [voice]);
  assert.deepEqual(matchTopics("mcp", populated), [
    { href: "/topics/mcp", label: "MCP" },
  ]);
});

test("registered topics without resources have no collection links", () => {
  assert.deepEqual(matchTopics("Voice & Multimodal", new Set(["mcp"])), []);
  assert.deepEqual(matchTopics("multimodal-ai", new Set<string>()), []);
});

test("blank, unrelated and unregistered queries have no collection links", () => {
  assert.deepEqual(matchTopics("   ", populated), []);
  assert.deepEqual(matchTopics("Voice Cloning", populated), []);
  assert.deepEqual(matchTopics("unregistered", new Set(["unregistered"])), []);
});

test("the published search records lead to a collection with Voice Cloning under Glossary", () => {
  const published = new Set(buildSearchRecords().flatMap((r) => r.topics));
  assert.deepEqual(matchTopics("Voice & Multimodal", published), [voice]);
  assert.deepEqual(matchTopics("zzz-no-such-topic", published), []);

  const collection = topicCollection("multimodal-ai");
  assert.ok(collection);
  const cards = collection.items.map(toCard);
  assert.ok(
    cards.some(
      (c) => c.type === "glossary" && c.href === "/glossary/voice-cloning",
    ),
  );

  const html = renderToStaticMarkup(
    createElement(CollectionFilterGrid, { items: cards, mixedTypes: true }),
  );
  assert.match(html, /<button[^>]*>Glossary\b/);
  assert.ok(html.includes('href="/glossary/voice-cloning"'));
});
