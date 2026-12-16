---
title: "Best Web Search APIs for AI Agents in 2026: Tavily vs Exa vs Brave vs Parallel"
seoTitle: "Best Web Search APIs for AI Agents (2026): Tavily Alternatives"
description: "Context.dev, Tavily, Exa, Brave, Parallel, Keenable, Jina, Firecrawl, String & TinyFish compared on MCP token overhead, index ownership, extraction & costs."
author: "Imtiaz Rayhan"
date: "2026-09-11"
updated: "2026-12-16"
reviewed: "2026-12-16"
depth: "cornerstone"
color: "green"
topics: ["ai-agents-systems", "rag-retrieval"]
audience: ["ai-engineers", "developers"]
tags: ["comparison", "best-of", "web-search", "search-api", "web-data", "mcp"]
keywords: ["tavily alternatives", "tavily competitors", "tavily open source alternative", "tavily free alternative", "jina reader alternative", "tavily vs parallel", "exa vs tavily", "web search api for ai agents"]
summary: "Split web search from page extraction before picking an API. Context.dev, Tavily, and TinyFish cover both on one key (TinyFish adds browser automation); Exa, Brave, Parallel, and Keenable run their own indexes; Jina Reader, Firecrawl, and String lead on extraction. Our live MCP probe found startup context overhead swings 65x—from ~690 tokens (Exa) to ~44,720 tokens (Context.dev)."
keyTakeaways:
  - "Before paying any extractor API for developer docs, try Accept: text/markdown directly—14 of 20 major docs sites now return native Markdown in ~150 ms for free."
  - "Live MCP startup context cost varies 65x across hosted search servers (probed Dec 15, 2026): Exa loads 2 tools (~690 tokens), filtered Jina ~1,547, Keenable ~2,454, Firecrawl ~4,749, Parallel ~5,618, keyless String ~6,214, and unfiltered Context.dev 51 tools (~44,720 tokens)."
  - "Your downstream LLM input bill usually dwarfs the search API fee: dumping 10,000 raw tokens per query burns 10M LLM tokens per 1,000 calls, making focused excerpts or JSON Schema extraction cheaper end-to-end."
  - "Brave, Exa, Parallel, and Keenable run their own web indexes; s.jina.ai and String query third-party engines; Firecrawl mixes an upstream provider with specialty indexes; Tavily, Context.dev, and TinyFish do not publicly state index sourcing."
  - "Context.dev, Tavily (owned by Nebius since Feb 2026), and TinyFish cover search + extraction behind one key (TinyFish adds browser automation and CDP sessions); Firecrawl (AGPL-3.0) and Jina Reader (Apache-2.0, Elastic-owned since Oct 2025) are the main self-hostable extractors; String targets bot-protected and JS-heavy sites."
  - "Every vendor publishes flattering self-benchmarks—score 30 to 50 of your own messy agent queries on top-5 recall, returned token weight, and p95 failures before committing."
faq:
  - q: "What is the best Tavily alternative?"
    a: "It depends on which Tavily capability you rely on (Tavily has been owned by Nebius since February 2026). For search plus extraction behind one key, Context.dev pairs web search with Markdown and JSON Schema scraping, and TinyFish bundles TinySearch and TinyFetch with browser automation (TinyAgent) and remote CDP sessions (TinyBrowser). For independent search indexes, choose Exa, Brave Search API, Parallel, or Keenable. For pure extraction, Firecrawl, Jina Reader, and String specialize in turning pages into clean text."
  - q: "Which web search MCP server uses the fewest context tokens at startup?"
    a: "In our live December 15, 2026 Streamable HTTP tools/list probe, Exa's hosted MCP server was the lightest by far at 2 tools and 2,761 bytes (~690 tokens), followed by filtered Jina MCP (?include_tags=search,read: 7 tools, ~1,547 tokens) and Keenable MCP (3 tools, ~2,454 tokens). Unfiltered Context.dev MCP exposed 51 tools (178,880 bytes, ~44,720 tokens) because it bundles brand/company tools alongside web tools."
  - q: "What is Context.dev?"
    a: "Context.dev, formerly Brand.dev, is a web data API for AI agents. One key covers URL scraping to Markdown or JSON matching your JSON Schema, web search with optional full-page Markdown per result, site crawling, and cited Answers. Its hosted OAuth MCP server adds to Claude Code with one command (watch its 51-tool startup footprint if context budget is tight, or call REST directly)."
  - q: "Is there a free or open-source alternative to Tavily?"
    a: "Firecrawl's core is AGPL-3.0 and Jina Reader's pipeline is Apache-2.0, both self-hostable via Docker (extraction-first, not independent search indexes). For free hosted tiers, Parallel Search MCP, Firecrawl MCP, Keenable search/fetch (1,000 req/hr), and String MCP (within a daily keyless allowance) work without a key; Keenable adds 100,000 free requests/month with a no-card key, TinyFish includes 500 free TinySearch requests/hour and 1,000 free TinyFetch URLs/day on Hobby plus $8 in no-card starter Wallet funds, Tavily/Firecrawl/Context.dev start at 1,000 free credits/month with no card, and String gives eligible new organizations $1 (personal/disposable email) or $5 (other emails) in no-card credit."
  - q: "Tavily vs Parallel: which should I use?"
    a: "Choose Tavily for broad single-key coverage (search, extract, crawl, map, research) in one credit pool, now under Nebius. Choose Parallel for objective-based queries across four latency modes on its own index, plus asynchronous deep research via its Task API."
  - q: "What is a good Jina Reader alternative for AI agents?"
    a: "First check if the target site answers Accept: text/markdown natively for free. For arbitrary HTML sites, Firecrawl adds full-site crawling and mapping, while String handles bot-protected sites with automatic JS rendering, proxy routing, and default captcha solving. If you want text bundled with search results, Exa contents, Parallel Extract, Context.dev search+Markdown, and Brave LLM Context skip a separate scrape call."
  - q: "Which web search APIs run their own index?"
    a: "Brave, Exa, Parallel, and Keenable each state they serve results from their own web index. Jina's s.jina.ai queries third-party search engines (Google/Bing in OSS code), String queries Google, DuckDuckGo, or Brave, Firecrawl uses an unnamed upstream provider for general web search alongside specialty indexes, and Tavily, Context.dev, and TinyFish do not publicly state index sourcing."
  - q: "What is Keenable?"
    a: "Keenable is a web search and fetch API built on its own crawler (KeenableBot) and index (>100B documents per TechCrunch, Aug 2026). Search returns ranked pages with acquired_at freshness timestamps in pro or realtime mode; Fetch returns clean Markdown or schema-matched JSON. Keyless access allows 1,000 req/hr; a free key adds 100,000 requests/month before dropping to $4 per 1,000 requests (as of December 2026)."
  - q: "What is String?"
    a: "String is a web access API and MCP server built for fetching bot-protected and JS-heavy pages that break plain fetchers. POST /v1/fetch returns JSON, raw bytes, or Markdown with automatic JS rendering, proxy tiering, default captcha solving, optional JSON Schema extraction, and browser actions, alongside remote Chrome CDP sessions and multi-engine POST /v1/search (Google, DuckDuckGo, Brave)."
  - q: "What is TinyFish?"
    a: "TinyFish is a hosted web-infrastructure platform for AI agents behind one API key and one hosted OAuth MCP server. On Hobby (free, no card required), TinySearch handles web, news, and research-paper search (30 requests/minute, 500 requests/hour resetting hourly) and TinyFetch extracts up to 10 URLs per call to Markdown, HTML, or JSON (1,000 URLs/day resetting at 00:00 UTC). On Builder, every request is billed at $0.005/query and $0.001/URL, with higher rate limits; TinyAgent runs goal-driven browser automation ($0.016/step) and TinyBrowser provides remote stealth Chromium sessions over CDP ($0.002/minute). New accounts start with $8 in Wallet funds."
sources:
  - title: "Tavily Search API reference"
    url: "https://docs.tavily.com/documentation/api-reference/endpoint/search"
    publisher: "Tavily"
  - title: "Bringing agentic search into the production AI stack"
    url: "https://nebius.com/blog/posts/bringing-agentic-search-into-the-production-ai-stack"
    publisher: "Nebius"
  - title: "Exa search API reference"
    url: "https://exa.ai/docs/reference/search"
    publisher: "Exa"
  - title: "Exa MCP"
    url: "https://exa.ai/docs/reference/exa-mcp"
    publisher: "Exa"
  - title: "Brave Search API"
    url: "https://brave.com/search/api/"
    publisher: "Brave"
  - title: "Parallel Search quickstart"
    url: "https://docs.parallel.ai/search/search-quickstart"
    publisher: "Parallel"
  - title: "Parallel Search MCP"
    url: "https://docs.parallel.ai/integrations/mcp/search-mcp"
    publisher: "Parallel"
  - title: "Firecrawl search"
    url: "https://docs.firecrawl.dev/features/search"
    publisher: "Firecrawl"
  - title: "jina-ai/reader README"
    url: "https://github.com/jina-ai/reader/blob/main/README.md"
    publisher: "Jina AI"
  - title: "Elastic Completes Acquisition of Jina AI"
    url: "https://ir.elastic.co/News--Events/news/news-details/2025/Elastic-Completes-Acquisition-of-Jina-AI-a-Leader-in-Frontier-Models-for-Multimodal-and-Multilingual-Search/default.aspx"
    publisher: "Elastic"
  - title: "Context.dev"
    url: "https://www.context.dev"
    publisher: "Context.dev"
  - title: "Context.dev pricing"
    url: "https://www.context.dev/pricing"
    publisher: "Context.dev"
  - title: "Context.dev quickstart"
    url: "https://docs.context.dev/quickstart"
    publisher: "Context.dev"
  - title: "Context.dev JSON extraction"
    url: "https://docs.context.dev/scrape/json"
    publisher: "Context.dev"
  - title: "Context.dev Answers"
    url: "https://docs.context.dev/answers/overview"
    publisher: "Context.dev"
  - title: "Context.dev web search API reference"
    url: "https://docs.context.dev/api-reference/web-scraping/search"
    publisher: "Context.dev"
  - title: "Context.dev MCP setup"
    url: "https://docs.context.dev/install-mcp"
    publisher: "Context.dev"
  - title: "Keenable search API reference"
    url: "https://docs.keenable.ai/api-reference/search"
    publisher: "Keenable"
  - title: "Keenable pricing"
    url: "https://docs.keenable.ai/pricing"
    publisher: "Keenable"
  - title: "Keenable MCP server"
    url: "https://docs.keenable.ai/mcp-server"
    publisher: "Keenable"
  - title: "Accel-backed Keenable is indexing the web for AI agents"
    url: "https://techcrunch.com/2026/08/25/accel-backed-keenable-is-indexing-the-web-for-ai-agents/"
    publisher: "TechCrunch"
  - title: "Search API leaderboard"
    url: "https://artificialanalysis.ai/agents/search-api"
    publisher: "Artificial Analysis"
  - title: "Keenable Search: Search Index score, performance and price"
    url: "https://artificialanalysis.ai/agents/search-api/keenable"
    publisher: "Artificial Analysis"
  - title: "String Web Access Fetch overview"
    url: "https://docs.usestring.ai/fetch/overview"
    publisher: "String"
  - title: "String Search API"
    url: "https://docs.usestring.ai/search"
    publisher: "String"
  - title: "String MCP server overview"
    url: "https://docs.usestring.ai/mcp/overview"
    publisher: "String"
  - title: "String Remote (hosted) MCP"
    url: "https://docs.usestring.ai/mcp/remote"
    publisher: "String"
  - title: "String pricing"
    url: "https://docs.usestring.ai/get-started/pricing"
    publisher: "String"
  - title: "TinySearch — TinyFish"
    url: "https://www.tinyfish.ai/search"
    publisher: "TinyFish"
  - title: "TinyFish documentation"
    url: "https://docs.tinyfish.ai"
    publisher: "TinyFish"
  - title: "TinySearch API reference"
    url: "https://docs.tinyfish.ai/tinysearch/reference"
    publisher: "TinyFish"
  - title: "TinyFetch API reference"
    url: "https://docs.tinyfish.ai/tinyfetch/reference"
    publisher: "TinyFish"
  - title: "TinyBrowser API reference"
    url: "https://docs.tinyfish.ai/tinybrowser/reference"
    publisher: "TinyFish"
  - title: "TinyFish MCP integration"
    url: "https://docs.tinyfish.ai/mcp-integration"
    publisher: "TinyFish"
  - title: "TinyFish pricing"
    url: "https://www.tinyfish.ai/pricing"
    publisher: "TinyFish"
related: ["tool:context-dev", "tool:tavily", "tool:exa", "tool:brave-search-api", "tool:parallel", "tool:keenable", "tool:jina-reader", "tool:firecrawl", "tool:tinyfish", "guide:jina-reader-api", "guide:do-ai-crawlers-read-llms-txt", "guide:mcp-server-token-overhead-benchmark", "guide:web-data-for-ai-agents", "guide:exa-vs-tavily"]
---

Most agent stacks waste money on web data in one of two ways: buying an extractor when they actually have a search-recall problem, or dumping 10,000 tokens of raw scraped page chrome into a frontier model on every query—paying far more in downstream LLM input tokens than the search API call ever cost.

Before you wire in any paid vendor, check Layer 0: in our [December 2026 audit of 20 major developer documentation sites](/guides/marketing/do-ai-crawlers-read-llms-txt), **14 of 20** (Stripe, Cloudflare, Vercel, Anthropic, GitHub Docs, Next.js, Linear, and others) returned clean Markdown directly when requested with `Accept: text/markdown`—in ~150 ms, at zero cost. Save paid search and extraction APIs for the open web, discovery queries, PDFs, client-rendered apps, and bot-protected sites.

When you do need a web API, split the job cleanly: **[Context.dev](/tools/context-dev)**, **[Tavily](/tools/tavily)** (owned by Nebius since February 2026), and **[TinyFish](/tools/tinyfish)** cover search plus extraction on one key (TinyFish adds browser automation and remote CDP sessions); **[Exa](/tools/exa)**, **[Brave Search API](/tools/brave-search-api)**, **[Parallel](/tools/parallel)**, and **[Keenable](/tools/keenable)** serve results from their own independent web indexes; and **[Jina Reader](/tools/jina-reader)**, **[Firecrawl](/tools/firecrawl)**, and **String** specialize in extraction, crawling, and tough targets.

## The ten APIs at a glance

| API | Primary strength | Index ownership | Official MCP | Free start (as of December 2026) | 2025–2026 status |
| --- | --- | --- | --- | --- | --- |
| [Context.dev](/tools/context-dev) | Search + scrape to Markdown or JSON Schema, crawl, answers | Not disclosed | Hosted OAuth (not OSS) | [1,000 credits/mo](https://www.context.dev/pricing), no card | Renamed from Brand.dev (Mar 2026); seed round (Oct 2026) |
| [Tavily](/tools/tavily) | All-in-one search, extract, crawl, map, research | Not disclosed | Hosted, MIT | 1,000 credits/mo, no card + keyless mode | Nebius-owned since Feb 2026 |
| [Exa](/tools/exa) | Semantic search, highlights, answers, Websets | Own | Hosted, MIT | Signup & monthly credits | Independent; Series C (May 2026) |
| [Brave Search API](/tools/brave-search-api) | Independent web search + token-budgeted LLM Context | Own | Local server, MIT | Monthly credits (card required) | LLM Context launched Feb 2026 |
| [Parallel](/tools/parallel) | Objective-based search (4 latency modes) + deep research | Own | Hosted, keyless (config MIT) | Monthly credits (card on file) | Series B (Apr 2026) |
| [Keenable](/tools/keenable) | Independent search (`pro`/`realtime`) + Markdown/JSON fetch | Own | Hosted, keyless or key (bridge MIT) | 100,000 req/mo, no card + 1,000 req/hr keyless | Public API Apr 2026; seed round (Aug 2026) |
| [Jina Reader](/tools/jina-reader) | Zero-setup URL/PDF-to-Markdown; search + read (`s.jina.ai`) | Third-party engines | Hosted, Apache-2.0 | 20 RPM keyless Reader; 10M free tokens per new key | Elastic-owned since Oct 2025 |
| [Firecrawl](/tools/firecrawl) | High-volume scrape, crawl, map, `/agent` extraction | Upstream provider + specialty indexes | Hosted, MIT | 1,000 credits/mo, no card + keyless MCP | Independent (AGPL-3.0 core) |
| [String](https://usestring.ai/) | Bot-protected & JS-heavy fetch, JSON Schema, CDP, multi-engine search | Third-party (Google, DuckDuckGo, Brave) | Hosted (keyless/OAuth/key); `@usestring/mcp` MIT | $1 (personal/disposable) or $5 (other) no-card credit + daily keyless tier | Independent; NYC-based |
| [TinyFish](/tools/tinyfish) | Search (TinySearch), fetch (TinyFetch), browser agent (TinyAgent), CDP browser (TinyBrowser), research | Not publicly stated | Hosted OAuth 2.1; local proxy `@tiny-fish/mcp` MIT | TinySearch (30/min, 500/hr) and TinyFetch (1,000 URLs/day) free on Hobby + $8 Wallet credit, no card | Independent; $47M Series A led by ICONIQ (Aug 2025) |

Prices change frequently; check each linked tool profile and vendor pricing page before locking in volume commitments.

## Live MCP startup context-token benchmark (December 2026)

Every one of these ten vendors now ships an official MCP server—and almost every comparison stops after pasting `claude mcp add`. In real coding-agent work, **how many context tokens the server dumps into `tools/list` on startup** matters just as much as REST latency, because your agent pays that schema tax on every single turn.

We probed all nine hosted Streamable HTTP endpoints live in **December 2026** (`initialize` + `tools/list`, no auth headers) to measure their exact unauthenticated schema footprints:

| Hosted MCP endpoint | Tools exposed | `tools/list` payload | Est. startup tokens | Handshake + list latency | Exposed tools *(sample)* |
| --- | ---: | ---: | ---: | ---: | --- |
| **Exa MCP** (`mcp.exa.ai/mcp`) | **2** | **2,761 B** | **~690** | 286 ms | `web_search_exa`, `web_fetch_exa` |
| **Jina MCP filtered** (`mcp.jina.ai/v1?include_tags=search,read`) | 7 | 6,187 B | **~1,547** | 234 ms | `read_url`, `search_web`, `search_arxiv`, `capture_screenshot_url`… |
| **Jina MCP default** (`mcp.jina.ai/v1`) | 12 | 8,898 B | ~2,224 | 134 ms | All 12 tools incl. `primer`, `guess_datetime_url`, `search_jina_blog` |
| **Keenable MCP** (`api.keenable.ai/mcp`) | 3 | 9,817 B | ~2,454 | 302 ms | `search_web_pages`, `fetch_page_content`, `get_billing` |
| **Firecrawl MCP** (`mcp.firecrawl.dev/v2/mcp`) | 3 | 18,995 B | ~4,749 | 160 ms | `firecrawl_scrape`, `firecrawl_search`, `firecrawl_parse` |
| **Parallel Search MCP** (`search.parallel.ai/mcp`) | 3 | 22,474 B | ~5,618 | 344 ms | `web_search`, `web_fetch`, `send_feedback` |
| **String MCP keyless** (`mcp.usestring.ai`) | 3 | 24,856 B | ~6,214 | 270 ms | `web_access_fetch`, `web_access_search`, `web_access_product_help` |
| **Context.dev MCP** (`mcp.context.dev/mcp`) | **51** | **178,880 B** | **~44,720** | 751 ms | 5 web tools (`web-scrape`, `web-search`…) + 46 brand/company/people tools |
| **Tavily MCP** (`mcp.tavily.com/mcp/`) | — | HTTP 401 | *Auth required* | 184 ms | Requires OAuth / key before `tools/list` |
| **TinyFish MCP** (`agent.tinyfish.ai/mcp`) | — | HTTP 401 | *Auth required* | 436 ms | Requires OAuth 2.1 Bearer token before `tools/list` |

*Token estimates use ~4 bytes/token over serialized JSON tool schemas. Brave's official `@brave/brave-search-mcp-server` runs locally over stdio/HTTP rather than hosted.*

Two findings here will immediately save you context budget:

1. **Tool count misleads badly.** Parallel (3 tools, ~5,618 tokens), Firecrawl (3 tools, ~4,749 tokens), and keyless String (3 tools, ~6,214 tokens) each carry 2×–3× more schema tokens than **all 12 tools of Jina MCP combined (~2,224 tokens)** because they pack verbose parameter descriptions and nested option schemas into each tool. **Exa MCP (~690 tokens)** is the leanest hosted search MCP we measured—nearly 9× lighter than String/Parallel and 65× lighter than unfiltered Context.dev.
2. **Watch Context.dev's 51-tool bundle before wiring it into a tight session.** Because Context.dev grew out of Brand.dev, its hosted MCP currently advertises 46 brand/company/people tools alongside its 5 web search and scrape tools—consuming **~44,720 tokens** on startup (over 22% of a 200K context window before your first message). If you only need Context.dev's web search and JSON scraping in an automated agent, call its REST API directly or scope tools cleanly rather than attaching all 51 MCP schemas to every coding session.

For Claude Code installation commands (note the filtered `?include_tags=search,read` flag on Jina):

```bash
# Exa (~690 startup tokens — lightest hosted search MCP)
claude mcp add --transport http exa https://mcp.exa.ai/mcp
# Jina (filtered to search+read: ~1,547 tokens vs ~2,224 unfiltered)
claude mcp add -s user --transport http jina 'https://mcp.jina.ai/v1?include_tags=search,read' \
  --header "Authorization: Bearer ${JINA_API_KEY}"
# Keenable (omit --header for keyless 1,000 req/hr tier)
claude mcp add keenable --transport http https://api.keenable.ai/mcp --scope user \
  --header "X-API-Key: keen_<your_key>"
# Firecrawl (keyless hosted)
claude mcp add --transport http firecrawl https://mcp.firecrawl.dev/v2/mcp
# Parallel Search MCP (keyless hosted)
claude mcp add --transport http "Parallel-Search-MCP" https://search.parallel.ai/mcp
# String (OAuth for all 9 tools; omit ?login and second line for keyless 3-tool tier)
claude mcp add --transport http --scope user string "https://mcp.usestring.ai?login"
claude mcp login string
# Tavily (OAuth)
claude mcp add tavily-remote-mcp --transport http https://mcp.tavily.com/mcp/
# Context.dev (OAuth: run /mcp to sign in; note 51-tool footprint)
claude mcp add --transport http context https://mcp.context.dev/mcp
# TinyFish (OAuth 2.1: sign in when browser opens, or run local proxy @tiny-fish/mcp with TINYFISH_API_KEY)
claude mcp add --transport http tinyfish https://agent.tinyfish.ai/mcp
```

For Brave, install `@brave/brave-search-mcp-server` locally with `BRAVE_API_KEY` (skip the deprecated `@modelcontextprotocol/server-brave-search` package still copied in older blog posts). See [adding MCP servers to Claude Code](/guides/mcp/claude-code-mcp-setup) and our [16-server MCP token overhead benchmark](/guides/mcp/mcp-server-token-overhead-benchmark) for deeper context budgeting.

## Three separate jobs (and the hidden downstream token bill)

Most bad vendor picks happen when teams treat search, extraction, and answer synthesis as interchangeable:

- **Search results** return ranked URLs and focused snippets so your agent decides what is worth opening (Brave Web Search, Exa `/search`, Parallel Search, Keenable Search, Tavily Search, Firecrawl `/search`, Context.dev `/web/search`, String `/v1/search`, TinyFish `TinySearch`).
- **Content extraction** turns a known URL into clean Markdown or schema-bound JSON (Jina Reader, Firecrawl, Context.dev, String, TinyFish `TinyFetch`, plus companion endpoints from Tavily, Exa, Parallel, Keenable, and Brave's LLM Context).
- **Synthesized answers** put a vendor-managed LLM between the search index and your app (Tavily `include_answer`, Exa `/answer`, Brave Answers, Parallel Responses, Context.dev `/web/answers`; String can surface Google AI Mode / AI Overviews; TinyFish's `TinyResearch` runs multi-source cited research reports rather than a single-turn answer endpoint).

Unless you are building a thin FAQ bot, **skip synthesized answer endpoints** when your own agent already runs a strong reasoning model. Answer endpoints hide source provenance behind a second model's summary and make debugging hallucinations harder. Better to feed tight, grounded excerpts straight into your own model—the [grounding](/glossary/grounding) loop detailed in our [agentic RAG guide](/guides/concepts/agentic-rag).

Also watch the **downstream token multiplier**: if an API costs $4 per 1,000 queries (typical December 2026 list pricing) and returns 10,000 tokens of raw scraped Markdown per query, 1,000 searches dump **10 million input tokens** into your LLM—which costs **$30+ on a $3/M input model**, nearly 8× more than the search API itself. Endpoints that return token-budgeted chunks, highlights, or JSON Schema fields (`Brave LLM Context`, `Exa highlights`, `Parallel` excerpts, `Keenable` excerpts, or `Context.dev` / `String` `jsonSchema`) often cut your *total* agent bill in half even when their per-call list price looks identical.

## Own index vs upstream search proxy

Whether a provider maintains its own crawler determines freshness control, ranking stability, and legal/upstream blast radius:

| API | Index source (per vendor docs) | Practical trade-off |
| --- | --- | --- |
| **Brave Search API** | Independent index (>30B pages; not a Google/Bing scraper) | Stable independent ranking + Goggles custom re-ranking |
| **Exa** | Own curated semantic index (vendor cites 1.4T tracked URLs) | Best meaning-based recall; weaker on exact obscure navigational queries |
| **Parallel** | Own agent-focused index + licensed Index by Parallel | Purpose-built excerpts and latency tiers without SERP churn |
| **Keenable** | Own crawler (`KeenableBot`; >100B docs per TechCrunch, Aug 2026) | Explicit `acquired_at` freshness timestamp on every hit |
| **Tavily** | Not disclosed | Fast all-in-one convenience; opaque ranking provenance |
| **Context.dev** | Not disclosed | Convenient single-key search+scrape; opaque search upstream |
| **Firecrawl** | Unnamed upstream search provider + own Research/Developer indexes | Great scrape front door, not a standalone general web index |
| **Jina (`s.jina.ai`)** | Third-party engines (Google on hosted; Google/Bing/cache in OSS) | Easy search+full-page combo; 10,000-token minimum per search |
| **String** | Third-party engines: Google (default), DuckDuckGo, or Brave + Google AI Mode | Exact Google SERP tabs/verticals when you explicitly want Google results |
| **TinyFish (`TinySearch`)** | Not publicly stated | One-key search, fetch, and browser automation; index sourcing not disclosed |

## The ten APIs, honestly assessed

### Context.dev: single-key search, scraping, and strict JSON Schema extraction

[Context.dev](https://www.context.dev) (formerly Brand.dev until March 2026; General Catalyst seed in October 2026) is built for teams that want search, full-page Markdown, and structured JSON extraction behind one key and one credit pool. `POST /web/scrape` lets you request Markdown, HTML, screenshots, CSS fields, highlights, and schema-enforced JSON in one call—reporting per-format success so a failed screenshot does not discard the Markdown. JavaScript rendering and managed proxies stay on by default, PDFs and Office docs up to 50 MiB work straight by URL, and authenticated browser profiles handle logged-in pages.

The JSON Schema endpoint is the sharpest feature because it replaces brittle post-scrape LLM parsing pipelines (use nullable fields so missing facts return `null` instead of guesses):

```bash
curl https://api.context.dev/v1/web/scrape \
  --request POST \
  --header "Authorization: Bearer $CONTEXT_DEV_API_KEY" \
  --header "Content-Type: application/json" \
  --data '{
    "url": "https://example.com",
    "formats": { "json": true },
    "jsonParams": {
      "schema": {
        "type": "object",
        "properties": {
          "title": { "type": "string" },
          "contact_email": { "type": ["string", "null"] }
        },
        "required": ["title", "contact_email"]
      },
      "instructions": "Use only facts stated on the page."
    }
  }'
```

`POST /web/search` (added May 2026) accepts natural language or Google operators, returns up to 100 relevance-tiered results, and can attach full Markdown per result in the same call. Around it sit site mapping, 500-page crawls, 100,000-URL batch jobs, webhook change monitors, and cited Answers. Plans start at [1,000 free credits/month](https://www.context.dev/pricing) (no card), SOC 2 Type II compliance is reported as of September 2026, and per-call zero data retention is available on request.

**Pick it** when you want one API to find pages and return clean Markdown or schema-validated JSON without gluing two vendors together. **Skip it** if you must self-host (hosted only), need verifiable independent-index provenance, or plan to attach its 51-tool MCP server unfiltered to a context-constrained coding agent.

Sources: [Context.dev](https://www.context.dev) · [Pricing](https://www.context.dev/pricing)

### Tavily: the default one-key bundle, now under Nebius

[Tavily](https://docs.tavily.com/documentation/api-reference/endpoint/search) became the default agent search tool because one credit pool covers Search, Extract, Crawl, Map, and asynchronous Research. Setting `include_answer` or `include_raw_content` lets a single call cover search plus reading, four depth tiers (`ultra-fast` through `advanced`) trade latency for recall (Tavily cites ~180 ms p50 search), and `X-Tavily-Access-Mode: keyless` lets you prototype Search and Extract without signing up.

The catch is post-acquisition uncertainty: **Nebius closed its acquisition of Tavily on February 19, 2026.** Tavily says endpoints, pricing behavior, and zero data retention are unchanged under the "Tavily by Nebius" brand, but neither company discloses search-index ownership or long-term independent pricing commitments.

**Pick it** for fast, low-friction prototyping where one SDK covers search and reading. **Skip it** (or keep it behind a thin adapter interface) if independent index transparency or guaranteed vendor independence is a hard requirement.

### Exa: best semantic discovery and leanest hosted MCP

[Exa](https://exa.ai/docs/reference/search) (independent; a16z Series C in May 2026) runs its own curated web index tuned for meaning-based retrieval rather than exact keyword overlap. `/search` exposes `lite` (fast, cached), `auto` (default), `deep-lite`, and `deep` (replacing legacy `instant`, `fast`, and `deep-reasoning` as of October 2026), returning full `text`, LLM-picked `highlights`, `summary`, or `outputSchema` structured fields. Websets, Monitors, and Exa Agent handle broader research workflows (replacing the retired Research API from April 2026).

In our live MCP probe, Exa also beat every competitor on startup context hygiene—just **2 tools and ~690 tokens** (`web_search_exa`, `web_fetch_exa`), usable casually without a key.

**Pick it** for research agents, competitive intelligence, and coding assistants where finding conceptually right sources—and keeping MCP context lean—matters most. **Skip it** for simple navigational/exact-phrase queries where keyword SERPs are cheaper and more predictable. See [Exa vs Tavily](/guides/comparisons/exa-vs-tavily) for the head-to-head breakdown.

### Brave Search API: independent index + token-budgeted LLM Context

[Brave](https://brave.com/search/api/) serves search over its own independent index (>30B pages) rather than reselling Google or Bing. Its most useful addition for AI engineers is the **LLM Context** endpoint (launched February 2026, included on the Search plan), which returns pre-extracted text, tables, and code chunks sized to a token budget—preventing runaway downstream LLM costs in one HTTP call:

```bash
curl "https://api.search.brave.com/res/v1/llm/context?q=mcp+server+token+overhead" \
  -H "X-Subscription-Token: $BRAVE_API_KEY"
```

Web Search also supports **Goggles** for custom domain boosting/re-ranking, and a separate Answers plan offers an OpenAI-compatible cited completions endpoint. The friction points: no official SDK, new accounts require a card even for free monthly credits, and the MIT MCP server runs locally rather than hosted.

**Pick it** when you want true index independence plus clean token-budgeted grounding chunks without paying for a separate scraper. **Skip it** if you want a zero-config hosted OAuth MCP server or no-card prototyping.

### Parallel: objective-driven search and long-running deep research

[Parallel](https://docs.parallel.ai/search/search-quickstart) (Sequoia Series B in April 2026) drops keyword queries in favor of a natural-language `objective` against its own index, offering four latency modes from `turbo` (~200 ms) to `advanced` (~3 seconds, default). Extract converts JS-heavy pages and PDFs to Markdown, OpenAI-compatible Responses/Chat endpoints emit cited answers, and the asynchronous **Task API** handles multi-minute-to-two-hour deep research jobs returning citations, reasoning, and confidence scores. Search and Extract are GA on `v1` (avoid legacy `/v1beta`); FindAll, Entity Search, and Chat remained beta as of September 2026.

**Pick it** when your app combines fast agent search with heavy asynchronous deep research from a single vendor on its own index. **Skip it** if you want lightweight MCP startup overhead—its 3-tool hosted Search MCP loaded **~5,618 tokens** in our live probe—or no-card REST signup.

### Keenable: huge free tier, independent index, and freshness timestamps

[Keenable](https://keenable.ai) (public API April 2026; $26M Accel seed August 2026) runs its own crawler (`KeenableBot`, >100B documents per TechCrunch) and stamps every search hit with `acquired_at` so your agent can reject stale pages programmatically instead of trusting ambiguous page dates. Search offers `pro` (deeper retrieval) and `realtime` (advertised <250 ms p95 US East), returning 10–50 results with domain and date filters; Fetch converts up to 20 URLs per POST call into Markdown, prompt answers, or JSON Schema output.

Its pricing is the most aggressive free on-ramp in the independent-index tier as of December 2026: **1,000 keyless requests/hour** per IP, **100,000 free requests/month** with a no-card key, then **$4 per 1,000 requests** from non-expiring prepaid credits ($1/1,000 on dedicated ≥100 RPS capacity). On Artificial Analysis's Search Index (dated November 19, 2026), Keenable `pro` tied Parallel `advanced` at 83 while averaging [15.8 seconds per task](https://artificialanalysis.ai/agents/search-api/keenable) against a 26.9-second median. Its hosted MCP stayed compact in our probe (3 tools, ~2,454 tokens). Check two production constraints: default org throughput is 10 RPS, and zero data retention is Enterprise-only rather than a console toggle.

**Pick it** when you want an independent index, explicit freshness timestamps, and 100K free monthly calls before spending a dollar. **Skip it** if you need long-running autonomous deep-research tasks or self-serve zero data retention today.

### Jina Reader: fastest zero-setup extractor, expensive snippet-only search

[Jina Reader](/tools/jina-reader) (Elastic-owned since October 9, 2025) wins on sheer simplicity: prefix any URL with `https://r.jina.ai/` for Markdown or PDF extraction with zero SDKs, keyless up to 20 RPM, and self-hostable via Apache-2.0 Docker (`ghcr.io/jina-ai/reader:oss`, though `ReaderLM-v2` weights remain CC-BY-NC 4.0). In our [live December 2026 Jina Reader benchmarks](/guides/advanced/jina-reader-api), `X-Engine: direct` fetched static pages in **614–934 ms** (2.8×–8.1× faster than default) and selector scoping + `X-Retain-Links: text` cut Wikipedia token bills by **62%**—while catching a silent HTTP 200 empty-body failure on a JS SPA when using `direct`.

Its search sibling `s.jina.ai` queries third-party engines, requires a key (HTTP 401 without one), and bills a **10,000-token minimum per query** even with `X-Respond-With: no-content`.

**Pick it** as the zero-friction extractor for known URLs and PDFs, paired with an independent search API—and always filter its MCP URL (`?include_tags=search,read`, ~1,547 tokens). **Skip `s.jina.ai`** if you only want ranked links/snippets without full-page bodies.

### Firecrawl: full-site crawling and self-hostable extraction workhorse

[Firecrawl](https://docs.firecrawl.dev/features/search) shines when a single-page read is not enough: `/scrape`, `/crawl`, `/map`, and `/agent` (successor to `/extract` as of September 2026) handle entire documentation trees, sitemap discovery, and structured site-wide ingestion, backed by an AGPL-3.0 open-source core (~179,000 GitHub stars as of September 2026) and a keyless hosted MCP server (3 tools, ~4,749 tokens in our probe). Its `/search` endpoint layers an unnamed upstream web search provider (plus Firecrawl's Research and Developer indexes) in front of its scraper.

**Pick it** when crawling, mapping, or monitoring whole sites at volume is the main workload—or when you need a self-hostable crawler. **Skip it** as your primary general web search index if ranking transparency matters.

### String: built for bot-protected pages, JS-heavy apps, and Google SERP verticals

[String](https://usestring.ai/) is built specifically for the URLs where plain fetchers and standard Markdown extractors hit 403s, empty JS shells, or bot walls. `POST /v1/fetch` (`https://request.usestring.ai/v1/fetch`) returns JSON, raw bytes, or clean Markdown while selecting JavaScript rendering, standard vs premium proxy tiers, and captcha solving automatically (captcha solving is on by default on `/v1/fetch` and toggleable per request via `solveCaptcha: false` or per key; new OAuth MCP keys start with captcha permission unchecked). Fetch also supports `jsonSchema` extraction (up to 10 nesting levels, 200 keys, 50 KB serialized, returning a structured fallback envelope on missing required fields), browser `actions`, PNG/JPEG screenshots, XHR capture, iframe extraction, custom headers, and non-GET HTTP methods (`POST`, `PUT`, `PATCH`, `DELETE`, `HEAD`, `OPTIONS`).

`POST /v1/search` queries Google (default), DuckDuckGo, or Brave with country/language controls, Google vertical tabs (`images`, `shopping`, `places`, `videos`, `books`, `forums`), raw Google HTML, optional streamed Google AI Overviews (`"aiOverview": true`, billed at 2× normal search), and Google AI Mode (`engine: "google_ai_mode"`). Surrounding fetch and search sit quote-and-approve `/v1/sitemap` crawls (up to 10,000 pages with a `budgetUsd` cap), remote Chrome CDP sessions over WebSocket (`wss://request.usestring.ai/v1/wss`, 30-min max / 5-min idle timeout) with saved browser contexts for Playwright/Puppeteer, typed Site Integrations (Yelp, Amazon, Reddit, SEC EDGAR, and more), a CLI (`string`), and Composer (limited beta as of December 2026).

Its hosted MCP server at `https://mcp.usestring.ai` works keyless within a daily allowance (3 tools, ~6,214 tokens in our live probe: `web_access_fetch`, `web_access_search`, `web_access_product_help`) or via OAuth/API key for all nine tools, alongside an MIT local stdio wrapper `@usestring/mcp`. Keyless REST/MCP allows 50 requests and 100 credits/day per IPv4 or IPv6 `/64` (1 credit standard fetch, 5 for `executeJS: true` or search, resetting 00:00 UTC); eligible new orgs receive $1 (personal/disposable email) or $5 (other emails) in no-card credit as of December 2026, and monthly fees roll into non-expiring USD balances. Check four billing/ops limits before scaling: String has no independent search index; `jsonSchema` charges its dynamic extraction fee even on `schema_mismatch` or `unparseable_output` fallbacks; destination `404`s (wrapped in HTTP `200`), blocked custom-header calls, and `502`s carrying `x-billed-request-type` are billed; and restricted destinations/methods require approval or KYC.

**Pick it** when your agent must reliably extract bot-protected storefronts, interactive JS apps, or specific Google SERP verticals that break simpler fetchers. **Skip it** if you need an independent web index (choose Exa, Brave, Parallel, or Keenable) or a self-hosted open-source extraction container (Firecrawl or Jina Reader).

### TinyFish: search, fetch, browser agent, and CDP sessions on one key

[TinyFish](https://www.tinyfish.ai/search) ([tool profile](/tools/tinyfish)) puts four core web APIs behind one `X-API-Key` header and one hosted MCP server: **TinySearch** for ranked web search, **TinyFetch** for page extraction, **TinyAgent** for goal-driven browser automation, and **TinyBrowser** for direct remote browser sessions over CDP. If an agent starts with search and Markdown extraction and later hits interactive forms, pagination, or authenticated dashboards, it stays on the same key and billing Wallet rather than adding a second browser vendor.

`TinySearch` (`GET https://api.search.tinyfish.ai`) returns ranked titles, snippets, and URLs across `domain_type` modes for general `"web"`, `"news"` (adding publisher and date), and `"research_paper"` (adding authors, venue, year, citation count, and `pdf_url`). It supports country and language targeting (with auto-resolution when only one is supplied), `include_domains` and `exclude_domains`, freshness windows (`recency_minutes`, `after_date` / `before_date`, or `pub_year_min` / `pub_year_max` for papers), pagination (`page` 0–10), and an optional `purpose` intent field. `TinyFetch` (`POST https://api.fetch.tinyfish.ai`) accepts up to 10 URLs per call and returns `markdown` (default), `html`, or a `json` document tree with per-URL `errors[]` so one failed URL does not sink the batch. It tries plain HTTP first and renders JavaScript-heavy SPAs in a real browser when needed, extracts PDFs and CSVs up to 50 MB (other documents up to 20 MB), and adds CSS `include_selectors` / `exclude_selectors`, `page_metadata`, link/image/iframe extraction, `ttl` cache control, stateless `ETag`/`Last-Modified` pass-through on single URLs, and beta-gated verbatim `highlights`.

When reading a static URL isn't enough, `TinyAgent` (`POST https://agent.tinyfish.ai/v1/automation/run`, `/run-async`, `/run-batch`, or `/run-sse`) uses TinyFish's web-native model (Mako) to navigate a live `lite` or `stealth` Chromium browser toward a natural-language `goal` and optional JSON `output_schema`, with live `streaming_url` previews, persistent login cookies via `TinyProfile`, and 1Password/Bitwarden sign-ins via `TinyVault`. `TinyBrowser` (`POST https://api.browser.tinyfish.ai`) returns a `cdp_url` WebSocket for Playwright or Puppeteer over a sticky US (or country-selected / custom) residential proxy. The same key also unlocks **TinyResearch** (cited multi-source reports, `$2` Deep or `$3` Max), **TinyMonitor** (scheduled page/topic change alerts, `$0.005` per completed check; failed checks are free), and **TinySet** (web-populated tables, `$0.10`/complete row).

The hosted MCP server at `https://agent.tinyfish.ai/mcp` signs in with OAuth 2.1 (and pairs with official connectors for ChatGPT, Claude, and Grok); for local-only clients or API-key auth in CI, TinyFish publishes an MIT-licensed local reverse proxy (`@tiny-fish/mcp`, Node.js >= 22). SDKs cover Python (`tinyfish`) and TypeScript (`@tiny-fish/sdk`), alongside a CLI (`@tiny-fish/cli`) and LangChain, Google ADK, LiteLLM, n8n, Dify, and Fireworks AI integrations. On [TinyFish's pricing](https://www.tinyfish.ai/pricing) (as of December 2026), there is no monthly subscription: on **Hobby** (free, no card required), `TinySearch` includes 30 requests/minute and **500 requests/hour** (resetting hourly) and `TinyFetch` includes 150 URLs/minute and **1,000 URLs/day** (resetting at 00:00 UTC); both keep working at a `$0` balance, and requests past the allowance pause until the next reset rather than being billed. Switching on **Builder** mode in your Wallet unlocks higher rate limits (150 req/min on TinySearch, 250 URLs/min on TinyFetch) and bills every request at `$0.005`/query and `$0.001`/URL (pausing the Hobby free allowance until you switch back). `TinyAgent` bills `$0.016`/step (inference, proxies, and anti-bot included) and `TinyBrowser` bills `$0.002`/browser-minute (`$0.12`/hour); new accounts start with `$8` in Wallet funds (`$10` minimum top-up).

Check three production details before standardizing on it: the core platform and Mako model are hosted-only proprietary SaaS (not self-hostable); default self-serve concurrency starts at 2 TinyAgent runs and 5 TinyBrowser sessions (TinyFish reports TinyBrowser session startup at 2 seconds p95, though navigating websites and completing multi-step tasks takes longer); and while TinyFish documents ISO 27001 certification, teams needing zero data retention or custom deployment terms should use an Enterprise contract.

**Pick it** when your agent needs free-capped web search and page fetch today and a direct upgrade path to goal-driven browser automation (`TinyAgent`) or remote CDP browsers (`TinyBrowser`) on one key and MCP server. **Skip it** if you need to self-host your extraction pipeline (Firecrawl or Jina Reader) or need higher default self-serve concurrency without upgrading.

Sources: [TinySearch](https://www.tinyfish.ai/search) · [TinyFish docs](https://docs.tinyfish.ai) · [Pricing](https://www.tinyfish.ai/pricing) · [MCP Integration](https://docs.tinyfish.ai/mcp-integration)

## Also on the shortlist

- **SerpApi:** Structured Google/Bing SERP JSON with no independent index; Google sued SerpApi in December 2025, though SerpApi states operations continue unchanged.
- **Perplexity Agent API & Search API:** Perplexity retired its legacy Sonar Chat Completions API (`/v1/sonar`) on September 27, 2026 in favor of its Agent API; its separate Search API returns ranked results from Perplexity's own index.
- **Linkup:** Ranked search, sourced answers, and structured output from its own index plus data partners, with a hosted MCP server.
- **You.com API:** Independent You.com index with search, contents, answer, and research endpoints plus hosted MCP.

## Run a 30-minute bake-off on your own queries

Vendor leaderboards never match your edge cases. Before wiring one provider into production:

1. **Pull 30–50 real failed or hard queries** from your agent logs—recent releases, obscure error strings, and ambiguous product names.
2. **Score retrieval and extraction separately.** Check top-5 recall on search, then inspect returned Markdown for nav chrome, missing tables, and broken code blocks.
3. **Measure total prompt cost, not just API price.** Multiply average returned tokens per query by your LLM's input rate—this is where `LLM Context`, `highlights`, and `jsonSchema` modes quietly win.
4. **Test the exact transport you will ship.** If you ship MCP, check startup `tools/list` tokens and truncation ceilings (not just REST curl scripts), and count p95 latency plus silent empty-200 failures.
5. **Confirm ZDR in writing** if user queries carry proprietary code or customer data—several vendors restrict zero data retention to Enterprise contracts.

## Bottom-line pairing guide

- **Layer 0 (always free):** Check `Accept: text/markdown` directly on modern developer docs before calling any third-party extractor.
- **One key for search + Markdown + JSON Schema:** Context.dev (or Tavily if you want the longest-running single-key bundle).
- **One key for search, fetch, and browser automation:** [TinyFish](/tools/tinyfish) (free Hobby caps on TinySearch and TinyFetch, plus TinyAgent and TinyBrowser on the same key and hosted OAuth MCP server).
- **Best semantic research + lightest hosted MCP (~690 tokens):** Exa.
- **Best independent index + huge no-card free tier (100K/mo):** Keenable.
- **Best independent index + token-budgeted grounding chunks:** Brave Search API (`LLM Context`).
- **Best search + multi-minute deep research:** Parallel.
- **Best single-URL/PDF quick extractor or whole-site crawler:** Jina Reader for ad-hoc URLs/PDFs; Firecrawl for crawls and self-hosting; String for bot-protected and JS-heavy targets.
- **Default production architecture:** Search on an independent index (Exa, Brave, Keenable, or Parallel), try native `Accept: text/markdown` on target URLs, and fall back to Jina Reader, Firecrawl, or String only when raw HTML or bot defenses require it. See [getting web data into AI agents](/guides/concepts/web-data-for-ai-agents) for the full pipeline, and always treat every fetched byte as untrusted input against [prompt injection](/guides/ai-safety/defending-prompt-injection).
