---
title: "LLM Context Windows Compared (2026)"
description: "Context windows and max output tokens across Claude, GPT, Gemini, DeepSeek, and Grok — the million-token era, what it costs, and what fits in practice."
author: "Imtiaz Rayhan"
date: 2026-07-01
freshness: "tier1"
updated: 2026-12-15
reviewed: 2026-12-15
color: "green"
topics: ["llm-app-dev"]
tags: ["context-window", "models", "comparison", "data"]
featured: false
summary: "Verified December 15, 2026: Claude Fable 5.2, Opus 5.5, Sonnet 5.5 and Haiku 5.5, OpenAI's GPT-6 line (1.05M, led by GPT-6.3 Astra), Gemini 4 (Carbon, Neon, Hydrogen), and DeepSeek-V4.1-Flash-1214 and V4 Pro all take ~1M tokens; Grok 4.7 takes 500K. Max output is 128K on Claude and GPT, 64K default on Gemini (up to 1M long decode on G4), and 384K on DeepSeek."
keyTakeaways:
  - "A million tokens is the baseline from budget to frontier: Claude Haiku 5.5 and GPT-6 Luna have the same window as their flagships, and open-weight peers like Qwen4-35B-A3B, DeepSeek-V4.1-Flash-1214, GLM-5.3, and Kimi K3.1 Pro also ship 1M windows. The exception is Grok, where 4.7, 4.6, and 4.5 are 500K and only Grok 4.3 is 1M."
  - "Long prompts are priced four different ways: flat on Claude Fable, Opus, and Sonnet, on Gemini 4, and on DeepSeek; higher rates above 100K on Claude Haiku 5.5; above 272K input on every GPT-6 model (including GPT-6.3 Astra); and from 200K on Grok and legacy Gemini 3.1 Pro."
  - "Max output per response: 128K on Claude and GPT-6, 384K on DeepSeek, 64K by default on Gemini with Gemini 4 long decode raising it to the full 1M window. xAI publishes no output cap for Grok."
  - "Rules of thumb: about 4 characters or 0.75 English words per token; a 500-page book is roughly 150–200K tokens; a mid-size codebase is 1–5M tokens, still bigger than any window."
  - "Fitting is not the same as using well: cost scales with tokens sent, latency with prefill, and accuracy drops as the window fills, so retrieval, prompt caching, and compaction outlive every window increase."
faq:
  - q: "Which LLM has the biggest context window in 2026?"
    a: "As of December 2026 the active lineups cluster at 1M tokens: Claude Fable 5.2, Opus 5.5, Sonnet 5.5, and Haiku 5.5; OpenAI's GPT-6 models (led by GPT-6.3 Astra) at 1.05M; Gemini 4 (Carbon, Neon, Hydrogen) and Gemini 3.8/3.6 Flash at 1,048,576; DeepSeek-V4.1-Flash-1214 and V4 Pro; open-weight peers like Qwen4-35B-A3B and Kimi K3.1 Pro; and Grok 4.3. Grok 4.7, xAI's flagship, is 500K. The differences that matter are the long-prompt pricing thresholds and the output cap."
  - q: "How much fits in a million tokens?"
    a: "About 750,000 English words: several long novels, a year of meeting notes, or a substantial codebase (rule of thumb: ~1M tokens covers roughly 100k–200k lines of code with comments). What typically doesn't fit: enterprise document corpora and monorepos — which is why retrieval still exists."
  - q: "Does a bigger window replace RAG?"
    a: "It moved the threshold, not the conclusion. Under a few hundred pages of stable content, stuffing (plus prompt caching) beats building a pipeline. At corpus scale, four walls remain — per-query cost, prefill latency, mid-window attention degradation, and access control — covered honestly in our RAG vs Long Context guide."
  - q: "What is the maximum output of an LLM in one response?"
    a: "As of December 2026: 128K tokens on current Claude and GPT-6 models, 65,536 on Gemini by default, and 384K on DeepSeek-V4.1-Flash-1214 and V4 Pro. Gemini 4 models can raise the cap to the full 1,048,576-token window with long decode, which generates in sequential hops. Thinking tokens count against the output cap on all of them."
sources:
  - title: "Anthropic Claude pricing and context limits"
    url: "https://platform.claude.com/docs/en/about-claude/pricing"
    publisher: "Anthropic"
  - title: "GPT-6.3 Astra model documentation"
    url: "https://developers.openai.com/api/docs/models/gpt-6.3-astra"
    publisher: "OpenAI"
  - title: "Gemini API models"
    url: "https://aistudio.google.com/docs/models"
    publisher: "Google"
  - title: "Gemini API pricing"
    url: "https://aistudio.google.com/docs/pricing"
    publisher: "Google"
  - title: "DeepSeek API pricing and context specs"
    url: "https://api-docs.deepseek.com/quick_start/pricing/"
    publisher: "DeepSeek"
  - title: "xAI Grok models documentation"
    url: "https://docs.grok.com/developers/models"
    publisher: "xAI"
related: ["glossary:context-window", "guide:llm-api-pricing-2026", "guide:rag-vs-long-context", "guide:context-engineering", "glossary:prompt-caching", "guide:claude-code-memory-context", "guide:best-open-source-llms-2026", "guide:prompt-caching-kv-cache-agent-loops", "guide:reasoning-effort-test-time-compute-budgeting"]
audience: ["ai-engineers", "analysts"]
---

Specs verified against vendor docs on **December 15, 2026** (same methodology as the [pricing table](/guides/advanced/llm-api-pricing-2026): vendor pages only, and a cell says "Not published" when the vendor gives no figure). The headline: **a million-token window is the default from budget models to flagships**, and the numbers that now separate vendors are the output cap and the prompt length at which the price changes.

## The table

| Model | Context window | Max output | Long-prompt pricing |
| --- | --- | --- | --- |
| [Claude](/tools/claude) Fable 5.2 | 1M | 128K | Flat: standard rates across the full window |
| [Claude](/tools/claude) Opus 5.5 | 1M | 128K | Flat |
| [Claude](/tools/claude) Sonnet 5.5 | 1M | 128K | Flat |
| [Claude](/tools/claude) Haiku 5.5 | 1M | 128K | Higher prices when the prompt is over 100K tokens |
| [GPT-6.3 Astra](/news/2026-12-13-openai-gpt-6-3-astra) / [GPT-6.2 Sol](/tools/chatgpt) | 1.05M (922K max input) | 128K | Over 272K input: 2x input and cache rates, 1.5x output, for the full request |
| [GPT-6.1 Terra / GPT-6 Luna](/tools/chatgpt) | 1.05M | 128K | Same 272K rule |
| [GPT-5.6 Sol / Terra](/tools/chatgpt) (older line) | 1.05M | 128K | Over 272K input: 2x input, 1.5x output, for the full request |
| [Gemini](/tools/gemini) 4 Carbon / Neon / Hydrogen (Argon deprecated) | 1M (1,048,576, shared) | 64K default; up to 1M with long decode | Flat: no long-prompt tier listed |
| [Gemini](/tools/gemini) 3.8 Flash / 3.6 Flash | 1M | 64K | Flat (list rates double Jan 1, 2027) |
| [Gemini](/tools/gemini) 3.5 Flash-Lite / 3.1 Flash-Lite | 1M | 64K | Flat |
| [Gemini](/tools/gemini) 3.1 Pro (legacy preview as of December 2026) | 1M | 64K | Over 200K: 2x input, 1.5x output |
| [DeepSeek-V4.1-Flash-1214](/news/2026-12-15-deepseek-v4-1-flash-1214) / [V4 Pro](/tools/deepseek) | 1M | 384K | Flat (prices vary by peak and off-peak hours instead) |
| Grok 4.7 / 4.6 / 4.5 | 500K | Not published | From 200K: long-context rates (2x) on all tokens in the request |
| Grok 4.3 | 1M | Not published | From 200K: long-context rates (2x) on all tokens |

"64K" on Gemini is exactly 65,536 tokens and "1M" is 1,048,576. On the open-weight side, million-token context is now standard too: **Qwen4-35B-A3B** (native 1M), **Kimi K3.1 Pro** (1M), **GLM-5.3** (1M / 128K output), and **Meta Muse Spark Open** (1M) match proprietary windows, while **Meta Muse Ember 1.1** bills flat rates with no long-context premium — see [best open-source LLMs](/guides/comparisons/best-open-source-llms-2026). Token rules of thumb for reading the table: ~4 characters ≈ 1 [token](/glossary/llm-token); ~0.75 English words per token; a dense 500-page book ≈ 150–200K tokens; codebases run ~5–10 tokens per line.

## How to read the output column

The output cap is per response, and thinking tokens spend from it. [Anthropic's docs](https://platform.claude.com/docs/en/about-claude/pricing) put it plainly: a single Messages API request to a 1M-window model can generate up to 128K output tokens, and thinking tokens count inside `max_tokens`. [Google's pricing docs](https://aistudio.google.com/docs/pricing) bill output including thinking tokens the same way. A [reasoning model](/glossary/reasoning-model) set to high effort can spend a large share of the cap before writing a word of the answer — see [reasoning-effort and test-time compute budgeting](/guides/advanced/reasoning-effort-test-time-compute-budgeting).

Three vendors, three different ceilings:

- **Claude and GPT-6: 128K.** Enough for a long report or a large multi-file diff in one call ([GPT-6.3 Astra's model card](https://developers.openai.com/api/docs/models/gpt-6.3-astra) sets 922K max input + 128K max output inside the 1.05M total window). Anything longer needs chunked generation.
- **DeepSeek: 384K.** The [DeepSeek pricing page](https://api-docs.deepseek.com/quick_start/pricing/) lists a 384K max output ceiling for both `deepseek-flash` (updated to DeepSeek-V4.1-Flash-1214 on December 14, 2026) and `deepseek-v4-pro`.
- **Gemini 4: 64K by default, 1M on request.** Per [Google AI Studio](https://aistudio.google.com/docs/models), long decode lets you raise `max_output_tokens` past 65,536 up to the unified 1,048,576-token window across sequential 64K-token hops, so a very long answer is a background job you poll rather than a single streamed reply. Gemini 3.x models stay at 65,536; **Gemini 4 Live** (WebSocket only) uses a 128K window with 64K max output.
- **Grok 4.7: 500K context, output cap unpublished.** [xAI's models page](https://docs.grok.com/developers/models) documents the 500K window and configurable reasoning without publishing a fixed output cap.

On every vendor the window is shared: input, thinking, and output all count toward it. A 1M window does not mean 1M of input plus the output cap on top.

## Worked example: does this job fit?

Take a fictional team at Acme that wants one model call to review a 60,000-line service against a design doc.

| Item | Estimate |
| --- | --- |
| Code: 60,000 lines × ~8 tokens per line | 480,000 |
| Design doc: 12,000 words ÷ 0.75 | 16,000 |
| System prompt and tool definitions | 6,000 |
| Reserved for thinking and the answer | 32,000 |
| **Total** | **534,000** |

What the table says about that request:

- **Fits** in Claude, GPT-6, Gemini, and DeepSeek 1M-class windows with room to spare.
- **Does not fit** Grok 4.7, 4.6, or 4.5 at 500K. Grok 4.3 takes it.
- **Crosses a price threshold** on GPT-6 (over 272K input, so the whole request bills at the long rate), on Grok 4.3 (from 200K), on legacy Gemini 3.1 Pro (over 200K), and on Claude Haiku 5.5 (over 100K).
- **Stays at the standard rate** on Claude Fable 5.2, Opus 5.5, and Sonnet 5.5, on the Gemini 4 models, and on DeepSeek.

The threshold rules apply to the whole request, not only the tokens past the line. Trimming a 280K prompt to 270K on GPT-6 changes the rate on every token in it. The per-token prices themselves are in the [pricing guide](/guides/advanced/llm-api-pricing-2026) and modeled in [LLM cost and latency engineering](/guides/advanced/llm-cost-latency-engineering).

## What the table doesn't say

**Capacity stopped being the constraint; three other things took its place.** *Cost*: you pay per token sent (and [tokenization](/glossary/tokenization) ratios vary across models), so a full 1M-token prompt is real money on every call, softened by [prompt caching](/guides/advanced/prompt-caching-kv-cache-agent-loops) only for stable prefixes. *Latency*: prefill scales with input across [transformer](/glossary/transformer) layers — even with kernel optimizations like [FlashAttention](/glossary/flash-attention) — and whole-corpus prompts mean multi-second time-to-first-token. *Attention*: Anthropic's own context-window docs warn that as token count grows, accuracy and recall degrade ("context rot"), a direct consequence of spreading the [attention mechanism](/glossary/attention-mechanism) thin across long sequences. A curated 10K context beats a noisy 1M one containing the same answer, which is the entire thesis of [context engineering](/guides/prompting/context-engineering).

**The practical playbook** follows directly: use big windows to retrieve *generously* rather than to skip retrieval ([RAG vs Long Context](/guides/concepts/rag-vs-long-context) draws the line), cache the stable prefix, keep prompts under the pricing threshold of the model you call (see [Choosing the Right Model](/guides/getting-started/choosing-the-right-model)), and treat window size as a budget ceiling, not a target. Agents operationalize the same idea with server-side token-threshold compaction (such as Anthropic's Messages API compaction alongside GA async tools) and [compaction and memory](/guides/configuration/claude-code-memory-context): the window is working memory, files are the disk.
