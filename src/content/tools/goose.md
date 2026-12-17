---
name: "Goose"
description: "Open-source, on-machine AI agent, originally from Block and now an Agentic AI Foundation project — MCP-native and model-agnostic, with a CLI and desktop app."
date: 2026-06-03
updated: "2026-12-07"
reviewed: "2026-12-07"
url: "https://goose-docs.ai/"
pricing: "open-source"
category: "agent"
repo: "https://github.com/aaif-goose/goose"
license: "Apache-2.0"
os: ["macOS", "Linux", "Windows"]
sameAs:
  - "https://goose-docs.ai/"
  - "https://github.com/aaif-goose/goose"
color: "cyan"
topics: ["workflow-prompting", "coding-languages"]
audience: ["developers", "ai-engineers"]
tags: ["agent", "open-source", "mcp"]
related: ["tool:claude-code", "tool:aider", "tool:codex-cli"]
featured: false
alternativeTo: ["claude-code", "codex-cli", "opencode", "aider", "gemini-cli", "amp", "devin"]
summary: "Goose is an open-source (Apache-2.0), general-purpose AI agent that runs entirely on your machine — it executes shell commands, edits files, runs tests, and chains multi-step tasks. MCP-native with 70+ documented extensions and model-agnostic across 15+ providers including local models, it ships as a Rust CLI and a desktop app for macOS, Linux, and Windows."
faq:
  - q: "What is Goose?"
    a: "Goose is an open-source, general-purpose AI agent that runs entirely on your machine. Originally built by Block and written in Rust, it goes beyond code suggestions: it executes shell commands, edits files, runs tests, and orchestrates multi-step tasks autonomously. Stewardship has since moved to the Agentic AI Foundation (AAIF) under the Linux Foundation."
  - q: "Is Goose free?"
    a: "Yes — Goose is free and open source under Apache-2.0. You supply your own model API key or run a local model (it works with 15+ providers including Anthropic, OpenAI, Google, Ollama, OpenRouter, Azure, and Bedrock), so usage cost depends on the provider and model you choose."
  - q: "How do I use Goose?"
    a: "Run goose configure to pick a provider and model, then goose session for an interactive agent session — or goose run -t 'your task' for scripted, repeatable runs. Connect MCP extensions (a database, a browser, your issue tracker) and the same agent can reach across tools to complete a task end to end, then hand you the diffs."
---

Goose is an **open-source, general-purpose AI agent that runs entirely on your machine**, documented at [goose-docs.ai](https://goose-docs.ai/) and developed on [GitHub (`aaif-goose/goose`)](https://github.com/aaif-goose/goose). Originally built by Block and written in Rust, it goes beyond inline code completion: it executes shell commands, edits files across a repository, runs tests, and chains multi-step tasks autonomously. Because the runtime stays local, your source tree, environment variables, and tool credentials never pass through a hosted agent service — Goose communicates only with whichever model provider you configure.

It targets developers and technical operators who want a vendor-neutral agent harness they can inspect, extend, and point at any LLM. Rather than locking into one model vendor or coding-only workflow, Goose uses the Model Context Protocol (MCP) as its native extension layer so the same local agent can refactor a service, query a Postgres database, or drive a research pipeline depending on the extensions attached.

## Highlights

- **MCP-native extensibility** — connects to 70+ documented MCP extensions for repositories, databases, browsers, issue trackers, and internal tools without custom glue code.
- **Model-agnostic routing** — supports 15+ providers out of the box, including Anthropic, OpenAI, Google, Ollama, OpenRouter, Azure, and Amazon Bedrock, so teams can swap models per task or stay within an approved cloud billing boundary.
- **Desktop app + Rust CLI** — ships both a native desktop interface for macOS, Linux, and Windows and a fast single-binary CLI suited for terminals, CI jobs, and headless scripts.
- **General-purpose execution** — handles software engineering (code edits, test loops, migrations) alongside non-code automation, file triage, and data analysis.
- **Local-first privacy** — the harness runs on your machine; only prompt/tool-call payloads leave for the model endpoint you choose (or nothing leaves at all when paired with Ollama).
- **Open governance** — Apache-2.0 licensed and stewarded under the Agentic AI Foundation (AAIF) within the Linux Foundation rather than tied to a single proprietary vendor.

## In an AI-assisted workflow

Goose fits teams that want autonomous local execution without committing to a single model subscription. Pick a provider once, attach the MCP extensions your workflow needs, and run interactively or headlessly:

```bash
goose configure        # choose model provider, API key (or Ollama), and extensions
goose session          # start an interactive local session
goose run -t "Add a /health endpoint to the Express app in src/ and run the test suite"
```

Headless `goose run` commands pair naturally with shell scripts and scheduled jobs — for example, triaging failing CI logs, running nightly dependency checks, or generating release summaries across connected MCP tools while leaving clean git diffs for human review.

> [!TIP]
> Because Goose is model-agnostic, keep a local Ollama model configured for offline, exploratory, or credential-sensitive sessions, and switch to a frontier API (Claude, GPT, or Gemini via your provider key or Bedrock) for complex multi-file refactors without changing your extensions or workflow.

## Goose vs. Claude Code, Codex CLI, and Aider

- **Pick Goose** when vendor neutrality, Apache-2.0 open governance, native desktop + CLI parity, and broad MCP workflows beyond pure coding matter most — or when your organization routes all LLM spend through Bedrock, Azure, OpenRouter, or self-hosted Ollama.
- **Pick [Claude Code](/tools/claude-code)** when you are comfortable with Anthropic billing and want the tightest model-to-harness tuning (skills, subagents, hooks, and IDE extensions).
- **Pick [Codex CLI](/tools/codex-cli)** for OpenAI's open-source terminal agent with built-in OS sandboxing, or **[Aider](/tools/aider)** if you prefer a lightweight, git-commit-per-edit pair programmer focused strictly on code diffs.

## Good to know

Goose is free and open source under Apache-2.0; you pay only for the model tokens you consume through your chosen provider (or nothing with local models). Because Goose executes local shell commands and edits files directly on your machine, work on a version-controlled branch, keep MCP extension scopes tight, and review diffs before pushing — especially when running headless `goose run` tasks with broad file or database access.

> [!NOTE]
> Stewardship of Goose moved from Block to the Agentic AI Foundation (AAIF) under the Linux Foundation. The canonical repository is [`aaif-goose/goose`](https://github.com/aaif-goose/goose); the older `block/goose` URL redirects there.

Compare Goose against other terminal agents in [AI Coding Agents in 2026](/guides/prompting/ai-coding-agents-cli-2026) and [Best Claude Code Alternatives](/guides/comparisons/best-claude-code-alternatives-2026), or browse [Goose alternatives](/tools/goose/alternatives).
