---
title: "MCP Ecosystem Statistics (2027)"
description: "The Model Context Protocol by the numbers entering 2027 — SDK downloads, registry & live-probe counts, AAIF governance, and Dec 2026 security telemetry."
seoTitle: "MCP Ecosystem Statistics (2027): Downloads, Servers & Security"
seoDescription: "Verified MCP ecosystem stats entering 2027: ~728M monthly SDK downloads, 121k+ cataloged servers, live probe health, AAIF governance & Dec 2026 security."
author: "Imtiaz Rayhan"
date: 2026-07-01
freshness: "tier1"
updated: "2026-12-31"
reviewed: "2026-12-31"
color: "green"
topics: ["mcp", "architecture"]
audience: ["developers", "ai-engineers"]
tags: ["mcp", "statistics", "ecosystem", "data"]
featured: false
keywords: ["mcp ecosystem statistics", "mcp statistics 2027", "how many mcp servers", "mcp sdk downloads", "model context protocol adoption"]
summary: "Updated Dec 31, 2026 for 2027: MCP crossed ~728M monthly core SDK downloads by late Nov 2026 (up from 97M at its Dec 2025 Linux Foundation donation) and 121,256 cataloged servers in Dec 27 telemetry (31,649 probed; 1,264 live monitored). Dec 2026 brought 33 pulled npm typosquats, Registry missing-npm holds (v1.8.42–v1.8.45), docker/mcp-gateway's archive, and TS 2.6 / Python 2.4 SDKs."
keyTakeaways:
  - "At donation (December 9, 2025): 97M+ monthly SDK downloads and ~10,000 active servers — the official baseline numbers from Anthropic and the Linux Foundation."
  - "By late November 2026: npm's @modelcontextprotocol/sdk hit 387.5M monthly downloads and PyPI's mcp package hit 340.6M (~728M combined across the two core SDKs alone — ~7.5x the Dec 2025 all-SDK baseline)."
  - "Catalog scale vs. live reality (Dec 27, 2026): the Official MCP Registry crossed 65,600–68,300 listings (~32,651 distinct repos) by mid-Nov 2026, while Axorail's Dec 27 telemetry catalogs 121,256 entries (31,649 probed; 1,264 monitored live endpoints: 493 passing, 768 auth-required, 3 failed; 321 weekly tool-list diffs)."
  - "Supply-chain maturity became the Dec 2026 inflection point: npm pulled 33 MCP typosquat malware packages (19,197 raw pulls) on Dec 22, prompting Official MCP Registry v1.8.42–v1.8.45 automated missing-npm holds and GitHub numeric ID namespace binding."
  - "Protocol and tooling milestones entering 2027: Streamable HTTP 2026-07-28 adoption across TS SDK 2.6.0, Python SDK 2.4.1 (dropping Python 3.10), Kotlin 0.17.0, and Ruby 1.15.0; Anthropic MCP Server Skills GA (default-on Team/Ent Jan 21, 2027); MCP Inspector v1 EOL Jan 1, 2027; and docker/mcp-gateway archived read-only Dec 17, 2026."
  - "Governance is multi-vendor: the Agentic AI Foundation's eight Platinum members include Anthropic, OpenAI, Google, Microsoft, AWS, and Block, with total membership reaching 247 by August 2026 (up from 49 at launch)."
faq:
  - q: "How many MCP servers exist entering 2027?"
    a: "It depends on whether you count raw listings, distinct repos, or live reachable servers. By mid-November 2026, the Official MCP Registry (registry.modelcontextprotocol.io) held ~65,600–68,300 listings mapping to ~32,651 distinct repositories. By December 27, 2026, cross-platform catalogs like Axorail indexed 121,256 entries (31,649 probed), with 1,264 actively monitored live HTTP endpoints (493 passing, 768 auth-required, 3 failed). Always name the registry and snapshot date."
  - q: "How fast is MCP growing?"
    a: "The cleanest series is core SDK downloads from registry APIs: from 97M monthly across all SDKs at donation (Dec 2025), npm @modelcontextprotocol/sdk + PyPI mcp climbed to ~523M/month by Sep 1, 2026 and ~728M/month by Nov 27, 2026 (387.5M npm + 340.6M PyPI) — roughly 7.5x in under a year."
  - q: "What major ecosystem and security shifts hit MCP in late December 2026?"
    a: "Four operational shifts define early 2027: (1) npm removed 33 MCP typosquat malware packages (19,197 raw pulls) on Dec 22 while Official MCP Registry v1.8.42–v1.8.45 rolled out missing-npm holds and GitHub numeric ID binding; (2) Docker archived docker/mcp-gateway read-only on Dec 17 at v0.44.3; (3) Python SDK 2.4.0/2.4.1 dropped Python 3.10 (creating silent upgrade traps on mcp-server-git and Logfire); and (4) MCP Inspector v1 hits security EOL on January 1, 2027."
  - q: "Who controls MCP now?"
    a: "The Agentic AI Foundation under the Linux Foundation, since December 9, 2025 — co-founded by Anthropic (donating MCP), Block (goose), and OpenAI (AGENTS.md), with AWS, Bloomberg, Cloudflare, Google, and Microsoft completing the founding eight, plus 247 total members by August 2026. Anthropic stated maintainers and governance processes carried over unchanged."
related: ["glossary:model-context-protocol", "guide:best-mcp-servers-2026", "guide:mcp-server-token-overhead-benchmark", "guide:mcp-vs-a2a", "guide:claude-code-mcp-setup", "guide:govern-mcp-servers", "guide:ai-coding-statistics-2026", "tool:smithery"]
---

MCP went from Anthropic side-project (November 2024) to Linux Foundation standard (December 2025) to — entering 2027 — core agent infrastructure whose download counts, registry churn, and supply-chain attacks look like a major package ecosystem. Every figure below is **dated to its exact measurement snapshot (last reviewed December 31, 2026)**; circulating numbers we could not trace to primary APIs or advisories are omitted.

## The baseline: donation day (December 9, 2025)

From the [Anthropic and Linux Foundation announcements](/glossary/model-context-protocol) *(primary)*:

- **97M+ monthly SDK downloads** across the official SDKs
- **~10,000 active/published MCP servers**
- First-class client support named at donation: ChatGPT, Claude, Cursor, Gemini, Microsoft Copilot, VS Code
- The **Agentic AI Foundation** launched with founding projects MCP, goose (Block), and AGENTS.md (OpenAI — itself in 60,000+ open-source projects), and founding members AWS, Anthropic, Block, Bloomberg, Cloudflare, Google, Microsoft, OpenAI

## Nine months later: the growth curve

Measured directly from registry APIs, **September 1, 2026** *(primary)*:

| Metric | Dec 2025 | Sep 2026 | Source |
| --- | --- | --- | --- |
| npm `@modelcontextprotocol/sdk`, monthly downloads | 38.5M | **~204M** | npm registry API |
| PyPI `mcp` package, monthly downloads | — | **~319M** | pypistats |
| PyPI `fastmcp`, monthly downloads | — | ~85M (down from ~93M in July) | pypistats |
| Combined core SDKs | ~97M (all SDKs, official figure) | **~523M** (npm+PyPI core alone) | computed |

The same two APIs read again on November 27, 2026: the npm SDK logged **387.5M** downloads for October 28 to November 26, and PyPI's `mcp` package **340.6M** over its last month, about 728M combined.

Roughly a **5x rise in nine months** on the cleanest comparable series — and since the September figure counts only the two core packages, it understates the total. The project's own accounting agrees: the July 28, 2026 spec-release post cites "close to half-a-billion downloads a month" across Tier 1 SDKs, with the TypeScript and Python SDKs each past 1 billion lifetime downloads *(primary)*. One wrinkle: `fastmcp`, the popular Python framework, dipped from ~93M to ~85M over the summer — growth is concentrating in the core packages.

## How many servers? Name the registry

| Registry | Servers (snapshot date) | Bar |
| --- | --- | --- |
| Official MCP Registry (`registry.modelcontextprotocol.io`) | **~65,600–68,300 listings** (~32,651 distinct repos, mid-Nov 2026) | Official open registry; >16,000 new listings/month in Oct–Nov 2026 (~91% single-server publishers) |
| PulseMCP | **21,982** (Sep 1, 2026) | Broad daily-updated tracker |
| [Smithery](/tools/smithery) | **11,245** (Sep 1, 2026; hosting shut down Oct 31, 2026) | Formerly proxied registry; transitioned to non-proxied direct-endpoint directory post-Arcade.dev acquisition |
| Community aggregators (e.g. Glama / mcp.so / Axorail) | **~23,000** (mcp.so, Jul 1) to **111,000+** (Nov 2026) and **121,256 cataloged** (Axorail `mcp-sync`, Dec 27, 2026) | Broadest cross-platform crawls; Axorail probed `31,649` entries and actively monitored `1,264` live servers (`493` passing, `768` auth-required, `3` failed) with `321` weekly tool-list diffs in Week 52 (up from `79` in Week 51) |

The spread is the lesson: "how many MCP servers exist" has no single answer — raw listings vs distinct repositories vs live reachable endpoints diverge wildly — so any citation should name its registry and date. What the live `mcp-sync` diff rate (`321` tool-list schema changes in a single week) makes equally clear is that **MCP endpoints mutate continuously**, which is why [the shortlist](/guides/mcp/best-mcp-servers-2026) matters more than the catalog, [token-overhead discipline](/guides/mcp/mcp-server-token-overhead-benchmark) matters before connecting a server, and [governance](/guides/mcp/govern-mcp-servers) became its own discipline.

## Late-December 2026 security, SDK, and infrastructure signals

The final three weeks of 2026 marked MCP's transition from unchecked growth to operational hardening:

- **Supply-chain attacks and registry hardening:** On December 22, 2026, npm removed **33 MCP typosquat malware packages** live since Dec 8 (`19,197` raw pulls; `25` squatting `@modelcontextprotcol/*`, six targeting `chrome-devtools-mcp`, two transposing `mcp-remote`/`mcp-handler`). The same week, Official MCP Registry **`v1.8.42`–`v1.8.45`** activated live missing-npm holds, added numeric GitHub ID binding for `io.github.*` namespaces (`migration 028`), and previewed Docker Hub/GHCR OCI tag checks.
- **SDK 2.x wave on protocol `2026-07-28`:** **TypeScript SDK `v2.6.0`** (Dec 17) shipped experimental Events (SEP-3415), pollable Tasks, and Skills extensions; **Python SDK `v2.4.0`/`v2.4.1`** (Dec 19–25) shipped a built-in OAuth client and provisional `mcp[skills]` while dropping Python `3.10` (triggering silent pin traps on `mcp-server-git` and Logfire); **Kotlin SDK `0.17.0`** added stateless `2026-07-28`; and **Ruby SDK `v1.15.0`** shipped Server Cards (`SEP-2127`). Meanwhile, **MCP Inspector `v1` reaches security EOL on January 1, 2027** (`v2.21.0+` required).
- **Anthropic MCP Server Skills GA:** Promoted to GA in mid-December 2026 and switching to **default-on for Team and Enterprise on January 21, 2027**.
- **Gateway churn:** Docker archived **`docker/mcp-gateway` read-only on December 17, 2026** (frozen at `v0.44.3` with 198 open issues/PRs and no named successor), while **ToolHive `v0.82.0`** (Apple Linux microVMs + Cedar authz) and **Langfuse MCP Gateway (`v4.102+`)** stepped into the gap alongside patched **LiteLLM `v1.115.1+`**, **Bifrost**, and **IBM ContextForge `v1.1.4`** (post-11 CVEs).

## Ecosystem signals

- **modelcontextprotocol/servers**: ~90,000 GitHub stars; the Python SDK ~24,200, TypeScript SDK ~13,300, spec repo ~9,100 *(GitHub API, primary)*.
- **AAIF membership** beyond the founding eight: **18 Gold members at launch** (including Cisco, Datadog, Docker, IBM, JetBrains, Oracle, Salesforce, SAP, Shopify, Snowflake) and **23 Silver** (including Hugging Face, Uber, Zapier, Pydantic, Elastic), since expanded to 190 (May 18, 2026) and **247 total members** (August 13, 2026 — 57 new: 3 Gold, 33 Silver, 21 Associate) *(Linux Foundation, primary)*. Platinum stays capped at the founding eight.
- The protocol's sibling under the same roof: [A2A](/guides/mcp/mcp-vs-a2a) for agent-to-agent, donated by Google to the Linux Foundation in mid-2025 and now listed as an AAIF project alongside MCP — both halves of the agent stack sit in the same neutral foundation.

The arc these numbers trace: MCP won the agent-to-tool layer the way standards win — not by mandate but by **default-ness**, until "does it speak MCP" stopped being a question. The practical guides for living in that ecosystem: [adding servers to Claude Code](/guides/mcp/claude-code-mcp-setup) and [the 2027 server shortlist](/guides/mcp/best-mcp-servers-2026).
