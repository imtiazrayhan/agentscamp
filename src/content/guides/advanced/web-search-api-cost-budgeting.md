---
title: "How to Budget Web Search API Costs for AI Agents: Allowances, Retries, and Downstream Tokens"
seoTitle: "Web Search API Cost Budgeting for AI Agents (Pricing & Retries)"
description: "Model monthly web search API costs across Tavily, Exa, Brave, Parallel, Keenable, and Firecrawl: free allowances, retry rates, plan cliffs, and LLM token spend."
seoDescription: "Recalculate AI agent web search API costs across Tavily, Exa, Brave, Parallel, Keenable & Firecrawl with free allowances, retries, and LLM token math."
author: "AgentsCamp"
date: 2026-12-23
reviewed: 2026-12-23
depth: "cornerstone"
color: "green"
topics: ["ai-agents-systems", "rag-retrieval", "mlops-ai-infra"]
audience: ["ai-engineers", "developers"]
tags: ["web-search", "search-api", "cost-optimization", "tavily", "exa", "brave", "parallel", "keenable", "firecrawl"]
keywords: ["web search api cost calculator", "tavily vs exa pricing", "ai agent search api budget", "brave llm context token cost", "keenable 100k free tier", "firecrawl credit math"]
summary: "Budget an AI agent's web search layer by modeling free allowances, retry rates, extraction depth, and downstream LLM tokens together. At Dec 2026 rates on Claude Sonnet 5.6 ($2/MTok), a 20,000-task Tavily basic workload models to $449/mo ($220 API + $229 LLM), and escalating to advanced PAYG with 60% query retries and 10K-token raw scrapes jumps it to $2,000/mo."
keyTakeaways:
  - "Headline search prices ($1 to $12 per 1,000 requests) hide the real invoice driver: downstream LLM input tokens routinely exceed the search API fee by 2x to 14x when agents feed full scraped Markdown pages into frontier models."
  - "In our illustrative 20,000-task baseline workload on Claude Sonnet 5.6 ($2.00/MTok base input, 15% query retries, two trimmed 2,000-token fetches per task), monthly spend ranges from $229.00 on Keenable's 100,000-request free tier ($0 API) and $287.00 on Parallel fast + Extract fast to $449.00 on Tavily basic Startup ($469.00 PAYG) and up to $486.83 on Brave LLM Context at its 8,192-token default cap."
  - "Under an escalated workload (60% query retries, three raw 10,000-token Markdown scrapes per task, 25% fetch retry overhead), paying $160.00/mo for Brave LLM Context capped at 4,096 tokens (up to $422.14 total) beats a $0/mo free-tier Keenable scrape pipeline ($1,296.00 total) by at least $873.86/mo—67.4% less end-to-end spend."
  - "That verdict reverses completely on low-cost downstream models: below a $0.31/MTok LLM input break-even (such as Claude Haiku 5.5 at $0.10/MTok under 100K tokens), free-tier Keenable ($64.80/mo total) undercuts Brave LLM Context ($173.11/mo total) by 2.67x."
  - "Watch four vendor-specific billing traps documented in December 2026 rate cards: Keenable drops free monthly allowances from 100,000 to 1,000 requests on disposable or privacy email domains without a card; Exa bills each content type (text, highlights, summary) separately at $1/1,000 pages; Firecrawl charges 1 credit for 404/500 pages and +4 extra credits for structured JSON/Highlight formats; and Tavily doubles credit burn from basic to advanced across Search and Extract while /research burns 4-110 credits (mini) or 15-250 credits (pro) per call."
  - "Plan break-evens require reconciling live billing docs: Tavily Bootstrap ($100/15k) beats $0.008 PAYG at 13,500 credits when 1,000 monthly free credits apply and Startup ($220/38k) wins from 30,000 to 72,999 credits, while Firecrawl's own pages conflict on $5 pay-as-you-go increments—putting the Standard-to-Growth cutoff at 220,000 credits under firecrawl.dev/pricing ($5/2,000) versus 310,000 credits under docs.firecrawl.dev/billing ($5/3,500)."
faq:
  - q: "Why does downstream LLM token cost outweigh the web search API fee?"
    a: "A search API call typically bills $0.001 to $0.012 per request, whereas scraping three full pages at 10,000 tokens each sends 30,000 input tokens into your reasoning model—costing $0.06 per task on Claude Sonnet 5.6 ($2.00/MTok), or 5x to 60x the search call itself. Returning token-budgeted excerpts, highlights, or compressed chunks trims total spend far faster than haggling over $1/1,000 on search list prices."
  - q: "Do web search APIs charge for failed requests and HTTP 429 retries?"
    a: "Billing rules split across vendors as of December 2026. Tavily does not charge for failed extractions or failed map calls, Keenable does not charge failed HTTP/MCP calls (except Time Machine fetches after reading begins), Brave bills only successful requests, and Parallel explicitly states failed Task runs and unsuccessful Responses are not billed. Firecrawl waives credits on 401, 403, or 429 scrape blocks and empty failures, but charges 1 credit when a target server returns a 404 or 500 error page. Crucially, every vendor charges full price for HTTP 200 query reformulations when an agent retries a weak search result."
  - q: "When is Tavily's monthly subscription cheaper than pay-as-you-go credits?"
    a: "When your account retains the 1,000 monthly free credits alongside $0.008/credit PAYG, PAYG stays cheaper than the $30 Project plan ($24 vs $30 at 4,000 credits) all the way to 13,500 credits/month, where Bootstrap ($100 for 15,000 credits) takes over. Without free credits (billing from credit one at $0.008), Project wins from 3,750 to 12,749 credits and Bootstrap wins from 12,750 to 29,999. Above that, Startup ($220 for 38,000) wins from 30,000 to 72,999 credits, and Growth ($500 for 100,000) wins at 73,000+ credits. Count Search at 1 credit (basic, fast, or ultra-fast) or 2 credits (advanced) per query and Extract at 1 credit (basic) or 2 credits (advanced) per 5 successful URL extractions, with failed extractions uncharged."
  - q: "Should I upgrade Firecrawl from Standard to Growth as soon as I pass 100,000 credits?"
    a: "No, unless you need Growth's higher concurrency (50 concurrent browsers vs 25 on Standard), though the exact credit cutoff depends on which Firecrawl $5 top-up schedule applies to your account. Firecrawl's own documentation disagrees as of December 2026: firecrawl.dev/pricing lists 2,000 credits per $5 block on Standard (tying Growth's $399 at 220,000 credits), whereas docs.firecrawl.dev/billing lists 3,500 credits per $5 block on Standard (tying Growth at 310,000 credits). Check your live Firecrawl billing dashboard before upgrading anywhere between 100,001 and 310,000 credits."
  - q: "When does a free search allowance stop deciding the cheapest vendor?"
    a: "Two thresholds erase a free tier quickly: volume past the monthly cap and token bloat on expensive models. At 60,000 tasks/month (69,000 searches and 120,000 fetches, or 189,000 total operations), Keenable's 100,000 free requests leave 89,000 paid requests ($356 API), making Parallel fast plus Extract fast ($184 API) $172/mo cheaper. Even below 100,000 requests, dumping raw 10,000-token pages into a $2.00/MTok model costs more overall than paying $5/1,000 for token-budgeted grounding chunks."
sources:
  - title: "Tavily API credits"
    url: "https://docs.tavily.com/documentation/api-credits"
    publisher: "Tavily"
  - title: "Tavily Extract API reference"
    url: "https://docs.tavily.com/documentation/api-reference/endpoint/extract"
    publisher: "Tavily"
  - title: "Exa Pricing"
    url: "https://exa.ai/pricing"
    publisher: "Exa"
  - title: "Exa API Pricing"
    url: "https://exa.ai/docs/admin/pricing"
    publisher: "Exa"
  - title: "Exa Billing and Rate Limits"
    url: "https://exa.ai/docs/admin/billing"
    publisher: "Exa"
  - title: "Brave Search API"
    url: "https://brave.com/search/api/"
    publisher: "Brave"
  - title: "Brave LLM Context API documentation"
    url: "https://api-dashboard.search.brave.com/documentation/services/llm-context"
    publisher: "Brave"
  - title: "Parallel API Pricing"
    url: "https://docs.parallel.ai/getting-started/pricing"
    publisher: "Parallel Web Systems"
  - title: "Keenable Pricing"
    url: "https://docs.keenable.ai/pricing"
    publisher: "Keenable"
  - title: "Firecrawl Pricing"
    url: "https://www.firecrawl.dev/pricing"
    publisher: "Firecrawl"
  - title: "Firecrawl Billing documentation"
    url: "https://docs.firecrawl.dev/billing"
    publisher: "Firecrawl"
  - title: "Claude API Pricing"
    url: "https://platform.claude.com/docs/en/about-claude/pricing"
    publisher: "Anthropic"
  - title: "Jina Reader"
    url: "https://jina.ai/reader/"
    publisher: "Jina AI"
  - title: "jina-ai/reader repository"
    url: "https://github.com/jina-ai/reader"
    publisher: "Jina AI"
  - title: "Search API Leaderboard"
    url: "https://artificialanalysis.ai/agents/search-api"
    publisher: "Artificial Analysis"
related: ["guide:best-web-search-apis-for-ai-agents-2026", "guide:exa-vs-tavily", "guide:web-data-for-ai-agents", "guide:jina-reader-api", "guide:agentic-rag", "guide:coding-agent-cost-budget-retries-caching", "tool:tavily", "tool:exa", "tool:brave-search-api", "tool:parallel", "tool:keenable", "tool:firecrawl", "tool:jina-reader"]
---

Comparing web search APIs by list price per 1,000 requests will point you at the wrong provider. **Budget an AI agent's search stack as a coupled monthly system: net API bill after free allowances, query reformulation retries, extraction depth and format surcharges, and the downstream LLM input tokens required to read whatever the search layer returns.** Change one retry rate, leave one truncation cap at its default, or toggle structured extraction on, and the cheapest provider on the rate card turns into the most expensive pipeline in production.

Most vendor comparison guides—including our own [web search APIs roundup](/guides/comparisons/best-web-search-apis-for-ai-agents-2026), which owns index ownership, feature coverage, and MCP schema overhead—stop at headline request rates or single-call estimates. This guide owns the missing calculation layer for AI engineers and platform teams sizing production spend across [Tavily](/tools/tavily), [Exa](/tools/exa), [Brave Search API](/tools/brave-search-api), [Parallel](/tools/parallel), [Keenable](/tools/keenable), and [Firecrawl](/tools/firecrawl) (plus [Jina Reader](/tools/jina-reader) for token-metered extraction) before locking into annual commitments or shipping an agentic retrieval loop.

In our illustrative 20,000-task baseline workload on Claude Sonnet 5.6 with a 15% query retry rate, two trimmed 2,000-token fetches per task, 10% fetch retry overhead, and monthly free allowances applied, the deterministic Node.js calculation outputs tavily (basic Startup): $220.00 API + $229.00 LLM = $449.00/mo. When the same 20,000 tasks escalate to advanced depth on pay-as-you-go billing with no remaining free allowance, a 60% query retry rate, three raw 10,000-token scrapes per task, and 25% fetch retry overhead, the calculation jumps to tavily (advanced PAYG): $704.00 API + $1296.00 LLM = $2000.00/mo.

These deterministic offline calculations model December 2026 published vendor rate cards under stated query, retry, extraction, and token assumptions and cannot establish live search recall, extraction quality, endpoint latency, or actual production invoices.

## December 2026 unit prices, free allowances, and billing cliffs

Every provider in the agent web-search market meters a slightly different unit—requests, credits, pages, content types, or tokens—which is why raw price-per-1,000 tables hide real cost cliffs. Before comparing totals, normalize the documented billing mechanics from each vendor's pricing reference verified in December 2026.

*Table 1: Documented search, extraction, free-allowance, and failed-request rules verified against primary vendor pricing docs as of December 2026.*

| Provider | Search rate | Fetch / extract | Free allowance | Failed call rule |
| --- | --- | --- | --- | --- |
| [Keenable](/tools/keenable) | $4/1k (`pro` / `realtime`) | $4/1k pages (batch billed per page) | 100k req/mo (1k on privacy mail) | Failed calls free* |
| [Parallel](/tools/parallel) | $1 `turbo`/`fast`; $5 `basic`/`adv` | $1 `fast`; $5 `advanced` (Extract) | $5/mo credit (card required) | Failed Task/Resp. free |
| [Brave](/tools/brave-search-api) | $5/1k (`Search` / `LLM Context`) | Included in `LLM Context` call | $5/mo credit (card required) | Successful calls only |
| [Exa](/tools/exa) | $4 `lite`; $7 `auto`; $12 `deep` | $1/1k pages per content type | $10/mo Starter only (no rollover) | 402/429 rejected pre-run |
| [Tavily](/tools/tavily) | 1 cr `basic`/`fast`; 2 cr `adv` | 1 cr / 5 ok URLs (2 `adv`) | 1k credits/mo (hard stops) | Failed extracts/maps free |
| [Firecrawl](/tools/firecrawl) | 2 cr / 10 results | 1 cr / page (+4 cr JSON/Highlight) | 1k credits/mo (no card) | 401/403/429 free; 404/500 1 cr |

*\*Per [Keenable Pricing](https://docs.keenable.ai/pricing), failed HTTP and MCP calls are free except Time Machine fetches that return `not_captured` or fail after reading begins. Per [Parallel API Pricing](https://docs.parallel.ai/getting-started/pricing), failed Task runs and unsuccessful Responses are not billed; [Brave Search API](https://brave.com/search/api/) bills successful requests only.*

Four published nuances sit behind those compact rows and change real monthly budgets:

- **Extra results beyond 10 add linear surcharges.** Both [Exa's pricing page](https://exa.ai/pricing) and [Parallel's pricing documentation](https://docs.parallel.ai/getting-started/pricing) include up to 10 results in a base search call and bill `$1.00 per 1,000` extra results beyond 10. [Firecrawl Pricing](https://www.firecrawl.dev/pricing) charges `2 credits per 10 results` rounded up, so requesting 15 results doubles search credits to 4.
- **Starter resets and one-time bonuses do not offset steady-state paid spend.** Per [Exa's Billing and Rate Limits guide](https://exa.ai/docs/admin/billing), the free Starter plan resets a team's balance back to `$10` on the first of each month (never accumulating past `$10`) alongside a one-time `$10` onboarding bonus; moving to the paid Developer plan means adding a card and buying prepaid credits, so production budgets above `$10/month` should not deduct a recurring `$10` Starter rebate. Similarly, [Jina Reader](https://jina.ai/reader/) grants a one-time `10 million` free tokens on a new key (for non-commercial use) before prepaid packs (`1 billion` tokens for `$50`, or `$0.05/MTok`, with `s.jina.ai` enforcing a `10,000`-token minimum per search). Exclude one-time bonuses when forecasting month-three operating budgets.
- **Plan ceilings differ in how they fail.** Per [Tavily's credit documentation](https://docs.tavily.com/documentation/api-credits), the free Researcher tier (`1,000` credits/month, no card) hard-stops requests until the first of the next month unless PAYG (`$0.008/credit`) is enabled, while monthly tiers step through Project (`$30` / `4,000` credits), Bootstrap (`$100` / `15,000`), Startup (`$220` / `38,000`), and Growth (`$500` / `100,000`), returning HTTP `429` (rate limit), `432` (plan limit), or `433` (PAYG limit) when caps trip. On [Exa's billing docs](https://exa.ai/docs/admin/billing), hitting `$0` balance or an individual key spend cap returns HTTP `402 Payment Required`, while exceeding QPS (`10` QPS Starter, `25` QPS Developer—rising to `50` QPS after `$1,000` loaded in 30 days) returns HTTP `429`.
- **Firecrawl's own documentation conflicts on `$5` pay-as-you-go top-up increments.** Both [Firecrawl Pricing](https://www.firecrawl.dev/pricing) and [Firecrawl Billing Docs](https://docs.firecrawl.dev/billing) list Hobby (`$19/month`, `$16` annual, `15,000` credits—historically revised between `3,000`, `5,000`, and `15,000`), Standard (`$99/month`, `$83` annual, `100,000` credits), Growth (`$399/month`, `$333` annual, `500,000` credits), and Scale (`$749/month`, `$599` annual, `1,000,000` credits). However, `www.firecrawl.dev/pricing` lists `$5` top-up blocks of **`1,000` (Hobby), `2,000` (Standard), `2,500` (Growth), and `5,000` (Scale)** credits, whereas Firecrawl's billing docs on `docs.firecrawl.dev/billing` specify **`2,500` (single-team Free), `3,000` (Hobby), `3,500` (Standard), `4,000` (Growth), and `5,000` (Scale)** credits per `$5`. Because Firecrawl's own primary pages disagree, every Firecrawl calculation above `100,000` credits below reports **both** schedules side by side and withholds a single fixed upgrade cutoff until you verify the live increment shown in your Firecrawl billing dashboard.

## Baseline 20,000-task workload across six search APIs

To put all six vendors on one apples-to-apples budget, suppose an engineering team operates an interactive [agentic RAG](/guides/concepts/agentic-rag) or research assistant handling **`20,000` user tasks per month** (~667 tasks per day). Each task runs one web search and extracts two source pages—the standard find-then-fetch pattern described in [Getting Web Data into AI Agents](/guides/concepts/web-data-for-ai-agents).

Even in a healthy production deployment, traffic never runs at a clean 1.00× multiplier:

- **Agentic query retries (`queryRetryRate = 0.15`):** On 15% of tasks, the first search returns HTTP `200 OK` with thin or off-topic hits, so the agent reformulates and issues a second search. Because both calls succeed at the HTTP layer, every vendor bills all **`23,000` searches per month**.
- **Target URL fetches (`fetchesPerTask = 2`, `fetchRetryRate = 0.10`):** To deliver `40,000` usable source pages per month, the agent incurs `10%` fetch retry overhead—`4,000` failed fetch attempts across `44,000` total attempts (~`9.1%` per-attempt failure rate) from timeouts, 403 bot walls, or 404 dead links. On Firecrawl, we assume half of failed scrapes (`2,000`) are unbilled `401/403/429` blocks and half (`2,000`) are billed `404/500` error pages.
- **Trimmed downstream payloads on Claude Sonnet 5.6:** Suppose the pipeline keeps context disciplined—`1,500` tokens per search response and `2,000` tokens per fetched excerpt—and passes those tokens once into **Claude Sonnet 5.6** at its December 2026 published base input rate of **`$2.00/MTok`** from [Anthropic's Claude API Pricing](https://platform.claude.com/docs/en/about-claude/pricing). That yields `114.5M` LLM input tokens (`$229.00/month`) for every two-stage search-plus-fetch provider.
- **Single-call grounding on Brave LLM Context:** [Brave Search API](https://brave.com/search/api/) includes its `/res/v1/llm/context` endpoint under the same `$5.00/1,000` Search plan, returning pre-extracted grounding chunks governed by `maximum_number_of_tokens` (documented in the [Brave LLM Context API documentation](https://api-dashboard.search.brave.com/documentation/services/llm-context) as an approximate upper bound: default `8,192`, range `1,024`–`32,768`). Capping `maximum_number_of_tokens=4096` removes the separate fetch step (`0` fetch calls, up to `94.208M` LLM tokens = `$188.42/month` at cap).

*Table 2: Illustrative 20,000-task baseline budget (`23,000` searches, `40,000` successful fetches, `4,000` failed fetch retries, monthly recurring free allowances applied, Claude Sonnet 5.6 at `$2.00/MTok`). Brave LLM rows reflect cap-filled upper bounds; Exa Developer excludes Starter-only `$10` resets. Computed offline via `experiment.mjs`.*

| Provider configuration | API / mo | LLM / mo | Total / mo | Per 1k tasks |
| --- | ---: | ---: | ---: | ---: |
| Keenable `pro` (100k free) | $0.00 | $229.00 | $229.00 | $11.45 |
| Parallel `fast` + Extract `fast` | $58.00 | $229.00 | $287.00 | $14.35 |
| Brave `llm_context` (4,096 cap) | $110.00 | $188.42 | $298.42 | $14.92 |
| Firecrawl Standard (annual) | $83.00 | $229.00 | $312.00 | $15.60 |
| Firecrawl Standard (monthly) | $99.00 | $229.00 | $328.00 | $16.40 |
| Exa `lite` + `/contents` (Dev) | $132.00 | $229.00 | $361.00 | $18.05 |
| Parallel `advanced` + Ext. `fast` | $150.00 | $229.00 | $379.00 | $18.95 |
| Exa `auto` + `/contents` (Dev) | $201.00 | $229.00 | $430.00 | $21.50 |
| Tavily `basic` (Startup) | $220.00 | $229.00 | $449.00 | $22.45 |
| Tavily `basic` (PAYG) | $240.00 | $229.00 | $469.00 | $23.45 |
| Brave `llm_context` (8,192 def.) | $110.00 | $376.83 | $486.83 | $24.34 |

Three numbers in Table 2 deserve immediate attention before you write a single procurement ticket.

First, even on this disciplined, trimmed-excerpt workload, **downstream LLM input tokens (`$188` to `$377/month`) rival or exceed the search API bill on every vendor**. Picking between Exa `auto` (`$201` API) and Tavily `basic` Startup (`$220` API) moves the monthly bill by `$19.00`. Leaving Brave's `maximum_number_of_tokens` at its `8,192`-token default instead of capping it at `4,096` can add **up to `+$188.42/month`** unrounded (`$486.83` vs. `$298.42` rounded) when responses fill the cap—nearly ten times the Exa-versus-Tavily API spread.

Second, **extraction depth tiers swing monthly bills faster than headline search prices on Tavily and Parallel**. On Tavily, basic Extract bills `1` credit per `5` successful URL extractions (`40,000 / 5 = 8,000` credits, with failed extractions uncharged and Tavily's [Extract API reference](https://docs.tavily.com/documentation/api-reference/endpoint/extract) noting `include_usage` may even return `0` until cumulative successful extractions reach `5`), so `23,000` basic searches plus `40,000` basic extractions total `31,000` credits—fitting inside Startup (`$220.00` API, `$449.00` total) rather than PAYG (`$240.00` API, `$469.00` total). Toggling Tavily to `advanced` (`2` credits per search and `2` per `5` successful extractions) doubles burn to `62,000` credits, pushing Startup into `$192.00` of overage (`$412.00` API, `$641.00` total). On Parallel, moving Extract from `fast` (`$1/1,000 URLs`) to `advanced` (`$5/1,000 URLs`, which renders and interacts dynamically with pages) adds `+$160.00/month` on `40,000` URLs (`$218.00` API on `fast` search, `$310.00` API on `advanced` search, after the `$5` monthly credit).

Third, **Keenable's `100,000` free monthly requests reshape sub-100K budgets completely**: `23,000` searches plus `40,000` successful page fetches equals `63,000` operations, leaving `$0.00` in API fees on a standard work-email account. That advantage disappears sharply under two conditions we test below: signing up with a privacy-email domain without a card (`1,000`-request cap, jumping Keenable API cost from `$0` to `$248.00/month`) or crossing `100,000` operations per month.

## How query retries, depth escalation, and raw scrapes multiply spend

Real production pipelines rarely stay on clean baseline assumptions. Three ordinary engineering drifts compound at the same time during complex multi-hop agent loops:

1. **Query reformulations climb from 15% to 60%.** When users ask multi-constraint questions, an agentic loop runs an average of `1.6` searches per task (`32,000` billed searches/month) and inspects three source URLs instead of two (`60,000` successful fetches/month) while hitting `25%` fetch retry overhead (`15,000` failed attempts across `75,000` total attempts, or a `20.0%` per-attempt failure rate).
2. **A developer upgrades search depth to fix weak recall.** Switching Tavily from `basic` (`1` credit per search, `1` credit per `5` successful URL extractions) to `advanced` (`2` credits per search, `2` credits per `5` successful URL extractions) doubles credit burn immediately: `32,000` searches (`64,000` credits) plus `60,000` successful URL extractions (`12,000` five-URL blocks × `2` = `24,000` credits) total **`88,000` credits/month**. On pay-as-you-go billing (`$0.008/credit`, no free allowance), API spend climbs to **`$704.00/month`** (`$2,000.00/month` total including LLM tokens), while moving onto Tavily's Growth plan (`$500.00` for `100,000` credits) brings API spend to **`$500.00/month`** (`$1,796.00/month` total).
3. **Un-truncated full-page Markdown enters the LLM prompt.** Instead of extracting 2,000-token targeted chunks, the scraper hands back `10,000` tokens of full-page Markdown per URL (common on long API docs, pricing matrices, and news articles with related-story sidebars). Across `32,000` searches (`48.0M` tokens) and `60,000` fetched pages (`600.0M` tokens), downstream input volume swells to **`648.0M` tokens per month**—costing **`$1,296.00/month`** on Claude Sonnet 5.6 before a single output token or multi-turn replay is counted.

*Table 3: Illustrative escalated 20,000-task workload (`32,000` searches, `60,000` raw 10,000-token fetches, `15,000` failed fetch retries, Claude Sonnet 5.6 at `$2.00/MTok`, no free allowance except the labeled Keenable free-tier contrast). Ratio compares each escalated total against that provider's Table 2 baseline (Tavily rows compare against the `$449.00` Startup baseline; Brave against its `4,096`-token baseline; Firecrawl against Standard monthly).*

| Provider configuration | API / mo | LLM / mo | Total / mo | vs. Baseline |
| --- | ---: | ---: | ---: | ---: |
| Parallel `fast` excerpts (~16k ch) | $32.00 | $262.14 | $294.14 | 1.02× |
| Brave `llm_context` (4,096 cap) | $160.00 | $262.14 | $422.14 | 1.41× |
| Keenable `pro` + raw fetch (free) | $0.00 | $1,296.00 | $1,296.00 | 5.66× |
| Parallel `fast` + raw Ext. `fast` | $92.00 | $1,296.00 | $1,388.00 | 4.84× |
| Firecrawl Std (`docs` $5/3.5k) | $144.00 | $1,296.00 | $1,440.00 | 4.39× |
| Firecrawl Std (`pricing` $5/2k) | $179.00 | $1,296.00 | $1,475.00 | 4.50× |
| Exa `auto` + raw `/contents` | $284.00 | $1,296.00 | $1,580.00 | 3.67× |
| Keenable `pro` + raw (no free) | $368.00 | $1,296.00 | $1,664.00 | 7.27× |
| Tavily `adv` (Growth) | $500.00 | $1,296.00 | $1,796.00 | 4.00× |
| Tavily `adv` (PAYG) | $704.00 | $1,296.00 | $2,000.00 | 4.45× |

Notice two details in Table 3. First, Firecrawl's `131,500` monthly credits (`64,000` search + `60,000` successful scrapes + `7,500` billed `404/500` errors) land at **`$144.00` API (`9` top-up blocks, `$1,440.00` total)** under [Firecrawl Billing Docs](https://docs.firecrawl.dev/billing)'s `$5 / 3,500`-credit Standard increment versus **`$179.00` API (`16` blocks, `$1,475.00` total)** under [Firecrawl Pricing](https://www.firecrawl.dev/pricing)'s `$5 / 2,000`-credit increment—a `$35.00/month` spread purely from vendor documentation drift. Second, on multi-turn agents where retrieved pages stay in conversation history across turns, those `648.0M` tokens can be re-read repeatedly: on Anthropic's Messages API, a warm prompt cache cuts re-reads to `$0.10/MTok` (`0.05×`), whereas an expired 5-minute TTL re-bills them at `$2.50/MTok` (`1.25×`)—analyzed turn by turn in [How to Budget a Coding Agent Task](/guides/advanced/coding-agent-cost-budget-retries-caching). Even counting only the first read (`1×`), raw full-page extraction dominates every search API fee in Table 3.

## Why a $160 paid API beats a $0 free API on frontier models

Look closely at rows two and three of Table 3. Under the escalated 20,000-task workload, Keenable's `32,000` searches plus `60,000` successful fetches total `92,000` operations—still safely inside its `100,000`-request monthly free allowance (`$0.00` API cost). Yet piping three raw `10,000`-token pages per task into Claude Sonnet 5.6 pushes total monthly spend to **`$1,296.00/month`** (`$64.80` per 1,000 tasks).

Now compare that with paying **`$160.00/month`** (`$155.00` with Brave's `$5` monthly credit) for Brave `llm_context` capped at `maximum_number_of_tokens=4096` with zero separate full-page scrapes: `32,000` searches return at most `131.072M` tokens (up to `$262.14` on Sonnet 5.6), landing at **up to `$422.14/month`** (`$21.11` per 1,000 tasks). **Paying `$160.00/month` for a token-budgeted grounding endpoint saves at least `$873.86/month` (`67.4%`) over a `$0.00/month` free API dumping un-trimmed Markdown.**

The exact same mechanism drives Parallel `fast` in excerpts-only mode (`$32.00` API + `$262.14` LLM = `$294.14/month` when capping Parallel's character-based `max_chars_total` parameter near `~16,384` characters, approximating `4,096` tokens at ~4 characters/token) and Exa's `highlights` mode when highlights eliminate separate full-page fetches. It also explains why [Artificial Analysis's Search API Leaderboard](https://artificialanalysis.ai/agents/search-api) tracks combined answer-model plus search cost per task rather than search API price alone, and why Jina's `s.jina.ai` can look deceptively cheap on paper (`10,000`-token minimum per search at `$0.05/MTok` equals just `$0.50 per 1,000` searches in Jina fees) while blowing up your downstream LLM budget if you pass all five full scraped pages straight into a frontier model without stripping boilerplate.

## Four documented billing traps that break search budgets

Across the primary vendor docs verified in December 2026, four specific configuration traps quietly inflate monthly invoices even when query volume stays flat:

1. **Keenable's 100× privacy-email free-tier cliff.** Per [Keenable Pricing](https://docs.keenable.ai/pricing), an API key normally unlocks `100,000` free requests per month with no card—but sign-ups using a disposable or privacy email domain (such as Proton) start at **`1,000` requests per month** until a payment card is saved. On our 20,000-task baseline (`63,000` ops), hitting that cap flips Keenable from `$0.00` API (`$229.00` total) to **`$248.00` API (`$477.00` total)**—worse than Exa `auto` (`$430.00`) and Tavily `basic` Startup (`$449.00`).
2. **Exa double-billing multiple content types on the same URL.** Per [Exa's API Pricing documentation](https://exa.ai/docs/admin/pricing), `/contents` charges `$1.00 per 1,000 pages` **per content type** (text, highlights, or AI summary). An SDK wrapper that defaults to requesting both `text: true` and `highlights: true` (or adds `summary: true`) doubles the `/contents` line immediately—adding `$40.00/month` on our 40,000-fetch baseline (`exa (auto Developer): $241.00 API + $229.00 LLM = $470.00/mo`) before counting the extra downstream LLM tokens from sending duplicate text. See [Exa vs Tavily](/guides/comparisons/exa-vs-tavily) for when Exa's highlights alone suffice.
3. **Firecrawl's `+4` credit structured-format surcharge and `404/500` error billing.** On [Firecrawl Pricing](https://www.firecrawl.dev/pricing) and [Firecrawl Billing Docs](https://docs.firecrawl.dev/billing), switching a scrape call from plain Markdown (`1` credit/page) to JSON, Question, or Highlight format adds **`+4` extra credits per page** (`5` credits/page total). Turning that on across our baseline (`42,000` billed pages) rockets monthly credits from `88,000` to `256,000`—jumping Standard (`$99/month`) to **`$324.00/month` API (`$553.00` total)** via `45` Standard top-up blocks under `docs.firecrawl.dev/billing` (`$5 / 3,500` cr), or forcing an upgrade to Growth at **`$399.00/month` API (`$628.00` total)** under `firecrawl.dev/pricing` (`$5 / 2,000` cr). Separately, while Firecrawl waives credits on `401`, `403`, and `429` blocks, it still bills `1` credit (plus format add-ons) on `404` and `500` pages—so crawling stale URL lists burns credits even when no valid document comes back.
4. **Tavily's `advanced`-depth 2× multiplier and unbounded `/research` calls.** Per [Tavily's API credits guide](https://docs.tavily.com/documentation/api-credits), Extract bills `1` credit per `5` successful URL extractions in `basic` mode and `2` credits per `5` in `advanced` mode, with failed extractions uncharged (the [Extract API reference](https://docs.tavily.com/documentation/api-reference/endpoint/extract) explicitly notes `include_usage` may show `0` until cumulative successful extractions reach `5`). The real budget trap on Tavily is depth and endpoint creep: toggling Search and Extract from `basic` to `advanced` doubles our `20,000`-task baseline from `31,000` to `62,000` credits—pushing Startup from `$220.00` to **`$412.00` API (`$641.00` total)**—while exposing `/research` to an autonomous agent without a hard call gate lets each request burn **`4` to `110` credits (`mini`)** or **`15` to `250` credits (`pro`)**, enough for `40` runaway `pro` calls to consume up to `10,000` credits (`$80.00` on PAYG) overnight.

## Optimal plan break-evens on Tavily and Firecrawl

Credit-tier subscriptions create staircase pricing where staying on PAYG or buying `$5` top-up blocks beats upgrading a fixed plan across wide volume bands. Computing exact crossover points from December 2026 published rate cards prevents paying for unused capacity that expires at month end (neither Tavily nor Firecrawl Hobby/Standard/Growth rolls unused monthly plan credits forward; Firecrawl Scale allows one-month rollover).

*Table 4: Published monthly break-even bands for Tavily ([Tavily API Credits](https://docs.tavily.com/documentation/api-credits)) and Firecrawl ([Firecrawl Billing Docs](https://docs.firecrawl.dev/billing) vs. [Firecrawl Pricing](https://www.firecrawl.dev/pricing), monthly list rates) as of December 2026. On exact price ties, the higher tier wins on included credits and concurrency.*

| Provider & tier | Fixed / mo | Included cr | Overage / $5 block | Cheapest band |
| --- | ---: | ---: | --- | --- |
| Tavily Researcher | $0 | 1,000 | Hard stop | 0 – 1,000 cr |
| Tavily PAYG (1k free) | $0 | 1,000 free | $0.008 / cr | 1,001 – 13,499 cr |
| Tavily Project (no free) | $30 | 4,000 | $0.008 / cr | 3,750 – 12,749 cr* |
| Tavily Bootstrap | $100 | 15,000 | $0.008 / cr | 13,500 – 29,999 cr |
| Tavily Startup | $220 | 38,000 | $0.008 / cr | 30,000 – 72,999 cr |
| Tavily Growth | $500 | 100,000 | $0.008 / cr | 73,000+ cr |
| Firecrawl Free (1-team) | $0 | 1,000 | docs: $5/2.5k; pr.: n/a | 0–8.5k (docs); 0–1k (pr.) |
| Firecrawl Hobby | $19 | 15,000** | docs: $5/3k; pr.: $5/1k | 8.5k–60k (docs); 1k–30k (pr.) |
| Firecrawl Standard | $99 | 100,000 | docs: $5/3.5k; pr.: $5/2k | 60k–306.5k (docs); 30k–218k (pr.) |
| Firecrawl Growth | $399 | 500,000 | docs: $5/4k; pr.: $5/2.5k | 306.5k–776k (docs); 218k–672.5k (pr.) |
| Firecrawl Scale | $749 | 1,000,000 | $5 / 5,000 cr (both) | 776k+ (docs); 672.5k+ (pr.) |

*\*Tavily Project (`$30` for `4,000` credits) only beats PAYG when the `1,000` free monthly credits do not apply (breaking even at `3,750` credits vs. raw `$0.008/credit` PAYG, and yielding to Bootstrap at `12,750` credits). When PAYG bills only above `1,000` free monthly credits, `4,000` credits cost `$24.00` on PAYG vs. `$30.00` on Project—so PAYG beats Project outright until Bootstrap takes over at `13,500` credits (`$100.00`).*

*\*\*Confirm Hobby's live credit bucket on `firecrawl.dev/pricing` before committing; Firecrawl has adjusted Hobby historically between `3,000`, `5,000`, and `15,000` credits. On Firecrawl's `$5` staircase, each tier ties the next plan during its final `$5` block before exceeding it: Hobby ties Standard (`$99`) at `60,001–63,000` credits (`docs`) or `30,001–31,000` (`pricing`); Standard ties Growth (`$399`) at `306,501–310,000` (`docs`) or `218,001–220,000` (`pricing`); Growth ties Scale (`$749`) at `776,001–780,000` (`docs`) or `672,501–675,000` (`pricing`).*

The Firecrawl Standard-to-Growth gap is the biggest immediate savings lever—and the sharpest illustration of why reconciling conflicting vendor docs pays off. On Workload 2 (`131,500` Firecrawl credits), jumping straight to Growth costs `$399.00/month`. Staying on Standard (`$99` for `100,000` credits) costs **`$144.00/month`** under `docs.firecrawl.dev/billing` (`9` blocks of `3,500` credits = `$45`, saving `$255.00/month` or `$3,060/year`) or **`$179.00/month`** under `firecrawl.dev/pricing` (`16` blocks of `2,000` credits = `$80`, saving `$220.00/month` or `$2,640/year`) whenever Standard's `25` concurrent browsers suffice. Between `220,000` and `310,000` credits/month, however, the two Firecrawl pages give opposite upgrade calls—so check your live Firecrawl billing settings before deciding whether to upgrade to Growth in that band.

## Three conditions that reverse the provider ranking

No single provider stays cheapest across every model tier, traffic scale, or latency budget. Three concrete quantitative thresholds flip our baseline and stress-test recommendations:

1. **Swapping to a low-cost downstream LLM below `$0.31/MTok`.** Solve for the exact LLM input rate `R` where Brave `llm_context` (`$160` API, `131.072M` tokens at cap) ties free-tier Keenable (`$0` API, `648.0M` tokens) on Workload 2: `160 + 131.072R = 648.0R`, giving **`R = $0.3095/MTok`** (`$0.2998/MTok` if Brave's `$5` monthly credit applies). On **Claude Haiku 5.5** (`$0.10/MTok` for prompts under `100K` tokens per [Anthropic Pricing](https://platform.claude.com/docs/en/about-claude/pricing)), raw `648.0M` tokens cost only `$64.80/month`—so free-tier Keenable (`$64.80/month` total) beats Parallel `fast` + Extract `fast` (`$156.80/month`) and crushes Brave `llm_context` (`$173.11/month`) by **`2.67×`**. (Watch Haiku 5.5's `100K`-token pricing cliff: once a single prompt crosses `100,000` tokens, Haiku jumps 5× to `$0.50/MTok`, pushing `R` back above `$0.31/MTok` and flipping the winner back to token-budgeted endpoints!)
2. **Scaling past Keenable's `100,000`-request monthly free cliff.** Triple our trimmed baseline workload to **`60,000` tasks/month** (`69,000` searches, `120,000` successful fetches, `12,000` failed retries, `343.5M` tokens = `$687.00` Sonnet 5.6 LLM spend). Now Keenable hits `189,000` operations (`89,000` billed at `$4/1K` = `$356.00` API, **`$1,043.00/month` total**), falling behind **Parallel `fast` + Extract `fast`** (`$184.00` API, **`$871.00/month` total**) and **Brave `llm_context` capped at `4,096` tokens** (`$340.00` API + up to `$565.25` LLM = **`$905.25/month` total**). At `60,000` tasks (`264,000` Firecrawl credits), Firecrawl's ranking splits across its two top-up schedules: under `docs.firecrawl.dev/billing` (`$5/3,500`), Standard + `47` top-up blocks hits **`$334.00` API (`$1,021.00/month` total)**—undercutting Keenable—whereas under `firecrawl.dev/pricing` (`$5/2,000`), Growth hits **`$399.00` API (`$1,086.00/month` total)** behind Keenable. Meanwhile, Tavily `basic` Growth (`$500.00` API / `$1,187.00` total at `93,000` credits) and Exa `auto` Developer (`$603` API / `$1,290.00` total) trail Parallel `fast` and capped Brave.
3. **High-recall semantic discovery or zero-data-retention requirements.** Cost math never justifies shipping wrong answers. If `Parallel fast` (`$1/1K`) or `Exa lite` (`$4/1K`, cache-only contents) triggers a `60%` query retry rate while `Exa auto` (`$7/1K`) or `Parallel advanced` (`$5/1K`) answers on the first shot (`0%` retries), the higher per-call tier cuts downstream LLM tokens and agent latency at the same time. Similarly, if compliance mandates self-serve Zero Data Retention or air-gapped/self-hosted crawling, your shortlist narrows by policy before price enters the spreadsheet.

## Reproduce and recalculate your own workload offline

Save the zero-dependency script below as `experiment.mjs` and run it on Node.js (verified offline on Node `v26.14.0`, zero npm packages, zero network calls). Substitute your own `monthlyTasks`, `queryRetryRate`, `fetchRetryRate`, `extractMode`, `firecrawlTopUp` (`"docs"` or `"pricing"`), `freeAllowance`, token sizes, and `llmInputRate` to re-rank all six providers locally.

```js
const cfg = JSON.parse(process.argv[2]);
const {
  provider, mode = "basic", billing = "best_plan",
  monthlyTasks: tasks, searchesPerTask: spt = 1,
  fetchesPerTask: fpt = 2, resultsPerSearch: rps = 10,
  queryRetryRate: qRetry = 0, fetchRetryRate: fRetry = 0,
  billedErrorFetchRatio: errRatio = 0.5,
  freeAllowance = true, privacyEmail = false,
  exaContentTypes: exaTypes = 1,
  extractMode = "fast",
  firecrawlStructured = false, firecrawlTopUp = "docs",
  tokensPerSearch: tSearch = 1500,
  tokensPerFetch: tFetch = 2000,
  llmInputRate: llmRate = 2.0,
} = cfg;

const searches = Math.round(tasks * spt * (1 + qRetry));
const okFetches = Math.round(tasks * fpt);
const failedFetches = Math.round(okFetches * fRetry);
const extraRes = searches * Math.max(0, rps - 10);

let apiCost = 0;
let tierLabel = mode;

if (provider === "keenable") {
  const free = privacyEmail ? 1000 : 100000;
  const cap = freeAllowance ? free : 0;
  const ops = searches + okFetches;
  apiCost = (Math.max(0, ops - cap) / 1000) * 4.0;
  tierLabel = !freeAllowance ? `${mode} no-free`
    : ops <= cap ? `${mode} free tier`
    : privacyEmail ? `${mode} 1k cap` : `${mode} PAYG`;
} else if (provider === "parallel") {
  const fast = mode === "fast" || mode === "turbo";
  const sRate = fast ? 1.0 : 5.0;
  const eRate = extractMode === "advanced" ? 5.0 : 1.0;
  const gross = (searches / 1000) * sRate
    + (extraRes / 1000) * 1.0 + (okFetches / 1000) * eRate;
  apiCost = Math.max(0, gross - (freeAllowance ? 5.0 : 0));
  tierLabel = `${mode}+${extractMode}`;
} else if (provider === "brave") {
  const gross = (searches / 1000) * 5.0;
  apiCost = Math.max(0, gross - (freeAllowance ? 5.0 : 0));
} else if (provider === "exa") {
  const sRate = mode === "lite" ? 4.0
    : mode === "deep" ? 12.0 : 7.0;
  const gross = (searches / 1000) * sRate
    + (extraRes / 1000) * 1.0
    + (okFetches / 1000) * 1.0 * exaTypes;
  if (freeAllowance && gross <= 10.0) {
    apiCost = 0;
    tierLabel = `${mode} Starter`;
  } else {
    apiCost = gross;
    tierLabel = `${mode} Developer`;
  }
} else if (provider === "tavily") {
  const mult = mode === "advanced" ? 2 : 1;
  const exCr = Math.floor(okFetches / 5) * mult;
  const cr = searches * mult + exCr;
  const paygFree = freeAllowance ? 1000 : 0;
  const payg = Math.max(0, cr - paygFree) * 0.008;
  if (billing === "payg") {
    apiCost = payg;
    tierLabel = `${mode} PAYG`;
  } else {
    let best = { cost: payg, name: cr <= paygFree
      ? "Researcher" : "PAYG" };
    const plans = [
      [30, 4000, "Project"], [100, 15000, "Bootstrap"],
      [220, 38000, "Startup"], [500, 100000, "Growth"],
    ];
    for (const [price, incl, name] of plans) {
      const c = price + Math.max(0, cr - incl) * 0.008;
      if (c <= best.cost) best = { cost: c, name };
    }
    apiCost = best.cost;
    tierLabel = `${mode} ${best.name}`;
  }
} else if (provider === "firecrawl") {
  const sCr = searches * 2 * Math.ceil(rps / 10);
  const perPage = 1 + (firecrawlStructured ? 4 : 0);
  const billedErr = Math.round(failedFetches * errRatio);
  const cr = sCr + (okFetches + billedErr) * perPage;
  const ann = billing === "annual";
  const docs = firecrawlTopUp === "docs";
  if (freeAllowance && cr <= 1000) {
    apiCost = 0;
    tierLabel = "Free";
  } else {
    const plans = [
      ...(docs && freeAllowance && !ann
        ? [[0, 1000, 2500, "Free PAYG"]] : []),
      [ann ? 16 : 19, 15000, docs ? 3000 : 1000, "Hobby"],
      [ann ? 83 : 99, 100000, docs ? 3500 : 2000, "Standard"],
      [ann ? 333 : 399, 500000, docs ? 4000 : 2500, "Growth"],
      [ann ? 599 : 749, 1000000, 5000, "Scale"],
    ];
    let best = { cost: Infinity, name: "" };
    for (const [price, incl, step, name] of plans) {
      const extra = Math.max(0, cr - incl);
      const c = price + Math.ceil(extra / step) * 5;
      if (c <= best.cost) best = { cost: c, name };
    }
    apiCost = best.cost;
    const tag = docs ? "docs" : "pricing";
    tierLabel = ann ? `${best.name} ann ${tag}`
      : `${best.name} ${tag}`;
  }
} else {
  throw new Error(`Unsupported provider: ${provider}`);
}

const llmTokens = searches * tSearch + okFetches * tFetch;
const llmCost = (llmTokens / 1e6) * llmRate;
const total = apiCost + llmCost;

console.log(
  `${provider} (${tierLabel}): $${apiCost.toFixed(2)} API + ` +
  `$${llmCost.toFixed(2)} LLM = $${total.toFixed(2)}/mo`,
);
```

Replay both headline cases directly from your shell (join each JSON string onto one line when pasting):

```sh
# Case 1: Baseline 20k tasks, 15% retries, 2 fetches/task
node experiment.mjs '{"provider":"tavily","mode":"basic",
"billing":"best_plan","monthlyTasks":20000,
"searchesPerTask":1,"fetchesPerTask":2,
"queryRetryRate":0.15,"fetchRetryRate":0.1,
"freeAllowance":true,"tokensPerSearch":1500,
"tokensPerFetch":2000,"llmInputRate":2.0}'

# Case 2: Escalated 60% retries, 3x 10k raw pages, PAYG
node experiment.mjs '{"provider":"tavily","mode":"advanced",
"billing":"payg","monthlyTasks":20000,
"searchesPerTask":1,"fetchesPerTask":3,
"queryRetryRate":0.6,"fetchRetryRate":0.25,
"freeAllowance":false,"tokensPerSearch":1500,
"tokensPerFetch":10000,"llmInputRate":2.0}'
```

Running both commands locally on Node `v26.14.0` produces exact outputs:

```text
tavily (basic Startup): $220.00 API + $229.00 LLM = $449.00/mo
tavily (advanced PAYG): $704.00 API + $1296.00 LLM = $2000.00/mo
```

Keep the limits of this offline model explicit when presenting numbers to finance or engineering leadership: it treats every search and fetch call as equal-quality across vendors, counts a single downstream LLM pass (excluding multi-turn prompt replays and output tokens), models Brave LLM Context at its upper-bound token cap, assumes you verify which Firecrawl `$5` increment applies in your billing dashboard, and does not capture network latency, regional availability, or live recall differences. Pair the calculator with a 30-to-50-query offline eval on your own agent logs before switching vendors.

## Operational guardrails and failure recovery in production

A clean spreadsheet will still blow its budget on day four if an agent loop retries blindly on HTTP errors or dumps unbounded pages into context. Wire five concrete engineering controls into your search wrapper before deploying to production:

1. **Separate retryable transient errors from non-retryable billing and validation failures.** Retry HTTP `429` and `5xx` with capped exponential backoff and jitter (maximum 2 retries). **Never retry billing-exhaustion or schema-validation errors**—including HTTP `402 Payment Required` on Exa ([Exa Billing](https://exa.ai/docs/admin/billing), team balance or per-key budget exhausted), HTTP `432`/`433` on Tavily ([Tavily API Credits](https://docs.tavily.com/documentation/api-credits), plan or PAYG limit exceeded), or HTTP `422 Unprocessable Entity` on Brave ([Brave LLM Context docs](https://api-dashboard.search.brave.com/documentation/services/llm-context), parameter validation errors such as `maximum_number_of_tokens` outside `1024–32768`). On Firecrawl ([Firecrawl Billing Docs](https://docs.firecrawl.dev/billing)), inspect `data.metadata.statusCode` inside HTTP `200` wrappers before retrying, since retrying target `404` or `500` pages burns `1` credit on every attempt. Alert immediately, degrade to a secondary search adapter, and fail closed rather than spinning in a loop.
2. **Enforce a hard per-task search-and-fetch budget in code.** Cap every agent task at a fixed tool-call ceiling (for example, `maxSearches = 2`, `maxFetches = 3`) and reject or downgrade depth escalation (`basic` → `advanced`, `lite` → `deep`, Parallel Extract `fast` → `advanced`) unless an explicit router rule authorizes it.
3. **Cap fetched content before it reaches the LLM—and distinguish truncation from fail-closed rejection.** Set server-side size limits where supported: `maximum_number_of_tokens=4096` on Brave `llm_context`, `highlights` instead of full `text` on Exa, and `max_chars_total` (or `max_chars_per_result`) on Parallel excerpts. On Jina Reader ([jina-ai/reader](https://github.com/jina-ai/reader)), use **`X-Max-Tokens`** (minimum `500`) when you want the server to **truncate** long pages cleanly; keep it separate from **`X-Token-Budget`**, which does **not** truncate and instead rejects oversized pages with HTTP `409` (`BudgetExceededError`) after rendering (see our [Jina Reader API guide](/guides/advanced/jina-reader-api)). Always apply a deterministic character/token ceiling (`~2,000–2,500` tokens per fetched document) in your tool handler before appending observations to message history.
4. **Deduplicate and cache by normalized URL and query.** Strip tracking parameters (`utm_*`, `fbclid`, `ref`), cache fetched documentation pages for 15 minutes to 24 hours depending on freshness tolerance, and try native `Accept: text/markdown` directly on developer documentation domains before spending paid extraction credits—as shown in our [web search APIs guide](/guides/comparisons/best-web-search-apis-for-ai-agents-2026), most modern developer docs return clean Markdown directly at zero cost.
5. **Set hard key-level spend caps and separate staging from production.** On Exa, assign per-key spending limits so a runaway staging job triggers HTTP `402` on its own key without draining the production team wallet. On Tavily and Firecrawl, keep staging on an isolated project key so test traffic never silently exhausts your monthly credit allowance or triggers unexpected auto-recharge top-up cycles.

For architecture patterns that combine search discovery with bounded extraction and indirect prompt-injection defenses, continue to [Getting Web Data into AI Agents](/guides/concepts/web-data-for-ai-agents), compare vendor features and MCP startup token overhead in [Best Web Search APIs for AI Agents](/guides/comparisons/best-web-search-apis-for-ai-agents-2026), check Jina Reader header benchmarks in our [Jina Reader API guide](/guides/advanced/jina-reader-api), or model multi-turn prompt-caching math in [How to Budget a Coding Agent Task](/guides/advanced/coding-agent-cost-budget-retries-caching).
