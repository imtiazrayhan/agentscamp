---
title: "Prompt Caching and KV-Cache Engineering in Multi-Turn Agent Loops"
seoTitle: "Prompt Caching & KV-Cache Engineering for AI Agent Loops"
description: "Engineer high KV-cache hit rates in multi-turn agents across Claude 5.6, GPT-6.3, Gemini Helium/4, Bedrock, vLLM 0.36, and SGLang—traps, compaction, and TTLs."
author: "Imtiaz Rayhan"
date: "2026-12-06"
updated: "2026-12-31"
reviewed: "2026-12-31"
color: "green"
depth: cornerstone
topics: ["mlops-ai-infra", "ai-agents-systems", "llm-app-dev"]
audience: ["ai-engineers", "developers", "devops"]
tags: ["prompt-caching", "kv-cache", "context-compaction", "vllm", "sglang", "agent-loops"]
keywords: ["prompt caching ai agents", "kv cache invalidation", "cache preserving compaction", "openai prompt caching gpt-6", "anthropic prompt caching ttl", "sglang radix attention"]
summary: "In multi-turn agents with 100:1 input-to-output ratios, KV-cache hit rate governs cost, TTFT, and reasoning quality because frontier models drop or reject thinking blocks after mid-history prefix mutations. Append-only loops, late-2026 Claude, OpenAI, and Gemini cache rules, epoch compaction, and CI prefix-hash checks prevent 10x–40x prefix-cost regressions."
keyTakeaways:
  - "Mid-history prefix mutation is now a reasoning-integrity bug as well as a billing bug: frontier OpenAI (GPT-6.3 Astra) and Anthropic (Claude Opus/Sonnet 5.6) models drop or reject subsequent thinking blocks when earlier prefix bytes change."
  - "OpenAI overhauled caching starting at GPT-5.6 through GPT-6.3 Astra: explicit breakpoints, paid writes (1.25x for 30m, 2.5x for 12h), and video cache breakpoints replaced free implicit-only writes, while GPT-6.2+ appends top-level instructions after input and bills them uncached."
  - "Anthropic lowered the minimum cacheable prefix to 512 tokens on most Claude 5.x models (including Claude 5.6), starts its 5-minute TTL clock at request start, requires registering wait_20261101 on turn 1 for GA async tools to keep prefix hits, and notes Resumable Messages beta rebills prior output as input per resume."
  - "Google Gemini 4 and stable Gemini Helium run implicit-only caching (95% discount, zero write or storage fees, 4,096-token floor, up to 24h RAM plus 12h encrypted SSD), serialize thinking_level first and tools before system_instruction, and recompute a trailing 2,050-token window on every request."
  - "Telemetry accounting diverges sharply across APIs: input_tokens excludes cached and written tokens on Anthropic and Bedrock Converse, but includes them on OpenAI and Gemini; cached reads are ITPM-exempt on Anthropic and Bedrock, yet count 1:1 toward TPM on OpenAI direct and Gemini."
  - "For self-hosted open-weight loops, combine vLLM v0.36.0 APC (sha256_cbor hashing, multi-tenant cache_salt, Hopper FA4 FP8-KV, hybrid NVFP4/FP8 KV cache, and Rust /v1/messages cache fixes) or SGLang RadixAttention with session-aware eviction, sgl-router, and HiCache L2/L3 offloading."
howtoSteps:
  - name: "Freeze the front of the prompt byte-for-byte"
    text: "Keep tool schemas, system prompts, and developer instructions strictly static and deterministically serialized with sorted JSON keys. Move timestamps, request IDs, and per-turn metadata into the trailing user turn."
  - name: "Control tool availability without mutating top-level tool definitions"
    text: "Freeze the top-level tool catalog and restrict or load tools via append-only mechanisms—logit masking, tool_choice/allowed_tools, additional_tools, defer_loading with tool search, or mid-conversation inline tool blocks."
  - name: "Replace sliding-window truncation with epoch-based compaction and subagent offloading"
    text: "Run strictly append-only inside an epoch, truncate oversized tool outputs before first insertion, offload noisy exploration to disposable subagents, and compact once at deliberate token ceilings using server-side compaction."
  - name: "Align TTL tiers, pre-warming, and mixed-TTL ordering with loop cadence"
    text: "Place longer TTL breakpoints strictly ahead of shorter TTL breakpoints, upgrade to extended TTLs when HITL pauses or long builds exceed 5m/30m, and serialize one pre-warm call before parallel fan-outs."
  - name: "Normalize cache telemetry and enforce CI prefix-hash and diagnostics gates"
    text: "Compute hit rates using provider-correct denominators, assert byte-identical prefix SHA-256 hashes between consecutive turns in unit tests, and wire Anthropic and OpenAI cache diagnostics APIs into staging runs."
faq:
  - q: "Why does mutating an earlier message in an agent loop hurt quality, not just cost?"
    a: "On late-2026 frontier reasoning models, prefix immutability is tied to reasoning-block verification. OpenAI drops subsequent reasoning items with a prefix_mismatch transformation when earlier prefix bytes change, and Anthropic preserved-thinking models reject or drop bound thinking blocks when client-side edits alter earlier turns. Keeping history append-only preserves both the KV cache and multi-turn reasoning continuity."
  - q: "Is OpenAI prompt caching still automatic-only with free cache writes?"
    a: "Only on pre-GPT-5.6 models such as GPT-4o, GPT-4.1, o3, and GPT-5 through GPT-5.5. Starting with GPT-5.6 through GPT-6.3 Astra, OpenAI supports both implicit and explicit breakpoints (plus video cache breakpoints in late-Dec 2026 SDKs) with paid cache writes (1.25x base input for the default 30m TTL, or 2.5x for 12h in the Responses API) and read discounts up to 95% on top models."
  - q: "Why did my Anthropic cache hit rate report over 100% or zero?"
    a: "Two common bugs cause this. First, Anthropic's input_tokens field excludes both cache_read_input_tokens and cache_creation_input_tokens, so dividing cache_read_input_tokens by input_tokens breaks; you must divide by the sum of all three fields. Second, if your prefix falls below the model's minimum token floor (512 to 4,096 tokens depending on model and platform), caching silently skips without returning an error."
  - q: "Why does Anthropic's 5-minute prompt cache expire even when the user replied in 3 minutes?"
    a: "Anthropic's TTL clock begins at request start, not when the assistant finishes streaming. If an agent turn takes 2.5 minutes of extended thinking and streaming followed by a 3-minute pause for tests or human approval, 5.5 minutes have elapsed and the 5-minute cache entry has expired. Switch to the 1-hour TTL when turn execution plus idle time routinely exceeds 5 minutes."
  - q: "Does sliding-window context trimming save money on long agent loops?"
    a: "Usually the opposite. Dropping the oldest message on every turn shifts the prefix at index 0 and forces a 0% message-cache hit rate on every step, replacing 0.025x–0.1x cached reads with full-rate uncached or cache-write tokens. Append-only epochs that compact once every 20–50 turns amortize a single cache write across dozens of high-hit turns."
  - q: "How do I prevent cache-hit probing across tenants in a multi-tenant agent?"
    a: "Never put tenant-specific data ahead of a shared cache breakpoint. On OpenAI GPT-5.6+, pass a per-tenant prompt_cache_key to isolate accounting and prevent cross-tenant cache-hit probing. On self-hosted vLLM, pass a per-tenant cache_salt that is hashed directly into Block 0 so tenants cannot probe each other's prefix timings."
sources:
  - title: "Prompt caching"
    url: "https://platform.claude.com/docs/en/build-with-claude/prompt-caching"
    publisher: "Anthropic (Claude Docs)"
  - title: "Cache diagnostics"
    url: "https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics"
    publisher: "Anthropic (Claude Docs)"
  - title: "Context editing"
    url: "https://platform.claude.com/docs/en/build-with-claude/context-editing"
    publisher: "Anthropic (Claude Docs)"
  - title: "Compaction overview"
    url: "https://platform.claude.com/docs/en/build-with-claude/compaction"
    publisher: "Anthropic (Claude Docs)"
  - title: "Effective context engineering for AI agents"
    url: "https://www.anthropic.com/research/effective-context-engineering-for-ai-agents"
    publisher: "Anthropic Engineering"
  - title: "Prompt caching"
    url: "https://developers.openai.com/api/docs/guides/prompt-caching"
    publisher: "OpenAI Developer Docs"
  - title: "Keep the prefix unchanged"
    url: "https://developers.openai.com/api/docs/guides/keep-prefix-unchanged"
    publisher: "OpenAI Developer Docs"
  - title: "Context caching (Gemini API)"
    url: "https://aistudio.google.com/docs/caching"
    publisher: "Google AI for Developers"
  - title: "Prompt caching for faster model inference"
    url: "https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-caching.html"
    publisher: "AWS (Amazon Bedrock Docs)"
  - title: "Context Engineering for AI Agents: Lessons from Building Manus"
    url: "https://manus.im/blog/Context-Engineering-for-AI-Agents-Lessons-from-Building-Manus"
    publisher: "Manus AI"
  - title: "Automatic Prefix Caching"
    url: "https://docs.vllm.ai/en/latest/features/automatic_prefix_caching/"
    publisher: "vLLM Documentation"
  - title: "SGLang v0.4: Zero-Overhead Batch Scheduler, Cache-Aware Load Balancer, Faster Structured Outputs"
    url: "https://www.lmsys.org/blog/2024-12-04-sglang-v0-4/"
    publisher: "LMSYS / SGLang Team"
related: ["guide:llm-cost-latency-engineering", "guide:mcp-server-token-overhead-benchmark", "guide:context-engineering", "guide:claude-code-memory-context", "guide:multi-agent-orchestration", "glossary:prompt-caching", "glossary:kv-cache", "glossary:context-rot", "tool:vllm", "tool:sglang", "tool:litellm", "tool:portkey"]
---

Single-turn chat apps treat [prompt caching](/glossary/prompt-caching) as a simple optimization: put the system prompt first and move on. Multi-turn autonomous agents operate under completely different physics. In production traces shared by [Manus AI](https://manus.im/blog/Context-Engineering-for-AI-Agents-Lessons-from-Building-Manus), a typical coding or browser task executes roughly 50 tool calls with an **input-to-output token ratio near 100:1**. Every step re-sends the growing prompt history while emitting a short structured tool call.

With late-2026 cache-read multipliers sitting at **`0.1x` down to `0.025x`** (90% to 97.5% off base input), dropping from a 95% [KV-cache](/glossary/kv-cache) hit rate to 0% multiplies total input spend by **6.9x to 13.6x** (up to **8.6x to 16.9x** when misses trigger `1.25x` cache writes, and **10x to 40x** on the cached prefix tokens themselves), spikes time-to-first-token (TTFT), and exhausts rate limits immediately. Worse, on frontier reasoning models, breaking the prompt prefix is no longer just a billing bug—it now **silently strips or rejects preserved thinking blocks**, degrading downstream reasoning quality.

This guide covers the late-2026 cache mechanics across Anthropic, OpenAI, Google Gemini 4, Amazon Bedrock, [vLLM](/tools/vllm), and [SGLang](/tools/sglang), catalogs the eleven byte-level traps that silently destroy cache hit rates in agent loops, and lays out prefix-preserving compaction, TTL, telemetry, and CI testing architectures.

## Why prefix mutation breaks both economics and reasoning in 2026

Every prefix cache—whether hosted behind an API or managed in GPU HBM—hashes the tokenized input from token 0 forward. The moment a single byte diverges at position `i`, every token from `i` to the end of the prompt misses cache and must be re-prefilled.

In 2026, both OpenAI and Anthropic coupled prefix immutability directly to **multi-turn reasoning integrity**:

- **OpenAI (`prefix_mismatch` reasoning drops):** As documented in OpenAI's [Keep the prefix unchanged](https://developers.openai.com/api/docs/guides/keep-prefix-unchanged) guide, newer frontier models **drop reasoning items that follow a prefix change** as part of their safeguards. Editing an earlier message, trimming a historical tool output, or mutating top-level `tools`, `reasoning.effort`, or `text.format` emits `prefix_mismatch` entries in `input_transformations` and forces the model to re-derive prior reasoning from scratch.
- **Anthropic (`preserved-thinking` cryptographic binding):** On late-2026 Claude models with preserved thinking (Opus 5.6/5.5, Sonnet 5.6/5.5, Haiku 5.5, and Fable/Mythos 5.1–5.2—with 5.6 locking thinking permanently on), Anthropic's [context editing](https://platform.claude.com/docs/en/build-with-claude/context-editing) and [compaction](https://platform.claude.com/docs/en/build-with-claude/compaction) docs warn that client-side edits to earlier turns invalidate prefix checks on every subsequent assistant thinking block—either returning a `400` error (`bound to a different conversation`) or dropping the block if `thinking.block_binding.prefix_mismatch_behavior: "drop_block"` is set, which itself breaks the KV cache from that block onward. Note also two December 2026 Messages API primitives: [GA async tools](/news/2026-12-11-anthropic-async-tools-messages-api) require registering `wait_20261101` on turn 1 so later tool declarations do not bust your cached prefix, and the [Resumable Messages beta](/news/2026-12-23-anthropic-resumable-messages-beta) (`resumption-2026-10-08`) rebills prior output tokens as `input_tokens` on each resume turn.

That is why all three frontier labs shipped **append-only mid-conversation mutation primitives** in 2026: instead of mutating byte 0, you append instructions, tool deltas, effort changes, or signed compaction summaries to the tail of the conversation.

## Cross-provider prompt and KV-cache mechanics (verified Dec 31, 2026)

Older 2024–2025 cheat sheets are actively misleading today. OpenAI overhauled its caching architecture starting at GPT-5.6 through GPT-6.3 Astra (adding explicit breakpoints, paid writes, and video cache breakpoints), Anthropic dropped its minimum token floor to 512 tokens on most Claude 5.x models and added automatic caching, Google Gemini 4 and stable Gemini Helium run implicit-only zero-fee caching with encrypted SSD durability, and hosted routers like Vercel AI Gateway's December 26 [`vercel/auto` beta](/news/2026-12-27-vercel-ai-gateway-auto-routing-beta) now pin multi-turn sessions to one model to preserve provider caches.

| Dimension | Anthropic (Claude Messages API) | OpenAI (GPT-5.6 through GPT-6.3 Astra) | OpenAI (Pre-GPT-5.6: GPT-4o / 4.1 / o3 / 5–5.5) | Google Gemini 4 & Helium (Interactions API) | Amazon Bedrock (`Converse` / `InvokeModel` / Responses) | Self-Hosted: vLLM `v0.36.0` APC / SGLang RadixAttention |
| --- | --- | --- | --- | --- | --- | --- |
| **Activation mode** | Opt-in: top-level automatic `cache_control` OR explicit block-level `cache_control` | **Implicit** (default, latest eligible message) OR **explicit-only** (`prompt_cache_options.mode: "explicit"`) + `prompt_cache_breakpoint` | **Implicit only** (no block-level breakpoints) | **Implicit only** (explicit `CachedContent` unsupported on Gemini 4; remains beta on Gemini 3/2.5 `generateContent` as of December 2026) | Explicit (`cachePoint` / `cache_control` / `prompt_cache_breakpoint`) & model-dependent implicit | Enabled by default (`enable_prefix_caching=True` in vLLM; RadixAttention default in SGLang) |
| **Max writes / breakpoints** | **4** breakpoints total (auto uses 1 slot; 20-block lookback per breakpoint) | Up to **4 cache writes** per request (implicit uses 1 slot) | Implicit intervals (reported `cached_tokens` in multiples of **128**) | Continuous prefix match; **trailing 2,050-token window** recomputed per request | **4** checkpoints / writes per request (Nova max cacheable = `20K` tokens) | Bounded by GPU VRAM / DRAM / L3 capacity |
| **Minimum prefix floor** | **512** (most Claude 5.x), **1,024** (Opus 4.8, Sonnet 5, Sonnet 4.6), **2,048** (Opus 4.7), **4,096** (Opus 4.6/4.5, Haiku 4.5) | **1,024 visible input tokens** (excludes hidden OpenAI system tokens) | Typically **1,024** baseline (varies by tools/schemas/reasoning) | **4,096 input tokens** (vs `2,048` on Gemini 2.5) | `512–4,096` per model (**Opus 4.7 requires 4,096 on Bedrock** vs `2,048` on Claude API) | 1 full KV block in vLLM (e.g., 16 tokens) or 1 token/page in SGLang |
| **Write multiplier** | `1.25x` (`5m`) / `2.0x` (`1h`) | `1.25x` (`"30m"` default) / `2.5x` (`"12h"`, Responses API) | `1.0x` (zero write surcharge) | `1.0x` (zero write surcharge, zero storage fee) | Claude: `1.25x` / `2.0x`; GPT-5.6+: `1.25x` (`30m` only) | Compute-only (self-hosted hardware) |
| **Read multiplier (% off)** | `0.1x` (`90%` off) standard; `0.05x` (`95%` off) Opus/Sonnet 5.6 & 5.5; `0.025x` (`97.5%` off) Fable/Mythos 5.1–5.2 | `0.1x` (`90%` off) most; `0.05x` (`95%` off) GPT-6.3 Astra, GPT-6.2 Sol & GPT-6.1 Terra | `0.5x` (GPT-4o), `0.25x` (GPT-4.1/o3), `0.1x` (GPT-5–5.5; none on `*-pro`) | `0.05x` (`95%` off) across Standard, Flex, Batch, Priority tiers | Model-specific cached-read rate (Nova implicit hits save latency only, not billed as reads) | Skips prefill compute (TTFT + throughput win) |
| **TTL & refresh** | `5m` or `1h`, free refresh on hit. **Clock starts at request start.** | `prompt_cache_options.ttl`: `"30m"` or `"12h"`; `30m` hit refreshes `max(expiry, now+30m)` | `prompt_cache_retention`: `"in_memory"` (5–10m) or `"24h"` (~30m typical, up to 24h) | Best-effort up to **24h RAM** + **12h encrypted SSD** (RAM-only for ZDR) | Claude `5m`/`1h`; GPT-5.6+ `30m` only; Nova `5m`; Ergo-1.0 `30m` | LRU in GPU VRAM; SGLang session soft-protection; HiCache DRAM/L3 tiers |
| **Serialization order** | `tools` → `system` → `messages` | Hidden sys → `tools` → `developer` → `input` (**GPT-6.2 appends top-level `instructions` AFTER `input`, uncached**) | Hidden sys → `tools` → `instructions` / `developer` → `input` | `thinking_level` + JSON mode + server tools → `tools` → `system_instruction` → history + schema/grounding + latest turn | `tools` → `system` → `messages` | Exact tokenized prompt from token 0 (including LoRA ID, image hash, `cache_salt`) |
| **Native pre-warming** | `max_tokens: 0` with explicit breakpoint | `prompt_cache_options.prewarm: true` (Responses API) | Manual warmup request | None (Google warns keep-alive pings do not guarantee retention) | Model-dependent | Prefill-only request routed to target worker |
| **ITPM / TPM rate-limit rule** | **Cached reads exempt from ITPM** (uncached + writes count) | **Cached reads count 1:1 toward TPM** | **Cached reads count 1:1 toward TPM** | **Cached reads count 1:1 toward TPM** (discount applies only to spend limits) | **Cached reads exempt from Bedrock ITPM** (Claude & OpenAI models) | Hardware compute/bandwidth bound |

Two subtle details in that table catch multi-provider teams constantly:

1. **The minimum-length break-even paradox:** Prompts shorter than a model's minimum floor (`M`) silently bypass caching with zero error (`0` cached tokens). As [OpenAI's prompt caching guide](https://developers.openai.com/api/docs/guides/prompt-caching) proves in closed form, if a shared prefix of length `L < M` runs across `N` requests with read multiplier `r` and write multiplier `w`, expanding it with useful stable instructions or examples to cross `M` is strictly cheaper whenever:

```text
L > M * (r + (w - r) / N)
```

For `M = 1,024`, `r = 0.1`, `w = 1.25`, and `N = 10` turns, any prefix above `221` tokens is cheaper if padded with helpful stable context to reach `1,024` tokens. Conversely, over-aggressively stripping tool descriptions on [Google Gemini 4](https://aistudio.google.com/docs/caching) so your static prefix falls from `4,200` tokens to `3,900` (below its `4,096`-token floor) can multiply that prefix's input cost by ~`18.6x` (`3,900` uncached tokens vs. `210` cached token-equivalents). Watch how this interacts with tool-definition sizing in our [MCP server token overhead benchmark](/guides/mcp/mcp-server-token-overhead-benchmark).

2. **Platform discrepancies on the same model:** On [Amazon Bedrock](https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-caching.html), Claude Opus 4.7 requires **4,096** minimum tokens rather than the **2,048** documented on [Anthropic's direct API](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) (and legacy Bedrock `bedrock-runtime` does not support Anthropic's top-level automatic caching, while Cross-Region Inference can route consecutive turns across regions and trigger cold writes).

## Eleven byte-level cache-busting traps in agent loops

Most agent frameworks lose 50%–90% of their theoretical cache savings not from exotic bugs, but from eleven repeatable serialization and harness mistakes documented across Anthropic, OpenAI, Gemini, and Manus engineering postmortems:

| # | Trap | Exact invalidation mechanism | Concrete fix |
| --- | --- | --- | --- |
| **1** | **Live timestamps, UUIDs, or session IDs in the system prompt** | A single changing token at the start of the prompt alters every downstream hash from token 0 onward. | Keep system/developer prompts byte-frozen; inject current date, time, and request IDs into the **trailing user message** after the last breakpoint. |
| **2** | **Non-deterministic JSON key ordering** | Go maps, Swift dictionaries, and unordered JS/Python objects shuffle keys inside `tools` schemas and echoed `tool_use` / `function_call` blocks. | Canonicalize all schemas with deterministic key sorting (`sort_keys=True`) and echo raw verbatim assistant/tool-call JSON payloads across turns. |
| **3** | **Adding, removing, or reordering tools mid-session** | `tools` serialize **first** on Anthropic (`tools → system → messages`), **before `system_instruction`** on Gemini 4, and ahead of history on OpenAI. Any edit wipes 100% of downstream cache. | Freeze top-level `tools`; use logit masking, `tool_choice`/`allowed_tools`, `defer_loading` + tool search, or append-only inline tool blocks. |
| **4** | **Changing model, tier, thinking, effort, speed, or format mid-loop** | Caches isolate per model and `service_tier`. Changing `thinking_level` (Gemini 4 Step 1), `thinking` / `output_config.effort` / `speed: "fast"` (Anthropic), or `reasoning.effort` / `text.format` / `text.verbosity` (OpenAI) rewrites rendered hidden prefixes. | Pin model and tier per session. On OpenAI GPT-6+, append `configuration_update` items; on supported Claude 5.x models, pass per-message effort inside an appended `role: "system"` message; on Gemini 4, hold `thinking_level` fixed (changing JSON schema alone preserves Steps 1–3). |
| **5** | **Putting a breakpoint on a volatile block** | Breakpoints write only where declared; placing `cache_control` or `prompt_cache_breakpoint` on a block with a volatile suffix pays a write surcharge on every turn for zero reads. | Anchor explicit breakpoints on the **last immutable block**; use `mode: "explicit"` (OpenAI) or explicit block breakpoints (Anthropic) for high-variance single-turn suffixes. |
| **6** | **Anthropic 20-block lookback overflow** | Anthropic walks backward at most **20 block positions** per breakpoint (a contiguous run of `tool_use` or `tool_result` blocks counts as 1 position on Claude API). Jumping 20+ blocks in one step misses prior writes. | Keep a second static anchor on the system/tools boundary and keep per-turn block jumps below 20 positions. |
| **7** | **OpenAI GPT-6.2 top-level `instructions` trap** | Starting with GPT-6.2, top-level `instructions` append **after `input`** and always bill at the uncached rate even when the rest of the prefix hits cache. | Move reusable system instructions into the initial `developer` message inside `input`; reserve top-level `instructions` strictly for short turn-scoped overrides. |
| **8** | **OpenAI GPT-5.6+ mode switches and in-place message edits** | Writing in `implicit` mode then switching turn 2 to `explicit`-only misses the implicit write; mutating the last user message (`A` → `A + B`) shifts the message boundary; non-initial `developer` messages are not automatic lookup boundaries. | Keep mode consistent, always append a **new message** rather than extending the previous one, and mark reusable mid-thread `developer` messages with explicit breakpoints. |
| **9** | **Gemini 4 `previous_interaction_id` config omission & 2,050-token snapback** | `previous_interaction_id` persists turns only—not `tools`, `system_instruction`, or `generation_config`. Also, follow-up turns adding fewer than `2,050` tokens snap back and re-bill the trailing `2,050` tokens at full input rate. | Resend byte-identical `tools`, `system_instruction`, and `generation_config` every turn; preserve verbatim `thought` and `signature` fields in `store=False` mode; avoid tiny micro-turns when batching is possible. |
| **10** | **Parallel thundering-herd cache-write storm** | On Anthropic and Bedrock, a cache entry becomes readable only **after the first response starts**. Firing 20 parallel subagents or batch workers simultaneously on a cold prefix pays 20 separate cache writes. | Serialize **one** pre-warm request (`max_tokens: 0` on Anthropic; `prompt_cache_options.prewarm: true` on OpenAI Responses API) and await its start before fanning out workers. |
| **11** | **In-place history pruning or tool-output truncation** | Rewriting turn 3 inside a 30-turn loop invalidates turns 3–30 in the KV cache and trips frontier thinking-block mismatch checks. | Truncate oversized tool outputs **before their first insertion** into context; leave historical turns strictly append-only until an explicit epoch compaction boundary. |

## Controlling the tool catalog without busting the cache

In complex agents, you rarely want every tool callable on every step (for instance, disabling write tools during a planning step or loading domain tools only after intent classification). Mutating the top-level `tools` array destroys the prefix on all three providers because `tools` serialize at the front of the prompt.

Four verified patterns keep the prefix frozen while still governing which tools the agent can invoke:

1. **State-machine logit masking (self-hosted / custom inference):** [Manus AI](https://manus.im/blog/Context-Engineering-for-AI-Agents-Lessons-from-Building-Manus) keeps its entire tool catalog permanently frozen in the cached prefix and uses a context-aware finite state machine to mask disallowed tool-name tokens during decoding. Consistent namespace prefixes (`browser_*`, `shell_*`, `file_*`) let the runtime constrain decoding to an entire tool family via response prefill without touching a single prompt byte—and prevent the model from getting confused when old turns reference tools that disappeared from the schema.
2. **Anthropic append-only tool control:** Declare the stable tool universe upfront with `defer_loading: true`, or append `tool_addition` and `tool_removal` content blocks inside mid-conversation `role: "system"` messages (available under Anthropic's `inline-tools-2026-09-15` beta as of December 2026, supporting `tool_reference`, `mcp_tool_reference`, `mcp_toolset_reference`, or inline schemas).
3. **OpenAI frozen-catalog controls:** Leave top-level `tools` untouched and restrict callable tools via `tool_choice: "none"`, `tool_choice` with `allowed_tools`, `defer_loading: true` tool search, or developer-role `additional_tools` input items appended to the conversation (which also survive OpenAI server-side compaction).
4. **Google Gemini 4 deferred tool search:** Enable `{"type": "tool_search"}` with `defer_loading: true`. Gemini 4 automatically sorts deferred tool stubs alphabetically by `name` (eliminating insertion-order variance) and appends full schemas inline as `tool_search_call` / `tool_search_result` turns without modifying Step 2.

## Prefix-preserving compaction, context editing, and subagent offloading

Long-running agents inevitably confront [context rot](/glossary/context-rot) and context-window limits. The worst mistake engineers make here is **sliding-window truncation**—dropping the oldest message on every turn once history crosses a cap. Dropping index 0 shifts every remaining turn backward on every single step, producing a **0% message-cache hit rate** and repeatedly invalidating preserved thinking blocks.

Replace sliding windows with three cache-aligned context management patterns (see also [context engineering](/guides/prompting/context-engineering) and [Claude Code memory and context](/guides/configuration/claude-code-memory-context)):

### 1. Epoch-based append-only compaction

Run strictly append-only inside an **epoch** (achieving 90%–98% cache reads across 20–50 turns) until you hit a deliberate token threshold (for example, 120K–180K tokens) or a clean phase boundary, then compact **once** into a fresh epoch and amortize that single cache write over the next 20–50 turns.

- **Anthropic server-side compaction (`compact-2026-09-04`):** Pass identical `system` and `tools` so the summarization pass itself reads from the warm prefix cache. For latency-sensitive loops, [Anthropic's compaction architecture](https://platform.claude.com/docs/en/build-with-claude/compaction) supports **background compaction**: trigger summarization asynchronously while the main agent keeps appending turns to the full history, then prepend the signed `compaction` block ahead of *only* the turns appended since the trigger—preserving their bound thinking blocks. Place a `cache_control` breakpoint directly on the `compaction` block to anchor the new epoch.
- **Amortized tool-result clearing (`clear_tool_uses_20250919`):** Clearing stale tool outputs inside [Anthropic context editing](https://platform.claude.com/docs/en/build-with-claude/context-editing) invalidates the cache at the edit point. Always set `clear_at_least` so clearing fires only when enough stale tokens will be reclaimed to outweigh the one-time cache-write penalty (paired with `trigger`, `keep`, and `exclude_tools`). In Anthropic's 100-turn web-search benchmark, amortized context editing cut token usage by **84%** and improved task performance by **29%** alone (**39%** when paired with file-based memory).
- **OpenAI server-side compaction:** Enable `context_management: [{type: "compaction", compact_threshold: ...}]` or call `/responses/compact` to generate an opaque encrypted `compaction` item that automatically preserves subsequent reasoning items, `configuration_update` settings, and `additional_tools` declarations.

### 2. Restorable externalization and tail recitation

Both [Manus AI](https://manus.im/blog/Context-Engineering-for-AI-Agents-Lessons-from-Building-Manus) and [Anthropic Engineering](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents) emphasize **restorable compression**: truncate massive logs, DOM dumps, or search results *before* inserting them into context, while keeping their file path or URL in the observation so the agent can re-read them on demand. Keep failed tool errors inside the append-only log rather than scrubbing them—scrubbing busts the cache and removes the failure signal that stops the model from repeating the mistake. To keep focus across 50-turn loops without editing earlier turns, rewrite a compact checklist (`todo.md`) at the **tail** of the context.

### 3. Subagent offloading without prefix pollution

When a lead agent needs to search 40 files or scrape 15 web pages, do not dump 60,000 raw exploratory tokens into the lead loop. Delegate exploration to disposable subagents ([multi-agent orchestration](/guides/advanced/multi-agent-orchestration)) that absorb the messy tool outputs in isolated windows and return a **1,000–2,000 token distilled brief** to the lead agent's append-only tail. If those subagents share the parent's static system prompt and tool catalog—and you serialized one pre-warm call first—they even reuse the parent's base prefix cache.

## TTL races, human-in-the-loop pauses, and mixed-TTL ordering

Even an append-only loop bleeds money when cache entries silently expire between turns. Watch three TTL mechanics:

1. **Anthropic's request-start TTL clock:** [Anthropic's prompt caching docs](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) explicitly specify that the 5-minute TTL starts at **request start**, not when the response finishes streaming. If an agent turn spends 2.5 minutes thinking and streaming and then pauses 3 minutes waiting for a CI suite or human approval, elapsed wall time is 5.5 minutes—your next turn pays a cold write.
2. **Extended-TTL break-even math:** Paying `2.0x` once for Anthropic's `1h` TTL instead of paying `1.25x` twice on a `5m` miss saves `20%` on write spend alone before counting read discounts. On OpenAI GPT-5.6+ Responses API, `2.5x` (`"12h"`) breaks even against two `1.25x` (`"30m"`) writes on the **very first avoided cold rewrite**. Upgrade any loop with HITL approvals, slow sandbox builds, or multi-minute subagents to extended TTL.
3. **Mixed-TTL breakpoint ordering (strictly longest-first):**
   - **Anthropic:** A `1h` breakpoint **must precede** any `5m` breakpoint. Reading a `5m` entry refreshes its `5m` clock even if the request specifies `1h`, and a miss at a later `1h` breakpoint suppresses counting an earlier `5m` hit.
   - **OpenAI GPT-5.6+:** Each token is billed once at the **longest** TTL covering it. Placing `"30m"` at 2,000 tokens and `"12h"` at 5,000 bills *all 5,000 tokens* at `2.5x`, and upgrading a live `"30m"` prefix to `"12h"` re-bills the entire prefix at `2.5x` with zero credit. Always place `"12h"` on the static system/knowledge prefix and `"30m"` on the growing conversation tail.
   - **Gemini 4:** Do not build keep-alive pingers—Google explicitly documents that periodic priming requests do **not** guarantee retention on implicit caches. Cluster related requests tightly in time instead.

## Open-weight self-hosted KV-cache engineering: vLLM vs SGLang

When you run multi-turn agents against open-weight models on your own GPUs, prefix caching shifts from API billing rules to memory hierarchy and cluster routing.

### vLLM Automatic Prefix Caching (APC)

[vLLM's Automatic Prefix Caching](https://docs.vllm.ai/en/latest/features/automatic_prefix_caching/) builds on PagedAttention fixed-size KV blocks, computing chained hashes `hash(parent_block_hash, block_tokens, extra_hashes)` where `extra_hashes` includes LoRA adapter IDs, multimodal image hashes, and tenant salts. On December 25, 2026, [**vLLM `v0.36.0`**](/news/2026-12-25-vllm-0-36-0-rust-messages-fa4-fp8-kv) added Hopper FA4 FP8-KV support, hybrid NVFP4/FP8 KV caching for tighter VRAM packing, and Rust `/v1/messages` fixes specifically targeting Claude Code cache-prefix stability (while on Apple Silicon local runs, Ollama `v0.40.26` added MLX cache preservation across Claude Code edits):

- **Block alignment & hash algorithm:** Only full KV blocks are cached; one changed token recomputes its block and all downstream blocks. vLLM defaults to `sha256` (pass `--prefix-caching-hash-algo sha256_cbor` for reproducible cross-environment hashing; avoid non-cryptographic `xxhash` in multi-tenant environments due to collision risk).
- **Multi-tenant side-channel protection:** Pass a per-tenant `cache_salt` (hashed into Block 0) to prevent cross-tenant prefix timing probes with zero runtime overhead.
- **Hybrid SSM/Mamba & Gated DeltaNet checkpoints:** For hybrid architectures, enable `--enable-mamba-shared-prefix-checkpoint` with `--prefix-match-unit 64` to save checkpoints at shared-prefix boundaries. vLLM's eviction policy automatically preserves the `t-1` state in normal LRU so **one-turn tool-retry rollbacks** still hit cache while older `t-2` states evict first.

### SGLang RadixAttention, session protection, `sgl-router`, and HiCache

[SGLang](https://www.lmsys.org/blog/2024-12-04-sglang-v0-4/) stores GPU KV tensors in a **compressed radix tree (prefix trie)** with token/page granularity and recursive leaf-first LRU eviction, handling branching multi-agent and tree-of-thought workloads without fixed-block waste:

- **Session-aware eviction (`--enable-session-radix-cache`):** Tag active multi-turn loops with a `session_id` so SGLang evicts unreferenced KV entries before active-session leaves across Full, sliding-window, and Mamba layers—and always invoke `/close_session` on completion or error so finished loops release VRAM back to normal LRU.
- **Cache-aware load balancing (`sgl-router`):** Round-robin load balancing destroys KV locality across GPU replicas. SGLang's Rust-based `sgl-router` tracks an approximate radix tree per worker, balancing prefix-match ratio against queue depth—achieving up to **1.9x throughput** (`158,596` vs `82,665` tok/s) and **3.8x higher cache hit rate** (`75%` vs `20%`) over round-robin in SGLang v0.4 benchmarks on 8×A100 GPUs. Use standalone workers behind `sgl-router` rather than native in-process `--dp-size` (which lacks cache-aware routing), and pair with Data-Parallel Attention (`--attn-dp-size`) for MLA models like DeepSeek so single-KV-head caches are not duplicated across tensor-parallel ranks.
- **3-tier Hierarchical KV Caching (HiCache):** Offload evicted KV blocks from **L1 GPU HBM** (instance-private) → **L2 CPU DRAM** (node-local, instance-private) → **L3 cluster-shared storage** (Mooncake RDMA, HF3FS, NIXL, AIBrix, or LMCache), overlapping transfer with compute so long-paused multi-turn agent loops reload warm KV blocks across nodes without full prefill.

## Telemetry asymmetries, diagnostics APIs, and CI regression gates

A single accounting bug makes half of production dashboards lie about cache hit rates. Look at how differently each API defines `input_tokens`:

| Provider / API | Usage fields | Does `input_tokens` include cached/written tokens? | Correct total input denominator |
| --- | --- | --- | --- |
| **Anthropic Messages API** | `input_tokens`, `cache_read_input_tokens`, `cache_creation_input_tokens` | **No** (`input_tokens` = only tokens after last breakpoint) | `input_tokens + cache_read_input_tokens + cache_creation_input_tokens` |
| **Amazon Bedrock Converse** | `inputTokens`, `cacheReadInputTokens`, `cacheWriteInputTokens` | **No** | `inputTokens + cacheReadInputTokens + cacheWriteInputTokens` |
| **OpenAI Responses (GPT-5.6+)** | `input_tokens`, `input_tokens_details.{cached_tokens, cache_write_tokens}` | **Yes** | `input_tokens` |
| **OpenAI Chat / Pre-5.6** | `prompt_tokens`, `prompt_tokens_details.cached_tokens` | **Yes** | `prompt_tokens` |
| **Gemini 4 Interactions API** | `usage.total_input_tokens`, `usage.total_cached_tokens` | **Yes** | `total_input_tokens` |
| **vLLM** | `prompt_tokens`, `prompt_tokens_details.cached_tokens` (`vllm:prefix_cache_hits` / `queries`) | **Yes** | `prompt_tokens` |

Dividing `cache_read_input_tokens / input_tokens` on Anthropic or Bedrock produces nonsensical hit rates above 100% (or division by zero). Normalize every gateway metric (whether using [LiteLLM](/tools/litellm), [Portkey](/tools/portkey), or a custom proxy) to the canonical denominator above—and remember that on Gemini 4 long decodes, context sizing should sum `initial_input_tokens + total_output_tokens + total_thought_tokens` rather than `total_input_tokens`.

### Wire zero-cost prefix-hash checks and first-party diagnostics into CI

Treat cache-hit regressions like build breaks using a two-layer gate:

```python
import hashlib
import json

def canonical_prefix_hash(
    tools: list[dict], system: str, prefix_messages: list[dict]
) -> str:
    """Deterministic byte hash of tools, system prompt, and a message prefix."""
    payload = {
        "tools": tools,
        "system": system,
        "prefix_messages": prefix_messages,
    }
    encoded = json.dumps(payload, sort_keys=True, separators=(",", ":")).encode("utf-8")
    return hashlib.sha256(encoded).hexdigest()

# Unit test on consecutive turns t1 -> t2 (zero API cost):
# k = len(t1.messages)
# assert len(t2.messages) > k
# assert canonical_prefix_hash(t2.tools, t2.system, t2.messages[:k]) == \
#        canonical_prefix_hash(t1.tools, t1.system, t1.messages)
```

1. **PR unit-test gate (zero API cost):** Serialize `tools`, `system`, and `messages[:k]` across simulated consecutive turns and assert byte-identical SHA-256 hashes (hashing both the sorted canonical view to catch structural mutations and the exact wire-serialized JSON bytes emitted by your HTTP client to catch unsorted key-order drift). This catches injected timestamps, unsorted tool maps, and accidental middleware edits before code leaves a developer's laptop.
2. **Staging first-party diagnostics gate (ZDR-compatible):** Both Anthropic and OpenAI shipped structured cache-miss diagnostics that store only cryptographic hashes and token estimates:
   - **Anthropic ([Cache diagnostics](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics)):** Pass `diagnostics: {"previous_message_id": r1.id}` on turn 2 (`null` on turn 1) and fail staging tests if `diagnostics.cache_miss_reason` is non-null or `diagnostics.cache_miss_reason.type` returns `tools_changed`, `system_changed`, `messages_changed`, or `model_changed`.
   - **OpenAI (`prompt_cache_options.comparison_response_id`):** Pass turn 1's response ID on turn 2 in the Responses API and assert both `prompt_cache_diagnostics.type == "cache_hit"` and zero `prefix_mismatch` entries in `input_transformations`.

Pair these prefix invariants with end-to-end budget tracking in our [LLM cost and latency engineering guide](/guides/advanced/llm-cost-latency-engineering) so cache hit rate, TTFT, and p95 cost stay visible on every release.

To turn those cache rules into a reproducible per-task dollar budget across 5-minute TTL misses, pinned tool-loop breakpoints, 1-hour break-even points, and retries, use our [coding-agent cost budget model](/guides/advanced/coding-agent-cost-budget-retries-caching).

## Continue exploring

- [LLM Cost and Latency Engineering: Caching, Right-Sizing, and p95 Budgets](/guides/advanced/llm-cost-latency-engineering) — Broader spend and tail-latency budgeting across routing, batching, and model sizing.
- [MCP Server Token Overhead Benchmark](/guides/mcp/mcp-server-token-overhead-benchmark) — Measured context-window cost of 16 real MCP servers and how tool-schema bloat interacts with prefix floors.
- [Context Engineering for AI Agents](/guides/prompting/context-engineering) — Structuring instructions, observations, and memory boundaries across long-horizon agent runs.
- [Multi-Agent Orchestration](/guides/advanced/multi-agent-orchestration) — Isolating noisy exploratory loops inside subagents to keep the parent prefix append-only and compact.
