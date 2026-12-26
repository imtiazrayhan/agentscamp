---
title: "Tencent Open-Weights Hy4.1-Flash 220B MoE With $50M MaaS Gate"
description: "Tencent drops Hy4.1-flash (220B/12B active, 63.5B Engram, DFly2.1, 1M ctx) in BF16, INT4, and GGUF—with host-RAM, Blackwell INT4, and $50M MaaS caveats."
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
  - "tencent"
  - "hunyuan"
  - "hy4-1-flash"
  - "open-weights"
  - "computer-use"
summary: "Tencent released Hy4.1-flash (220.3B total, ~12B active, 1M context) in BF16, W4A8 INT4, and AngelSlim GGUFs on December 24, 2026. The weights pair 63.5B Engram tables and built-in DFly2.1 drafting with five caveats: 127 GB host RAM in vLLM, slow Blackwell INT4 fallback, greedy-only DFly2.1, and a $50M MaaS license cap."
keyTakeaways:
  - "Safetensors metadata confirms 220.26B total parameters (155.5B LatentMoE backbone, 63.5B Engram n-gram tables, 0.43B ViT, and 0.85B DFly2.1 drafter) activating 11.3B text + 0.43B vision parameters per token across a 1:3 sparse-to-SWA layout."
  - "vLLM's dedicated hy41-flash image keeps 127 GB of Engram tables in host CPU RAM by default, caps tested context at 131,072 tokens (vs. 1M in config.json), and provides no AMD configuration."
  - "Quantization choice splits sharply by GPU: Tencent's W4A8 INT4 requires --tp 8 --ep-size 2 on 8x H200 (plain TP8 fails group_size=128 validation) and falls back to slow Triton W4A16 on Blackwell (97 tok/s bs=1 vs. 261.57 tok/s on RadixArk NVFP4)."
  - "Built-in DFly2.1 shares target sparse KV and top-2,048 indices for zero extra KV memory—hitting 7,956 output tok/s at c=128 on 4x GB300 NVFP4—but SGLang restricts it to greedy decoding (temperature=0) and requires disabling it for grammar-constrained structured outputs."
  - "Tencent Hy License 1.0 (Section 10) requires a separate written license for Model-as-a-Service providers exceeding $50M in 12-month worldwide gross revenue (from any source) or 100M monthly active users—20x lower than GLM-5.4's $1B gate."
sources:
  - title: "tencent/Hy4.1-flash Model Card and Weights"
    url: "https://huggingface.co/tencent/Hy4.1-flash"
    publisher: "Tencent (Hugging Face)"
  - title: "Tencent Hy License, Version 1.0"
    url: "https://huggingface.co/tencent/Hy4.1-flash/blob/main/LICENSE"
    publisher: "Tencent"
  - title: "SGLang Deployment Cookbook for Hy4.1-flash"
    url: "https://docs.sglang.io/cookbook/autoregressive/Tencent/Hy4.1-flash"
    publisher: "SGLang"
  - title: "vLLM Serving Recipe for tencent/Hy4.1-flash"
    url: "https://recipes.vllm.ai/tencent/Hy4.1-flash"
    publisher: "vLLM"
  - title: "AngelSlim/Hy4.1-flash-GGUF Quantized Builds"
    url: "https://huggingface.co/AngelSlim/Hy4.1-flash-GGUF"
    publisher: "Tencent AngelSlim"
  - title: "Tencent-Hunyuan/Hy4.1-flash Repository"
    url: "https://github.com/Tencent-Hunyuan/Hy4.1-flash"
    publisher: "Tencent"
related:
  - "tool:vllm"
  - "tool:sglang"
  - "tool:llama-cpp"
  - "guide:browser-computer-use-agent-reliability"
  - "news:2026-12-24-zai-glm-5-4-open-weights-loop-transformer"
faq:
  - q: "Should teams deploy Tencent's official Hy4.1-flash-INT4 checkpoint on NVIDIA B300 or GB300?"
    a: "No. SGLang's verified benchmarks show CUTLASS W4A8 grouped MoE GEMM targets Hopper SM90 only; on Blackwell SM103, Hy4.1-flash-INT4 drops to an untuned Triton W4A16 fallback (97 tok/s bs=1 vs. 261.57 tok/s on RadixArk/Hy4.1-flash-NVFP4 and 247.11 tok/s on BF16). Use INT4 on 8x H200 and NVFP4 or BF16 on B300/GB300."
  - q: "Can you combine DFly2.1 speculative decoding with Tencent's recommended temperature=0.9 or strict JSON schemas?"
    a: "Not in SGLang's current release image. The SGLang cookbook states DFly2.1 requires greedy verification (temperature=0 or top_k=1) and must be disabled for grammar-constrained response_format or strict tool schemas."
  - q: "Does the $50M threshold in the Tencent Hy License apply to internal enterprise apps?"
    a: "No. Section 10.3 exempts internal-only use (where neither weights nor outputs reach third parties), and Section 10.1 excludes end-user products where model capabilities stay confined to specific features rather than general-purpose remote API inference or fine-tuning."
---

Tencent released [open weights](/glossary/open-weights) for **Hy4.1-flash** (`tencent/Hy4.1-flash`) and **Hy4.1-flash-INT4** on December 24, 2026 across Hugging Face, GitHub, ModelScope, and AtomGit, alongside five desktop GGUF builds from AngelSlim. Beneath the headline—**220B total parameters, ~12B active, 1M context, and 74.9% on OSWorld 2.1**—primary serving recipes and the license text expose five constraints that shift hardware sizing, sampling choices, and commercial eligibility.

## Engram lookup tables, LatentMoE, and checkpoint formats

Safetensors metadata confirms **`220,257,630,765` exact parameters**: a **155.5B** 42-layer backbone (1 dense + 41 **LatentMoE** layers routing top-16 of 512 experts in a 1,536-dim latent space plus 1 shared expert), **63.5B Engram parameters** (bigram/trigram hash tables at 0-indexed layers `1, 11, 21, 31`; `engram_layer_ids: [2, 12, 22, 32]` in `config.json`), a **0.43B** 27-layer SigLIP2-adapted vision encoder, and a built-in **0.85B** 5-layer **DFly2.1** drafter. Attention interleaves 12 sparse layers (`index_topk=2048`) with 30 sliding-window layers (`512`-token window) at `1:3`, activating **11.3B text + 0.43B vision parameters per token**.

| Checkpoint | Format | On-Disk Size | Target Deployment |
| --- | --- | ---: | --- |
| `tencent/Hy4.1-flash` | BF16 + Engram | 410.28 GiB | `4× B300/GB300` (TP4), `8× H200` (TP8) |
| `tencent/Hy4.1-flash-INT4` | W4A8 INT4 experts + FP8 attn/draft | 200.60 GiB | `8× H200` (`--tp 8 --ep-size 2`) |
| `RadixArk/Hy4.1-flash-NVFP4` | Third-party ModelOpt NVFP4 | ~211 GiB | `4× B300/GB300` (TP4 or 1P1D TP2+TP2) |
| `AngelSlim/Hy4.1-flash-GGUF` | `IQ2-AH` to `Q4_K_M` / `SPARK-4Bit` | 125.73–156.79 GiB | 128 GB Mac M5 Max / RTX Spark |

In [vLLM](/tools/vllm), the dedicated **`vllm/vllm-openai:hy41-flash`** image (no released wheel supports it yet) keeps **127 GB of Engram tables in host CPU RAM by default**, requiring ample system memory alongside GPU HBM. vLLM's recipe also stops at **131,072 tested tokens** (versus 1,048,576 in `config.json`) and ships **no AMD config**—covering only NVIDIA (`8× H200`, `4× GB200`) and Huawei Ascend 950DT.

## Hopper vs. Blackwell quantization and DFly2.1 traps

[SGLang](/tools/sglang)'s verified benchmarks (`lmsysorg/sglang:hy4.1-flash`) expose a sharp GPU-generation split:

- **Hopper `8× H200` requires `--ep-size 2` for INT4:** `Hy4.1-flash-INT4` packs routed experts (`moe_intermediate_size=1536`) with `group_size=128`. Plain `TP8` (`1536 / 8 = 192`) fails startup validation; passing `--tp 8 --ep-size 2` sets `moe_tp_size=4` (`384` channels) and activates Hopper SM90 CUTLASS W4A8 kernels (`3,055.60 tok/s` at `c=64`, matching BF16's `3,079.77` at half the VRAM: `27.98` vs. `53.84 GB/GPU`).
- **Skip Tencent's INT4 on Blackwell `B300`/`GB300`:** CUTLASS W4A8 grouped MoE GEMM targets SM90 only, forcing `Hy4.1-flash-INT4` onto untuned Triton W4A16 on Blackwell—dropping DFly2.1 decode to **97.00 tok/s** (`298.84` at `bs=8`) versus **261.57 tok/s** (`1,177.65` at `bs=8`) on `RadixArk/Hy4.1-flash-NVFP4` and **247.11 tok/s** (`818.56`) on BF16. At `c=128` (`2048/1024`), NVFP4 + DFly2.1 hits **7,799.25 tok/s** on `4× B300` and **7,956.08 tok/s** on `4× GB300`, halving median TTFT versus non-speculative serving.
- **DFly2.1 sampling and schema conflict:** DFly2.1 reuses the target's sparse [KV cache](/glossary/kv-cache) and top-2,048 indices for zero extra KV memory (`Q=7, V=8`), but SGLang restricts it to **greedy verification (`temperature=0` or `top_k=1`)** and requires disabling it for grammar-constrained `response_format` or `strict` tools—colliding with Tencent's `temperature=0.9, top_p=1.0` recommendation. On SGLang's 200-item `8× H200` GSM8K check, DFly2.1 also trimmed BF16 accuracy from `95.50%` (`191/200`) to `93.50%` (`187/200`).

## Desktop GGUFs, unmerged PRs, and computer-use gains

Tencent highlights WorkBuddy RL gains on spreadsheets, slides, SVG/frontend builds, and [computer use](/glossary/computer-use), reporting **74.9% on OSWorld 2.1** (+6.8 points over `Hy4-flash`) while noting multi-app coordination remains a weak spot. That trails `DeepSeek-V4.1-Flash-1214` (83.3 offline OSWorld 2.1), though Hy4.1-flash lets callers disable thinking via `reasoning_effort: "no_think"`. Tencent also warns that heavy synthetic instruction data during mid-training can distort base-model few-shot formatting.

On workstations, AngelSlim's [GGUF builds](https://huggingface.co/AngelSlim/Hy4.1-flash-GGUF) measured **`44.15–48.13 tok/s`** (`Q4_K_M`, 4K–32K) and **`47.37–50.34 tok/s`** (`Q3_K`) on a 128 GB Mac M5 Max, and **`31.95–33.39 tok/s`** (`SPARK-4Bit-Fast`) on an RTX Spark 128 GB. Non-Docker stacks still require unmerged branches as of December 26: `transformers` PR `#50903`, [llama.cpp](/tools/llama-cpp) PR `#32517` (plus DFly2 PR `#35929` opened December 26), and Strata PR `#7120`.

## Why the $50M MaaS threshold changes commercial deployment

All checkpoints ship under **Tencent Hy License, Version 1.0**, an Apache-2.0 derivative with Section 10 commercial terms. Internal use (Section 10.3) and end-user apps confining the model to specific features (Section 10.1) stay royalty-free. However, any **Model-as-a-Service (MaaS)** operator offering remote API inference or fine-tuning needs a written license once **aggregate worldwide gross revenue exceeds $50 million USD** over any 12 months—from any business line—or when a served product passes **100 million monthly active users**.

That **$50M ceiling is 20× tighter** than the $1B MaaS cap on [Z.ai GLM-5.4](/news/2026-12-24-zai-glm-5-4-open-weights-loop-transformer) and Mistral 5 Flash, while MIT-licensed [DeepSeek-V4.1-Flash-1214](/news/2026-12-15-deepseek-v4-1-flash-1214) has none. API hosts above $50M total revenue must clear licensing first; internal teams building [computer-use automation](/guides/advanced/browser-computer-use-agent-reliability) or 128 GB workstation agents can evaluate freely—after sizing host RAM for Engram tables, skipping INT4 on Blackwell, and disabling DFly2.1 whenever strict tool grammars apply.
