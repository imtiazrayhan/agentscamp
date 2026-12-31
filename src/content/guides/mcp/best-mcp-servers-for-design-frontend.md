---
title: "Best MCP Servers for Design, Frontend & Product Teams (2027)"
description: "Figma MCP, Google Stitch, Relume, AltText.ai, Frontman WordPress MCP, Notion, Linear, Atlassian, and Slack MCP compared for 2027 design-to-code workflows."
seoTitle: "Best MCP Servers for Design, Frontend & Product Teams (2027)"
seoDescription: "Best design & frontend MCP servers in 2027: Figma MCP, Google Stitch, Relume, AltText.ai, Notion, Linear, Atlassian, Slack, plus DevTools & Playwright checks."
author: "Imtiaz Rayhan"
date: "2026-12-14"
updated: "2026-12-31"
reviewed: "2026-12-31"
color: "green"
depth: standard
topics: ["mcp", "ai-at-work", "multimodal-ai"]
audience: ["designers", "developers", "founders", "marketers"]
tags: ["mcp", "design", "frontend", "product", "figma", "comparison", "best-of"]
featured: false
keywords: ["best mcp servers for design", "best mcp servers for frontend 2027", "figma mcp server", "notion mcp vs linear mcp", "design to code mcp", "relume mcp"]
summary: "Updated Dec 31, 2026 for 2027: Close the design-to-code loop without screenshot guesswork—Figma MCP feeds tokens, Code Connect maps, and canvas write-back; Stitch and Relume bridge canvases and component kits; AltText.ai and Frontman cover a11y and WordPress; Notion, Linear, Atlassian & Slack pull PRDs into the editor; and pinned Chrome DevTools or Playwright MCP verify shipped UI."
keyTakeaways:
  - "Design and frontend MCP workflows work best as a three-stage loop: Design & component context (Figma MCP, Stitch, Relume, AltText.ai), Product specs & team context (Notion, Linear, Atlassian, Slack), and Live browser verification (Chrome DevTools MCP, Playwright MCP)."
  - "Figma MCP replaces brittle screenshot-to-code by reading real layout nodes, variable tokens (get_variable_defs), and Code Connect component mappings — always call get_metadata before get_design_context on large frames to avoid context bloat."
  - "Notion MCP and Atlassian MCP v2 bring PRDs, specs, and reviewable suggested edits straight into coding agents, while Linear MCP (/readonly) keeps sprint scope clean."
  - "Check client vs. server roles and late-2026 shifts before installing: Figma Make (now on a native Git backend) and v0 consume MCP servers rather than serving Figma files, Claude Design folded into unified Claude chat and /design in Claude Code on Dec 14, 2026, and archived reference Slack/Notion repos are obsolete."
  - "Always close the loop in a real browser — and pin exact npm versions for local stdio servers after Dec 22, 2026's 33 npm MCP typosquat takedowns (six specifically targeted chrome-devtools-mcp)."
faq:
  - q: "Why is Figma MCP better than pasting screenshots into Claude Code or Cursor?"
    a: "Screenshots force the model to guess spacing, color tokens, typography scales, and which existing components to reuse. Figma MCP exposes structured design context, exact variable tokens (get_variable_defs), and Code Connect mappings to your real React/design-system components — plus remote canvas write-back (use_figma, html_to_figma)."
  - q: "Do I need a paid Figma seat to use Figma MCP?"
    a: "Figma does not charge a separate MCP fee, but usage scales with your seat: Starter, View, and Collab seats are capped at 20 calls/month (up to 600/day on Enterprise), the local Desktop server requires a paid Dev or Full seat, and writing outside Drafts requires a Full seat."
  - q: "Should I use Notion MCP's hosted server or self-host makenotion/notion-mcp-server?"
    a: "Use Notion's official hosted Streamable HTTP server (https://mcp.notion.com/mcp) with OAuth. It adds token-efficient Markdown reads, database SQL queries, reviewable suggested edits (notion-create-suggested-edit), and version rollback, whereas the older self-hosted repo is unmaintained."
  - q: "Which Slack MCP server should I use — Slack's official remote or the open-source server?"
    a: "Skip the archived 2025 reference Slack MCP package. Use Slack's official hosted OAuth server (https://mcp.slack.com/mcp) for canvases, lists, drafts, and enterprise audit logs, or the MIT community server (korotovsky/slack-mcp-server) when you want local stdio execution with posting disabled by default."
  - q: "How do I stop Notion MCP or Figma MCP from crowding my coding agent's context window?"
    a: "Call Figma's sparse get_metadata first so you only pull get_design_context for the specific frame you are building, audit Notion's tool footprint with /context, and keep browser verification trimmed with Chrome DevTools --slim or Playwright --caps=testing."
sources:
  - title: "Figma MCP Server Documentation"
    url: "https://developers.figma.com/docs/figma-mcp-server/"
    publisher: "Figma"
  - title: "Google Stitch"
    url: "https://stitch.withgoogle.com"
    publisher: "Google"
  - title: "Relume"
    url: "https://www.relume.ai"
    publisher: "Relume"
  - title: "AltText.ai"
    url: "https://alttext.ai/"
    publisher: "AltText.ai"
  - title: "Connect Your AI Agent to WordPress"
    url: "https://frontman.sh/docs/wordpress/connect-agent/"
    publisher: "Frontman"
  - title: "Frontman Pricing"
    url: "https://frontman.sh/pricing/"
    publisher: "Frontman"
  - title: "Notion MCP Documentation"
    url: "https://developers.notion.com/docs/mcp"
    publisher: "Notion"
  - title: "Linear MCP Documentation"
    url: "https://linear.app/docs/mcp"
    publisher: "Linear"
  - title: "Atlassian MCP Server"
    url: "https://www.atlassian.com/platform/mcp"
    publisher: "Atlassian"
  - title: "Slack MCP Server (korotovsky)"
    url: "https://github.com/korotovsky/slack-mcp-server"
    publisher: "Slack MCP Server"
related: ["guide:best-mcp-servers-2026", "guide:figma-to-code-with-claude", "guide:best-ai-tools-for-designers-2026", "guide:screenshot-to-code-with-ai", "guide:best-claude-skills-for-frontend-development", "guide:best-claude-skills-for-product-managers", "guide:best-mcp-servers-for-browser-automation", "guide:claude-code-mcp-setup", "guide:govern-mcp-servers", "glossary:model-context-protocol", "glossary:design-to-code", "tool:figma-mcp", "tool:stitch", "tool:relume", "tool:alttext-ai", "tool:notion-mcp", "tool:linear-mcp", "tool:atlassian-mcp", "tool:slack-mcp", "tool:chrome-devtools-mcp", "tool:playwright-mcp"]
---

Design-to-code fails whenever context breaks between tools: a designer updates tokens in Figma, a PM revises edge cases in Notion or Jira, someone drops a copy change in Slack, and the frontend engineer pastes a stale screenshot into [Claude Code](/tools/claude-code) or [Cursor](/tools/cursor). [Model Context Protocol (MCP)](/glossary/model-context-protocol) connects those sources directly to your editor so agents build from real design tokens, component mappings, and live product specs — then verify the rendered result in a real browser.

This guide compares the **multi-server design, frontend, and product stack** across three layers: **design & UI asset servers**, **product specs & team context**, and **live UI verification**. *(Want a deep single-server walkthrough for Figma alone? See [Figma to Code with Claude Code](/guides/design/figma-to-code-with-claude).)*

## Quick comparison

Plan prices and feature statuses below are verified through December 31, 2026 for 2027.

| Server | Layer / Job | Status & license | Transport & auth | Standout capabilities | Pricing & key caveats |
| --- | --- | --- | --- | --- | --- |
| [Figma MCP](/tools/figma-mcp) | Design frames, tokens, Code Connect & canvas write-back | Official GA, proprietary | Hosted HTTP + OAuth (`mcp.figma.com/mcp`) or local Desktop (`:3845/mcp`) | `get_metadata`, `get_design_context`, `get_variable_defs`, `get_code_connect_map`, `use_figma`, `html_to_figma` | Included in Figma plans (20 calls/mo on Free/View; Desktop needs Dev/Full seat; client allowlist) |
| [Google Stitch](/tools/stitch) | AI UI canvas & `DESIGN.md` design-system bridge | Google Labs freemium | Official MCP server + SDK | Multi-screen UI prototypes, voice critiques, Figma/frontend exports & agent-readable `DESIGN.md` | Labs product with shifting limits; does not import production React kits |
| [Relume](/tools/relume) | Deterministic responsive component library (1,000+ blocks) | Active freemium | Official Relume MCP library | Brief → sitemap → wireframes → Tailwind/shadcn/Webflow/Figma blocks maintained by designers | Free tier + Pro from $14/mo; browser-only copy unsupported in Safari |
| [AltText.ai](/tools/alttext-ai) | Automated accessible image alt text (130+ languages) | Active paid | Hosted HTTP + OAuth (`mcp.alttext.ai/mcp`) | 10 MCP tools to generate, translate, search, and update CMS/frontend image alt attributes | 25 free credits; Bronze $5/mo (100 credits); 16 MB max image, 4 req/s |
| [Frontman WordPress MCP](https://frontman.sh/docs/wordpress/connect-agent/) | Live WordPress page, Gutenberg/Elementor & WooCommerce edits | Active commercial (source-available self-host) | Hosted HTTP + OAuth via WorkOS (`api.frontman.sh/mcp`) | Edits posts, pages, Gutenberg blocks, Elementor sections, WooCommerce & SEO metadata via WordPress plugin | Frontman Pro €15/seat/mo (€150/yr; 7-day trial, free editor uses exclude MCP); broad live-site write access — use staging & backups |
| [Notion MCP](/tools/notion-mcp) | PRDs, design docs, wiki search & database SQL | Official GA, proprietary | Hosted HTTP + OAuth (`mcp.notion.com/mcp`) | Token-efficient Markdown read/write, DB SQL, `notion-create-suggested-edit`, version rollback | Works on every member plan (no guests); SQL/connected search need Business+ |
| [Linear MCP](/tools/linear-mcp) | Product specs, cycles & UI bug tickets | Official GA, proprietary | Hosted HTTP + OAuth (`mcp.linear.app/mcp` or `/readonly`) | Team-scoped sign-in, strict `/readonly` mode for safe spec reading | Free with Linear; main URL is read-write by default |
| [Atlassian MCP Server](/tools/atlassian-mcp) | Confluence PRDs, Jira epics & Loom demos | Official v2 GA, proprietary | Hosted HTTP + OAuth 2.1 (`mcp.atlassian.com/v2/mcp`) | On-demand discovery across 220+ tools covering Confluence, Jira, Bitbucket & Loom | Uses Atlassian Cloud + Rovo credits |
| [Slack MCP Server](/tools/slack-mcp) | Product feedback threads, unreads & channel history | Community MIT (`v1.3.0`) + Slack official remote | Local stdio (`npx`) or Slack hosted `mcp.slack.com/mcp` | Time-window history (`1d`/`1w`), search filters, posting OFF by default | User tokens can see private DMs — restrict scopes strictly |

## Pick by workflow

- **Implementing production UI from a Figma design system:** [Figma MCP](/tools/figma-mcp) + [Chrome DevTools MCP](/tools/chrome-devtools-mcp) (`--slim`) or [Playwright MCP](/tools/playwright-mcp).
- **Going from rough product brief to responsive Tailwind/shadcn wireframes fast:** [Relume](/tools/relume) or [Google Stitch](/tools/stitch) (`DESIGN.md` export).
- **Turning PRDs and customer feedback directly into frontend tickets & code:** [Notion MCP](/tools/notion-mcp) (or [Atlassian MCP Server](/tools/atlassian-mcp)) + [Linear MCP](/tools/linear-mcp) (`/readonly`) + [Slack MCP Server](/tools/slack-mcp).
- **Shipping WCAG-ready alt text across marketing pages, blogs, or ecommerce catalogs:** [AltText.ai](/tools/alttext-ai).
- **Updating existing WordPress pages, Gutenberg/Elementor blocks, or WooCommerce content from an external assistant:** [Frontman WordPress MCP](https://frontman.sh/docs/wordpress/connect-agent/).

---

## Design systems, components, and accessibility servers

### Figma MCP: best for structured design-to-code and Code Connect

[Figma MCP](/tools/figma-mcp) bridges real design files and production repositories through `get_metadata` (sparse node tree), `get_design_context` (layout, spacing, and styling), `get_variable_defs` (design tokens), and `get_code_connect_map` (mapping Figma frames directly to your real React/Vue/Swift components). The hosted remote also supports canvas write-back (`use_figma`, `generate_figma_design`, `html_to_figma`) and the `create_design_system_rules` prompt.

```bash
# Official hosted Streamable HTTP server (OAuth sign-in via /mcp)
claude mcp add --transport http figma https://mcp.figma.com/mcp
```

**Trade-offs and caveats:** Always call `get_metadata` before `get_design_context` on large multi-screen frames so you only pull the target component into context. Figma enforces a client allowlist (unlisted MCP clients are blocked), caps Starter/View/Collab seats at 20 calls/month (up to 600/day on Enterprise), requires a paid Dev or Full seat for the local Desktop server (`http://127.0.0.1:3845/mcp`), and requires a Full seat to write outside Drafts (write-to-canvas is free in beta as of December 2026 and will shift to usage-based billing). Compare peers on [Figma MCP alternatives](/tools/figma-mcp/alternatives).

### Google Stitch, Relume, AltText.ai, and Frontman WordPress MCP: prototyping, blocks, accessibility, and WordPress edits

- **[Google Stitch](/tools/stitch)**: Real-time Gemini-powered UI canvas with an official MCP server, multi-screen prototypes, voice critiques, Figma/frontend exports, and agent-readable `DESIGN.md` system files. *Caveats:* Google Labs product with shifting usage tiers; cannot import your production React component library directly.
- **[Relume](/tools/relume)**: Connects 1,000+ designer-maintained responsive components directly into AI editors via Relume MCP alongside Tailwind/shadcn/ui, Figma, and Webflow exports — giving you deterministic layouts instead of raw LLM UI drift. *Caveat:* browser-only copy workflow does not support Safari (use Chrome, Firefox, or Edge).
- **[AltText.ai](/tools/alttext-ai)** (`claude mcp add --transport http alttext-ai https://mcp.alttext.ai/mcp`): Ten OAuth-authenticated MCP tools for generating, translating (130+ languages), searching, and updating image alt text directly during frontend or CMS builds. *Caveats:* 16 MB max image size, 4 creations/sec rate limit, and English-only keywords/Final Pass prompts.
- **[Frontman WordPress MCP](https://frontman.sh/docs/wordpress/connect-agent/)** (`https://api.frontman.sh/mcp`, Streamable HTTP + WorkOS OAuth): Connects external MCP assistants (such as ChatGPT, Claude, or custom OAuth clients) to an existing HTTPS WordPress 6.0+ site via the Frontman WordPress plugin to edit posts, pages, Gutenberg blocks, Elementor sections, WooCommerce products, and SEO titles/descriptions using your assistant's own model (no separate AI provider key required). *Caveats:* Requires a WordPress administrator account plus an active [Frontman Pro](https://frontman.sh/pricing/) subscription (€15/seat/month or €150/seat/year) or eligible 7-day trial — free editor uses and canceled trials do not grant MCP access — and enables broad site-wide write/delete tools where published pages change immediately, so test against staging with backups first.

---

## Product specs, PRDs, and team context servers

### Notion MCP: best for PRDs, design docs, and structured product wikis

[Notion MCP](/tools/notion-mcp) exposes your workspace over Streamable HTTP with token-efficient Markdown reads, database SQL queries, review-friendly `notion-create-suggested-edit` proposals, and page rollback (`notion-restore-version`).

```bash
claude mcp add --transport http notion https://mcp.notion.com/mcp
```

**Trade-offs and caveats:** Guests are blocked; MCP tokens, connected-source search, unlimited SQL, and meeting-notes tools require Business or Enterprise plans. Notion mounts dozens of tools — check `/context` and put `ask` rules on update or delete tools. Skip the older self-hosted `makenotion/notion-mcp-server`, which is unmaintained. Compare peers on [Notion MCP alternatives](/tools/notion-mcp/alternatives).

### Linear MCP, Atlassian MCP, and Slack MCP: specs, epics, and feedback threads

- **[Linear MCP](/tools/linear-mcp)** (`https://mcp.linear.app/mcp/readonly`): Fastest way to pull product specs, acceptance criteria, and UI bug descriptions into your editor without write risk.
- **[Atlassian MCP Server](/tools/atlassian-mcp)** (`https://mcp.atlassian.com/v2/mcp`): Pulls Confluence PRDs, Jira epics, and Loom design walkthroughs through one OAuth 2.1 endpoint with on-demand tool discovery (meters against Rovo credits).
- **[Slack MCP Server](/tools/slack-mcp)**: For local stdio setups with posting OFF by default (`claude mcp add slack --env SLACK_MCP_XOXP_TOKEN=xoxp-... -- npx -y slack-mcp-server@1.3.0 --transport stdio`, pinning an exact version rather than `@latest`), use `korotovsky/slack-mcp-server` (MIT) to fetch time-windowed channel feedback (`1d`/`1w`) and unreads; for hosted OAuth with canvases, lists, draft messages, and audit logs, use Slack's official `https://mcp.slack.com/mcp`. *Caveat:* user tokens can read private DMs — restrict channel scopes tightly.

---

## Live browser verification companions

Design-to-code is only half finished until the agent inspects what actually rendered in a browser:

- **[Chrome DevTools MCP](/tools/chrome-devtools-mcp)** (`--slim`): Checks computed CSS, layout shifts, console hydration errors, Lighthouse accessibility audits, and Core Web Vitals directly on `localhost`.
- **[Playwright MCP](/tools/playwright-mcp)** (`--isolated`): Verifies responsive breakpoints, keyboard navigation, and interactive form states across Chromium, Firefox, and WebKit.

See [Best MCP Servers for Browser Automation, Scraping & E2E Testing](/guides/mcp/best-mcp-servers-for-browser-automation) for exact setup flags and token budgets.

---

## Skip these (consumers, not servers — and archived packages)

- **[Figma Make](/tools/figma-make) and [v0](/tools/v0):** Both are MCP *consumers* (they connect out to external MCP servers), not MCP servers exposing your design system to Claude Code or Cursor. (App builders [Lovable](/tools/lovable) and [Base44](/tools/base44) on Builder+ do expose MCP endpoints for their own workspaces.)
- **Archived `@modelcontextprotocol/server-slack` and unmaintained `makenotion/notion-mcp-server`:** Use Slack's official `mcp.slack.com/mcp` (or `korotovsky/slack-mcp-server`) and Notion's hosted `mcp.notion.com/mcp`.
- **Screenshot-only prompting when you already have Figma access:** Screenshots work as a fallback for legacy mockups (see [Screenshot to Code with AI](/guides/vision/screenshot-to-code-with-ai)), but Figma MCP beats screenshots on token accuracy and component reuse every time.

## Recommended 2–3 server stacks and context hygiene

| Team / workflow | Recommended MCP pairing | Why it works |
| --- | --- | --- |
| Product frontend engineer | Figma MCP + Linear MCP (`/readonly`) + Chrome DevTools MCP (`--slim`) | Reads exact design tokens & ticket scope, then verifies live CSS/accessibility |
| Enterprise design-system team | Figma MCP (Code Connect) + Atlassian MCP v2 + Playwright MCP | Maps Jira/Confluence specs directly to approved components with cross-browser checks |
| Startup founder / rapid prototyping | Relume (or Stitch) + Notion MCP + Playwright MCP | Moves from Notion PRD to deterministic responsive UI blocks and automated checks |
| Content / marketing frontend | Figma MCP + AltText.ai + Chrome DevTools MCP (`--slim`) | Ships accessible pages with generated alt text and verified Core Web Vitals |

Four guardrails keep design & product MCP workflows clean entering 2027:

1. **Fetch sparse Figma metadata before full frame context.** Calling `get_metadata` first prevents dumping huge nested canvas trees into your prompt on every turn.
2. **Require confirmation on workspace writes and review MCP Server Skills.** Put `ask` [permission rules](/guides/configuration/claude-code-settings-permissions) on Notion edits, Slack posts, Linear mutations, and Figma `use_figma` canvas writes ([MCP governance](/guides/mcp/govern-mcp-servers)), and audit approved team connectors ahead of Anthropic's **January 21, 2027** default-on flip for GA MCP Server Skills.
3. **Prefer official hosted HTTP endpoints and pin local `npx` packages.** Six of the 33 npm MCP typosquat malware packages removed on December 22, 2026 targeted `chrome-devtools-mcp` — double-check package names and pin exact versions in `.mcp.json`.
4. **Pair design MCPs with frontend & PM skills.** MCP feeds live frames and PRDs; [frontend development skills](/guides/skills/best-claude-skills-for-frontend-development) and [product manager skills](/guides/skills/best-claude-skills-for-product-managers) enforce accessibility checklists, design-token rules, and tight PRDs.

## Continue exploring

- [Figma to Code with Claude Code](/guides/design/figma-to-code-with-claude) — Step-by-step setup for Figma MCP, Code Connect, and design-system rules.
- [Best AI Tools for Designers in 2027](/guides/comparisons/best-ai-tools-for-designers-2026) — Compare Claude Design, Figma Make, Stitch, Relume, and image/video tools.
- [Best MCP Servers for Coding](/guides/mcp/best-mcp-servers-for-coding) and [Best MCP Servers for Browser Automation](/guides/mcp/best-mcp-servers-for-browser-automation) — Complete the frontend developer loop.
