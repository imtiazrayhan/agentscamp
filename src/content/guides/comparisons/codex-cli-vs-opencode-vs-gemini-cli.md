---
title: "Codex CLI vs OpenCode vs Gemini CLI (2026): Open-Source Terminal Agents Compared"
description: "OpenAI Codex CLI (Apache-2.0 Rust), OpenCode 2 (MIT, 200+ providers), and Google Gemini CLI (enterprise-only post-June 2026) compared on sandboxing, models, and cost."
seoTitle: "Codex CLI vs OpenCode vs Gemini CLI (2026): Open-Source CLIs"
seoDescription: "Codex CLI (Rust, OS sandboxes), OpenCode 2 (MIT, 200+ providers & free models), and Gemini CLI (enterprise-only post-June 2026) compared head to head."
author: "Imtiaz Rayhan"
date: "2026-12-14"
reviewed: "2026-12-14"
color: "green"
depth: standard
topics: ["coding-languages", "ai-agents-systems", "workflow-prompting"]
audience: ["developers", "ai-engineers", "devops"]
tags: ["comparison", "versus", "cli", "coding-agents", "open-source"]
keywords: ["codex cli vs opencode vs gemini cli", "codex cli vs opencode", "opencode vs gemini cli", "codex cli vs gemini cli", "open source coding cli 2026"]
summary: "All three CLIs are open source, but their late-2026 trade-offs diverged sharply: OpenCode 2 (MIT) wins model freedom (200+ providers, local Ollama, free starter models); Codex CLI (Apache-2.0 Rust) wins OS-level sandboxing and GPT-6 workflows; Gemini CLI (Apache-2.0) dropped its free consumer tier in June 2026 and now serves paid Gemini API and Google Cloud teams."
keyTakeaways:
  - "OpenCode 2 (MIT, ~229.6k stars) is the default pick for model freedom and zero-cost entry: 200+ providers, auto-detected local Ollama, bundled free starter models with no account, plus existing GitHub Copilot and ChatGPT plan sign-in — trade-off is no OS sandbox and no built-in LSP in V2."
  - "Codex CLI (Apache-2.0 Rust, ~137k stars) has the strongest OS-level security model: Seatbelt (macOS), bubblewrap+seccomp (Linux/WSL2), and MXC (Windows) with network off by default, --approve-for-me auto-review, and GPT-6 models — trade-off is requiring a paid ChatGPT plan or OPENAI_API_KEY."
  - "Gemini CLI (Apache-2.0 TypeScript, ~109k stars) ended its free personal and Google AI Pro/Ultra tier on June 18, 2026, now serves Gemini Code Assist Standard/Enterprise or paid Gemini/Vertex API keys only, and warns it is not tuned for Gemini 4 (individuals are steered to closed-source Antigravity CLI)."
  - "All three support MCP servers and headless/non-interactive CI automation, while Codex CLI and OpenCode 2 both read AGENTS.md (Gemini CLI uses GEMINI.md)."
  - "Watch breaking late-2026 changes before copying older tutorials: Codex CLI removed --full-auto and approval_policy = 'untrusted', OpenCode 2 moved from opencode-ai to @opencode/cli and dropped V1's LSP tools, and Gemini CLI rejects consumer OAuth logins."
faq:
  - q: "Which of Codex CLI, OpenCode, and Gemini CLI is actually free to use in December 2026?"
    a: "OpenCode 2 is the only one of the three with a true free tier inside the CLI: the MIT client bundles free starter models with no account required, auto-detects free local Ollama models, and can reuse an existing GitHub Copilot or ChatGPT Plus/Pro plan. Codex CLI requires a paid ChatGPT plan (Plus $20/mo+) or OPENAI_API_KEY (ChatGPT Free/Go cover GPT-6 Luna in the desktop app only). Gemini CLI ended its free personal tier on June 18, 2026 and requires paid Gemini API, Vertex AI, or Gemini Code Assist Standard/Enterprise."
  - q: "Why did Gemini CLI stop working on my free Google account or Google AI Pro plan?"
    a: "Google announced at I/O 2026 (May 19) that it was transitioning individual users to Antigravity CLI (agy), and on June 18, 2026 Gemini CLI stopped serving free personal, Google AI Pro/Ultra, and individual Code Assist accounts. Individuals who want Google's free tier are directed to closed-source Antigravity CLI, while Gemini CLI stays open source for paid Gemini/Vertex API keys and enterprise Code Assist."
  - q: "Which terminal coding agent has the best sandboxing and security controls?"
    a: "OpenAI Codex CLI by a wide margin. It enforces independent sandbox modes (read-only, workspace-write, danger-full-access) at the OS kernel level via Seatbelt (macOS), bubblewrap + seccomp (Linux/WSL2), and MXC (Windows), blocks outbound network by default, keeps .git/.codex read-only inside writable roots, and separates approvals (on-request, never, or granular) from sandbox policy."
  - q: "Does OpenCode 2 still include built-in LSP tools?"
    a: "No. Per OpenCode's V2 migration guide, OpenCode 2 keeps lsp configuration keys for compatibility but does not run language servers, expose LSP tools, or generate LSP diagnostics — recommending your project's native lint, typecheck, and compiler commands (or an external LSP MCP server like Serena) instead."
  - q: "Can Codex CLI run local open-weight models like OpenCode?"
    a: "Yes, via its --oss flag backed by Ollama or LM Studio (plus Bedrock, Vertex AI, and custom Responses-compatible endpoints). However, OpenCode 2 offers far broader first-class multi-provider support (200+ providers via Models.dev, auto-detected local Ollama, and seamless switching across Claude, GPT, Gemini, and open weights)."
  - q: "How do these three compare to Claude Code?"
    a: "All three are open-source binaries, whereas Claude Code is proprietary (bundled with Claude Pro/Max/Ultra/Team plans) with the deepest native skills, hooks, and subagent ecosystem. See our dedicated head-to-head guides: Claude Code vs Codex CLI, Claude Code vs OpenCode, and Claude Code vs Gemini CLI."
sources:
  - title: "OpenAI Codex CLI Repository"
    url: "https://github.com/openai/codex"
    publisher: "OpenAI"
  - title: "Codex Sandboxing Documentation"
    url: "https://learn.chatgpt.com/docs/sandboxing"
    publisher: "OpenAI"
  - title: "OpenCode Documentation"
    url: "https://opencode.ai/docs/"
    publisher: "Anomaly"
  - title: "OpenCode Repository"
    url: "https://github.com/anomalyco/opencode"
    publisher: "Anomaly"
  - title: "Gemini CLI Repository"
    url: "https://github.com/google-gemini/gemini-cli"
    publisher: "Google"
  - title: "Transitioning Gemini CLI to Antigravity CLI"
    url: "https://developers.googleblog.com/an-important-update-transitioning-gemini-cli-to-antigravity-cli/"
    publisher: "Google"
  - title: "Antigravity CLI Migration Guide"
    url: "https://antigravity.google/docs/cli/gcli-migration"
    publisher: "Google"
related: ["tool:codex-cli", "tool:opencode", "tool:gemini-cli", "tool:antigravity", "tool:claude-code", "guide:claude-code-vs-codex-cli", "guide:claude-code-vs-opencode", "guide:claude-code-vs-gemini-cli", "guide:ai-coding-agents-cli-2026", "guide:best-claude-code-alternatives-2026", "guide:codex-sandbox-and-approvals", "guide:codex-mcp-setup", "glossary:agents-md", "glossary:coding-agent"]
---

If you want an **open-source terminal coding agent** rather than proprietary [Claude Code](/tools/claude-code), the three headline repositories are OpenAI's [Codex CLI](/tools/codex-cli), Anomaly's [OpenCode](/tools/opencode) (V2), and Google's [Gemini CLI](/tools/gemini-cli). Earlier in 2026 they looked like interchangeable vendor CLIs; by December 2026 they have diverged into three very different bets.

**OpenCode 2** is the runaway choice for **model freedom and free entry** (MIT, 200+ providers, bundled free starter models, local Ollama, and Copilot/ChatGPT sign-in). **Codex CLI** is the choice for **OS-enforced sandboxing and OpenAI GPT-6 depth** (Apache-2.0 Rust binary with kernel isolation and network off by default). **Gemini CLI** dropped its free personal and Google AI Pro/Ultra tiers on **June 18, 2026** — it remains Apache-2.0 and strong for **enterprise Google Cloud / paid Gemini API** shops, while Google routes individual developers to closed-source [Antigravity CLI](/tools/antigravity).

## Where each project stands in December 2026

| Dimension | [Codex CLI](/tools/codex-cli) | [OpenCode 2](/tools/opencode) | [Gemini CLI](/tools/gemini-cli) |
| --- | --- | --- | --- |
| **Maintainer** | OpenAI | Anomaly (formerly SST) | Google |
| **Status & release** | Active (`v0.172.0+` / `v0.177.x`, Rust) | Active (`@opencode/cli`, OpenCode 2) | Active enterprise focus (`v0.71.1`, TypeScript/Node 20+) |
| **License** | Apache-2.0 | MIT | Apache-2.0 |
| **GitHub stars** | ~137,000 | ~229,600 | ~109,000 |
| **Free CLI tier?** | No (paid ChatGPT Plus $20/mo+ or API key; Free/Go = desktop app Luna only) | **Yes** (bundled free models, no account needed + local Ollama) | **No** (free & AI Pro/Ultra ended June 18, 2026; paid API / Code Assist Std/Ent only) |
| **Default / supported models** | GPT-6.3 Astra / GPT-6.2 Sol (+ Bedrock, Vertex, `--oss` Ollama/LM Studio) | **200+ providers** (Claude, GPT, Gemini, OpenRouter, Ollama, Copilot/ChatGPT auth) | Gemini 3 & 2.5 (1M context); **not tuned for Gemini 4** |

*Versions, star counts, and plan tiers verified from official repos and pricing pages as of December 2026.*

## How their architectures diverged

- **Security posture:** Only **Codex CLI** treats OS sandboxing as a first-class primitive (Seatbelt on macOS, bubblewrap+seccomp on Linux/WSL2, MXC on Windows, with outbound network blocked by default). OpenCode 2 and Gemini CLI rely on permission prompts, read-only plan modes, or checkpoint restores rather than kernel-level sandboxing.
- **Model portability:** **OpenCode 2** is strictly provider-neutral across 200+ APIs and local servers. **Codex CLI** is OpenAI-first with practical escape hatches (`--oss`, Bedrock, Vertex). **Gemini CLI** is Google-only — and specifically scoped to Gemini 3/2.5 rather than Gemini 4.
- **Consumer vs. enterprise trajectory:** OpenCode 2 leaned into community velocity and multi-surface reach (TUI, desktop beta, mobile companion). Codex CLI unified CLI, IDE, desktop, SDK, and cloud tasks under ChatGPT subscriptions. Google split its terminal strategy: keeping Gemini CLI open source for enterprise Google Cloud / BYOK while migrating individual free users to closed-source [Antigravity](/tools/antigravity) (`agy`).

## Feature comparison

| Feature | [Codex CLI](/tools/codex-cli) | [OpenCode 2](/tools/opencode) | [Gemini CLI](/tools/gemini-cli) |
| --- | --- | --- | --- |
| **Install command** | `npm i -g @openai/codex` (or Homebrew) | `npm i -g @opencode/cli` (or curl/Homebrew) | `npm i -g @google/gemini-cli` (or `npx`/Homebrew) |
| **Instruction file** | `AGENTS.md` | `AGENTS.md` + config `instructions` | `GEMINI.md` |
| **Config file** | `~/.codex/config.toml` & `.codex/config.toml` | `opencode.jsonc` / `.json` | `~/.gemini/settings.json` |
| **OS-level sandbox** | **Yes** (Seatbelt / bubblewrap+seccomp / MXC; network off default) | No built-in OS sandbox | No built-in OS sandbox (opt-in shadow-Git `/restore` checkpoints) |
| **MCP support** | STDIO & Streamable HTTP (`codex mcp add`, tool allowlists & per-tool approvals) | Built-in (`opencode mcp add`) | Built-in via `settings.json` (`timeout`, `trust` per server) |
| **Skills & extensions** | `.agents/skills`, hooks, plugins, subagents | `SKILL.md` skills, commands, V2 plugins, `build`/`plan` agents | `.gemini/skills/`, `gemini extensions install <repo-url>` |
| **Headless / CI mode** | `codex exec --sandbox workspace-write` + Codex SDK | SDK + headless/pair modes + `session export --sanitize` | Non-interactive CLI mode |
| **Extra surfaces** | IDE extension, desktop app (`codex app`), cloud agent | TUI, desktop app (beta as of Dec 2026), mobile app, web (`opencode pair`) | Terminal CLI only |
| **Notable late-2026 caveat** | Removed `--full-auto` & `"untrusted"` approval; no auto-commit | **No LSP in V2**; old `opencode-ai` npm pkg is 1.x | No consumer tier; not optimized for Gemini 4 |

## Codex CLI: best for sandboxed execution and OpenAI shops

[Codex CLI](/tools/codex-cli) is an Apache-2.0 Rust binary designed around an explicit two-layer safety boundary: **sandbox mode** defines what commands can physically touch, and **approval policy** defines when the agent must pause for confirmation (full matrix in [Codex Sandbox and Approvals](/guides/configuration/codex-sandbox-and-approvals)).

```bash
npm install -g @openai/codex
# Interactive session with OS workspace-write sandbox + automatic approval reviewer
codex --sandbox workspace-write --approve-for-me
# Headless CI execution
codex exec --sandbox workspace-write "Run tests and fix failing assertions"
```

Key strengths and trade-offs:
- **Real OS containment:** Outbound network stays disabled by default, `.git`, `.agents`, and `.codex` stay read-only recursively inside writable workspaces, and untrusted directories open read-only without executing project `AGENTS.md` or configs.
- **Enterprise cloud & local hooks:** Runs OpenAI's flagship GPT-6 lineup (GPT-6.3 Astra / GPT-6.2 Sol) through paid ChatGPT plans or API keys, plus Bedrock, Vertex AI, and local `--oss` models via Ollama/LM Studio.
- **Caveats:** No free CLI tier on ChatGPT Free/Go (as of December 2026); never auto-commits (staging and commits stay manual); and watch breaking CLI churn (`--full-auto`, `approval_policy = "untrusted"`, `[profiles.<name>]` in `config.toml`, and `codex mcp-server` were all retired in late 2026). See [Codex CLI alternatives](/tools/codex-cli/alternatives).

## OpenCode 2: best for multi-model freedom, local LLMs, and free entry

With ~229.6k GitHub stars under MIT, [OpenCode](/tools/opencode) (`github.com/anomalyco/opencode`, npm `@opencode/cli`) is the clear community standard when you refuse single-vendor lock-in. You can start immediately with bundled free models and zero account, plug in **200+ providers** via Models.dev, auto-detect local [Ollama](/tools/ollama), reuse an existing GitHub Copilot or ChatGPT Plus/Pro subscription, or optionally use Anomaly's hosted Console or OpenCode Go plans (Go $10/mo, Go Plus $40/mo, Go Teams $20/member/mo as of December 2026).

```bash
npm install -g @opencode/cli
opencode
```

Key strengths and trade-offs:
- **Zero-lock-in workflow:** Toggle between read-only `plan` and `build` agents with `Tab`, run parallel sessions across Claude, GPT, Gemini, or local open weights, steer local sessions from the mobile companion app, and export scrubbed transcripts (`opencode session export <id> --sanitize`).
- **Caveats:** **No built-in OS sandbox** comparable to Codex CLI. **OpenCode 2 removed V1's built-in LSP tools and diagnostics** (rely on your repo's lint/typecheck commands or pair with [Serena](/tools/serena)). Also avoid two common traps: npm `opencode-ai` is legacy 1.x (V2 is `@opencode/cli`), and `github.com/opencode-ai/opencode` is an unrelated archived project that became Charm's [Crush](/tools/crush). See [OpenCode alternatives](/tools/opencode/alternatives).

## Gemini CLI: best only for Google Cloud Enterprise & paid Gemini API BYOK

[Gemini CLI](/tools/gemini-cli) (`v0.71.1`, Apache-2.0 TypeScript) still brings genuine strengths — a 1M-token Gemini 3/2.5 context window, built-in **Google Search grounding**, multimodal PDF/image/sketch inputs, and opt-in **shadow-Git `/restore` checkpointing** — but its audience narrowed sharply in mid-2026.

```bash
npm install -g @google/gemini-cli
# Requires paid GEMINI_API_KEY, Vertex AI credentials, or Gemini Code Assist Std/Ent
export GEMINI_API_KEY="your-paid-key"
gemini
```

Key strengths and trade-offs:
- **Why teams still pick it:** Unlike Google's replacement [Antigravity CLI](/tools/antigravity) (which is closed source and forbids BYOK), Gemini CLI stays Apache-2.0 auditable and accepts paid Gemini API keys, Vertex AI keys, and enterprise Gemini Code Assist licenses.
- **Deal-breakers for individuals:** Free personal accounts, Google AI Pro/Ultra, and individual Code Assist logins stopped working on **June 18, 2026**, and Google's own README warns Gemini CLI is **not tuned for Gemini 4** (directing individual users to Antigravity CLI instead). See [Gemini CLI alternatives](/tools/gemini-cli/alternatives).

## Which one should you use?

| If you… | Use | Why |
| --- | --- | --- |
| Want a free, MIT terminal agent with Claude, GPT, Gemini, or local Ollama | **OpenCode 2** | Bundled free starter models, 200+ BYOK providers, Copilot/ChatGPT sign-in, auto Ollama |
| Prioritize strict OS sandboxing & network isolation in CI or on laptops | **Codex CLI** | Kernel-level Seatbelt / bubblewrap+seccomp / MXC isolation + `--approve-for-me` |
| Already pay for ChatGPT Plus/Pro/Business and live on GPT-6 models | **Codex CLI** | Included in paid ChatGPT tiers alongside desktop app, IDE extension, and cloud tasks |
| Run enterprise Google Cloud / Vertex AI and require an Apache-2.0 CLI with BYOK | **Gemini CLI** | Auditable Apache-2.0 source + Vertex/Code Assist auth + Search grounding + 1M context |
| Were using Gemini CLI's free tier and want Google's current Gemini 4 models | **Antigravity CLI (`agy`)** or **OpenCode 2** | Antigravity has Google's free Gemini 4 tier (closed source, no BYOK); OpenCode stays MIT |
| Need built-in LSP symbol intelligence inside an open-source CLI | **OpenCode 2 + Serena MCP** (or Codex + Serena) | OpenCode 2 dropped built-in LSP; pairing with Serena adds 40-language LSP tools cleanly |

## Migration note for former Gemini CLI free users

If Gemini CLI started rejecting your personal or Google AI Pro/Ultra login after June 18, 2026, you have two clean paths depending on whether open source or Google's free quota matters more:

- **Stay in Google's free ecosystem:** Migrate to [Antigravity CLI](/tools/antigravity) (`agy`, Go binary) — it reads existing `GEMINI.md` and `AGENTS.md` files, imports extensions via `agy plugin import gemini`, and includes a free weekly Gemini 4 Hydrogen quota (trade-off: closed source, no BYOK, opt-out telemetry).
- **Stay open source with multi-model freedom:** Switch to [OpenCode 2](/tools/opencode) (`@opencode/cli`) or [Codex CLI](/tools/codex-cli), copying your repo rules into [`AGENTS.md`](/glossary/agents-md).

## Also consider

### Claude Code (proprietary benchmark)
If an open-source client license is not a hard requirement, [Claude Code](/tools/claude-code) remains the deepest all-around harness for hooks, skills, subagents, and MCP. Compare each pair directly in [Claude Code vs Codex CLI](/guides/comparisons/claude-code-vs-codex-cli), [Claude Code vs OpenCode](/guides/comparisons/claude-code-vs-opencode), and [Claude Code vs Gemini CLI](/guides/comparisons/claude-code-vs-gemini-cli).

### Aider, Goose, and Crush
- **[Aider](/tools/aider):** Battle-tested Apache-2.0 git-first pair programmer when you want surgical architect/editor commits over autonomous agent loops.
- **[Goose](/tools/goose):** Linux Foundation AAIF Apache-2.0 agent with CLI + desktop interfaces and deep MCP extensions.
- **[Crush](/tools/crush):** Charm's fast Go TUI agent (built from the legacy `opencode-ai` lineage) across multiple providers.

## How to choose

1. **Pick [OpenCode 2](/tools/opencode) first** if you want MIT multi-provider flexibility, local Ollama, or free starter models without paying upfront.
2. **Pick [Codex CLI](/tools/codex-cli)** if OS-enforced sandboxing, network-off defaults, and ChatGPT/GPT-6 integration matter most.
3. **Pick [Gemini CLI](/tools/gemini-cli) only** if you have enterprise Google Cloud / paid Gemini API billing and specifically need an Apache-2.0 auditable Google CLI (otherwise use Antigravity CLI or OpenCode).

For the full terminal landscape, see [Open-Source & CLI AI Coding Agents in 2026](/guides/prompting/ai-coding-agents-cli-2026) and [Best Claude Code Alternatives in 2026](/guides/comparisons/best-claude-code-alternatives-2026).
