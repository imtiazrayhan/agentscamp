---
title: "Best Open-Source LLMs in 2027: The Open-Weight Families Compared"
description: "2027 open-weight LLMs (checked Dec 30, 2026): DeepSeek V4.1-1214, GLM-5.4, Muse Glimmer 1.5, Mistral 5, Hy4.1, Ling-3.3 & Qwen4 on VRAM, licenses & serving."
seoTitle: "Best Open-Source LLMs in 2027 (Open-Weight Models Compared)"
seoDescription: "2027 open-weight LLMs (checked Dec 30, 2026): VRAM fit, MIT/Apache-2.0 vs $50M–$1B MaaS caps, Dec 2026 drops (GLM-5.4, Muse 1.5, Mistral 5) & filter."
author: "Imtiaz Rayhan"
date: 2026-10-20
updated: 2026-12-30
reviewed: 2026-12-30
freshness: "tier1"
color: "green"
depth: "cornerstone"
topics: ["mlops-ai-infra"]
audience: ["ai-engineers", "developers"]
tags: ["comparison", "open-source", "open-weights", "llm", "best-of"]
keywords: ["best open source llm 2027", "best open source llm 2026", "open weight models 2027", "deepseek v4.1 flash 1214", "glm 5.4 open weights", "muse glimmer 1.5", "mistral 5 flash", "qwen4 35b a3b", "ling 3.3 flash", "hy4.1 flash"]
summary: "Checked Dec 30, 2026 for 2027: filter open-weight LLMs by licence (MIT/Apache-2.0 vs $50M–$1B MaaS caps) and real VRAM fit before benchmarks. Use the 17-model filter above or the December 14–26 drops below (DeepSeek V4.1-1214, Muse Glimmer 1.5, Mistral 5, GLM-5.4, Hy4.1-flash, Ling-3.3-flash)."
keyTakeaways:
  - "Six late-December 2026 open-weight drops reshaped the 2027 table: DeepSeek-V4.1-Flash-1214 (MIT, computer use), Meta Muse Glimmer 1.5 (Apache-2.0, 30B/1M + video), Mistral 5 Flash/Nano preview, Z.ai GLM-5.4 (754B Loop MoE), Tencent Hy4.1-flash (220B Engram), and Ant InclusionAI Ling-3.3-flash (MIT, 564.5B)."
  - "Do not confuse MoE active parameters with RAM footprint: Qwen4-35B-A3B generates at 3B speed yet needs ~22–26 GB at 4-bit, Meta Muse Glimmer 1.5 needs ~21.8–22.1 GiB before ~2.5–3.5 GiB runtime buffers (so 24 GB GPUs cap at 512K without CPU vision offload), and 552B–754B MoEs still require multi-GPU nodes."
  - "Commercial MaaS revenue caps diverged sharply in December 2026: DeepSeek-V4.1-Flash-1214, Ant Ling-3.3-flash, and GLM-5.3-Flash stay unrestricted MIT; Qwen4-35B-A3B and Muse Glimmer 1.5 stay Apache-2.0; Tencent Hy4.1-flash gates MaaS at $50M revenue / 100M MAU; GLM-5.4 and Mistral 5 Flash gate MaaS at >$1B."
  - "Check serving-runtime readiness before switching: stable vLLM v0.36.0 (Dec 25, 2026) adds Qwen4 MoE, Hopper FA4 FP8-KV, and Rust /v1/messages, yet GLM-5.4, Hy4.1-flash, and Ling-3.3-flash still require nightly or custom images, and Mistral 5 Flash recommends Mistral's vLLM fork."
  - "Unless you have strict data residency or high sustained cluster utilization, paying $0.15–$0.70/MTok serverless API rates for DeepSeek V4.1 Flash or Mistral 5 Flash beats renting 4×–8× GPU nodes by a wide margin—and always-on thinking models (GLM-5.4, Mistral 5) require capping reasoning_effort."
  - "Ignore cross-vendor benchmark leaderboards: Kimi K3 reports 77.8 on ProgramBench on its own card while DeepSeek's and Z.ai's cards report it at 17.5 on a differently defined harness."
faq:
  - q: "What is the best open source LLM in 2027?"
    a: "Checked December 30, 2026: filter by hardware and licence before reading any benchmark. On a 24–32 GB GPU or 36–48 GB Mac, Qwen4-35B-A3B (Apache-2.0, 1M context, 3B active) and Meta Muse Glimmer 1.5 (Dec 18, 2026, Apache-2.0, 29.6B dense, 1M context + video + DFlash-2 drafters) lead alongside Gemma 4 31B and Qwen3.8-27B. On a single 80 GB GPU, gpt-oss-120b (MXFP4) and Mistral Small 4 (Apache-2.0) lead. At frontier cluster scale, MIT-licensed DeepSeek-V4.1-Flash-1214 (computer use) and Ant Ling-3.3-flash (564.5B, AA Index 41) lead the unrestricted tier, while Z.ai GLM-5.4 (754B Loop MoE), Mistral 5 Flash, Kimi K3.1 Pro, and Qwen3.8-2.4T lead under custom MaaS licences."
  - q: "Why won't a 552B MoE model fit on my GPU if it only activates 16B parameters?"
    a: "In a mixture-of-experts (MoE) model, active parameters determine compute and tokens per second, while total parameters still have to live in memory so the router can dispatch tokens to any expert. Even at 4-bit quantization (~0.55–0.65 bytes per parameter plus KV cache), a 552B backbone needs well over 300 GB of memory—meaning multi-GPU servers or a high-RAM unified-memory workstation, not a 24 GB desktop card."
  - q: "Is Llama still open source?"
    a: "Llama 4 Scout and Maverick (April 5, 2025) remain downloadable under the custom Llama 4 Community License (which includes a 700M MAU restriction), and Meta has released nothing newer under the Llama name. Meta's 2026 open weights ship under the Muse brand: Apache-2.0 Muse Glimmer 1.5 (30B dense, Dec 18, 2026, 1M context + video) and gated Muse Spark Open 816B-A42B (Muse Model License)."
  - q: "Which open-weight LLMs are Apache-2.0 or MIT?"
    a: "Checked December 30, 2026: DeepSeek V4 and V4.1-Flash-1214 (MIT), Ant InclusionAI Ling-3.3-flash (MIT, 564.5B), GLM-5.3-Flash and GLM-5.2 (MIT), Qwen4-35B-A3B and Qwen3.8-27B (Apache-2.0), Meta Muse Glimmer 1.5 and 1.0 (Apache-2.0), Gemma 4 (Apache-2.0), Mistral Small 4 and Large 3 (Apache-2.0), gpt-oss (Apache-2.0), Granite 4.x (Apache-2.0), Olmo 3.1 (Apache-2.0), Phi-4 (MIT), and Cloudflare Clef 2 (Apache-2.0). By contrast, GLM-5.4, Mistral 5 Flash, and Tencent Hy4.1-flash carry custom MaaS revenue gates ($50M to $1B)."
  - q: "Is DeepSeek V4.1 open source?"
    a: "Its weights and repository are MIT-licensed across every V4 and V4.1 instruct card. The newest downloadable checkpoint is DeepSeek-V4.1-Flash-1214 (December 14, 2026), which keeps the 552B MoE (8B/16B active, 1M context) and adds native computer use, parallel tool calling, and the deepseek-recipe prompt toolkit. DeepSeek V4.1-Pro has been named but has no downloadable repository; DeepSeek continues serving V4-Pro-0813 via API as of December 30, 2026."
sources:
  - title: "DeepSeek-V4.1-Flash-1214 model card"
    url: "https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1214"
    publisher: "DeepSeek"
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
  - title: "zai-org/GLM-5.4 model card and weights"
    url: "https://huggingface.co/zai-org/GLM-5.4"
    publisher: "Z.ai"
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
  - title: "Muse Glimmer 1.5 model card (meta-models/Muse-Glimmer-1.5-30B)"
    url: "https://huggingface.co/meta-models/Muse-Glimmer-1.5-30B"
    publisher: "Meta"
  - title: "Mistral 5 Flash and Nano announcement"
    url: "https://mistral.ai/news/mistral-5/"
    publisher: "Mistral AI"
  - title: "Mistral Large 4 announcement"
    url: "https://mistral.ai/news/mistral-large-4"
    publisher: "Mistral AI"
  - title: "tencent/Hy4.1-flash model card and weights"
    url: "https://huggingface.co/tencent/Hy4.1-flash"
    publisher: "Tencent"
  - title: "inclusionAI/Ling-3.3-flash model card and weights"
    url: "https://huggingface.co/inclusionAI/Ling-3.3-flash"
    publisher: "InclusionAI"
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
  - title: "vLLM v0.36.0 release notes"
    url: "https://github.com/vllm-project/vllm/releases/tag/v0.36.0"
    publisher: "vLLM Project"
related: ["tool:ollama", "tool:vllm", "tool:sglang", "tool:open-webui", "tool:llama-cpp", "tool:lm-studio", "glossary:open-weights", "glossary:gguf", "glossary:mixture-of-experts", "guide:best-local-llm-tools-2026", "guide:self-host-vs-api-llm", "guide:llm-api-pricing-2026", "guide:choosing-the-right-model"]
---

Engineers search for "best open-source LLM," open [Hugging Face](/tools/hugging-face), grab a 700-billion-parameter checkpoint off a leaderboard—and immediately hit two brick walls: **it will not fit on the hardware they have**, and **the LICENSE file quietly bans their business model**.

Entering **2027** (updated **December 30, 2026** after a flurry of December 14–25 1M-context releases), raw benchmark scores are still the *last* filter you should apply. First filter by **licence** (MIT/Apache-2.0 vs custom $50M–$1B MaaS clauses vs non-commercial), then filter by **real VRAM footprint** (remembering that [mixture-of-experts](/glossary/mixture-of-experts) active counts decide speed, while *total* parameters still eat memory), then verify **serving runtime readiness** (several late-December 1M MoEs do not run on stable `vLLM v0.36.0` yet). Use the **17-model interactive open-weight filter** above for the core baseline, and check the late-December releases and hardware breakdown below.

## Hardware reality: what actually fits on your machine

Before falling in love with a trillion-parameter flagship, map the checkpoint to the memory you actually own or rent. As a quick sizing rule, 4-bit quantization takes roughly **0.55–0.65 GB per billion total parameters** before KV cache overhead, FP8 takes **~1.0–1.1 GB/B**, and BF16 takes **~2.0 GB/B**:

| Hardware tier | Practical weight budget (4-bit / FP8) | Strongest permissive picks (`MIT` / `Apache-2.0`) | Watch-out |
| --- | --- | --- | --- |
| **16 GB laptop / single 16 GB GPU** | Up to ~20B total at Q4 | `Gemma 4 E2B / E4B / 12B`, `gpt-oss-20b` (card confirms ≤16 GB), `Granite 4.2 8B`, `Nemotron 3.5 Decision 8B` *(OpenMDW-1.1)* | Long contexts (>32K) quickly eat remaining RAM via KV cache |
| **24–32 GB consumer GPU / 36–48 GB Mac** | ~27B–35B total at Q4 | **`Qwen4-35B-A3B`** (3B active, native 1M ctx), **`Muse Glimmer 1.5`** (Dec 18, 29.6B dense, 1M + video), `Gemma 4 31B`, `Qwen3.8-27B`, `Granite 4.2 30B` | `Muse Glimmer 1.5` hits 512K max on 24 GB GPUs without CPU vision offload (32 GB+ fits 1M); `Qwen4-35B-A3B` streams at 3B speed |
| **Single 80 GB server GPU (A100 / H100)** | ~110B–128B at FP4/Q4 or ~30B at BF16 | **`gpt-oss-120b`** (MXFP4 fits 1× 80 GB per card), `Mistral Small 4` (119B/6.5B), `Nemotron 3.5 Super VL 120B` *(OpenMDW-1.1)* | Also consider `Mistral 5 Nano` preview (95B/7B) under custom Mistral 5 terms; watch `gpt-oss` harmony prompt format |
| **Multi-GPU server (4×–8× H100/H200/B200/GB300)** | 220B to 2.8T MoEs | **`DeepSeek-V4.1-Flash-1214`** (552B, MIT), **`Ant Ling-3.3-flash`** (564.5B, MIT), **`GLM-5.3-Flash`** (320B, MIT); custom-licence: `GLM-5.4` (754B Loop MoE), `Mistral 5 Flash` (422B), `Hy4.1-flash` (220B + 127 GB host RAM), `Mistral Large 4` (1.05T), `Muse Spark Open` (≥700 GB NVFP4), `Qwen3.8-2.4T`, `Kimi K3.1 Pro` (2.8T) | **Self-host math & runtime check:** at $0.15–$0.60/MTok serverless APIs, renting 4×–8× GPUs only beats APIs under air-gapped compliance or sustained high load—and `GLM-5.4`, `Hy4.1-flash`, and `Ling-3.3-flash` still need nightly/custom serving containers |

That last line trips up a surprising number of teams. Just because `DeepSeek-V4.1-Flash-1214` or `Mistral 5 Flash` is downloadable does not mean self-hosting it saves money. Serverless providers already serve DeepSeek V4.1 Flash at **$0.30/$1.20** ($0.15/$0.60 direct off-peak) and Mistral 5 Flash at **$0.21/$0.60** (see [LLM API Pricing](/guides/advanced/llm-api-pricing-2026)). Unless you need air-gapped data privacy, custom RL fine-tunes, or sustained >50% GPU cluster load, renting multi-GPU nodes to host 400B–2.8T MoEs costs more than calling hosted open-weight APIs.

## All open-weight families at a glance (2027)

*Checked December 30, 2026 against Hugging Face model cards, LICENSE files, and serving recipes.*

| Family (lab) | Newest downloadable checkpoint | Size (total / active) | Context | Model-card licence | Modality | Hub |
| --- | --- | --- | --- | --- | --- | --- |
| [DeepSeek](/tools/deepseek) V4.1 | `V4.1-Flash-1214` (Dec 14, 2026) | 552B / 8B prefill, 16B decode | 1M | `mit` | text + image + computer use | [deepseek-ai](https://huggingface.co/deepseek-ai) |
| Qwen4 & Qwen3.8 (Alibaba) | `Qwen4-35B-A3B` (Dec 3, 2026); `3.8-2.4T-A95B` (Aug 12); `3.8-27B` (Aug 14) | 35B / 3B; 2.4T / 95B; 27B dense | 1M native (Qwen4); 262K→1M (3.8) | Qwen4-35B & 3.8-27B: `apache-2.0`; 3.8-2.4T: custom | Qwen4 & 27B multimodal; 2.4T text | [Qwen](https://huggingface.co/Qwen) |
| GLM-5.4 & 5.3 (Z.ai) | `GLM-5.4` (Dec 23, 2026); `GLM-5.3-Flash` (Aug 26) | 754B / ~32–42B (Loop 106L); Flash 320B / 18B | 1M (Hopper FP8 ~256K–320K) | GLM-5.4: custom (>$1B MaaS); Flash: `mit` | text, image, video | [zai-org](https://huggingface.co/zai-org) |
| Ant InclusionAI Ling | `Ling-3.3-flash` + `dspark` (Dec 24–25, 2026) | 564.5B / 25B (63 KDA + 9 CSA) | 1M | `mit` (no MaaS cap) | text, image, video | [inclusionAI](https://huggingface.co/inclusionAI) |
| Tencent Hy4.1 | `Hy4.1-flash` (Dec 24, 2026) | 220.3B / ~12B (incl. 63.5B Engram) | 1M (vLLM tested 131K) | Custom Hy 1.0 ($50M / 100M MAU MaaS) | text, image, computer use | [tencent](https://huggingface.co/tencent) |
| Kimi K3.1 & K3 (Moonshot AI) | `Kimi-K3.1-Pro` (Nov 2, 2026); `Kimi-K3` (Jul 27) | 2.8T / ~104B | 1,048,576 | Custom (`kimi-k3.1-pro` / Kimi K3) | text + image | [moonshotai](https://huggingface.co/moonshotai) |
| MiniMax M3 | `MiniMax-M3` (Jun 12, 2026) | ~428B / 23B | 1M | Custom (non-commercial by default) | text, image, video | [MiniMaxAI](https://huggingface.co/MiniMaxAI) |
| Meta Muse | `Muse-Glimmer-1.5-30B` (Dec 18, 2026); `Muse-Spark-Open-816B-A42B` (Oct 15) | 29.6B dense; 816B / 42B | 1M+ (Glimmer 1.5); 1M (Spark) | Glimmer 1.5: `apache-2.0`; Spark Open: gated custom | Glimmer 1.5: text/img/vid; Spark: + audio | [meta-models](https://huggingface.co/meta-models) |
| Meta Llama 4 | Scout & Maverick (Apr 5, 2025) | 109B / 17B; 400B / 17B | 10M; 1M | Custom (700M MAU clause, gated) | text + image | [meta-llama](https://huggingface.co/meta-llama) |
| Mistral AI | **Mistral 5 Flash & Nano preview** (Dec 17, 2026); Large 4 (Oct); Small 4 (Mar) | 422B / 24B (Flash); 95B / 7B (Nano); 1.05T / 52B (Large 4); 119B / 6.5B (Small 4) | 1M (Mistral 5); 256K+ (4) | Mistral 5 Flash / Large 4: modified MIT (MaaS / >$1B gate); Small 4: `apache-2.0` | Text, image, PDF (Mistral 5) | [mistralai](https://huggingface.co/mistralai) |
| OpenAI gpt-oss | `gpt-oss-120b` & `20b` (Aug 4, 2025) | 117B / 5.1B; 21B / 3.6B | 131,072 | `apache-2.0` | text | [openai](https://huggingface.co/openai) |
| Google Gemma 4 | E2B, E4B, 12B, 26B A4B, 31B (Mar–Jun 2026) | 30.7B dense; 25.2B / 3.8B; 11.95B | 256K (12–31B); 128K (E2B/E4B) | `apache-2.0` | text + image (+ audio on E2B/E4B/12B) | [google](https://huggingface.co/google) |
| NVIDIA Nemotron 3.5 | Super VL `120B-A12B`, Bolt `74B-A9B`, Decision `8B` (Dec 16, 2026) | 120B / 12B; 74B / 9B; 8B | up to 1M / 256K | `openmdw-1.1` | text, image, video | [nvidia](https://huggingface.co/nvidia) |
| IBM Granite 4.2 | 3B, 8B, 30B (Aug 25, 2026) | 3B, 8B, 30B dense | 128K→512K | `apache-2.0` | text | [ibm-granite](https://huggingface.co/ibm-granite) |
| Ai2 OLMo | Olmo 3.1 32B Think & Instruct (Dec 12, 2025) | 32B dense | 65,536 | `apache-2.0` (weights + data + code) | text | [allenai](https://huggingface.co/allenai) |

Not downloadable as of December 30, 2026: **DeepSeek V4.1-Pro** (named, no repo; DeepSeek still serves V4-Pro-0813 via API), **Kimi K3.2 Flash** (launched consumer-first December 22, 2026 and added to Vercel AI Gateway December 25 at `$0.30/$1.20`; direct API and open weights still pending per [our release analysis](/news/2026-12-23-moonshot-kimi-k3-2-flash)), and **Qwen3.7-Plus** (hosted only).

## Family-by-family engineering breakdown

### DeepSeek V4.1-Flash-1214: the permissive frontier anchor

Every V4 and V4.1 instruct checkpoint carries a clean **MIT License**, making [DeepSeek](/tools/deepseek) the easiest legal approval at frontier MoE scale. On **December 14, 2026**, DeepSeek replaced `1017` with **[DeepSeek-V4.1-Flash-1214](/news/2026-12-15-deepseek-v4-1-flash-1214)**: same 552B multimodal MoE (8B prefill / 16B decode, 1M context, up to 384K output tokens on DeepSeek's API) at unchanged `$0.15/$0.60` off-peak pricing, now adding **native computer use**, **parallel tool calling**, and the open-source `deepseek-recipe` Rust/Python prompt toolkit. Self-reported card marks jump sharply over `1017`: Terminal-Bench 4.1 rises from `39.2` to `61.1`, SWE-sweep from `4.9` to `13.1`, and OSWorld V2.1 (offline) from `74.9` to `83.3`. If you want frontier open weights with zero MaaS legal negotiation, start here.

### Qwen4 and Qwen3.8: best local MoE, split licence at 2.4T

Alibaba kicked off Qwen4 on December 3, 2026 with **`Qwen4-35B-A3B`** (plus an FP8 variant) under **Apache-2.0**: a natively multimodal hybrid linear-and-sparse-attention MoE (Gated DeltaNet + Qwen Sparse Attention) with a **native 1M context window** and only **3B active parameters**. That combination remains one of the fastest single-workstation / Mac Studio coding and agent checkpoints entering 2027—and already spawns Apache-2.0 derivatives like [Cloudflare's Clef 2 decision model](/news/2026-12-14-cloudflare-clef-2-open-weight-decision-model).

At trillion-parameter scale, watch the licence line carefully: `Qwen3.8-27B` (262K→1M context; card: SWE-bench Pro 61.7, GPQA Diamond 89.2) and all Qwen3.6/3.5 checkpoints stay Apache-2.0, while **`Qwen3.8-2.4T-A95B`** (text-only, always-on thinking; card: Terminal Bench 2.1 86.6, SWE-bench Pro 67.7, GPQA Diamond 92.6) sits under the custom `Qwen3.8-Max License`, and `Qwen3.8-Flash-Next` (125B/6B) uses `Qwen Community License 1.0`.

### Z.ai GLM-5.4, Ant Ling-3.3-flash, and Tencent Hy4.1-flash: December's three 1M MoEs

Three late-December open-weight drops illustrate the exact trade-offs facing multi-GPU operators in 2027—none run on stable `vLLM v0.36.0` yet, and their licences split cleanly:

- **[Z.ai GLM-5.4](/news/2026-12-24-zai-glm-5-4-open-weights-loop-transformer) (Dec 23, 2026, custom `GLM-5.4 License`):** A **754B** Loop Transformer MoE (744B-A40B backbone + vision/video encoder) running 28 middle layers twice for 106 effective layers. Active 1M context requires Blackwell NVFP4/MXFP8 (`8× H200` FP8 caps at ~256K–320K), thinking cannot be turned off (default `max`), `llama.cpp b13688` is text-only, and Clause 2 requires Z.AI security review for MaaS operators above **$1B** in 12-month revenue. For pure MIT with lower hardware cost, **`GLM-5.3-Flash`** (320B/18B, MIT) remains the cleaner permissive pick.
- **[Ant InclusionAI Ling-3.3-flash](/news/2026-12-26-ant-inclusionai-ling-3-3-flash-open-weights) (Dec 24–25, 2026, clean `MIT`):** A **564.5B / 25B active** multimodal MoE (63 Kimi Delta Attention + 9 Compressed Sparse Attention layers, 1M context, native image/video) plus its MIT `DSpark` drafter. Independently scored **41** on Artificial Analysis Intelligence Index v5.1.1 (#2 among >150B open-weight peers) with toggleable thinking (`enable_thinking: false`) and **zero MaaS cap**—but no public hosted API yet, requiring nightly vLLM (`PR #77379`) or SGLang (`4× GB300` verified).
- **[Tencent Hy4.1-flash](/news/2026-12-26-tencent-hy4-1-flash-open-weights) (Dec 24, 2026, `Tencent Hy License 1.0`):** A **220.3B / ~12B active** model combining a 155.5B LatentMoE backbone with 63.5B Engram n-gram tables and a built-in DFly2.1 drafter (74.9% OSWorld 2.1, `no_think` toggle, AngelSlim desktop GGUFs for 128 GB Macs). Watch three operational catches: vLLM's custom image holds **127 GB of Engram tables in host CPU RAM**, official INT4 falls back to slow Triton kernels on Blackwell (use NVFP4/BF16 on B300/GB300), and Section 10 gates MaaS hosts at **$50M** annual revenue or 100M MAU—20× tighter than GLM-5.4.

### Kimi K3.1 Pro, Kimi K3, and pending K3.2 Flash: maximum scale, maximum harness skepticism

Moonshot AI followed July's 2.8T / 104B **Kimi K3** (MXFP4 QAT, 1M context) with **`Kimi-K3.1-Pro`** on November 2, 2026—RL post-trained for coding, financial research, factual accuracy, and 3D tasks—both under custom Moonshot licences (`kimi-k3.1-pro` / Kimi K3 License, replacing earlier Modified MIT terms). On December 22, 2026 Moonshot debuted **[Kimi K3.2 Flash](/news/2026-12-23-moonshot-kimi-k3-2-flash)** (1M context, native video, always-on thinking defaulting to `max` effort—watch its 277k-token/task verbosity—and `$0.30/$1.20` scheduled API pricing, live on Vercel AI Gateway Dec 25), with open weights promised later. K3 also illustrates why comparing self-reported benchmark cards across labs is useless: Moonshot's card lists K3 at **77.8 on ProgramBench**, while DeepSeek's and Z.ai's cards score K3 at **17.5** on a differently configured ProgramBench harness. Test on your own evals before provisioning multi-node 2.8T hardware.

### Meta: Llama is frozen, Muse Glimmer 1.5 leads 30B local agents

Llama 4 Scout and Maverick (April 2025, 700M MAU custom licence) are the final Llama-branded weights. Meta's open weights live under `meta-models` as **Muse**. On **December 18, 2026**, Meta shipped **[Muse Glimmer 1.5](/news/2026-12-20-meta-muse-glimmer-1-5)** (`meta-models/Muse-Glimmer-1.5-30B`, **Apache-2.0**): keeping the 29.6B dense layout while expanding context from 131K to **1M+ tokens**, adding **native video input**, jumping DeepSWE v1.1 from `4.4` to `74.1`, and bundling quantization-aware-distilled 4-bit checkpoints (`NVFP4` and `INT4`), 2.8B `DFlash-2` drafters, and the open-source `muse-inference` runtime (note: ~21.8–22.1 GiB for weights + 1M KV before ~2.5–3.5 GiB runtime buffers means 24 GB GPUs cap at 512K without CPU vision offload; 32 GB+ fits 1M). At cluster scale, **`Muse Spark Open 816B-A42B`** (October 2026, full text/image/video/audio, 1M context) remains gated under the custom Muse Model License and requires **≥700 GB VRAM at NVFP4 (2 TB BF16)** per its own card.

### Mistral 5 Flash & Nano preview, Small 4, Medium 3.5, and Large 4

Behind [Mistral Vibe](/tools/mistral-vibe), Mistral expanded its lineup on **December 17, 2026** with open-weight previews of **[Mistral 5 Flash and Nano](/news/2026-12-18-mistral-5-flash-nano-preview)** (jointly pre-trained with NVIDIA's Nemotron Coalition): **Flash** (422B / 24B active, `$0.21/$0.60` API, 1M context, images/PDFs, always-on thinking) and **Nano** (95B / 7B active, `$0.105/$0.30`). Watch two caveats: Flash's **Mistral 5 Ecosystem Open-Weight License** requires a separate agreement for MaaS hosts and organizations above **$1B** annual revenue, and self-hosting currently recommends Mistral's vLLM fork. In the v4 line, **`Mistral Small 4`** (119B / 6.5B active, 256K context) stays clean **Apache-2.0**, while **`Mistral Large 4`** (1.05T / 52B, October 2026) restricts third-party MaaS resale.

### Gemma 4, gpt-oss, Nemotron 3.5, Granite 4.2, and MiniMax M3

- **Google Gemma 4 (`apache-2.0`):** Google reversed its custom-terms history here—all five Gemma 4 sizes (E2B, E4B, 12B, 26B A4B, and 31B dense; configurable thinking + function calling; 31B card: LiveCodeBench v6 80.0%, GPQA Diamond 84.3%) are OSI-approved Apache-2.0 (Gemma 3/3n stay on custom terms). One of the cleanest local/edge families available.
- **OpenAI `gpt-oss` (`apache-2.0`):** `gpt-oss-120b` (117B/5.1B, fits one 80 GB GPU in MXFP4) and `gpt-oss-20b` (21B/3.6B, fits 16 GB) remain strong Apache-2.0 text workhorses—just remember they require OpenAI's harmony prompt format and have seen no refresh since August 2025.
- **NVIDIA Nemotron 3.5 (`openmdw-1.1`):** Hybrid Mamba-2 + MoE checkpoints (`Super VL 120B-A12B` and `Bolt 74B-A9B`, October 2026) plus December 16's single-pass routing model **[Nemotron 3.5 Decision 8B](/news/2026-12-16-nvidia-nemotron-3-5-decision-8b)** (~18 ms on an RTX PRO 6000), backed by open training recipes and data under OpenMDW-1.1.
- **IBM Granite 4.2 (`apache-2.0`):** Conservative enterprise dense checkpoints (3B, 8B, 30B; 128K→512K context; built-in thinking and tool calling) with zero licence ambiguity.
- **MiniMax M3 (skip for commercial self-hosting):** Capable ~428B/23B multimodal MoE (1M context; card SWE-Bench Verified 80.5), but its Community License is **non-commercial by default** and requires visible "Built with MiniMax M3" attribution plus written authorization above $20M annual revenue.
- **Other verified checkpoints (checked Dec 30, 2026):** Ai2's **Olmo 3.1 32B** remains the gold standard for full open-source transparency (Apache-2.0 weights + Dolma 3/Dolci datasets + training code, with a 72.6B/4.1B Olmo MoE previewed in December 2026—see our [week 50 recap](/news/weekly-recap-2026-w50)); Microsoft's newest Phi stays at **Phi-4-reasoning-vision-15B** (MIT, March 2026); plus verified permissive releases from Xiaomi (`MiMo-V2.6-Pro`, MIT), Meituan (`LongCat-2.0`, MIT), Cohere (`Command A+`, Apache-2.0), LG (`K-EXAONE 2.0`, Apache-2.0), NII (`llm-jp-4.2-8b-thinking`, Apache-2.0), and Arcee (`Trinity-Large-Thinking`, OpenMDW-1.1).

## Licence traps to check in the actual LICENSE file

Never trust the Hugging Face tag alone—multiple frontier cards tag `other` and bury commercial triggers inside `LICENSE`:

- **Safe for any commercial product (including MaaS hosting):** `mit` and `apache-2.0` rows (`DeepSeek-V4.1-Flash-1214`, `Ant Ling-3.3-flash`, `GLM-5.3-Flash`, `Qwen4-35B-A3B`, `Qwen3.8-27B`, `Muse Glimmer 1.5`, `Gemma 4`, `Mistral Small 4`, `gpt-oss`, `Granite 4.2`, `Olmo 3.1`).
- **Fine for internal/app use, legal review required if you resell inference or operate at large scale:** `Hy4.1-flash` (MaaS >$50M rev or 100M MAU), `Qwen3.8-2.4T` (attribution >100M MAU or $20M/mo; MaaS >$50M/12 mo), `Kimi K3/K3.1 Pro` (MaaS >$20M), `Muse Spark Open` (notification >$20M), `Mistral 5 Flash` & `Large 4` (MaaS / >$1B annual revenue), `GLM-5.4` (Z.AI security review for MaaS >$1B; `GLM-5.3` >$10B), and `OpenMDW-1.1` (`Nemotron 3.5`, `Trinity`).
- **Non-commercial by default:** `MiniMax M3` and `M2.7`.

## Serving stack: local vs production

- **Laptop / single workstation:** [Ollama](/tools/ollama) (`v0.40.25`–`v0.40.26` in late December 2026 added day-one Muse Glimmer 1.5 and Mistral 5 MLX support plus preserved MLX caches across Claude Code edits), [llama.cpp](/tools/llama-cpp) (`v1.2.0` added Unix-socket service mode and built-in MCP; `b13688` added text-only GLM-5.4 Loop support), Meta's `muse-inference`, [LM Studio](/tools/lm-studio), or [Jan](/tools/jan) running [GGUF](/glossary/gguf) or MLX weights behind [Open WebUI](/tools/open-webui). Full desktop breakdown in [Best Tools for Running LLMs Locally](/guides/comparisons/best-local-llm-tools-2026).
- **Production multi-user GPU serving:** [vLLM](/tools/vllm) and [SGLang](/tools/sglang) remain the standard—even [Cloudflare's open-source Rust Infire reference engine](/news/2026-12-13-cloudflare-open-sources-infire-rust-inference-engine) points production operators back to them. **[vLLM `v0.36.0`](/news/2026-12-25-vllm-0-36-0-rust-messages-fa4-fp8-kv)** (December 25, 2026) added stable Qwen4 MoE, native Hopper FlashAttention 4 FP8-KV, hybrid `nvfp4_swa_fp8` KV caching, and Rust `/v1/messages` with Claude Code prompt-cache fixes—while `GLM-5.4`, `Hy4.1-flash`, and `Ling-3.3-flash` still require nightly or model-specific containers entering January 2027. Always pass the model family's tool-call and reasoning parsers and stick to native safetensors/FP8 over vLLM's experimental GGUF plugin.

## Practical shortlist (2027)

- **Best laptop / 24–32 GB coding & agent checkpoint:** `Qwen4-35B-A3B` (Apache-2.0, 1M context, 3B active speed) or **`Muse Glimmer 1.5`** (Apache-2.0, 29.6B dense, 1M context + video + DFlash-2; needs 32 GB+ for full 1M) / `Gemma 4 31B`.
- **Best single 80 GB GPU checkpoint:** `gpt-oss-120b` (MXFP4, Apache-2.0) or `Mistral Small 4` (Apache-2.0, multimodal).
- **Best permissive frontier MoE (zero MaaS friction):** **`DeepSeek-V4.1-Flash-1214`** (MIT, live API + native computer use), **`Ant Ling-3.3-flash`** (MIT, 564.5B multimodal, self-host only today), or `GLM-5.3-Flash` (MIT).
- **Best fully open research stack (weights + data + code):** `Olmo 3.1 32B` or `Nemotron 3.5`.
- **Need to build a custom shortlist from Hugging Face cards?** Run our [open-model-scout](/agents/data-ai/open-model-scout) agent against your exact licence and VRAM ceiling, and check [LLM Benchmarks Explained](/guides/evaluation/llm-benchmarks-explained-2026), [Choosing the Right Model](/guides/getting-started/choosing-the-right-model), and [Self-Hosting vs API](/guides/mlops/self-host-vs-api-llm) before committing GPU spend.
