---
title: "AI Coding Agents in 2026: The Open-Source & CLI Edition"
description: "Cursor and Windsurf vs the open-source agents — OpenCode, Cline, Aider, Codex CLI, and more. Who should bring their own model, and when to stay in the terminal."
seoTitle: "Open-Source & CLI AI Coding Agents 2026: OpenCode, Cline, Aider, Codex"
seoDescription: "OpenCode, Cline, Aider, Codex CLI, and more open-source or CLI coding agents vs Cursor and Windsurf: who should bring their own model, and when the CLI wins."
author: "Imtiaz Rayhan"
date: 2026-06-03
freshness: "tier1"
updated: 2026-12-15
reviewed: 2026-12-15
color: "green"
topics: ["coding-languages", "workflow-prompting"]
audience: ["developers", "ai-engineers"]
tags: ["comparison", "cli", "open-source", "agents", "byo-model"]
featured: false
summary: "Open-source and CLI coding agents trade polish for control: bring your own model (or run one locally), keep code on your terms, and script runs into CI. OpenCode 2 is the most-starred breakout with 200+ providers and free starter models; Codex CLI adds OS sandboxing on GPT-6.3 Astra; Cline and Kilo Code lead inside VS Code."
keyTakeaways:
  - "Open-source agents default to bring-your-own-model: you supply API keys, reuse an existing subscription, or run a local model via Ollama or LM Studio so cost and data handling stay yours."
  - "OpenCode 2 (~233k stars, MIT) leads the terminal with 200+ providers and bundled free starter models, but V2 dropped built-in LSP tools (pair with Serena MCP or native typecheck/lint); Codex CLI (~138.6k stars, Apache-2.0) defaults to GPT-6.3 Astra with OS sandboxing."
  - "Cline (Apache-2.0) and Kilo Code (MIT) are the active VS Code extension picks (Roo Code shut down May 15, 2026; Continue joined Cursor and its repo is read-only); Aider stays git-native but has had no PyPI release since February 2026."
  - "The trade vs Cursor (Grok Build) and Devin Desktop (formerly Windsurf) is polish and tab-completion UX for model freedom, scriptability, and no vendor lock-in."
  - "Almost all of them speak MCP and read AGENTS.md, so your custom tools, skills, and project rules move across agents."
  - "Gemini CLI stopped serving consumer Free, AI Pro, and Ultra requests on June 18, 2026 and is not tuned for Gemini 4 — Google's consumer path is Antigravity CLI, while a 30-day AI Ultra pilot (Dec 9, 2026 – Jan 9, 2027) opens Gemini 4 inside third-party tools like OpenCode and Amp."
faq:
  - q: "What is the best open-source AI coding agent in 2026?"
    a: "By adoption, OpenCode 2 — it is the most-starred coding agent in the category (~233k GitHub stars as of December 2026), with an MIT-licensed terminal TUI, 200+ model providers (including local Ollama auto-detection), and bundled free starter models with no account required. For an agent inside VS Code, Cline (Apache-2.0) and Kilo Code (MIT) lead (Roo Code shut down in May 2026). In the terminal, OpenAI's Codex CLI (Apache-2.0, OS-sandboxed, GPT-6.3 Astra default), Aider (git-native auto-commits), and Goose (local CLI/desktop under Linux Foundation governance) remain key picks."
  - q: "Why choose an open-source agent over Cursor or Copilot?"
    a: "Three reasons: model freedom (bring any provider's key or run a local model), data control (your code goes only where you send it), and scriptability (run the agent headlessly in CI). The trade-off is less out-of-the-box polish than a proprietary AI-first editor."
  - q: "What's the difference between Aider and Codex CLI?"
    a: "Both are terminal agents that edit files on disk. Aider commits each change to git automatically, so every step is reviewable and revertible, though its last PyPI release (0.86.2) shipped in February 2026. Codex CLI runs edits inside an OS-level sandbox (Seatbelt on macOS, bubblewrap+seccomp on Linux, MXC on Windows) with approval policies, defaults to GPT-6.3 Astra, and leaves staging and committing to you."
  - q: "Can I use these without paying a subscription?"
    a: "Yes. OpenCode 2 includes bundled free starter models with no account required, and almost every open-source agent works free with a local model via Ollama or LM Studio or pay-as-you-go API keys (including low-cost open weights like DeepSeek-V4.1-Flash-1214). Note two 2026 changes: Gemini CLI's consumer free tier ended June 18, 2026 (moved to Antigravity CLI), and Codex CLI requires a paid ChatGPT plan (Plus or higher) or an OpenAI API key — ChatGPT Free and Go only cover GPT-6 Luna in the desktop app."
sources:
  - title: "An important update: transitioning Gemini CLI to Antigravity CLI"
    url: "https://developers.googleblog.com/an-important-update-transitioning-gemini-cli-to-antigravity-cli/"
    publisher: "Google"
  - title: "OpenCode documentation"
    url: "https://opencode.ai/docs/"
    publisher: "OpenCode"
  - title: "OpenAI Codex repository"
    url: "https://github.com/openai/codex"
    publisher: "OpenAI"
  - title: "Codex sandboxing documentation"
    url: "https://learn.chatgpt.com/docs/sandboxing"
    publisher: "OpenAI"
  - title: "Google AI Ultra eligible third-party coding agents pilot"
    url: "https://blog.google/innovation-and-ai/technology/developers-tools/google-ai-ultra-eligible-coding-agents/"
    publisher: "Google"
  - title: "Roo Code repository"
    url: "https://github.com/RooCodeInc/Roo-Code"
    publisher: "Roo Code"
  - title: "Continue repository"
    url: "https://github.com/continuedev/continue"
    publisher: "Continue"
related: ["tool:opencode", "tool:cline", "tool:kilo-code", "tool:aider", "tool:codex-cli", "tool:roo-code", "tool:continue", "tool:gemini-cli", "tool:antigravity", "tool:goose", "tool:cursor", "tool:windsurf", "tool:claude-code", "guide:codex-cli-vs-opencode-vs-gemini-cli", "guide:best-claude-code-alternatives-2026"]
---

The proprietary AI editors — [Cursor](/tools/cursor) (now documented under Grok Build), [Devin Desktop](/tools/windsurf) (formerly Windsurf), and [GitHub Copilot](/tools/github-copilot) — are the most polished way to get AI into your day. But a large and fast-growing tier of **open-source and CLI [coding agents](/glossary/coding-agent)** wins on a different axis: **control.** You bring your own model (or run one locally), your code goes only where you choose, and you can script the agent into CI. This guide compares the open-source and CLI field as of **December 2026** and helps you decide when it's the right call. For the proprietary editors head-to-head, see [Cursor vs Claude Code vs Copilot vs Windsurf](/guides/prompting/cursor-vs-claude-code-vs-copilot-vs-windsurf-2026); for a deep three-way terminal bake-off, read [Codex CLI vs OpenCode vs Gemini CLI](/guides/comparisons/codex-cli-vs-opencode-vs-gemini-cli).

## At a glance (December 2026)

| Agent | Form factor | License | Model access | OS sandbox | Best for |
| --- | --- | --- | --- | --- | --- |
| [OpenCode](/tools/opencode) (V2) | Terminal, desktop, mobile | MIT | 200+ providers, free starter models, local | No built-in OS sandbox | Model freedom & fastest momentum |
| [Codex CLI](/tools/codex-cli) | Terminal, IDE, desktop, cloud | Apache-2.0 | GPT-6.3 Astra default, Bedrock/Vertex, `--oss` local | Seatbelt / bubblewrap+seccomp / MXC | Sandboxed execution & OpenAI stack |
| [Cline](/tools/cline) | VS Code, JetBrains, CLI, desktop | Apache-2.0 (JetBrains closed) | Any provider, ClinePass, local | Command approvals | Human-in-the-loop editor agent |
| [Kilo Code](/tools/kilo-code) | VS Code, JetBrains, CLI | MIT | 500+ via gateway, BYOK, local | Worktree isolation | Multi-mode parallel agents in VS Code |
| [Goose](/tools/goose) | CLI, desktop, API | Apache-2.0 (AAIF) | 15+ providers, ACP subscriptions, local | Configurable | Local general-purpose & coding agent |
| [Aider](/tools/aider) | Terminal | Apache-2.0 | Almost any LLM, local | None (git auto-commit) | Commit-per-edit workflows (slowed releases) |
| [Gemini CLI](/tools/gemini-cli) | Terminal | Apache-2.0 | Paid Gemini API / Vertex / Enterprise (Gemini 3/2.5) | Container / Seatbelt | Enterprise Gemini shops (not tuned for Gemini 4) |

## Why pick an open-source / CLI agent

- **Bring your own model (BYO).** Point the agent at Anthropic, OpenAI, Google, [DeepSeek-V4.1-Flash-1214](/news/2026-12-15-deepseek-v4-1-flash-1214), OpenRouter, AWS Bedrock, or a local runtime. Check [LLM API pricing](/guides/advanced/llm-api-pricing-2026) and [best open-source LLMs](/guides/comparisons/best-open-source-llms-2026) when choosing a backend.
- **Data control.** Your source is sent only to the provider you configure — or never leaves your machine if you run a local model via [Ollama](/tools/ollama) or [LM Studio](/tools/lm-studio).
- **Cost on your terms.** Pay a provider per token, use OpenCode's bundled free starter models, reuse an existing subscription, or run locally for no per-token cost.
- **Scriptable.** Terminal agents run headlessly, so the same agent that helps you interactively can run in CI or a batch job.
- **No lock-in.** Open licenses (most are Apache-2.0 or MIT), `AGENTS.md`, and MCP support mean your tools and workflows stay portable.

The cost is polish: you won't get the same seamless tab-completion and onboarding as Cursor, and you'll do more configuration.

## The field, by form factor

### In your editor (VS Code extensions)

- **[Cline](/tools/cline)** — an Apache-2.0 autonomous agent (~72.2k GitHub stars, `v4.1.28` as of December 2026) that runs as a VS Code extension, JetBrains plugin (closed source), CLI, desktop app, and SDK. It plans, edits files, and runs commands with **human-in-the-loop approvals** on every change, supports **BYOK**, at-cost provider routing, optional ClinePass, local models via Ollama/LM Studio, and **MCP** — see [Cline alternatives](/tools/cline/alternatives).
- **[Kilo Code](/tools/kilo-code)** — an MIT-licensed VS Code, JetBrains, and CLI agent (~28.3k stars, `v7.8.40` as of December 2026) rebuilt on the OpenCode server in April 2026. It pairs Code, Plan, Ask, and Debug agents with parallel git worktrees, inline autocomplete, BYOK, local models, and a 500+ model gateway.
- **[Roo Code](/tools/roo-code)** — a Cline fork built around customizable modes. **Sunset (May 2026):** maintainers archived the [Roo Code repository](https://github.com/RooCodeInc/Roo-Code) on May 15, 2026 (`v3.54.0` final) and point users to Cline and ZooCode, while Kilo Code publishes a file-by-file Roo migration guide.
- **[Continue](/tools/continue)** — an open-source assistant for VS Code and JetBrains focused on composable autocomplete and chat. **Status (mid-2026): joined Cursor.** The [Continue repository](https://github.com/continuedev/continue) is read-only after final release `v2.0.0` (June 19, 2026) — fine to keep running locally, not a new bet.

For a head-to-head of these extensions, including where Roo Code users should go now, see [Cline vs Kilo Code vs Roo Code](/guides/comparisons/cline-vs-kilo-code-vs-roo-code).

### In your terminal (CLI agents)

- **[OpenCode](/tools/opencode)** — the **most-starred open-source coding agent** (~233k GitHub stars, `v2.5.1` as of December 2026) and the category's breakout. **OpenCode 2** (`@opencode/cli`, MIT) ships a polished terminal TUI, desktop app (in beta as of December 2026), and mobile companion app, connecting to **200+ providers** via [OpenCode's docs](https://opencode.ai/docs/) with auto-detected Ollama and **bundled free starter models** (no account required). It also accepts BYOK, existing **GitHub Copilot or ChatGPT subscriptions**, prepaid OpenCode Console credits (formerly Zen), or OpenCode Go / Go Plus / Go Teams plans, and is eligible for Google's [30-day AI Ultra coding-agents pilot](/news/2026-12-11-google-ai-ultra-coding-agents-pilot) running Gemini 4 through January 9, 2027. **One V2 trade-off:** OpenCode 2 dropped V1's built-in LSP tools and does not bundle an OS sandbox — pair it with [Serena](/tools/serena) MCP for symbol-level navigation and run untrusted tasks in a container. See [OpenCode alternatives](/tools/opencode/alternatives).
- **[Codex CLI](/tools/codex-cli)** — OpenAI's Apache-2.0, Rust-based terminal agent (`rust-v0.177.4`, ~138.6k stars on [GitHub](https://github.com/openai/codex) as of December 2026) with a **two-layer security model**: OS-level [sandboxing](https://learn.chatgpt.com/docs/sandboxing) (Seatbelt on macOS, bubblewrap+seccomp on Linux, MXC on Windows; network off by default) plus approval policies and a `--approve-for-me` auto-reviewer — see [Codex sandbox and approval modes](/guides/configuration/codex-sandbox-and-approvals). It defaults to [GPT-6.3 Astra](/news/2026-12-13-openai-gpt-6-3-astra) (shipped December 11, 2026), also connects to AWS Bedrock, Vertex AI, and local Ollama/LM Studio models via `--oss`, and runs headlessly via `codex exec` for CI. Requires a **paid ChatGPT plan** (Plus or higher) or an `OPENAI_API_KEY` — ChatGPT Free and Go only cover GPT-6 Luna in the desktop app, not the CLI. Note also that late-2026 releases removed legacy flags including `--full-auto`, `approval_policy = "untrusted"`, and `codex mcp-server`. Unlike Aider, it **doesn't auto-commit** — it leaves staging to you. See [Codex CLI alternatives](/tools/codex-cli/alternatives).
- **[Aider](/tools/aider)** — a terminal pair-programmer (~50.5k stars, Apache-2.0) that's **git-native**: it edits files on disk and **commits each change** with a descriptive message, so every step is reviewable and `git revert`-able. It builds a repo map for context and is **model-agnostic** — see [Aider vs Claude Code](/guides/comparisons/aider-vs-claude-code) and [Aider alternatives](/tools/aider/alternatives). Development has largely paused in 2026 (latest PyPI release `0.86.2` shipped February 12, 2026; last repo push May 22, 2026).
- **[Gemini CLI](/tools/gemini-cli)** — Google's Apache-2.0 terminal agent (`v0.73.0`, ~110k stars as of December 2026). **Consumer sunset (June 2026):** on June 18, 2026 Google [ended consumer Free, AI Pro, and Ultra access](https://developers.googleblog.com/an-important-update-transitioning-gemini-cli-to-antigravity-cli/), moving that loop into [Antigravity](/tools/antigravity) and its closed-source `agy` CLI (which includes a free weekly Gemini 4 Hydrogen quota). Paid Gemini API keys, Vertex AI, and enterprise Code Assist licenses keep access, with one important December 2026 caveat: Gemini CLI is scoped to Gemini 3 / 2.5 and explicitly **not tuned for Gemini 4**. See [Claude Code vs Gemini CLI](/guides/comparisons/claude-code-vs-gemini-cli) and [Gemini CLI alternatives](/tools/gemini-cli/alternatives).
- **[Goose](/tools/goose)** — an Apache-2.0, extensible agent (`v1.63.0`, ~57.7k stars as of December 2026) that runs **locally** (CLI, desktop, and API), BYO-model and MCP-first, aimed at developers who want an on-machine autonomous agent across coding and ops tasks. Block contributed it to the Linux Foundation's Agentic AI Foundation (completed April 2026; repo at `aaif-goose/goose`). See [Goose alternatives](/tools/goose/alternatives).

## How to choose

- **You want maximum model freedom and the most active open-source community** → **OpenCode 2**. 200+ providers, bundled free starter models, local Ollama auto-detection, and optional [Google AI Ultra pilot](https://blog.google/innovation-and-ai/technology/developers-tools/google-ai-ultra-eligible-coding-agents/) access — add [Serena](/tools/serena) MCP if you want LSP symbol lookup.
- **You live in VS Code and want approvals on every step** → **Cline** (or **Kilo Code** for parallel worktree agents and inline autocomplete).
- **You live in the terminal and want OS-level sandboxing + GPT-6.3 Astra** → **Codex CLI**. Strong guardrails and headless `codex exec` for CI.
- **You live in the terminal and want git as the safety net** → **Aider**. Auto-commits make every step reversible, provided you're comfortable with its paused release cadence.
- **You want the lowest cost to start** → **OpenCode 2** with its bundled free starter models, an existing Copilot/ChatGPT plan, or a [local LLM setup](/guides/comparisons/best-local-llm-tools-2026) via [Ollama](/tools/ollama) / [LM Studio](/tools/lm-studio) (or API-key runs on [DeepSeek-V4.1-Flash-1214](/news/2026-12-15-deepseek-v4-1-flash-1214)).
- **You want a local-first, extensible agent under neutral governance** → **Goose**.

### When the proprietary editors still win

If you value a frictionless inner loop — best-in-class tab completion, zero configuration, polished multi-file review — **Cursor** (documented under Grok Build) and **Devin Desktop (formerly Windsurf)** are still the smoother experience, at the cost of model/data control and a paid plan; Google's [Antigravity](/tools/antigravity) (free for individuals with a weekly Gemini 4 Hydrogen quota) is the proprietary agent-first IDE entrant. And if you want a deeply agentic, programmable terminal and cloud workflow without managing third-party keys yourself, [Claude Code](/tools/claude-code) sits between the two worlds: a first-party agent with MCP, subagents, hooks, and Cloud / Self-Hosted Environments (in public beta as of December 2026) — see [Claude Code vs Codex CLI](/guides/comparisons/claude-code-vs-codex-cli) and [the best Claude Code alternatives](/guides/comparisons/best-claude-code-alternatives-2026).

> [!TIP]
> The choice isn't permanent. Because nearly all of these speak **MCP** and read `AGENTS.md`, the custom tools, skills, and project rules you build for one agent move cleanly to the next.

> [!NOTE]
> "Open source" refers to the agent, not the model. You still need a model behind it — a hosted API key, a bundled free starter pool, or a local model you run yourself.

New to running a model locally or wiring up your own keys? The MCP and configuration guides in the [Guides](/guides) section cover the setup these agents share.

## Continue exploring

- [Codex CLI vs OpenCode vs Gemini CLI](/guides/comparisons/codex-cli-vs-opencode-vs-gemini-cli) — Head-to-head comparison of the three biggest terminal agents on sandboxing, models, cost, and V2/December 2026 caveats.
- [Best Claude Code Alternatives (2026)](/guides/comparisons/best-claude-code-alternatives-2026) — Full 18-tool breakdown sorted by cost, open source, local models, IDEs, and async cloud agents.
- [Best Background & Async Coding Agents (2026)](/guides/comparisons/best-background-async-coding-agents-2026) — Compare Devin, Claude Code Cloud, Codex Cloud, Cursor (Grok Build), GitHub Copilot, Factory, OpenHands, and Amp Orbs for headless issue-to-PR workflows.
- [Claude Code vs OpenCode: First-Party vs Open Source (2026)](/guides/comparisons/claude-code-vs-opencode) — Anthropic's tuned first-party agent vs the most-starred open-source terminal agent.
- [OpenHands](/tools/openhands) — MIT-licensed autonomous AI software-development agent and Agent Canvas that runs OpenHands, Claude Code, Codex, or Gemini CLI in hardened sandboxes.
- [Crush](/tools/crush) — Charm's terminal coding agent (`v1.0.0`, December 2026): mid-session model switching with LSP context, MCP, and Agent Skills. Source-available (FSL-1.1-MIT).
- [Qwen Code](/tools/qwen-code) — Alibaba Qwen's Apache-2.0 coding agent (`v0.30.2`, December 2026) supporting OpenAI, Anthropic, Gemini, Qwen, and local model endpoints.
- [Amp](/tools/amp) — Independent agentic coding CLI/web platform with remote Orbs, 134-model selector, and a free BYOK Hobby tier.
- [SWE-agent](/tools/swe-agent) — Open-source autonomous coding agent from Princeton/Stanford for resolving real GitHub issues.
