---
title: "Cline vs Kilo Code vs Roo Code (2026): Which to Use After Roo's Shutdown"
description: "Roo Code shut down in May 2026. Cline vs Kilo Code compared on live repo velocity, VS Code vs CLI trade-offs, BYOK vs gateway fee math, and Roo migration."
seoTitle: "Cline vs Kilo Code vs Roo Code (2026): Which to Use Now Roo Is Gone"
author: "Imtiaz Rayhan"
date: "2026-09-11"
updated: "2026-12-15"
reviewed: "2026-12-15"
depth: "cornerstone"
color: "green"
topics: ["coding-languages", "ai-agents-systems"]
audience: ["developers"]
tags: ["comparison", "versus", "vscode", "open-source", "coding-agents", "migration"]
keywords: ["cline vs kilo code vs roo code", "cline vs roo code", "roo code alternative", "kilo code alternatives", "cline alternatives", "is cline free", "roo code vs continue", "continue alternatives"]
summary: "Roo Code shut down on May 15, 2026, leaving Cline and Kilo Code. Cline is the steadier Apache-2.0 original (72.2k stars), though subagents live in its CLI/Desktop rather than VS Code. Kilo Code (rebuilt on OpenCode, MIT, 100+ commits in 30 days) wins for multi-agent VS Code runs and Roo migration, but brings heavier release churn and a 5% gateway credit fee unless you BYOK."
keyTakeaways:
  - "Roo Code shut down on May 15, 2026 and its repo is archived at v3.54.0; Continue was acquired by Cursor in June 2026 and its repo is read-only—so neither is a viable open-source fallback."
  - "Cline (72.2k GitHub stars, 44 commits in 30 days as of Dec 15, 2026) is the steadier Apache-2.0 core with a deterministic Plan/Act loop, but subagents only run in Cline CLI and Desktop—not inside VS Code or JetBrains."
  - "Kilo Code (28.3k stars, v7.9.0 shipped Dec 15, 2026, 100+ commits in 30 days) is no longer a Roo fork—v7 rebuilt on the OpenCode server under MIT, bringing in-editor subagents and parallel worktrees at the cost of faster release churn."
  - "Do the BYOK math before buying gateway credits: Kilo Gateway's 5% credit-purchase fee adds $10/month on $200 of coding-agent spend that direct API keys avoid; ClinePass ($9.99/mo as of Nov 2026) mainly pays off on open coding models."
  - "Kilo publishes a 1:1 Roo migration map (and adopts AGENTS.md natively); Cline requires moving rules into .clinerules by hand."
  - "Regardless of which extension you pick, put shared repo instructions in AGENTS.md and tune .clineignore or .kilocodeignore so checkpoints do not choke on untracked build artifacts."
faq:
  - q: "Is Roo Code still maintained?"
    a: "No. The Roo Code extension shut down on May 15, 2026, and its GitHub repository is archived at v3.54.0 (final release). Its README points users to ZooCode, a community fork, and to Cline, with billing questions routed to billing@roocode.com."
  - q: "What is the best Roo Code alternative?"
    a: "For developers who relied on Roo's multi-mode workflow, Kilo Code is the shortest hop: it maps Roo's custom modes, rules, and MCP files one-to-one in a published migration guide and keeps specialized agents (Code, Plan, Ask, Debug) inside VS Code. Choose Cline if you want a calmer, more predictable Apache-2.0 core with fewer breaking transitions, or ZooCode if you want Roo's exact legacy codebase."
  - q: "Is Cline free?"
    a: "The Cline VS Code extension, CLI, and SDK are free and open source under Apache-2.0 for individuals (the JetBrains plugin is closed source). You pay only for model inference—either via your own API keys, Cline's provider at cost, the optional ClinePass subscription ($9.99/month as of November 2026), or free local models through Ollama or LM Studio."
  - q: "Why doesn't Cline run subagents inside VS Code?"
    a: "As of December 2026, Cline's docs state that subagents are available in Cline CLI and Cline Desktop only, not in the VS Code or JetBrains extensions. In VS Code, Cline stays centered on a single-thread Plan and Act approval loop. If you want parallel agents and worktrees directly inside VS Code, Kilo Code's Agent Manager is the better fit."
  - q: "Should I use Kilo Gateway or bring my own API keys?"
    a: "If you already hold direct Anthropic or OpenAI keys and spend more than ~$100/month, bring your own keys to skip Kilo Gateway's 5% credit-purchase processing fee (as of November 2026). Kilo Gateway is mainly worth that fee when you want one wallet across 500+ models without managing multiple provider accounts, or when Kilo Pass bonus credits cover a workload you actually burn each month."
  - q: "What should Continue users switch to?"
    a: "Cursor acquired Continue in June 2026, deleted user data, and left the repo read-only after v2.0.0 on June 19, 2026. For an open-source VS Code agent that runs BYOK or local models, Cline and Kilo Code are the two maintained replacements—with Kilo additionally shipping inline autocomplete."
sources:
  - title: "Roo Code repository and shutdown notice"
    url: "https://github.com/RooCodeInc/Roo-Code"
    publisher: "Roo Code"
  - title: "Roo Code to Kilo Code migration guide"
    url: "https://kilo.ai/articles/roo-to-kilo-migration-guide"
    publisher: "Kilo Code"
  - title: "The new Kilo for VS Code is live"
    url: "https://blog.kilo.ai/p/new-kilo-for-vs-code-is-live"
    publisher: "Kilo Code"
  - title: "Kilo Code repository"
    url: "https://github.com/Kilo-Org/kilocode"
    publisher: "Kilo Code"
  - title: "Kilo Code legacy repository end-of-life notice"
    url: "https://github.com/Kilo-Org/kilocode-legacy"
    publisher: "Kilo Code"
  - title: "Orchestrator mode (deprecated)"
    url: "https://kilo.ai/docs/code-with-ai/agents/orchestrator-mode"
    publisher: "Kilo Code"
  - title: "Kilo Code checkpoints"
    url: "https://kilo.ai/docs/code-with-ai/features/checkpoints"
    publisher: "Kilo Code"
  - title: "Kilo pricing"
    url: "https://kilo.ai/pricing"
    publisher: "Kilo Code"
  - title: "Cline repository"
    url: "https://github.com/cline/cline"
    publisher: "Cline"
  - title: "Cline pricing"
    url: "https://cline.bot/pricing"
    publisher: "Cline"
  - title: "ClinePass"
    url: "https://docs.cline.bot/getting-started/clinepass"
    publisher: "Cline"
  - title: "Continue has joined Cursor"
    url: "https://continue.dev/"
    publisher: "Continue"
  - title: "Continue repository"
    url: "https://github.com/continuedev/continue"
    publisher: "Continue"
  - title: "Bring your own key in VS Code"
    url: "https://code.visualstudio.com/blogs/2026/06/18/byok-vscode"
    publisher: "Visual Studio Code"
related: ["tool:cline", "tool:kilo-code", "tool:roo-code", "tool:continue", "tool:github-copilot", "tool:claude-code", "tool:opencode", "guide:ai-coding-agents-cli-2026"]
---

If you are still comparing three extensions here, you can drop one immediately: [Roo Code](/tools/roo-code) shut down on May 15, 2026, its GitHub repository is archived at `v3.54.0`, and its README sends remaining users to ZooCode (a community fork) or back upstream to [Cline](/tools/cline).

That leaves a clean two-way engineering decision between **Cline** and **[Kilo Code](/tools/kilo-code)**—and older comparison threads will steer you wrong on both. Kilo Code is no longer "a Roo fork with a few extra buttons": in April 2026 it threw away its Roo-derived extension core and rebuilt on the [OpenCode](/tools/opencode) server under MIT. Meanwhile, Cline grew into an Apache-2.0 multi-surface platform—yet deliberately kept subagents out of its VS Code and JetBrains extensions, reserving them for its CLI and Desktop app.

Pick **Cline** if you want the steadier, battle-tested Apache-2.0 agent with a strict Plan/Act approval loop and lower day-to-day churn. Pick **Kilo Code** if you want specialized agents and parallel worktrees right inside VS Code, or if you are migrating a Roo Code setup this week and want a documented file-by-file path.

## Live repo pulse and adoption (December 2026)

Install counts only tell you who got here first; recent commit cadence and release velocity tell you how each codebase actually behaves when you install updates on a Monday morning. We pulled live GitHub API and npm registry figures on **December 15, 2026** alongside the November 30, 2026 Marketplace snapshots:

| Metric | [Cline](/tools/cline) | [Kilo Code](/tools/kilo-code) | [Roo Code](/tools/roo-code) |
| --- | --- | --- | --- |
| Status | Active | Active | Shut down May 15, 2026 |
| Latest release (Dec 15, 2026) | Extension `v4.1.28`, CLI `3.0.76`, SDK `v0.2.2` | `v7.9.0` (extension & CLI, Dec 15, 2026) | `v3.54.0` (May 15, 2026, final) |
| Commits in past 30 days (Nov 15–Dec 15) | 44 | 100+ | 0 (archived) |
| GitHub stars / forks (Dec 15, 2026) | 72,196 / 8,115 | 28,321 / 3,460 | 24,215 / 3,448 |
| Open GitHub issues (Dec 15, 2026) | 1,902 | 1,119 | 1,024 (frozen) |
| CLI npm package (`latest`) | `cline@3.0.76` (2.31 MB unpacked, 5 deps) | `@kilocode/cli@7.9.0` (21.3 KB wrapper, 0 deps) | None |
| License | Apache-2.0 (JetBrains plugin closed source) | MIT (legacy Roo fork was Apache-2.0) | Apache-2.0 |
| VS Code Marketplace installs *(Nov 30, 2026)* | ~6.09M | ~1.78M *(includes legacy)* | ~2.12M *(frozen)* |
| Open VSX downloads *(Nov 30, 2026)* | ~7.57M | ~4.89M | ~2.07M *(frozen)* |

That 30-day commit gap (**44 commits on Cline vs 100+ on Kilo Code**, with Kilo jumping from `v7.8.40` to `v7.9.0` in two weeks) captures the exact temperament difference between the two projects. Kilo ships at breakneck speed—great when you want the newest agent surface quickly, less fun when last month's tutorial or config flag stops matching the current extension. Cline moves more deliberately, splitting its engineering work across the extension, `@cline/sdk`, CLI, and Desktop releases.

## Why the "same family tree" framing is now outdated

Understanding the lineage explains why config files don't automatically translate anymore:

- **Cline is the original** (repo created July 2024). Its v4.0.0 release in June 2026 re-architected the extension onto `@cline/sdk`, turning Cline from a single VS Code sidebar into a shared runtime across IDE, CLI, Desktop, and Cloud Agents.
- **Roo Code forked Cline** in October 2024 (`roo-cline`) to add named modes (Code, Architect, Ask, Debug, custom modes) and Orchestrator subtasks. That line ended on May 15, 2026; `roocode.com` now redirects to `roomote.dev` ("By the creators of Roo Code").
- **Kilo Code forked Roo in March 2025, then replaced the engine.** Kilo v7—general availability April 2, 2026—runs on top of the [OpenCode](/tools/opencode) server, and `@kilocode/cli` is an OpenCode fork. The legacy Roo-derived VS Code and JetBrains extensions hit end of life on July 31, 2026.

If you read a 2025 Reddit thread calling Kilo "Roo with better defaults," ignore it. Comparing Cline and Kilo today is really comparing **Cline's SDK/Plan-Act runtime** against **an OpenCode-backed multi-agent workbench**.

## Feature and architecture comparison

| Capability | Cline | Kilo Code | Roo Code *(final, May 2026)* |
| --- | --- | --- | --- |
| Workflow model | **Plan** and **Act** | **Code**, **Plan**, **Ask**, **Debug**, custom agents | Code, Architect, Ask, Debug, custom modes |
| Subagents & parallel work | **CLI and Desktop only** (multi-agent teams, scheduled agents, Kanban); not in VS Code/JetBrains | **In-editor** automatic subagents + Agent Manager in git worktrees | Orchestrator mode (subtasks) |
| Checkpoints | Workspace checkpoints | Dedicated shadow Git repo outside workspace (on by default) | Shadow checkpoints (on by default) |
| Rules & conventions | `.clinerules` + Customize marketplace ([Agent Skills](/guides/skills/agent-skills-open-standard), MCP, plugins) | `AGENTS.md`, `.kilo/rules/`, `.kilo/agents/*.md` | `.roorules`, `.roo/rules/` |
| MCP | Yes + MCP Marketplace | Yes + MCP marketplace | Yes |
| Inline autocomplete | No | Yes | No |
| Surfaces | VS Code, JetBrains *(closed)*, CLI, Desktop, Cloud Agents, Kanban, `@cline/sdk`, ACP (Neovim) | VS Code, JetBrains, Desktop (macOS/Win/Linux), Mobile, CLI, Cloud Agents, `kilo.nvim` | VS Code only |
| Model access | BYOK, Cline provider at cost, ClinePass ($9.99/mo as of Nov 2026), local | Free models, BYOK, Kilo Gateway (500+ models, 5% credit fee), Kilo Pass ($19–$199/mo as of Nov 2026), local | BYOK |

Both speak the [Model Context Protocol](/glossary/model-context-protocol), so any MCP server you configure works across either tool.

## Cline in daily work: predictable loop, one real IDE blind spot

Cline's enduring appeal is restraint. **Plan and Act** forces a clean boundary: you inspect files, agree on the approach in Plan mode, and only then flip to Act—where command auto-approval stays **off by default** unless you explicitly opt in. On unfamiliar repos or production migrations, that default friction prevents the classic coding-agent failure where an overeager edit runs a destructive script before you notice.

Where Cline quietly surprises developers coming from Roo Code or terminal agents is the **surface split**. Cline's docs state plainly that subagents run only in **Cline CLI and Cline Desktop**, not in the VS Code or JetBrains extensions. If your entire workflow lives in VS Code and you rely on delegating research or parallel refactors to [subagents](/glossary/subagent), you will either end up running `npm i -g cline` in a terminal alongside VS Code or switching to Kilo Code.

Also note the license nuance if your company audits every IDE plugin: the VS Code extension, CLI, and `@cline/sdk` are Apache-2.0, while the JetBrains plugin is closed source.

**Bottom line on Cline:** the safer default for a new setup or a team that wants low churn, Apache-2.0 governance on the core extension, and strict human-in-the-loop approvals—as long as you are fine with a single-thread loop inside VS Code (or happy moving multi-agent work to the CLI/Desktop).

## Kilo Code in daily work: strongest VS Code feature set, faster churn

Kilo Code rebuilt Roo's modes into **agents** (`Code`, `Plan`, `Ask`, `Debug`, plus custom `.kilo/agents/*.md` definitions) and deprecated the old Orchestrator mode—full-tool agents now spawn subagents automatically when a task warrants it.

Its standout feature for heavy VS Code users is **Agent Manager**, which runs parallel agents in isolated git worktrees with inline diff review and side-by-side multi-model comparisons on the same prompt. Add `kilo run --auto` for CI runs, built-in inline autocomplete, and native `AGENTS.md` support, and Kilo packs noticeably more capability inside VS Code than Cline does today.

Two operational details are worth knowing before you standardize on it:

1. **Checkpoints use a separate shadow Git repository outside your project.** That keeps your actual git history clean and makes "Revert to here" fast—until you open a big monorepo with gigabytes of untracked build output, virtualenvs, or `.next` caches. Set up `.kilocodeignore` (or `.clineignore` on Cline) *before* your first long session, or checkpoint snapshotting turns sluggish.
2. **Expect release velocity to feel like velocity.** With 100+ commits in 30 days and the April 2026 v7 rewrite still fresh enough that older blog posts and forum answers describe the retired legacy extension, verify that any troubleshooting guide you read targets v7+.

**Bottom line on Kilo Code:** the right move if you are leaving Roo Code, want parallel worktree agents and autocomplete without leaving VS Code, or already like the [OpenCode](/tools/opencode) architecture—provided you tolerate a faster-moving extension.

## Is Cline free? The BYOK vs gateway-credit math

Both extensions are free to install, and both will happily run local models through Ollama or LM Studio (see our [local LLM tools roundup](/guides/comparisons/best-local-llm-tools-2026)) at zero API spend. Where developers lose money unnecessarily is picking the hosted billing wrapper by default instead of checking the arithmetic.

As of November 2026, here is how the paid wrappers actually stack up against bringing your own Anthropic or OpenAI keys:

- **Kilo Gateway charges provider token rates plus a 5% credit-purchase processing fee.** That sounds tiny until you multiply it by real daily coding-agent volume: at **$200/month** in frontier model usage, the 5% fee costs **$10/month ($120/year)** purely for single-wallet convenience. If you mostly call one or two providers (say Anthropic + OpenAI), plugging your own keys directly into Kilo Code saves that fee immediately. Reserve Kilo Gateway for switching constantly across niche models from its 500+ model catalog without opening six provider accounts.
- **Kilo Pass** (Starter $19/mo, Pro $49/mo, Expert $199/mo as of November 2026) offers up to 50% bonus credits on top of subscription spend—which only beats direct BYOK if your usage consistently clears the monthly tier instead of stranding unused credits. Kilo Teams is $15/user/month for centralized billing and analytics; Cloud Agents bill per second at $0.60–$1.20/hr ($0.33/hr for Cloud Code Review).
- **Cline's hosted provider** bills inference at cost, and **ClinePass ($9.99/month as of November 2026)** advertises 2×–5× usage specifically on popular **open coding models** versus standard API rates. If you code primarily on Frontier Claude or GPT models, ClinePass does not replace your API bill—BYOK or Cline's at-cost routing is cleaner.

For turn-by-turn token math that separates cache reads, 1.25x cache-write penalties on TTL misses, pinned-breakpoint bugs, and retry amplification, see our [coding-agent cost budgeting guide](/guides/advanced/coding-agent-cost-budget-retries-caching).

## Migrating off Roo Code without getting locked in again

Roo Code's shutdown is a useful reminder not to bury your repo's engineering rules inside a single extension's proprietary config format. Before uninstalling Roo, export your custom modes, `.roorules` / `.roo/rules/`, `.roo/mcp.json`, `.rooignore`, and provider keys.

### Moving Roo Code → Kilo Code (fastest path, ~15–30 minutes)

Kilo maintains an explicit 1:1 migration map:

| Roo Code | Kilo Code |
| --- | --- |
| Custom modes | `.kilo/agents/*.md` |
| `.roorules` | `AGENTS.md` |
| `.roo/rules/` | `.kilo/rules/` |
| `.roo/mcp.json` | `.kilocode/mcp.json` |
| `.rooignore` | `.kilocodeignore` |
| `roo-cline.` keybindings | `kilo-code.` |

API keys never migrate automatically, so re-enter them after installation. Moving `.roorules` into [`AGENTS.md`](/glossary/agents-md) is the smartest part of this migration: it is an open repo convention read by Kilo Code, Codex, OpenCode, and other coding agents, so you will not have to translate your project rules a third time if you switch tools next year.

### Moving Roo Code → Cline (manual)

Cline does not publish an automated Roo migration guide. Move your project rules text into `.clinerules` (or link a shared `AGENTS.md` so rules stay portable), re-register your MCP servers, and re-enter provider keys. Because Cline uses Plan and Act rather than custom mode personas, convert your recurring Roo mode prompts into reusable `.clinerules` sections or [Agent Skills](/guides/skills/agent-skills-open-standard).

### What about ZooCode?

Roo Code's own README points to ZooCode as the community fork keeping Roo's original codebase alive (Apache-2.0, ~2.2k GitHub stars as of late November 2026 vs Cline's 72.2k and Kilo's 28.3k). It is a reasonable escape hatch if you have deeply customized Roo workflows you cannot touch right now, but verify recent release cadence and maintainer bus-factor before standardizing a team on a small community fork.

## What happened to Continue—and when to skip extensions altogether

### Continue is no longer a fallback

[Continue](/tools/continue) still shows up in older "best open-source VS Code AI extension" threads, but **Cursor acquired Continue in June 2026**. User data was deleted, recurring billing ended, and its README marks the repository read-only following a final `v2.0.0` release on June 19, 2026 that stripped telemetry and auth. If you are migrating off Continue and relied on inline autocomplete plus BYOK/local models, Kilo Code is the closest functional match; Cline covers the agent loop without inline autocomplete.

### Commercial IDE and terminal alternatives

- **[GitHub Copilot](/tools/github-copilot) agent mode:** Closed source, but worth considering if your org already pays for GitHub seats. Paid plans bill agent and CLI use in AI Credits (since June 1, 2026) while keeping inline completions unlimited, and Copilot now supports BYOK for chat/agent tasks in VS Code, Visual Studio, JetBrains, and Copilot CLI without a paid plan.
- **[Claude Code](/tools/claude-code) in VS Code:** If you already pay for a Claude Pro, Max, Ultra, Team, or Enterprise plan (or run on Anthropic API / Bedrock / Vertex), Claude Code runs natively in the terminal, desktop app, and VS Code/JetBrains with first-party prompt caching and tool ergonomics. Compare it against terminal peers in our [CLI coding agents guide](/guides/prompting/ai-coding-agents-cli-2026).

## How to decide in 20 minutes

Do not pick off a feature matrix alone. Both extensions are free to install and speak MCP, so run a clean A/B check on a throwaway branch of a real repo:

1. **Point both at the exact same model and API key** (so you are testing harness quality, not model differences).
2. **Give both a medium, multi-file task**—for example, adding a new endpoint with tests or refactoring a component—and compare three things: how cleanly each scopes context without reading irrelevant files, how irritating the approval cadence feels, and how fast you can roll back a bad turn with checkpoints.
3. **Choose Cline** if you want the calmer Apache-2.0 core, predictable Plan/Act discipline, and `@cline/sdk` / CLI breadth.
4. **Choose Kilo Code** if you are coming off Roo Code, want parallel worktree agents and autocomplete inside VS Code, and are fine with a faster-churn OpenCode engine.

For the broader landscape, see [the best GitHub Copilot alternatives](/guides/comparisons/best-github-copilot-alternatives-2026), [the best MCP servers for coding](/guides/mcp/best-mcp-servers-2026), or [Claude Code vs OpenCode](/guides/comparisons/claude-code-vs-opencode) if Kilo's OpenCode base makes you curious about running OpenCode directly.
