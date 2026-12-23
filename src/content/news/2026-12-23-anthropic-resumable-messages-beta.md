---
title: "Anthropic Launches Resumable Messages Beta and Server Timeouts"
description: "Anthropic's resumption-2026-10-08 beta lets one Claude turn span multiple requests with 24h tokens and SDK middleware—with per-request input rebilling."
kind: "update"
category: "apis"
date: "2026-12-23"
author: "Imtiaz Rayhan"
topics:
  - "llm-app-dev"
  - "ai-agents-systems"
  - "architecture"
audience:
  - "developers"
  - "ai-engineers"
  - "devops"
tags:
  - "anthropic"
  - "claude-api"
  - "resumable-messages"
  - "streaming"
  - "sdks"
summary: "Anthropic launched Resumable Messages in beta on December 22, 2026 (header resumption-2026-10-08) alongside TypeScript SDK v1.25.0, Python SDK v2.25.0, and six other official SDKs. Turns paused at max_tokens, server_timeout (15–60 min), or pause_turn return opaque 24-hour resumption tokens, while every resumed call rebills earlier output as input."
keyTakeaways:
  - "Enabling resumption: { type: 'enabled' } with header resumption-2026-10-08 lets one assistant turn continue across multiple HTTP requests after max_tokens, server_timeout (default 60 minutes, configurable 15–60 via server_timeout_minutes), or pause_turn."
  - "Auto-resume middleware ships across eight official SDKs—including Python v2.25.0 (BetaAutoResumeMiddleware) and TypeScript sdk-v1.25.0 (betaAutoResumeMiddleware)—while making beta stop_details a union type and adding schema_enforcement_failed."
  - "Resumption tokens expire after 24 hours (5 minutes for available_on_other_model refusal handoffs) and remain eligible for Zero Data Retention on the stateless Messages API because the caller holds the opaque state."
  - "Every resumed request is billed separately and counts prior output—including the cut-off incomplete block—as input_tokens; 5-minute prompt caches can expire mid-turn, and max_tokens, server_timeout_minutes, and server tool max_uses cap only one request."
  - "Cloud parity has sharp edges: Amazon Bedrock supports InvokeModel only (no Converse, GovCloud, Opus 5.6, or Sonnet 5.6); Anthropic-managed Google Cloud can cut requests at 30 minutes without a token unless server_timeout_minutes is capped at 15–29."
sources:
  - title: "Claude Platform Release Notes (December 22, 2026)"
    url: "https://platform.claude.com/docs/en/release-notes/overview"
    publisher: "Anthropic"
  - title: "Resumable Messages"
    url: "https://platform.claude.com/docs/en/build-with-claude/resumption"
    publisher: "Anthropic"
  - title: "Resumable Messages Requests, Limits, and Pricing"
    url: "https://platform.claude.com/docs/en/build-with-claude/resumption-requests"
    publisher: "Anthropic"
  - title: "anthropic-sdk-typescript sdk-v1.25.0 Release"
    url: "https://github.com/anthropics/anthropic-sdk-typescript/releases/tag/sdk-v1.25.0"
    publisher: "Anthropic"
  - title: "anthropic-sdk-python v2.25.0 Release"
    url: "https://github.com/anthropics/anthropic-sdk-python/releases/tag/v2.25.0"
    publisher: "Anthropic"
related:
  - "tool:claude"
  - "news:2026-12-11-anthropic-async-tools-messages-api"
  - "news:2026-12-22-anthropic-claude-opus-5-6-sonnet-5-6"
  - "guide:coding-agent-cost-budget-retries-caching"
  - "guide:prompt-caching-kv-cache-agent-loops"
faq:
  - q: "Does Resumable Messages double-charge for output tokens?"
    a: "Anthropic's pricing documentation states that output tokens are not counted toward output_tokens twice (unless a different model restarts refused text). However, each resuming HTTP request counts all earlier output—including the cut-off incomplete block—as input_tokens, and a 5-minute prompt cache can expire during a long run and trigger fresh cache writes."
  - q: "Which cloud platforms support Resumable Messages on Claude Opus 5.6 and Sonnet 5.6?"
    a: "As of December 22, 2026, Opus 5.6 and Sonnet 5.6 support Resumable Messages on the Claude API, Claude Platform on AWS, Google Cloud (both Anthropic-managed and Google-managed), and Anthropic-hosted Microsoft Foundry. Azure-hosted Microsoft Foundry lists Sonnet 5.6 but not Opus 5.6, and Amazon Bedrock (bedrock-mantle and bedrock-runtime InvokeModel) currently omits both 5.6 models."
  - q: "Is Resumable Messages compatible with Zero Data Retention (ZDR) and strict structured outputs?"
    a: "Yes for ZDR on the Messages API—a pause adds no retention because the client stores the opaque resumption token (though model-level retention rules such as Opus 5.6's self-serve default still apply, and Message Threads and Message Batches are not ZDR-eligible). Requests using strict tools or output formats cannot pause mid-block and can only pause directly after a server tool call or result."
---

Anthropic launched **Resumable Messages** in beta on December 22, 2026 (`anthropic-beta: resumption-2026-10-08`), alongside **TypeScript SDK `sdk-v1.25.0`**, **Python SDK `v2.25.0`**, and matching helpers in C#, Go, Java, PHP, Ruby, and Rust. Where December's [async tools launch](/news/2026-12-11-anthropic-async-tools-messages-api) addressed background jobs between turns, Resumable Messages solves long single-turn generations cut off at `max_tokens` or HTTP timeouts.

## How token-based turn resumption and server timeouts work

Passing `"resumption": {"type": "enabled"}` with `resumption-2026-10-08` instructs [Claude](/tools/claude) to return an opaque token in `stop_details.resumption` when a turn stops at `max_tokens`, `server_timeout`, or `pause_turn`.

- **Configurable server timeouts:** Requests run up to **60 minutes** by default and can be shortened via `server_timeout_minutes` (`15`–`60`). Hitting the limit now returns HTTP `200` with `stop_reason: "server_timeout"` and a token rather than `timeout_error` (which still fires if no new output exists or clean stop fails).
- **Incomplete blocks and replay:** Completed blocks arrive in `content`; any cut-off block lands in `incomplete_content` (emitted as `BetaIncompleteContentBlock` on `content_block_stop`). Callers append only completed `content` blocks, pass `resumption.token`, and omit `incomplete_content`. On resume, the API replays the cut-off block with `replayed: true` so UIs avoid duplicate rendering.
- **Refusal handoffs:** On a refusal stop, `stop_details.resumption` can return `available_on_other_model` with a **5-minute** token (vs. **24 hours** for standard tokens) to hand the turn to a fallback model.

Resumable Messages is **Zero Data Retention (ZDR) eligible** on the stateless Messages API because callers hold the opaque token—though model-level retention (such as [Claude Opus 5.6](/news/2026-12-22-anthropic-claude-opus-5-6-sonnet-5-6)'s 30-day self-serve default) still applies, and Message Threads and Batches remain ineligible for ZDR.

## Cloud matrix, SDK middleware, and breaking beta types

All eight SDKs add auto-resume middleware (`BetaAutoResumeMiddleware` in Python, `betaAutoResumeMiddleware` in TypeScript) that merges paused calls into one stream and wires into tool runners and thread helpers. Upgrading brings a breaking beta type change: `stop_details` becomes a union requiring narrowing before reading refusal fields, and adds `schema_enforcement_failed` (discard the response and skip tool execution).

Platform parity is uneven at launch:

| Host | Opus 5.6 / Sonnet 5.6 | Documented Operational Caveats |
| --- | --- | --- |
| Claude API & Claude Platform on AWS | Both | Standard 15–60 min `server_timeout_minutes` |
| Google Cloud (Anthropic-managed) | Both | Can cut at 30 min with no token; cap `server_timeout_minutes` at `15`–`29` |
| Google Cloud (Google-managed) | Both | Must stream every request and place `resumption` after `messages` for cache hits |
| Microsoft Foundry (Azure-hosted) | Sonnet 5.6 only | Opus 5.6 requires Anthropic-hosted Foundry |
| Amazon Bedrock (`runtime` / `mantle`) | Neither listed | `InvokeModel` only (no Converse, GovCloud, batches, or threads); `5.5`/`5`/`4.8` + `Fable/Mythos 5.2` (`runtime`) |

## Billing traps and silent failure edges

Anthropic's [pricing](https://platform.claude.com/docs/en/build-with-claude/resumption-pricing) and [request-limit](https://platform.claude.com/docs/en/build-with-claude/resumption-requests) docs flag four traps for auto-resume loops:

1. **Input rebilling and cache expiry:** Output tokens are not double-billed as output, but every resumed call bills all prior output—including the incomplete block—as `input_tokens`. Long generations can outlast 5-minute TTLs in [prompt caching agent loops](/guides/advanced/prompt-caching-kv-cache-agent-loops), triggering fresh cache writes or long-context pricing.
2. **Per-request limits do not cap turns:** `max_tokens`, `server_timeout_minutes`, and server tool `max_uses` bound only *one* request. With `max_resumes: 3` on a `32,768`-token call, one turn can bill four requests (`131,072` output tokens plus three full input replays).
3. **JSON key-order sensitivity:** Only `max_tokens`, `stream`, `server_timeout_minutes`, `service_tier`, `thread`, `cache_control`, `thinking.block_binding`, and `mcp_servers` auth tokens can change on resume. Reordering JSON keys in `tools` or `output_config` returns `resumption_request_changed`.
4. **Strict-schema and fallback limits:** Requests with strict tools, output formats, or compaction cannot pause mid-block (only directly after a server tool call/result). SDK fallback middleware errors on resumable calls, and a mid-turn resume failure under auto-resume returns no token, forcing a restart (and potentially re-running server tools).

## When Resumable Messages belong in your agent loop

Adopt Resumable Messages for long code synthesis, multi-section drafts, or server-tool turns where truncation discards full runs—and store tokens in unbounded columns because token size scales with the cut-off block and counts against request size limits. Cap turn-level spend via [coding-agent retry and cache budgets](/guides/advanced/coding-agent-cost-budget-retries-caching) rather than unbounded `max_resumes`. Skip the beta for strict JSON-schema pipelines, Bedrock `Converse` apps, or SDK fallback-middleware stacks.
