---
title: "Playwright MCP vs Chrome DevTools MCP (2027): Which Browser MCP Should You Connect?"
description: "Microsoft Playwright MCP vs Google Chrome DevTools MCP for 2027 on live schema token cost (3,940 vs 6,924 tokens), E2E testing, debugging, flags, and pairing."
seoTitle: "Playwright MCP vs Chrome DevTools MCP (2027): Which Browser MCP?"
seoDescription: "Playwright MCP vs Chrome DevTools MCP for 2027: live token cost (3,940 vs 6,924 tokens), E2E testing, debugging, Lighthouse, --slim flags, and running both."
author: "Imtiaz Rayhan"
date: "2026-12-14"
updated: "2026-12-31"
reviewed: "2026-12-31"
color: "green"
depth: standard
topics: ["mcp", "review-qa", "ai-agents-systems"]
audience: ["developers", "ai-engineers"]
tags: ["comparison", "versus", "mcp", "browser-automation", "testing", "debugging"]
keywords: ["playwright mcp vs chrome devtools mcp", "chrome devtools mcp vs playwright mcp", "browser mcp comparison 2027", "playwright mcp token overhead", "chrome devtools mcp slim"]
summary: "Updated Dec 31, 2026 for 2027: Playwright MCP (Microsoft, 25 tools, 3,940 tokens) wins cross-browser E2E automation across Chromium, Firefox, and WebKit via accessibility trees. Chrome DevTools MCP (Google, 33 tools, 6,924 tokens) wins live Chrome debugging (console, CSS, Lighthouse, CrUX, heap tools). Pair Playwright with DevTools --slim or deferred tool search to curb token cost."
keyTakeaways:
  - "Playwright MCP (Microsoft) is the browser automator: cross-browser (Chromium, Firefox, WebKit), deterministic accessibility-tree snapshots with no vision model required, and modular --caps opt-ins."
  - "Chrome DevTools MCP (Google) is the Chrome runtime debugger: Chrome-only, exposing 63 tools across 13 categories including source-mapped console stacks, computed CSS, Lighthouse audits, CrUX-backed performance traces, and 14 heap-snapshot memory-leak tools."
  - "In our live November 25, 2026 benchmark, Chrome DevTools MCP loaded 1.76x more upfront context than Playwright MCP (6,924 vs. 3,940 o200k tokens); mounting both at defaults burns 10,864 tokens (5.43% of a 200K window) before a single page opens."
  - "Both servers ship low-overhead ways to trim context: Playwright MCP supports opt-in --caps (and a separate playwright-cli + Skills sibling), while Chrome DevTools MCP ships --slim (3 tools), --category-*=false flags, and a bundled CLI."
  - "Watch privacy and isolation defaults on both: Playwright MCP persists its browser profile unless you pass --isolated, and Chrome DevTools MCP enables usage statistics and CrUX trace lookups unless you pass --no-usage-statistics and --no-performance-crux."
faq:
  - q: "Should I install Playwright MCP or Chrome DevTools MCP in Claude Code?"
    a: "Start with Playwright MCP (3,940 o200k tokens) if your main goal is clicking through user flows, verifying forms, and writing cross-browser E2E tests across Chromium, Firefox, and WebKit. Start with Chrome DevTools MCP (6,924 tokens; trim with --slim) if your main goal is diagnosing frontend runtime bugs, Core Web Vitals traces, Lighthouse audits, CSS layout issues, or heap memory leaks in Chrome."
  - q: "Can you run Playwright MCP and Chrome DevTools MCP together?"
    a: "Yes — many frontend teams use Playwright MCP to drive flows and Chrome DevTools MCP to diagnose runtime issues. Just avoid mounting both at default settings simultaneously (10,864 combined o200k tokens): keep Playwright MCP scoped to the project with --isolated --caps=testing, and either run Chrome DevTools MCP with --slim or enable it only during active debugging sessions."
  - q: "How many context tokens do Playwright MCP and Chrome DevTools MCP use?"
    a: "Measured live on November 25, 2026 via MCP initialize + tools/list: Playwright MCP exposed 25 tools totaling 3,940 o200k tokens (18,504 JSON bytes, 158 tokens/tool), while Chrome DevTools MCP exposed 33 default tools totaling 6,924 o200k tokens (31,193 JSON bytes, 210 tokens/tool). Passing --slim shrinks Chrome DevTools MCP to 3 tools."
  - q: "Does Chrome DevTools MCP work with Firefox or Safari/WebKit?"
    a: "No. Chrome DevTools MCP officially supports Google Chrome and Chrome for Testing only. If you need Firefox or WebKit cross-browser verification, use Playwright MCP."
  - q: "Does Chrome DevTools MCP send telemetry or URLs to Google?"
    a: "By default, yes: it collects usage statistics (disable with --no-usage-statistics, CHROME_DEVTOOLS_MCP_NO_USAGE_STATISTICS=1, or CI=true) and performance traces may query Google's CrUX API for field data (disable with --no-performance-crux)."
  - q: "Are either of these servers safe sandboxes for browsing untrusted websites?"
    a: "Neither is a full security sandbox. On Playwright MCP, always pass --isolated so your persistent profile cookies aren't exposed (and note --allowed-origins is best-effort and doesn't block redirects). On Chrome DevTools MCP, Google explicitly warns that --javascript-evaluation=false and --file-navigations=false are not security sandboxes, and --autoConnect exposes all open windows of your running Chrome profile."
sources:
  - title: "Playwright MCP Repository"
    url: "https://github.com/microsoft/playwright-mcp"
    publisher: "Microsoft"
  - title: "Chrome DevTools MCP Repository"
    url: "https://github.com/ChromeDevTools/chrome-devtools-mcp"
    publisher: "Google Chrome"
  - title: "Playwright Documentation"
    url: "https://playwright.dev"
    publisher: "Microsoft"
  - title: "chrome-devtools-mcp on npm"
    url: "https://www.npmjs.com/package/chrome-devtools-mcp"
    publisher: "npm"
related: ["tool:playwright-mcp", "tool:chrome-devtools-mcp", "guide:best-mcp-servers-for-browser-automation", "guide:mcp-server-token-overhead-benchmark", "guide:best-mcp-servers-2026", "guide:browser-agents-compared-2026", "guide:claude-code-mcp-setup", "guide:defending-prompt-injection", "glossary:model-context-protocol", "agent:test-engineer", "agent:performance-engineer"]
---

If you are connecting a real browser to [Claude Code](/tools/claude-code), [Cursor](/tools/cursor), or [Codex CLI](/tools/codex-cli), the choice usually narrows to two official Apache-2.0 [Model Context Protocol (MCP)](/glossary/model-context-protocol) servers: Microsoft's [Playwright MCP](/tools/playwright-mcp) and Google's [Chrome DevTools MCP](/tools/chrome-devtools-mcp). Both let an agent open pages, click buttons, read console output, and inspect network requests — which makes them look interchangeable until you inspect their engines, diagnostic tools, and upfront context-token cost.

The clean split: **Playwright MCP is the cross-browser automator** (built around Playwright's accessibility tree for Chromium, Firefox, and WebKit at `3,940` `o200k` tokens), while **Chrome DevTools MCP is the deep Chrome debugger** (built on Puppeteer + Chrome DevTools Protocol for Lighthouse audits, Core Web Vitals/CrUX traces, computed CSS, and 14 heap-snapshot leak tools at `6,924` `o200k` tokens).

## Where each project stands entering 2027 (checked Dec 31, 2026)

| Dimension | [Playwright MCP](/tools/playwright-mcp) | [Chrome DevTools MCP](/tools/chrome-devtools-mcp) |
| --- | --- | --- |
| **Maintainer** | Microsoft (Playwright team) | Google (Chrome DevTools team) |
| **Status & release** | Active (`@playwright/mcp` `v0.0.86`; probed engine `1.66.0-alpha-2026-11-18`) | Active GA (`v1.14.0`, Nov 24, 2026; `v1.0.0` May 2026) |
| **License & pricing** | Apache-2.0 — free, open source, no account | Apache-2.0 — free, open source, no account |
| **GitHub stars** | ~40,000 | ~59,600 |
| **Runtime requirement** | Node.js 20+ (downloads Playwright browser binaries) | Node.js `^20.19 \|\| ^22.12 \|\| >=23` + local stable Chrome |
| **Default tools / catalog** | **25 tools** (plus 7 optional `--caps` groups) | **33 default tools** (63 total across 13 categories) |
| **Live schema overhead (`o200k`)** | **3,940 tokens** (18,504 B; 158 tokens/tool) | **6,924 tokens** (31,193 B; 210 tokens/tool) |

*Release versions and GitHub star counts verified as of November–December 2026; schema token counts measured live on November 25, 2026 in our [MCP Server Token Overhead Benchmark](/guides/mcp/mcp-server-token-overhead-benchmark).*

## Same category or different jobs?

Both servers execute inside your local machine and automate a real browser, but they optimize for opposite ends of the frontend loop:

- **Interaction model:** Playwright MCP operates on **accessibility-tree snapshots** (semantic roles, labels, and element refs) so coding agents click and fill forms deterministically without paying for vision-model screenshots on every turn. Chrome DevTools MCP drives Chrome through Puppeteer + CDP and exposes **DevTools inspector primitives** (console source maps, computed CSS, logpoints, Lighthouse, performance traces, heap retainers).
- **Browser matrix:** Playwright MCP covers **Chromium, Firefox, and WebKit** (plus Chrome/Edge channels). Chrome DevTools MCP supports **Google Chrome and Chrome for Testing only**.
- **Diagnostic depth:** Playwright MCP offers basic console/network inspection and optional tracing (`--caps=devtools`). Chrome DevTools MCP ships full **Lighthouse audits**, **CrUX real-user field insights**, **computed CSS style inspection**, and **14 memory-leak heap-snapshot tools**.

## Feature comparison

| Feature | [Playwright MCP](/tools/playwright-mcp) | [Chrome DevTools MCP](/tools/chrome-devtools-mcp) |
| --- | --- | --- |
| **Browsers supported** | Chromium, Firefox, WebKit, Chrome/Edge channels | Google Chrome & Chrome for Testing only |
| **Primary page representation** | Structured accessibility tree (vision opt-in via `--caps=vision`) | Puppeteer/CDP DOM + screenshots + DevTools panels |
| **Transports** | Local stdio, standalone HTTP (`--port 8931`), Docker (`mcr.microsoft.com/playwright/mcp`) | Local stdio (`npx`), plus bundled `chrome-devtools` CLI & Claude Code plugin (7 skills) |
| **Attach to running browser** | `--extension` attaches to existing Chrome/Edge tabs | `--autoConnect` attaches to Chrome 144+ remote debugging |
| **Context trimming** | Modular `--caps` opt-ins (`testing`, `network`, `storage`, `devtools`, `vision`, `pdf`, `config`); companion `playwright-cli` | `--slim` (3 tools: `navigate`, `evaluate`, `screenshot`), `--category-*=false` flags (e.g., `--category-memory=false`) |
| **Performance & Lighthouse** | Basic tracing via `--caps=devtools` (no Lighthouse or CrUX) | `performance_start_trace`, `performance_analyze_insight` (+ CrUX field data), `lighthouse_audit` |
| **Memory leak debugging** | Not built in | 14 dedicated heap-snapshot tools (`take_heapsnapshot`, `compare_heapsnapshots`, retainers) |
| **Secret & privacy controls** | `--isolated`, `--secrets`, `--redact-url-params`; persistent profile ON by default | `--isolated`, `--headless`; telemetry & CrUX ON by default (`--no-usage-statistics`, `--no-performance-crux`) |
| **WebMCP support** | Auto-collects page-registered WebMCP tools (`--no-webmcp` disables) | Opt-in experimental `--category-webmcp` |

## Playwright MCP: best for cross-browser E2E automation

[Playwright MCP](/tools/playwright-mcp) is built for turning an agent into a reliable QA and UI-verification loop. Because it hands the model structured accessibility snapshots instead of raw pixel coordinates, agents locate buttons, form inputs, and headings reliably and can translate passing flows straight into durable Playwright test files.

```bash
# Recommended project setup: ephemeral profile + testing assertions enabled
claude mcp add --scope project playwright -- \
  npx -y @playwright/mcp@latest --isolated --caps=testing
```

Key capabilities that separate it from DevTools MCP:
- **True cross-browser verification:** Test Chromium, Firefox, and WebKit from one server — essential when catching Safari/WebKit layout or date-parsing bugs.
- **Standalone HTTP & Docker transport:** Run headless inside CI containers (`mcr.microsoft.com/playwright/mcp`) or over HTTP (`--port 8931`) without a local Chrome desktop install.
- **Built-in secret redaction:** `--secrets` and `--redact-url-params` scrub credentials from tool output before tokens reach your LLM context.
- **Lower-token CLI sibling:** Microsoft's README points to `microsoft/playwright-cli` (CLI + Skills) when you want lower token overhead for scripted browser runs, reserving MCP for exploratory self-healing loops.

**Verdict:** Default pick for E2E test authoring, multi-browser QA, and interactive UI verification — remember to pass `--isolated` whenever visiting external or untrusted URLs, and note `--allowed-origins` is best-effort rather than a hard security sandbox.

## Chrome DevTools MCP: best for live frontend debugging and performance

[Chrome DevTools MCP](/tools/chrome-devtools-mcp) brings the full Chrome DevTools engineering suite directly to your coding agent. When a page suffers from hydration mismatches, silent 500 API responses, layout shifts, slow LCP, or climbing heap usage, DevTools MCP exposes the exact panels an engineer opens by hand.

```bash
# Trimmed debugging setup: disables telemetry, CrUX lookups, and 14 heap tools until needed
claude mcp add --scope user chrome-devtools -- \
  npx -y chrome-devtools-mcp@latest \
  --isolated \
  --no-usage-statistics \
  --no-performance-crux \
  --category-memory=false
```

Key capabilities that separate it from Playwright MCP:
- **Core Web Vitals & Lighthouse in the loop:** Record real performance traces with CrUX field context (`performance_analyze_insight`) and run `lighthouse_audit` for accessibility, SEO, and best practices directly against `localhost`.
- **14 heap-snapshot memory tools:** Capture, diff, and inspect retaining paths (`get_heapsnapshot_retainers`) without leaving your terminal.
- **Source-mapped console, CSS & logpoints:** Inspect computed styles (`get_css_styles`), set non-blocking `set_logpoints`, and read full source-mapped console stacks.
- **Bundled Claude Code plugin (7 skills):** Installing via `/plugin marketplace add ChromeDevTools/chrome-devtools-mcp` ships curated workflows including `debug-optimize-lcp`, `a11y-debugging`, `memory-leak-debugging`, and `cookie-debugging` (keep plugin versions synced so skill instructions match tool signatures).

**Verdict:** Unbeatable for diagnosing broken frontend runtime behavior, Core Web Vitals regressions, and memory leaks in Chrome — just trim its default 6,924-token schema (`--slim` or `--category-memory=false`) and disable telemetry/CrUX when debugging private apps.

## Context-token overhead (live benchmark numbers)

In our live November 25, 2026 [MCP Server Token Overhead Benchmark](/guides/mcp/mcp-server-token-overhead-benchmark) (measured directly from `tools/list` JSON payloads), browser servers ranked among the heaviest tools in a developer's stack:

| Metric | Playwright MCP (default) | Chrome DevTools MCP (default) | Both mounted together |
| --- | ---: | ---: | ---: |
| **Tools registered** | 25 | 33 | 58 |
| **`o200k_base` tokens** | **3,940** (`1.97%` of 200K) | **6,924** (`3.46%` of 200K) | **10,864** (`5.43%` of 200K) |
| **`cl100k_base` tokens** | 3,862 | 6,819 | 10,681 |
| **Raw schema JSON** | 18,504 bytes | 31,193 bytes | 49,697 bytes |
| **Tokens / tool** | 158 | 210 | 187 |
| **Heaviest single tools** | `browser_take_screenshot` (327), `browser_emulate_media` (254), `browser_find` (250) | `emulate` (577), `get_css_styles` (459), `set_logpoints` (449), `evaluate_script` (431) | — |

The takeaway is straightforward: **do not leave both servers mounted at full default settings in clients that load every tool schema upfront.** Chrome DevTools MCP alone is **1.76x heavier** (+2,984 tokens) than Playwright MCP, and its `emulate` tool (577 tokens) was the #5 heaviest individual tool across all 183 tools we measured. (Harnesses with deferred MCP tool search, such as current Claude Code builds, avoid paying the full upfront schema tax until a browser tool is queried—yet trimming via `--slim` or `--category-memory=false` still protects clients without deferred loading and keeps tool selection sharper.)

## Which one should you use?

| If you… | Use | Why |
| --- | --- | --- |
| Write or verify E2E tests across Chrome, Firefox, and Safari/WebKit | **Playwright MCP** | Only cross-browser option; accessibility-tree actions map cleanly to Playwright locators |
| Debug React/Next.js console errors, network failures, or computed CSS | **Chrome DevTools MCP** | Direct CDP access to source-mapped console stacks, network waterfalls, and `get_css_styles` |
| Optimize LCP, CLS, INP, or run Lighthouse accessibility/SEO audits | **Chrome DevTools MCP** | Built-in `lighthouse_audit` and `performance_analyze_insight` with optional CrUX field data |
| Hunt a climbing browser heap or detached DOM leak | **Chrome DevTools MCP** | 14 dedicated heap-snapshot capture, diff, and retainer-inspection tools |
| Run headless browser automation inside Docker or CI | **Playwright MCP** | First-party Docker image (`mcr.microsoft.com/playwright/mcp`) and standalone HTTP transport |
| Want minimal context overhead while debugging Chrome | **Chrome DevTools MCP `--slim`** | Collapses 33 tools (6,924 tokens) down to 3 tools (`navigate`, `evaluate`, `screenshot`) |

## How to pair both cleanly without blowing context

Many frontend teams legitimately need both: **Playwright MCP** to reproduce and assert multi-step user journeys, and **Chrome DevTools MCP** to inspect why a flow failed or ran slowly. Keep the combined footprint disciplined:

1. **Commit Playwright MCP at `--scope project`** in `.mcp.json` with `--isolated --caps=testing` so every teammate gets deterministic cross-browser QA.
2. **Keep Chrome DevTools MCP trimmed or on-demand** — either mount it with `--slim` for everyday checks or disable memory/unused categories (`--category-memory=false`), turning full DevTools on only during performance or memory-leak investigations.
3. **Never browse untrusted external URLs with `--autoConnect` or a persistent profile** — hidden text on third-party pages is a prime [prompt injection](/glossary/prompt-injection) vector (see [Defending Against Prompt Injection](/guides/ai-safety/defending-prompt-injection)).

## Also consider

### Firecrawl, Jina Reader, or Exa Agent Browse for external pages
If your goal is reading external documentation, pricing tables, or articles into Markdown rather than testing your own UI, driving either local browser burns turns and breaks on anti-bot checks. Try `Accept: text/markdown` on developer docs first, use [Firecrawl](/tools/firecrawl) or [Jina Reader](/tools/jina-reader) for extraction, or use December 2026's **[Exa](/tools/exa) Agent Browse** (`browse: true`) when research only occasionally needs to escalate to a live cloud browser (compared in [Best MCP Servers for Browser Automation, Scraping & E2E Testing](/guides/mcp/best-mcp-servers-for-browser-automation)).

### Stagehand, Browser Use, or Browserbase for production browser apps
Playwright MCP and Chrome DevTools MCP are built to plug into a coding agent. If you are writing a standalone production browser-automation service in code, compare [Stagehand](/tools/stagehand), [Browser Use](/tools/browser-use), [Skyvern](/tools/skyvern), and [Browserbase](/tools/browserbase) in [Browser Agents Compared in 2027](/guides/comparisons/browser-agents-compared-2026).

## How to choose

1. **Need Firefox/WebKit or repeatable E2E test suites?** Install [Playwright MCP](/tools/playwright-mcp) with `--isolated --caps=testing`.
2. **Debugging Chrome runtime traces, Core Web Vitals, CSS, or memory leaks?** Install [Chrome DevTools MCP](/tools/chrome-devtools-mcp) with `--no-usage-statistics --no-performance-crux` (and `--slim` or `--category-memory=false` until you need heap snapshots).
3. **Pair with agent skills and subagents:** Let MCP inspect the browser while our [test-engineer](/agents/quality-security/test-engineer) and [performance-engineer](/agents/quality-security/performance-engineer) agents keep assertions and Web Vitals fixes rigorous.

For the wider browser MCP ecosystem, read [Best MCP Servers for Browser Automation, Scraping & E2E Testing](/guides/mcp/best-mcp-servers-for-browser-automation), or explore [Playwright MCP alternatives](/tools/playwright-mcp/alternatives) and [Chrome DevTools MCP alternatives](/tools/chrome-devtools-mcp/alternatives).
