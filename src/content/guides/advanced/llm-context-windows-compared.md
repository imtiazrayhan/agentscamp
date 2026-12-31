---
title: "LLM Context Windows Compared (2027)"
description: "2027 context windows, max output caps, always-on thinking budgets, and full-request price cliffs across Claude 5.6, GPT-6.3, Gemini Helium/4, DeepSeek & Grok."
seoTitle: "LLM Context Windows Compared (2027): Output Caps & Price Cliffs"
seoDescription: "Verified Dec 31, 2026 context windows & max outputs for Claude 5.6, GPT-6.3 Astra, Gemini Helium/4, Mistral 5, DeepSeek & Grok—plus 100K/200K/272K cliffs."
author: "Imtiaz Rayhan"
date: 2026-07-01
freshness: "tier1"
updated: "2026-12-31"
reviewed: "2026-12-31"
color: "green"
topics: ["llm-app-dev"]
audience: ["ai-engineers", "analysts"]
tags: ["context-window", "models", "comparison", "data"]
featured: false
summary: "Verified Dec 31, 2026 for 2027: 1M context is standard across Claude 5.6, GPT-6.3 Astra (1.05M), Gemini Helium/4, DeepSeek, Mistral 5, GLM-5.4, and Kimi K3.2 Flash, while Grok 4.7 sits at 500K. Output caps (64K–384K), always-on thinking budgets, and full-request price cliffs (100K Haiku, 200K Grok, 272K GPT-6) decide real production spend."
keyTakeaways:
  - "Entering 2027, 1M tokens is the floor from budget to flagship—including Claude Opus/Sonnet 5.6 & Haiku 5.5, GPT-6.3 Astra through Luna (1.05M), Gemini Helium & Gemini 4, DeepSeek-V4.1-Flash-1214, Mistral 5 Flash/Nano, Meta Muse Glimmer 1.5, Kimi K3.2 Flash, Z.ai GLM-5.4, Tencent Hy4.1-flash, and MIT Ant Ling-3.3-flash; Grok 4.7/4.6/4.5 remain the main 500K outliers."
  - "Long-context price cliffs re-price the ENTIRE request, not just overflow tokens: adding 5K tokens past 272K on GPT-6.3 Astra jumps a call from $2.56 to $5.00 (+95%), and crossing 100K on Claude Haiku 5.5 jumps cost 5.2x."
  - "Flat-rate 1M models invert headline comparisons past 272K: Claude Fable 5.2 and GPT-6.3 Astra share an $8/$40 list price, yet at 275K input + 10K output Fable costs $2.60 versus $5.00 on GPT-6.3 Astra."
  - "Output caps include hidden thinking tokens—and late-December 2026 models (Claude 5.6, Mistral 5 Flash/Nano, Kimi K3.2 Flash, GLM-5.4) lock thinking permanently on, so pinning reasoning_effort below max prevents hidden reasoning from truncating max_tokens or blowing per-task budgets."
  - "Real repository math shows why RAG survives 1M windows: AgentsCamp's 23.5K-line Next.js app (~227K tokens) fits comfortably under 272K, whereas its 1,114-document Markdown corpus (~2.63M tokens) still exceeds every 1M window by 2.5x."
faq:
  - q: "Which LLM has the biggest context window in 2027?"
    a: "Verified December 31, 2026 for 2027: active lineups cluster around 1M tokens—Claude Fable 5.2, Opus 5.6/5.5, Sonnet 5.6/5.5, and Haiku 5.5 (1M); OpenAI's GPT-6 family led by GPT-6.3 Astra (1.05M total, 922K max input); Google Gemini 4 Carbon/Neon/Hydrogen and stable Gemini Helium (1,048,576); DeepSeek-V4.1-Flash-1214 and V4 Pro (1M); open-weight peers including Mistral 5 Flash/Nano, Meta Muse Glimmer 1.5, Z.ai GLM-5.4, Kimi K3.2 Flash, Tencent Hy4.1-flash, Ant Ling-3.3-flash, and Qwen4-35B-A3B (1M); and Grok 4.3 (1M). Grok 4.7 sits at 500K. Output ceilings, always-on thinking budgets, and long-prompt cliffs separate them in production."
  - q: "Why does a 275K-token GPT-6 prompt cost almost double a 270K-token prompt?"
    a: "OpenAI applies its long-context multiplier (2x input and cache rates, 1.5x output) to every token in the request once input crosses 272,000 tokens—not only the tokens past 272K. On GPT-6.3 Astra ($8/$40 standard, $16/$60 long), 270K input + 10K output costs $2.56, whereas 275K input + 10K output costs $5.00 (+95%)."
  - q: "Does a 1M context window replace RAG?"
    a: "Only for bounded document sets under a few hundred pages. On AgentsCamp's own repo, the 23.5K-line TypeScript codebase (~227K tokens) fits in one cached prompt, while the 1,114 Markdown pages (~2.63M tokens) still exceed every 1M window by 2.5x. Even when content fits, prefill latency, per-query cost, attention degradation, and per-user access control keep retrieval essential."
  - q: "What is the maximum output of an LLM in one response?"
    a: "Verified December 31, 2026: 128K tokens on current Claude 5.6/5.5 and GPT-6 models, 384K on DeepSeek-V4.1-Flash-1214 and V4 Pro, and 65,536 by default on Gemini (with Gemini 4 long decode extending to the full 1,048,576-token window across sequential 64K hops). Thinking tokens consume this same output cap on every vendor—and cannot be disabled on Claude 5.6, Mistral 5, Kimi K3.2 Flash, or GLM-5.4."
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
---

Specs verified directly against vendor docs through **December 31, 2026** for **2027** (same primary-source rule as our [LLM API pricing guide](/guides/advanced/llm-api-pricing-2026): vendor documentation only, marked "Not published" when a vendor omits a ceiling).

The marketing race for the biggest context window is effectively over: **one million tokens is the default from budget tiers to flagships**—and late-December 2026 open-weight drops brought 1M windows down to local hardware too. In real 2027 production engineering, two far less advertised specs break budgets and pipelines instead: **where the full-request long-context price cliff fires**, and **how fast always-on hidden thinking tokens burn through your max-output cap**.

## Verified context windows and output caps for 2027 (checked Dec 31, 2026)

| Model | Context window | Max output | Long-prompt pricing cliff |
| --- | --- | --- | --- |
| [Claude](/tools/claude) Fable 5.2 | 1M | 128K | **Flat** across full 1M window |
| [Claude](/tools/claude) Opus 5.6 / 5.5 | 1M | 128K | **Flat** across full 1M window (`5.6` locks thinking on) |
| [Claude](/tools/claude) Sonnet 5.6 / 5.5 | 1M | 128K | **Flat** across full 1M window (`5.6` locks thinking on) |
| [Claude](/tools/claude) Haiku 5.5 | 1M | 128K | **>100K input:** jumps 5x (`$0.10/$0.50` → `$0.50/$2.50`) |
| [GPT-6.3 Astra](/news/2026-12-13-openai-gpt-6-3-astra) / [GPT-6.2 Sol](/tools/chatgpt) | 1.05M (922K max input) | 128K | **>272K input:** 2x input & cache, 1.5x output on entire request |
| [GPT-6.1 Terra / GPT-6 Luna](/tools/chatgpt) | 1.05M | 128K | Same **>272K** full-request cliff |
| [GPT-5.6 Sol / Terra](/tools/chatgpt) (API legacy) | 1.05M | 128K | Same **>272K** cliff (retired in ChatGPT/Codex Dec 23, 2026) |
| [Gemini Helium](/news/2026-12-18-google-gemini-helium) (`gemini-helium`) | 1M (1,048,576) | 64K default | **Flat** ($1.50/$7.50; >40% fewer output tokens vs Hydrogen) |
| [Gemini](/tools/gemini) 4 Carbon / Neon / Hydrogen (`Argon` deprecated Dec 15) | 1M (1,048,576) | 64K default; up to 1M with long decode | **Flat** (Argon traffic auto-routes to Carbon at $4/$20) |
| [Gemini](/tools/gemini) 3.8 Flash / 3.6 Flash | 1M | 64K | **Flat** (list rates double to $1.50/$7.50 on Jan 1, 2027) |
| [Gemini](/tools/gemini) 3.5 Flash-Lite / 3.1 Flash-Lite | 1M | 64K | **Flat** |
| [Gemini](/tools/gemini) 3.1 Pro (legacy preview) | 1M | 64K | **>200K input:** 2x input, 1.5x output |
| [DeepSeek-V4.1-Flash-1214](/news/2026-12-15-deepseek-v4-1-flash-1214) / [V4 Pro](/tools/deepseek) | 1M | 384K | **Flat** (varies by peak/off-peak UTC hours instead) |
| [Mistral 5 Flash / Nano](/news/2026-12-18-mistral-5-flash-nano-preview) *(preview)* | 1M | 128K+ | **Flat** (always-on thinking; Flash has >$1B MaaS gate) |
| [Kimi K3.2 Flash](/news/2026-12-23-moonshot-kimi-k3-2-flash) / [Z.ai GLM-5.4](/news/2026-12-24-zai-glm-5-4-open-weights-loop-transformer) | 1M | 128K+ | **Flat** (both lock thinking on; K3.2 Flash default `max` burns high output) |
| Grok 4.7 / 4.6 / 4.5 | 500K | Not published | **≥200K input:** 2x rates on all tokens in request |
| Grok 4.3 | 1M | Not published | **≥200K input:** 2x rates on all tokens in request |

("64K" on Gemini is 65,536 tokens; "1M" is 1,048,576.) Late-December 2026 open-weight releases matched proprietary windows across every size band: **Mistral 5 Flash/Nano**, Apache-2.0 **Meta Muse Glimmer 1.5** (29.6B dense, local 4-bit weights), **Z.ai GLM-5.4** (754B MoE), **Tencent Hy4.1-flash** (220B MoE), MIT-licensed **Ant Ling-3.3-flash** (564B MoE), **Qwen4-35B-A3B**, and **Kimi K3.1 Pro** all ship 1M context, while **Meta Muse Ember 1.1** ($0.07/$0.35) bills flat with no long-context premium—see [best open-source LLMs](/guides/comparisons/best-open-source-llms-2026). Quick sizing heuristics: ~4 bytes ≈ 1 [token](/glossary/llm-token) (~0.75 English words), a dense 500-page book runs ~150–200K tokens, and production TypeScript/Python code averages ~5–10 tokens per line.

## The 5K-token cliff tax: why two identically priced models diverge by 2x

Because GPT-6, Claude Haiku 5.5, and Grok apply long-context multipliers to **every single token in the request**—not just the tokens past the cutoff—nudging a prompt 5,000 tokens over the line causes violent bill spikes. Here is the exact single-call uncached math using verified December 31, 2026 direct API rates:

| Model & cliff | Just below cliff | Just above cliff (+5K–10K input) | Jump from crossing line |
| --- | --- | --- | --- |
| **GPT-6.3 Astra** (`>272K`: `$8/$40` → `$16/$60`) | 270K in + 10K out = **$2.56** | 275K in + 10K out = **$5.00** | **+95%** for +1.85% input |
| **Claude Fable 5.2** (flat `$8/$40`) | 270K in + 10K out = **$2.56** | 275K in + 10K out = **$2.60** | **+1.6%** (no cliff) |
| **Claude Haiku 5.5** (`>100K`: `$0.10/$0.50` → `$0.50/$2.50`) | 100K in + 5K out = **$0.0125** | 105K in + 5K out = **$0.0650** | **+420% (5.2x)** for +5% input |
| **Grok 4.7** (`≥200K`: `$2/$6` → `$4/$12`) | 195K in + 10K out = **$0.45** | 205K in + 10K out = **$0.94** | **+109%** for +5.1% input |

Notice the counterintuitive result in rows one and two: **GPT-6.3 Astra and Claude Fable 5.2 look identically priced at `$8/$40` on a pricing card**, yet for any prompt between 273K and 1M tokens, Fable 5.2 costs roughly **half as much per call**. Likewise, letting a "cheap" Haiku 5.5 background classifier slip from 98K to 105K tokens quietly multiplies its bill by five. If your application hovers near 95K, 190K, or 260K tokens, either enforce a hard compaction budget in code or route long-context requests to a flat-rate model (Claude Sonnet/Opus/Fable, Gemini 4, or DeepSeek).

## Real-repo sizing test: what actually fits in 1M tokens?

To ground abstract token numbers in a real production repository, we measured the AgentsCamp codebase on disk on December 15, 2026 (~4 bytes per token):

| Real AgentsCamp workload | Measured files & size | Est. tokens | Verdict across 2027 windows |
| --- | --- | --- | --- |
| **App source code** (`src/` `.ts`/`.tsx`/`.css`) | 173 files · 23,536 lines · 910 KB | **~227K** | Fits inside every window (even Grok 4.7 500K) and **stays under GPT-6's 272K cliff**—until you attach ~50K tokens of docs/fixtures |
| **App source + architecture docs + tools + output reserve** | 227K code + 15K docs + 6K prompt + 32K out | **~280K total (248K in)** | Passes safely under GPT-6's 272K input cliff, but triggers Haiku 5.5 (`>100K`) and Grok (`≥200K`) long-context rates |
| **Full Markdown content corpus** (`src/content/` `.md`) | 1,114 files · 109,667 lines · 10.5 MB | **~2.63M** | **Fails every 1M model by 2.5x**—must use retrieval, chunked map-reduce, or selective filtering |

That two-row split mirrors most mid-sized engineering teams: **your application source code often fits in one cached prompt now**, whereas **your full documentation, support tickets, logs, or monorepo still burst straight past 1M tokens**. Model full workload trade-offs in [LLM cost and latency engineering](/guides/advanced/llm-cost-latency-engineering).

## Why max-output caps fail silently on reasoning models

Every vendor shares the context window across input, thinking, and visible output—and **thinking tokens burn straight through `max_tokens`**. Entering 2027, that trap intensified: late-December 2026 releases (**Claude Opus 5.6**, **Sonnet 5.6**, **Mistral 5 Flash/Nano**, **Kimi K3.2 Flash**, and **GLM-5.4**) lock thinking permanently on—and Artificial Analysis measured Kimi K3.2 Flash burning an average of **277K output tokens** at its default `max` effort despite $0.30/$1.20 list pricing. As [Anthropic's pricing docs](https://platform.claude.com/docs/en/about-claude/pricing) and [Google's Gemini pricing docs](https://aistudio.google.com/docs/pricing) confirm, a [reasoning model](/glossary/reasoning-model) set to high effort can spend 40K tokens reasoning before emitting a single character of JSON or code, truncating your response mid-object if you left `max_tokens` at 4,096 or 8,192. Budget reasoning explicitly using [reasoning-effort and test-time compute budgeting](/guides/advanced/reasoning-effort-test-time-compute-budgeting).

The four vendor output architectures behave differently in practice:
- **Claude & GPT-6 (128K):** Plenty for full multi-file code diffs or long reports in a single streamed call ([GPT-6.3 Astra's docs](https://developers.openai.com/api/docs/models/gpt-6.3-astra) cap input at 922K + 128K output inside the 1.05M total). On **Claude 5.6**, always pin `output_config.effort` (`low`/`medium`) on mechanical workflows because thinking cannot be disabled.
- **DeepSeek (384K):** The widest single-response output ceiling on [DeepSeek's pricing page](https://api-docs.deepseek.com/quick_start/pricing/) for both `deepseek-flash` (V4.1-Flash-1214) and `deepseek-v4-pro`, useful for long reasoning chains or bulk structured transformations.
- **Gemini Helium & Gemini 4 (64K default, up to 1M via long decode):** Per [Google AI Studio](https://aistudio.google.com/docs/models), **Gemini Helium** cuts output token counts by >40% at default thinking compared to Gemini 4 Hydrogen while keeping the same 1M flat window; long decode on Gemini 4 chains sequential 64K-token hops up to the full 1,048,576-token window—treat it as an asynchronous job you poll rather than a low-latency chat stream. Gemini 3.x caps at 65,536, and **Gemini 4 Live** (WebSocket) uses a 128K window / 64K output.
- **Grok 4.7 (500K window, output cap unpublished):** [xAI's models page](https://docs.grok.com/developers/models) lists configurable reasoning effort without publishing a hard output ceiling—set explicit `max_tokens` guards in client code.

## Why stuffing a 1M window still underperforms curation

Capacity stopped being the hard wall; three quieter constraints replaced it:
1. **Per-call bill & tokenizer drift.** [Tokenization](/glossary/tokenization) efficiency varies across models (especially on code, JSON, and non-English text), and sending 800K uncached tokens repeatedly burns cash fast unless your prefix is stable enough for [prompt caching](/guides/advanced/prompt-caching-kv-cache-agent-loops).
2. **Prefill latency.** Processing hundreds of thousands of tokens across [transformer](/glossary/transformer) layers—even with [FlashAttention](/glossary/flash-attention)—still turns sub-second replies into multi-second waits before the first output token appears.
3. **Context rot (attention dilution).** Anthropic's own context documentation warns that retrieval precision and instruction adherence degrade as prompts fill because the [attention mechanism](/glossary/attention-mechanism) spreads thin across irrelevant text. A clean 15K curated prompt routinely beats a noisy 800K dump containing the exact same facts—the core principle of [context engineering](/guides/prompting/context-engineering).

**Practical rule of thumb:** treat 1M windows as **headroom for generous retrieval**, not permission to skip retrieval ([RAG vs Long Context](/guides/concepts/rag-vs-long-context) sets the exact crossover). Keep working prompts under your chosen model's pricing cliff (see [Choosing the Right Model](/guides/getting-started/choosing-the-right-model)), cache immutable prefixes, and trigger compaction early—using server-side compaction (such as Anthropic's Messages API compaction alongside GA async tools) or structured [compaction and memory](/guides/configuration/claude-code-memory-context) so the context window stays fast working memory while files hold disk state.
