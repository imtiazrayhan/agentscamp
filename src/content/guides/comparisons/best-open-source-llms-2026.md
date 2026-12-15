---
title: "Best Open-Source LLMs in 2026: The Open-Weight Families Compared"
description: "Dec 2026 open-weight LLMs compared on real VRAM fit, MoE speed vs RAM math, exact model-card licences, and when serverless APIs beat self-hosting."
seoTitle: "Best Open-Source LLMs in 2026 (Open-Weight Models Compared)"
seoDescription: "Dec 2026 open-weight LLMs compared on real VRAM fit, exact MIT/Apache-2.0 vs custom licences, self-host math, and an interactive filter for 17 checkpoints."
author: "Imtiaz Rayhan"
date: 2026-10-20
updated: 2026-12-15
reviewed: 2026-12-15
freshness: "tier1"
color: "green"
depth: "cornerstone"
topics: ["mlops-ai-infra"]
audience: ["ai-engineers", "developers"]
tags: ["comparison", "open-source", "open-weights", "llm", "best-of"]
keywords: ["best open source llm 2026", "open weight models 2026", "deepseek v4.1 license", "qwen4 35b a3b", "kimi k3.1 pro", "gemma 4 apache 2.0", "run open source llm locally"]
summary: "As of Dec 2026, picking an open-weight LLM comes down to two hard filters before benchmarks: licence (MIT/Apache-2.0 vs custom MaaS/revenue clauses) and real VRAM fit (MoEs run at active-parameter speed, yet all total parameters still occupy RAM). Filter all 17 verified checkpoints above or check the hardware-tier reality below."
keyTakeaways:
  - "Do not confuse MoE active parameters with RAM footprint: Qwen4-35B-A3B generates at 3B speed yet still needs ~22–26 GB at 4-bit for its 35B weights plus KV cache, and DeepSeek-V4.1-Flash (8B/16B active) still requires multi-GPU or high-unified-memory capacity for its 552B backbone."
  - "Clean permissive picks (MIT / Apache-2.0) cover every hardware tier: DeepSeek V4.1-Flash and GLM-5.3-Flash (MIT); Qwen4-35B-A3B (Dec 2026, 1M native context), Qwen3.8-27B, Gemma 4, Mistral Small 4, Muse Glimmer 30B, gpt-oss, and Granite 4.2 (Apache-2.0)."
  - "Custom licences now dominate trillion-parameter flagships: Kimi K3.1 Pro (2.8T), Qwen3.8-2.4T, Mistral Large 4 (1.05T), GLM-5.3 (744B), and gated Muse Spark Open (816B) all add MaaS or revenue clauses, while MiniMax M3 is non-commercial by default."
  - "Unless you have strict data residency or high sustained cluster utilization, paying $0.15–$0.70/MTok serverless API rates for DeepSeek V4.1 Flash or Mistral Large 4 beats renting an 8x H200 node by a wide margin."
  - "Ignore cross-vendor benchmark leaderboards: Kimi K3 reports 77.8 on ProgramBench on its own card while DeepSeek's and Z.ai's cards report it at 17.5 on a differently defined ProgramBench harness."
  - "Meta retired the Llama brand after Llama 4 (April 2025); its 2026 open weights ship under Muse (Apache-2.0 Muse Glimmer 30B and gated Muse Spark Open 816B-A42B)."
faq:
  - q: "What is the best open source LLM in 2026?"
    a: "Filter by hardware and licence before reading any benchmark. On a 24–32 GB laptop or consumer GPU, Qwen4-35B-A3B (Apache-2.0, 1M context, 3B active), Gemma 4 31B, Qwen3.8-27B, and Muse Glimmer 30B lead. On a single 80 GB GPU, gpt-oss-120b (Apache-2.0, MXFP4) and Mistral Small 4 (Apache-2.0) shine. At frontier cluster scale, DeepSeek V4.1-Flash and GLM-5.3-Flash lead the MIT tier, while Kimi K3.1 Pro, Qwen3.8-2.4T, Mistral Large 4, and GLM-5.3 lead under custom licences. Use the interactive filter above to narrow all 17 checkpoints."
  - q: "Why won't a 552B MoE model fit on my GPU if it only activates 16B parameters?"
    a: "In a mixture-of-experts (MoE) model, active parameters determine compute and tokens per second, while total parameters still have to live in memory so the router can dispatch tokens to any expert. Even at 4-bit quantization (~0.55–0.65 bytes per parameter plus KV cache), a 552B backbone needs well over 300 GB of memory—meaning multi-GPU servers or a high-RAM unified-memory workstation, not a 24 GB desktop card."
  - q: "Is Llama still open source?"
    a: "Llama 4 Scout and Maverick (April 5, 2025) remain downloadable under the custom Llama 4 Community License (which includes a 700M MAU restriction), and Meta has released nothing newer under the Llama name. Meta's 2026 open weights ship under the Muse brand: Muse Glimmer 30B (Apache-2.0) and gated Muse Spark Open 816B-A42B (Muse Model License, requiring a separate agreement for MaaS businesses above a revenue threshold)."
  - q: "Which open-weight LLMs are Apache-2.0 or MIT?"
    a: "As of December 2026: DeepSeek V4 and V4.1 (MIT), Qwen4-35B-A3B, Qwen3.8-27B, and all Qwen3.6/3.5 checkpoints (Apache-2.0), GLM-5.3-Flash and GLM-5.2 (MIT), Gemma 4 (Apache-2.0), Mistral Small 4 and Large 3 (Apache-2.0), gpt-oss (Apache-2.0), Granite 4.x (Apache-2.0), Olmo 3.1 (Apache-2.0), Phi-4 (MIT), Muse Glimmer 30B (Apache-2.0), and Cloudflare Clef 2 (Apache-2.0), alongside Tencent Hy4-preview, Xiaomi MiMo-V2.6-Pro, Ant Ling-3.1-flash, Meituan LongCat-2.0, Cohere Command A+, and LG K-EXAONE 2.0."
  - q: "Is DeepSeek V4.1 open source?"
    a: "Its weights and repository are MIT-licensed across every V4 and V4.1 instruct card. The newest downloadable checkpoint is DeepSeek-V4.1-Flash-1017 (October 17, 2026) with 1M context and image input. DeepSeek V4.1-Pro has been named but has no downloadable repository; DeepSeek continues serving V4-Pro-0813 via API as of December 2026."
sources:
  - title: "DeepSeek-V4.1-Flash-1017 model card"
    url: "https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1017"
    publisher: "DeepSeek"
  - title: "Qwen4-35B-A3B model card"
    url: "https://huggingface.co/Qwen/Qwen4-35B-A3B"
    publisher: "Alibaba Qwen"
  - title: "Qwen3.8-2.4T-A95B model card and licence"
    url: "https://huggingface.co/Qwen/Qwen3.8-2.4T-A95B"
    publisher: "Alibaba Qwen"
  - title: "Qwen3.8-27B model card"
    url: "https://huggingface.co/Qwen/Qwen3.8-27B"
    publisher: "Alibaba Qwen"
  - title: "GLM-5.3 model card and licence"
    url: "https://huggingface.co/zai-org/GLM-5.3"
    publisher: "Z.ai"
  - title: "Kimi K3.1 Pro model card and licence"
    url: "https://huggingface.co/moonshotai/Kimi-K3.1-Pro"
    publisher: "Moonshot AI"
  - title: "Kimi K3 model card and licence"
    url: "https://huggingface.co/moonshotai/Kimi-K3"
    publisher: "Moonshot AI"
  - title: "MiniMax-M3 model card and Community License"
    url: "https://huggingface.co/MiniMaxAI/MiniMax-M3"
    publisher: "MiniMax"
  - title: "Muse Spark Open 816B-A42B model card"
    url: "https://huggingface.co/meta-models/Muse-Spark-Open-816B-A42B"
    publisher: "Meta"
  - title: "Muse Glimmer 30B model card"
    url: "https://huggingface.co/meta-models/Muse-Glimmer-30B"
    publisher: "Meta"
  - title: "Mistral Large 4 announcement"
    url: "https://mistral.ai/news/mistral-large-4"
    publisher: "Mistral AI"
  - title: "Mistral Medium 3.5 announcement"
    url: "https://mistral.ai/news/vibe-remote-agents-mistral-medium-3-5"
    publisher: "Mistral AI"
  - title: "gpt-oss-120b model card"
    url: "https://huggingface.co/openai/gpt-oss-120b"
    publisher: "OpenAI"
  - title: "Gemma 4 launch post"
    url: "https://blog.google/innovation-and-ai/technology/developers-tools/gemma-4/"
    publisher: "Google"
  - title: "Nemotron 3.5 Super VL 120B-A12B model card"
    url: "https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Super-VL-120B-A12B-BF16"
    publisher: "NVIDIA"
  - title: "Granite 4.2 30B model card"
    url: "https://huggingface.co/ibm-granite/granite-4.2-30b"
    publisher: "IBM"
related: ["tool:ollama", "tool:vllm", "tool:sglang", "tool:open-webui", "tool:llama-cpp", "tool:lm-studio", "glossary:open-weights", "glossary:gguf", "glossary:mixture-of-experts", "guide:best-local-llm-tools-2026", "guide:self-host-vs-api-llm", "guide:llm-api-pricing-2026", "guide:choosing-the-right-model"]
---

Engineers search for "best open-source LLM," open [Hugging Face](/tools/hugging-face), grab a 700-billion-parameter checkpoint off a leaderboard—and immediately hit two brick walls: **it will not fit on the hardware they have**, and **the LICENSE file quietly bans their business model**.

In December 2026, raw benchmark scores are the *last* filter you should apply. First filter by **licence** (MIT/Apache-2.0 vs custom MaaS/revenue clauses vs non-commercial), then filter by **real VRAM footprint** (remembering that [mixture-of-experts](/glossary/mixture-of-experts) active counts decide speed, while *total* parameters still eat memory), and only then test the remaining 2–3 models on your own prompts. Use the **interactive open-weight filter** above to narrow all 17 verified checkpoints, or work through the hardware and family breakdown below.

## Hardware reality: what actually fits on your machine

Before falling in love with a trillion-parameter flagship, map the checkpoint to the memory you actually own or rent. As a quick sizing rule, 4-bit quantization takes roughly **0.55–0.65 GB per billion total parameters** before KV cache overhead, FP8 takes **~1.0–1.1 GB/B**, and BF16 takes **~2.0 GB/B**:

| Hardware tier | Practical weight budget (4-bit / FP8) | Strongest permissive picks (`MIT` / `Apache-2.0`) | Watch-out |
| --- | --- | --- | --- |
| **16 GB laptop / single 16 GB GPU** | Up to ~20B total at Q4 | `Gemma 4 E2B / E4B / 12B`, `gpt-oss-20b` (card confirms ≤16 GB), `Granite 4.2 8B` | Long contexts (>32K) quickly eat remaining RAM via KV cache |
| **24–32 GB consumer GPU / 36–48 GB Mac** | ~27B–35B total at Q4 | **`Qwen4-35B-A3B`** (3B active, native 1M ctx), `Gemma 4 31B`, `Qwen3.8-27B`, `Muse Glimmer 30B`, `Granite 4.2 30B` | `Qwen4-35B-A3B` streams at 3B speed—the sweet spot for local coding agents |
| **Single 80 GB server GPU (A100 / H100)** | ~110B–128B at FP4/Q4 or ~30B at BF16 | **`gpt-oss-120b`** (MXFP4 fits 1× 80 GB per card), `Mistral Small 4` (119B/6.5B), `Nemotron 3.5 Super VL 120B` *(OpenMDW-1.1)* | Watch `gpt-oss` harmony-format requirement in serving templates |
| **Multi-GPU server (4×–8× H100/H200/B200)** | 320B to 2.8T MoEs | **`DeepSeek-V4.1-Flash`** (552B, MIT), **`GLM-5.3-Flash`** (320B, MIT); custom-licence: `Mistral Large 4` (1.05T), `GLM-5.3` (744B), `Muse Spark Open` (≥700 GB NVFP4), `Qwen3.8-2.4T`, `Kimi K3.1 Pro` (2.8T) | **Self-host math check:** at $0.15–$0.70/MTok serverless APIs, renting 8× GPUs only beats APIs under air-gapped compliance or heavy 24/7 utilization |

That last line trips up a surprising number of teams. Just because `DeepSeek-V4.1-Flash` or `Mistral Large 4` is downloadable does not mean self-hosting it saves money. Serverless providers already serve DeepSeek V4.1 Flash at **$0.30/$1.20** ($0.15/$0.60 direct off-peak) and Mistral Large 4 at **$0.70/$2.10** (see [LLM API Pricing in 2026](/guides/advanced/llm-api-pricing-2026)). Unless you need air-gapped data privacy, custom RL fine-tunes, or sustained >50% GPU cluster load, renting multi-GPU nodes to host 500B–2.8T MoEs costs more than calling the hosted open-weight API.

## All open-weight families at a glance (December 2026)

| Family (lab) | Newest downloadable checkpoint | Size (total / active) | Context | Model-card licence | Modality | Hub |
| --- | --- | --- | --- | --- | --- | --- |
| [DeepSeek](/tools/deepseek) V4.1 | `V4.1-Flash-1017` (Oct 17, 2026) | 552B / 8B prefill, 16B decode | 1M | `mit` | text + image | [deepseek-ai](https://huggingface.co/deepseek-ai) |
| Qwen4 & Qwen3.8 (Alibaba) | `Qwen4-35B-A3B` (Dec 3, 2026); `3.8-2.4T-A95B` (Aug 12); `3.8-27B` (Aug 14) | 35B / 3B; 2.4T / 95B; 27B dense | 1M native (Qwen4); 262K→1M (3.8) | Qwen4-35B & 3.8-27B: `apache-2.0`; 3.8-2.4T: custom | Qwen4 & 27B multimodal; 2.4T text | [Qwen](https://huggingface.co/Qwen) |
| GLM-5.3 (Z.ai) | `GLM-5.3` (Aug 18, 2026); `GLM-5.3-Flash` (Aug 26) | 744B / 40B; Flash 320B / 18B | 1M (128K out) | GLM-5.3: custom; Flash: `mit` | 5.3 text; Flash text, image, video, file | [zai-org](https://huggingface.co/zai-org) |
| Kimi K3.1 & K3 (Moonshot AI) | `Kimi-K3.1-Pro` (Nov 2, 2026); `Kimi-K3` (Jul 27) | 2.8T / ~104B | 1,048,576 | Custom (`kimi-k3.1-pro` / Kimi K3) | text + image | [moonshotai](https://huggingface.co/moonshotai) |
| MiniMax M3 | `MiniMax-M3` (Jun 12, 2026) | ~428B / 23B | 1M | Custom (non-commercial by default) | text, image, video | [MiniMaxAI](https://huggingface.co/MiniMaxAI) |
| Meta Muse | `Muse-Spark-Open-816B-A42B` (Oct 15, 2026); `Glimmer-30B` (Aug 2026) | 816B / 42B; 29.6B dense | 1M; 131K+ | Spark Open: gated custom; Glimmer: `apache-2.0` | Spark: text/img/vid/audio; Glimmer: text+img | [meta-models](https://huggingface.co/meta-models) |
| Meta Llama 4 | Scout & Maverick (Apr 5, 2025) | 109B / 17B; 400B / 17B | 10M; 1M | Custom (700M MAU clause, gated) | text + image | [meta-llama](https://huggingface.co/meta-llama) |
| Mistral AI | Large 4 (late Oct 2026); Medium 3.5 (May 22); Small 4 (Mar 16) | 1.05T / 52B; 128B dense; 119B / 6.5B | 256K+ | Large 4: modified MIT (MaaS restricted); Med 3.5: modified MIT; Small 4: `apache-2.0` | Native multimodal (Large 4); text + image | [mistralai](https://huggingface.co/mistralai) |
| OpenAI gpt-oss | `gpt-oss-120b` & `20b` (Aug 4, 2025) | 117B / 5.1B; 21B / 3.6B | 131,072 | `apache-2.0` | text | [openai](https://huggingface.co/openai) |
| Google Gemma 4 | E2B, E4B, 12B, 26B A4B, 31B (Mar–Jun 2026) | 30.7B dense; 25.2B / 3.8B; 11.95B | 256K (12–31B); 128K (E2B/E4B) | `apache-2.0` | text + image (+ audio on E2B/E4B/12B) | [google](https://huggingface.co/google) |
| NVIDIA Nemotron 3.5 | Super VL `120B-A12B` & Bolt `74B-A9B` (Oct 15, 2026) | 120B / 12B; 74B / 9B | up to 1M / 256K | `openmdw-1.1` | text, image, video | [nvidia](https://huggingface.co/nvidia) |
| IBM Granite 4.2 | 3B, 8B, 30B (Aug 25, 2026) | 3B, 8B, 30B dense | 128K→512K | `apache-2.0` | text | [ibm-granite](https://huggingface.co/ibm-granite) |
| Ai2 OLMo | Olmo 3.1 32B Think & Instruct (Dec 12, 2025) | 32B dense | 65,536 | `apache-2.0` (weights + data + code) | text | [allenai](https://huggingface.co/allenai) |

Not downloadable as of December 2026: **DeepSeek V4.1-Pro** (named, no repo; DeepSeek still serves V4-Pro-0813 via API) and **Qwen3.7-Plus** (hosted only).

## Family-by-family engineering breakdown

### DeepSeek V4.1: the permissive frontier anchor

Every V4 and V4.1 instruct checkpoint carries a clean **MIT License**, making [DeepSeek](/tools/deepseek) the easiest legal approval at frontier MoE scale. `DeepSeek-V4.1-Flash-1017` runs a 552B multimodal backbone activating 8B parameters during prefill and 16B during decode across a 1M window, with tunable reasoning effort (1–100). Self-reported card marks: Terminal-Bench 4.0 42.3, DeepSWE v1.1 77.0, HLE (no tools) 42.6. If you want frontier open weights with zero SaaS/MaaS legal negotiation, start here.

### Qwen4 and Qwen3.8: best local MoE, split licence at 2.4T

Alibaba kicked off Qwen4 on December 3, 2026 with **`Qwen4-35B-A3B`** (plus an FP8 variant) under **Apache-2.0**: a natively multimodal hybrid linear-and-sparse-attention MoE (Gated DeltaNet + Qwen Sparse Attention) with a **native 1M context window** and only **3B active parameters**. That combination makes it the most practical single-workstation / Mac Studio coding and agent checkpoint of late 2026—and it is already spawning Apache-2.0 derivatives like [Cloudflare's Clef 2 decision model](/news/2026-12-14-cloudflare-clef-2-open-weight-decision-model).

At trillion-parameter scale, watch the licence line carefully: `Qwen3.8-27B` (262K→1M context; card: SWE-bench Pro 61.7, GPQA Diamond 89.2) and all Qwen3.6/3.5 checkpoints stay Apache-2.0, while **`Qwen3.8-2.4T-A95B`** (text-only, always-on thinking; card: Terminal Bench 2.1 86.6, SWE-bench Pro 67.7, GPQA Diamond 92.6) sits under the custom `Qwen3.8-Max License`, and `Qwen3.8-Flash-Next` (125B/6B) uses `Qwen Community License 1.0`.

### GLM-5.3 and GLM-5.3-Flash: pick Flash for MIT and multimodality

Z.ai kept **`GLM-5.3-Flash`** (320B / 18B active, natively multimodal across text, image, video, and files) on **MIT**, while moving the 744B / 40B text-only flagship **`GLM-5.3`** (always-on reasoning; card: Terminal Bench 2.1 88.2, DeepSWE v1.1 66.9, CyberGym 84.5) onto a custom `GLM-5.3 License`. For most self-hosting teams, Flash is the cleaner choice—half the hardware footprint, multimodal, and unrestricted MIT.

### Kimi K3.1 Pro and Kimi K3: maximum scale, maximum harness skepticism

Moonshot AI followed July's 2.8T / 104B **Kimi K3** (MXFP4 QAT, 1M context) with **`Kimi-K3.1-Pro`** on November 2, 2026—RL post-trained for coding, financial research, factual accuracy, and 3D tasks—both under custom Moonshot licences (`kimi-k3.1-pro` / Kimi K3 License, replacing earlier Modified MIT terms). K3 also illustrates why comparing self-reported benchmark cards across labs is useless: Moonshot's card lists K3 at **77.8 on ProgramBench**, while DeepSeek's and Z.ai's cards score K3 at **17.5** on a differently configured ProgramBench harness. Test on your own evals before provisioning multi-node 2.8T hardware.

### Meta: Llama is frozen, Muse is the 2026 line

Llama 4 Scout and Maverick (April 2025, 700M MAU custom licence) are the final Llama-branded weights. Meta's 2026 open weights live under `meta-models` as **Muse**: **`Muse Glimmer 30B`** (Apache-2.0, dense 29.6B with a perception encoder, explicitly distilled for consumer-hardware agent tasks; card SWE-Bench Verified 76.0) is a genuine drop-in local option, while **`Muse Spark Open 816B-A42B`** (October 2026, full text/image/video/audio, 1M context; card GPQA Diamond 89.0, OSWorld Verified 80.4) is gated under the custom Muse Model License and requires **≥700 GB VRAM at NVFP4 (2 TB BF16)** per its own card.

### Mistral Small 4, Medium 3.5, and Large 4

Behind [Mistral Vibe](/tools/mistral-vibe), Mistral spans three licence tiers: **`Mistral Small 4`** (119B / 6.5B active, 256K context, multimodal) is clean **Apache-2.0**; **`Mistral Medium 3.5`** (128B dense; card SWE-Bench Verified 77.6%) uses Modified MIT; and **`Mistral Large 4`** ("Le Chonk", 1.05T / 52B active, open weights released late October 2026) ships under the **Mistral Ecosystem Open-Weight License**—broadly commercial for apps, while restricting third-party model-as-a-service resale.

### Gemma 4, gpt-oss, Nemotron 3.5, Granite 4.2, and MiniMax M3

- **Google Gemma 4 (`apache-2.0`):** Google reversed its custom-terms history here—all five Gemma 4 sizes (E2B, E4B, 12B, 26B A4B, and 31B dense; configurable thinking + function calling; 31B card: LiveCodeBench v6 80.0%, GPQA Diamond 84.3%) are OSI-approved Apache-2.0 (Gemma 3/3n stay on custom terms). One of the cleanest local/edge families available.
- **OpenAI `gpt-oss` (`apache-2.0`):** `gpt-oss-120b` (117B/5.1B, fits one 80 GB GPU in MXFP4) and `gpt-oss-20b` (21B/3.6B, fits 16 GB) remain strong Apache-2.0 text workhorses—just remember they require OpenAI's harmony prompt format and have seen no refresh since August 2025.
- **NVIDIA Nemotron 3.5 (`openmdw-1.1`):** Hybrid Mamba-2 + MoE checkpoints (`Super VL 120B-A12B` and `Bolt 74B-A9B`, October 2026; Super VL card: LiveCodeBench v6 88.22, SWE-bench Verified 71.10) backed by open training recipes and data under the Linux Foundation's OpenMDW-1.1 licence.
- **IBM Granite 4.2 (`apache-2.0`):** Conservative enterprise dense checkpoints (3B, 8B, 30B; 128K→512K context; built-in thinking and tool calling) with zero licence ambiguity.
- **MiniMax M3 (skip for commercial self-hosting):** Capable ~428B/23B multimodal MoE (1M context; card SWE-Bench Verified 80.5), but its Community License is **non-commercial by default** and requires visible "Built with MiniMax M3" attribution plus written authorization above $20M annual revenue.
- **Other verified checkpoints (Dec 2026):** Ai2's **Olmo 3.1 32B** remains the gold standard for full open-source transparency (Apache-2.0 weights + Dolma 3/Dolci datasets + training code, with a 72.6B/4.1B Olmo MoE previewed in December 2026—see our [week 50 recap](/news/weekly-recap-2026-w50)); Microsoft's newest Phi stays at **Phi-4-reasoning-vision-15B** (MIT, March 2026); plus verified permissive releases from Tencent (`Hy4-preview`, Apache-2.0), Xiaomi (`MiMo-V2.6-Pro`, MIT), Ant (`Ling-3.1-flash`, MIT), Meituan (`LongCat-2.0`, MIT), Cohere (`Command A+`, Apache-2.0), LG (`K-EXAONE 2.0`, Apache-2.0), and Arcee (`Trinity-Large-Thinking`, OpenMDW-1.1).

## Licence traps to check in the actual LICENSE file

Never trust the Hugging Face tag alone—multiple frontier cards tag `other` and bury commercial triggers inside `LICENSE`:

- **Safe for any commercial product (including MaaS hosting):** `mit` and `apache-2.0` rows (`DeepSeek V4.1-Flash`, `GLM-5.3-Flash`, `Qwen4-35B-A3B`, `Qwen3.8-27B`, `Gemma 4`, `Mistral Small 4`, `Muse Glimmer 30B`, `gpt-oss`, `Granite 4.2`, `Olmo 3.1`).
- **Fine for internal/app use, legal review required if you resell inference or operate at large scale:** `Qwen3.8-2.4T` (attribution >100M MAU or $20M monthly revenue; separate MaaS licence >$50M/12 mo), `Kimi K3/K3.1 Pro` (separate MaaS agreement >$20M revenue), `Muse Spark Open` (notification + "Built with Muse Spark Open" >$20M), `Mistral Large 4` (MaaS restricted), `GLM-5.3` (Z.ai security review for MaaS >$10B), and `OpenMDW-1.1` (`Nemotron 3.5`, `Trinity`).
- **Non-commercial by default:** `MiniMax M3` and `M2.7`.

## Serving stack: local vs production

- **Laptop / single workstation:** [Ollama](/tools/ollama) (v0.40.22 in December 2026 added Apple Silicon MLX support for DeepSeek V4.1 Flash and disk-backed conversation paging), [llama.cpp](/tools/llama-cpp) (`llama serve -hf ...`), [LM Studio](/tools/lm-studio), or [Jan](/tools/jan) running [GGUF](/glossary/gguf) or MLX weights, optionally behind [Open WebUI](/tools/open-webui). Full desktop breakdown in [Best Tools for Running LLMs Locally](/guides/comparisons/best-local-llm-tools-2026).
- **Production multi-user GPU serving:** [vLLM](/tools/vllm) and [SGLang](/tools/sglang) remain the standard—even [Cloudflare's open-source Rust Infire reference engine](/news/2026-12-13-cloudflare-open-sources-infire-rust-inference-engine) points production operators back to them. Always pass the model family's tool-call and reasoning parsers (for example `vllm serve Qwen/Qwen3.8-27B --reasoning-parser qwen3 --enable-auto-tool-choice --tool-call-parser qwen3_coder`), and stick to native safetensors/FP8 rather than vLLM's experimental GGUF plugin.

## Practical shortlist

- **Best laptop / 24–32 GB coding & agent checkpoint:** `Qwen4-35B-A3B` (Apache-2.0, 1M context, 3B active speed) or `Muse Glimmer 30B` / `Gemma 4 31B`.
- **Best single 80 GB GPU checkpoint:** `gpt-oss-120b` (MXFP4, Apache-2.0) or `Mistral Small 4` (Apache-2.0, multimodal).
- **Best permissive frontier MoE (zero legal friction):** `DeepSeek-V4.1-Flash-1017` or `GLM-5.3-Flash` (both MIT).
- **Best fully open research stack (weights + data + code):** `Olmo 3.1 32B` or `Nemotron 3.5`.
- **Need to build a custom shortlist from Hugging Face cards?** Run our [open-model-scout](/agents/data-ai/open-model-scout) agent against your exact licence and VRAM ceiling, and check [LLM Benchmarks Explained](/guides/evaluation/llm-benchmarks-explained-2026), [Choosing the Right Model](/guides/getting-started/choosing-the-right-model), and [Self-Hosting vs API](/guides/mlops/self-host-vs-api-llm) before committing GPU spend.
