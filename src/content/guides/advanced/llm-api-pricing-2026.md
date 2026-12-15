---
title: "LLM API Pricing in 2026: Every Major Model Compared"
description: "Dec 2026 per-MTok LLM API prices for Claude, GPT-6.3, Gemini 4, Muse, DeepSeek, Mistral & Grok—plus real cached monthly workload bills and context cliffs."
seoTitle: "LLM API Pricing 2026: Claude, GPT, Gemini, DeepSeek Per-Token Costs"
seoDescription: "Dec 2026 LLM API prices per MTok for Claude, GPT-6.3, Gemini 4, Muse, DeepSeek, Mistral & Grok—plus cached workload math, billing cliffs, and a cost estimator."
author: "Imtiaz Rayhan"
date: 2026-07-01
freshness: "tier1"
updated: 2026-12-15
reviewed: 2026-12-15
depth: "cornerstone"
color: "green"
topics: ["llm-app-dev", "devops-infra"]
tags: ["pricing", "llm-api", "costs", "comparison", "data"]
featured: true
summary: "Verified Dec 14, 2026: Flagships (in/out per MTok) Fable 5.2 & GPT-6.3 Astra $8/$40, Opus 5.5 & Gemini 4 Argon/Carbon $4/$20; workhorses Sonnet 5.5 & GPT-6.2 Sol $2/$10; budget Muse Ember 1.1 $0.07/$0.35, Haiku 5.5 & Luna $0.10/$0.50. Once caching hits 80%, output drives ~65% of monthly bills—model your workload above or check the cliff math below."
keyTakeaways:
  - "Three durable price bands hold across vendors as of Dec 2026: frontier ($4–$8 in / $15–$40 out), workhorse ($0.75–$3 in / $3.75–$15 out), and budget ($0.07–$0.30 in / $0.35–$2.50 out), with Meta Muse Ember 1.1 ($0.07/$0.35) setting the new budget floor."
  - "On a realistic 50M-input / 5M-output coding-agent workload with 80% prompt-cache hits, output tokens drive 64%–69% of your invoice—and cached GPT-6.1 Terra ($37/mo) undercuts uncached Mistral Large 4 ($45.50/mo) despite a higher headline input rate."
  - "Watch full-request context cliffs: crossing 272K input tokens on GPT-6.3 Astra jumps a single call from $2.32 to $4.64 (+100% for +1.9% tokens), and crossing 100K on Claude Haiku 5.5 jumps cost 5.5x."
  - "Gemini 3.8/3.6 Flash doubles from $0.75/$3.75 to $1.50/$7.50 on January 1, 2027—matching Gemini 4 Hydrogen dollar for dollar, making Hydrogen the smarter default for new builds today."
  - "Batch API (50% off; 20% on xAI) and prompt-cache reads (2%–10% of input) stack multiplicatively on major providers, collapsing a 200M-input offline job from $300/mo on Sonnet/Sol Batch down to $15/mo on Haiku/Luna Batch."
  - "Every figure here was verified directly against official vendor pricing pages (never third-party aggregators) as of December 14, 2026."
faq:
  - q: "What's the cheapest good LLM API in 2026?"
    a: "As of December 14, 2026, the budget floor for high-volume mechanical tasks and subagents is Meta Muse Ember 1.1 ($0.07/$0.35, $0.002 cached), Claude Haiku 5.5 ($0.10/$0.50 up to 100K tokens), GPT-6 Luna ($0.10/$0.50), Mistral Small 4 ($0.15/$0.60), and DeepSeek V4.1 Flash ($0.15/$0.60 off-peak)—plus Cloudflare Clef 2 ($0.24 input / $0 output) for single-pass routing/classification. For workhorse coding and agent loops, Claude Sonnet 5.5 ($2/$10), GPT-6.2 Sol ($2/$10), GPT-6.1 Terra ($1/$5), and Gemini 4 Hydrogen ($1.50/$7.50) lead."
  - q: "Why does prompt caching change which model is actually cheapest?"
    a: "In multi-turn coding and RAG agents (typically ~10:1 input-to-output), hitting an 80% cache-read rate slashes input spend by ~75%+, leaving output tokens as 64%–69% of your total bill. A model with cheap cache reads like GPT-6.1 Terra ($1/$5, $0.05 cached) runs $37/month on 50M in + 5M out—cheaper than uncached Mistral Large 4 ($45.50/month) even though Mistral's headline input rate ($0.70) looks lower."
  - q: "How do prompt caching and batch discounts actually combine?"
    a: "Multiplicatively on major platforms. On Anthropic, Message Batches cut rates 50% and prompt-cache reads run 2.5%–10% of base input, so cached batch input drops to roughly ~5% of list price. Fixing cacheable prefixes and moving offline jobs to Batch API almost always saves more than haggling over vendor list prices. Model your exact mix in the interactive estimator above."
  - q: "Do 1M-token context windows cost extra?"
    a: "It depends strictly on the vendor's cliff rules (as of Dec 14, 2026). Anthropic prices Fable 5.2, Opus 5.5, and Sonnet 5.5 flat across 1M tokens, while Haiku 5.5 jumps 5x above 100K ($0.10/$0.50 to $0.50/$2.50). OpenAI bills every GPT-6 request over 272K input tokens at 2x input and 1.5x output for the entire prompt. Gemini 4 and Flash price flat across 1M while Gemini 3.1 Pro doubles input past 200K; xAI doubles Grok rates at 200K+; Meta Muse Ember 1.1 charges no long-context premium."
  - q: "Why do you only cite vendor pricing pages?"
    a: "Third-party pricing aggregators routinely lag weeks behind quiet rate cuts and cliff changes, and copy each other's mistakes. Every rate here was verified directly on official vendor pricing and launch docs as of December 14, 2026; unverifiable numbers are omitted rather than guessed."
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
related: ["guide:llm-cost-latency-engineering", "guide:llm-context-windows-compared", "guide:claude-plans-compared-2026", "glossary:prompt-caching", "glossary:batch-inference", "guide:claude-vs-gpt-vs-gemini-coding", "guide:calling-any-model-gateways", "guide:litellm-vs-openrouter"]
audience: ["ai-engineers", "analysts"]
---

Headline per-million-[token](/glossary/llm-token) rates are the worst way to estimate an LLM bill. In real production systems, three things warp the raw price table immediately: **prompt-cache hit rates** (which shift ~65% of your bill onto output tokens), **hidden reasoning tokens** (which bill at output rates even when you never display them), and **retroactive long-context cliffs** (where crossing a single token threshold doubles the cost of the entire request).

All list prices below are **USD per million tokens, standard tier**, verified directly against vendor pricing and launch docs as of **December 14, 2026**. Use the **interactive monthly API cost estimator** above to plug in your own traffic profile across 19 models, or inspect the worked monthly bills and vendor tables below.

## What real monthly workloads actually cost (December 2026 math)

To see how list rates diverge from invoices, here are two realistic production workloads calculated directly from the December 14, 2026 vendor schedules.

### Workload A: Multi-turn coding or RAG agent (50M input + 5M output / month)

Agent loops replay system prompts, tool schemas, and repo context on every turn (a ~10:1 input-to-output ratio). Compare uncached spend against an achievable **80% prompt-cache hit rate** (ignoring modest cache-write overhead so the steady-state gap stays clear; Anthropic/Gemini models modeled conservatively at 10% cache reads, OpenAI/DeepSeek/Meta at their published exact cache-read rates):

| Model | Uncached / mo | 80% cached / mo | Output share of cached bill |
| --- | ---: | ---: | ---: |
| Claude Fable 5.2 ($8 / $40) | $600.00 | $312.00 | 64.1% |
| GPT-6.3 Astra ($8 / $40, $0.40 cached) | $600.00 | $296.00 | 67.6% |
| Claude Opus 5.5 ($4 / $20) | $300.00 | $156.00 | 64.1% |
| Claude Sonnet 5.5 ($2 / $10) | $150.00 | $78.00 | 64.1% |
| GPT-6.2 Sol ($2 / $10, $0.10 cached) | $150.00 | $74.00 | 67.6% |
| Gemini 4 Hydrogen ($1.50 / $7.50) | $112.50 | $58.50 | 64.1% |
| **Mistral Large 4 ($0.70 / $2.10, uncached)** | **$45.50** | **$45.50** | 23.1% |
| **GPT-6.1 Terra ($1 / $5, $0.05 cached)** | $75.00 | **$37.00** | 67.6% |
| DeepSeek V4.1 Flash peak ($0.30 / $1.20) | $21.00 | $9.24 | 64.9% |
| DeepSeek V4.1 Flash off-peak ($0.15 / $0.60) | $10.50 | $4.62 | 64.9% |
| Claude Haiku 5.5 (≤100K) / GPT-6 Luna ($0.10 / $0.50) | $7.50 | $3.90 | 64.1% |
| Meta Muse Ember 1.1 ($0.07 / $0.35, $0.002 cached) | $5.25 | **$2.53** | 69.2% |

Notice two things the raw tables hide:
1. **Once caching works, output dominates completely.** On every major cached model, 64%–69% of your monthly bill is output tokens. Cutting verbose prose or capping reasoning effort saves twice as much as shaving input tokens.
2. **A cached mid-tier beats a cheaper uncached rate.** GPT-6.1 Terra lists 43% higher input than Mistral Large 4 ($1.00 vs $0.70), yet at 80% cache hits Terra lands **$8.50/month cheaper ($37.00 vs $45.50)**.

### Workload B: Offline extraction, evals, or batch enrichment (200M input + 20M output / month)

For non-interactive pipelines that tolerate 24-hour asynchronous Batch API turnarounds (50% off list where supported):

| Model & billing mode (Dec 2026) | Monthly cost | Practical note |
| --- | ---: | --- |
| Claude Sonnet 5.5 or GPT-6.2 Sol (Batch) | $300.00 | High-accuracy workhorse extraction |
| Gemini 4 Hydrogen (Batch) | $225.00 | 25% below Sonnet/Sol Batch, flat across 1M context |
| Mistral Large 4 (Batch) | $91.00 | Strong open-weight mid-tier batch option |
| Cloudflare Clef 2 (synchronous, $0 output) | $48.00 | Real-time single-pass classification/routing; zero 24h wait |
| DeepSeek V4.1 Flash (off-peak, synchronous) | $42.00 | Synchronous outside weekday UTC peak windows |
| Meta Muse Ember 1.1 (standard, synchronous) | $21.00 | Beats Batch APIs with zero async queue complexity |
| Claude Haiku 5.5 (≤100K) or GPT-6 Luna (Batch) | **$15.00** | Lowest high-volume batch floor (watch Haiku's 100K cliff) |

## Four billing cliffs that catch production teams off guard

1. **The GPT-6 272K retroactive cliff.** Every GPT-6 model (including `gpt-6.3-astra`) bills requests exceeding **272K input tokens** at **2× input and cache rates and 1.5× output for the entire request**, not just the tokens past 272K. On GPT-6.3 Astra, a `270K in + 4K out` call costs **$2.32**; adding just 5K tokens (`275K in + 4K out`, +1.9% more tokens) jumps the exact same call to **$4.64—literally double**. Put a hard 260K pre-flight trim in your router if you run GPT-6 on long transcripts or repos.
2. **The Claude Haiku 5.5 100K 5× cliff.** Haiku 5.5 looks like a $0.10/$0.50 steal until a single prompt crosses 100K tokens and steps to **$0.50/$2.50**. A `95K in + 2K out` call costs **$0.0105**; a `105K in + 2K out` call jumps **5.5× to $0.0575**. For prompts routinely over 100K tokens, GPT-6 Luna ($0.10/$0.50 up to 272K) or Meta Muse Ember 1.1 ($0.07/$0.35 flat) avoids that step completely.
3. **Gemini 3.8/3.6 Flash's January 1, 2027 doubling.** As of December 14, 2026, Gemini 3.8/3.6 Flash sits at $0.75/$3.75 **only through December 31, 2026**, doubling to **$1.50/$7.50 on January 1, 2027**—identical to Gemini 4 Hydrogen's flat rate. Do not architect a 2027 budget around $0.75 Flash rates; benchmark Gemini 4 Hydrogen or Flash-Lite now.
4. **Hidden reasoning tokens billing as output.** On reasoning models across Anthropic, OpenAI, and Google, chain-of-thought tokens bill at the **output** rate (3×–6× input). If a model spends 4,000 thinking tokens to return a 200-token JSON object, you pay for **4,200 output tokens**—21× what your logs show if you only count visible characters. Always log total billed output tokens and lower `reasoning_effort` on deterministic tasks.

## Anthropic (Claude)

| Model | Input | Output | Batch (in/out) | Context |
| --- | --- | --- | --- | --- |
| Claude Fable 5.2 (`claude-fable-5-2`) | $8.00 | $40.00 | $4.00 / $20.00 | 1M |
| Claude Opus 5.5 (`claude-opus-5-5`) | $4.00 | $20.00 | $2.00 / $10.00 | 1M |
| Claude Sonnet 5.5 (`claude-sonnet-5-5`) | $2.00 | $10.00 | $1.00 / $5.00 | 1M |
| Claude Haiku 5.5 (`claude-haiku-5-5`) | $0.10 (≤100K) / $0.50 (>100K) | $0.50 / $2.50 | $0.05 / $0.25 (≤100K) | 1M |

Anthropic's fall 2026 lineup cuts both ends of the table: **Claude Fable 5.2** ($8/$40, down from $10/$50), **Opus 5.5** ($4/$20, down from $5/$25), **Sonnet 5.5** holding the $2/$10 workhorse slot, and **Haiku 5.5** dropping from Haiku 4.5's $1/$5 to **$0.10/$0.50** (≤100K). One major engineering advantage over OpenAI: **Fable 5.2, Opus 5.5, and Sonnet 5.5 price completely flat across the full 1M context window** with zero long-context surcharge. Prompt-cache reads run 2.5%–10% of base input depending on model, Message Batches take 50% off and **stack multiplicatively with caching**, and US-only inference adds a 1.1× multiplier. Also check [Claude Plans Compared](/guides/getting-started/claude-plans-compared-2026) if your monthly API spend sits near $100–$200—Max and Ultra bundle matching monthly API credits.

## OpenAI (GPT)

| Model | Input | Cached input | Output | Batch | Context |
| --- | --- | --- | --- | --- | --- |
| GPT-6.3 Astra (`gpt-6.3-astra`) | $8.00 | $0.40 | $40.00 | 50% off | 1.05M |
| GPT-6.2 Sol (`gpt-6.2-sol`) | $2.00 | $0.10 | $10.00 | 50% off | 1.05M |
| GPT-6.1 Terra (`gpt-6.1-terra`) | $1.00 | $0.05 | $5.00 | 50% off | 1.05M |
| GPT-6 Luna (`gpt-6-luna`) | $0.10 | $0.01 | $0.50 | 50% off | 1.05M |
| GPT-5.6 Terra *(legacy)* | $2.00 | $0.20 | $12.00 | 50% off | ~1M |
| GPT-5.4 / GPT-4.1 *(legacy)* | $2.00–$2.50 | $0.20–$0.25 | $8.00–$15.00 | 50% off | ~1M |

OpenAI's **GPT-6 family** (1.05M context, 128K max output across all four tiers) replaced GPT-5.6 in late 2026. On December 11, OpenAI released [**GPT-6.3 Astra** (`gpt-6.3-astra`)](/news/2026-12-13-openai-gpt-6-3-astra) replacing `gpt-6.2-astra` at unchanged short-context pricing (**$8/$40**, $0.40 cached input, $10/$20 cache writes for 30m/12h retention) with 25% faster serving, native audio/video input, and beta 24-hour persistent reasoning (dropping Pro mode and Ultrafast tiers while keeping Fast at 2× standard). **GPT-6.2 Sol** matches Sonnet 5.5 at $2/$10 (with cheaper 5% cached reads at $0.10), **GPT-6.1 Terra** fills the $1/$5 slot cleanly, and **GPT-6 Luna** matches Haiku 5.5 at $0.10/$0.50 without a 100K step. OpenAI also adds **Background** mode at 30% off (2-hour SLA) or 40% off (8-hour SLA) between real-time and 50%-off 24-hour Batch, plus ~10% for regional/FedRAMP residency. Watch the 272K surcharge on every GPT-6 tier.

## Google (Gemini API)

| Model | Input | Output | Batch | Context |
| --- | --- | --- | --- | --- |
| Gemini 4 Argon / Carbon | $4.00 | $20.00 | 50% off | 1M |
| Gemini 4 Neon | $3.00 | $15.00 | 50% off | 1M |
| Gemini 4 Hydrogen | $1.50 | $7.50 | 50% off | 1M |
| Gemini 3.1 Pro | $2.00 (≤200K) / $4.00 (>200K) | $12.00 / $18.00 | 50% off | 1M |
| Gemini 3.8 / 3.6 Flash | $0.75 through Dec 31, 2026; $1.50 from Jan 1, 2027 | $3.75 through Dec 31, 2026; $7.50 from Jan 1, 2027 | 50% off | 1M |
| Gemini Flash-Lite (3.5 / 3.1 / 2.5) | $0.30 / $0.25 / $0.10 | $2.50 / $1.50 / $0.40 | 50% off | 1M |

Google's **Gemini 4 family** prices flat across a 1M context window—Argon/Carbon at **$4/$20** (standard rate since December 1, 2026 after November's intro window), Neon at **$3/$15**, and Hydrogen at **$1.50/$7.50** (a full 25% below Sonnet 5.5 and GPT-6.2 Sol). Three Gemini billing quirks to factor into estimates: reasoning tokens bill at output rates, **Gemini 3.1 Pro** still doubles input above 200K tokens, and **Context Caching adds an hourly storage fee per million cached tokens** (so don't leave giant idle caches pinned overnight on low-traffic apps). Google Search Grounding includes 5,000 free requests/month, then ~$14 per 1,000 requests.

## DeepSeek, Mistral, Meta, xAI & specialized models

| Model | Input | Output | Notes |
| --- | --- | --- | --- |
| Meta Muse Ember 1.1 | $0.07 | $0.35 | Cached input $0.002; flat context; Meta Model API, OpenRouter, Vercel |
| Cloudflare Clef 2 (`@cf/cloudflare/clef-2`) | $0.24 | $0.00 | Single-pass Apache-2.0 multimodal decision model (65K ctx, up to 32 images) |
| DeepSeek V4.1 Flash | $0.30 peak / $0.15 off-peak | $1.20 / $0.60 | Cache hits $0.006 / $0.003; 1M context, 384K max output |
| DeepSeek V4 Pro | $1.32 peak / $0.66 off-peak | $3.96 / $1.98 | Cache hits $0.044 / $0.022; 1M context, 384K max output |
| Mistral Large 4 | $0.70 | $2.10 | Open weights released Oct 2026 (1.05T MoE / 52B active); batch 50% |
| Mistral Small 4 | $0.15 | $0.60 | Budget tier; 256K context |
| Codestral *(deprecated)* | $0.30 | $0.90 | Deprecated Nov 30, 2026; retires Dec 31, 2026 |
| Grok 4.7 / 4.6 (xAI) | $2.00 (<200K) / $4.00 (≥200K) | $6.00 / $12.00 | Cached input $0.50; 500K context; batch 20% off; US-only +10% |
| Grok 4.3 (xAI) | $1.25 (<200K) / $2.50 (≥200K) | $2.50 / $5.00 | 1M context; batch 20% off |

December 2026 reset the budget floor twice (covered in our [week 50 AI recap](/news/weekly-recap-2026-w50)): **Meta Muse Ember 1.1** launched at **$0.07/$0.35** ($0.002 cached, no long-context premium) across Meta Model API, OpenRouter, Vercel, OpenCode, Oracle, and Google Cloud, and [**Cloudflare Clef 2**](/news/2026-12-14-cloudflare-clef-2-open-weight-decision-model) shipped on Workers AI at **$0.24 input / $0 output** specifically for single-pass routing, moderation, and tool-gating decisions.

[DeepSeek](/tools/deepseek) remains hard to beat on async or off-peak workloads: off-peak rates (half of peak—all hours outside 01:00–04:00 and 06:00–10:00 UTC weekdays, excluding Chinese public holidays) put **DeepSeek V4.1 Flash** at **$0.15/$0.60** with $0.003 cache hits, and server-side search/fetch calls no longer add a separate per-call fee. On Mistral, note that `codestral-25-08` retires **December 31, 2026**—migrate off it now. On xAI, note both the smaller 20% Batch discount (vs 50% everywhere else) and the 2× surcharge at 200K+ tokens.

## Open-weights via third-party hosts

Serverless rates on [Together AI](/tools/together-ai) and [Fireworks AI](/tools/fireworks-ai) (verified December 14, 2026):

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

The old assumption that open weights always mean rock-bottom API bills is dead: **Kimi K3.1 Pro ($2/$10)** matches Sonnet 5.5 and GPT-6.2 Sol, and **Kimi K3 ($3/$15)** costs more than both. Where hosted open weights still crush proprietary pricing is the **$0.15–$0.70 mid-tier** (`DeepSeek V4.1 Flash`, `GLM-5.3 Flash`, `GPT-OSS-120B`, `Mistral Large 4`)—which is the real price baseline to beat before renting GPUs for [self-hosting](/guides/mlops/self-host-vs-api-llm).

## How to cut your bill in the right order

Before swapping your flagship model for a weaker cheap one, apply cost levers in order of actual ROI:

1. **Fix prefix stability first ([prompt caching](/glossary/prompt-caching)).** Keep system instructions, tool definitions, and static repo docs at the front of the prompt and timestamps/user queries at the end—80%+ cache hits cut agent bills nearly in half with zero quality drop.
2. **Route offline work to [Batch](/glossary/batch-inference) or Background tiers.** Anything without a human waiting on a spinner (evals, nightly classification, doc indexing) should never pay real-time rates.
3. **Eliminate context cliffs and runaway [reasoning](/glossary/reasoning-model) output.** Enforce hard pre-flight trims below 100K (Haiku 5.5), 200K (Grok / Gemini 3.1 Pro), and 272K (GPT-6), and dial reasoning effort down on simple tool steps.
4. **Tier by task, not by brand.** Route classification and extraction to $0.07–$0.15 models, routine coding to $1–$2 workhorses, and reserve $4–$8 flagships for hard architecture and debugging—measuring **cost per solved task** rather than cost per million tokens.

For the full production optimization playbook, see [LLM Cost and Latency Engineering](/guides/advanced/llm-cost-latency-engineering), [Choosing the Right Model](/guides/getting-started/choosing-the-right-model), and [LLM Context Windows Compared (2026)](/guides/advanced/llm-context-windows-compared).
