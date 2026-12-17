---
name: "Browserbase"
title: "Browserbase"
description: "Managed headless-browser infrastructure for AI agents and web automation — serverless cloud browsers with stealth, proxies, live view, and Playwright/Stagehand."
url: "https://www.browserbase.com"
date: 2026-06-24
updated: "2026-12-07"
reviewed: "2026-12-07"
pricing: "freemium"
category: "platform"
color: "orange"
topics: ["ai-agents-systems", "mlops-ai-infra"]
audience: ["ai-engineers"]
tags: ["browser", "automation", "headless", "agents", "infrastructure"]
featured: false
alternativeTo: ["browser-use", "stagehand", "skyvern", "playwright-mcp", "chrome-devtools-mcp", "e2b", "tinyfish"]
sameAs:
  - "https://www.browserbase.com"
  - "https://docs.browserbase.com"
  - "https://github.com/browserbase"
  - "https://github.com/browserbase/stagehand"
related: ["guide:browser-agents-compared-2026", "guide:how-computer-use-agents-work", "guide:web-data-for-ai-agents", "guide:sandboxing-ai-generated-code"]
summary: "Browserbase is managed headless-browser infrastructure for AI agents and web automation: serverless cloud browsers with stealth, proxies, CAPTCHA handling, and live session view. You drive them with Playwright, Puppeteer, or Browserbase's open-source Stagehand framework. It's proprietary SaaS with a free tier and paid plans; confirm current tiers on the official site."
faq:
  - q: "What is Browserbase?"
    a: "Browserbase is a managed headless-browser platform for AI agents and web automation. It runs real, sandboxed cloud browsers on demand with stealth, proxies, and CAPTCHA handling, plus a live session view for debugging — so teams can run browser agents and scrapers at scale without operating their own browser fleet. You control the browsers with standard tools like Playwright or Puppeteer over CDP."
  - q: "How much does Browserbase cost?"
    a: "Browserbase is proprietary SaaS with a free tier for prototyping and paid plans on top. Plans, as of November 2026 from browserbase.com/pricing: Free ($0/mo, 3 concurrent browsers, 1 browser hour, 15-min sessions, $5 Model Gateway tokens), Developer ($20/mo, 25 concurrent, 100 browser hours then $0.12/hr, 1 GB proxies then $12/GB, Basic Stealth + auto CAPTCHA), Startup ($99/mo, 100 concurrent, 500 browser hours then $0.10/hr, 5 GB proxies then $10/GB), and custom Scale (250+ concurrent, HIPAA BAA, SSO). Paid plans also include Search and Fetch API calls."
  - q: "How does Browserbase relate to Stagehand?"
    a: "They are separate things from the same company. Stagehand is Browserbase's open-source (MIT) browser-automation framework that adds natural-language act/extract/observe primitives on top of code-level control. Browserbase is the proprietary hosted browser infrastructure those scripts can run on. You can use Stagehand against local Chromium for free, or point it at Browserbase's cloud browsers for production scale, stealth, and session recording."
---

Browserbase is **managed headless-browser infrastructure for AI agents and web automation at scale**, documented at [docs.browserbase.com](https://docs.browserbase.com). Instead of provisioning, patching, and babysitting your own Chromium containers — and fighting memory leaks, zombie processes, and proxy rotation — you request a browser from Browserbase's API and receive an isolated cloud session with stealth, proxies, CAPTCHA handling, and a live session inspector. It is aimed at engineering teams running browser agents, scrapers, and authenticated web workflows in production where concurrency and debuggability matter more than a one-off local script.

It fits an AI-assisted workflow as the **browser execution layer**: your agent decides what to click or extract, and Browserbase supplies the sandboxed browser it operates in. A key architectural boundary — **Browserbase is the proprietary cloud browser fleet; [Stagehand](/tools/stagehand) is the open-source (MIT) automation framework** from the same team ([on GitHub](https://github.com/browserbase/stagehand)) that adds natural-language `act`, `extract`, and `observe` primitives on top of Playwright and can run against either local Chromium or Browserbase.

## Highlights

- **Serverless cloud browsers** — spin up isolated sessions over an API with predictable concurrency limits and Large/X-Large browser sizing; no Chromium fleet to patch or autoscale.
- **Stealth, proxies, and CAPTCHA handling** — managed residential/datacenter proxies and anti-bot tooling (Basic Stealth and automatic CAPTCHA solving start on the $20/month Developer tier) help production workflows reach sites that block bare headless traffic.
- **Live session view and replays** — watch active runs in real time (including human-in-the-loop handoffs for login or MFA) and inspect full video replays, console logs, and network traces after failures.
- **Expanded Browser Agent Platform** — a single API key bundles Search and Fetch APIs, co-located Browserbase Functions (<5 ms runtime), a Model Gateway, and Agent Identity / Verified Agents alongside managed browsers.
- **Standard protocol support** — connect existing Playwright or Puppeteer code over Chrome DevTools Protocol (CDP), or drive sessions through Stagehand v4 in TypeScript, Python, or Go.

## In an AI-assisted workflow

Point an existing Playwright script at a Browserbase session instead of launching local Chromium — the automation code stays standard, while session isolation, proxies, and replay recording move to the cloud. Always close the browser inside a `finally` block so crashed agent turns do not burn browser-hours waiting for session timeout:

```ts
import { Browserbase } from "@browserbasehq/sdk";
import { chromium } from "playwright-core";

const bb = new Browserbase({ apiKey: process.env.BROWSERBASE_API_KEY });
const session = await bb.sessions.create({
  projectId: process.env.BB_PROJECT_ID!,
});

const browser = await chromium.connectOverCDP(session.connectUrl);
try {
  const page = browser.contexts()[0].pages()[0];
  await page.goto("https://example.com");
  // ...drive the page with your agent or Stagehand
} finally {
  await browser.close();
}
```

> [!TIP]
> Check the live session view and replay recording before tuning your agent prompt. Most browser-agent failures are environmental — an unexpected cookie modal, slow client-side hydration, or a blocked network request — and watching ten seconds of replay diagnoses them faster than reading LLM transcripts.

## Pricing

Browserbase is proprietary SaaS metered on browser-hours, concurrent sessions, and proxy bandwidth. As of November 2026 on [browserbase.com/pricing](https://www.browserbase.com/pricing):

- **Free ($0/month):** 3 concurrent browsers, 1 browser hour, 15-minute session cap, and $5 in Model Gateway tokens.
- **Developer ($20/month):** 25 concurrent browsers, 100 browser hours ($0.12/hr overage), 1 GB proxy bandwidth ($12/GB overage), Basic Stealth, and auto CAPTCHA handling.
- **Startup ($99/month):** 100 concurrent browsers, 500 browser hours ($0.10/hr overage), and 5 GB proxy bandwidth ($10/GB overage).
- **Scale (custom):** 250+ concurrent browsers, HIPAA BAA, SSO, and dedicated support. Paid plans also include Search and Fetch API calls.

## Browserbase vs. local Playwright vs. data APIs

Pick Browserbase when your agent genuinely needs to **operate** live web apps — clicking through dashboards, filling multi-step forms, or handling JavaScript-heavy authenticated flows — at production concurrency where maintaining your own browser cluster is a distraction.

- **Skip it for read-only retrieval:** if your agent only searches and reads public pages, dedicated [web-data APIs](/guides/concepts/web-data-for-ai-agents) (`Exa`, `Firecrawl`, `Tavily`, `Jina Reader`) are faster and cheaper than running full browsers.
- **Use local Chromium or [Playwright MCP](/tools/playwright-mcp)** for low-volume developer workflows and CI tests on your own machine where stealth proxies and session replay are unnecessary.
- **Compare full browser-agent stacks** — including [Browser Use](/tools/browser-use) and [Stagehand](/tools/stagehand) — in [Browser Agents Compared (2026)](/guides/comparisons/browser-agents-compared-2026).

## Good to know

Browserbase itself is **proprietary SaaS**, not open source — only the companion Stagehand SDK is MIT-licensed. Budget explicitly for proxy bandwidth alongside browser-hours, since media-heavy pages can run through included gigabytes faster than expected if you do not block unnecessary assets. For reliability patterns around timeouts, verification, and credential scoping on browser agents, see [Browser & Computer-Use Agent Reliability](/guides/advanced/browser-computer-use-agent-reliability) and [How Computer-Use Agents Work](/guides/concepts/how-computer-use-agents-work). For side-by-side switching trade-offs, browse [Browserbase alternatives](/tools/browserbase/alternatives).
