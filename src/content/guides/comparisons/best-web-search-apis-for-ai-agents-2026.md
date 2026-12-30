---
title: "Best Web Search APIs for AI Agents in 2027: Tavily vs Exa vs Brave vs Parallel"
seoTitle: "Best Web Search APIs for AI Agents (2027): Tavily Alternatives"
description: "2027 web search APIs (checked Dec 30, 2026): Context.dev, Tavily, Exa, Brave, Parallel, Keenable, Jina, Firecrawl, String & TinyFish on MCP tokens & cost."
author: "Imtiaz Rayhan"
date: "2026-09-11"
updated: "2026-12-30"
reviewed: "2026-12-30"
depth: "cornerstone"
color: "green"
topics: ["ai-agents-systems", "rag-retrieval"]
audience: ["ai-engineers", "developers"]
tags: ["comparison", "best-of", "web-search", "search-api", "web-data", "mcp"]
keywords: ["tavily alternatives", "tavily competitors", "web search api for ai agents 2027", "tavily open source alternative", "tavily free alternative", "jina reader alternative", "tavily vs parallel", "exa vs tavily", "web search api for ai agents"]
summary: "For 2027 (checked Dec 30, 2026): Context.dev covers search + Markdown/JSON on one key, as do Tavily (now with Snapshot) and TinyFish (adding browser automation). Exa (Snapshot/Browse GA), Brave, Parallel, and Keenable run independent indexes. Jina Reader, Firecrawl (XHR capture), and String lead on extraction."
keyTakeaways:
  - "Before paying any extractor API for developer docs, try Accept: text/markdown directly—14 of 20 major docs sites now return native Markdown in ~150 ms for free."
  - "If you'd rather buy both jobs from one vendor, Context.dev covers search and scraping to Markdown or JSON that follows your schema on one key and one credit pool, with a hosted MCP server."
  - "MCP schema size varies 63x across hosted search servers (probed Dec 17, 2026): Exa ~669 tokens, filtered Jina ~1,701, Keenable ~2,388, Parallel ~3,630, keyless String ~5,826, Firecrawl ~7,501, and Context.dev ~42,294 for its full 50-tool platform. Claude Code's tool search defers those schemas by default; clients that load tools upfront pay in full."
  - "Your downstream LLM input bill usually dwarfs the search API fee: dumping 10,000 raw tokens per query burns 10M LLM tokens per 1,000 calls, making focused excerpts or JSON Schema extraction cheaper end-to-end."
  - "Brave, Exa, Parallel, and Keenable run their own web indexes; s.jina.ai and String query third-party engines; Firecrawl mixes an upstream provider with specialty indexes; Context.dev has its own research-paper index and uses upstream providers for some queries; Tavily and TinyFish do not publicly state index sourcing."
  - "Tavily (owned by Nebius since Feb 2026) and TinyFish also cover search + extraction behind one key, and TinyFish adds browser automation and CDP sessions on the same key; Firecrawl (AGPL-3.0) and Jina Reader (Apache-2.0, Elastic-owned since Oct 2025) are the main self-hostable extractors; String targets bot-protected and JS-heavy sites."
  - "Free starting points are easy to find: Parallel's, Firecrawl's, Keenable's, String's, and Context.dev's hosted MCP servers work without a key, Keenable's free key adds 100,000 requests a month with no card, and TinyFish's Hobby plan (no card) includes 500 TinySearch requests an hour and 1,000 TinyFetch URLs a day. Score 30 to 50 of your own agent queries on two candidates before committing, because every vendor benchmarks itself."
faq:
  - q: "What is the best Tavily alternative?"
    a: "It depends on which Tavily capability you rely on (Tavily has been owned by Nebius since February 2026). For search plus extraction behind one key, Context.dev pairs web search with Markdown and JSON Schema scraping, and TinyFish bundles TinySearch and TinyFetch with browser automation (TinyAgent) and remote CDP sessions (TinyBrowser). For independent search indexes, choose Exa, Brave Search API, Parallel, or Keenable. For pure extraction, Firecrawl, Jina Reader, and String specialize in turning pages into clean text."
  - q: "Which web search MCP server uses the fewest context tokens at startup?"
    a: "In our live December 17, 2026 Streamable HTTP tools/list probe, Exa's hosted MCP server was the lightest by far at 2 tools and 2,675 bytes (~669 tokens), followed by filtered Jina MCP (?include_tags=search,read: 7 tools, ~1,701 tokens) and Keenable MCP (3 tools, ~2,388 tokens). Context.dev's was the largest at 50 tools (~42,294 tokens) because it exposes its whole platform, including batch jobs and change monitors. Claude Code's tool search defers MCP schemas by default, so the size matters most in clients that load every tool upfront."
  - q: "What is Context.dev?"
    a: "Context.dev, formerly Brand.dev, is a web data API for AI agents. It scrapes any URL into Markdown or JSON that follows a JSON Schema you supply, searches the web, news, research papers, people, and companies, crawls sites, and answers research tasks with sources, all on one key. Basic web search and scraping also work without a key. Its hosted MCP server adds to Claude Code with one command and signs in with OAuth for the full toolset."
  - q: "Is there a free or open-source alternative to Tavily?"
    a: "Firecrawl's core is AGPL-3.0 and Jina Reader's pipeline is Apache-2.0, both self-hostable via Docker (extraction-first, not independent search indexes). For free hosted tiers, Parallel Search MCP, Firecrawl MCP, Keenable search/fetch (rate-limited per IP), Context.dev's basic search and scrape, and String MCP (within a daily keyless allowance) work without a key; Keenable adds 100,000 free requests/month with a no-card key, TinyFish includes 500 free TinySearch requests/hour and 1,000 free TinyFetch URLs/day on Hobby plus $8 in no-card starter Wallet funds, Tavily/Firecrawl/Context.dev start at 1,000 free credits/month with no card, and String gives eligible new organizations $1 (personal/disposable email) or $5 (other emails) in no-card credit."
  - q: "Tavily vs Parallel: which should I use?"
    a: "Choose Tavily for broad single-key coverage (search, extract, crawl, map, research) in one credit pool, now under Nebius. Choose Parallel for objective-based queries across four latency modes on its own index, plus asynchronous deep research via its Task API."
  - q: "What is a good Jina Reader alternative for AI agents?"
    a: "First check if the target site answers Accept: text/markdown natively for free. For arbitrary HTML sites, Firecrawl adds full-site crawling and mapping, while String handles bot-protected sites with automatic JS rendering, proxy routing, and default captcha solving. If you want text bundled with search results, Exa contents, Parallel Extract, Context.dev search highlights, and Brave LLM Context skip a separate scrape call."
  - q: "Which web search APIs run their own index?"
    a: "Brave, Exa, Parallel, and Keenable each state they serve results from their own web index. Jina's s.jina.ai queries third-party search engines (Google/Bing in OSS code), String queries Google, DuckDuckGo, or Brave, Firecrawl uses an unnamed upstream provider for general web search alongside specialty indexes, Context.dev has its own index of research papers and says some search queries also go to upstream providers, and Tavily and TinyFish do not publicly state index sourcing."
  - q: "What is Keenable?"
    a: "Keenable is a web search and fetch API for AI agents built on its own crawler (KeenableBot), index (>100B documents per TechCrunch, Aug 2026), and ranking. Search returns ranked pages with citable excerpts and acquired_at freshness timestamps in pro or realtime mode; Fetch turns any URL into clean Markdown, a prompt answer, or schema-matched JSON. It runs through REST, a hosted MCP server, SDKs, and a CLI. Search and fetch work without a key under per-IP limits; a free key adds 100,000 requests a month, and after that requests cost $4 per 1,000 (as of December 2026)."
  - q: "What is String?"
    a: "String is a web access API and MCP server built for fetching bot-protected and JS-heavy pages that block standard scrapers and agents. POST /v1/fetch returns JSON, raw bytes, or Markdown and picks JavaScript rendering, proxy tier, and captcha solving automatically, with optional JSON Schema extraction and browser actions; a separate WebSocket endpoint offers remote Chrome CDP sessions. POST /v1/search queries Google, DuckDuckGo, or Brave. Keyless fetch and search work within a daily allowance, and eligible new organizations get $1 in no-card credit with a personal or disposable email or $5 with other addresses."
  - q: "Which web search APIs have an official MCP server?"
    a: "All ten covered here. Context.dev, Tavily, Exa, Parallel, Keenable, Jina, Firecrawl, String, and TinyFish run hosted remote servers you can add to Claude Code with one command. Brave's official MIT-licensed server runs locally over stdio or HTTP."
  - q: "What is TinyFish?"
    a: "TinyFish is a hosted web-infrastructure platform for AI agents behind one API key and one hosted OAuth MCP server. On Hobby (free, no card required), TinySearch handles web, news, and research-paper search (30 requests/minute, 500 requests/hour) and TinyFetch extracts up to 10 URLs per call to Markdown, HTML, or JSON (1,000 URLs/day); both allowances reset daily at 00:00 UTC. On Builder, every request is billed at $0.005/query and $0.001/URL, with higher rate limits (or FastPass adds one hour of Builder limits for $3 with 2,000 searches and 2,000 URLs included); TinyAgent runs goal-driven browser automation ($0.016/step) and TinyBrowser provides remote stealth Chromium sessions over CDP ($0.002/minute). New accounts start with $8 in Wallet funds."
sources:
  - title: "Tavily Search API reference"
    url: "https://docs.tavily.com/documentation/api-reference/endpoint/search"
    publisher: "Tavily"
  - title: "Tavily Changelog"
    url: "https://docs.tavily.com/changelog"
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
  - title: "Exa Changelog"
    url: "https://exa.ai/changelog"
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
  - title: "Firecrawl Changelog"
    url: "https://www.firecrawl.dev/changelog"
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

When you do need a web API heading into **2027** (updated **December 30, 2026**), split the job cleanly: **[Context.dev](/tools/context-dev)** does both on one key, searching the web and scraping any URL into Markdown or schema-shaped JSON; **[Tavily](/tools/tavily)** (owned by Nebius since February 2026) is the established one-key default, and **[TinyFish](/tools/tinyfish)** covers search plus extraction on one key and adds browser automation and remote CDP sessions; **[Exa](/tools/exa)**, **[Brave Search API](/tools/brave-search-api)**, **[Parallel](/tools/parallel)**, and **[Keenable](/tools/keenable)** serve results from their own independent web indexes; and **[Jina Reader](/tools/jina-reader)**, **[Firecrawl](/tools/firecrawl)**, and **String** specialize in extraction, crawling, and tough targets.

## The ten APIs at a glance (2027)

*Checked December 30, 2026 against vendor changelogs, API references, and pricing pages.*

| API | Primary strength | Index ownership | Official MCP | Free start (checked Dec 30, 2026) | Status heading into 2027 |
| --- | --- | --- | --- | --- | --- |
| [Context.dev](/tools/context-dev) | Search + scrape to Markdown or JSON Schema, crawl, batch, monitors, answers | Own research-paper index; upstream providers for some queries | Hosted, keyless basics + OAuth (not OSS) | [1,000 credits/mo](https://www.context.dev/pricing), no card + keyless search and scrape | Renamed from Brand.dev (Mar 2026); seed round (Oct 2026) |
| [Tavily](/tools/tavily) | All-in-one search, extract, crawl, map, research + Snapshot | Not disclosed | Hosted, MIT | 1,000 credits/mo, no card + keyless mode | Nebius-owned (Feb 2026); Snapshot & Workspaces (Dec 2026) |
| [Exa](/tools/exa) | Semantic search, highlights, Snapshot, Agent Browse, Websets | Own | Hosted, MIT | Signup & monthly credits | Series C (May 2026); Snapshot & Agent Browse GA (Dec 2026) |
| [Brave Search API](/tools/brave-search-api) | Independent web search + token-budgeted LLM Context | Own | Local server, MIT | Monthly credits (card required) | LLM Context (Feb 2026); dated `Api-Version` headers |
| [Parallel](/tools/parallel) | Objective-based search (4 latency modes) + deep research | Own | Hosted, keyless (config MIT) | Monthly credits (card on file) | Series B (Apr 2026) |
| [Keenable](/tools/keenable) | Independent search (`pro`/`realtime`) + Markdown/JSON fetch | Own | Hosted, keyless or key (bridge MIT) | 100,000 req/mo, no card + keyless tier | Public API Apr 2026; seed round (Aug 2026) |
| [Jina Reader](/tools/jina-reader) | Zero-setup URL/PDF-to-Markdown; search + read (`s.jina.ai`) | Third-party engines | Hosted, Apache-2.0 | 20 RPM keyless Reader; 10M free tokens per new key | Elastic-owned since Oct 2025 |
| [Firecrawl](/tools/firecrawl) | High-volume scrape, XHR network capture, crawl, map, `/agent` | Upstream provider + specialty indexes | Hosted, MIT | 1,000 credits/mo, no card + keyless MCP | AGPL-3.0 core; zero-LLM XHR capture (Dec 2026) |
| [String](https://usestring.ai/) | Bot-protected & JS-heavy fetch, JSON Schema, CDP, multi-engine search | Third-party (Google, DuckDuckGo, Brave) | Hosted (keyless/OAuth/key); `@usestring/mcp` MIT | $1 (personal/disposable) or $5 (other) no-card credit + daily keyless tier | Independent; NYC-based |
| [TinyFish](/tools/tinyfish) | Search (TinySearch), fetch (TinyFetch), browser agent (TinyAgent), CDP browser (TinyBrowser), research | Not publicly stated | Hosted OAuth 2.1; local proxy `@tiny-fish/mcp` MIT | TinySearch (30/min, 500/hr) and TinyFetch (1,000 URLs/day) free on Hobby + $8 Wallet credit, no card | Independent; $47M Series A led by ICONIQ (Aug 2025) |

Prices change frequently; check each linked tool profile and vendor pricing page before locking in volume commitments.

## Live MCP startup context-token benchmark (December 2026)

Every one of these ten vendors now ships an official MCP server—and almost every comparison stops after pasting `claude mcp add`. In real coding-agent work, **how many context tokens the server dumps into `tools/list` on startup** matters just as much as REST latency, because a client that loads tools upfront pays that schema tax on every single turn. Claude Code is the exception: its [tool search](/guides/mcp/mcp-server-token-overhead-benchmark) is on by default and defers each schema until a tool is needed, so read these numbers as the cost in other clients, or with tool search off.

We probed all nine hosted Streamable HTTP endpoints live on **December 17, 2026** (`initialize` + `tools/list`, no auth headers, median latency of five runs) to measure their exact unauthenticated schema footprints:

| Hosted MCP endpoint | Tools exposed | `tools/list` payload | Est. startup tokens | Handshake + list latency | Exposed tools *(sample)* |
| --- | ---: | ---: | ---: | ---: | --- |
| **Exa MCP** (`mcp.exa.ai/mcp`) | **2** | **2,675 B** | **~669** | 370 ms | `web_search_exa`, `web_fetch_exa` |
| **Jina MCP filtered** (`mcp.jina.ai/v1?include_tags=search,read`) | 7 | 6,805 B | **~1,701** | 159 ms | `read_url`, `search_web`, `search_arxiv`, `capture_screenshot_url`… |
| **Jina MCP default** (`mcp.jina.ai/v1`) | 14 | 13,116 B | ~3,279 | 101 ms | All 14 tools incl. `primer`, `guess_datetime_url`, `extract_pdf` |
| **Keenable MCP** (`api.keenable.ai/mcp`) | 3 | 9,550 B | ~2,388 | 75 ms | `search_web_pages`, `fetch_page_content`, `get_billing` |
| **Firecrawl MCP** (`mcp.firecrawl.dev/v2/mcp`) | 3 | 30,002 B | ~7,501 | 43 ms | `firecrawl_scrape`, `firecrawl_search`, `firecrawl_parse` |
| **Parallel Search MCP** (`search.parallel.ai/mcp`) | 2 | 14,519 B | ~3,630 | 223 ms | `web_search`, `web_fetch` |
| **String MCP keyless** (`mcp.usestring.ai`) | 3 | 23,303 B | ~5,826 | 49 ms | `web_access_fetch`, `web_access_search`, `web_access_product_help` |
| **Context.dev MCP** (`mcp.context.dev/mcp`) | 50 | 169,177 B | ~42,294 | 292 ms | `web-search`, `web-scrape`, `web-crawl`, `web-map`, `web-answers`, plus company and people data, news, papers, batch jobs, and monitors |
| **Tavily MCP** (`mcp.tavily.com/mcp/`) | — | HTTP 401 | *Auth required* | 19 ms | Requires OAuth / key before `tools/list` |
| **TinyFish MCP** (`agent.tinyfish.ai/mcp`) | — | HTTP 401 | *Auth required* | 86 ms | Requires OAuth 2.1 Bearer token before `tools/list` |

*Token estimates use ~4 bytes/token over serialized JSON tool schemas. Brave's official `@brave/brave-search-mcp-server` runs locally over stdio/HTTP rather than hosted.*

Two findings here will immediately save you context budget:

1. **Tool count misleads badly.** Parallel (2 tools, ~3,630 tokens), keyless String (3 tools, ~5,826 tokens), and Firecrawl (3 tools, ~7,501 tokens) each carry more schema than **all 14 tools of Jina MCP combined (~3,279 tokens)** because they pack long parameter descriptions and nested option schemas into each tool. **Exa MCP (~669 tokens)** is the leanest hosted search MCP we measured, 11× lighter than Firecrawl.
2. **A broad server buys capability with schema.** Context.dev's MCP exposes its whole platform rather than two search tools: five web tools, eight for brand, company, people, news, and paper data, and the rest for parsing, batch jobs, change monitors, access policies, logs, and usage. That adds up to **~42,294 tokens** if your client loads every schema upfront. In Claude Code, tool search keeps them out of context until needed; in a client without deferred loading, enable only the tools you use or call its REST API.

For Claude Code installation commands (note the filtered `?include_tags=search,read` flag on Jina):

```bash
# Exa (~669 tokens of schema, the lightest hosted search MCP)
claude mcp add --transport http exa https://mcp.exa.ai/mcp
# Jina (filtered to search+read: ~1,701 tokens vs ~3,279 unfiltered)
claude mcp add -s user --transport http jina 'https://mcp.jina.ai/v1?include_tags=search,read' \
  --header "Authorization: Bearer ${JINA_API_KEY}"
# Keenable (omit --header for the keyless public tier)
claude mcp add keenable --transport http https://api.keenable.ai/mcp --scope user \
  --header "X-API-Key: keen_<your_key>"
# Firecrawl (keyless hosted)
claude mcp add --transport http firecrawl https://mcp.firecrawl.dev/v2/mcp
# Parallel Search MCP (keyless hosted)
claude mcp add --transport http "Parallel-Search-MCP" https://search.parallel.ai/mcp
# String (OAuth for the full toolset; omit ?login and the second line for the keyless 3-tool tier)
claude mcp add --transport http --scope user string "https://mcp.usestring.ai?login"
claude mcp login string
# Tavily (OAuth)
claude mcp add tavily-remote-mcp --transport http https://mcp.tavily.com/mcp/
# Context.dev (search and scrape work right away; run /mcp to sign in for the rest)
claude mcp add --transport http context https://mcp.context.dev/mcp
# TinyFish (OAuth 2.1: sign in when browser opens, or run local proxy @tiny-fish/mcp with TINYFISH_API_KEY)
claude mcp add --transport http tinyfish https://agent.tinyfish.ai/mcp
```

For Brave, install `@brave/brave-search-mcp-server` locally with `BRAVE_API_KEY` (skip the deprecated `@modelcontextprotocol/server-brave-search` package still copied in older blog posts). See [adding MCP servers to Claude Code](/guides/mcp/claude-code-mcp-setup) and our [16-server MCP token overhead benchmark](/guides/mcp/mcp-server-token-overhead-benchmark) for deeper context budgeting.

## Three separate jobs (and the hidden downstream token bill)

Most bad vendor picks happen when teams treat search, extraction, and answer synthesis as interchangeable:

- **Search results** return ranked URLs and focused snippets so your agent decides what is worth opening (Brave Web Search, Exa `/search`, Parallel Search, Keenable Search, Tavily Search, Firecrawl `/search`, Context.dev `/search`, String `/v1/search`, TinyFish `TinySearch`).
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
| **Tavily** | Not publicly stated | Fast all-in-one convenience: search, extract, crawl, and research in one credit pool |
| **Context.dev** | Own research-paper index (tens of millions of papers); some queries also go to upstream providers | Search, scraping, and structured JSON on one key, across five indexes (web, news, papers, people, companies) |
| **Firecrawl** | Unnamed upstream search provider + own Research/Developer indexes | Great scrape front door, not a standalone general web index |
| **Jina (`s.jina.ai`)** | Third-party engines (Google on hosted; Google/Bing/cache in OSS) | Easy search+full-page combo; 10,000-token minimum per search |
| **String** | Third-party engines: Google (default), DuckDuckGo, or Brave + Google AI Mode | Exact Google SERP tabs/verticals when you explicitly want Google results |
| **TinyFish (`TinySearch`)** | Not publicly stated | One-key search, fetch, and browser automation |

## Pick by need

- **You want search and extraction from one API.** Context.dev is built for this: one key covers search across web, news, papers, people, and companies, scraping to Markdown or JSON, crawling, and cited answers, so the agent doesn't need a second vendor to read what it finds. Tavily is the long-running alternative, with search, extract, crawl, and research in one credit pool, and TinyFish is the pick when the same key also has to drive a browser.
- **You want the Tavily experience from someone else.** Exa and Parallel are the closest full-stack substitutes, each covering search, content, answers, and longer research on its own index. Keenable covers the search-and-read core on its own index and publishes [migration guides](https://docs.keenable.ai/migrate.md) from Tavily, Exa, Brave, and eight other APIs. If you only need a search layer, Brave's Web Search is the leaner choice.
- **You need page content, not links.** Start with our [Jina Reader API guide](/guides/advanced/jina-reader-api) for single URLs and PDFs, and move to Firecrawl for crawls and volume. When target sites block agents with bot protection, JavaScript rendering, or captchas, String is built for reading them as clean Markdown or JSON Schema fields, with browser actions and remote Chrome sessions when a page needs clicks. Context.dev pairs its scraper with search on one key and fills a JSON Schema from each page when you need fields rather than prose.
- **You want a free or open-source option.** Firecrawl's AGPL-3.0 core and Jina Reader's Apache-2.0 pipeline self-host with Docker, though neither gives you an independent search index. Hosted and keyless: Parallel's Search MCP, Firecrawl's MCP, Keenable's search and fetch, Context.dev's basic search and scrape, and String's MCP within a daily allowance. With a free no-card account, TinyFish's Hobby plan includes 500 TinySearch requests an hour and 1,000 TinyFetch URLs a day.
- **You want an independent index.** Brave adds Goggles for custom re-ranking, Exa adds semantic retrieval, Parallel adds objective-based queries, and Keenable adds `acquired_at` index timestamps and a `realtime` mode.

## The ten APIs, honestly assessed

### Context.dev: single-key search, scraping, and strict JSON Schema extraction

[Context.dev](https://www.context.dev), called Brand.dev until March 2026, is built so an agent can find pages, read them, and pull structured fields out of them without a second vendor. `POST /web/scrape` turns a URL into any mix of Markdown, HTML, a screenshot, images, CSS-selected fields, highlights, or JSON in one call, and each output reports its own success, so a failed screenshot doesn't sink the Markdown. JavaScript rendering and managed proxies are always on, PDFs and Office documents up to 50 MiB scrape straight from a URL, and authenticated browser profiles handle pages behind a login.

The JSON output is the sharpest feature because it removes a parsing step. You pass a JSON Schema and optional plain-language instructions, and a model fills the schema from the page's Markdown, JSON-LD, and meta tags. Use nullable fields, so a fact the page doesn't state comes back as `null` instead of a guess:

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

Web search arrived in May 2026 and now sits behind one `POST /search` endpoint with five indexes: web, news, research papers, people, and companies. It takes natural language or Google-style operators (`site:`, `intitle:`, `"exact phrase"`), returns up to 100 results per call, and filters web results by domain, language, and publish date. Ask for `highlights` and each web or news result carries the passages that match the query, so an agent can often skip opening the page. Around search and scrape sit site mapping, crawls of up to 500 pages per call, batch jobs of up to 100,000 URLs, change monitors with webhooks, and an Answers endpoint that researches a task and returns JSON with its sources.

The hosted MCP server, live since August 2026, lets clients such as Claude Code, Cursor, and Codex use its `web-search` and `web-scrape` tools before you sign in, then uses OAuth for everything else, and it caps each tool response at 80,000 characters. SDKs cover TypeScript, Python, Ruby, Go, and PHP. Basic search (10 results) and scraping to Markdown or HTML work without a key, rate limited and never billed; a free key adds [1,000 credits a month](https://www.context.dev/pricing) with no card. Plans are sized by concurrent requests, Scale is the self-serve plan that includes zero data retention (set per request) and SSO, and the company reports SOC 2 Type 2 compliance. Two limits are worth knowing: it's hosted only, with no self-hosted edition, and its docs say some search queries also go to upstream search providers, which may keep their own logs. Context.dev raised a seed round led by General Catalyst in October 2026.

**Pick it** when an agent needs search, full-page Markdown, and schema-shaped JSON from one key and one credit pool: it's our pick for that job. **Skip it** if you need to self-host (choose Firecrawl) or an independent index matters most (Exa, Parallel, Brave, or Keenable). If your MCP client loads every schema upfront, call the REST API or enable only the tools you need.

Sources: [Context.dev](https://www.context.dev) · [Pricing](https://www.context.dev/pricing)

### Tavily: the default one-key bundle, now under Nebius

[Tavily](https://docs.tavily.com/documentation/api-reference/endpoint/search) became the default agent search tool because one credit pool covers Search, Extract, Crawl, Map, and asynchronous Research. Setting `include_answer` or `include_raw_content` lets a single call cover search plus reading, four depth tiers (`ultra-fast` through `advanced`) trade latency for recall (Tavily cites ~180 ms p50 search), and `X-Tavily-Access-Mode: keyless` lets you prototype Search and Extract without signing up. Late-December 2026 updates in the [Tavily changelog](https://docs.tavily.com/changelog) added **Tavily Snapshot** (December 22, 2026) for freezing the web at a fixed timestamp when backtesting or evaluating agents, alongside team **Workspaces** with scoped API keys and credit alerts.

The catch is post-acquisition uncertainty: **Nebius closed its acquisition of Tavily on February 19, 2026.** Tavily says endpoints, pricing behavior, and zero data retention are unchanged under the "Tavily by Nebius" brand, but neither company discloses search-index ownership or long-term independent pricing commitments.

**Pick it** for fast, low-friction prototyping where one SDK covers search and reading. **Skip it** (or keep it behind a thin adapter interface) if independent index transparency or guaranteed vendor independence is a hard requirement.

### Exa: best semantic discovery and leanest hosted MCP

[Exa](https://exa.ai/docs/reference/search) (independent; a16z Series C in May 2026) runs its own curated web index tuned for meaning-based retrieval rather than exact keyword overlap. `/search` exposes `lite` (fast, cached), `auto` (default), `deep-lite`, and `deep` (replacing legacy `instant`, `fast`, and `deep-reasoning` as of October 2026), returning full `text`, LLM-picked `highlights`, `summary`, or `outputSchema` structured fields. Websets, Monitors, and Exa Agent handle broader research workflows (replacing the retired Research API from April 2026). Two late-December 2026 releases ([Exa changelog](https://exa.ai/changelog)) expanded production coverage: **Exa Snapshot** graduated to GA on December 22 (`snapshotAsOf` over a >1T-version archive back to 2022 for leak-free agent backtesting), and **Agent Browse** reached GA on December 20 (`browse: true` on `POST /agent/runs` to invoke a live cloud browser for JS filters and forms).

In our live MCP probe, Exa also beat every competitor on startup context hygiene—just **2 tools and ~669 tokens** (`web_search_exa`, `web_fetch_exa`), usable casually without a key.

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

**Pick it** when your app combines fast agent search with heavy asynchronous deep research from a single vendor on its own index. **Skip it** if you want the lightest MCP schema (its 2-tool hosted Search MCP measured **~3,630 tokens** in our live probe, against Exa's ~669) or no-card REST signup.

### Keenable: huge free tier, independent index, and freshness timestamps

[Keenable](https://keenable.ai) sells web search for AI agents built on its own crawler, index, and ranking. Its crawler, `KeenableBot`, builds the index, which Keenable told TechCrunch holds more than 100 billion documents, and every search hit is stamped with `acquired_at` so your agent can reject stale pages programmatically instead of trusting ambiguous page dates. Search returns 10 ranked pages with citable excerpts by default and up to 50, filtered by site, excluded domains, and publish date. It has two modes: `pro`, the default, for deeper retrieval, and `realtime` for the fastest response (advertised under 250 ms at p95 from US East). Fetch turns any URL into clean Markdown, and its POST endpoint reads up to 20 pages per call and can return an answer to a prompt, or JSON that matches your schema, for each page.

Its pricing is the most generous free on-ramp in the independent-index tier as of December 2026. Search in either mode and fetch share one list price: with an API key and no card, **100,000 free requests a month**, then **$4 per 1,000 requests** from a prepaid balance that never expires. Dedicated capacity drops to $1 per 1,000 at 100 or more requests a second. Search, fetch, and the hosted MCP server also work without a key, under per-IP limits that Keenable says may change. SDKs cover Python, TypeScript, Go, and Rust, and a single-binary CLI adds Keenable to Claude Code, Codex, and other clients over MCP.

On Artificial Analysis's Search Index, which averages one answer model's scores on three question benchmarks (DeepSearchQA, BrowseComp, and AA-Omniscience) as it searches with each API, Keenable's `pro` mode scored 83 when we checked on December 17, 2026. That ranks fourth of 16 providers, level with Parallel's advanced mode and well above the median of 75, and it was the second-fastest of the 16 at [16.0 seconds per task](https://artificialanalysis.ai/agents/search-api/keenable) against a 22.8-second median, a time that covers the answer model's work as well as the searches. Its hosted MCP stayed compact in our probe (3 tools, ~2,388 tokens).

Two things to check before production: zero data retention is part of the Enterprise offer, with no console switch, and a key's default limit is 10 requests a second per organization, rising to 25 after $1,000 of top-ups in 90 days. Keenable released its API in April 2026 and announced a $26 million seed round led by Accel in August.

**Pick it** when you want an independent index, a fast mode, explicit freshness timestamps, and 100K free monthly calls before spending a dollar. **Skip it** if you also need long-running research or answer endpoints (Parallel or Exa) or self-serve zero data retention today.

### Jina Reader: fastest zero-setup extractor, expensive snippet-only search

[Jina Reader](/tools/jina-reader) (Elastic-owned since October 9, 2025) wins on sheer simplicity: prefix any URL with `https://r.jina.ai/` for Markdown or PDF extraction with zero SDKs, keyless up to 20 RPM, and self-hostable via Apache-2.0 Docker (`ghcr.io/jina-ai/reader:oss`, though `ReaderLM-v2` weights remain CC-BY-NC 4.0). In our [live December 2026 Jina Reader benchmarks](/guides/advanced/jina-reader-api), `X-Engine: direct` fetched static pages in **614–934 ms** (2.8×–8.1× faster than default) and selector scoping + `X-Retain-Links: text` cut Wikipedia token bills by **62%**—while catching a silent HTTP 200 empty-body failure on a JS SPA when using `direct`.

Its search sibling `s.jina.ai` queries third-party engines, requires a key (HTTP 401 without one), and bills a **10,000-token minimum per query** even with `X-Respond-With: no-content`.

**Pick it** as the zero-friction extractor for known URLs and PDFs, paired with an independent search API—and always filter its MCP URL (`?include_tags=search,read`, ~1,701 tokens). **Skip `s.jina.ai`** if you only want ranked links/snippets without full-page bodies.

### Firecrawl: full-site crawling and self-hostable extraction workhorse

[Firecrawl](https://docs.firecrawl.dev/features/search) shines when a single-page read is not enough: `/scrape`, `/crawl`, `/map`, and `/agent` (successor to `/extract` as of September 2026) handle entire documentation trees, sitemap discovery, and structured site-wide ingestion, backed by an AGPL-3.0 open-source core (~179,000 GitHub stars as of September 2026) and a keyless hosted MCP server (3 tools, ~7,501 tokens in our probe). On **December 21–22, 2026** ([Firecrawl changelog](https://www.firecrawl.dev/changelog)), Firecrawl added **native XHR/fetch network capture and zero-LLM deterministic extraction** across `/v2/scrape`, `/v2/batch/scrape`, and `/v2/crawl`—intercepting backend JSON API payloads during page load and extracting CSS-targeted fields, links, emails, and E.164 phones at the base 1-credit rate with zero LLM tokens. Its `/search` endpoint layers an unnamed upstream web search provider (plus Firecrawl's Research and Developer indexes) in front of its scraper.

**Pick it** when crawling, mapping, or monitoring whole sites at volume is the main workload—or when you need a self-hostable crawler. **Skip it** as your primary general web search index if ranking transparency matters.

### String: built for bot-protected pages, JS-heavy apps, and Google SERP verticals

[String](https://usestring.ai/) is a web access API and MCP server built specifically for the URLs where plain fetchers and standard Markdown extractors hit 403s, empty JS shells, or bot walls. `POST /v1/fetch` (`https://request.usestring.ai/v1/fetch`) takes a URL and returns JSON, raw bytes, or clean Markdown, deciding JavaScript rendering, standard vs premium proxy tiers, and captcha solving automatically (captcha solving is on by default on `/v1/fetch` and toggleable per request via `solveCaptcha: false` or per key; new OAuth MCP keys start with captcha permission unchecked). Fetch also supports `jsonSchema` extraction (up to 10 nesting levels, 200 keys, 50 KB serialized, returning a structured fallback envelope on missing required fields), browser `actions`, PNG/JPEG screenshots, XHR capture, iframe extraction, custom headers, and non-GET HTTP methods (`POST`, `PUT`, `PATCH`, `DELETE`, `HEAD`, `OPTIONS`).

`POST /v1/search` queries Google (default), DuckDuckGo, or Brave with country and language controls and returns structured organic results as JSON, plus Google vertical tabs (`images`, `shopping`, `places`, `videos`, `books`, `forums`), raw Google HTML, optional streamed Google AI Overviews (`"aiOverview": true`, billed at 2× normal search), and Google AI Mode (`engine: "google_ai_mode"`). Surrounding fetch and search sit quote-and-approve `/v1/sitemap` crawls (up to 10,000 pages with a `budgetUsd` cap), remote Chrome CDP sessions over WebSocket (`wss://request.usestring.ai/v1/wss`, 30-min max / 5-min idle timeout) with saved browser contexts for Playwright/Puppeteer, typed Site Integrations (Yelp, Amazon, Reddit, SEC EDGAR, and more), a CLI (`string`), and Composer (limited beta as of December 2026) for scheduled feeds.

Its hosted MCP server at `https://mcp.usestring.ai` works keyless within a daily allowance (3 tools, ~5,826 tokens in our live probe: `web_access_fetch`, `web_access_search`, `web_access_product_help`), or with browser OAuth sign-in (`https://mcp.usestring.ai?login`) or a Bearer API key for the full toolset. A separate `/integration` endpoint exposes the site integrations, and the local stdio package `@usestring/mcp` is MIT-licensed (calls still go to String's API over HTTPS). Keyless REST/MCP allows 50 requests and 100 credits/day per IPv4 or IPv6 `/64` (1 credit standard fetch, 5 for `executeJS: true` or search, resetting 00:00 UTC); eligible new orgs receive $1 (personal/disposable email) or $5 (other emails) in no-card credit as of December 2026, and monthly plans convert their fee into a rolling USD balance that doesn't expire and stays usable after cancellation. Check four billing/ops limits before scaling: String has no independent search index; `jsonSchema` charges its dynamic extraction fee even on `schema_mismatch` or `unparseable_output` fallbacks; destination `404`s (wrapped in HTTP `200`), blocked custom-header calls, and `502`s carrying `x-billed-request-type` are billed; and restricted destinations/methods require approval or KYC.

**Pick it** when your agent must read bot-protected storefronts, JS-heavy apps, interactive pages, or specific Google SERP verticals that break plain fetchers, with a keyless MCP tier and no-card signup credit to test on your own targets. **Skip it** if you need an independent web index (choose Exa, Brave, Parallel, or Keenable) or a self-hosted open-source extraction container (Firecrawl or Jina Reader).

### TinyFish: search, fetch, browser agent, and CDP sessions on one key

[TinyFish](https://www.tinyfish.ai/search) ([tool profile](/tools/tinyfish)) puts four core web APIs behind one `X-API-Key` header and one hosted MCP server: **TinySearch** for ranked web search, **TinyFetch** for page extraction, **TinyAgent** for goal-driven browser automation, and **TinyBrowser** for direct remote browser sessions over CDP. If an agent starts with search and Markdown extraction and later hits interactive forms, pagination, or authenticated dashboards, it stays on the same key and billing Wallet rather than adding a second browser vendor.

`TinySearch` (`GET https://api.search.tinyfish.ai`) returns ranked titles, snippets, and URLs across `domain_type` modes for general `"web"`, `"news"` (adding publisher and date), and `"research_paper"` (adding authors, venue, year, citation count, and `pdf_url`). It supports country and language targeting (with auto-resolution when only one is supplied), `include_domains` and `exclude_domains`, freshness windows (`recency_minutes`, `after_date` / `before_date`, or `pub_year_min` / `pub_year_max` for papers), pagination (`page` 0–10), and an optional `purpose` intent field. `TinyFetch` (`POST https://api.fetch.tinyfish.ai`) accepts up to 10 URLs per call and returns `markdown` (default), `html`, or a `json` document tree with per-URL `errors[]` so one failed URL does not sink the batch. It tries plain HTTP first and renders JavaScript-heavy SPAs in a real browser when needed, extracts PDFs and CSVs up to 50 MB (other documents up to 20 MB), and adds CSS `include_selectors` / `exclude_selectors`, `page_metadata`, link/image/iframe extraction, `ttl` cache control, stateless `ETag`/`Last-Modified` pass-through on single URLs, and beta-gated verbatim `highlights`.

When reading a static URL isn't enough, `TinyAgent` (`POST https://agent.tinyfish.ai/v1/automation/run`, `/run-async`, `/run-batch`, or `/run-sse`) uses TinyFish's web-native model (Mako) to navigate a live `lite` or `stealth` Chromium browser toward a natural-language `goal` and optional JSON `output_schema`, with live `streaming_url` previews, persistent login cookies via `TinyProfile`, and 1Password/Bitwarden sign-ins via `TinyVault`. `TinyBrowser` (`POST https://api.browser.tinyfish.ai`) returns a `cdp_url` WebSocket for Playwright or Puppeteer over a sticky US (or country-selected / custom) residential proxy. The same key also unlocks **TinyResearch** (cited multi-source reports, `$2` Deep or `$3` Max), **TinyMonitor** (scheduled page/topic change alerts, `$0.005` per completed check; failed checks are free), and **TinySet** (web-populated tables, `$0.10`/complete row).

The hosted MCP server at `https://agent.tinyfish.ai/mcp` signs in with OAuth 2.1 (and pairs with official connectors for ChatGPT, Claude, and Grok); clients that can't do OAuth can send an API key header instead, and for local-only clients TinyFish publishes an MIT-licensed local reverse proxy (`@tiny-fish/mcp`, Node.js >= 22). SDKs cover Python (`tinyfish`) and TypeScript (`@tiny-fish/sdk`), alongside a CLI (`@tiny-fish/cli`) and LangChain, Google ADK, LiteLLM, n8n, Dify, and Fireworks AI integrations. On [TinyFish's pricing](https://www.tinyfish.ai/pricing) (as of December 2026), there is no monthly subscription: on **Hobby** (free, no card required), `TinySearch` includes 30 requests/minute and **500 requests/hour** and `TinyFetch` includes 150 URLs/minute and **1,000 URLs/day** (both allowances reset daily at 00:00 UTC); both keep working at a `$0` balance, and requests past the allowance pause until the next reset rather than being billed. Switching on **Builder** mode in your Wallet unlocks higher rate limits (150 req/min on TinySearch, 250 URLs/min on TinyFetch) and bills every request at `$0.005`/query and `$0.001`/URL (pausing the Hobby free allowance until you switch back); for a short burst without leaving Hobby, **FastPass** (`$3` for 60 minutes) unlocks one hour of Builder limits with 2,000 searches and 2,000 URLs included. `TinyAgent` bills `$0.016`/step (inference, proxies, and anti-bot included) and `TinyBrowser` bills `$0.002`/browser-minute (`$0.12`/hour); new accounts start with `$8` in Wallet funds (`$10` minimum top-up).

Check three production details before standardizing on it: the core platform and Mako model are hosted-only proprietary SaaS (not self-hostable); self-serve concurrency is 2 TinyAgent runs on Hobby, 5 on Builder, and 5 TinyBrowser sessions on both (TinyFish reports TinyBrowser session startup at 2 seconds p95, though navigating websites and completing multi-step tasks takes longer); and while TinyFish documents ISO 27001 certification, teams needing zero data retention or custom deployment terms should use an Enterprise contract.

**Pick it** when your agent needs free-capped web search and page fetch today and a direct upgrade path to goal-driven browser automation (`TinyAgent`) or remote CDP browsers (`TinyBrowser`) on one key and MCP server. **Skip it** if you need to self-host your extraction pipeline (Firecrawl or Jina Reader) or need more than 5 concurrent agent runs without an Enterprise contract.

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
- **One key for search + Markdown + JSON Schema:** Context.dev, our pick for that job (or Tavily if you want the longest-running single-key bundle).
- **One key for search, fetch, and browser automation:** [TinyFish](/tools/tinyfish) (free Hobby caps on TinySearch and TinyFetch, plus TinyAgent and TinyBrowser on the same key and hosted OAuth MCP server).
- **Best semantic research + lightest hosted MCP (~669 tokens):** Exa.
- **Best independent index + low latency and a huge no-card free tier (100K/mo):** Keenable.
- **Best independent index + token-budgeted grounding chunks:** Brave Search API (`LLM Context`).
- **Best search + multi-minute deep research:** Parallel.
- **Best single-URL/PDF quick extractor or whole-site crawler:** Jina Reader for ad-hoc URLs/PDFs; Firecrawl for crawls and self-hosting; String for bot-protected and JS-heavy targets.
- **Default production architecture:** Search on an independent index (Exa, Brave, Keenable, or Parallel), try native `Accept: text/markdown` on target URLs, and fall back to Jina Reader, Firecrawl, or String only when raw HTML or bot defenses require it. See [getting web data into AI agents](/guides/concepts/web-data-for-ai-agents) for the full pipeline, and always treat every fetched byte as untrusted input against [prompt injection](/guides/ai-safety/defending-prompt-injection).
