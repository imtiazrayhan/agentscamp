---
title: "Do AI Crawlers Actually Read llms.txt? Data From 68,636 Bot Hits and 20 Docs Sites"
seoTitle: "Do AI Crawlers Read llms.txt? 68,636 Bot Hits & 20-Site Audit"
description: "We tracked 68,636 AI crawler hits on a 1,113-page site and probed 20 major docs sites. Here is what reads llms.txt, why llms-full.txt broke, and what works."
author: "Imtiaz Rayhan"
date: "2026-12-15"
reviewed: "2026-12-15"
depth: "cornerstone"
color: "green"
topics: ["ai-at-work", "ai-agents-systems"]
audience: ["developers", "ai-engineers", "marketers"]
tags: ["llms-txt", "ai-crawlers", "markdown", "geo", "seo", "next-js"]
keywords: ["do ai crawlers read llms.txt", "does llms.txt work", "llms-full.txt", "accept text/markdown", "oai-searchbot llms.txt", "ai crawler logs"]
summary: "Across 68,636 AI bot requests to AgentsCamp over 17 days, /llms.txt drew 0.84% of hits—almost all scheduled OAI-SearchBot indexing—while live answer bots hit it just 10 times and touched /llms-full.txt zero times. A live audit of 20 major docs sites shows llms-full.txt has outgrown context windows while Accept: text/markdown quietly became the real standard."
keyTakeaways:
  - "Over 17 days (68,636 AI bot hits on AgentsCamp), /llms.txt received 575 hits (0.84%)—448 of them from OAI-SearchBot polling root discovery files at the same cadence as sitemap.xml (464) and feed.xml (490)."
  - "Live user-triggered answer bots (ChatGPT-User, Claude-User, DuckAssistBot, Gemini, Mistral) accounted for 4,552 fetches but hit /llms.txt only 10 times (0.22%) and /llms-full.txt zero times."
  - "Every real /llms-full.txt in our 20-site audit exceeded 1.9 MB—topping out at 68.7 MB (Anthropic) and 69.5 MB (Cloudflare)—making single-file dumps unusable in most context windows."
  - "14 of 20 audited sites (70%) now serve clean Markdown directly on normal URLs via Accept: text/markdown, cutting page payloads by ~90% without a separate discovery crawl."
  - "Ship a lean <50 KB /llms.txt if coding agents and developers reference your docs on demand, skip /llms-full.txt past ~500 KB, and put real engineering effort into Accept: text/markdown and clean SSR HTML."
faq:
  - q: "Do ChatGPT, Claude, or Perplexity use llms.txt when answering user questions?"
    a: "Rarely. Across 4,552 live answer-bot fetches on AgentsCamp (Nov 29–Dec 15, 2026), /llms.txt received only 10 hits (0.22%) and /llms-full.txt received zero. Assistants query a search index first, check /robots.txt (439 hits in the same window), and fetch deep HTML article URLs directly."
  - q: "Why does OAI-SearchBot still crawl /llms.txt so frequently?"
    a: "In our logs, OAI-SearchBot fetched /llms.txt 448 times in 17 days—virtually identical to its crawl cadence on /sitemap.xml (464 hits) and /feed.xml (490 hits). It appears to poll root discovery files on a routine schedule rather than giving llms.txt special live-citation priority."
  - q: "Should I still generate an llms-full.txt file?"
    a: "Only if your entire documentation fits comfortably under roughly 300–500 KB (around 75K–125K tokens). Once a site grows past that, llms-full.txt becomes a multi-megabyte file that blows past agent context windows and gets ignored by live crawlers—our own 9.38 MB file saw zero live answer hits."
  - q: "Does Accept: text/markdown cause cloaking problems with Google Search?"
    a: "No, as long as the Markdown represents the same substantive content as the HTML page and you rely on standard HTTP content negotiation rather than serving different text to Googlebot. Keep raw .md twins out of Google's HTML index with X-Robots-Tag: noindex or a Googlebot-specific Disallow rule in robots.txt."
  - q: "Is llms.txt completely useless then?"
    a: "No. It is useless as a Google SEO hack, and near-invisible to automated AI answer engines, but a lean /llms.txt under 50 KB is still practical for developer documentation and SDKs when an engineer or coding agent explicitly points a fetch tool at your domain to map out pages."
sources:
  - title: "The /llms.txt file proposal"
    url: "https://llmstxt.org/"
    publisher: "Answer.AI"
  - title: "AI features and your website"
    url: "https://developers.google.com/search/docs/appearance/ai-features"
    publisher: "Google Search Central"
  - title: "Markdown for Agents"
    url: "https://developers.cloudflare.com/fundamentals/reference/markdown-for-agents/"
    publisher: "Cloudflare"
  - title: "Overview of OpenAI crawlers"
    url: "https://platform.openai.com/docs/bots"
    publisher: "OpenAI"
  - title: "Does Anthropic crawl data from the web?"
    url: "https://support.anthropic.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler"
    publisher: "Anthropic"
related: ["glossary:llms-txt", "guide:ai-content-and-search-2026", "guide:jina-reader-api", "skill:llms-txt-generator", "command:llms-txt"]
---

The debate around [`/llms.txt`](/glossary/llms-txt) has settled into two lazy camps. On one side, GEO agencies pitch it as a quick way to get cited in ChatGPT and Perplexity. On the other, SEOs point to Google's documentation saying Search doesn't use it and write the whole convention off.

Neither camp usually shows server logs.

When we rebuilt AgentsCamp as a static Next.js hub—now 1,113 Markdown-backed pages across guides, tools, glossary entries, and Claude Code artifacts—we wired up the full agent-readability stack from day one: `/llms.txt`, per-section `/<type>/llms.txt` indexes, a concatenated `/llms-full.txt`, `.md` twin URLs, `Accept: text/markdown` content negotiation, and a `/.well-known/search` endpoint. We also kept `/robots.txt` explicitly open to AI retrieval and training bots.

Then we watched what actually showed up.

Between **November 29 and December 15, 2026**, our analytics (tracked via our sister analytics platform [TrimStats's AI crawler telemetry](https://www.trimstats.com/guides/ai-crawler-tracking)) logged **68,636 AI bot requests** across the site, alongside **147 human visitors** arriving from ChatGPT, Gemini, Perplexity, Claude, and other AI assistants. To check whether our experience was an outlier—or whether major technical publishers are seeing the same reality—we also ran a live HTTP audit of **20 major developer and AI documentation sites** on December 15, 2026.

The short version: **`/llms.txt` gets crawled by one indexing bot at roughly the same cadence as `sitemap.xml`, live AI answer fetchers almost never touch it, `/llms-full.txt` has quietly collapsed under its own file size, and `Accept: text/markdown` is where the real engineering shift already happened.**

## What 68,636 live AI bot requests actually fetched

Grouping "AI bots" into a single bucket hides the entire story. Three completely different kinds of automated traffic hit a public website today, and they do not read the same files:

- **Indexing crawlers (50,644 hits, 73.8%):** Background search indexers—primarily `OAI-SearchBot` (35,172 hits, 69.4% of indexing), `PerplexityBot` (8,110), `Amazonbot` (4,038), and `GoogleOther` (2,395).
- **Training crawlers (13,440 hits, 19.6%):** Corpus harvesters led by `Meta-ExternalAgent` (11,100 hits, 82.6% of training), `ClaudeBot` (1,003), `GPTBot` (755), and `CCBot` (530).
- **Live answer fetchers (4,552 hits, 6.6%):** Real-time requests triggered when a human asks an assistant a question—`ChatGPT-User` (2,118), `Claude-User` / `Claude-Agent` (970), `DuckAssistBot` (831), `MistralAI-User` (325), and `Gemini-Deep-Research` / `Google-NotebookLM` (308).

If `/llms.txt` worked the way its original inference-time pitch promised, you would expect **live answer fetchers** to pull it before reading deep pages. That is not what happens.

| Path | Live answer bots (`ai_answers`) | Search indexers (`indexing`) | Training bots (`training`) | Total AI hits | Share of all 68,636 hits |
| --- | ---: | ---: | ---: | ---: | ---: |
| `/robots.txt` | 439 | 475 | 57 | 971 | 1.41% |
| `/sitemap.xml` | 0 | 485 | 141 | 626 | 0.91% |
| `/feed.xml` | 0 | 507 | 90 | 597 | 0.87% |
| `/llms.txt` | 10 | 477 | 88 | 575 | 0.84% |
| `/llms-full.txt` | 0 | 2 | 1 | 3 | 0.004% |
| `/guides/llms.txt` *(linked sub-index)* | 1 | 0 | 0 | 1 | 0.001% |

### Why OAI-SearchBot's numbers are misleading

Look closely at the middle column, because it explains a metric that trips up a lot of site owners.

At first glance, **575 hits on `/llms.txt`** in 17 days sounds healthy. Break it down by crawler and the illusion evaporates: **448 of those 477 indexing hits (93.9%) came from a single bot—`OAI-SearchBot`**. Now compare `OAI-SearchBot`'s counts across our other root discovery files over the exact same 17-day window:

- `/feed.xml`: **490** `OAI-SearchBot` hits (~28.8/day)
- `/sitemap.xml`: **464** `OAI-SearchBot` hits (~27.3/day)
- `/llms.txt`: **448** `OAI-SearchBot` hits (~26.4/day)

Those numbers are virtually identical. `OAI-SearchBot` is not treating `/llms.txt` as a privileged shortcut; it simply discovered the URL and recrawls root feeds and maps on a steady ~1-per-hour schedule. Meanwhile, `PerplexityBot` fetched `/llms.txt` just 12 times in 17 days (against 8,110 total hits on the site), and `GoogleOther` fetched it 14 times.

### Why live answer bots skip the root index

Now look at the **live answer** column—the traffic that directly feeds user responses and citations:

- `/robots.txt` got **439** hits (`Claude-User` 195, `MistralAI-User` 132, `DuckAssistBot` 110, `ChatGPT-User` 2).
- Our homepage `/` got **758** hits.
- Individual deep HTML guides pulled hundreds of live fetches each—`/guides/getting-started/claude-plans-compared-2026` alone drew **335**, `/guides/advanced/llm-api-pricing-2026` drew **191**, and `/guides/comparisons/best-open-source-llms-2026` drew **173**.
- **`/llms.txt` drew 10 hits total** (`ChatGPT-User` 3, `DuckAssistBot` 3, `Claude-User` 2, `Google-NotebookLM` 2)—**0.22%** of live answer traffic.
- **`/llms-full.txt` drew zero.** Not one live request from ChatGPT, Claude, Perplexity, Gemini, DuckAssist, or Mistral. And our `/guides/llms.txt` sub-index—explicitly linked right near the top of `/llms.txt`—drew a single `Claude-User` hit in two and a half weeks.

The mechanics make complete sense once you think about how answer engines are engineered. When someone asks ChatGPT *"Which Claude plan includes Claude Code?"*, ChatGPT does not land on `agentscamp.com/llms.txt` and browse our table of contents. It queries its search index, gets back the deep URL `/guides/getting-started/claude-plans-compared-2026`, checks `/robots.txt` if its cache is stale, and fetches that HTML page directly. The **147 human referral visits** we received from AI assistants in the same window (75.5% ChatGPT, 13.6% Gemini, 6.1% Perplexity) landed straight on those comparison and pricing guides—never through an `llms.txt` discovery chain.

## The quiet failure of `/llms-full.txt` across 20 live sites

If `/llms-full.txt` gets zero live answer hits on our site, maybe it's because AgentsCamp is a content hub rather than an API reference. To test that, we probed **20 major developer and AI documentation sites** on December 15, 2026, checking three things on each:

1. Whether `/llms.txt` (or `/docs/llms.txt`) returns real Markdown.
2. Whether `/llms-full.txt` exists, how large it actually is, and whether it is valid Markdown.
3. Whether sending `Accept: text/markdown` to a normal HTML page URL returns `Content-Type: text/markdown`.

Here is what came back:

| Site | `llms.txt` | `llms-full.txt` | `Accept: text/markdown` on normal page |
| --- | --- | --- | --- |
| **Cloudflare Docs** | `200` · 17.1 KB | `200` · **69.50 MB** (~18.2M tok) | **Yes** (`text/markdown` + `agent:` header) |
| **Anthropic Docs** | `200` · 132.7 KB | `200` · **68.73 MB** (~18.0M tok) | **Yes** (`text/markdown`) |
| **OpenAI Docs** | `200` · 6.7 KB | `200` · **35.89 MB** (~9.4M tok) | No (`text/html`) |
| **LangChain Docs** | `200` · 9.1 KB | `200` · **18.82 MB** (~4.9M tok) | **Yes** (`text/markdown` + `agent:` header) |
| **Claude Code Docs** | `200` · 55.5 KB | `200` · **10.89 MB** (~2.85M tok) | **Yes** (`text/markdown` + `agent:` header) |
| **AgentsCamp** *(this site)* | `200` · 17.2 KB | `200` · **9.38 MB** (~2.46M tok) | **Yes** (`text/markdown` + `agent:` header) |
| **Supabase Docs** | `200` · 99.0 KB | `200` · **8.28 MB** (~2.17M tok) | No (`text/html`) |
| **Next.js Docs** | `200` · 54.1 KB | `200` · **4.58 MB** (~1.20M tok) | **Yes** (`text/markdown`) |
| **Resend Docs** | `200` · 63.0 KB | `200` · **2.49 MB** (~653K tok) | **Yes** (`text/markdown` + `agent:` header) |
| **Mintlify Docs** | `200` · 26.2 KB | `200` · **1.90 MB** (~497K tok) | **Yes** (`text/markdown` + `agent:` header) |
| **Stripe Docs** | `200` · 101.1 KB | `404` | **Yes** (`text/markdown`) |
| **GitHub Docs** | `200` · 28.6 KB | `404` | **Yes** (`text/markdown`) |
| **Linear** (`/llms.txt`) | `200` · 18.3 KB | `404` | **Yes** (`text/markdown` + MCP hint) |
| **Vercel Docs** | `200` · 15.1 KB | `404` | **Yes** (`text/markdown`) |
| **Cursor → Grok Build** *(308)* | `200` · 73.1 KB | `200` · **190 KB HTML soft-404** | **Yes** (`text/markdown`) |
| **llmstxt.org** | `200` · 0.6 KB | `404` | No (`text/html`) |
| **Cloudflare Blog** | `404` | `404` | **Yes** (`text/markdown` + `agent:` header) |
| **Tailwind CSS** | `404` | `404` | No (`text/html`) |
| **Astro Docs** | `404` | `404` | No (`text/html`) |
| **PostgreSQL Docs** | `404` | `404` | No (`text/html`) |

*Token estimates use the standard ~4 bytes/token heuristic for English Markdown. Probed December 15, 2026.*

Two things jump off that table immediately.

First, **`/llms-full.txt` has outgrown the models it was built for.** Every single valid `/llms-full.txt` in our sample is between **1.90 MB and 69.50 MB**. Not one fits comfortably inside a typical 200K-token coding-agent context window, and **eight of the ten exceed a 1M-token window outright**. Cloudflare's and Anthropic's single-file dumps each land near **18 million tokens**—roughly 90× larger than a standard session context.

Even the platforms generating these files know they are broken. Four of the ten (`Claude Code Docs`, `Resend`, `Mintlify`, and `LangChain`) literally open their `/llms-full.txt` with the same apology in line 3:

```markdown
> This file is very large and may be truncated. For an index of this content, please refer to llms.txt.
```

Our own `/llms-full.txt` tells the same story. We built it in `src/app/llms-full.txt/route.ts` when AgentsCamp had a fraction of its current catalog. At 1,113 pages, it has ballooned to **9.38 MB (~2.46M tokens)**—compiled on every static build, served for zero live answer hits, and too big for any coding agent to ingest in one `WebFetch`. Stripe, Vercel, GitHub Docs, Linear, and even `llmstxt.org` itself made the right call by returning `404` on `/llms-full.txt` instead of shipping a multi-megabyte footgun.

### The soft-404 and migration trap

And watch out for soft-404 drift when domains migrate: during our probe, `cursor.com/llms.txt` cleanly 308-redirected to `docs.grok.com/llms.txt`, while `cursor.com/llms-full.txt` returned **HTTP 200 with 190 KB of raw `<!DOCTYPE html>`**. Any agent script checking `resp.status == 200` without verifying `Content-Type` or inspecting the first bytes will happily swallow an HTML error shell.

## What actually won: `Accept: text/markdown` and agent search hints

Look at the rightmost column of the audit table. **14 of the 20 sites (70%)** now return clean `Content-Type: text/markdown` when you request a regular page URL with `Accept: text/markdown`—including **Cloudflare Blog**, which doesn't publish `/llms.txt` at all.

The bandwidth and token win is immediate, with no second discovery request required. Take our own [Jina Reader API guide](/guides/advanced/jina-reader-api):

```bash
# Normal browser HTML
curl -s -o /dev/null -w '%{size_download} bytes\n' \
  https://agentscamp.com/guides/advanced/jina-reader-api
# -> 374,264 bytes

# Same URL, content-negotiated Markdown
curl -s -H 'Accept: text/markdown' -o /dev/null -w '%{size_download} bytes\n' \
  https://agentscamp.com/guides/advanced/jina-reader-api
# -> 28,673 bytes (92.3% smaller, 13.1x fewer bytes)
```

Compare that to `/llms.txt`. With `Accept: text/markdown`, an agent does not need to know whether a site invented `/llms.txt`, `/docs/llms.txt`, or `/en/llms.txt`, and it does not have to burn a round-trip reading a 100 KB directory listing just to fetch the URL it already got from search or from a user's prompt. Cloudflare's **Markdown for Agents** edge feature accelerated this fast: sites behind Cloudflare can flip content negotiation on without changing application code, and several major docs platforms went a step further.

When we inspected the opening lines of the `Accept: text/markdown` responses across our 20-site audit, a new pattern showed up across six different publishers (Cloudflare, Claude Code Docs, Resend, Mintlify, LangChain, and our own AgentsCamp routes): they prepend a short YAML frontmatter block telling the reading agent how to query site search instead of scraping blindly:

```yaml
---
agent:
  instructions: "Use this search API to find relevant content across this site..."
---
```

Linear took an even more direct route—its Markdown docs open with a one-line blockquote pointing agents straight to `https://mcp.linear.app/mcp`.

> [!NOTE]
> Even where `Accept: text/markdown` is deployed, traditional HTML still carries the vast majority of automated indexing traffic today. `OAI-SearchBot` and `PerplexityBot` crawl normal HTML pages at scale without waiting for Markdown negotiation. Treat `Accept: text/markdown` as a clean upgrade for coding agents, CLI tools, and fetchers that ask for it—not an excuse to ship broken, client-only HTML.

## When `/llms.txt` is still worth the 15 minutes

None of this means you should rip out `/llms.txt` if you run technical documentation. It just means you should know *who* actually uses it—and stop building it for the wrong audience.

Automated search-grounded assistants (`ChatGPT-User`, `Claude-User`, `Gemini`) rarely start from `/llms.txt`. **Developers and coding agents on demand do.** When you are working in Claude Code or Codex against a library released last month—say a new Stripe webhook signature header or an unfamiliar Next.js 16 caching API—pointing your agent directly at `https://docs.stripe.com/llms.txt` or `https://nextjs.org/docs/llms.txt` gives it an instant, noise-free sitemap of `.md` links in a single fetch.

The catch is size discipline. Notice how clean OpenAI's (`6.7 KB`), LangChain's (`9.1 KB`), Vercel's (`15.1 KB`), Cloudflare's (`17.1 KB`), and our own (`17.2 KB`) index files are compared to Anthropic's (`132.7 KB`, ~33K tokens before the agent has even read a single doc page). Once `/llms.txt` crosses ~50 KB, it stops behaving like a map and starts acting like context tax.

If your catalog has hundreds of pages, use a **two-level index** rather than dumping every URL at the root: keep `/llms.txt` under ~20–30 KB with section links (`/guides/llms.txt`, `/tools/llms.txt`) plus your 15–20 highest-value entry points.

## How to wire this cleanly (and avoid Google Search footguns)

If you run a Next.js App Router site—or any static documentation build—skip third-party "AI visibility" plugins that charge a monthly subscription to host a static text file. The whole stack takes about 30 lines of code and zero runtime dependencies.

In our repo, three details turned out to matter in practice:

1. **Generate `/llms.txt` from the real content loader at build time (`force-static`), never by hand.** Hand-edited `public/llms.txt` files rot within a month and link to renamed or deleted slugs.
2. **Serve Markdown twins at the same URL via `Accept: text/markdown` rewrite, plus an explicit `.md` suffix.** In `next.config.ts`, a `beforeFiles` rewrite catches any request carrying `Accept: text/markdown` and routes it to a static Markdown handler while normal browsers and Googlebot receive standard HTML:

```ts
// next.config.ts (simplified from our production config)
async rewrites() {
  return {
    beforeFiles: [
      {
        source: "/guides/:category/:slug",
        has: [{ type: "header", key: "accept", value: ".*text/markdown.*" }],
        destination: "/raw/guides/:category/:slug",
      },
      {
        source: "/guides/:category/:slug.md",
        destination: "/raw/guides/:category/:slug",
      },
    ],
  };
}
```

3. **Keep raw Markdown routes out of Google's HTML index.** Send `X-Robots-Tag: noindex` on `/llms.txt` and raw Markdown endpoints, and disallow `/*.md` and `/raw/` for `Googlebot` specifically in `robots.txt` while keeping `OAI-SearchBot`, `ChatGPT-User`, `ClaudeBot`, `Claude-User`, and `PerplexityBot` explicitly allowed. That stops Google Search from burning crawl budget on duplicate plain-text twins while leaving every AI agent free to pull Markdown.

> [!WARNING]
> Never return different facts, hidden prompts, or keyword-stuffed copy in your Markdown twin than what renders on your HTML page. Content negotiation is clean HTTP when both representations match; diverging them is classic cloaking and invites both search demotions and prompt-injection distrust.

## A practical verdict: what to ship and what to skip

If you are deciding what to put on your engineering roadmap this quarter, keep the decision simple:

- **Developer docs, APIs, SDKs, or technical hubs:** Ship a lean `/llms.txt` (<30 KB) generated from your docs build, plus `Accept: text/markdown` on every content route. Skip `/llms-full.txt` unless your entire docs tree stays under ~300–500 KB—otherwise you are compiling a multi-megabyte file nobody reads. (Based on our own 17-day log showing zero live hits on our 9.38 MB file, we have no reason to recommend `/llms-full.txt` for sites at our scale.)
- **Marketing sites, SaaS homepages, local businesses, or standard blogs:** Skip `llms.txt` and `llms-full.txt` completely unless you have 10 spare minutes and want a static summary file. You will get infinitely more mileage from fast server-rendered HTML, a clean `sitemap.xml` and RSS feed, clear dates and primary sources, and direct answer-first prose—because those are the pages `OAI-SearchBot`, `ChatGPT-User`, `Claude-User`, and `PerplexityBot` actually fetch and cite.

Before you touch anything, run a 10-second check on your own site—just verify what `curl` actually receives rather than trusting a plugin badge:

```bash
# Check status, content type, and size of llms.txt & llms-full.txt
for p in /llms.txt /llms-full.txt; do
  curl -s -o /dev/null -w "$p -> HTTP %{http_code} | %{content_type} | %{size_download} B\n" \
    "https://yourdomain.com$p"
done

# Test whether a normal page supports Accept: text/markdown
curl -sI -H "Accept: text/markdown" "https://yourdomain.com/docs" | grep -iE '^(http|content-type)'
```

If `/llms-full.txt` prints HTTP 200 with `text/html` (soft-404) or multiple megabytes, delete it before spending another second thinking about `llms.txt`. Put that time into making your actual HTML pages fast, verifiable, and worth citing. For broader domain-wide adoption benchmarks and a browser-based validator, see [BacklinkCamp's /llms.txt & Markdown Index](https://www.backlinkcamp.com/studies/llms-markdown-index) and [llms.txt validator](https://www.backlinkcamp.com/calculators/llms-txt-validator).
