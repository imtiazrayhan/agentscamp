---
title: "River AI Releases River-1-Base: 2.66T Open-Weight MoE (52.8B Active)"
description: "River AI drops 5.32 TB open weights for River-1-Base (2.66T/52.8B MoE, 1M context)—a raw base checkpoint needing 1.88 TB HBM plus 469 GB DRAM."
kind: "update"
category: "open-source"
date: "2027-01-01"
author: "Imtiaz Rayhan"
topics:
  - "mlops-ai-infra"
  - "data-ml"
  - "architecture"
  - "coding-languages"
audience:
  - "ai-engineers"
  - "developers"
  - "devops"
tags:
  - "river-ai"
  - "river-1-base"
  - "open-weights"
  - "moe"
  - "engram"
  - "gb300"
summary: "River AI, co-founded by former xAI co-founder Igor Babuschkin, released open weights for River-1-Base on December 31, 2026: a 2.66T-parameter MoE (52.8B active, 50.4x sparsity) with native 1M context trained on 15.42T tokens. It is a pure pretrained base model requiring ~1.88 TB GPU HBM plus 469 GB host DRAM and a custom 'River' naming license."
keyTakeaways:
  - "River-1-Base ships on Hugging Face as 254 BF16 safetensors shards totaling 4,957.64 GiB (5.32 TB), combining 62 all-sparse Latent MoE layers (1,536 experts, top-16), 3:1 local GQA and global Projected MLA attention, and 235B Engram lookup parameters."
  - "A 4-person team trained the model in ~60 days on 2,304 NVIDIA GB300 GPUs at 57.3% sustained BF16-equivalent MFU and 97.7% median 24h goodput (~1.38M GPU-hours, ~$7.5M at an illustrative $5.45/hr rate)."
  - "In River's base-to-base evals at half the pretraining FLOPs of 33T-token DeepSeek-V4-Pro-Base, River-1-Base leads on SWE-bench Verified Func (59.91% vs. 44.40%), MATH 4-shot (82.18% vs. 71.24%), and LongBench-v2 >256K docs (58.33% vs. 45.83%)."
  - "This is not a drop-in chat model: it has no instruction tuning, tool calling, or chat template, requires explicit BOS token 128000, ships only custom transformers 5.11 reference code (no vLLM/SGLang recipe yet), and lacks published public API pricing."
  - "The Apache-2.0-derived River Open Model License allows commercial fine-tuning and redistribution, but Section 10 requires externally distributed derivative models to carry 'River' in their name and Section 11 binds users to River's Acceptable Use Policy."
sources:
  - title: "Introducing River-1-Base: Open-Weight Pretraining Beyond Frontier Efficiency"
    url: "https://river.ai/river-1-base"
    publisher: "River AI"
  - title: "riverai-org/River-1-Base Model Card, Weights, and Config"
    url: "https://huggingface.co/riverai-org/River-1-Base"
    publisher: "River AI (Hugging Face)"
  - title: "River Open Model License Agreement"
    url: "https://huggingface.co/riverai-org/River-1-Base/blob/main/LICENSE"
    publisher: "River AI"
  - title: "River API Models and Pricing"
    url: "https://docs.river.ai/guides/inference-models/"
    publisher: "River AI"
  - title: "River Cloud Pay-Per-Token Pricing"
    url: "https://river.ai/pricing"
    publisher: "River AI"
related:
  - "glossary:open-weights"
  - "glossary:mixture-of-experts"
  - "tool:hugging-face"
  - "guide:best-open-source-llms-2026"
  - "guide:self-host-vs-api-llm"
  - "guide:where-to-rent-nvidia-b300-gpus"
faq:
  - q: "Can River-1-Base replace an instruction-tuned chat or coding agent model out of the box?"
    a: "No. River-1-Base is strictly a pretrained base checkpoint with no chat template, reasoning mode, or function calling. Calling it locally requires raw completion prompts with an explicit BOS token (ID 128000, since tokenizer_config.json sets add_bos_token to false), and hosted River API access runs only on POST /v1/completions."
  - q: "What hardware is needed to serve River-1-Base locally?"
    a: "The raw BF16 checkpoint spans 4,957.64 GiB (5.32 TB) across 254 shards. Even when packed into River's selective NVFP4/MXFP8 numerical contract, the README estimates ~1.71 TiB (~1.88 TB) of GPU HBM across EP16 plus 437.1 GiB (469.3 GB) of host CPU DRAM for the two Engram conditional memory tables."
  - q: "Is River-1-Base OSI open source under Apache 2.0?"
    a: "No. While the River Open Model License (effective December 31, 2026) mirrors Apache 2.0 for commercial use, RL, distillation, and redistribution, Section 10 requires any externally released derivative model to include 'River' in its name and Section 11 incorporates River's Acceptable Use Policy."
---

US startup **River AI**—co-founded by CEO Igor Babuschkin, formerly an xAI co-founder—published [open weights](/glossary/open-weights) for **River-1-Base** (`riverai-org/River-1-Base`) on [Hugging Face](/tools/hugging-face) on December 31, 2026. The **2.66-trillion-parameter** [Mixture-of-Experts](/glossary/mixture-of-experts) checkpoint (`52.8B` active per token, native `1,048,576` context) was built by a four-person team in ~60 days—yet its raw base-only format and `5.32 TB` custom serving stack restrict immediate use to well-resourced post-training teams.

## Inside the 50.4x-sparse Latent MoE and Engram split

`config.json` and the Hugging Face README detail how River-1-Base reaches `50.4×` sparsity with zero dense warm-up layers:

- **Uniform Latent MoE:** All **62 layers** (`H = 8,192`) route top-16 of **1,536 SwiGLU experts** plus `2` shared experts (`2,401.53B` routed + `12.48B` shared parameters). Projecting tokens through a `4,096`-dim latent bottleneck halves NVLink dispatch traffic, while auxiliary-loss-free bias updates keep Layer 0's router in FP32.
- **3:1 hybrid attention at 1M context:** Forty-six local sliding-window GQA layers (`W = 2,048`) alternate with sixteen global **Projected MLA** layers (`d_c = 512`) using `NoPE` and Clipped 10th-root SSMax instead of YaRN. In FP8 serving, global layers cache **576 bytes/token** (`14.2×` smaller than 32-KV-head FP8 GQA).
- **Engram memory and 4-stream residuals:** Four parallel residual streams use 20-step Sinkhorn-Knopp **DS-mHC** controllers, while Layers `1` and `30` prepend **234.98B parameters** of hashed 2-, 3-, and 4-gram **Engram** tables (`~733.3M` rows × `160` dims each) designed to stream from Grace host DRAM over NVLink-C2C.

## Pretraining efficiency and base-to-base evals

River built a Python-free Rust/CUDA compiler (**Cork**) and SM-budgeted collective library (**RuCCL**) for `2,304` NVIDIA GB300 GPUs, sustaining **57.3% BF16-equivalent MFU** (`57.7%` peak) and **97.7% median 24-hour goodput** (`~500 ms` buddy-rack reloads of `22.3 TB`). Its **15.42T-token** curriculum (`14.05T` at 16K, `1.19T` at 262K, `178B` at 1M; `4.88 × 10^24` FLOPs) used roughly **1.38M GB300 GPU-hours**, or **`~$7.5M` all-in** at an illustrative `$5.45/hr` rate (`~$6M` at steady state).

In River's vendor-run greedy (`temp = 0`) evaluations against 33T-token `DeepSeek-V4-Pro-Base`, River-1-Base leads on coding, math, and long-document tasks at half the pretraining FLOPs:

| Benchmark (River AI, Base-to-Base) | River-1-Base (`15.42T`) | DSv4 Pro Base (`33T`) | Gain |
| --- | ---: | ---: | ---: |
| OSS NewFiles ≥ Dec 23 (`4K`, BPB ↓) | **0.1856** | 0.2413 | `-0.0557` |
| SWE-bench Verified Func (`n = 232`) | **59.91%** | 44.40% | `+15.52 pp` |
| Aider Polyglot (`6` langs, `n = 225`) | **50.22%** | 48.44% | `+1.78 pp` |
| MATH 4-shot (`n = 5,000`) | **82.18%** | 71.24% | `+10.94 pp` |
| GPQA Diamond Base (`n = 198`) | **57.07%** | 51.52% | `+5.56 pp` |
| LongBench-v2 `256K` (`>256K` docs, `n = 96`) | **58.33%** | 45.83% | `+12.50 pp` |

River discloses two clear trade-offs: **`25.5%` of SwiGLU units in layers `0–19` remained dormant** despite four live neuron-revival waves (`269.6B` parameters revived, cutting overall dormancy to `8.8%`), and its code/STEM-weighted mix trails 33T `DeepSeek-V4-Pro-Base` on closed-book trivia (SimpleQA, TriviaQA) and short multilingual web text (`Paloma100` micro).

## Hardware footprint, base-only API limits, and license rules

Before adding River-1-Base to an [open-source LLM shortlist](/guides/comparisons/best-open-source-llms-2026) or a [self-host vs. API budget](/guides/mlops/self-host-vs-api-llm), factor in four constraints verified across Hugging Face and River docs:

- **Raw completion model only:** No chat template, tool calling, or reasoning mode ships. `tokenizer_config.json` sets `add_bos_token: false`, so local scripts must prepend `[BOS]` (`128000`).
- **Unpriced on public API:** River's [inference docs](https://docs.river.ai/guides/inference-models/) list `river/River-1-Base` solely on `POST /v1/completions` (`131,072` max output; `max_tokens` defaults to `16`), yet **omit it from public token pricing tables** (`river.ai/pricing`) and the default training catalog (`docs.river.ai/guides/models/`).
- **Heavy custom serving footprint:** The `254` BF16 shards weigh **4,957.64 GiB (5.32 TB)**. Even packed into River's selective NVFP4/MXFP8 evaluation contract (plus `tanh_bf16.npz`), serving needs **~1.71 TiB (~1.88 TB) GPU HBM across EP16** *plus* **437.1 GiB (469.3 GB) of pinned host DRAM** for the two `~218.6 GiB` Engram shards. Only a `trust_remote_code=True` `transformers 5.11` / `torch 2.13` reference (`[in, out]` weight layout, stateful `River1Cache`) is available—no vLLM, SGLang, or llama.cpp recipes exist yet.
- **Custom license clauses:** Effective December 31, 2026, the Apache-2.0-based [River Open Model License](https://huggingface.co/riverai-org/River-1-Base/blob/main/LICENSE) allows commercial fine-tuning and distillation, but **Section 10** requires externally distributed derivatives to include `"River"` in their name and **Section 11** binds users to River's Acceptable Use Policy.

## Who should pull a 5.32 TB base checkpoint today

Application teams seeking a chat or agent backend should wait for instruct/RL derivatives and published hosted pricing. For post-training labs with multi-node Blackwell hardware—see our [NVIDIA B300 rental landscape](/guides/comparisons/where-to-rent-nvidia-b300-gpus)—or sovereign RL pipelines, River-1-Base is the strongest US open-weight code-and-STEM base checkpoint available, provided your serving stack can absorb custom kernels and nearly half a terabyte of host DRAM per replica.
