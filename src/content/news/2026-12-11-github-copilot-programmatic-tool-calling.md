---
title: "GitHub Copilot Adds Programmatic Tool Calling in Public Preview"
description: "GitHub Copilot launches opt-in programmatic tool calling across CLI, desktop app, VS Code, and SDK, running local JS via run_program to cut round trips."
kind: "update"
category: "agents"
date: "2026-12-11"
author: "Imtiaz Rayhan"
topics:
  - "ai-agents-systems"
  - "coding-languages"
  - "llm-app-dev"
audience:
  - "developers"
  - "ai-engineers"
tags:
  - "github-copilot"
  - "tool-calling"
  - "coding-agents"
  - "vs-code"
  - "copilot-sdk"
summary: "GitHub launched programmatic tool calling in public preview on December 10, 2026 across GitHub Copilot CLI (v1.0.123+), the Copilot app (v1.7.0+), VS Code (v1.150.0+), and the Copilot SDK (v2.0.11+). Instead of a model round trip per tool call, Copilot runs a sandboxed local JavaScript script through run_program and returns only the final output."
keyTakeaways:
  - "Programmatic tool calling is available now in opt-in public preview (off by default) across all GitHub Copilot plans, respecting organization policies on Business and Enterprise."
  - "The model generates a short JavaScript program executed locally via the run_program tool to chain dependent tool calls, loop over items, and filter large outputs before returning a distilled result."
  - "Scripts execute inside a restricted JavaScript environment built into the Copilot runtime with no direct filesystem, network, or shell access outside Copilot's registered tools."
  - "Every program and nested tool call continues to respect existing permission prompts, hooks, and sandbox rules, while computer-use MCP servers stay direct-only in Copilot SDK v2.0.11."
sources:
  - title: "Programmatic tool calling in GitHub Copilot"
    url: "https://blog.github.com/changelog/2026-12-10-programmatic-tool-calling-in-github-copilot/"
    publisher: "GitHub"
  - title: "Microsoft Copilot SDK v2.0.11 Release Notes"
    url: "https://github.com/microsoft/copilot-sdk/releases/tag/v2.0.11"
    publisher: "Microsoft"
related:
  - "tool:github-copilot"
  - "guide:production-tool-calling"
  - "guide:effective-tool-use"
  - "guide:mcp-server-token-overhead-benchmark"
  - "glossary:context-window"
faq:
  - q: "How do I enable programmatic tool calling in GitHub Copilot?"
    a: "It is off by default during public preview. Enable it via /settings programmaticToolCalling on (then restart) in Copilot CLI v1.0.123+, Settings -> Experimental in the Copilot app v1.7.0+, chat.copilot.programmaticToolCalling.enabled in VS Code v1.150.0+, or tools.programmaticToolCalling.enabled: true in Copilot SDK v2.0.11+ session options."
  - q: "Can Copilot's run_program JavaScript scripts bypass tool permissions or access the filesystem directly?"
    a: "No. GitHub states that programs execute locally inside a restricted JavaScript environment inside the Copilot runtime with no direct filesystem, network, or shell access outside Copilot's existing tools. Both the script and every tool call it invokes still trigger normal permission prompts, hooks, and sandbox policies."
  - q: "Does programmatic tool calling apply to all MCP servers in the Copilot SDK?"
    a: "Mostly, with one explicit exception noted in Microsoft Copilot SDK v2.0.11: tools exposed by any MCP server configured as computer-use remain direct-only even when programmatic tool calling is enabled."
---

GitHub has introduced **programmatic tool calling** in public preview across [GitHub Copilot](/tools/github-copilot)—bringing code-orchestrated tool execution to GitHub Copilot CLI, the GitHub Copilot app, Visual Studio Code, and the Microsoft Copilot SDK. The opt-in release lets Copilot batch dependent tool invocations locally inside a restricted JavaScript runtime instead of making an LLM round trip after every single tool call.

## What changed

In standard [production tool-calling](/guides/concepts/production-tool-calling) loops, each tool invocation returns its raw output to the model, forcing another full inference turn before the agent can issue a follow-up query or process a list of files. With programmatic tool calling enabled, the model instead emits a short JavaScript program that Copilot executes via the **`run_program`** tool.

Inside `run_program`, the script can chain dependent calls, iterate over collections, and filter or aggregate large intermediate outputs locally, returning only the final distilled result to the model's [context window](/glossary/context-window). GitHub highlights three practical effects on predictable multi-step workflows:

- **Lower latency** from fewer back-and-forth model round trips
- **Less context-window noise** by keeping raw intermediate tool dumps out of the transcript
- **Reduced token spend** on repetitive multi-step inspections

## Security model and runtime boundaries

GitHub runs `run_program` scripts locally inside a restricted JavaScript environment embedded in the Copilot runtime. Scripts have **no direct access to the local filesystem, network, or shell**—they can only invoke Copilot's existing registered tools.

Every script execution and every underlying tool call it triggers still passes through the user's or organization's standard permission prompts, hooks, and sandbox settings. In addition, the Microsoft Copilot SDK `v2.0.11` release notes specify that tools exposed by any MCP server configured as `computer-use` remain direct-only even when programmatic tool calling is enabled.

## How to opt in across Copilot surfaces

Programmatic tool calling is available in public preview across all GitHub Copilot plans and is disabled by default. On Copilot Business and Copilot Enterprise, access follows existing organization Copilot policies.

| Surface | Minimum Version | Opt-in Configuration | Scope |
| --- | --- | --- | --- |
| GitHub Copilot CLI | `v1.0.123+` | Run `/settings programmaticToolCalling on` (or toggle under Behavior) and restart | Subsequent CLI sessions |
| GitHub Copilot app | `v1.7.0+` | Enable **Programmatic tool calling** under Settings → Experimental | New sessions |
| Visual Studio Code | `v1.150.0+` | Set `chat.copilot.programmaticToolCalling.enabled` in Settings | New and resumed sessions |
| Copilot SDK | `v2.0.11+` | Set `tools.programmaticToolCalling.enabled: true` in session options | Configured SDK sessions |

## Why it matters for builders

Programmatic tool calling addresses one of the biggest operational bottlenecks in modern coding agents: context inflation from chatty read-and-filter loops. Teams connecting multiple MCP servers already pay steep context overhead—as measured in our [MCP server token overhead benchmark](/guides/mcp/mcp-server-token-overhead-benchmark)—and keeping raw search or API payloads inside a local sandboxed script directly complements disciplined [toolset scoping](/guides/prompting/effective-tool-use). For teams embedding the Copilot SDK (`v2.0.11+`), exposing the feature as a single session flag lets builders opt into batched local orchestration without rewriting custom tool handlers or weakening existing approval hooks.
