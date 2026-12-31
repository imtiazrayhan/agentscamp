import { strict as assert } from "node:assert";
import { test } from "node:test";
import { generateMetadata as guideCategoryMetadata } from "../src/app/guides/[category]/page";
import { generateMetadata as newsMetadata } from "../src/app/news/page";
import { metadata as homeMetadata } from "../src/app/page";
import { site } from "../src/lib/site";

test("the MCP guide archive advertises the guides feed and keeps its canonical", async () => {
  const { alternates } = await guideCategoryMetadata({
    params: Promise.resolve({ category: "mcp" }),
  });

  assert.equal(alternates?.canonical, "/guides/mcp");
  assert.equal(alternates?.types?.["application/rss+xml"], `${site.url}/guides/feed.xml`);
});

test("an unknown guide category has no metadata", async () => {
  const metadata = await guideCategoryMetadata({
    params: Promise.resolve({ category: "missing-category" }),
  });

  assert.deepEqual(metadata, {});
});

test("the homepage and news archive keep their respective feeds", () => {
  assert.equal(homeMetadata.alternates?.types?.["application/rss+xml"], `${site.url}/feed.xml`);
  assert.equal(newsMetadata().alternates?.types?.["application/rss+xml"], `${site.url}/news/feed.xml`);
});
