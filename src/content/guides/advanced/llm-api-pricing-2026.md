---
title: "LLM API Pricing in 2027: Every Major Model Compared"
description: "2027 per-MTok LLM API prices (verified Jan 1, 2027) for Claude 5.6, GPT-6.3, Gemini Helium/4, Mistral 5, DeepSeek, Kimi & Grok—plus cached workload math."
seoTitle: "LLM API Pricing 2027: Claude, GPT, Gemini, DeepSeek Per-Token Costs"
seoDescription: "2027 LLM API prices per MTok (verified Jan 1, 2027): Claude 5.6, GPT-6.3, Gemini Helium, Mistral 5, DeepSeek, Kimi & Grok—plus cached math & billing cliffs."
author: "Imtiaz Rayhan"
date: 2026-07-01
freshness: "tier1"
updated: "2027-01-01"
reviewed: "2027-01-01"
depth: "cornerstone"
color: "green"
topics: ["llm-app-dev", "devops-infra"]
tags: ["pricing", "llm-api", "costs", "comparison", "data"]
featured: true
summary: "Verified Jan 1, 2027: Flagships (in/out per MTok) Fable 5.2 & GPT-6.3 Astra $8/$40, Opus 5.6 & Gemini 4 Carbon $4/$20; workhorses Sonnet 5.6 & GPT-6.2 Sol $2/$10, Gemini Helium $1.50/$7.50; budget Muse Ember 1.1 $0.07/$0.35, Haiku 5.5 & Luna $0.10/$0.50, Mistral 5 Nano $0.105/$0.30. At 80% caching, output drives ~65%–70% of monthly bills."
keyTakeaways:
  - "Verified Jan 1, 2027, three price bands hold: frontier ($4–$8 in / $15–$40 out), workhorse ($0.70–$3 in / $2.10–$15 out), and budget/Flash ($0.07–$0.30 in / $0.30–$1.20 out), with Meta Muse Ember 1.1 ($0.07/$0.35) and Mistral 5 Nano ($0.105/$0.30) setting the low end."
  - "Late-December 2026 launches kept list rates flat while changing task spend: Claude Opus 5.6 ($4/$20) & Sonnet 5.6 ($2/$10), Mistral 5 Flash/Nano, Kimi K3.2 Flash ($0.30/$1.20), and GLM-5.4 ($1.40/$4.40) lock thinking always on—so capping reasoning_effort matters more than shaving list rates."
  - "Google deprecated gemini-4-argon on Dec 15 (auto-routing to Gemini 4 Carbon at $4/$20), launched efficient Gemini Helium ($1.50/$7.50) on Dec 18, and doubled Gemini 3.8/3.6 Flash from $0.75/$3.75 to $1.50/$7.50 on January 1, 2027—making Helium the clear default."
  - "On a 50M-input / 5M-output coding-agent workload with 80% prompt-cache hits, output tokens drive 64%–69% of frontier invoices—and cached DeepSeek V4.1 Flash peak ($9.24/mo) undercuts uncached Mistral Small 4 ($10.50/mo) despite 2x higher headline list rates."
  - "Watch full-request context cliffs: crossing 272K input tokens on GPT-6.3 Astra jumps a single call from $2.32 to $4.64 (+100% for +1.9% tokens), and crossing 100K on Claude Haiku 5.5 jumps cost 5.5x."
  - "Year-end retirements took effect December 31, 2026: Mistral codestral-25-08 and Moonshot legacy K2 API models shut down at year-end, while single-pass decision models (Gemini Decision 2 at $0.10/$0 and Cloudflare Clef 2 at $0.24/$0) opened a zero-output routing tier."
faq:
  - q: "What's the cheapest good LLM API in 2027?"
    a: "Verified January 1, 2027: the budget floor for high-volume mechanical tasks and subagents is Meta Muse Ember 1.1 ($0.07/$0.35, $0.002 cached), Claude Haiku 5.5 ($0.10/$0.50 up to 100K tokens), GPT-6 Luna ($0.10/$0.50), Mistral 5 Nano preview ($0.105/$0.30, always-on thinking), Mistral Small 4 ($0.15/$0.60), DeepSeek V4.1 Flash ($0.15/$0.60 off-peak), and Mistral 5 Flash preview ($0.21/$0.60)—plus Google Gemini Decision 2 ($0.10/$0) and Cloudflare Clef 2 ($0.24/$0) for single-pass routing. For workhorse coding and agent loops, Claude Sonnet 5.6 ($2/$10), GPT-6.2 Sol ($2/$10), GPT-6.1 Terra ($1/$5), and Gemini Helium ($1.50/$7.50) lead."
  - q: "Why does prompt caching change which model is actually cheapest?"
    a: "In multi-turn coding and RAG agents (typically ~10:1 input-to-output), hitting an 80% cache-read rate slashes input spend by ~75%+, leaving output tokens as 64%–69% of your total bill. A model with deep cache discounts like DeepSeek V4.1 Flash peak ($0.30/$1.20, $0.006 cached) runs $9.24/month on 50M in + 5M out—cheaper than uncached Mistral Small 4 ($10.50/month) even though DeepSeek's headline rates are double."
  - q: "How do prompt caching and batch discounts actually combine?"
    a: "Multiplicatively on major platforms. On Anthropic, Message Batches cut rates 50% and prompt-cache reads run 2.5%–10% of base input, so cached batch input drops to roughly ~1.25%–5% of list price. Fixing cacheable prefixes and moving offline jobs to Batch API almost always saves more than haggling over vendor list prices. Model your exact mix in the interactive estimator above."
  - q: "Do 1M-token context windows cost extra?"
    a: "It depends strictly on the vendor's cliff rules (verified January 1, 2027). Anthropic prices Fable 5.2, Opus 5.6/5.5, and Sonnet 5.6/5.5 flat across 1M tokens, while Haiku 5.5 jumps 5x above 100K ($0.10/$0.50 to $0.50/$2.50). OpenAI bills every GPT-6 request over 272K input tokens at 2x input and 1.5x output for the entire prompt. Gemini Helium, Gemini 4, and Flash price flat across 1M while Gemini 3.1 Pro doubles input past 200K; xAI doubles Grok rates at 200K+; Meta Muse Ember 1.1 charges no long-context premium."
  - q: "Why did always-on thinking change 2027 LLM budgeting?"
    a: "Several late-December 2026 releases—Claude Opus 5.6, Sonnet 5.6, Mistral 5 Flash/Nano, Kimi K3.2 Flash, and Z.ai GLM-5.4—cannot disable reasoning tokens, and thinking tokens bill at output rates (3x–6x input). On Artificial Analysis benchmarks, Kimi K3.2 Flash averaged 277k output tokens ($1.54/task) at default max effort despite $0.30/$1.20 list rates. Always pin reasoning_effort below max and budget per solved task, not per token."
sources:
  - title: "Claude API Pricing"
    url: "https://platform.claude.com/docs/en/about-claude/pricing"
    publisher: "Anthropic"
  - title: "Introducing Claude Opus 5.6 and Claude Sonnet 5.6"
    url: "https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6"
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
  - title: "Introducing Gemini Helium"
    url: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/"
    publisher: "Google"
  - title: "DeepSeek Models & Pricing"
    url: "https://api-docs.deepseek.com/quick_start/pricing/"
    publisher: "DeepSeek"
  - title: "Mistral AI Pricing"
    url: "https://mistral.ai/pricing/"
    publisher: "Mistral AI"
  - title: "Mistral 5. Nano and Flash"
    url: "https://mistral.ai/news/mistral-5/"
    publisher: "Mistral AI"
  - title: "Kimi K3.2 Flash Plans & API Pricing"
    url: "https://www.kimi.ai/resources/kimi-k3-2-flash-pricing"
    publisher: "Moonshot AI"
  - title: "Z.AI Model Pricing"
    url: "https://docs.z.ai/guides/overview/pricing"
    publisher: "Z.ai"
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

Headline per-million-[token](/glossary/llm-token) rates are the worst way to estimate a 2027 LLM bill. In real production systems, three things warp the raw price table immediately: **prompt-cache hit rates** (which shift ~65% of your bill onto output tokens), **always-on reasoning tokens** (which bill at output rates even when hidden—and cannot be turned off on Claude 5.6, Mistral 5, Kimi K3.2 Flash, or GLM-5.4), and **retroactive long-context cliffs** (where crossing a single token threshold doubles the cost of the entire request).

**Updated Jan 1, 2027:** All list prices below are **USD per million tokens, standard tier**, verified directly against vendor pricing and launch docs on **January 1, 2027**. Use the **interactive monthly API cost estimator** above to plug in your own traffic profile across 19 benchmarked models, or inspect the worked monthly bills and updated vendor tables below.

## What real monthly workloads cost for 2027 (verified Jan 1, 2027)

To see how list rates diverge from invoices, here are two realistic production workloads calculated directly from verified January 1, 2027 vendor schedules.

### Workload A: Multi-turn coding or RAG agent (50M input + 5M output / month)

Agent loops replay system prompts, tool schemas, and repo context on every turn (a ~10:1 input-to-output ratio). Compare uncached spend against an achievable **80% prompt-cache hit rate** (ignoring modest cache-write overhead so the steady-state gap stays clear; using each vendor's published cached-input read price):

| Model | Uncached / mo | 80% cached / mo | Output share of cached bill |
| --- | ---: | ---: | ---: |
| GPT-6.3 Astra ($8 / $40, $0.40 cached) | $600.00 | $296.00 | 67.6% |
| Claude Fable 5.2 ($8 / $40, $0.20 cached) | $600.00 | $288.00 | 69.4% |
| Claude Opus 5.6 / 5.5 ($4 / $20, $0.20 cached) | $300.00 | $148.00 | 67.6% |
| Claude Sonnet 5.6 / 5.5 ($2 / $10, $0.10 cached) | $150.00 | $74.00 | 67.6% |
| GPT-6.2 Sol ($2 / $10, $0.10 cached) | $150.00 | $74.00 | 67.6% |
| Gemini Helium / 4 Hydrogen ($1.50 / $7.50, $0.075 cached) | $112.50 | $55.50 | 67.6% |
| GPT-6.1 Terra ($1 / $5, $0.05 cached) | $75.00 | $37.00 | 67.6% |
| Mistral Large 4 ($0.70 / $2.10, $0.07 cached) | $45.50 | $20.30 | 51.7% |
| **Mistral Small 4 ($0.15 / $0.60, uncached)** | **$10.50** | **$10.50** | 28.6% |
| **DeepSeek V4.1 Flash peak ($0.30 / $1.20, $0.006 cached)** | $21.00 | **$9.24** | 64.9% |
| Mistral 5 Flash preview ($0.21 / $0.60, $0.025 cached) | $13.50 | $6.10 | 49.2% |
| DeepSeek V4.1 Flash off-peak ($0.15 / $0.60, $0.003 cached) | $10.50 | $4.62 | 64.9% |
| Claude Haiku 5.5 (≤100K) / GPT-6 Luna ($0.10 / $0.50, $0.01 cached) | $7.50 | $3.90 | 64.1% |
| Meta Muse Ember 1.1 ($0.07 / $0.35, $0.002 cached) | $5.25 | **$2.53** | 69.2% |

Notice two things the raw tables hide:
1. **Once caching works, output dominates completely.** On every major cached model, roughly half to two-thirds of your monthly bill is output tokens. Cutting verbose prose or capping `reasoning_effort` saves far more than shaving input tokens.
2. **Deep caching beats a lower uncached sticker price.** DeepSeek V4.1 Flash peak lists 2× higher input and output than Mistral Small 4 ($0.30/$1.20 vs $0.15/$0.60), yet at 80% cache hits DeepSeek lands **$1.26/month cheaper ($9.24 vs $10.50)** because Small 4 does not offer cached input reads.

### Workload B: Offline extraction, evals, or batch enrichment (200M input + 20M output / month)

For non-interactive pipelines that tolerate 24-hour asynchronous Batch API turnarounds (50% off list where supported):

| Model & billing mode (verified Jan 1, 2027) | Monthly cost | Practical note |
| --- | ---: | --- |
| Claude Sonnet 5.6 / 5.5 or GPT-6.2 Sol (Batch) | $300.00 | High-accuracy workhorse extraction |
| Gemini Helium / 4 Hydrogen (Batch) | $225.00 | 25% below Sonnet/Sol Batch, flat across 1M context |
| Mistral Large 4 (Batch) | $91.00 | Strong open-weight mid-tier batch option |
| Cloudflare Clef 2 (synchronous, $0 output) | $48.00 | Real-time single-pass classification/routing; zero 24h wait |
| DeepSeek V4.1 Flash (off-peak, synchronous) | $42.00 | Synchronous outside weekday UTC peak windows |
| Mistral Small 4 (Batch) | $21.00 | 50% off standard ($0.15/$0.60) for async extraction |
| Meta Muse Ember 1.1 (standard, synchronous) | $21.00 | Matches Small 4 Batch with zero async queue complexity |
| Google Gemini Decision 2 (synchronous, $0 output) | **$20.00** | Single-pass 256K routing/eval model at $0.10/1M input |
| Claude Haiku 5.5 (≤100K) or GPT-6 Luna (Batch) | **$15.00** | Lowest high-volume batch floor (watch Haiku's 100K cliff) |

## Four billing cliffs that catch production teams off guard

1. **The GPT-6 272K retroactive cliff.** Every GPT-6 model (including `gpt-6.3-astra`) bills requests exceeding **272K input tokens** at **2× input and cache rates and 1.5× output for the entire request**, not just the tokens past 272K. On GPT-6.3 Astra, a `270K in + 4K out` call costs **$2.32**; adding just 5K tokens (`275K in + 4K out`, +1.9% more tokens) jumps the exact same call to **$4.64—literally double**. Put a hard 260K pre-flight trim in your router if you run GPT-6 on long transcripts or repos.
2. **The Claude Haiku 5.5 100K 5× cliff.** Haiku 5.5 looks like a $0.10/$0.50 steal until a single prompt crosses 100K tokens and steps to **$0.50/$2.50**. A `95K in + 2K out` call costs **$0.0105**; a `105K in + 2K out` call jumps **5.5× to $0.0575**. For prompts routinely over 100K tokens, GPT-6 Luna ($0.10/$0.50 up to 272K) or Meta Muse Ember 1.1 ($0.07/$0.35 flat) avoids that step completely.
3. **Gemini 3.8/3.6 Flash doubled on January 1, 2027.** Gemini 3.8/3.6 Flash stepped up from $0.75/$3.75 (valid through December 31, 2026) to **$1.50/$7.50 starting January 1, 2027**—identical to **Gemini Helium** and **Gemini 4 Hydrogen**'s flat rate, with twice the cache-read price ($0.15 vs $0.075). Do not carry stale $0.75 Flash assumptions into 2027 budgets; switch to `gemini-helium` or Flash-Lite now.
4. **Always-on reasoning tokens billing as output.** On reasoning models across Anthropic, OpenAI, Google, Mistral, Moonshot, and Z.ai, chain-of-thought tokens bill at the **output** rate (3×–6× input)—and late-December 2026 releases (**Claude Opus/Sonnet 5.6**, **Mistral 5 Flash/Nano**, **Kimi K3.2 Flash**, **GLM-5.4**) cannot disable thinking at all. Artificial Analysis measured Kimi K3.2 Flash burning **277K output tokens ($1.54/task)** at its default `max` effort despite $0.30/$1.20 list pricing, and Anthropic notes Sonnet 5.6 runs ~10% higher per task in Claude Code at default effort due to heavier tool use. Always log total billed output tokens and pin `reasoning_effort` explicitly below `max`.

## Anthropic (Claude)

| Model | Input | Output | Batch (in/out) | Context |
| --- | --- | --- | --- | --- |
| Claude Fable 5.2 (`claude-fable-5-2`) | $8.00 | $40.00 | $4.00 / $20.00 | 1M |
| Claude Opus 5.6 (`claude-opus-5-6`) | $4.00 *(Fast $8.00 GCP)* | $20.00 *(Fast $40.00 GCP)* | $2.00 / $10.00 | 1M |
| Claude Opus 5.5 (`claude-opus-5-5`) | $4.00 | $20.00 | $2.00 / $10.00 | 1M |
| Claude Sonnet 5.6 (`claude-sonnet-5-6`) | $2.00 | $10.00 | $1.00 / $5.00 | 1M |
| Claude Sonnet 5.5 (`claude-sonnet-5-5`) | $2.00 | $10.00 | $1.00 / $5.00 | 1M |
| Claude Haiku 5.5 (`claude-haiku-5-5`) | $0.10 (≤100K) / $0.50 (>100K) | $0.50 / $2.50 | $0.05 / $0.25 (≤100K) | 1M |

On December 21, 2026, Anthropic shipped [**Claude Opus 5.6** and **Claude Sonnet 5.6**](/news/2026-12-22-anthropic-claude-opus-5-6-sonnet-5-6) at unchanged **$4/$20** and **$2/$10** list rates (plus Opus 5.6 Fast mode at $8/$40 on Google Cloud), keeping **flat pricing across the full 1M context window** with zero long-context surcharge. Three operational caveats matter when upgrading from 5.5 to 5.6: thinking is permanently enabled (disabling thinking returns an API error), self-serve Opus 5.6 requires **30-day abuse-monitoring retention** by default unless you hold Zero Data Retention approval, and automated safety classifiers reroute biology, crypto/math, and Opus 5.6 LLM-pretraining requests to 5.5/5 models. (Anthropic's December 23 [Resumable Messages beta](/news/2026-12-23-anthropic-resumable-messages-beta) also rebills prior output tokens as `input_tokens` per resume turn.) Prompt-cache reads run 2.5%–10% of base input depending on model, Message Batches take 50% off and **stack multiplicatively with caching**, and US-only inference adds a 1.1× multiplier. Also check [Claude Plans Compared](/guides/getting-started/claude-plans-compared-2026) if your monthly API spend sits near $100–$200—Max and Ultra bundle matching monthly API credits.

## OpenAI (GPT)

| Model | Input | Cached input | Output | Batch | Context |
| --- | --- | --- | --- | --- | --- |
| GPT-6.3 Astra (`gpt-6.3-astra`) | $8.00 | $0.40 | $40.00 | 50% off | 1.05M |
| GPT-6.2 Sol (`gpt-6.2-sol`) | $2.00 | $0.10 | $10.00 | 50% off | 1.05M |
| GPT-6.1 Terra (`gpt-6.1-terra`) | $1.00 | $0.05 | $5.00 | 50% off | 1.05M |
| GPT-6 Luna (`gpt-6-luna`) | $0.10 | $0.01 | $0.50 | 50% off | 1.05M |
| GPT-5.6 Terra *(legacy)* | $2.00 | $0.20 | $12.00 | 50% off | ~1M |
| GPT-5.4 / GPT-4.1 *(legacy)* | $2.00–$2.50 | $0.20–$0.25 | $8.00–$15.00 | 50% off | ~1M |

OpenAI's **GPT-6 family** (1.05M context, 128K max output across all four tiers) replaced GPT-5.6 in late 2026 (and OpenAI retired GPT-5.6 Sol and Terra inside ChatGPT and Codex on December 23 while leaving API endpoints intact). On December 11, OpenAI released [**GPT-6.3 Astra** (`gpt-6.3-astra`)](/news/2026-12-13-openai-gpt-6-3-astra) replacing `gpt-6.2-astra` at unchanged short-context pricing (**$8/$40**, $0.40 cached input, $10/$20 cache writes for 30m/12h retention) with 25% faster serving, native audio/video input, and beta 24-hour persistent reasoning (keeping Fast at 2× standard). **GPT-6.2 Sol** matches Sonnet 5.6/5.5 at $2/$10 (with cheaper 5% cached reads at $0.10), **GPT-6.1 Terra** fills the $1/$5 slot cleanly, and **GPT-6 Luna** matches Haiku 5.5 at $0.10/$0.50 without a 100K step. OpenAI also offers **Background** mode at 30% off (2-hour SLA) or 40% off (8-hour SLA) between real-time and 50%-off 24-hour Batch, plus ~10% for regional/FedRAMP residency. For live voice/video apps, December 18's [**GPT-Live-1.2**](/news/2026-12-19-openai-gpt-live-1-2-full-duplex-video) bills per minute (`$0.05/min` audio, `$0.07/min` video, `$0.02/min` standby plus backend model/tool usage). Watch the 272K surcharge on every GPT-6 tier.

## Google (Gemini API)

| Model | Input | Output | Batch | Context |
| --- | --- | --- | --- | --- |
| Gemini 4 Carbon *(replaces deprecated Argon)* | $4.00 | $20.00 | 50% off | 1M |
| Gemini 4 Neon | $3.00 | $15.00 | 50% off | 1M |
| Gemini Helium (`gemini-helium`) | $1.50 | $7.50 | 50% off ($0.75 / $3.75) | 1M |
| Gemini 4 Hydrogen | $1.50 | $7.50 | 50% off | 1M |
| Gemini 3.1 Pro | $2.00 (≤200K) / $4.00 (>200K) | $12.00 / $18.00 | 50% off | 1M |
| Gemini 3.8 / 3.6 Flash | **$1.50** *(doubled Jan 1, 2027 from $0.75)* | **$7.50** *(doubled Jan 1, 2027 from $3.75)* | 50% off | 1M |
| Gemini Flash-Lite (3.5 / 3.1 / 2.5) | $0.30 / $0.25 / $0.10 | $2.50 / $1.50 / $0.40 | 50% off | 1M |
| Gemini Decision 2 | $0.10 | $0.00 | — | 256K |

Google reshaped its API menu in mid-December 2026 and flipped Flash pricing on January 1, 2027:
- **Gemini Helium (`gemini-helium`, shipped Dec 18, 2026):** Matches Gemini 4 Hydrogen's **$1.50/$7.50** flat 1M-context rate (`$0.075` cached input, `$2.70/$13.50` Priority) while Google reports >40% fewer output tokens and 20–30% lower coding costs at medium thinking—making [Gemini Helium](/news/2026-12-18-google-gemini-helium) the recommended default over both Hydrogen and the now-$1.50/$7.50 Gemini 3.8/3.6 Flash tier.
- **Gemini 4 Argon deprecated (Dec 15, 2026):** Removed from AI Studio; existing `gemini-4-argon` API traffic automatically routes to **Gemini 4 Carbon** at **$4/$20**.
- **Specialized additions:** Single-pass [**Gemini Decision 2**](/news/2026-12-16-google-gemini-decision-2) scores routing/classification prompts at **$0.10/1M input ($0 output)**, while vetted cyber defenders under Fairwind Beacon can access [**Gemini Titanium**](/news/2026-12-17-google-gemini-titanium-cyber-defense) at **$6/$30**.

Four Gemini billing quirks apply: reasoning tokens bill at output rates, **Gemini 3.1 Pro** doubles input above 200K tokens, **Gemini 4 models introduce 1.25× cache-write pricing on January 12, 2027** (in exchange for a default minimum 5-minute TTL on their 0.05× cache-read discount, with opt-out available), and explicit **Context Caching** on Gemini 3.x models adds an hourly storage fee per million cached tokens ($1.00/MTok/hr on 3.8/3.6 Flash starting Jan 1, 2027). Google Search Grounding includes 5,000 free requests/month, then ~$14 per 1,000 requests.

## DeepSeek, Mistral, Meta, Moonshot, Z.ai, xAI & specialized models

| Model | Input | Output | Notes (verified Jan 1, 2027) |
| --- | --- | --- | --- |
| Meta Muse Ember 1.1 | $0.07 | $0.35 | Cached input $0.002; flat context; Meta Model API, OpenRouter, Vercel |
| Mistral 5 Nano *(preview)* | $0.105 | $0.30 | Cached $0.0125; 1M context; always-on thinking (Dec 17, 2026) |
| Mistral 5 Flash *(preview)* | $0.21 | $0.60 | Cached $0.025; 1M context; always-on thinking; >$1B/MaaS license gate |
| Cloudflare Clef 2 (`@cf/cloudflare/clef-2`) | $0.24 | $0.00 | Single-pass Apache-2.0 multimodal decision model (65K ctx, up to 32 images) |
| DeepSeek V4.1 Flash (`1214`) | $0.30 peak / $0.15 off-peak | $1.20 / $0.60 | Cache hits $0.006 / $0.003; 1M context, 384K max output; MIT weights |
| Kimi K3.2 Flash | $0.30 | $1.20 | Cached $0.006; 1M ctx; always-on thinking (live on Vercel AI Gateway Dec 25; direct Kimi API pending) |
| DeepSeek V4 Pro | $1.32 peak / $0.66 off-peak | $3.96 / $1.98 | Cache hits $0.044 / $0.022; 1M context, 384K max output |
| Z.ai GLM-5.4 | $1.40 | $4.40 | Cached $0.26; 1M ctx; always-on thinking; open weights Dec 23 ($1B MaaS gate) |
| Mistral Large 4 | $0.70 | $2.10 | Cached input $0.07; open weights Oct 2026 (1.05T MoE / 52B active); batch 50% |
| Mistral Small 4 | $0.15 | $0.60 | Budget tier; 256K context; no prompt caching; batch 50% |
| Codestral *(retired)* | $0.30 | $0.90 | Deprecated Nov 30, 2026; **retired December 31, 2026** |
| Grok 4.7 / 4.6 (xAI) | $2.00 (<200K) / $4.00 (≥200K) | $6.00 / $12.00 | Cached input $0.50; 500K context; batch 20% off; US-only +10% |
| Grok 4.3 (xAI) | $1.25 (<200K) / $2.50 (≥200K) | $2.50 / $5.00 | 1M context; batch 20% off |

The second half of December 2026 transformed the sub-$0.50 Flash and decision tiers:
- **Mistral 5 Flash & Nano previews (Dec 17):** [Mistral 5](/news/2026-12-18-mistral-5-flash-nano-preview) landed at **$0.21/$0.60** (Flash, 422B/24B MoE) and **$0.105/$0.30** (Nano, 95B/7B MoE) with 1M context and always-on thinking—just ahead of `codestral-25-08`'s **December 31, 2026** retirement.
- **Kimi K3.2 Flash & GLM-5.4 (Dec 22–25):** [Kimi K3.2 Flash](/news/2026-12-23-moonshot-kimi-k3-2-flash) matched DeepSeek peak pricing at **$0.30/$1.20** ($0.006 cached; live on Vercel AI Gateway December 25 at zero markup while Moonshot's self-serve API and open weights remain pending, and legacy K2 API models retired December 31, 2026). [Z.ai GLM-5.4](/news/2026-12-24-zai-glm-5-4-open-weights-loop-transformer) holds **$1.40/$4.40** hosted ($0.26 cached) and added open weights on December 23 alongside Bedrock and Vercel Token Pass availability.
- **Budget & decision floors:** **Meta Muse Ember 1.1** holds the general floor at **$0.07/$0.35** ($0.002 cached, no long-context premium), while [**Cloudflare Clef 2**](/news/2026-12-14-cloudflare-clef-2-open-weight-decision-model) (**$0.24/$0**) and **Gemini Decision 2** (**$0.10/$0**) strip output charges to zero for single-pass routing and moderation.

[DeepSeek](/tools/deepseek) remains hard to beat on async or off-peak workloads: off-peak rates (half of peak—all hours outside 01:00–04:00 and 06:00–10:00 UTC weekdays, excluding Chinese public holidays) put **DeepSeek V4.1 Flash** (`1214`) at **$0.15/$0.60** with $0.003 cache hits, and server-side search/fetch calls add no separate per-call fee. On xAI, note both the smaller 20% Batch discount (vs 50% everywhere else) and the 2× surcharge at 200K+ tokens.

## Open-weights via third-party hosts

Serverless rates on [Together AI](/tools/together-ai) and [Fireworks AI](/tools/fireworks-ai) (verified through December 2026):

| Model | Together (in/out) | Fireworks (in/out) |
| --- | --- | --- |
| DeepSeek V4.1 Flash | $0.30 / $1.20 | $0.30 / $1.20 |
| DeepSeek V4 Pro (0813) | $1.32 / $3.96 | — |
| Kimi K3.1 Pro | $2.00 / $10.00 | $2.00 / $10.00 |
| Kimi K3 | $3.00 / $15.00 | $3.00 / $15.00 |
| Qwen4 Max / Qwen 3.8 Max | $1.50 / $4.50 (Qwen4 Max) | $2.00 / $6.00 (Qwen 3.8 Max) |
| Qwen 3.7 Plus / 3.8 Flash | $0.32 / $1.28 · $0.15 / $0.47 | — |
| GLM-5.3 / GLM-5.3 Flash | $1.40 / $4.40 · $0.15 / $0.50 | $1.40 / $4.40 · $0.15 / $0.50 |
| GPT-OSS-120B | $0.15 / $0.60 | — |

The old assumption that open weights always mean rock-bottom API bills is dead: **Kimi K3.1 Pro ($2/$10)** matches Sonnet 5.6 and GPT-6.2 Sol, and **Kimi K3 ($3/$15)** costs more than both. Where hosted open weights still crush proprietary pricing is the **$0.10–$0.70 Flash and mid-tier** (`DeepSeek V4.1 Flash`, `Mistral 5 Flash/Nano`, `Kimi K3.2 Flash`, `GLM-5.3 Flash`, `GPT-OSS-120B`, `Mistral Large 4`)—which is the real price baseline to beat before renting GPUs for [self-hosting](/guides/mlops/self-host-vs-api-llm).

## How to cut your 2027 bill in the right order

Before swapping your flagship model for a weaker cheap one, apply cost levers in order of actual ROI:

1. **Fix prefix stability first ([prompt caching](/glossary/prompt-caching)).** Keep system instructions, tool definitions, and static repo docs at the front of the prompt and timestamps/user queries at the end—80%+ cache hits cut agent bills nearly in half with zero quality drop.
2. **Route offline work to [Batch](/glossary/batch-inference) or Background tiers.** Anything without a human waiting on a spinner (evals, nightly classification, doc indexing) should never pay real-time rates.
3. **Eliminate context cliffs and runaway [reasoning](/glossary/reasoning-model) output.** Enforce hard pre-flight trims below 100K (Haiku 5.5), 200K (Grok / Gemini 3.1 Pro), and 272K (GPT-6), and explicitly pin `reasoning_effort` below `max` on always-on thinking models (`Claude 5.6`, `Mistral 5`, `Kimi K3.2 Flash`, `GLM-5.4`).
4. **Tier by task, not by brand.** Route single-pass classification/gating to $0.10–$0.24 zero-output decision models (`Gemini Decision 2`, `Clef 2`), extraction to $0.07–$0.21 budget/Flash models, routine coding to $1–$2 workhorses (`Gemini Helium`, `GPT-6.1 Terra`, `Sonnet 5.6`, `GPT-6.2 Sol`), and reserve $4–$8 flagships for hard architecture and debugging—measuring **cost per solved task** rather than cost per million tokens.

For the full production optimization playbook, see [LLM Cost and Latency Engineering](/guides/advanced/llm-cost-latency-engineering), [Choosing the Right Model](/guides/getting-started/choosing-the-right-model), and [LLM Context Windows Compared](/guides/advanced/llm-context-windows-compared).
