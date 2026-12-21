---
name: "TinyFish"
title: "TinyFish"
description: "Web infrastructure for AI agents on one API key: TinySearch, TinyFetch, TinyAgent browser automation, TinyBrowser CDP sessions, and a hosted MCP server."
date: 2026-12-16
updated: "2026-12-21"
reviewed: "2026-12-21"
url: "https://www.tinyfish.ai"
pricing: "freemium"
category: "platform"
repo: "https://github.com/tinyfish-io/tinyfish-mcp-server"
license: "MIT"
os: ["Web"]
color: "orange"
topics: ["ai-agents-systems", "mlops-ai-infra"]
audience: ["ai-engineers"]
tags: ["search", "web-data", "browser", "automation", "mcp", "api", "agents"]
featured: false
alternativeTo: ["browserbase", "firecrawl", "tavily", "exa", "parallel", "keenable", "jina-reader", "browser-use"]
sameAs:
  - "https://www.tinyfish.ai"
  - "https://docs.tinyfish.ai"
  - "https://github.com/tinyfish-io"
  - "https://www.npmjs.com/package/@tiny-fish/sdk"
  - "https://pypi.org/project/tinyfish/"
  - "https://x.com/Tiny_Fish"
  - "https://www.linkedin.com/company/tinyfish-ai"
related: ["guide:best-web-search-apis-for-ai-agents-2026", "guide:browser-agents-compared-2026", "guide:web-data-for-ai-agents", "tool:browserbase", "tool:firecrawl", "tool:tavily", "guide:claude-code-mcp-setup"]
summary: "TinyFish (reporting over 1M developers) puts four web APIs for AI agents behind one key and a hosted OAuth MCP server: TinySearch, TinyFetch, TinyAgent browser automation, and TinyBrowser remote stealth Chromium over CDP. TinySearch (500 req/hr) and TinyFetch (1,000 URLs/day) are free on Hobby; paid runs and Builder mode draw from a prepaid Wallet."
faq:
  - q: "What is TinyFish?"
    a: "TinyFish is a hosted web-infrastructure platform for AI agents that puts four core APIs behind one API key and one hosted MCP server: TinySearch (web search), TinyFetch (page extraction to Markdown, HTML, or JSON), TinyAgent (goal-driven browser automation powered by TinyFish's Mako web model), and TinyBrowser (remote stealth Chromium sessions over CDP). The same key also unlocks TinyResearch (cited reports), TinyMonitor (scheduled change alerts), and TinySet (web-populated datasets)."
  - q: "How much does TinyFish cost?"
    a: "As of December 2026, TinyFish uses pay-as-you-go prepaid Wallet billing with no recurring monthly subscription. On Hobby (free, no card required), TinySearch includes 30 requests/minute and 500 requests/hour and TinyFetch includes 150 URLs/minute and 1,000 URLs/day (both allowances reset daily at 00:00 UTC); both keep working at a $0 balance, and requests past the allowance pause until reset rather than being billed. On Builder, every request is billed at $0.005/query and $0.001/URL, with higher rate limits (switching to Builder pauses the Hobby free allowance until you switch back), and FastPass ($3 for 60 minutes) adds one hour of Builder limits with 2,000 searches and 2,000 URLs included without leaving Hobby. TinyAgent costs $0.016/step, TinyBrowser $0.002/browser-minute ($0.12/hour), TinyMonitor $0.005 per completed check (failed checks are free), TinyResearch $2 (Deep) or $3 (Max) per completed run, and TinySet $0.10/complete row. New accounts start with $8 in Wallet funds ($10 minimum top-up)."
  - q: "How does TinyFish compare to Browserbase, Firecrawl, and Tavily?"
    a: "Browserbase focuses on managed cloud browsers you drive with Playwright or Stagehand; TinyFish pairs remote CDP browsers (TinyBrowser) with a hosted natural-language web agent (TinyAgent) plus free-capped search (TinySearch) and extraction (TinyFetch) on one key. Against Tavily and Firecrawl, TinyFish adds stateful browser automation (TinyProfile and TinyVault for 1Password/Bitwarden logins) and direct CDP sessions alongside search and fetch, though TinyFish is hosted-only (not self-hostable like Firecrawl's AGPL-3.0 core) and does not publicly state search-index sourcing."
  - q: "How do I connect TinyFish to Claude Code over MCP?"
    a: "Run claude mcp add --transport http tinyfish https://agent.tinyfish.ai/mcp, restart Claude Code, and sign in with OAuth 2.1 when the browser opens (no API key needed). Clients that can't do OAuth can send a TinyFish API key in a request header instead, and local-only clients can use the MIT-licensed reverse proxy, @tiny-fish/mcp, which reads TINYFISH_API_KEY and forwards to the same server."
---

[TinyFish](https://www.tinyfish.ai) is a **hosted web-infrastructure and browser-automation platform for AI agents**, documented at [docs.tinyfish.ai](https://docs.tinyfish.ai). Rather than stitching together separate vendors for web search, page scraping, headless browsers, and browser agents, TinyFish puts four core APIs — **TinySearch**, **TinyFetch**, **TinyAgent**, and **TinyBrowser** — behind a single `X-API-Key` header, unified SDKs, a CLI, and one hosted OAuth MCP server. The same key also accesses three higher-level products built on top: **TinyResearch** (cited multi-source reports), **TinyMonitor** (scheduled page and topic change monitoring), and **TinySet** (web-populated structured datasets).

TinyFish (Tiny Fish, Inc., Los Altos, CA) was co-founded by Sudheesh Nair, Shuhao Zhang, and Keith Zhai, launched out of stealth in August 2025 with a $47 million Series A led by ICONIQ, and reports over 1M developers using its platform.

## Highlights

- **TinySearch (`GET https://api.search.tinyfish.ai`):** Structured web, news (`domain_type=news`), and academic paper (`domain_type=research_paper`) search returning ranked titles, snippets, URLs, and type-specific metadata (publisher/date for news; authors, venue, year, citation count, and `pdf_url` for papers). Supports country/language targeting, `include_domains` / `exclude_domains`, freshness windows (`recency_minutes`, `after_date` / `before_date`, or `pub_year_min` / `pub_year_max`), pagination (`page` 0–10), and an optional `purpose` intent field.
- **TinyFetch (`POST https://api.fetch.tinyfish.ai`):** Fetches up to 10 URLs per request and extracts clean `markdown` (default), `html`, or a `json` document tree with per-URL `errors[]` so one failing page does not fail the batch. Uses plain HTTP first and automatically falls back to browser rendering for JavaScript-heavy SPAs; supports PDF and CSV downloads up to 50 MB (other documents up to 20 MB), CSS `include_selectors` / `exclude_selectors`, `page_metadata`, `links` / `image_links` / `iframe_links`, `ttl` cache control, conditional `ETag`/`Last-Modified` pass-through on single URLs, and beta-gated verbatim `highlights`.
- **TinyAgent (`POST https://agent.tinyfish.ai/v1/automation/...`):** Goal-driven browser automation powered by TinyFish's web-native model (Mako). Pass a `url`, plain-English `goal`, and optional JSON `output_schema` over sync (`/run`), async (`/run-async`), batch (`/run-batch`, up to 100 runs), or SSE streaming (`/run-sse`). Includes `lite` and `stealth` Chromium profiles, country-selectable residential proxies, live `streaming_url` previews, step screenshots, and signed replay video links (`video_url`).
- **TinyBrowser (`POST https://api.browser.tinyfish.ai`):** Isolated remote stealth Chromium sessions returning a `cdp_url` WebSocket for Playwright, Puppeteer, or CDP clients plus a `base_url` for DevTools inspection (`/pages`). Routes through a sticky US residential proxy by default, with options for other ISO country codes, custom HTTP/HTTPS proxies, or direct connections (`enabled: false`), and explicit cleanup via `DELETE /{session_id}`.
- **Authenticated workflows (TinyProfile + TinyVault):** Save cookies, local storage, and session storage in a **TinyProfile** (`use_profile: true`) so recurring TinyAgent runs start signed in, and connect 1Password or Bitwarden through **TinyVault** (`use_vault: true`) so TinyFish can sign in or repair expired sessions without placing passwords in the prompt or agent context.
- **Hosted OAuth MCP server + SDKs + CLI:** One Streamable-HTTP MCP endpoint (`https://agent.tinyfish.ai/mcp`) authenticates with OAuth 2.1 and exposes tools across search, fetch, web automation, remote browsers, profiles, monitors, research, and datasets (exact subset varies by client). Official Python (`tinyfish`), TypeScript (`@tiny-fish/sdk`), CLI (`@tiny-fish/cli`), and MIT-licensed local MCP proxy (`@tiny-fish/mcp`) packages ship alongside integrations for LangChain, Google ADK, LiteLLM, Vercel, n8n, Dify, and Fireworks AI.

## In an AI-assisted workflow

For Claude Code, Codex, Cursor, or other MCP-compatible assistants, connect the hosted server and complete the browser OAuth sign-in:

```bash
# Claude Code (OAuth 2.1 — sign in when the browser opens)
claude mcp add --transport http tinyfish https://agent.tinyfish.ai/mcp

# Optional local proxy for API-key auth or local-only MCP clients (Node.js >= 22)
TINYFISH_API_KEY="sk-tinyfish-..." npx @tiny-fish/mcp
```

From Python, the same `TINYFISH_API_KEY` environment variable drives search, extraction, goal-based automation, and remote CDP browser creation:

```python
from tinyfish import TinyFish

client = TinyFish()  # reads TINYFISH_API_KEY

# 1. Search then read (free within Hobby allowances)
hits = client.search.query("Model Context Protocol specification")
pages = client.fetch.get_contents(urls=[hits.results[0].url], format="markdown")

# 2. Or hand an interactive task to TinyAgent with a plain-English goal
run = client.agent.run(
    url="https://example.com",
    goal="Extract the main heading and return JSON.",
)

# 3. Or create a remote stealth Chromium session for Playwright over CDP
session = client.browser.sessions.create(url="https://example.com")
print(session.cdp_url)  # connect via Playwright connect_over_cdp; end with DELETE https://api.browser.tinyfish.ai/{session_id}
```

> [!WARNING]
> Treat fetched pages and browser-extracted outputs as untrusted data to reduce [indirect prompt injection](/guides/ai-safety/defending-prompt-injection) risk. For TinyAgent runs, note that `status: "COMPLETED"` indicates the browser infrastructure finished cleanly, not that the goal succeeded — always inspect `result` before trusting downstream actions.

## Pricing

As of December 2026 on [tinyfish.ai/pricing](https://www.tinyfish.ai/pricing) and TinyFish's billing documentation, self-serve billing uses a **pay-as-you-go prepaid Wallet** with no recurring subscription or monthly minimum. Every account starts on **Hobby** (free allowances on TinySearch and TinyFetch, where requests past the cap pause until reset rather than being billed). Turning on **Builder** mode in your Wallet unlocks higher rate limits and bills every TinySearch and TinyFetch request (pausing the Hobby free allowance until you switch back to Hobby):

| Product | Self-serve rate | Default limits / notes |
| --- | --- | --- |
| **TinySearch** | Free on Hobby (`$0.00`); `$0.005`/query on Builder | Hobby: 30 req/min, 500 requests/hour (both allowances reset daily at 00:00 UTC); Builder: 150 req/min, every request billed |
| **TinyFetch** | Free on Hobby (`$0.00`); `$0.001`/URL on Builder | Hobby: 150 URLs/min, 1,000 URLs/day (both allowances reset daily at 00:00 UTC); Builder: 250 URLs/min, every request billed |
| **TinyAgent** | `$0.016` / step | Includes Mako model inference, proxies, anti-bot handling, and run storage; starts at 2 concurrent runs |
| **TinyBrowser** | `$0.002` / browser-minute (`$0.12`/hr) | Sticky residential proxy included by default; starts at 5 concurrent sessions |
| **TinyMonitor** | `$0.005` / completed check | Failed checks are free; up to 50 monitors per account |
| **TinyResearch** | `$2.00` (Deep) or `$3.00` (Max) / completed run | Up to 5 concurrent runs |
| **TinySet** | `$0.10` / complete row | Skipped, failed, and cancelled rows are free; up to 3 concurrent runs |

New accounts start with **$8 in Wallet funds** (no credit card required) so you can test TinyAgent and TinyBrowser before adding a card. For short bursts without switching off Hobby, **FastPass** (`$3` for 60 minutes) grants one hour of Builder limits with 2,000 searches and 2,000 URLs included before automatically reverting. Wallet top-ups have a **$10 minimum**, Purchased Balance does not expire (Promotional Balance expires after 12 months unless stated otherwise), and on Hobby TinySearch and TinyFetch keep working within their free allowances even at a `$0` balance. For wallet accounts in the rollout, TinyFish also supports agent-initiated top-ups ($10–$500 via Stripe Shared Payment Tokens) over the Machine Payments Protocol (MPP). Enterprise plans add custom rate limits and concurrency, SSO, audit logs, custom deployment, and contract SLAs.

## Good to know

- **Index provenance:** TinyFish does not publicly state search-index sourcing for `TinySearch`.
- **Hosted-only platform, MIT companion tools:** The core platform and Mako web model are proprietary SaaS, not self-hostable; TinyFish publishes MIT-licensed companion repositories on GitHub (`@tiny-fish/mcp` reverse proxy and `tinyfish-cookbook`). Pick [Firecrawl](/tools/firecrawl) or [Jina Reader](/tools/jina-reader) if self-hosting extraction is required.
- **Session isolation & startup timing:** TinyFish reports direct `TinyBrowser` session startup at 2 seconds (p95), though navigating websites and completing multi-step browser workflows takes longer. Direct `TinyBrowser` sessions do not persist cookies across sessions — use `TinyProfile` with `TinyAgent` when recurring runs need saved login state. As of December 2026, self-serve concurrency is 2 TinyAgent runs on Hobby, 5 on Builder, and 5 TinyBrowser sessions on both; Enterprise sets custom limits.
- **Security & enterprise terms:** TinyFish documents ISO 27001 certification at [trust.tinyfish.ai](https://trust.tinyfish.ai). Teams requiring zero data retention, custom deployment, SSO, or contract SLAs should review Enterprise terms before sending sensitive workloads.
- **Where it fits against alternatives:** Compare [Browserbase](/tools/browserbase) if you want higher default self-serve browser concurrency on fixed monthly plans, [Firecrawl](/tools/firecrawl) for whole-site crawling or AGPL-3.0 self-hosting, and [Tavily](/tools/tavily) for a single-key search-and-extract credit pool. See [Best Web Search APIs for AI Agents](/guides/comparisons/best-web-search-apis-for-ai-agents-2026) and [TinyFish alternatives](/tools/tinyfish/alternatives) for side-by-side trade-offs.
