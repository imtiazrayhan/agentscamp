---
title: "Vercel AI Gateway Launches Cache-Aware Auto Routing Beta"
description: "Vercel opens vercel/auto beta with cache-aware routing across 3 live models—no BYOK, no AI SDK 5, no Claude target yet, and billed decision calls."
kind: "update"
category: "apis"
date: "2026-12-27"
author: "Imtiaz Rayhan"
topics:
  - "llm-app-dev"
  - "ai-agents-systems"
  - "mlops-ai-infra"
audience:
  - "developers"
  - "ai-engineers"
  - "devops"
tags:
  - "vercel"
  - "ai-gateway"
  - "model-routing"
  - "prompt-caching"
  - "ai-sdk"
summary: "Vercel launched Auto Routing (vercel/auto) in public beta on AI Gateway on December 26, 2026 across AI SDK 6+ and OpenAI/Anthropic-compatible APIs. Live catalog data shows three active targets ($1.50/$7.50 to $3.00/$15.00 per 1M tokens), session-pinned caching, no routing markup, and no BYOK or AI SDK 5 support."
keyTakeaways:
  - "Passing model: 'vercel/auto' invokes Vercel's internal vercel/decision classifier across four difficulty tiers (Light, Standard, Advanced, Frontier) on AI SDK 6+, OpenAI Chat Completions, OpenAI Responses, and Anthropic Messages."
  - "Live catalog metadata from GET https://ai-gateway.vercel.sh/v1/models (inspected December 27, 2026) lists three active member targets—google/gemini-helium ($1.50/$7.50), openai/gpt-6.2-sol ($2.00/$10.00 up to 272K), and google/gemini-4-neon ($3.00/$15.00)—with an 872K shared context limit and no Anthropic Claude model."
  - "Warm session pins (5 minutes default on Google/Anthropic, 10 minutes on OpenAI/Azure, capped at 1 hour) hold tool-result turns with zero decision calls and block step-downs until the cache cools, preventing 10x–15x uncached prefix jumps on 50K-token agent turns."
  - "Vercel charges no routing surcharge, but bills vercel/decision tokens whenever a rating runs—even when a warm pin holds or the call misses its 1.5-second timeout—and does not list vercel/decision's per-token rate in the public v1/models catalog."
  - "Hard beta boundaries include no Bring Your Own Key (BYOK), HTTP text-only requests (no batch or WebSockets), AI SDK 5 rejection even via routing rules, and opt-in rather than default ZDR and no-training enforcement on target model calls."
sources:
  - title: "Auto Routing is now available on AI Gateway"
    url: "https://vercel.com/changelog/auto-routing-now-available-on-ai-gateway"
    publisher: "Vercel"
  - title: "AI Gateway Auto Routing Documentation"
    url: "https://vercel.com/docs/ai-gateway/models-and-providers/auto-routing"
    publisher: "Vercel"
  - title: "AI Gateway Session Affinity Documentation"
    url: "https://vercel.com/docs/ai-gateway/models-and-providers/session-affinity"
    publisher: "Vercel"
  - title: "Vercel AI Gateway Models Catalog API"
    url: "https://ai-gateway.vercel.sh/v1/models"
    publisher: "Vercel"
  - title: "AI Gateway Routing Rules Documentation"
    url: "https://vercel.com/docs/ai-gateway/models-and-providers/routing-rules"
    publisher: "Vercel"
related:
  - "tool:vercel-ai-sdk"
  - "guide:production-model-routing"
  - "guide:prompt-caching-kv-cache-agent-loops"
  - "guide:llm-gateways-compared"
  - "glossary:ai-gateway"
  - "glossary:model-routing"
faq:
  - q: "Which models does vercel/auto actually route to at public beta launch?"
    a: "As of December 27, 2026, GET https://ai-gateway.vercel.sh/v1/models lists three member targets under vercel/auto: google/gemini-helium, openai/gpt-6.2-sol, and google/gemini-4-neon. Vercel updates the curated lineup automatically; teams cannot add models directly and can only narrow the pool via allowlists."
  - q: "Does vercel/auto work with Bring Your Own Key (BYOK) or Zero Data Retention?"
    a: "BYOK is not supported on vercel/auto—requests must run on Vercel's provider credentials and credits. For privacy, vercel/decision always runs on Zero Data Retention (ZDR), no-training providers, whereas target model calls require explicitly enabling zeroDataRetention: true and disallowPromptTraining: true (or team-wide settings)."
  - q: "What happens if the vercel/decision routing call times out or fails?"
    a: "Each decision call has a 1.5-second deadline. On a timeout, failure, or skip, AI Gateway ranks targets using a fixed difficulty estimate leaning toward Standard—or keeps the current warm session pin if one is active—while still billing any tokens consumed by a late decision response."
---

Vercel released **Auto Routing (`vercel/auto`)** in public beta on [AI Gateway](/glossary/ai-gateway) on December 26, 2026, exposing one model ID across the [Vercel AI SDK](/tools/vercel-ai-sdk) (v6+), OpenAI Chat Completions, OpenAI Responses, and Anthropic Messages APIs. Reconciling Vercel's announcement and documentation against its live `v1/models` catalog clarifies what ships today: cache-preserving session pinning fits multi-turn coding loops, but the active pool holds just three models and excludes BYOK, AI SDK 5, and default target-model ZDR.

## What `vercel/auto` routes to today

On unpinned requests, Vercel's internal **`vercel/decision`** classifier reads the latest user turn plus recent context—preserving the prior request and assistant proposal after tool calls so short replies like `"go ahead"` are rated by the work they approve—and scores four difficulty tiers (**Light**, **Standard**, **Advanced**, **Frontier**) without answering the prompt itself.

While the documentation's example payload uses illustrative Anthropic and GPT-6 Astra slugs, querying `GET https://ai-gateway.vercel.sh/v1/models` on December 27, 2026 shows a three-model active lineup with a **2× price spread** and **no Anthropic Claude target**:

| Live `vercel/auto` Target | Input / 1M | Output / 1M | Cache Read / 1M | Context |
| --- | ---: | ---: | ---: | ---: |
| `google/gemini-helium` | $1.50 | $7.50 | $0.075 | 1,048,576 |
| `openai/gpt-6.2-sol` | $2.00 ($4.00 >272K) | $10.00 ($15.00 >272K) | $0.10 ($0.20 >272K) | 1,050,000 |
| `google/gemini-4-neon` | $3.00 | $15.00 | $0.15 | 1,048,576 |

The router entry intersects member limits to **`872,000` context tokens**, **`128,000` max output tokens**, and `text`, `image`, and `pdf` inputs—dropping `video`, which Google's two members accept but `openai/gpt-6.2-sol` does not. Teams cannot add targets to `vercel/auto`; allowlists only narrow the pool, and leaving fewer than two models disables rating.

## How warm session pins avoid cache-miss spikes

Naive per-prompt [model routing](/guides/concepts/production-model-routing) breaks multi-turn agent economics when a simple follow-up shifts a large prefix onto a cold provider. Say a coding agent holds a **50,000-token** warm prefix on `openai/gpt-6.2-sol`: reading that prefix from cache costs **`$0.005`** (`$0.10/1M`), whereas stepping down to a cold `google/gemini-helium` call bills **`$0.075`** (`$1.50/1M`)—a **15× input-cost jump** on that turn (and **10×** off a warm `google/gemini-4-neon` cache at `$0.0075`).

`vercel/auto` enables automatic [prompt caching](/guides/advanced/prompt-caching-kv-cache-agent-loops) and pairs it with **session affinity**:

- **Asymmetric pinning:** Tool-result turns stay pinned with zero decision calls (reusing the stored rating if a pin expires mid-loop). New user turns never step *down* on a warm pin; they escalate only when extra capability outweighs losing the cache, and re-route freely once cold.
- **Pin TTLs:** Pins expire 15 seconds before the provider cache TTL and cap at **1 hour**—defaulting to **5 minutes** on Google, Anthropic, and Bedrock, **10 minutes** on OpenAI and Azure, and **1 hour** on DeepSeek.
- **Explicit session IDs:** Pass `providerOptions.gateway.sessionId`, `session_id`, or `x-session-id` (Claude Code sends `x-claude-code-session-id`). Otherwise AI Gateway SHA-256 fingerprints your team ID, tool schemas, and the first 4,096 characters of the opening system and user messages—causing scripts with identical starter prompts to share one session.

## Billing, timeouts, and natural-language steering

Auto Routing adds no subscription or routing surcharge: callers pay served model tokens plus any `vercel/decision` call that executes. Three details affect spend and UX:

- **Late and kept calls still bill:** `vercel/decision` has a **1.5-second deadline** before falling back to a Standard-leaning estimate (or holding the warm pin), yet tokens from late answers and kept-pin checks (`decision.escalation: "kept"`) are billed. Because `v1/models` does not publish a `vercel/decision` rate, check initial AI Gateway spend logs for actual classifier overhead.
- **Relative steering only:** Plain-language prompts (`"use your smartest model"`, `"switch to a cheaper model"`, `"go back to auto"`) step across the ranked list, but cannot select a model by name and swap targets instead of changing the served model's `reasoning` effort parameter.
- **Switch persistence:** Switch turns add ~**100 billed input tokens** (skipped for JSON outputs or forced tool calls) and persist across turns *only* with an explicit session ID—not on fingerprints, `prompt_cache_key`, or `sessionAffinity: false`.

Non-streaming responses expose the served slug, candidate order, dropped targets, and `decision.outcome` (`rated`, `pin`, `skipped`, `timeout`, `unavailable`, `failed`) in `providerMetadata.gateway.routing` and `providerMetadata.gateway.router`.

## Hard boundaries: BYOK, ZDR, AI SDK 5, and routing rules

- **No BYOK:** Requests must bill through Vercel's credentials and credits, blocking committed direct provider spend.
- **Split ZDR defaults:** `vercel/decision` always runs on Zero Data Retention (ZDR), no-training Vercel subprocessors, while **target calls do not enforce ZDR or disallow prompt training by default** unless opted in (`zeroDataRetention: true`, `disallowPromptTraining: true`, or team settings).
- **Transport and SDK floor:** HTTP text requests only (non-language calls return `400`; no batch jobs or WebSockets), and **AI SDK 5** is refused even behind a routing rule.
- **Cross-provider option drops:** Rewriting an existing model onto `vercel/auto` via a routing rule silently drops provider-namespaced `providerOptions` (such as `providerOptions.anthropic`) whenever traffic lands on Google or OpenAI.

## When to flip traffic to `vercel/auto`—and when to stay direct

Adopt `vercel/auto` when an AI SDK 6+ app or coding harness already runs on Vercel AI Gateway credits, carries mixed-difficulty prompts across `gemini-helium`, `gpt-6.2-sol`, and `gemini-4-neon`, and wants cache-preserving routing without operating a proxy. Stay on direct model IDs—or a self-hosted proxy from our [LLM gateways comparison](/guides/advanced/llm-gateways-compared)—if you need Claude models, a sub-$0.50 Light tier, BYOK for committed cloud spend, deterministic evals, or AI SDK 5 compatibility.
