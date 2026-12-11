---
title: "Anthropic Launches Async Tools on the Messages API and Managed Agents"
description: "Anthropic ships async tools GA on the Messages API and in Managed Agents beta, letting Claude keep working while long-running custom tools execute."
kind: "update"
category: "apis"
date: "2026-12-11"
author: "Imtiaz Rayhan"
topics:
  - "ai-agents-systems"
  - "llm-app-dev"
  - "ai-safety-security"
audience:
  - "developers"
  - "ai-engineers"
  - "security"
tags:
  - "anthropic"
  - "claude-api"
  - "async-tools"
  - "tool-calling"
  - "managed-agents"
summary: "Anthropic made async tools generally available on the Messages API and launched them in beta for Claude Managed Agents on December 9, 2026. Applications can now answer slow custom tool calls immediately with status: \"running\", declare the wait_20261101 tool, and deliver progress updates or final outputs in later turns."
keyTakeaways:
  - "Async tools are generally available on the Messages API across the Claude API, Amazon Bedrock (InvokeModel, excluding GovCloud), Claude Platform on AWS, Google Cloud, and Microsoft Foundry—and in beta for Claude Managed Agents."
  - "Applications reply to slow custom tool calls right away with a tool_result carrying status: \"running\", allowing Claude to run other tools or answer user messages while the background job executes."
  - "Declaring the wait_20261101 tool (with max_wait_seconds) lets Claude pause when idle; the Messages API remains stateless and enforces no timeouts, leaving job tracking and wait limits to application code."
  - "Supported models include Claude Fable 5–5.2, Mythos 5–5.2, Opus 4.8/5/5.5, Sonnet 5/5.5, and Haiku 5.5, queryable via capabilities.async_tools.supported in the Models API and TypeScript SDK v1.19.0."
  - "Prompt caching, preserved thinking, structured outputs, and token-threshold compaction work with async tools, while Message Batches, on-demand compaction, SDK Tool Runner, and HIPAA workloads are unsupported."
sources:
  - title: "Async tools"
    url: "https://platform.claude.com/docs/en/agents-and-tools/tool-use/async-tools"
    publisher: "Anthropic"
  - title: "Claude Platform release notes"
    url: "https://platform.claude.com/docs/en/release-notes/overview"
    publisher: "Anthropic"
  - title: "Async tools in Claude Managed Agents"
    url: "https://platform.claude.com/docs/en/managed-agents/async-tools"
    publisher: "Anthropic"
  - title: "anthropic-sdk-typescript sdk-v1.19.0 Release"
    url: "https://github.com/anthropics/anthropic-sdk-typescript/releases/tag/sdk-v1.19.0"
    publisher: "Anthropic"
related:
  - "guide:production-tool-calling"
  - "guide:prompt-caching-kv-cache-agent-loops"
  - "guide:defending-prompt-injection"
  - "guide:human-in-the-loop-ai-workflows"
  - "glossary:function-calling"
faq:
  - q: "Which Claude models and cloud platforms support Messages API async tools?"
    a: "On the Claude API, async tools support Claude Fable 5, 5.1, and 5.2; Mythos 5, 5.1, and 5.2; Opus 4.8, 5, and 5.5; Sonnet 5 and 5.5; and Haiku 5.5. They are also available on Amazon Bedrock (InvokeModel only, not Converse or GovCloud), Claude Platform on AWS, Google Cloud (Anthropic- and Google-managed), and Microsoft Foundry, with model lists varying slightly by host. Developers can check capabilities.async_tools.supported via the Models API."
  - q: "Does Anthropic manage background jobs or keep HTTP connections open during async tool execution?"
    a: "No. On the Messages API, async tools are completely stateless: Anthropic holds no open connection, enforces no timeout on max_wait_seconds or timeout_seconds, and tracks no running jobs. Your application executes the work, manages wait limits, and submits late progress updates or final tool_result blocks in subsequent turns."
  - q: "Do async tools work with prompt caching, Message Batches, or the SDK Tool Runner?"
    a: "Prompt caching, preserved thinking, structured outputs, and token-threshold compaction (compact_20260112) are supported—provided you declare wait_20261101 on the first turn so the tools prefix stays stable. Message Batches, on-demand compaction, the SDK Tool Runner, and HIPAA-covered workloads are not supported."
---

Anthropic launched **async tools** to general availability on the Messages API—and in public beta for **Claude Managed Agents**—on December 9, 2026, accompanied by SDK type support in `@anthropic-ai/sdk` `v1.19.0`. The new primitive lets agent loops handle multi-minute [function calling](/glossary/function-calling) tasks such as test suites, builds, or external jobs without stalling the conversation.

## How async tools work on the Messages API

In standard [production tool-calling loops](/guides/concepts/production-tool-calling), an agent conversation freezes until every tool call in a turn returns a final result—blocking even fast sibling tools or follow-up user questions. With async tools, applications decide per invocation whether to answer a custom tool call immediately with a **running result**:

```json
{
  "type": "tool_result",
  "tool_use_id": "toolu_01",
  "content": "Started job 12. The tests are still running.",
  "status": "running"
}
```

Leaving the call open lets Claude invoke other tools, report status, or respond to new user messages while the slow job runs in the background. Applications can send subsequent `status: "running"` blocks as progress updates and close the call later with a normal final `tool_result`.

To give Claude an explicit idle state when no other work remains, developers declare the built-in **`wait_20261101`** tool (`{ "type": "wait_20261101", "name": "wait", "max_wait_seconds": 600 }`) in `tools`. When Claude calls `wait` (optionally passing `timeout_seconds`), the application holds the turn until a background job finishes or the wait expires. Crucially, the Messages API stays stateless: Anthropic keeps no connection open, enforces no timeout, and reads call state solely from conversation history.

## Claude Managed Agents beta and custom tool policies

Anthropic also introduced async tools in beta for **Claude Managed Agents** (beta header `managed-agents-2026-04-01`) across the Claude API, Claude Platform on AWS, and Anthropic-managed Google Cloud deployments. Enabling `async_tools: { "type": "enabled" }` on session creation changes execution architecture: instead of invoking tools directly, the agent writes short server-executed scripts that call built-in, MCP, and custom tools asynchronously so the conversation continues while calls remain open.

In the same December 9 platform release, Managed Agents gained explicit **`permission_policy`** controls for custom tools—`auto` (server-side checks), `always_ask` (client approval required), and `always_allow` (now returned explicitly on unconfigured custom tools, requiring an `ant` CLI update before running `ant apply`).

## Platform availability and feature limits

Messages API async tools support Anthropic's current model lineup—**Claude Fable 5–5.2, Mythos 5–5.2, Opus 4.8/5/5.5, Sonnet 5/5.5, and Haiku 5.5**—across the Claude API, Amazon Bedrock (`InvokeModel` only; Converse and AWS GovCloud are unsupported), Claude Platform on AWS, Google Cloud, and Microsoft Foundry (exact model rosters vary slightly by host). Developers can check support dynamically via `capabilities.async_tools.supported` on the Models API.

| Feature or Policy | Messages API Async Tools Status |
| --- | --- |
| Prompt caching & preserved thinking | Supported (declare `wait_20261101` on turn 1 to preserve prefix) |
| Structured outputs & token counting | Supported |
| Token-threshold compaction (`compact_20260112`) | Supported |
| On-demand `compaction`, Message Batches, SDK Tool Runner | Not supported (returns `400` or errored batch result) |
| Server tools, MCP connector, programmatic tool calling | Allowed in same request, but their calls cannot be async |
| Zero Data Retention (ZDR) | Eligible on stateless `/v1/messages` (not on message threads or Managed Agents) |
| HIPAA eligibility | Not eligible |

Because adding `wait_20261101` mid-conversation mutates `tools` and invalidates cached prefixes, teams optimizing [prompt caching in multi-turn agent loops](/guides/advanced/prompt-caching-kv-cache-agent-loops) should register it on the initial request and keep it present on every subsequent turn containing tools.

## Security caveats for builders

Anthropic's documentation flags a concrete threat model shift: because an async tool result can arrive many turns after its invocation, untrusted text returned by another tool (an email, ticket, build log, or fetched webpage) can spoof a pending approval or tool output through indirect [prompt injection](/guides/ai-safety/defending-prompt-injection). Because Claude continues acting while jobs run, Anthropic advises enforcing [human-in-the-loop approval gates](/guides/workflow/human-in-the-loop-ai-workflows) and high-risk parameters (such as deploys, payments, or refunds) strictly in trusted application state rather than relying on the model's interpretation of conversation text.
