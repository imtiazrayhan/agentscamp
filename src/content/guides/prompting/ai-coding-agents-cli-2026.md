---
title: "AI Coding Agents in 2026: The Open-Source & CLI Edition"
description: "Cursor and Windsurf vs open-source CLI and IDE agents: OpenCode, Cline, Kilo Code, Codex CLI, Goose, Aider, and Gemini CLI compared on sandboxing and cost."
seoTitle: "Open-Source & CLI AI Coding Agents 2026: OpenCode, Cline, Aider, Codex"
seoDescription: "Compare OpenCode 2, Codex CLI, Cline, Kilo Code, Goose, Aider, and Gemini CLI on OS sandboxing, BYOK vs subscription math, and headless CI workflows."
author: "Imtiaz Rayhan"
date: 2026-06-03
freshness: "tier1"
updated: 2026-12-24
reviewed: 2026-12-15
color: "green"
topics: ["coding-languages", "workflow-prompting"]
audience: ["developers", "ai-engineers"]
tags: ["comparison", "cli", "open-source", "agents", "byo-model"]
featured: false
summary: "Open-source and CLI coding agents trade editor polish for model freedom, data control, and headless CI runs. In December 2026, OpenCode 2 leads terminal adoption, Codex CLI leads OS sandboxing on GPT-6.3 Astra, Cline and Kilo Code own VS Code, and BYOK math flips sharply between frontier and open-weight APIs."
keyTakeaways:
  - "BYOK is not automatically cheaper than a subscription: a 3M-input (85% cached) + 200K-output workday costs ~$12.62/day (~$252/month) on GPT-6.3 Astra API keys versus ~$0.39/day (~$7.81/month) on DeepSeek-V4.1-Flash-1214—so subscriptions win for daily frontier use while BYOK wins for budget models or bursty runs."
  - "Execution isolation varies wildly: Codex CLI runs edits inside an OS kernel sandbox (Seatbelt, bubblewrap+seccomp, MXC) with network off by default, whereas OpenCode 2 has no built-in OS sandbox and needs a container for untrusted repos."
  - "OpenCode 2 (~233.3k stars, MIT) leads terminal momentum with 200+ providers and bundled free starter models, but dropped V1's built-in LSP tools—pair it with Serena MCP or fast native typecheck commands."
  - "VS Code extension choices consolidated in 2026: Cline (~72.2k stars, Apache-2.0) and Kilo Code (~28.3k stars, v7.9.0, MIT) are the active picks; Roo Code archived May 15, 2026 and Continue went read-only after joining Cursor."
  - "Watch two terminal staleness/sunset traps: Aider has had no PyPI release since February 2026, and Gemini CLI ended consumer Free/Pro/Ultra access on June 18, 2026 and is not tuned for Gemini 4."
  - "Most active agents speak MCP and read AGENTS.md, so switching later rarely means rewriting your custom tools or repo instructions."
faq:
  - q: "What is the best open-source AI coding agent in 2026?"
    a: "By momentum and model breadth, OpenCode 2 (~233.3k GitHub stars, MIT) leads the terminal with 200+ providers, local Ollama auto-detection, and bundled free starter models. For OS-level sandboxing in the terminal, Codex CLI (~138.7k stars, Apache-2.0, GPT-6.3 Astra default) leads. Inside VS Code, Cline (Apache-2.0) and Kilo Code (MIT, v7.9.0) are the active choices after Roo Code archived in May 2026."
  - q: "Is bring-your-own-key (BYOK) actually cheaper than Cursor or a ChatGPT/Claude subscription?"
    a: "Only on low-cost models or sporadic usage. Using verified December 2026 API rates for a realistic coding day (3M input tokens at 85% prompt cache hits + 200K output tokens), GPT-6.3 Astra runs ~$12.62/day (~$252/month over 20 workdays), far above a $20–$100 flat subscription. The exact same workday on DeepSeek-V4.1-Flash-1214 peak API rates costs ~$0.39/day (~$7.81/month)."
  - q: "What's the difference between Aider and Codex CLI?"
    a: "Both edit files directly from the terminal. Aider creates a git commit per change so every step is trivial to inspect and revert, though development paused in 2026 (last PyPI release 0.86.2 in February 2026). Codex CLI enforces OS-level sandboxing (Seatbelt on macOS, bubblewrap+seccomp on Linux, MXC on Windows), defaults to GPT-6.3 Astra, runs headlessly via codex exec, and leaves git staging to you."
  - q: "Can I use open-source CLI coding agents without paying a subscription?"
    a: "Yes. OpenCode 2 includes bundled free starter models with no account required, and almost every open-source agent works free with local models via Ollama or LM Studio or cheap pay-as-you-go API keys such as DeepSeek-V4.1-Flash-1214. Note two 2026 restrictions: Gemini CLI's consumer free tier ended June 18, 2026 (moved to Antigravity CLI), and Codex CLI requires a paid ChatGPT Plus+ plan or an OpenAI API key."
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
  - title: "Replit Acquires Cline to Accelerate Enterprise AI Software Development"
    url: "https://replit.com/news/replit-acquires-cline"
    publisher: "Replit"
  - title: "Cline is joining Replit"
    url: "https://docs.cline.bot/joining-replit"
    publisher: "Cline"
related: ["tool:opencode", "tool:cline", "tool:kilo-code", "tool:aider", "tool:codex-cli", "tool:roo-code", "tool:continue", "tool:gemini-cli", "tool:antigravity", "tool:goose", "tool:cursor", "tool:windsurf", "tool:claude-code", "guide:codex-cli-vs-opencode-vs-gemini-cli", "guide:best-claude-code-alternatives-2026"]
---

Proprietary AI editors—[Cursor](/tools/cursor) (now documented under Grok Build), [Devin Desktop](/tools/windsurf) (formerly Windsurf), and [GitHub Copilot](/tools/github-copilot)—still win on tab-completion speed and zero-setup ergonomics. You reach for an **open-source or CLI [coding agent](/glossary/coding-agent)** when that polish becomes a liability: you need to route code through AWS Bedrock or a local GPU, you refuse to let one vendor lock in your model choice, or you want the exact same agent that runs on your laptop to run headlessly inside GitHub Actions.

The catch is that open-source terminal agents are no longer interchangeable wrappers around a chat box. As of **December 2026**, two former favorites are archived or frozen, OS sandboxing separates safe daily drivers from tools that can touch `~/.aws` by mistake, and BYOK API billing can either save you 80% or cost 5x more than a flat subscription depending on which model you plug in. For proprietary editors head-to-head, see [Cursor vs Claude Code vs Copilot vs Windsurf](/guides/prompting/cursor-vs-claude-code-vs-copilot-vs-windsurf-2026); for a deep three-way terminal bake-off, read [Codex CLI vs OpenCode vs Gemini CLI](/guides/comparisons/codex-cli-vs-opencode-vs-gemini-cli).

## The field at a glance (December 2026)

| Agent | Form factor | License & GitHub pulse (Dec 2026) | Model access | OS sandbox | Best for |
| --- | --- | --- | --- | --- | --- |
| [OpenCode](/tools/opencode) (V2) | Terminal, desktop, mobile | MIT (~233.3k stars, `v2.5.1`) | 200+ providers, free starter models, local | **None built-in** | Model freedom & fastest momentum |
| [Codex CLI](/tools/codex-cli) | Terminal, IDE, desktop, cloud | Apache-2.0 (~138.7k stars, `rust-v0.177.4`) | GPT-6.3 Astra default, Bedrock/Vertex, `--oss` local | Seatbelt / bubblewrap+seccomp / MXC | Kernel-sandboxed edits & OpenAI stack |
| [Cline](/tools/cline) | VS Code, JetBrains, CLI, desktop | Apache-2.0 (~72.2k stars, `v4.1.28`; JetBrains closed) | Any provider (your own key), local | Step-by-step approvals | Human-in-the-loop VS Code agent |
| [Kilo Code](/tools/kilo-code) | VS Code, JetBrains, CLI | MIT (~28.3k stars, `v7.9.0`) | 500+ via gateway, BYOK, local | Git worktree isolation | Parallel multi-mode agents in VS Code |
| [Goose](/tools/goose) | CLI, desktop, API | Apache-2.0 / AAIF (~57.7k stars, `v1.63.0`) | 15+ providers, ACP subscriptions, local | Configurable | Local general-purpose coding & ops |
| [Aider](/tools/aider) | Terminal | Apache-2.0 (~50.5k stars, `0.86.2` Feb 2026) | Almost any LLM, local | None (git auto-commit) | Commit-per-edit workflows (paused) |
| [Gemini CLI](/tools/gemini-cli) | Terminal | Apache-2.0 (~110.0k stars, `v0.74.0`) | Paid Gemini API / Vertex / Enterprise (Gemini 3/2.5) | Container / Seatbelt | Enterprise Gemini shops (no Gemini 4) |

## The BYOK vs. subscription math most comparisons skip

"Bring your own API key so you only pay for what you use" sounds cheaper until you run an agentic edit-test loop for six hours a day. Coding agents re-send repository context and tool schemas on every turn, so input token volume dwarfs hand-typed chat.

Take a realistic heavy coding day: **3M input tokens** (assuming a solid **85% prompt cache hit rate**—2.55M cached + 450K fresh) plus **200K output tokens**, multiplied across 20 workdays per month, using verified December 2026 direct API pricing from our [LLM API pricing guide](/guides/advanced/llm-api-pricing-2026):

| Backend (direct API) | Cached input (2.55M) | Fresh input (450K) | Output (200K) | Daily total | 20-day month |
| --- | --- | --- | --- | --- | --- |
| [GPT-6.3 Astra](/news/2026-12-13-openai-gpt-6-3-astra) (`$8/$40`, `$0.40` cache) | $1.02 | $3.60 | $8.00 | **$12.62/day** | **$252.40/mo** |
| [DeepSeek-V4.1-Flash-1214](/news/2026-12-15-deepseek-v4-1-flash-1214) peak (`$0.30/$1.20`, `$0.006` cache) | $0.015 | $0.135 | $0.24 | **$0.39/day** | **$7.81/mo** |
| Local model via [Ollama](/tools/ollama) / [LM Studio](/tools/lm-studio) | $0 | $0 | $0 | **$0** | **$0** (hardware) |

That gap decides how you should pay:
- **Frontier reasoning models all day:** Paying raw API keys burns through a $20–$100 flat subscription in days. Reuse a paid ChatGPT, Claude, or GitHub Copilot subscription inside Codex CLI or OpenCode instead.
- **High-efficiency open weights or bursty CI jobs:** Direct BYOK keys on [DeepSeek-V4.1-Flash-1214](/news/2026-12-15-deepseek-v4-1-flash-1214) or models from our [best open-source LLMs guide](/guides/comparisons/best-open-source-llms-2026) undercut every $20 consumer plan by more than half—with zero subscription lock-in.

## Why open-source and CLI agents beat proprietary IDEs (and what breaks)

Beyond pricing flexibility, open-source agents win on three operational fronts:
- **Strict data boundaries.** Source code goes only to the endpoint you configure—Bedrock, Vertex, an internal LiteLLM proxy, or localhost via Ollama/LM Studio.
- **Headless CI scripting.** Terminal agents run non-interactively in pull-request checks, nightly dependency sweeps, and migration scripts (`codex exec`, `kilo run --auto`). Watch out for stale blog snippets: late-2026 Codex CLI releases removed legacy flags including `--full-auto`, `approval_policy = "untrusted"`, and `codex mcp-server`, so pin explicit subcommands and CI flags from current `--help` output rather than old templates.
- **Portability via `AGENTS.md` and MCP.** Because every active agent below speaks MCP and reads `AGENTS.md`, your repo rules and custom tools transfer cleanly when a better harness shows up.

The security trade-off is real, though. An unsandboxed terminal agent running with your shell user inherits your SSH keys, `~/.aws` credentials, npm tokens, and full filesystem write access. If you run auto-approve modes on third-party repos or untrusted PR branches, either choose an agent with kernel sandboxing (`Codex CLI`) or run unsandboxed agents (`OpenCode 2`, `Aider`) inside a disposable Docker container or Dev Container.

## The field, by form factor

### In your editor (VS Code and JetBrains extensions)

- **[Cline](/tools/cline)** — Apache-2.0 (`~72.2k` stars, `v4.1.28` as of December 2026; JetBrains plugin closed source), spanning VS Code, JetBrains, CLI, desktop, and SDK. Cline's strength is **transparent human-in-the-loop approvals** on every file diff and shell command, paired with BYOK, Ollama/LM Studio, and MCP. **Pick it** if you want to inspect every step inside VS Code without switching editors. **Skip it** if you want fast inline tab-autocomplete or hands-off parallel worktrees—see [Cline alternatives](/tools/cline/alternatives). [Replit acquired Cline](https://replit.com/news/replit-acquires-cline) on December 16, 2026. The extension, CLI, desktop app and SDK stay Apache-2.0, but [new Cline accounts and ClinePass sign-ups are closed](https://docs.cline.bot/joining-replit), and existing hosted credits and ClinePass stop working on January 15, 2027. Use your own provider key or a local model. See [Cline vs Kilo Code vs Roo Code](/guides/comparisons/cline-vs-kilo-code-vs-roo-code) for the migration steps.
- **[Kilo Code](/tools/kilo-code)** — MIT (`~28.3k` stars, `v7.9.0` as of December 2026), rebuilt on the OpenCode server in April 2026 across VS Code, JetBrains, and CLI (`kilo run --auto`). It separates Code, Plan, Ask, and Debug modes, adds parallel git worktree isolation and inline autocomplete, and connects to BYOK, local runtimes, or its 500+ model gateway (remember direct BYOK avoids gateway fee overhead). **Pick it** if you want VS Code autonomy plus autocomplete and parallel branches. **Skip it** if you want a minimal single-mode extension with fewer moving parts.
- **[Roo Code](/tools/roo-code)** — **Sunset (May 2026).** Maintainers archived the [Roo Code repository](https://github.com/RooCodeInc/Roo-Code) on May 15, 2026 (`v3.54.0` final) and point users to Cline and ZooCode, while Kilo Code ships a file-by-file Roo migration guide. **Skip it** for any new install.
- **[Continue](/tools/continue)** — **Frozen (June 2026).** The team joined Cursor and set the [Continue repository](https://github.com/continuedev/continue) read-only after `v2.0.0` (June 19, 2026). **Skip it** for new teams; only keep running it if you already maintain an air-gapped local autocomplete setup.

For a deeper side-by-side of these extensions—and exact Roo Code migration steps—read [Cline vs Kilo Code vs Roo Code](/guides/comparisons/cline-vs-kilo-code-vs-roo-code).

### In your terminal (CLI agents)

- **[OpenCode](/tools/opencode)** — MIT (`~233.3k` stars, `v2.5.1` as of December 2026), the runaway momentum leader in open-source coding agents. **OpenCode 2** (`@opencode/cli`) ships a fast terminal TUI, desktop beta, and mobile companion across **200+ model providers** via [OpenCode's docs](https://opencode.ai/docs/), auto-detected Ollama, and **bundled free starter models** requiring no account. It also accepts BYOK, existing **GitHub Copilot or ChatGPT subscriptions**, OpenCode Console credits (formerly Zen), OpenCode Go plans, and Google's [30-day AI Ultra coding-agents pilot](/news/2026-12-11-google-ai-ultra-coding-agents-pilot) running Gemini 4 through January 9, 2027. **Two real V2 catches:** OpenCode 2 dropped V1's built-in LSP tools (pair it with [Serena](/tools/serena) MCP or rely on fast native `tsc`/`pyright` checks) and ships **no built-in OS sandbox**, so containerize untrusted runs. **Pick it** for maximum model choice and zero-friction free onboarding. **Skip it** if you require kernel-level OS sandboxing out of the box—see [OpenCode alternatives](/tools/opencode/alternatives).
- **[Codex CLI](/tools/codex-cli)** — Apache-2.0 (`~138.7k` stars, `rust-v0.177.4` on [GitHub](https://github.com/openai/codex) as of December 2026). Written in Rust, Codex CLI leads the category on **two-layer execution safety**: OS-level [sandboxing](https://learn.chatgpt.com/docs/sandboxing) (Seatbelt on macOS, bubblewrap+seccomp on Linux, MXC on Windows; outbound network off by default) paired with approval policies and `--approve-for-me` auto-review—details in [Codex sandbox and approval modes](/guides/configuration/codex-sandbox-and-approvals). It defaults to [GPT-6.3 Astra](/news/2026-12-13-openai-gpt-6-3-astra) (shipped December 11, 2026), connects to Bedrock, Vertex, and local models via `--oss`, and runs cleanly in CI via `codex exec`. Requires a **paid ChatGPT Plus+ plan** or `OPENAI_API_KEY` (ChatGPT Free and Go only cover GPT-6 Luna in the desktop app), and leaves git staging to you. **Pick it** if OS sandboxing, CI ergonomics, and GPT-6.3 Astra matter most. **Skip it** if you want a free consumer tier or broad multi-vendor switching without reconfiguring endpoints—see [Codex CLI alternatives](/tools/codex-cli/alternatives).
- **[Aider](/tools/aider)** — Apache-2.0 (`~50.5k` stars). Aider's git-native loop—automatically committing every verified edit with a clean commit message—still makes diff review and `git revert` effortless across almost any LLM, backed by a lightweight repo map. See [Aider vs Claude Code](/guides/comparisons/aider-vs-claude-code) and [Aider alternatives](/tools/aider/alternatives). **The catch is maintenance:** Aider has not shipped a PyPI release since `0.86.2` on February 12, 2026 (last repo push May 22, 2026). **Pick it** only if you specifically love commit-per-edit terminal pairing on a stable stack. **Skip it** if you expect fast-moving MCP, subagent, or frontier-model updates.
- **[Gemini CLI](/tools/gemini-cli)** — Apache-2.0 (`~110.0k` stars, `v0.74.0` as of December 2026). On June 18, 2026 Google [ended consumer Free, AI Pro, and Ultra access](https://developers.googleblog.com/an-important-update-transitioning-gemini-cli-to-antigravity-cli/), moving consumer workflows to [Antigravity](/tools/antigravity) and its closed-source `agy` CLI (which includes a free weekly Gemini 4 Hydrogen quota). Paid Gemini API keys, Vertex AI, and enterprise Code Assist still work, with one glaring December 2026 constraint: Gemini CLI remains scoped to Gemini 3 and 2.5 and is **not tuned for Gemini 4**. **Pick it** only for existing Vertex AI or enterprise Code Assist contracts requiring Apache-2.0 tooling. **Skip it** for individual free use or Gemini 4 coding—see [Claude Code vs Gemini CLI](/guides/comparisons/claude-code-vs-gemini-cli) and [Gemini CLI alternatives](/tools/gemini-cli/alternatives).
- **[Goose](/tools/goose)** — Apache-2.0 (`~57.7k` stars, `v1.63.0` as of December 2026), now hosted under the Linux Foundation's Agentic AI Foundation (`aaif-goose/goose`, completed April 2026). Goose runs locally via CLI, desktop, and API with MCP-first extensibility and ACP subscription support across 15+ providers. **Pick it** if you want vendor-neutral foundation governance and one local agent spanning both coding and DevOps/ops scripts. **Skip it** if you only want a tightly specialized code-editing TUI—see [Goose alternatives](/tools/goose/alternatives).

## Quick decision rules

- **Maximum model freedom, fastest ecosystem, or zero-cost start** → **OpenCode 2** (pair with [Serena](/tools/serena) MCP for symbol lookup, containerize untrusted repos, and check [Google's AI Ultra pilot](https://blog.google/innovation-and-ai/technology/developers-tools/google-ai-ultra-eligible-coding-agents/) if you already pay for Ultra).
- **OS-level sandboxing, GPT-6.3 Astra, and headless `codex exec` CI** → **Codex CLI**.
- **VS Code with step-by-step diff approval** → **Cline**; add parallel git worktrees and inline autocomplete → **Kilo Code**.
- **Lowest monthly spend without local GPUs** → **OpenCode 2** or **Kilo Code** wired via BYOK to [DeepSeek-V4.1-Flash-1214](/news/2026-12-15-deepseek-v4-1-flash-1214), or a [local LLM setup](/guides/comparisons/best-local-llm-tools-2026) via [Ollama](/tools/ollama) / [LM Studio](/tools/lm-studio).
- **Vendor-neutral governance for mixed coding + local ops** → **Goose**.
- **Commit-per-edit terminal workflow (accepting paused releases)** → **Aider**.

### When proprietary tools are still the smarter buy

Do not pick an open-source CLI out of ideology if your team spends all day doing fast inline edits in a single repo and nobody wants to maintain MCP configs or BYOK budgets. **Cursor** (Grok Build) and **Devin Desktop (formerly Windsurf)** still deliver a smoother tab-complete inner loop, while [Antigravity](/tools/antigravity) gives individuals a free weekly Gemini 4 Hydrogen quota in an agent-first IDE. And if you want a programmable terminal plus cloud-VM agent without assembling third-party gateways yourself, [Claude Code](/tools/claude-code) bridges both worlds with MCP, subagents, hooks, and Cloud / Self-Hosted Environments (public beta as of December 2026)—see [Claude Code vs Codex CLI](/guides/comparisons/claude-code-vs-codex-cli) and [the best Claude Code alternatives](/guides/comparisons/best-claude-code-alternatives-2026).

> [!TIP]
> You are not locked into your first pick. Keep repo rules in `AGENTS.md` and custom tools in standard MCP servers so switching between OpenCode, Codex CLI, Cline, Kilo Code, and Claude Code takes minutes.

> [!NOTE]
> "Open source" covers the agent harness, not the LLM weights. You still decide where inference runs—bundled free starter models, an existing subscription, pay-as-you-go API keys, or local weights on your own hardware.

For wiring up local runtimes, MCP configs, and project instructions shared across these agents, browse the setup guides in [Guides](/guides).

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
