---
title: "Agent Plugins 1.1 Adds Portable Hooks Across Five Coding Agents"
description: "Agent Plugins 1.1 adds portable hooks.json lifecycle handlers and six tool profiles across Codex, Copilot, Antigravity, Cursor, and Kiro."
kind: "update"
category: "agents"
date: "2026-12-17"
author: "Imtiaz Rayhan"
topics:
  - "ai-agents-systems"
  - "mcp"
  - "workflow-prompting"
  - "devops-infra"
audience:
  - "developers"
  - "ai-engineers"
  - "devops"
  - "security"
tags:
  - "agent-plugins"
  - "hooks"
  - "mcp"
  - "agent-skills"
  - "interoperability"
summary: "Agent Plugins 1.1 launched on December 16, 2026, adding portable hooks.json handlers and six tool profiles alongside Agent Skills and MCP configs. Five of 14 compatible clients support hooks at launch—ChatGPT and Codex, GitHub Copilot, Google Antigravity, Grok Build (formerly Cursor), and Kiro—as Google DeepMind joins the TSC."
keyTakeaways:
  - "Agent Plugins 1.1 adds a root hooks.json contract defining five lifecycle events—SessionStart, UserPromptSubmit, PreToolUse, PostToolUse, and Stop—so one plugin can bundle Agent Skills, MCP servers, and executable hooks."
  - "Six optional portable tool profiles (mcp, shell, file.read, file.modify, web.fetch, and web.search) normalize native client tool payloads so handlers can inspect edits, commands, or URLs without per-client parsing."
  - "Hooks launch in five of 14 compatible clients: ChatGPT and Codex, GitHub Copilot, Google Antigravity, Grok Build (formerly Cursor), and Kiro; nine others (including VS Code, Devin, and OpenHands) support Skills and MCP only."
  - "Google DeepMind joins the Technical Steering Committee alongside Amazon, Microsoft, OpenAI, SpaceXSI, and Vercel; Anthropic and Claude Code are absent from both the steering committee and the compatible-clients directory."
  - "The spec leaves fail-open vs. fail-closed error handling client-defined, omits MCP server names and file contents from tool profiles, and runs enabled handlers concurrently with no guaranteed ordering."
sources:
  - title: "Agent Plugins 1.1 brings portable hooks to agents"
    url: "https://vercel.com/changelog/agent-plugins-1-1-brings-portable-hooks-to-agents"
    publisher: "Vercel"
  - title: "Hooks | Agent Plugins"
    url: "https://agent-plugins.org/plugin-authors/hooks"
    publisher: "Agent Plugins"
  - title: "Compatible Clients | Agent Plugins"
    url: "https://agent-plugins.org/compatible-clients"
    publisher: "Agent Plugins"
  - title: "Agent Plugins Specification"
    url: "https://agent-plugins.org/specification"
    publisher: "Agent Plugins"
related:
  - "guide:claude-code-hooks"
  - "guide:claude-code-plugins"
  - "guide:skills-vs-mcp-servers"
  - "glossary:agent-skills"
  - "glossary:model-context-protocol"
  - "tool:claude-code"
faq:
  - q: "Which AI coding agents support Agent Plugins 1.1 portable hooks?"
    a: "At launch, five of the 14 listed compatible clients support portable hooks: ChatGPT and Codex, GitHub Copilot, Google Antigravity, Grok Build (formerly Cursor, still listed as Cursor in the Agent Plugins directory), and Kiro. Nine others—including VS Code, Devin, OpenHands, Command Code, and OpenClaw—load Agent Skills and MCP configs only."
  - q: "Does Agent Plugins 1.1 work with Claude Code?"
    a: "Anthropic is not on the Agent Plugins Technical Steering Committee and Claude Code is not listed among the 14 compatible clients. Agent Plugins 1.1 also places hooks.json at the plugin root and expands PLUGIN_ROOT only inside args rather than command, so teams supporting Claude Code must keep separate hook and plugin manifests."
  - q: "Can portable hooks enforce strict file-write or security policies across clients?"
    a: "Not on their own. The specification states that tool_profile is optional and may be omitted, file.modify does not cover writes made via a shell tool, and a failed or crashed PreToolUse handler may or may not block execution depending on the client."
---

**Agent Plugins 1.1** launched on December 16, 2026, extending the vendor-neutral plugin format initiated by Vercel in August 2026 with portable, executable lifecycle hooks. Alongside [Agent Skills](/glossary/agent-skills) (`skills/*/SKILL.md`) and [MCP](/glossary/model-context-protocol) server configs (`mcp.json`), plugin authors can now ship a root `hooks.json` that runs checks, injects context, blocks tool calls, or requests follow-up work across compatible clients.

## What changed

- **Five lifecycle events:** Any client implementing portable hooks must support all five events defined in the [Agent Plugins hooks guide](https://agent-plugins.org/plugin-authors/hooks): `SessionStart`, `UserPromptSubmit`, `PreToolUse`, `PostToolUse`, and `Stop`. Each handler runs as a fresh process in the plugin root, receives a single UTF-8 JSON object on stdin, and writes either empty/whitespace output on exit 0 (no opinion; `{}` is invalid) or a single strict JSON result.
- **Six portable tool profiles:** Because agents name and format native tools differently (for example, `ReplaceText` vs. unified patches), `PreToolUse` and `PostToolUse` can attach an optional `tool_profile` alongside `tool_name`, `tool_input`, and `tool_result`: `mcp`, `shell`, `file.read`, `file.modify` (`edit`, `write`, `delete`, `move`), `web.fetch`, and `web.search`.
- **Execution and metadata additions:** Handler entries allow only `command` (a single executable token—bare binary name or `./` plugin-relative path, never a shell string), `args`, and `extensions`. The `${PLUGIN_ROOT}` and `${PLUGIN_DATA}` variables expand strictly inside `args`, not `command`, and are passed as environment variables (`PLUGIN_DATA` persists across updates). Version 1.1 also adds plugin display names and icons, shared extensions (including extension fields on individual MCP server configs), and publisher privacy-policy and terms-of-service links.
- **Governance expansion:** Google DeepMind joined the Technical Steering Committee (represented by Tamara Mitrovska), alongside Amazon, Microsoft, OpenAI, SpaceXSI, and Vercel.

## Event contract and client support

| Hook Event | Scope | Permitted Output (Besides No Opinion) |
| --- | --- | --- |
| `SessionStart` | Once per new root session (not subagents/resume) | `additional_context` |
| `UserPromptSubmit` | New external requests | `additional_context` or `decision: "deny"` + `reason` |
| `PreToolUse` | Interceptable root and subagent tool calls | `decision: "allow"` or `decision: "deny"` + `reason` (`deny` wins) |
| `PostToolUse` | Completed mediated tool calls (incl. errors) | `additional_context` (cannot alter result or retry) |
| `Stop` | Normal root-agent completion (no response text) | `decision: "continue"` + `reason` |

Total compatible clients have grown from five in August to **14**, though only **five** support hooks at launch: ChatGPT and Codex, [GitHub Copilot](/tools/github-copilot), [Google Antigravity](/tools/antigravity), Grok Build (formerly Cursor, listed as Cursor on the [compatible clients page](https://agent-plugins.org/compatible-clients)), and [Kiro](/tools/kiro). The other nine—VS Code, Devin, OpenHands, Command Code, Hermes Agent, OpenClaw, Grok Bot, NanoClaw, and Perplexity Computer—support Skills and MCP configurations only.

## Why it matters for builders

Portable `hooks.json` removes real duplication for multi-editor teams that want to ship one linter or release-checklist package across Copilot, Codex, Antigravity, Cursor/Grok Build, and Kiro. Yet four explicit gaps in the 1.1 spec keep it from serving as a universal security or governance layer:

- **Partial visibility, not a security boundary:** Clients may omit `tool_profile` independently on `PreToolUse` or `PostToolUse`. A file edited via a shell command triggers `shell` rather than `file.modify`, `file.modify` excludes file contents and patch diffs, and the `mcp` profile omits the MCP server identifier—so a hook blocking `.env` edits or untrusted MCP servers solely via `tool_profile` is bypassable.
- **No guaranteed fail-closed behavior:** When a `UserPromptSubmit` or `PreToolUse` handler exits nonzero, fails to launch, or hits a timeout, the spec says the client *may* block the request—leaving fail-open versus fail-closed semantics up to each vendor.
- **Concurrent execution and blind `Stop` hooks:** Handlers across enabled plugins may execute concurrently without guaranteed ordering, and `Stop` never receives the model's response text and cannot retract an already-streamed reply.
- **Split ecosystem:** With nine of 14 listed clients lacking hooks today and [Claude Code](/tools/claude-code) absent from both the steering committee and client directory (and expecting its own [Claude Code plugins](/guides/configuration/claude-code-plugins) and [hooks](/guides/configuration/claude-code-hooks) layout), teams supporting Claude Code must still maintain dual manifests and keep hard policy enforcement in CI and sandbox boundaries.
