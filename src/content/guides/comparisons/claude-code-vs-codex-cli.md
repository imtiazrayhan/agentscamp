---
title: "Claude Code vs Codex CLI: Terminal Agents Compared (2026)"
description: "Claude Code vs OpenAI's Codex CLI — autonomy vs sandboxed control, extensibility vs open source, model ecosystems, and which terminal agent fits your work."
author: "Imtiaz Rayhan"
date: 2026-06-11
updated: 2026-11-30
reviewed: 2026-11-30
color: "green"
topics: ["coding-languages", "workflow-prompting"]
tags: ["comparison", "claude-code", "codex-cli", "terminal", "versus"]
featured: false
summary: "Both are first-party terminal agents; the split is philosophy. Claude Code optimizes for capable autonomy — deep agentic loop, MCP/subagents/hooks/skills, Anthropic's models, permissions as the guardrail. Codex CLI optimizes for contained execution — OS-level sandbox modes and approval policies, open-source Rust, OpenAI's models. Trust posture and model allegiance decide it."
keyTakeaways:
  - "Same form factor, different center of gravity: Claude Code leads with agentic depth and programmability; Codex CLI leads with its two-layer security model (sandbox modes × approval policies)."
  - "Codex CLI sandboxes by default — network off, with writes scoped to the workspace or blocked entirely depending on folder trust — and is open source (Apache-2.0, Rust). Claude Code enforces boundaries through its permission system, hooks, and modes rather than an OS sandbox by default."
  - "Model allegiance is the quiet decider: Anthropic models tuned for Claude Code vs OpenAI models (with switching) in Codex — teams usually follow their primary provider."
  - "Both are extensible now: Claude Code has MCP plus subagents, hooks, skills, and plugins, and Codex has MCP, skills, hooks, plugins, and subagents too, wired through config.toml."
  - "Workflow details differ where it counts: Codex leaves committing to you and reads AGENTS.md; Claude Code is git-native (stages, commits, opens PRs on request) and reads CLAUDE.md."
faq:
  - q: "Is Codex CLI really open source?"
    a: "Yes — Apache-2.0, written in Rust, developed openly by OpenAI. The agent is free; the models aren't: you authenticate with a ChatGPT plan or an OpenAI API key. Claude Code's CLI is first-party Anthropic tooling with the same shape on the model side (Claude plan or API) but isn't an open-source codebase."
  - q: "Which is safer to let loose on a repo?"
    a: "They're safe through different mechanisms. Codex CLI's default sandbox (workspace-write or read-only, depending on folder trust) plus approval policies contains the blast radius at the OS level — strong for unfamiliar repos. Claude Code's permission rules, modes (plan/acceptEdits), and hooks give finer-grained, programmable control — stronger for encoding team policy. For untrusted code, Codex's sandbox-by-default is the conservative pick; for governed team use, Claude Code's policy layer goes deeper."
  - q: "Can I switch models in each?"
    a: "Codex CLI switches among OpenAI models (defaulting to GPT-6.2 Sol alongside GPT-6.2 Astra, GPT-6.1 Terra, and GPT-6 Luna via /model with reasoning-effort control), supports Amazon Bedrock, Google Cloud Vertex AI, and custom Responses-compatible providers, and runs local open-weight models through --oss with Ollama or LM Studio. Claude Code switches among Anthropic tiers (Claude 5.5 and Fable 5.2 via /model) and connects through Bedrock, Vertex AI, or Microsoft Foundry. Neither is a general multi-provider agent — that's OpenCode's lane."
related: ["tool:claude-code", "tool:codex-cli", "guide:claude-code-vs-opencode", "guide:claude-code-vs-cursor", "guide:ai-coding-agents-cli-2026", "guide:claude-code-settings-permissions"]
audience: ["developers"]
---

The two first-party terminal agents — Anthropic's **Claude Code** and OpenAI's **Codex CLI** — look interchangeable from a distance: run a command in a repo, describe a task, review the diff. Up close they encode different philosophies about what makes an agent trustworthy: Claude Code bets on *programmable governance*, Codex CLI bets on *contained execution*.

## The short answer

- **You want maximum agentic depth and a programmable harness** (MCP, subagents, hooks, skills, CI) → **Claude Code**.
- **You want OS-level containment by default and an open-source agent** → **Codex CLI**.
- **You've already standardized on one provider's models** → follow the provider; both agents are tuned for their own.

## Philosophy, made concrete

**Codex CLI's signature is the two-layer security model.** Sandbox modes (`read-only`, `workspace-write`, `danger-full-access`) define what's *technically possible* — network is off by default, and writes are scoped to the workspace or blocked entirely depending on whether you've trusted the folder. Approval policies (`on-request`, `never`, or a granular form; `untrusted` was retired in August 2026) define when it must *ask*. Every combination, and what replaced `--full-auto`, is in [Codex CLI sandbox and approvals](/guides/configuration/codex-sandbox-and-approvals). As of November 2026 (`v0.172.0`), it's Rust, Apache-2.0, defaults to **GPT-6.2 Sol** (with reasoning-effort control, `--oss` local models, and Bedrock/Vertex/custom Responses providers), adds headless `codex exec` and a Codex SDK for CI, and keeps a deliberate workflow stance: it doesn't auto-commit — staging and committing stay yours. It reads `AGENTS.md` for project context. [Codex CLI profile →](/tools/codex-cli)

**Claude Code's signature is the programmable [harness](/glossary/agent-harness).** Running on Anthropic's **Claude 5.5 / Fable 5.2** lineup, the agentic loop runs deep — plan, edit, run tests, iterate, open the PR — and everything around it is extension surface: [MCP servers](/guides/mcp/claude-code-mcp-setup) for reach, [getting started with subagents](/guides/getting-started/getting-started-with-agents) for delegation, [hooks](/guides/configuration/claude-code-hooks) for deterministic rules, skills and plugins for packaged workflows, [permission rules and modes](/guides/configuration/claude-code-settings-permissions) for policy. Containment is governed rather than sandboxed-by-default (an opt-in OS sandbox via `/sandbox` uses Seatbelt on macOS and bubblewrap on Linux/WSL2, and still respects permission rules unless auto-allow is opted in). It's git-native and reads `CLAUDE.md`. [Claude Code profile →](/tools/claude-code)

## Dimension by dimension

| | [Claude Code](/tools/claude-code) | [Codex CLI](/tools/codex-cli) |
| --- | --- | --- |
| Safety model | Permissions, modes, hooks (opt-in OS sandbox) | OS sandbox × approval policies (containment) |
| Source | First-party, not OSS | Open source (Apache-2.0, Rust) |
| Models | Anthropic Claude 5.5 / Fable 5.2 (API, Bedrock, Vertex, Foundry) | OpenAI GPT-6.2 lineup + `--oss` local + Bedrock/Vertex/custom Responses |
| Extensibility | MCP + subagents + hooks + skills + plugins | MCP + skills + hooks + plugins + subagents |
| Git stance | Stages/commits/opens PRs on request | Leaves committing to you |
| Project context | CLAUDE.md (+ rules, memory) | AGENTS.md |
| Headless/CI | claude -p + GitHub Action + Agent SDK | codex exec + Codex SDK |

## How to actually choose

For most teams this decision is downstream of two prior bets. **The model bet:** both agents are conspicuously better with their own provider's models; if your org runs on Claude or on OpenAI, the agent follows. **The trust bet:** if your nightmare is an agent touching what it shouldn't on *unfamiliar* code, Codex's sandbox-by-default is the comfortable posture; if your goal is encoding *team* policy — these commands always allowed, these paths never touched, this approval always required — Claude Code's permission-and-hooks layer is the deeper instrument.

And if the real requirement is model freedom — any provider, local models included — neither is the answer: that's [OpenCode's comparison](/guides/comparisons/claude-code-vs-opencode) and the broader [open-source CLI field](/guides/prompting/ai-coding-agents-cli-2026).

## Continue exploring

- [OpenAI Codex: A Practical Guide for Developers](/guides/getting-started/openai-codex-guide) — Learn how OpenAI Codex works across the terminal, IDE, desktop app, and cloud — then set up a safe, repeatable workflow for real repositories.
- [Factory](/tools/factory) — Factory is an agent-native software development platform whose Droids plan, write, test, and ship code from the terminal, IDE, and web with org context.
- [Warp](/tools/warp) — A modern, AI-powered terminal with an agent mode that can run and chain commands across your codebase.
