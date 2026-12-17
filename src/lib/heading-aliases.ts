/**
 * Earlier ids of headings that were renamed after people linked to them, keyed
 * by the heading's current id. Markdown.tsx renders each old id inside the
 * heading so those links still land on the section. Rename a heading listed
 * here and its key has to change too.
 */
export const HEADING_ALIASES: Record<string, string[]> = {
  "contextdev-single-key-search-scraping-and-strict-json-schema-extraction": [
    "contextdev-search-scraping-and-structured-json-on-one-key",
  ],
  "keenable-huge-free-tier-independent-index-and-freshness-timestamps": [
    "keenable-search-and-fetch-on-its-own-index",
  ],
  "string-built-for-bot-protected-pages-js-heavy-apps-and-google-serp-verticals":
    ["string-reading-bot-protected-pages-and-multi-engine-search"],
  "5-chatllm-one-subscription-across-gpt-claude-gemini-and-grok": [
    "chatllm-many-models-in-one-subscription",
  ],
  "seomonitor-verified-google-demand-instead-of-synthetic-prompt-guesses": [
    "seomonitor-keyword-derived-questions-weighted-by-google-demand",
  ],
};
