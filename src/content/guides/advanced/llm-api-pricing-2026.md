---
title: "LLM API Pricing in 2026: Every Major Model Compared"
description: "Per-million-token prices for Claude, GPT-6.3, Gemini 4, Meta Muse, DeepSeek, Mistral, and Grok — plus caching and batch discounts — verified Dec 14, 2026."
seoTitle: "LLM API Pricing 2026: Claude, GPT, Gemini, DeepSeek Per-Token Costs"
seoDescription: "Dec 2026 LLM API prices per MTok for Claude, GPT-6.3, Gemini 4, Muse, DeepSeek, Mistral & Grok — plus caching/batch math and an interactive cost estimator."
author: "Imtiaz Rayhan"
date: 2026-07-01
freshness: "tier1"
updated: 2026-12-14
reviewed: 2026-12-14
color: "green"
topics: ["llm-app-dev", "devops-infra"]
tags: ["pricing", "llm-api", "costs", "comparison", "data"]
featured: true
summary: "Verified Dec 14, 2026: Flagships (in/out per MTok) Fable 5.2 & GPT-6.3 Astra $8/$40, Opus 5.5 & Gemini 4 Argon/Carbon $4/$20; workhorses Sonnet 5.5 & GPT-6.2 Sol $2/$10, Flash $0.75/$3.75; budget Muse Ember 1.1 $0.07/$0.35, Haiku 5.5 & Luna $0.10/$0.50. Caching 90–95% off, batch 50% — model monthly spend in our interactive cost estimator below."
keyTakeaways:
  - "Three durable price tiers exist across every vendor: frontier ($4–8 in / $15–40 out), workhorse ($0.75–3 in / $3.75–15 out), and budget ($0.07–0.30 in / $0.35–2.50 out) — with Meta Muse Ember 1.1 ($0.07/$0.35) pushing the budget floor even lower in December 2026."
  - "Output costs 3–6x input everywhere, and reasoning/thinking tokens bill as output — so GPT-6.3 Astra's unchanged $8/$40 list rate still cuts per-task spend when it uses fewer output tokens, and single-pass decision models like Cloudflare Clef 2 ($0.24 input / $0 output) bypass output billing altogether."
  - "The discount stack is the real price list: prompt-cache reads run ~0.02–0.1x input across vendors, batch APIs take 50% off (20% on xAI), and they compose — cached batch input can cost ~5% of list."
  - "Open-weights models (Mistral Large 4 at $0.70/$2.10, DeepSeek V4.1 Flash at $0.15/$0.60 off-peak, plus hosted Qwen/Kimi/GLM) undercut proprietary mid-tiers — at the cost of operating the integration yourself."
  - "Prices churn — this page is refreshed on a cadence (date stamped above), and every number here was verified against vendor pricing pages, never aggregators."
faq:
  - q: "What's the cheapest good LLM API in 2026?"
    a: "Depends on the floor you need. For high-volume mechanical work and subagent loops, Meta Muse Ember 1.1 ($0.07/$0.35, $0.002 cached), Claude Haiku 5.5 ($0.10/$0.50 up to 100K tokens), GPT-6 Luna ($0.10/$0.50), Mistral Small 4 ($0.15/$0.60), and DeepSeek V4.1 Flash ($0.15/$0.60 off-peak) define the budget tier as of December 2026 (plus Cloudflare Clef 2 at $0.24 input / $0 output for discrete classification/routing decisions). For workhorse coding and agent loops, Claude Sonnet 5.5 ($2/$10), GPT-6.2 Sol ($2/$10), GPT-6.1 Terra ($1/$5), Gemini 4 Hydrogen ($1.50/$7.50), and Gemini 3.8/3.6 Flash ($0.75/$3.75 through December 31, 2026) lead."
  - q: "How do prompt caching and batch discounts actually combine?"
    a: "Multiplicatively, on most platforms. Example on Claude: batch halves list price, and cache reads are 0.025–0.1x input — Anthropic's batch+cache pricing means a cached input token in a batch job costs ~5% of the standard input rate. Structuring for cacheable prefixes and routing offline work to batch APIs are the two highest-ROI cost moves before touching model choice. You can model your exact monthly input/output volumes, cache hit rate, and Batch API discount across 19 models with the interactive monthly API cost estimator on this page."
  - q: "Do 1M-token context windows cost extra?"
    a: "On Anthropic, no for the top models — Fable 5.2, Opus 5.5, and Sonnet 5.5 include the full 1M window at flat per-token pricing, while Haiku 5.5 steps from $0.10/$0.50 up to $0.50/$2.50 above 100K tokens. Others tier: OpenAI bills any GPT-6 request (including GPT-6.3 Astra) above 272K input tokens at 2x input and 1.5x output for the full request, Gemini 3.1 Pro doubles input beyond 200K (while Gemini 4 and Flash models price flat across 1M), Meta Muse Ember 1.1 charges no long-context premium, and xAI charges 2x on Grok prompts of 200K+."
  - q: "Why do you only cite vendor pricing pages?"
    a: "Because third-party price aggregators drift stale within weeks and propagate each other's errors. Every figure on this page was checked against vendor pricing or docs pages on the date stamped above; anything we couldn't verify that way is omitted rather than guessed."
sources:
  - title: "Claude API Pricing"
    url: "https://platform.claude.com/docs/en/about-claude/pricing"
    publisher: "Anthropic"
  - title: "Introducing GPT-6.3 Astra"
    url: "https://openai.com/index/introducing-gpt-6-3-astra/"
    publisher: "OpenAI"
  - title: "GPT-6.3 Astra Model Documentation"
    url: "https://developers.openai.com/api/docs/models/gpt-6.3-astra"
    publisher: "OpenAI"
  - title: "Gemini API Pricing"
    url: "https://aistudio.google.com/docs/pricing"
    publisher: "Google"
  - title: "DeepSeek Models & Pricing"
    url: "https://api-docs.deepseek.com/quick_start/pricing/"
    publisher: "DeepSeek"
  - title: "Mistral AI Pricing"
    url: "https://mistral.ai/pricing/"
    publisher: "Mistral AI"
  - title: "xAI / Grok Models & Pricing"
    url: "https://docs.grok.com/developers/models"
    publisher: "xAI"
  - title: "Build for everyday coding and agent workflows with Muse Ember 1.1"
    url: "https://dev.meta.ai/resources/blog/build-with-muse-ember-1-1"
    publisher: "Meta"
  - title: "Cloudflare Workers AI: Clef 2 Model Documentation"
    url: "https://developers.cloudflare.com/workers-ai/models/clef-2/"
    publisher: "Cloudflare"
  - title: "Together AI Serverless Pricing"
    url: "https://www.together.ai/pricing"
    publisher: "Together AI"
  - title: "Fireworks AI Serverless Pricing"
    url: "https://docs.fireworks.ai/serverless/pricing"
    publisher: "Fireworks AI"
related: ["guide:llm-cost-latency-engineering", "guide:llm-context-windows-compared", "glossary:prompt-caching", "glossary:batch-inference", "guide:claude-vs-gpt-vs-gemini-coding", "guide:calling-any-model-gateways", "guide:litellm-vs-openrouter"]
audience: ["ai-engineers", "analysts"]
---

All prices are **USD per million [tokens](/glossary/llm-token), standard tier**, verified against vendor pricing and launch docs as of **December 14, 2026**. Use the **interactive monthly API cost estimator** above to model your own input/output volumes, prompt-cache hit rate, and Batch API discount across 19 models, or inspect the vendor-by-vendor tables below. Prices change quickly; this page is maintained on a refresh cadence (the `Updated` date above is the source of truth), and numbers we couldn't verify against vendor docs are omitted rather than estimated.

## Anthropic (Claude)

| Model | Input | Output | Batch (in/out) | Context |
| --- | --- | --- | --- | --- |
| Claude Fable 5.2 (`claude-fable-5-2`) | $8.00 | $40.00 | $4.00 / $20.00 | 1M |
| Claude Opus 5.5 (`claude-opus-5-5`) | $4.00 | $20.00 | $2.00 / $10.00 | 1M |
| Claude Sonnet 5.5 (`claude-sonnet-5-5`) | $2.00 | $10.00 | $1.00 / $5.00 | 1M |
| Claude Haiku 5.5 (`claude-haiku-5-5`) | $0.10 (≤100K) / $0.50 (>100K) | $0.50 / $2.50 | $0.05 / $0.25 (≤100K) | 1M |

Anthropic's fall 2026 refresh cut both ends of the lineup: **Claude Fable 5.2** dropped from $10/$50 to **$8/$40**, **Opus 5.5** dropped from $5/$25 to **$4/$20**, **Sonnet 5.5** held the **$2/$10** workhorse line, and **Haiku 5.5** plunged from Haiku 4.5's $1/$5 down to **$0.10/$0.50** for prompts ≤100K tokens while expanding to a full 1M context window (prompts over 100K bill at $0.50/$2.50). Fable 5.2, Opus 5.5, and Sonnet 5.5 include the full 1M window at flat per-token pricing with no long-context surcharge. Prompt-cache reads run 2.5%–10% of base input depending on model, Message Batches take 50% off and **stack with caching**, and US-only inference carries a 1.1x multiplier.

## OpenAI (GPT)

| Model | Input | Cached input | Output | Batch | Context |
| --- | --- | --- | --- | --- | --- |
| GPT-6.3 Astra (`gpt-6.3-astra`) | $8.00 | $0.40 | $40.00 | 50% off | 1.05M |
| GPT-6.2 Sol (`gpt-6.2-sol`) | $2.00 | $0.10 | $10.00 | 50% off | 1.05M |
| GPT-6.1 Terra (`gpt-6.1-terra`) | $1.00 | $0.05 | $5.00 | 50% off | 1.05M |
| GPT-6 Luna (`gpt-6-luna`) | $0.10 | $0.01 | $0.50 | 50% off | 1.05M |
| GPT-5.6 Terra (legacy) | $2.00 | $0.20 | $12.00 | 50% off | ~1M |
| GPT-5.4 / GPT-4.1 (legacy) | $2.00–$2.50 | $0.20–$0.25 | $8.00–$15.00 | 50% off | ~1M |

OpenAI's **GPT-6 generation** (Astra / Sol / Terra / Luna) replaced GPT-5.6 as the primary API lineup in late 2026, and on December 11 OpenAI shipped [**GPT-6.3 Astra** (`gpt-6.3-astra`)](/news/2026-12-13-openai-gpt-6-3-astra) to replace `gpt-6.2-astra` at unchanged short-context pricing (**$8/$40**, $0.40 cached input, $10/$20 cache writes for 30m/12h retention) with 25% faster serving, native audio/video inputs, and beta 24-hour persistent reasoning (note: `gpt-6.3-astra` drops Pro mode and Ultrafast service tiers, keeping Fast at 2x standard). All four GPT-6 tiers standardize on a **1.05M-token context window** and 128K max output, with **GPT-6.2 Sol** matching Claude Sonnet 5.5 at **$2/$10** and **GPT-6 Luna** matching Haiku 5.5 at **$0.10/$0.50**. Cached inputs discount to 5%–10% of standard input, Batch API takes 50% off (24-hour window), **Background** mode cuts 30% (2-hour SLA) or 40% (8-hour SLA), and regional/FedRAMP data-residency endpoints add ~10%. The headline rates are not flat across the window: on every GPT-6 model, a request with more than 272K input tokens bills at 2x input and cache rates ($16/$0.80 on Astra) and 1.5x output ($60 on Astra) for the full request.

## Google (Gemini API)

| Model | Input | Output | Batch | Context |
| --- | --- | --- | --- | --- |
| Gemini 4 Argon / Carbon | $4.00 | $20.00 | 50% off | 1M |
| Gemini 4 Neon | $3.00 | $15.00 | 50% off | 1M |
| Gemini 4 Hydrogen | $1.50 | $7.50 | 50% off | 1M |
| Gemini 3.1 Pro | $2.00 (≤200K) / $4.00 (>200K) | $12.00 / $18.00 | 50% off | 1M |
| Gemini 3.8 / 3.6 Flash | $0.75 through Dec 31, 2026; $1.50 from Jan 1, 2027 | $3.75 through Dec 31, 2026; $7.50 from Jan 1, 2027 | 50% off | 1M |
| Gemini Flash-Lite (3.5 / 3.1 / 2.5) | $0.30 / $0.25 / $0.10 | $2.50 / $1.50 / $0.40 | 50% off | 1M |

Google rolled out the **Gemini 4 family** — Argon and Carbon for flagship reasoning at **$4/$20** (standard rate since December 1, 2026 after the $2/$10 November intro window ended), Neon at **$3/$15**, and Hydrogen for agentic execution at a flat **$1.50/$7.50** — alongside **Gemini 3.8/3.6 Flash** ($0.75/$3.75 through December 31, 2026, doubling to $1.50/$7.50 on January 1, 2027) across a standardized **1M-token context window**. Remember three Gemini-specific billing rules: thinking/reasoning tokens bill at the **output** rate, **Gemini 3.1 Pro** still doubles input beyond 200K tokens (whereas Flash and Gemini 4 price flat across 1M), and Context Caching adds an hourly storage fee per million cached tokens. Google Search Grounding includes a monthly free allowance (5,000 requests) then bills ~$14 per 1,000 requests.

## DeepSeek, Mistral, Meta, xAI & Specialized Models

| Model | Input | Output | Notes |
| --- | --- | --- | --- |
| Meta Muse Ember 1.1 | $0.07 | $0.35 | Cached input $0.002; flat context; Meta Model API, OpenRouter, Vercel |
| Cloudflare Clef 2 (`@cf/cloudflare/clef-2`) | $0.24 | $0.00 | Single-pass Apache-2.0 multimodal decision model (65K ctx, up to 32 images) |
| DeepSeek V4.1 Flash | $0.30 peak / $0.15 off-peak | $1.20 / $0.60 | Cache hits $0.006 / $0.003; 1M context, 384K max output |
| DeepSeek V4 Pro | $1.32 peak / $0.66 off-peak | $3.96 / $1.98 | Cache hits $0.044 / $0.022; 1M context, 384K max output |
| Mistral Large 4 | $0.70 | $2.10 | Open weights released Oct 2026 (1.05T MoE / 52B active); batch 50% |
| Mistral Small 4 | $0.15 | $0.60 | Budget tier; 256K context |
| Codestral (deprecated) | $0.30 | $0.90 | Deprecated Nov 30, 2026; retires Dec 31, 2026 |
| Grok 4.7 / 4.6 (xAI) | $2.00 (<200K) / $4.00 (≥200K) | $6.00 / $12.00 | Cached input $0.50; 500K context; batch 20% off; US-only +10% |
| Grok 4.3 (xAI) | $1.25 (<200K) / $2.50 (≥200K) | $2.50 / $5.00 | 1M context; batch 20% off |

December 2026 introduced two sharp budget shifts covered in our [week 50 AI recap](/news/weekly-recap-2026-w50): **Meta Muse Ember 1.1** launched for high-volume multimodal coding and subagent loops at **$0.07/$0.35** ($0.002 cached input, no long-context premium — 30% below v1.0, across Meta Model API, OpenRouter, Vercel, OpenCode, Oracle, and Google Cloud), and [**Cloudflare Clef 2**](/news/2026-12-14-cloudflare-clef-2-open-weight-decision-model) shipped on Workers AI at **$0.24/1M input and $0 output** for single-pass routing, classification, and tool-gating decisions.

[DeepSeek](/tools/deepseek) continues running **peak/off-peak pricing** (off-peak is half of peak, covering all hours outside 01:00–04:00 and 06:00–10:00 UTC on weekdays excluding Chinese public holidays), with **DeepSeek V4.1 Flash** at $0.15/$0.60 off-peak ($0.30/$1.20 peak); server-side search and web-fetch tool calls are no longer billed separately (only appended context tokens bill). **Mistral Large 4** ("Le Chonk") lists on La Plateforme at **$0.70/$2.10**, while `codestral-25-08` retires on December 31, 2026. xAI lists **Grok 4.7** at **$2.00/$6.00**, matching Grok 4.6 (cached input $0.50, Batch API 20% off rather than 50%), with a 2x surcharge once a prompt crosses 200K tokens.

## Open-weights via hosts

Reference serverless prices on third-party inference hosts ([Together AI](/tools/together-ai) and [Fireworks AI](/tools/fireworks-ai), verified from each host's pricing page):

| Model | Together (in/out) | Fireworks (in/out) |
| --- | --- | --- |
| DeepSeek V4.1 Flash (1017) | $0.30 / $1.20 | $0.30 / $1.20 |
| DeepSeek V4 Pro (0813) | $1.32 / $3.96 | — |
| Kimi K3.1 Pro | $2.00 / $10.00 | $2.00 / $10.00 |
| Kimi K3 | $3.00 / $15.00 | $3.00 / $15.00 |
| Qwen4 Max / Qwen 3.8 Max | $1.50 / $4.50 (Qwen4 Max) | $2.00 / $6.00 (Qwen 3.8 Max) |
| Qwen 3.7 Plus / 3.8 Flash | $0.32 / $1.28 · $0.15 / $0.47 | — |
| GLM-5.3 / GLM-5.3 Flash | $1.40 / $4.40 · $0.15 / $0.50 | $1.40 / $4.40 · $0.15 / $0.50 |
| GPT-OSS-120B | $0.15 / $0.60 | — |

Hosted open-weights now sit right alongside — and sometimes above — proprietary workhorses: Kimi K3.1 Pro ($2/$10) matches and Kimi K3 ($3/$15) exceeds Claude Sonnet 5.5 and GPT-6.2 Sol ($2/$10), while Mistral Large 4 ($0.70/$2.10), DeepSeek V4.1 Flash ($0.30/$1.20 serverless, $0.15/$0.60 direct off-peak), and GLM-5.3 Flash ($0.15/$0.50) keep intense downward pressure on the mid-tier. Those rates are the real benchmark for any [self-host decision](/guides/mlops/self-host-vs-api-llm).

## Reading the table like an engineer

Three structural facts matter more than any single cell. **Output dominates**: at 3–6x input everywhere — and with [reasoning](/glossary/reasoning-model) thinking-tokens billed as output — verbose responses and deep deliberation drive bills more than prompt size. **The discount stack is enormous**: [prompt-cache](/glossary/prompt-caching) reads at ~0.02–0.1x input plus [batch](/glossary/batch-inference) at 50% compose to ~95% off for cacheable offline work — engineering for the stack beats switching vendors. **Tiers beat brands**: every vendor offers frontier/workhorse/budget rungs; [matching the tier to the task](/guides/getting-started/choosing-the-right-model) and measuring **cost per completed task** (not per token) is where the money actually is — the full playbook is [LLM Cost and Latency Engineering](/guides/advanced/llm-cost-latency-engineering).

## Continue exploring

- [LLM Context Windows Compared (2026)](/guides/advanced/llm-context-windows-compared) — Context windows and max output tokens across Claude, GPT, Gemini, DeepSeek, and Grok — the million-token era, what it costs, and what fits in practice.
