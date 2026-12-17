---
name: "Browser Use"
description: "The most-adopted open-source browser-agent framework — point an LLM at a task and it drives a real browser: navigating, clicking, typing, extracting."
date: 2026-06-11
updated: 2026-11-30
reviewed: 2026-11-30
url: "https://browser-use.com"
pricing: "open-source"
category: "sdk"
repo: "https://github.com/browser-use/browser-use"
license: "MIT"
os: ["macOS", "Windows", "Linux"]
color: "orange"
topics: ["ai-agents-systems"]
audience: ["ai-engineers"]
tags: ["browser-agents", "automation", "computer-use", "python"]
featured: false
alternativeTo: ["stagehand", "playwright-mcp", "chrome-devtools-mcp", "skyvern", "browserbase", "firecrawl", "tinyfish"]
sameAs:
  - "https://github.com/browser-use/browser-use"
  - "https://docs.browser-use.com"
  - "https://x.com/browser_use"
related: ["guide:browser-agents-compared-2026", "guide:how-computer-use-agents-work", "tool:stagehand", "tool:skyvern", "agent:browser-agent-engineer", "glossary:computer-use"]
summary: "Browser Use (MIT, ~122k stars) is the breakout browser-agent framework: v1.0 replaced its older action-per-step loop with an agent writing Python in a persistent REPL over raw CDP on Pydantic AI. Run locally with your own LLM and Browser('chromium') or default to Browser Use Cloud (bu-4.0), with CLI/Skills via Browser Harness and domain guardrails."
faq:
  - q: "What does Browser Use actually do?"
    a: "It turns 'go to this site, find X, do Y' into an autonomous browser session: in v1.0, the agent writes Python inside a persistent REPL using browser-harness helpers over raw Chrome DevTools Protocol (on Pydantic AI), iterates to completion, and returns a post-run result.judgement."
  - q: "Is Browser Use free?"
    a: "The framework is MIT-licensed and free — pass browser=Browser('chromium') (or Browser('chrome') for your open Chrome) with your own LLM key to run locally. Bare Agent(task) in v1.0 defaults to Browser Use Cloud (hosted stealth browsers, CAPTCHA solving, residential proxies, and bu-4.0), which is usage-based with a one-time $1 signup credit as of November 2026."
  - q: "Browser Use vs Playwright — aren't they the same thing?"
    a: "Different layers. Playwright executes scripted automation you write; Browser Use decides the steps itself from a natural-language task (and notably drives the browser via CDP directly rather than through Playwright). Use Playwright-style tools when you know the steps; Browser Use when you want the agent to figure them out."
---

Browser Use is the project that made "give an AI a browser" a one-liner. At ~122k GitHub stars as of November 2026 (`v1.0.10`), it's the most-adopted framework in the [browser-agent](/glossary/computer-use) category: a Python library where `Agent(task="find the three cheapest flights and extract prices")` drives an autonomous session that navigates, clicks, types, and reports back.

## Highlights

- **v1.0 REPL engine on Pydantic AI** — v1.0 replaced the 0.x action-per-step loop (and removed `browser_use.beta`) with an agent writing Python inside a persistent REPL with `browser-harness` helpers over raw Chrome DevTools Protocol, plus automatic post-run `result.judgement` and `mode="ultrafast"` on accessibility IDs.
- **Cloud default, local opt-in** — bare `Agent(task)` now targets Browser Use Cloud (`Browser()`) and `bu-4.0` via `browser-use login` or `BROWSER_USE_API_KEY`; pass `browser=Browser("chromium")` (or `Browser("chrome")` to attach to your open Chrome with existing logins) and `ChatOpenAI`/`ChatAnthropic`/`ChatGoogle` to run locally.
- **CLI & Agent Skills** — ships the `browser-use` CLI (`browser-use skill install`) and the open-source MIT **Browser Harness** for driving browsers from Claude Code, Codex, and Cursor.
- **Guardrails built in** — browser profiles with `allowed_domains`, headless control, and scoped credentials keep the agent inside the fence.
- **Optional cloud** — stealth/anti-detect browsers, CAPTCHA solving, residential proxies, scheduling, webhooks, and self-serve SOC 2 Type II, zero data retention, and US HIPAA BAA.

## In an AI-assisted workflow

```bash
pip install 'browser-use==1.0.10' && browser-use install   # pin in production; installs Chromium if needed
# Local run with your own LLM:
# agent = Agent(task="Log into the vendor portal and download this month's invoices",
#               browser=Browser("chromium"), llm=llm)
# result = await agent.run()
```

It's the general-purpose answer to the web's no-API long tail — the workflows covered in [How Computer-Use Agents Work](/guides/concepts/how-computer-use-agents-work).

> [!WARNING]
> A browser agent reads hostile pages with your session attached — that's [prompt injection](/glossary/prompt-injection) surface by construction. Use `allowed_domains`, isolated profiles without your real logins, and human gates on anything that pays or sends.

## Good to know

MIT, Python 3.11+, backed by a $17M Felicis-led seed (March 2025, YC W25). Browser Use v1.0 (`1.0.10`, November 2026) is a major breaking rewrite from 0.x and removed `browser_use.beta` — pin exact versions in production. Cloud pricing, as of November 2026 from `browser-use.com/pricing`: there is no monthly subscription — eligible Google, GitHub, or Microsoft signups get a **one-time $1 credit** (down from $15), the minimum non-expiring top-up is $5, and new accounts/projects pay **$0.06 per browser-hour** billed by the minute (legacy US accounts created before November 13, 2026 keep $0.02/hr), plus traffic ($5/GB on home-IP residential proxies, $0.20/GB direct/own proxy), CAPTCHA solving included, and BYOK model tokens at provider cost + 20% orchestration fee (waived for BU 4.0 models). Concurrency unlocks automatically by lifetime paid spend (10 at $0 up to 1,000 at $25,000); Enterprise is custom/annual credit pools. Where it sits against [Stagehand](/tools/stagehand)'s code-first primitives and [Skyvern](/tools/skyvern)'s workflow platform: [Browser Agents in 2026](/guides/comparisons/browser-agents-compared-2026). For side-by-side switching trade-offs, browse [Browser Use alternatives](/tools/browser-use/alternatives).
