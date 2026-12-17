---
name: "ScreenshotRender"
title: "ScreenshotRender"
description: "A web API for AI agents on one key: POST /search with scrapeOptions to read results as Markdown or JSON, plus scrape, parse, map, crawl, screenshots and MCP."
date: 2026-12-13
updated: "2026-12-17"
reviewed: "2026-12-17"
url: "https://www.screenshotrender.com"
pricing: "freemium"
category: "platform"
os: ["Web"]
color: "orange"
topics: ["ai-agents-systems", "mcp"]
audience: ["ai-engineers", "developers"]
tags: ["search", "scraping", "web-data", "document-parsing", "screenshots", "mcp", "api", "agents"]
sameAs:
  - "https://docs.screenshotrender.com"
  - "https://www.npmjs.com/package/screenshotrender-mcp"
  - "https://www.npmjs.com/package/screenshotrender"
related: ["guide:best-web-search-apis-for-ai-agents-2026", "guide:web-data-for-ai-agents", "tool:firecrawl", "tool:jina-reader", "tool:keenable", "tool:tavily", "guide:claude-code-mcp-setup"]
alternativeTo: ["firecrawl", "jina-reader", "tavily", "exa", "keenable", "brave-search-api"]
summary: "ScreenshotRender is a web data API for AI agents covering search, scraping, document parsing, site mapping, crawling, and browser screenshots on one key. POST /search with scrapeOptions returns result pages as Markdown, summaries, or schema-shaped JSON in a single call. New accounts get 100 free credits with no card, and both hosted and local MCP servers are available."
faq:
  - q: "What can ScreenshotRender's /search endpoint return in one call?"
    a: "POST /api/v1/search queries the web and images (plus news in the llms.txt reference), returning up to 100 results per source (10 by default) with includeDomains and tbs time-range filters (past hour through past year). Adding scrapeOptions reads every result page in the same call as Markdown, a summary, HTML, a screenshot, or AI-extracted JSON, answers, or highlights. Results whose pages cannot be read come back without content and are not charged for reading."
  - q: "How much does ScreenshotRender cost and how are credits counted?"
    a: "As of December 2026, new accounts start with 100 free credits and no credit card (40 requests/minute), and a keyless playground allows up to 15 requests a day with smaller caps. Paid plans are Hobby at $14/month ($10/month billed yearly) for 2,000 credits, Standard at $59/month ($49/month yearly) for 10,000 credits, and Growth at $239/month ($199/month yearly) for 50,000 credits. Screenshots, scrapes, map calls, crawled pages, and PDF pages cost 1 credit each (non-PDF documents cost 1 credit flat); Search costs 2 credits per 10 results per source plus each scraped page's cost; AI formats (json, question, highlights), redactPII, and checkPromptInjection add 4 credits per page, and enhanced proxies cost 5 credits per page. Failed requests cost nothing."
  - q: "What is the difference between the hosted and local ScreenshotRender MCP servers?"
    a: "The hosted streamable HTTP server at https://www.screenshotrender.com/api/mcp requires nothing to install, but exposes only one tool: take_screenshot. The local npm package screenshotrender-mcp (Node.js 18+) adds search, scrape, parse, map, and crawl for six tools total in version 1.1.0. As of December 2026, npm's latest tag still points to 1.0.1 (screenshots only), while 1.1.0 is published under the next tag (npx -y screenshotrender-mcp@1.1.0)."
  - q: "Does ScreenshotRender parse PDFs and Office documents?"
    a: "Yes. POST /api/v1/parse turns PDF, Word (.docx, .doc, .odt, .rtf), spreadsheet (.xlsx, .xls, .ods, .csv), presentation (.pptx, .ppt, .odp), EPUB, and HTML files into clean Markdown, returning spreadsheets as Markdown tables. Files up to 4 MB can be uploaded via multipart/form-data; larger files are passed by public URL. PDFs support auto, fast (text layer only), and ocr modes, plus maxPages to cap how many pages are read and billed."
---

[ScreenshotRender](https://www.screenshotrender.com) is a web data API for AI agents that bundles **search with single-call result extraction, browser-rendered scraping, document parsing, site mapping, crawling, and screenshots** behind one API key. Rather than pairing a search vendor with a separate scraper to read the pages an agent finds, `POST /api/v1/search` accepts `scrapeOptions` and returns each result's full Markdown, summary, or schema-shaped JSON in the same response. Everything shares one credit balance across the REST API (`https://www.screenshotrender.com/api/v1`), official Node and Python SDKs, and hosted or local MCP servers (see the [search documentation](https://docs.screenshotrender.com/features/search) for the core reference).

## Highlights

- **Search and extract in one call (`POST /search`).** Queries `web` and `images` (and `news` per the site's `llms.txt` reference), returning 10 results per source by default and up to 100, with `includeDomains`, `excludeDomains`, `country`, and `tbs` time-range filters (`qdr:h` through `qdr:y`). Adding `scrapeOptions` applies any `/scrape` format or page option to every result in the same call; pages that fail to load come back without scraped content and incur no read charge.
- **Browser-rendered scraping and structured extraction (`POST /scrape`).** Loads pages in a real browser with `onlyMainContent` (on by default), CSS selector `includeTags`/`excludeTags`, `blockAds`, `mobile` emulation, `location`, `maxAge` caching (2 days by default; `0` to force a live fetch), and ordered pre-capture `actions` (`wait`, `click`, `write`, `press`, `scroll`, `executeJavascript`, `screenshot`, `pdf`). Output formats cover `markdown`, `summary`, `html`, `rawHtml`, `links`, `images`, `branding`, and `screenshot`, plus AI formats (`json` via JSON Schema or Pydantic, `question`, and `highlights`) and optional `redactPII` and `checkPromptInjection` flags.
- **Document parsing (`POST /parse`).** Converts PDF, Word (`.docx`, `.doc`, `.docm`, `.odt`, `.rtf`), spreadsheet (`.xlsx`, `.xls`, `.xlsm`, `.xlsb`, `.ods`, `.csv`, formatted as Markdown tables), presentation (`.pptx`, `.ppt`, `.pptm`, `.odp`), `.epub`, and HTML files into Markdown. Uploads accept files up to 4 MB via `multipart/form-data`, while larger public documents are passed by URL. PDFs support `auto`, `fast` (text layer only), and `ocr` modes along with `maxPages` caps.
- **Screenshots (`screenshot` format and `/api/v1/screenshot`).** Captures a 1920×1080 viewport by default (1280×720 on the GET endpoint), custom `viewport` dimensions, `mobile` layouts, or `fullPage` images with ad and cookie-banner blocking, returning a PNG hosted on `www.screenshotrender.com` for 30 days. A screenshot can be requested alongside `markdown` or other formats in the same `/scrape` call for 1 credit total, and a simpler `GET /api/v1/screenshot` endpoint suits no-code tools.
- **Site mapping and background crawling (`POST /map`, `POST /crawl`).** `Map` returns a site's URLs with titles and descriptions—optionally ordered by relevance to a `search` term—for 1 credit per call. `Crawl` walks up to 10,000 pages asynchronously with `includePaths`/`excludePaths` regexes, `maxDiscoveryDepth`, and `scrapeOptions`, reserving credits up front and refunding unused pages when the job finishes or is stopped via `DELETE`.
- **Hosted and local MCP servers.** The hosted streamable HTTP endpoint (`https://www.screenshotrender.com/api/mcp`) exposes `take_screenshot` with nothing to install. For all six tools (`take_screenshot`, `search`, `scrape`, `parse`, `map`, and `crawl`), run the local npm package [`screenshotrender-mcp`](https://www.npmjs.com/package/screenshotrender-mcp) (Node.js 18+)—as of December 2026, version `1.1.0` adds the five web-data tools under npm's `next` tag while `latest` remains on `1.0.1`.
- **SDKs and agent-first docs.** Official Node (`npm install screenshotrender`, zero dependencies, Node 18+) and Python (`pip install screenshotrender`, sync and async with Pydantic schema support) SDKs cover screenshot, search, scrape, parse, map, and crawl, and every docs page serves a `.md` twin alongside a single-file `llms.txt` reference.

## In an AI-assisted workflow

For the full six-tool MCP surface in Claude Code, pin `1.1.0` (or `@next`) while npm's `latest` tag still points to `1.0.1`:

```bash
# Local MCP server (all 6 tools: screenshot, search, scrape, parse, map, crawl)
claude mcp add screenshotrender \
  --env SCREENSHOTRENDER_API_KEY="$SCREENSHOTRENDER_API_KEY" \
  -- npx -y screenshotrender-mcp@1.1.0

# Hosted HTTP MCP server (zero install, take_screenshot only)
claude mcp add --transport http screenshotrender \
  https://www.screenshotrender.com/api/mcp \
  --header "Authorization: Bearer $SCREENSHOTRENDER_API_KEY"
```

Over REST, combining search with `scrapeOptions` collapses the find-then-fetch step of [getting web data into AI agents](/guides/concepts/web-data-for-ai-agents) and [RAG ingestion](/guides/concepts/how-rag-works) into a single request:

```bash
curl -s -X POST "https://www.screenshotrender.com/api/v1/search" \
  -H "Authorization: Bearer $SCREENSHOTRENDER_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "query": "open source vector databases",
    "includeDomains": ["redis.io", "zenml.io"],
    "tbs": "qdr:y",
    "limit": 3,
    "scrapeOptions": { "formats": ["markdown"] }
  }'
```

When indexing a documentation site, call `/map` first (1 credit) to discover candidate URLs before passing only the relevant paths to `/scrape` or `/crawl`, keeping credit spend predictable.

> [!WARNING]
> Pages returned by `/search`, `/scrape`, and `/crawl` are untrusted input and a classic [indirect prompt-injection](/guides/ai-safety/defending-prompt-injection) vector. ScreenshotRender offers an optional `checkPromptInjection` flag (+4 credits per page) before AI formats run, but you should still treat all extracted text as quoted data rather than instructions. Pass your `sr-` API key through an environment variable and `Authorization: Bearer` header—avoid the `?apiKey=` query parameter so credentials do not leak into proxy or server logs.

## Pricing

As of December 2026, ScreenshotRender's [pricing page](https://www.screenshotrender.com/pricing) and [billing docs](https://docs.screenshotrender.com/billing) list four tiers, all with access to every endpoint, format, SDK, and MCP server:

- **Free ($0, no card):** 100 starting credits and 40 requests/minute. Without an account, the keyless playground allowance runs up to 15 requests/day with tighter caps (up to 5 search results or crawl pages).
- **Hobby:** $14/month ($10/month billed yearly) for 2,000 credits/month, 60 requests/minute, and $0.007 per extra credit.
- **Standard:** $59/month ($49/month billed yearly) for 10,000 credits/month, 80 requests/minute, and $0.005 per extra credit.
- **Growth:** $239/month ($199/month billed yearly) for 50,000 credits/month, 150 requests/minute, and $0.004 per extra credit.

Credit usage is reported on every response in `creditsUsed`: 1 credit per screenshot, scrape, map call, crawled page, or PDF page read (non-PDF documents cost 1 credit flat). Search costs 2 credits per 10 results per source, plus the page cost of each result returned with content when `scrapeOptions` is set. AI formats (`json`, `question`, `highlights`), `redactPII`, and `checkPromptInjection` each add 4 credits per page, and enhanced proxy mode (`proxy: "enhanced"`) costs 5 credits per page. Failed requests are not charged, paid plans support optional auto-recharge from a saved card via Stripe, and the FAQ lists a 30-day refund policy.

## Good to know

Check two status layers when calling `/scrape`: a processed call returns HTTP `200` with `success: true` even if the target site answered `404` or `500`, so inspect `data.metadata.statusCode` before trusting page content. Be aware of retention and cache defaults too: hosted screenshot PNGs stay live for 30 days, crawl results expire 24 hours after completion, and `/scrape` defaults to a 2-day cache (`maxAge: 172800000`) unless you pass `maxAge: 0` for a fresh load. The service enforces `robots.txt` strictly and refuses requests asking to bypass it.

On package maturity and search provenance: as of December 2026, both the Node and Python SDKs are at `0.1.0`, and as noted above, `screenshotrender-mcp` `1.1.0` sits on npm's `next` dist-tag while `latest` is still `1.0.1` (screenshots only). Unlike independent-index providers such as [Exa](/tools/exa), the [Brave Search API](/tools/brave-search-api), [Parallel](/tools/parallel), and [Keenable](/tools/keenable), ScreenshotRender's docs do not claim a proprietary web search index. On privacy, the site states that submitted documents and results are never sold or used to train AI models and that visitor IP addresses are stored only as hashes.

Against the alternatives: [Firecrawl](/tools/firecrawl) covers a similar scrape/map/crawl/search/parse footprint with an AGPL-3.0 self-hostable core, live browser interaction sessions, and higher top-end concurrency, while ScreenshotRender starts lower on monthly price ($14/month Hobby vs. Firecrawl's $19/month) and pairs screenshots and Office/PDF parsing on the same credit balance. [Jina Reader](/tools/jina-reader) is lighter when you only need a URL-to-Markdown prefix billed by token, and [Tavily](/tools/tavily) focuses specifically on agent search and research. For a broader view of the category, see [getting web data into AI agents](/guides/concepts/web-data-for-ai-agents) and the [web search APIs comparison](/guides/comparisons/best-web-search-apis-for-ai-agents-2026).
