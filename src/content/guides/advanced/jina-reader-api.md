---
title: "Jina Reader API: r.jina.ai and s.jina.ai Headers, Benchmarks, and Limits"
seoTitle: "Jina Reader API Guide: r.jina.ai Headers, Benchmarks, Limits"
description: "Live r.jina.ai & s.jina.ai latency and token benchmarks, the 6 headers that cut bills 60%+, SPA pitfalls, full reference, MCP setup, and Docker self-hosting."
author: "Imtiaz Rayhan"
date: "2026-09-11"
updated: "2026-12-15"
reviewed: "2026-12-15"
depth: "cornerstone"
color: "green"
topics: ["ai-agents-systems"]
audience: ["ai-engineers", "developers"]
tags: ["jina-reader", "web-data", "web-scraping", "markdown", "api", "mcp"]
keywords: ["jina reader api", "r.jina.ai", "s.jina.ai/search", "x-respond-with r.jina.ai", "x-target-selector r.jina.ai", "jina reader local", "s.jina.ai/search example", "jina ai reader url reader"]
summary: "Prepend https://r.jina.ai/ to any URL to fetch LLM-ready Markdown, then control cost and latency with request headers. In our live tests, X-Engine: direct cut fetch times 3x–8x on static pages (but returned empty HTTP 200 bodies on a JS SPA), while selector scoping plus X-Retain-Links: text cut Wikipedia token bills by 62%. Keyless Reader allows 20 RPM; s.jina.ai requires a key."
keyTakeaways:
  - "r.jina.ai works keyless at 20 RPM and returns x-usage-tokens and x-ratelimit-remaining on every response; s.jina.ai returns HTTP 401 without a key and bills a 10,000-token minimum per search."
  - "On static pages, X-Engine: direct returned byte-identical output 2.8x–8.1x faster than default (614 ms vs 4,949 ms on an AgentsCamp guide), but returned HTTP 200 with zero tokens on a client-rendered SPA—always guard empty responses."
  - "Skip X-Respond-With: markdown unless you want site chrome: on Wikipedia, markdown billed 26,808 tokens vs 8,414 on default content mode and 3,201 when scoped with selectors and X-Retain-Links: text (-88%)."
  - "Use X-Retain-Links: text instead of X-Retain-Links: none—none strips the anchor words along with URLs and breaks sentences."
  - "X-Token-Budget rejects oversized pages with HTTP 409 (BudgetExceededError), but only after rendering the page—it protects token spend, not latency."
  - "For Claude Code MCP, always filter https://mcp.jina.ai/v1?include_tags=search,read to avoid loading unused tool schemas, and watch the 25k-token truncation limit on PDFs."
howtoSteps:
  - name: "Fetch a page keyless and inspect response headers"
    text: "Run curl -i 'https://r.jina.ai/https://example.com'. Check x-usage-tokens and x-ratelimit-remaining in the HTTP headers to meter cost and backoff directly from your client."
  - name: "Cut token bills with selector scoping and link stripping"
    text: "Keep the default content mode (not X-Respond-With: markdown), add X-Target-Selector and X-Remove-Selector for known layouts, set X-Retain-Images: none, and use X-Retain-Links: text so anchor text survives without URLs."
  - name: "Use X-Engine: direct with an empty-body fallback"
    text: "Send X-Engine: direct on static docs and news pages for 3x–8x lower latency, then retry with X-Engine: browser whenever x-usage-tokens is 0 or the markdown body is suspiciously thin."
  - name: "Handle SPAs, hash routes, and PDFs cleanly"
    text: "POST the URL in the request body for #/ hash routes, use X-Engine: browser for client-rendered apps, and cap long PDFs with X-Page or X-Max-Tokens so a 30-page paper does not blow your context budget."
  - name: "Add a key for production limits and s.jina.ai search"
    text: "Send Authorization: Bearer <JINA_API_KEY> to move from 20 RPM to 500 RPM on Reader and unlock s.jina.ai (100 RPM, starting from 10,000 tokens per search)."
  - name: "Wire a trimmed MCP endpoint into Claude Code"
    text: "Run claude mcp add -s user --transport http jina 'https://mcp.jina.ai/v1?include_tags=search,read' with your bearer header so you only pay context tokens for the tools you actually call."
  - name: "Self-host the Apache-2.0 container when you outgrow hosted limits"
    text: "Run docker run --rm -p 3000:8081 ghcr.io/jina-ai/reader:oss for stateless local extraction; note that ReaderLM-v2 and jina-vlm weights remain CC-BY-NC 4.0 and require Jina On-Prem for commercial self-hosting."
faq:
  - q: "How do I use r.jina.ai?"
    a: "Prefix any URL with https://r.jina.ai/—for example curl 'https://r.jina.ai/https://example.com'. It returns plain-text Markdown headed by Title and URL Source lines, plus x-usage-tokens and x-ratelimit-remaining headers. Send Accept: application/json for structured JSON or X-Respond-With: frontmatter for YAML-headed Markdown."
  - q: "What is the difference between X-Respond-With: content and X-Respond-With: markdown?"
    a: "content (the default) runs readability filtering to isolate the main article; markdown converts the entire DOM including navbars, sidebars, and language menus. In our live test on Wikipedia's Model Context Protocol page, markdown returned 26,808 billed tokens compared to 8,414 for default content—more than 3x the cost for mostly chrome."
  - q: "Does X-Engine: direct work on every website?"
    a: "No. On server-rendered pages (SSG guides, Wikipedia), X-Engine: direct returned identical Markdown 2.8x–8.1x faster than default. On a client-rendered SPA (petstore.swagger.io), however, X-Engine: direct returned HTTP 200 with an empty Markdown body and x-usage-tokens: 0—with no error status. Always check body length or x-usage-tokens before trusting a direct fetch."
  - q: "Should I use X-Retain-Links: none or X-Retain-Links: text?"
    a: "Use X-Retain-Links: text in almost every LLM pipeline. X-Retain-Links: none removes both the URL and the visible anchor words, leaving broken sentences wherever prose contains inline links. text drops only the URLs while keeping the sentence readable."
  - q: "Does s.jina.ai need an API key?"
    a: "Yes. Calling https://s.jina.ai/ without an Authorization: Bearer header returns HTTP 401 (AuthenticationRequiredError) immediately. As of December 2026, a free or standard paid key allows 100 RPM on s.jina.ai, billed at a fixed baseline starting from 10,000 tokens per request."
  - q: "Can I run Jina Reader locally?"
    a: "Yes. The open-source Apache-2.0 branch ships as ghcr.io/jina-ai/reader:oss and runs stateless on port 8081 (HTTP/1.1) or 8080 (h2c) with no built-in cache or rate limit. The hosted MongoDB storage layer is excluded, and ReaderLM-v2 / jina-vlm weights carry a CC-BY-NC 4.0 license (commercial self-hosting requires Jina On-Prem via Elastic)."
  - q: "Is the Jina Reader API still maintained after the Elastic acquisition?"
    a: "Yes. Elastic completed its acquisition of Jina AI on October 9, 2025. Endpoints, request headers, and API keys continue unchanged, while contracts, data-processing terms, and Jina On-Prem sales run through Elastic (excluding entities or jurisdictions under U.S. export controls)."
sources:
  - title: "jina-ai/reader README"
    url: "https://github.com/jina-ai/reader/blob/main/README.md"
    publisher: "Jina AI"
  - title: "Reader cookbooks"
    url: "https://github.com/jina-ai/reader/blob/main/cookbooks.md"
    publisher: "Jina AI"
  - title: "Jina Reader API reference (OpenAPI)"
    url: "https://r.jina.ai/docs"
    publisher: "Jina AI"
  - title: "Jina Reader"
    url: "https://jina.ai/reader"
    publisher: "Jina AI"
  - title: "Jina AI API guide"
    url: "https://docs.jina.ai/"
    publisher: "Jina AI"
  - title: "Jina AI Remote MCP Server"
    url: "https://github.com/jina-ai/MCP"
    publisher: "Jina AI"
  - title: "Elastic Completes Acquisition of Jina AI"
    url: "https://ir.elastic.co/News--Events/news/news-details/2025/Elastic-Completes-Acquisition-of-Jina-AI-a-Leader-in-Frontier-Models-for-Multimodal-and-Multilingual-Search/default.aspx"
    publisher: "Elastic"
  - title: "Jina AI contact sales and acquisition FAQ"
    url: "https://jina.ai/contact-sales"
    publisher: "Jina AI"
related: ["tool:jina-reader", "guide:web-data-for-ai-agents", "guide:best-web-search-apis-for-ai-agents-2026", "guide:mcp-server-token-overhead-benchmark", "tool:firecrawl", "tool:exa", "tool:tavily", "guide:claude-code-mcp-setup", "skill:web-research-pipeline"]
---

The [Jina Reader](/tools/jina-reader) API is the fastest way to turn an arbitrary web page or PDF into clean text for an LLM: prepend `https://r.jina.ai/` to any URL and Markdown comes back over plain HTTP, with zero SDK setup. Its sibling `s.jina.ai` runs a web search and pipes each result through Reader, though it requires an API key and carries a 10,000-token minimum per query.

The official docs list more than 40 request headers, which makes Reader look more complicated than it is—and hides a few traps that only show up when you run real traffic through it. We ran live, uncached probes against `r.jina.ai` and `s.jina.ai` across static guides, Wikipedia, a client-rendered Swagger SPA, and a 33-page arXiv PDF in December 2026. Below are the actual latency and token numbers, the six headers that meaningfully change your bill or speed, the quiet failure modes to guard against, and the full header reference when you need an obscure flag.

## Quickstart and what comes back on the wire

You do not need an account to test `r.jina.ai`. Include `-i` on your first call so you can see the metering headers alongside the body:

```bash
curl -i 'https://r.jina.ai/https://example.com'
```

On a live call, `r.jina.ai` responds with `Content-Type: text/plain; charset=utf-8` (unless you request JSON or `frontmatter`), a short `Title:` / `URL Source:` / `Published Time:` header block, and then `Markdown Content:`. Three response headers do the real operational work:

```text
x-usage-tokens: 341
x-ratelimit-limit: 20, 20;w=60
x-ratelimit-remaining: 19
```

Read `x-usage-tokens` directly in your client rather than estimating tokens client-side—that is the exact figure deducted from your Jina token pool.

If a target URL uses hash routing (`https://app.example.com/#/docs/auth`), do not put it in the GET path: HTTP clients strip everything after `#` before the request ever leaves your machine. POST the URL in the body instead:

```bash
curl -X POST 'https://r.jina.ai/' -d 'url=https://example.com/#/route'
```

## Live latency and token benchmarks across real page types

Most guides copy the header list without measuring what the headers actually do to wall-clock time and `x-usage-tokens`. We probed four real targets on December 15, 2026 with `X-No-Cache: true` so every number reflects a fresh fetch rather than a warm cache hit:

| Target & header setup | HTTP | Latency | Output size | Billed `x-usage-tokens` | What actually happened |
| --- | ---: | ---: | ---: | ---: | --- |
| **AgentsCamp guide** · default (`content`) | 200 | 4,949 ms | 22,127 B | 5,990 | Clean article + TOC links |
| **AgentsCamp guide** · `X-Engine: direct` | 200 | **614 ms** | 22,127 B | 5,990 | **8.1× faster**, byte-identical output |
| **AgentsCamp guide** · `X-Engine: browser` | 200 | 3,105 ms | 22,127 B | 5,990 | Identical output to direct |
| **AgentsCamp guide** · `X-Respond-With: frontmatter` | 200 | 3,712 ms | 22,289 B | 5,990 | Returns `text/markdown` + YAML frontmatter, same cost |
| **AgentsCamp guide** · `Accept: application/json` *(scoped)* | 200 | 2,852 ms | 26,520 B | 5,888 | JSON envelope adds 4.8 KB, **0 extra billed tokens** |
| **AgentsCamp guide** · `X-Retain-Links: none` *(scoped)* | 200 | 3,084 ms | 15,797 B | 4,319 | -28% tokens, **but deleted anchor text words** |
| **Wikipedia (MCP)** · `X-Respond-With: markdown` | 200 | 2,009 ms | 103,398 B | **26,808** | Skips readability; pulls sidebars & `[Jump to content]` |
| **Wikipedia (MCP)** · default (`content`) | 200 | 2,601 ms | 31,912 B | 8,414 | Readability drops 68.6% of DOM chrome |
| **Wikipedia (MCP)** · `X-Engine: direct` | 200 | **934 ms** | 31,912 B | 8,414 | **2.8× faster**, identical bytes and tokens |
| **Wikipedia (MCP)** · scoped + `X-Retain-Links: text` | 200 | 3,862 ms | 13,293 B | **3,201** | **-62% vs default (-88% vs `markdown`)**, prose intact |
| **Swagger Petstore SPA** · `X-Engine: direct` | **200** | 399 ms | 127 B | **0** | **Silent failure:** empty `Markdown Content:`, no error |
| **Swagger Petstore SPA** · `X-Engine: browser` | 200 | 1,878 ms | 3,695 B | 950 | Full rendered endpoints and schemas |
| **arXiv ReAct PDF** (33 pages) · default | 200 | 2,853 ms | 111,974 B | **32,682** | Clean 33-page parse; exceeds Claude Code's 25k MCP cap |

Four non-obvious engineering lessons fall straight out of that table.

### 1. Never set `X-Respond-With: markdown` by reflex

Developers often pass `X-Respond-With: markdown` assuming it means "give me Markdown." Default mode (`content`) already gives you Markdown—after running readability filtering. Setting `X-Respond-With: markdown` turns readability **off** and converts the entire DOM. On Wikipedia's Model Context Protocol article, that single header tripled the bill from **8,414 to 26,808 tokens** by pulling navigation chrome, language lists, and edit links into the payload.

Leave `X-Respond-With` unset unless a page's layout confuses readability and drops content you need—or set `X-Respond-With: frontmatter` if you are ingesting into a static site or RAG store and want real YAML frontmatter (`title`, `description`) plus `Content-Type: text/markdown` at the exact same token count.

### 2. Use `X-Retain-Links: text`, almost never `X-Retain-Links: none`

Stripping link URLs is one of the highest-leverage ways to shrink both Jina's bill and your downstream LLM's input tokens. But `X-Retain-Links: none` removes **both the URL and the visible anchor text**. When we tested it on our own guide, every inline link disappeared from the sentences and the table of contents vanished completely—leaving broken grammar wherever an entity name was hyperlinked.

Switch to `X-Retain-Links: text`. On Wikipedia, combining `#mw-content-text`, `X-Remove-Selector` (`.navbox, .reflist, .infobox, .mw-editsection`), `X-Retain-Images: none`, and `X-Retain-Links: text` cut billed tokens from **8,414 down to 3,201 (-62.0%)** while preserving every readable word:

```bash
curl 'https://r.jina.ai/https://en.wikipedia.org/wiki/Model_Context_Protocol' \
  -H 'X-Target-Selector: #mw-content-text' \
  -H 'X-Remove-Selector: .navbox, .reflist, .infobox, .mw-editsection' \
  -H 'X-Retain-Images: none' \
  -H 'X-Retain-Links: text'
```

### 3. `X-Engine: direct` is 3×–8× faster, but fails silently on SPAs

On server-rendered HTML (Next.js SSG pages, documentation sites, Wikipedia, news), `X-Engine: direct` skips spinning up headless Chrome and cut our response times from **4.9s to 614 ms** on an AgentsCamp guide and from **2.6s to 934 ms** on Wikipedia—producing byte-for-byte identical Markdown.

The trap is client-rendered single-page apps. When we sent `X-Engine: direct` to `https://petstore.swagger.io/`, Jina returned **HTTP 200 OK** in 399 ms with `x-usage-tokens: 0` and a completely empty `Markdown Content:` block—no error status, no warning line. Calling the same URL with `X-Engine: browser` returned the full Swagger endpoints (3,695 bytes, 950 tokens) in 1.88 seconds. That gap is widespread on production sites too: [BacklinkCamp's Raw-HTML vs. JS-Rendered AI Crawler Blindness Index](https://www.backlinkcamp.com/studies/js-rendering-gap-index) measured 120 public domains (90 paired HTTP 200 sites after 27 WAF blocks) and found 7.8% with critical client-side JS dependencies for copy, H1, canonical, or JSON-LD that raw no-JS fetchers miss completely.

If you want `direct` latency without poisoning your pipeline with blank pages, wrap it in a two-step fallback:

```ts
async function readWithFallback(targetUrl: string, apiKey?: string) {
  const baseHeaders: Record<string, string> = {
    Accept: "application/json",
    "X-Retain-Images": "none",
    "X-Retain-Links": "text",
    ...(apiKey ? { Authorization: `Bearer ${apiKey}` } : {}),
  };

  // Fast path: static HTML (~0.6–1.0s).
  const direct = await fetch(`https://r.jina.ai/${targetUrl}`, {
    headers: { ...baseHeaders, "X-Engine": "direct" },
  });
  if (direct.ok) {
    const tokens = Number(direct.headers.get("x-usage-tokens") ?? "0");
    const json = await direct.json();
    if (tokens >= 50 && (json.data?.content?.trim().length ?? 0) >= 200) {
      return json.data;
    }
  }

  // Fallback: headless Chrome for SPAs and hydrated pages.
  const browser = await fetch(`https://r.jina.ai/${targetUrl}`, {
    headers: { ...baseHeaders, "X-Engine": "browser", "X-Timeout": "15" },
  });
  if (!browser.ok) throw new Error(`Reader failed: HTTP ${browser.status}`);
  return (await browser.json()).data;
}
```

Also note one subtle finding from our JSON test: `Accept: application/json` added 4.8 KB of JSON wrapper bytes over plain text, yet `x-usage-tokens` stayed identical (**5,888**). Jina bills on the extracted text, not the JSON envelope—so in code, always ask for JSON instead of regex-parsing `Title:` and `Markdown Content:` lines.

### 4. `X-Token-Budget` saves tokens, not latency—and browser waits can throw 503

When we tested `X-Token-Budget: 50` against a 5,990-token guide, Reader returned **HTTP 409 (`BudgetExceededError`, status `40904`)** with the message `"Token budget (50) exceeded, intended charge amount 5990"`. Useful—except the call still took **6,282 ms**, because Reader fetches and renders the full page before checking the budget. Use `X-Token-Budget` to protect your prepaid balance and prevent huge pages from blowing up downstream prompts, not to keep request latency low. (If you want a capped snippet instead of a hard 409 error, use `X-Max-Tokens`.)

Separately, when we paired `X-Engine: browser` with `X-Wait-For-Selector: .opblock` on Swagger Petstore, the request hit an upstream **HTTP 503** reset after 7.25 seconds. Browser-backed selector waits are inherently heavier and occasionally drop connections; treat 502/503/504 responses as retryable with exponential backoff rather than fatal parse errors.

## Auth, API keys, and rate limits (December 2026)

Pass your key as `Authorization: Bearer <JINA_API_KEY>`. One key shares a single prepaid token balance across Reader, Search, Embeddings, Reranker, Classifier, and Segmenter.

| Endpoint | No key | Free or standard paid key | Premium key | Billed on |
| --- | --- | --- | --- | --- |
| `r.jina.ai` | 20 RPM (per IP) | 500 RPM | 5,000 RPM | Output tokens (`x-usage-tokens`) |
| `s.jina.ai` | HTTP 401 (`AuthenticationRequiredError`) | 100 RPM | 1,000 RPM | Fixed baseline starting from 10,000 tokens/request |

Rate limits enforce requests per minute (RPM), tokens per minute (TPM), and concurrency—whichever trips first returns HTTP 429. Every new key starts with **10 million free tokens** marked non-commercial (CC-BY-NC) on Jina's pricing table; paid top-up packs work out to roughly **$0.045–$0.05 per million tokens** as of December 2026. Failed requests are not charged, and experimental `readerlm-v2` runs at 3× standard token cost.

> [!TIP]
> **Before paying Jina to fetch developer docs, check `Accept: text/markdown` directly.** In our [20-site audit of major developer docs](/guides/marketing/do-ai-crawlers-read-llms-txt), 14 of 20 (including Stripe, Cloudflare, Vercel, GitHub Docs, Anthropic, Next.js, and Linear) returned clean `text/markdown` directly on normal URLs in ~150 ms with zero third-party hop, and [BacklinkCamp's /llms.txt & Markdown Token-Savings Index](https://www.backlinkcamp.com/studies/llms-markdown-index) tracks a 98.3% median token reduction across 20 paired `Accept: text/markdown` vs. HTML fetches (alongside `/llms.txt` link-rot rates). Save `r.jina.ai` for arbitrary URLs, PDFs, and messy sites that only speak HTML.

## Complete r.jina.ai header reference

In day-to-day work, six headers cover ~90% of use cases: `Accept: application/json`, `X-Engine`, `X-Target-Selector`, `X-Remove-Selector`, `X-Retain-Images`, and `X-Retain-Links`. Keep the tables below for everything else. Header names are case-insensitive, most have camelCase equivalents in POST JSON bodies, and `s.jina.ai` accepts the same formatting flags.

### Output format and budgeting

| Header | Values | What it does |
| --- | --- | --- |
| `Accept` | `application/json`, `text/event-stream`, `text/plain` | Structured JSON (no extra token fee), SSE stream, or plain text |
| `X-Respond-With` | `content` (default), `markdown`, `html`, `text`, `screenshot`, `pageshot`, `frontmatter`, `markdown+frontmatter`, `readerlm-v2`, `vlm` | Selects extraction mode; avoid `markdown` unless you explicitly want full-DOM chrome |
| `X-Return-Format` | `markdown`, `html`, `text`, `screenshot`, `pageshot` | Legacy alias for `X-Respond-With` |
| `X-With-Generated-Alt` | `true` | Generates captions for images missing alt text; ignored if `X-Respond-With` is set |
| `X-Markdown-Chunking` | `true`, `h1`–`h5`, `structured`, `s1`–`s5` | Splits output by heading or block; returns a chunk array in JSON mode |
| `X-Preset` | `reader`, `index`, `research`, `agent`, `spider` | Pre-filled defaults; only populates headers you omit |
| `X-Max-Tokens` | integer (minimum 500) | Truncates response at N tokens |
| `X-Token-Budget` | integer | Returns HTTP 409 (`BudgetExceededError`) if output exceeds N tokens; ignored on `s.jina.ai` |

### Content scoping and DOM extraction

| Header | Values | What it does |
| --- | --- | --- |
| `X-Target-Selector` | CSS selector | Extracts only matched elements; implies `X-Wait-For-Selector` on the same selector |
| `X-Wait-For-Selector` | CSS selector | Waits for selector before snapshotting (forces browser engine) |
| `X-Remove-Selector` | CSS selectors, e.g. `nav, footer` | Strips matching elements before conversion |
| `X-Remove-Overlay` | `true` | Dismisses cookie banners and modals |
| `X-With-Iframe` | `true`, `quoted` | Inlines iframe content (or blockquotes it); forces `network-idle` |
| `X-With-Shadow-Dom` | `true` | Traverses Shadow DOM trees |
| `X-Detach-Invisibles` | — | Removes `display:none` nodes before snapshot; browser-only; disables cache |
| `X-Page` | 1-indexed integer | Extracts a single page from an uploaded PDF, DOC, XLS, or PPT |

### Engine, timing, and cache

| Header | Values | What it does |
| --- | --- | --- |
| `X-Engine` | `browser`, `direct`, `cf-browser-rendering` | Headless Chrome, raw HTTP fetch (3×–8× faster on static pages), or experimental Cloudflare rendering |
| `X-Timeout` | seconds (max 180) | Maximum wait before snapshot; ≥20s implies `network-idle` |
| `X-Respond-Timing` | `html`, `visible-content`, `mutation-idle`, `resource-idle`, `media-idle`, `network-idle` | Snapshot trigger inside headless Chrome |
| `X-No-Cache` | `true` | Forces a fresh fetch; equivalent to `X-Cache-Tolerance: 0` |
| `X-Cache-Tolerance` | seconds | Maximum acceptable age of a cached copy |
| `DNT` | `1` | Disables caching and tracking for the request |
| `X-Preload-Url` | URL | Preloads a URL before scraping |
| `X-No-Service-Worker` | — | Disables browser service workers |

### Links, images, and media

| Header | Values | What it does |
| --- | --- | --- |
| `X-With-Links-Summary` | `true`, `all` | Appends a deduplicated (or full) links footer; populates `data.links` in JSON |
| `X-With-Images-Summary` | `true` | Appends unique images; populates `data.images` in JSON |
| `X-Retain-Images` | `all` (default), `none`, `alt`, `all_p`, `alt_p` | Keeps images, drops them, or leaves alt text (`_p` generates missing alt text) |
| `X-Retain-Links` | `all` (default), `none`, `text`, `gpt-oss` | Prefer `text` to drop URLs without deleting anchor words; `gpt-oss` emits `【{id}†…】` citations |
| `X-Retain-Media` | `link` (default), `none`, `text`, `image`, `html` | Controls `<video>`, `<audio>`, and video iframe rendering |
| `X-Keep-Img-Data-Url` | `true` | Preserves inline base64 data URIs |
| `X-Base` | `initial`, `final` | Resolves relative links against the original or post-redirect URL |

### Network, cookies, and Markdown formatting

| Header | Values | What it does |
| --- | --- | --- |
| `Authorization` | `Bearer <JINA_API_KEY>` | Raises limits to 500 RPM (Reader) / 100 RPM (Search); required on `s.jina.ai` |
| `X-Proxy` / `X-Proxy-Url` | country code, `auto`, `none` / proxy URL | Routes via Jina proxy (country pinning requires Premium) or your own HTTP/SOCKS proxy |
| `X-Set-Cookie` | `Set-Cookie` string | Replays session cookies you hold; disables caching |
| `X-Locale` / `X-User-Agent` / `X-Referer` | locale / UA preset or string / URL | Sets `Accept-Language`, User-Agent (`browser`, `auto`, `bot`, `diversify`, custom), or Referer |
| `X-Robots-Txt` | bot user agent | Checks the target's `robots.txt` for that bot before fetching |
| `X-Export-Storage-State` | — | Returns reusable cookies/localStorage in JSON; browser-only; disables cache |
| `X-Assert-Status-Code` | HTTP status | Rejects with HTTP 422 if the upstream returns a different status |
| `X-Skip-Cert-Verification` | — | Ignores TLS errors (avoid in production) |
| `X-No-Gfm` | `true`, `table` | Disables GitHub-flavored Markdown or GFM tables |
| `X-Md-Heading-Style` / `Hr` / `Bullet-List-Marker` / `Em-Delimiter` / `Strong-Delimiter` / `Link-Style` / `Link-Reference-Style` | Markdown syntax tokens | Customizes emitted Markdown dialect (`atx`/`setext`, `inlined`/`referenced`/`discarded`, etc.) |

Body-only POST options (no header twin): `viewport` (`{width, height}`), `injectPageScript`, `injectFrameScript`, `html`, `file`, `pdf`, `url`, plus `jsonSchema` and `instruction` for structured extraction with `readerlm-v2`.

## Practical recipes that hold up in production

### Parsing remote PDFs and local Office uploads

Reader parses any `.pdf` URL via PDF.js without extra flags. When we fetched the 33-page ReAct paper (`https://arxiv.org/pdf/2210.03629`), it came back cleanly in **2.85 seconds**—at **32,682 tokens**. For long papers or multi-page reports, pass `X-Max-Tokens` (for URLs) or `X-Page` (for uploaded files) so one PDF does not swallow an entire agent turn:

```bash
# URL PDF, capped for an LLM prompt
curl 'https://r.jina.ai/https://arxiv.org/pdf/2210.03629' \
  -H 'Accept: application/json' \
  -H 'X-Max-Tokens: 8000'

# Local PDF or Office file (DOCX/XLSX/PPTX via LibreOffice), chunked as JSON blocks
curl -X POST 'https://r.jina.ai/' \
  -H "Authorization: Bearer ${JINA_API_KEY}" \
  -H 'Accept: application/json' \
  -H 'X-Markdown-Chunking: s3' \
  -F 'file=@./quarterly-report.pdf'
```

Uploads are cached by the SHA-256 hash of the file bytes, and `X-Page` is 1-indexed.

### Screenshots and structured extraction

```bash
# Viewport screenshot URL (use `pageshot` for full-page capture)
curl 'https://r.jina.ai/https://example.com' -H 'X-Respond-With: screenshot'

# Streamed extraction with ReaderLM-v2 (3x token cost; experimental)
curl 'https://r.jina.ai/https://news.ycombinator.com/' \
  -H "Authorization: Bearer ${JINA_API_KEY}" \
  -H 'X-Respond-With: readerlm-v2' \
  -H 'Accept: text/event-stream'
```

Note that older blog posts show `X-Engine: readerlm-v2`; current docs select it via `X-Respond-With: readerlm-v2`. Save it for gnarled table layouts where standard HTML-to-Markdown mangles columns—paying 3× tokens on normal articles buys you nothing.

## Searching with `s.jina.ai` (and the 10,000-token catch)

`s.jina.ai` queries third-party search engines (Google on the hosted service; Google, Bing, or Reader's own cache in the open-source code) and runs the top results through Reader so your agent gets full page text in one round-trip. Unlike `r.jina.ai`, an unauthenticated request fails fast—in our test, `https://s.jina.ai/jina+reader` returned **HTTP 401 (`AuthenticationRequiredError`, status `40103`)** in 231 ms.

Always include your bearer token, and use `/search?q=` with URL-encoded parameters:

```bash
# Search and fetch full page content, restricted to two domains
curl 'https://s.jina.ai/search?q=mcp+token+overhead&site=agentscamp.com&site=github.com&num=5' \
  -H "Authorization: Bearer ${JINA_API_KEY}" \
  -H 'Accept: application/json' \
  -H 'X-Retain-Images: none' \
  -H 'X-Retain-Links: text'

# Titles, URLs, and snippets only (skip reading each target page)
curl 'https://s.jina.ai/search?q=Elastic+Jina' \
  -H "Authorization: Bearer ${JINA_API_KEY}" \
  -H 'X-Respond-With: no-content'
```

| Parameter | Values | What it does |
| --- | --- | --- |
| `q` | URL-encoded query | Search query (also works as path `/{q}`) |
| `num` / `count` | integer (max 20) | Results count (hosted default 5; OSS/Elastic tutorial examples use 10) |
| `site` | domain, repeatable | Restricts search to specified domains (prefer over legacy `X-Site` header) |
| `gl` / `hl` / `location` | country code / language / city | Geo and language targeting |
| `page` | integer | Pagination |
| `type` | `web` (default), `images`, `news` | Search vertical |
| `ext`, `filetype`, `intitle`, `loc` | operator values, repeatable | Search operators (repeated keys join with `OR`) |

Here is the economic nuance that rarely makes it into quickstarts: **every `s.jina.ai` request bills a minimum of 10,000 tokens**, even if you pass `X-Respond-With: no-content`. At December 2026 token-pack rates (~$0.05 per million tokens, or ~$0.50 per 1,000 searches), that is still inexpensive at low volume, and it is great value when you actually want five full extracted pages back in one call. If you only need URLs and snippets before selectively fetching one page, dedicated SERP/search APIs like [Brave Search API](/tools/brave-search-api) or [Exa](/tools/exa) give you cleaner relevance controls without paying for full-page extraction you threw away.

## Connecting Jina Reader to Claude Code via MCP

Jina maintains an Apache-2.0 remote MCP server at `https://mcp.jina.ai/v1` (Streamable HTTP, with `/sse` kept as a legacy alias). Do **not** register the bare URL unless you want every tool in Jina's catalog eating startup context on every turn—our [benchmark of 16 real MCP servers](/guides/mcp/mcp-server-token-overhead-benchmark) showed how fast unused tool schemas pile up before you type your first prompt.

Filter the toolset right in the URL with `include_tags` or `include_tools`:

```bash
claude mcp add -s user --transport http jina \
  'https://mcp.jina.ai/v1?include_tags=search,read' \
  --header "Authorization: Bearer ${JINA_API_KEY}"
```

Two practical tips once it is connected:

- **Watch the 25k-token MCP ceiling.** Claude Code truncates large MCP tool responses around 25,000 tokens. Our live fetch of a 33-page arXiv PDF hit **32,682 tokens**—meaning it will silently clip unless you pass `read_url`'s `question`, `chunk_size`, and `topk` arguments to return reranked passages instead of dumping the whole document.
- **Treat fetched pages as untrusted input.** Any external page can hide [prompt-injection instructions](/guides/ai-safety/defending-prompt-injection) inside invisible spans or comments. Keep write/shell/send approvals turned on whenever an agent reads arbitrary web URLs.

Outside MCP, Jina also ships `pip install jina-cli` (`jina read` / `jina search`), though plain `curl` or `fetch` is usually simpler to debug and keeps one fewer Python dependency out of your stack.

## Self-hosting with Docker (and the license split)

If you hit hosted rate limits or need to read internal URLs behind a VPN, `jina-ai/reader` ships as an Apache-2.0 Docker image (re-synced with the hosted pipeline in April 2026):

```bash
docker pull ghcr.io/jina-ai/reader:oss
docker run --rm -p 3000:8081 ghcr.io/jina-ai/reader:oss
# Test locally:
curl 'http://localhost:3000/https://example.com'
```

The container bundles headless Chrome, LibreOffice, and CJK fonts, exposing HTTP/1.1 on `8081` and h2c on `8080`. It runs stateless by default (no cache, no rate limits, no hosted MongoDB layer) with optional S3-compatible caching; GeoLite assets require `npm run assets:download`.

Watch the licensing boundary before deploying locally for a commercial product: **the Reader pipeline is Apache-2.0, but the `ReaderLM-v2` and `jina-vlm` model weights are CC-BY-NC 4.0.** Running standard readability/Chrome extraction commercially in Docker is fine under Apache-2.0; self-hosting the neural conversion models commercially requires **Jina On-Prem**, sold as a standalone SKU by Elastic since August 2026 (following Elastic's October 9, 2025 acquisition of Jina AI). Calling Jina's hosted APIs commercially needs no separate model license.

## Failure modes and quick fixes

| Symptom | What is actually happening | Fix |
| --- | --- | --- |
| HTTP 200, `x-usage-tokens: 0`, empty body | `X-Engine: direct` hit a client-rendered SPA | Guard `tokens < 50` or short body and retry with `X-Engine: browser` |
| Sentences missing nouns/product names | `X-Retain-Links: none` deleted anchor text | Switch to `X-Retain-Links: text` |
| 3× higher token bill than expected | `X-Respond-With: markdown` disabled readability | Remove the header (default `content`) and add `X-Target-Selector` |
| HTTP 409 (`BudgetExceededError`) after 5–6s | `X-Token-Budget` rejected after full render | Raise budget or use `X-Max-Tokens` to truncate cleanly |
| HTTP 503 during `X-Wait-For-Selector` | Browser worker reset waiting on selector | Use a looser selector, cap `X-Timeout`, and retry 5xx with backoff |
| Wrong view on a `#/` SPA route | Clients never transmit URL fragments in GET | `POST https://r.jina.ai/` with `url` in the request body |
| HTTP 401 on `s.jina.ai` | Search endpoint blocks unauthenticated calls | Add `Authorization: Bearer <JINA_API_KEY>` |
| HTTP 429 | Hit 20 RPM (keyless) or key RPM/TPM cap | Back off using `x-ratelimit-remaining` or add a key |
| Login wall or Cloudflare block returned | Reader does not bypass bot defenses or log in | Send `X-Set-Cookie` for sessions you own, or use the site's API |
| Truncated output inside Claude Code MCP | Response exceeded ~25k MCP tool limit | Pass `question` + `topk` to `read_url` or cap `max_tokens` |

## When to skip Jina Reader

Reader earns a permanent slot in an engineer's toolkit because it requires zero browser infrastructure for ad-hoc URL and PDF reads. That does not make it the right hammer for every job:

- **Skip it on modern developer docs that serve native Markdown.** Hit the URL with `Accept: text/markdown` first—you get cleaner Markdown in ~150 ms with zero token cost and no third-party dependency.
- **Skip it for site-wide crawling or structured multi-page indexing.** Use [Firecrawl](/tools/firecrawl) when you need sitemap discovery, recursive crawls, and change tracking at volume.
- **Skip `s.jina.ai` for high-volume snippet search.** Paying a 10,000-token floor per query makes sense when you consume the full extracted bodies, not when you just want ranked links—use an independent-index API like [Exa](/tools/exa), [Brave Search API](/tools/brave-search-api), [Parallel](/tools/parallel), or [Keenable](/tools/keenable), or an all-in-one search-and-scrape platform like [Tavily](/tools/tavily) or [Context.dev](/tools/context-dev).
- **Skip it when the task requires logging in, clicking, or filling forms.** Reader is a single-shot snapshotter, not an interactive [browser agent](/guides/comparisons/browser-agents-compared-2026).

For the full breakdown across search, extraction, and crawl APIs, see [the best web search APIs for AI agents](/guides/comparisons/best-web-search-apis-for-ai-agents-2026) and [getting web data into AI agents](/guides/concepts/web-data-for-ai-agents).
