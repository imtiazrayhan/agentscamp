---
title: "Ant Group Releases MIT-Licensed Ling-3.3-Flash 564B Multimodal MoE"
description: "InclusionAI ships MIT-licensed Ling-3.3-flash (564B/25B active, 1M context, video) plus DSpark drafter—self-host only on nightly vLLM and SGLang."
kind: "update"
category: "open-source"
date: "2026-12-26"
author: "Imtiaz Rayhan"
topics:
  - "mlops-ai-infra"
  - "ai-agents-systems"
  - "multimodal-ai"
  - "coding-languages"
audience:
  - "ai-engineers"
  - "developers"
  - "devops"
tags:
  - "ant-group"
  - "inclusionai"
  - "ling-3-3-flash"
  - "open-weights"
  - "speculative-decoding"
summary: "Ant Group's InclusionAI released MIT-licensed Ling-3.3-flash (564B total, 25B active, 1M context) and its DSpark drafter across December 24–25, 2026. Scoring 41 on the Artificial Analysis Intelligence Index v5.1.1 (+11 over Ling-3.2-flash), it has no public hosted API yet and requires nightly vLLM or SGLang."
keyTakeaways:
  - "Both inclusionAI/Ling-3.3-flash (527.76 GiB block-FP8 E4M3) and the companion inclusionAI/Ling-3.3-flash-dspark drafter (11.97 GiB BF16) ship under the MIT license with no Model-as-a-Service revenue cap."
  - "Safetensors metadata confirms 564.47B total parameters (25B active) across 72 layers combining 63 Kimi Delta Attention (KDA) linear layers and 9 Compressed Sparse Attention (CSA) layers, plus a 27-layer Qwen3-MoE vision encoder for text, image, and video."
  - "Artificial Analysis independently scored Ling-3.3-flash 41 on Intelligence Index v5.1.1 (#2 among >150B open-weight peers) while recording 195k output tokens per task versus a 134k peer median and confirming no public hosted API exists yet."
  - "Serving requires vLLM nightly (PR #77379 merged December 25, after v0.36.0) or lmsysorg/sglang:ling-3.3-flash, where only 4x GB300 is verified and 4x B300, 8x B200, and 8x H200 recipes remain marked unverified."
  - "At TP8, SGLang disables EP=2 because 320 expert channels per shard splits 128-channel FP8 blocks (use EP 1, 4, or 8); DSpark speedups on 4x GB300 fall from 1.67x at concurrency 1 to 1.18x at 32K input with four clients."
sources:
  - title: "inclusionAI/Ling-3.3-flash Model Card and Weights"
    url: "https://huggingface.co/inclusionAI/Ling-3.3-flash"
    publisher: "InclusionAI (Hugging Face)"
  - title: "inclusionAI/Ling-3.3-flash-dspark Draft Model Card"
    url: "https://huggingface.co/inclusionAI/Ling-3.3-flash-dspark"
    publisher: "InclusionAI (Hugging Face)"
  - title: "SGLang Deployment Cookbook for Ling-3.3-flash"
    url: "https://docs.sglang.io/cookbook/autoregressive/InclusionAI/Ling-3.3-flash"
    publisher: "SGLang"
  - title: "vLLM Serving Recipe for inclusionAI/Ling-3.3-flash"
    url: "https://recipes.vllm.ai/inclusionAI/Ling-3.3-flash"
    publisher: "vLLM"
  - title: "vLLM PR #77379: Add Ling 3.3 Flash CSA and MLA DSpark Support"
    url: "https://github.com/vllm-project/vllm/pull/77379"
    publisher: "vLLM Project"
  - title: "Ling 3.3 Flash: Intelligence, Performance & Price Analysis"
    url: "https://artificialanalysis.ai/models/ling-3-3-flash"
    publisher: "Artificial Analysis"
related:
  - "tool:sglang"
  - "tool:vllm"
  - "glossary:speculative-decoding"
  - "guide:best-open-source-llms-2026"
  - "news:2026-12-25-vllm-0-36-0-rust-messages-fa4-fp8-kv"
faq:
  - q: "Is Ling-3.3-flash available through a hosted pay-as-you-go API?"
    a: "Not yet. As of December 26, 2026, Artificial Analysis lists no publicly available API for Ling-3.3-flash, and InclusionAI's release card directs builders to self-host the MIT-licensed Hugging Face or ModelScope checkpoints via SGLang or nightly vLLM."
  - q: "Can teams disable thinking mode on Ling-3.3-flash to cut token verbosity?"
    a: "Yes. Thinking is enabled by default in the chat template, but callers can disable it per request by sending chat_template_kwargs: {enable_thinking: false}. That contrasts with Kimi K3.2 Flash and GLM-5.4, where thinking stays permanently on."
  - q: "Does vLLM v0.36.0 support Ling-3.3-flash out of the box?"
    a: "No. Support landed in vLLM PR #77379 on December 25, 2026 after the v0.36.0 release cut, so serving requires vllm/vllm-openai:nightly or CUDA 13.2 nightly wheels—or SGLang's dedicated lmsysorg/sglang:ling-3.3-flash container."
---

Ant Group's InclusionAI released [open weights](/glossary/open-weights) for **Ling-3.3-flash** and its companion **DSpark** draft model across December 24–25, 2026 under an **MIT license**—with none of the Model-as-a-Service (MaaS) revenue caps attached to several December open-weight drops. Because no public hosted API is live yet, teams evaluating it face an immediate self-hosting trade-off shaped by block-FP8 alignment rules, pre-release runtimes, and concurrency drop-offs in [speculative decoding](/glossary/speculative-decoding).

## Hybrid KDA-CSA architecture and checkpoint sizing

Hugging Face safetensors metadata shows **`564,465,283,888` total parameters (~564.5B)**—rounded to 560B on the model card—with **25B active per token** across a 72-layer hybrid-linear [Mixture-of-Experts](/glossary/mixture-of-experts) backbone (`BailingMoeV3VLForConditionalGeneration`). Each eight-layer block pairs seven **Kimi Delta Attention (KDA)** linear layers with one **Compressed Sparse Attention (CSA)** layer (`63 KDA + 9 CSA`), restricting KV growth to the nine sparse layers (`32` indexer heads, `4×` compression, `top-2048` selection). Four dense layers precede 68 MoE layers routing top-8 of 512 experts plus one shared expert, joined to a 27-layer Qwen3-MoE vision encoder with 3-axis M-RoPE for **text, image, and video** across a **1,048,576-token** window.

Weights ship in **block-FP8 E4M3** (`128×128` blocks, `562.41B` FP8 parameters), while `2.05B` parameters—vision encoder, embeddings, routing gates, CSA indexer, and `kv_b_proj`—stay BF16. Disk footprint is **527.76 GiB (`566.68 GB`)** across 53 shards; [vLLM](/tools/vllm) estimates **~680 GB aggregate VRAM** to load the target before KV cache, KDA state, video frames, or **`inclusionAI/Ling-3.3-flash-dspark`** (`11.97 GiB` BF16; ~6.43B total / 0.58B active across three SWA MoE layers).

## Verified benchmarks and evaluation disclosures

Independent runs by [Artificial Analysis](https://artificialanalysis.ai/models/ling-3-3-flash) place Ling-3.3-flash at **41** on **Intelligence Index v5.1.1**—#2 among 19 open-weight models above 150B parameters (median `30`) and up **11 points** from `Ling-3.2-flash`:

| Benchmark | Ling-3.2-flash | Ling-3.3-flash | Note |
| --- | ---: | ---: | --- |
| AA Intelligence Index v5.1.1 | 30 | 41 | Artificial Analysis (independent) |
| AutomationBench-AA | 64.4 | 78.7 | InclusionAI card |
| Terminal-Bench-Science 0.1 | 19.1% | 39.0% | InclusionAI card |
| HLE Diamond | 18.5 | 37.1 | InclusionAI card |
| GDP.pdf (all requirements) | 24.8% | 38.0% | InclusionAI card |
| AA-Omniscience Hallucination | 34.7% | 20.8% | Lower is better (`31.8% → 34.0%` acc.) |

Two caveats affect vendor comparisons. First, InclusionAI discloses revising **32 of 87 SkillsBench tasks** and **28 of 108 Toolathlon tasks** for rubric fixes and anti-hacking safeguards, making those two scores non-comparable against unmodified runs. Second, Artificial Analysis logged **195k output tokens per task** (vs. `134k` peer median, #14 of 19 on verbosity). Unlike always-on-thinking peers, however, Ling-3.3-flash lets callers turn reasoning off per request with `"chat_template_kwargs": {"enable_thinking": false}` (defaults: `temperature=1.0`, `top_p=0.95`, `top_k=20`).

## SGLang and vLLM serving constraints—and DSpark concurrency curves

Neither stable [vLLM v0.36.0](/news/2026-12-25-vllm-0-36-0-rust-messages-fa4-fp8-kv) nor released Transformers wheels run the checkpoint yet. vLLM merged CSA and DSpark support in **PR `#77379`** on December 25—requiring `vllm/vllm-openai:nightly` (CUDA 13.2) on `8× H200` (TP8+EP8) or `4× B300` (TP4+EP4) with `--trust-remote-code` for `BailingMM2Processor`, plus `TRITON_MLA` and Triton MoE backends for DSpark (`54.7%` acceptance, `~3.74` tokens per verification on `4× B300`).

In [SGLang](/tools/sglang) (`lmsysorg/sglang:ling-3.3-flash`), the [cookbook](https://docs.sglang.io/cookbook/autoregressive/InclusionAI/Ling-3.3-flash) flags three limits:

- **One verified topology:** Only **`4× GB300` (TP4)** with `--bf16-gemm-backend torch` is verified; `4× B300`, `8× B200`, and `8× H200` are marked **Unverified**.
- **EP alignment cliff:** With `moe_intermediate_size=1280`, `1,280 / (TP / EP)` must stay a multiple of `128`. At `TP8`, **`EP=2` is disabled** (`320` channels splits an FP8 block; use `EP` `1`, `4`, or `8`), and DeepGEMM stays off in SGLang's Playground due to 512-channel Blackwell alignment.
- **DSpark tapers under concurrency:** On `4× GB300` (`block_size=4, num_draft_tokens=5`, beating `5/6` defaults by `2.6%` geomean while holding GSM8K greedy accuracy at `96.51%` vs. `96.66%` standard), speedups compress sharply as batch load grows:

| Prompt | Clients | Target Only (tok/s) | With DSpark (tok/s) | Speedup |
| --- | ---: | ---: | ---: | ---: |
| 1K | 1 | 124.9 | 201.7 | 1.61× |
| 1K | 32 | 1,776.0 | 2,105.6 | 1.19× |
| 8K | 1 | 122.1 | 204.4 | 1.67× |
| 32K | 1 | 103.0 | 151.6 | 1.47× |
| 32K | 4 | 236.6 | 279.5 | 1.18× |

## When MIT self-hosting beats waiting for a hosted API

With no third-party API live yet, Ling-3.3-flash fits teams already operating `4× B300/GB300` or `8× H200` capacity—compare cluster economics in our [open-source LLM comparison](/guides/comparisons/best-open-source-llms-2026) and [Blackwell GPU rental guide](/guides/comparisons/where-to-rent-nvidia-b300-gpus). Its clean **MIT license**, native video support, and per-request `enable_thinking: false` switch make it attractive for SaaS or inference hosts blocked by MaaS revenue thresholds elsewhere. Hold off on `H200` production cutovers until the unverified SGLang recipe or a stable vLLM release lands, and limit DSpark to low-concurrency interactive lanes where speedups exceed 20%.
