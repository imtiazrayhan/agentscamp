---
title: "Moonshot AI Launches Kimi K3.2 Flash With 1M Context and Native Video"
description: "Kimi K3.2 Flash launches on Kimi apps and Kimi Code with 1M context, native video, and $0.30/$1.20 scheduled API rates—but API and weights remain delayed."
kind: "update"
category: "models"
date: "2026-12-23"
author: "Imtiaz Rayhan"
topics:
  - "ai-agents-systems"
  - "llm-app-dev"
  - "multimodal-ai"
  - "coding-languages"
audience:
  - "developers"
  - "ai-engineers"
tags:
  - "moonshot-ai"
  - "kimi-k3-2-flash"
  - "multimodal"
  - "reasoning-models"
  - "model-release"
summary: "Moonshot AI launched Kimi K3.2 Flash on December 22, 2026 across Kimi.ai, Kimi mobile apps, Kimi Work, and Kimi Code with a 1M-token context window and native image/video input. Scheduled API pricing is $0.30 input / $1.20 output per 1M tokens ($0.006 cached), though self-serve API access and open weights are still weeks away."
keyTakeaways:
  - "Kimi K3.2 Flash is Moonshot AI's first Flash-tier reasoning model, pairing a 1,048,576-token context window with native image and video inputs and optimization for Huawei Ascend 950DT and T-Head Zhenwu M890 chips."
  - "Availability is consumer-first: live now on Kimi.ai, Kimi mobile apps, Kimi Work, and Kimi Code (Plus $19/mo and up), while the API quickstart states kimi-k3.2-flash is not yet live on the Kimi API Platform (sales contact only; general API and open weights expected in coming weeks)."
  - "Scheduled flat API rates are $0.30 input, $1.20 output, and $0.006 cached input per 1M tokens (98% cache discount; $0.30 5-minute write, $0.60 1-hour write), roughly one-seventh to one-eighth of kimi-k3.1-pro ($2/$10)."
  - "Thinking cannot be turned off and defaults to max reasoning_effort; Artificial Analysis measured 43 on its Intelligence Index v5.1 at max effort, but 277k output tokens per task (vs. 135k peer median) pushed per-task spend to $1.54."
  - "Moonshot documents fixed sampling parameters (temperature=1.0, top_p=0.95), no public image URL support (base64 or ms://<file-id> only), an unrecommended web-search tool under revision, and coding scope overreach outside assigned directories."
sources:
  - title: "Meet Kimi K3.2 Flash, Our First Flash Model for Everyday Work"
    url: "https://www.kimi.ai/blog/kimi-k3-2-flash"
    publisher: "Moonshot AI"
  - title: "Kimi K3.2 Flash Quickstart"
    url: "https://platform.kimi.ai/docs/guide/kimi-k3-2-flash-quickstart"
    publisher: "Moonshot AI"
  - title: "Kimi K3.2 Flash Plans & API Pricing"
    url: "https://www.kimi.ai/resources/kimi-k3-2-flash-pricing"
    publisher: "Moonshot AI"
  - title: "Kimi K3.2 Flash: Intelligence, Performance & Price Analysis"
    url: "https://artificialanalysis.ai/models/kimi-k3-2-flash"
    publisher: "Artificial Analysis"
related:
  - "guide:reasoning-effort-test-time-compute-budgeting"
  - "guide:llm-api-pricing-2026"
  - "guide:sandboxing-ai-generated-code"
  - "news:2026-12-15-deepseek-v4-1-flash-1214"
  - "news:2026-12-18-mistral-5-flash-nano-preview"
faq:
  - q: "Can engineering teams call kimi-k3.2-flash via the Kimi API today?"
    a: "Not via self-serve API. As of December 22, 2026, Moonshot's API quickstart states that kimi-k3.2-flash is not available on the Kimi API Platform yet and directs developers to contact sales, with general API access (requiring a $1 minimum top-up) and open weights planned for the coming weeks. Today's rollout covers Kimi.ai, Kimi mobile apps, Kimi Work, and Kimi Code."
  - q: "Can you disable reasoning on Kimi K3.2 Flash to cut latency and output spend?"
    a: "No. Thinking mode is permanently enabled. Developers control reasoning length through five reasoning_effort levels—low, medium, high, xhigh, and max—with max set as the default. Moonshot advises passing low, medium, or high explicitly for routine high-frequency jobs to curb overthinking."
  - q: "How does Kimi K3.2 Flash's scheduled API price compare with DeepSeek-V4.1-Flash-1214 and Mistral 5 Flash?"
    a: "Kimi K3.2 Flash's scheduled $0.30 input / $1.20 output / $0.006 cached rate matches DeepSeek-V4.1-Flash-1214 peak pricing (DeepSeek drops to $0.15/$0.60 off-peak) and sits above Mistral 5 Flash ($0.21/$0.60, $0.025 cached). Both DeepSeek and Mistral already offer live APIs and downloadable weights."
---

Moonshot AI introduced **Kimi K3.2 Flash** (`kimi-k3.2-flash`) on December 22, 2026, adding a speed-oriented, always-on [reasoning model](/glossary/reasoning-model) to its K3 lineup with a **1M-token context window** and native image and video input. The model enters a crowded December Flash tier alongside [DeepSeek-V4.1-Flash-1214](/news/2026-12-15-deepseek-v4-1-flash-1214) and [Mistral 5 Flash](/news/2026-12-18-mistral-5-flash-nano-preview)—with one immediate catch for developers: neither the self-serve API nor the promised open weights shipped on launch day.

## Consumer rollout today, API and weights later

Kimi K3.2 Flash rolls out over 12 hours on **Kimi.ai**, Kimi mobile apps (iOS, Android, HarmonyOS), **Kimi Work** (Windows, macOS), and **Kimi Code** via `/model` (Plus at `$19/month` through Ultra at `$199/month`; excluded from Free).

Production API users cannot switch yet. Moonshot's [API quickstart](https://platform.kimi.ai/docs/guide/kimi-k3-2-flash-quickstart) states `kimi-k3.2-flash` is not live on the Kimi API Platform (sales contact only), with pay-as-you-go access (`$1` minimum top-up) and open weights promised in "the coming weeks." Separately, Moonshot's pricing docs note all legacy K2 API models retire at the end of December 2026. The model is adapted for **Huawei Ascend 950DT** and **T-Head Zhenwu M890** chips, though Moonshot did not publish parameter counts.

## Pricing, caching, and effort-level token math

Once live on the Kimi API Platform, `kimi-k3.2-flash` uses flat pricing across its full 1,048,576-token window—undercutting `kimi-k3.1-pro` (`$2.00/$10.00`) by roughly 85% on base tokens:

| Model (1M context) | Input / 1M | Cached Input / 1M | Output / 1M | Live API & Weights (Dec 23) |
| --- | ---: | ---: | ---: | --- |
| Kimi K3.2 Flash (scheduled) | $0.30 | $0.006 (98% off) | $1.20 | Sales-only API; weights pending |
| Kimi K3.1 Pro | $2.00 | $0.20 | $10.00 | Live API (no open weights) |
| DeepSeek-V4.1-Flash-1214 | $0.15 off-peak / $0.30 peak | $0.003 / $0.006 | $0.60 / $1.20 | Live API + MIT weights |
| Mistral 5 Flash (preview) | $0.21 | $0.025 | $0.60 | Live API + modified-MIT weights |

Automatic [prompt caching](/glossary/prompt-caching) bills cache writes at `$0.30/1M` (5-minute default TTL) and `$0.60/1M` (1-hour TTL); partial blocks bill as uncached misses.

Low list prices can mislead on total job spend. Thinking stays permanently on, and `reasoning_effort` defaults to **`max`** (out of `low`, `medium`, `high`, `xhigh`, `max`). At default `max` effort, [Artificial Analysis](https://artificialanalysis.ai/models/kimi-k3-2-flash) scored K3.2 Flash **43** on Intelligence Index v5.1 (#1 of 29 in the `$0.15–$1` blended price tier), but recorded **277k output tokens per task** (more than double the `135k` peer median), pushing average spend to **$1.54 per task** (#26 of 29 for cost). Leaving `reasoning_effort` at `max` can erase the per-token discount.

## Benchmarks and documented API constraints

Moonshot positions K3.2 Flash as a parallel executor under a `K3.1 Pro` orchestrator: in a 72-scene Blender run, 10 Flash subagents cut runtime from **3.5 hours to 1.8 hours** with roughly **65% fewer tokens** than `K3.1 Pro` alone. Self-reported scores in the quickstart include **APEX-Agents 76.2**, **AutomationBench-AA 76.0**, **GDP.pdf v1.1 49.0**, **SWE-sweep 13.8**, **GPQA-Diamond 93.2**, **MMMU-Pro 83.9**, and **OSWorld v2.1 82.1**. Artificial Analysis independently measured **75.7%** on AutomationBench-AA v1.5, **57.1%** on Terminal-Bench 4.1, and **30.3%** on FrontierCode-AA 2.0.

Five documented constraints affect integration design:

- **Fixed sampling parameters:** `temperature=1.0`, `top_p=0.95`, `n=1`, `presence_penalty=0`, and `frequency_penalty=0` are locked and must be omitted; `max_completion_tokens` defaults to `131,072` (up to `1,048,576`).
- **No public image URLs:** Vision calls require base64 payloads or uploaded `ms://<file-id>` handles (including MP4 video via `/files`).
- **Web search under revision:** Moonshot warns its official web-search tool is not recommended for production workflows in the near term.
- **Stateless dynamic tools:** Mid-conversation system tool declarations must be resent on every subsequent request.
- **Directory scope overreach:** Moonshot notes K3.2 Flash can inspect paths outside its assigned task, advising explicit `AGENTS.md` bounds plus sandboxing and approval controls.

## Should builders wait for K3.2 Flash or stay on live Flash models?

Until self-serve API access and a confirmed open-weight license land, K3.2 Flash cannot replace production pipelines on live Flash models—compare task-level spend in our [LLM API pricing guide](/guides/advanced/llm-api-pricing-2026) rather than headline token rates. Kimi Code subscribers can evaluate K3.2 Flash on bounded subagents today inside [sandboxed code environments](/guides/advanced/sandboxing-ai-generated-code) to block directory overreach. Once the API opens, pin `reasoning_effort` to `low`, `medium`, or `high` and profile output-token variance with a [test-time compute budgeting workflow](/guides/advanced/reasoning-effort-test-time-compute-budgeting) before routing high-volume traffic to it.
