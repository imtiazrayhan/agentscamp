---
title: "Browser Agents in 2027: Browser Use vs Stagehand vs Skyvern vs Playwright MCP"
description: "Browser Use, Stagehand v4, Skyvern, Exa Agent Browse, Playwright MCP, Chrome DevTools MCP, Claude in Chrome, Browserbase, and Firecrawl compared for 2027."
seoTitle: "Browser Agents Compared 2027: Browser Use, Stagehand, Skyvern"
seoDescription: "Compare Browser Use, Stagehand v4, Skyvern, Exa Agent Browse, Playwright MCP, Chrome DevTools MCP, and Browserbase on MCP tokens, reliability, and CVEs."
author: "Imtiaz Rayhan"
date: 2026-06-11
updated: "2026-12-30"
reviewed: "2026-12-30"
color: "green"
topics: ["ai-agents-systems"]
audience: ["developers"]
tags: ["browser-agents", "comparison", "best-of", "automation"]
featured: true
keywords: ["browser agents 2027", "browser use vs stagehand", "skyvern rpa alternative", "playwright mcp", "exa agent browse", "ai browser automation"]
summary: "Never spin up a browser agent when a scrape API will do. Entering 2027, match the tool to who drives: Exa Agent Browse for hybrid API-to-browser reads, Browser Use for autonomous tasks, Stagehand v4 for engineer-owned scripts, Skyvern (>=1.0.60 after CVE-2026-162059) for 2FA portals, Playwright/Chrome DevTools MCP for coding agents, and Claude in Chrome for signed-in chores."
keyTakeaways:
  - "Check the MCP token bill before wiring both browser servers globally: AgentsCamp's benchmark measures Chrome DevTools MCP at 6,924 startup tokens (33 tools, BSD-3-Clause) and Playwright MCP at 3,940 tokens (25 tools)—10,864 tokens on every turn before you prompt."
  - "New in December 2026: Exa Agent Browse lets the Exa Agent API (browse: true on auto/ultra effort tiers, exa-py/exa-js >=2.31.0) escalate selectively to a live cloud browser only when static scraping hits JS apps, filters, or forms—bridging search APIs and full browser agents."
  - "Patch Skyvern immediately before self-hosting in 2027: CVE-2026-162059 (disclosed December 29, 2026, CVSS 8.1–8.6) exposed an incomplete denylist in is_safe_script_code() allowing arbitrary host file read/write on versions prior to 1.0.60."
  - "Stagehand v4 (npm v4.5.0, MIT) dropped Playwright/Puppeteer to talk Chrome DevTools Protocol directly across TypeScript, Python, and Go—and removed the autonomous agent() primitive so engineers own the control loop."
  - "Browser Use (~123.6k stars, v1.0.12, MIT) leads autonomous execution via a persistent Python REPL over CDP (adding vigilant mode and stealth DevTools action highlights in Dec 2026), while consumer desktop computer use pivoted to live video streaming with OpenAI Skydive and Google's VM-isolated Gemini agent."
  - "If the job is reading public web pages rather than mutating state, Firecrawl or an HTTP fetch still beats every browser agent on cost, speed, and reliability."
faq:
  - q: "Which browser agent framework is best in 2027?"
    a: "Match the driver. Use Firecrawl or Exa Agent Browse for web research that only occasionally hits dynamic JS. Use Browser Use for one-off autonomous tasks on unfamiliar sites. Use Stagehand v4 for production automations engineers review and maintain in git. Use Skyvern (patched to >=1.0.60 for CVE-2026-162059) for ops workflows hitting hostile portals with CAPTCHAs and 2FA. Use Playwright MCP (or playwright-cli) for coding-agent automation, Chrome DevTools MCP for live frontend debugging, and Claude in Chrome for ad-hoc signed-in tasks."
  - q: "How does Exa Agent Browse compare to a full browser agent?"
    a: "Launched in December 2026, Exa Agent Browse (browse: true on /agent/runs with auto or ultra effort tiers) gives Exa's Agent API an on-demand cloud browser only when static extraction fails on JS flows, filters, or forms, metered separately under costDollars.browse. It replaces standing up Chromium for research and extraction tasks, whereas stateful logins or deterministic production workflows still belong on Stagehand v4, Browser Use, or Skyvern."
  - q: "How many context tokens do Playwright MCP and Chrome DevTools MCP use?"
    a: "Measured in AgentsCamp's live MCP token overhead benchmark, Playwright MCP exposes 25 tools costing 3,940 startup tokens (o200k), while Chrome DevTools MCP exposes 33 tools costing 6,924 startup tokens—10,864 tokens combined on every turn. That overhead is why both teams push on-demand CLI/Skill wrappers alongside their MCP servers."
  - q: "Why not just write Playwright scripts?"
    a: "When the target site is stable and you own the selectors, write plain Playwright—every LLM call adds latency, cost, and non-determinism. AI layers earn their keep only where selectors break constantly or inputs vary in natural language, which is why Stagehand v4's hybrid pattern (deterministic code everywhere, act()/extract() at brittle joints) wins in production."
  - q: "What is the biggest security risk with browser agents?"
    a: "Two distinct surfaces: indirect prompt injection embedded in untrusted web pages (which can hijack clicks or exfiltrate authenticated cookies) and unsandboxed server-side execution bugs such as Skyvern's December 29, 2026 CVE-2026-162059 (fixed in 1.0.60). Defend architecturally: patch runtimes, sandbox containers, enforce domain allowlists, use disposable browser profiles with zero sensitive cookies, and require explicit human approval before irreversible actions."
howtoSteps:
  - name: "Confirm the task actually requires acting, not reading"
    text: "Public reading is a fetch or scraping problem. Route it to Firecrawl or a search API first—or use Exa Agent Browse when occasional JS interactions block static reads—and reserve dedicated browser agents for logins, multi-step forms, or post-click UI state."
  - name: "Decide who is driving the control loop"
    text: "Autonomous agent planning its own steps points to Browser Use. Deterministic code with AI at brittle joints points to Stagehand v4. Ops workflows across hostile portals with 2FA point to Skyvern (>=1.0.60). An existing coding agent points to Playwright or Chrome DevTools MCP/CLI. Your own logged-in session points to Claude in Chrome."
  - name: "Choose structure before pixels"
    text: "Accessibility-tree and DOM grounding (Playwright MCP, Stagehand over CDP) is faster, cheaper, and less flaky than screenshot-per-step vision loops. Pay the vision tax (Skyvern or screenshot fallbacks) only on canvas-heavy or adversarial portals where DOM structure fails."
  - name: "Watch coding-agent context overhead"
    text: "Don't attach both Playwright MCP (3,940 tokens) and Chrome DevTools MCP (6,924 tokens) permanently to every coding session. Scope them to frontend profiles or use playwright-cli / Stagehand's browse CLI when you only need occasional checks."
  - name: "Move stable steps down the reliability ladder"
    text: "Use AI to discover a working path once, then lock stable steps into cached actions or deterministic code. Treat per-step LLM calls as operational debt you pay down rather than a permanent tax."
  - name: "Fence profiles, patch runtimes, and gate irreversible actions"
    text: "Isolate automations in throwaway browser profiles carrying no banking or admin cookies, enforce domain allowlists, keep self-hosted runners patched (e.g., Skyvern >=1.0.60), and pause for human approval before purchases, sends, or deletes. Decide early whether you need Browserbase or Browser Use Cloud for concurrency and IP reputation."
sources:
  - title: "Browser Use"
    url: "https://browser-use.com"
    publisher: "Browser Use"
  - title: "Stagehand documentation"
    url: "https://docs.stagehand.dev"
    publisher: "Browserbase"
  - title: "Skyvern"
    url: "https://www.skyvern.com"
    publisher: "Skyvern"
  - title: "Skyvern GitHub repository"
    url: "https://github.com/Skyvern-AI/skyvern"
    publisher: "Skyvern"
  - title: "Exa documentation"
    url: "https://docs.exa.ai"
    publisher: "Exa"
  - title: "Playwright MCP README"
    url: "https://github.com/microsoft/playwright-mcp"
    publisher: "Microsoft"
  - title: "Chrome DevTools MCP README"
    url: "https://github.com/ChromeDevTools/chrome-devtools-mcp"
    publisher: "Chrome DevTools"
  - title: "Claude in Chrome"
    url: "https://claude.com/claude-in-chrome"
    publisher: "Anthropic"
  - title: "Firecrawl"
    url: "https://www.firecrawl.dev"
    publisher: "Firecrawl"
related: ["tool:browser-use", "tool:stagehand", "tool:skyvern", "tool:exa", "tool:playwright-mcp", "tool:chrome-devtools-mcp", "tool:claude-for-chrome", "tool:browserbase", "guide:how-computer-use-agents-work", "agent:browser-agent-engineer"]
---

Most teams reach for a browser agent two layers too high. They spin up an autonomous Chromium loop burning 15 model calls per run to read a public pricing table a single scrape API would have returned in 800 milliseconds, or they attach two browser MCP servers globally to Claude Code and wonder why 10,864 tokens disappear before they even paste a bug report.

Heading into **2027**, "AI browser automation" has split cleanly into six distinct postures sorted by **who owns the control loop**—hybrid search-to-browse APIs (led by December 2026's **Exa Agent Browse**), autonomous agent frameworks, hybrid code SDKs, RPA workflow engines, coding-agent MCP/CLI hands, and your own signed-in browser—sitting on top of managed stealth browser infrastructure. Meanwhile, consumer desktop computer use is shifting away from slow screenshot polling altogether toward continuous video streaming ([OpenAI Skydive](/news/2026-12-15-openai-skydive-realtime-macos-computer-use)) and hardware-isolated cloud VMs ([Google's proactive Gemini agent](/news/2026-12-15-google-gemini-agent-and-gemini-4-live)). Match the tool to what actually breaks on your target sites, and pay the model-call tax only where deterministic code fails. Pricing changes often; each linked tool page tracks dated plans.

## The escalation ladder: start cheap, escalate only when forced

Before comparing tools, place your task on the cost-and-reliability ladder:
1. **Read-only public web** → Skip browser agents completely; call [Firecrawl](/tools/firecrawl) or a search/fetch API.
2. **Research that occasionally hits dynamic JS, filters, or forms** → [Exa](/tools/exa) Agent Browse (`browse: true`), escalating to a live cloud browser only on pages that need it.
3. **Known site with stable DOM** → Write plain Playwright/CDP scripts; zero model cost per run.
4. **Production flow where selectors rot periodically** → Hybrid code SDK ([Stagehand](/tools/stagehand) v4) with cached `act()`/`extract()` calls.
5. **Coding agent verifying its own frontend or debugging console/network** → [Playwright MCP](/tools/playwright-mcp) / [Chrome DevTools MCP](/tools/chrome-devtools-mcp) (or their lighter CLI siblings).
6. **Unfamiliar sites, messy portals, CAPTCHAs, or 2FA** → Autonomous [Browser Use](/tools/browser-use) or vision-first [Skyvern](/tools/skyvern) (`>= 1.0.60`).
7. **One-off chores inside sites you are already logged into** → [Claude in Chrome](/tools/claude-for-chrome).

## At a glance (2027)

| Tool | Control posture | License & live pulse (Dec 2026) | Grounding approach | Best for |
| --- | --- | --- | --- | --- |
| [Browser Use](/tools/browser-use) | Autonomous agent | MIT (`v1.0.12`, `~123.6k` stars); metered cloud | Persistent Python REPL over raw CDP + stealth DevTools highlights | Unfamiliar sites, task-in/result-out jobs |
| [Stagehand](/tools/stagehand) | Hybrid code SDK | MIT (`v4.5.0` npm, `~26.3k` stars) | Direct CDP DOM + Zod/Pydantic/Go schema extract | Engineer-owned production automations |
| [Skyvern](/tools/skyvern) | RPA workflow platform | **AGPL-3.0** (`>=1.0.60` patched for Dec 29 CVE, `~23.7k` stars) | Vision-heavy + native CAPTCHA / 2FA + SOP Upload | Hostile portals, insurance/vendor RPA |
| [Exa](/tools/exa) Agent Browse | On-demand browse API | Proprietary API (`exa-py`/`exa-js >=2.31.0`, Dec 2026) | Agent-decided cloud browser escalation (`auto`/`ultra` effort) | Dynamic JS research without running Chromium |
| [Playwright MCP](/tools/playwright-mcp) | Coding-agent tool server | Apache-2.0 (`v0.0.87`, `~41.1k` stars) | Accessibility tree (**3,940 startup tok**, 25 tools) | Cross-browser automation from Claude/Cursor |
| [Chrome DevTools MCP](/tools/chrome-devtools-mcp) | Coding-agent debugger | **BSD-3-Clause** (`v1.16.0`, `~63.7k` stars) | Live Chrome CDP traces/console (**6,924 tok**, 33 tools) | Agents diagnosing their own frontend bugs |
| [Claude in Chrome](/tools/claude-for-chrome) | Signed-in browser extension | Proprietary (GA on paid Claude plans) | Live tab DOM + separate action-safety reviewer | Ad-hoc work on already-authenticated sites |
| [Browserbase](/tools/browserbase) | Managed browser cloud | Freemium (cloud infra) | Hosted CDP Chromium, stealth, proxies, live view | Scale, concurrency, IP reputation, action cache |

## The frameworks you build with

### Browser Use: maximum autonomy on unfamiliar sites
[Browser Use](/tools/browser-use) (`~123.6k` GitHub stars, `v1.0.12` released December 8, 2026, MIT) remains the breakout autonomous framework. Its v1.0 architecture replaced clunky action-per-step JSON loops with a Pydantic AI agent writing Python inside a persistent REPL directly over raw Chrome DevTools Protocol, managing the full [perception-action loop](/guides/concepts/how-computer-use-agents-work) itself. December's `v1.0.12` added "vigilant mode" and DevTools-based visual action highlights that bypass page-script injection detection, alongside tighter Browser Use Cloud stealth infrastructure (priced at $0.06/browser-hour as of December 2026 with native stealth and CAPTCHA solving) that MCP clients can also target directly.

Autonomy is both its superpower and its cost ceiling: letting the LLM decide every step makes one-off research tasks effortless, and makes running the same checkout or invoice flow 10,000 times a month slow and unnecessarily expensive.

**Pick it** when you cannot predict the target site's layout ahead of time and want task-in, result-out execution. **Skip it** for high-frequency production jobs where deterministic scripts plus targeted AI fallbacks cost a tenth as much.

### Stagehand v4: deterministic code with AI only at the brittle joints
[Stagehand](/tools/stagehand) (from Browserbase, MIT, `~26.3k` stars, `v4.5.0` on npm with `v3.7.5` still patched on the legacy branch) made two bold architectural breaks in v4 that invalidate older tutorials:
1. It dropped Playwright and Puppeteer completely to talk straight to Chrome DevTools Protocol while keeping familiar Playwright-style methods (`goto`, `locator`, `click`) across **TypeScript, Python, and Go**.
2. **It removed the autonomous `agent()` primitive altogether.** You write ordinary reviewable code everywhere selectors are stable, and drop to three surgical AI primitives only where layouts shift: `act()` for natural-language actions, `extract()` for schema-validated scraping, and `observe()` to resolve live selectors (for example, filling password fields in code without passing credentials to the LLM). Running on Browserbase adds server-side caching so resolved actions stop paying model latency on repeat runs.

**Pick it** when software engineers will own, test, and run an automation thousands of times in git. **Skip it** if you want a non-developer prompt-to-agent black box—v4 deliberately gave that job back to your own loop.

### Skyvern: RPA replacement for portals that fight back
[Skyvern](/tools/skyvern) (`~23.7k` stars, Docker self-hostable or hosted cloud) targets operations teams replacing UiPath-style RPA rather than frontend engineers. It relies heavily on vision rather than brittle DOM selectors, solves CAPTCHAs natively, handles TOTP/two-factor login flows, and expanded **SOP Upload** in December 2026 (`v1.0.59`) so teams can convert internal Notion runbooks and docs into executable workflows alongside visual editing and Python/TypeScript SDKs.

> [!WARNING]
> **Mandatory late-December security patch (`CVE-2026-162059`):** Disclosed December 29, 2026 (CVSS 8.1–8.6), Skyvern versions prior to **`1.0.60`** contained an incomplete denylist in `is_safe_script_code()` allowing authenticated custom script uploads to read and write arbitrary host files. Upgrade any self-hosted Skyvern deployment to **`>= 1.0.60`** and isolate the server container before running untrusted workflows.

Also check the license before embedding: Skyvern is **AGPL-3.0**, which carries copyleft obligations if you modify and expose it as a hosted service.

**Pick it** (on `>= 1.0.60`) for documented back-office workflows against adversarial portals with CAPTCHAs and 2FA. **Skip it** for clean internal apps you control or proprietary SaaS products where AGPL-3.0 creates legal friction.

## Browser hands for your coding agent (and the token tax to watch)

If you already live inside Claude Code, Codex CLI, or Cursor, you rarely need a separate browser framework—you just need browser tools attached to your existing agent. Two open-source MCP servers dominate here:
- **[Playwright MCP](/tools/playwright-mcp)** (Microsoft, Apache-2.0, `v0.0.87`, `~41.1k` stars) drives Chromium, Firefox, and WebKit from Playwright's **accessibility tree instead of screenshots**, keeping latency low without a vision model, with optional flags for network mocking, storage, traces, video, PDFs, and assertions—and can connect to remote stealth browser clouds when hitting bot-protected targets.
- **[Chrome DevTools MCP](/tools/chrome-devtools-mcp)** (Chrome DevTools team, **BSD-3-Clause**, `v1.16.0`, `~63.7k` stars—more starred than Playwright MCP!) focuses on live Chrome debugging: console errors, network waterfalls, CPU/performance traces, and layout inspection. Note that it collects anonymous usage statistics by default unless disabled via flag.

Watch the hidden startup context cost we measured in AgentsCamp's [MCP token overhead benchmark](/calculators/mcp-token-overhead): **Chrome DevTools MCP loads 33 tools = 6,924 startup tokens (`o200k`)** and **Playwright MCP loads 25 tools = 3,940 startup tokens**—**10,864 tokens combined** injected into every turn even when you aren't touching the frontend. That exact bloat is why Microsoft (`playwright-cli` + Skills), Chrome DevTools, and Stagehand (`browse` CLI) all push lighter CLI/Skill workflows for routine sessions.

**Pick them** (scoped to frontend profiles or via CLI/Skills) so your coding agent can verify its own UI changes and inspect real console/network errors for $0. **Skip** leaving both MCP servers enabled globally across backend repos.

## The browser you are already signed into

[Claude in Chrome](/tools/claude-for-chrome) is generally available on paid Claude plans and solves the authentication headache every headless tool fights: it operates directly inside your signed-in Chrome profile. Access is granted site by site, a separate safety check scans actions for hidden prompt injections, purchases and sensitive steps pause for explicit confirmation, and Team/Enterprise admins can enforce domain allowlists and blocklists.

Inheriting your live cookies is also its sharp hazard: Anthropic explicitly warns against running it on banking or health portals. If you prefer a full AI-native browser over a Chrome extension, compare [Perplexity Comet](/tools/perplexity-comet) and [Dia](/tools/dia-browser) in our [best AI browsers roundup](/guides/comparisons/best-ai-browsers-2026). Meanwhile, for consumer desktop and background errands outside engineering pipelines, December 14, 2026 brought [OpenAI Skydive](/news/2026-12-15-openai-skydive-realtime-macos-computer-use) (streaming live macOS video/voice to GPT-6.1 Terra) and [Google's proactive Gemini agent](/news/2026-12-15-google-gemini-agent-and-gemini-4-live) (running web tasks inside hardware-isolated Google Cloud VMs).

**Pick Claude in Chrome** for ad-hoc chores inside internal SaaS tools or CRMs you are already authenticated to. **Skip it** for unattended scheduled runs, CI pipelines, or high-stakes financial/medical accounts.

## Cloud browser infrastructure and read-only shortcuts

### Exa Agent Browse: selective cloud-browser escalation inside a search API
Released in **December 2026**, [Exa](/tools/exa) **Agent Browse** bridges the gap between static search APIs and full browser-agent frameworks. Passing `browse: true` in a POST request to `/agent/runs` (requires `exa-py` or `exa-js` `>= 2.31.0`) lets Exa's Agent API dynamically spin up a live cloud browser only when static scraping hits client-side JS flows, filter widgets, or multi-step forms. Two operational constraints apply as of December 2026: Agent Browse runs **only on metered effort tiers (`auto` and `ultra`)**—fixed lower tiers (`minimal` through `xhigh`) silently omit the browser tool without raising an error—and browser execution meters separately under `costDollars.browse` (rolled into `costDollars.total`).

**Pick it** for web research and competitive extraction pipelines where 80% of pages scrape cleanly and 20% require live JS clicks. **Skip it** for authenticated portals, stateful RPA, or deterministic engineering tests.

### Browserbase: when local Chrome hits the wall
[Browserbase](/tools/browserbase) solves what breaks the first week you move off your laptop: parallel Chromium concurrency, anti-bot stealth, residential proxies, session replay, and clean IP reputation—bundled under one API key with Search/Fetch APIs, co-located Functions, a Model Gateway, and Agent Identity. Stagehand targets it natively, and Browser Use or custom CDP tools plug straight in.

**Pick it** as soon as you need concurrent headless sessions or jobs that survive closing your laptop. **Skip it** during early local prototyping or single-developer debugging.

### Firecrawl: when you should skip browser agents entirely
If your goal is extracting text, Markdown, structured JSON, or rendered JavaScript pages—not clicking through authenticated workflows—[Firecrawl](/tools/firecrawl) handles JS rendering, PDF/DOCX parsing, web search with full-page content, and light click/login interactions via its interact mode at a fraction of browser-agent latency and cost.

**Pick it** first for every public web-reading or RAG ingestion pipeline. **Skip it** only once the task genuinely requires stateful form submission or multi-step UI navigation.

## The security tax nobody escapes

Every tool on this page feeds untrusted third-party web pages into a model that holds live clicks and session cookies, making [prompt injection](/glossary/prompt-injection) an architectural problem—not a prompt-wording problem. Lock down four defaults before any real run: patch self-hosted runners (especially Skyvern `>= 1.0.60`), enforce explicit domain allowlists, isolate automations in throwaway browser profiles containing zero admin or banking cookies, and add [human-in-the-loop](/glossary/human-in-the-loop) approval gates before payments, sends, or deletions.

For production hardening—container egress sandboxing, Stagehand action caching, TOCTOU-safe confirmation gates, and deterministic postcondition checks—read [Browser and Computer-Use Agent Reliability and Security in Production](/guides/advanced/browser-computer-use-agent-reliability). For the grounding fundamentals behind every framework above, see [How Computer-Use Agents Work](/guides/concepts/how-computer-use-agents-work), or install the [browser-agent-engineer](/agents/data-ai/browser-agent-engineer) agent to enforce the same checklist in Claude Code.
