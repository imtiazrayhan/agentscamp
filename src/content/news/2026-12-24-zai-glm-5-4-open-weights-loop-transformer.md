---
title: "Z.ai Open-Weights GLM-5.4 Loop Transformer With $1B MaaS License Gate"
description: "Z.ai released 754B Loop MoE GLM-5.4 weights in MXFP8, FP8, and BF16 with vLLM, SGLang, and llama.cpp support—under a custom $1B MaaS review license."
kind: "update"
category: "open-source"
date: "2026-12-24"
author: "Imtiaz Rayhan"
topics:
  - "mlops-ai-infra"
  - "ai-agents-systems"
  - "coding-languages"
  - "multimodal-ai"
audience:
  - "ai-engineers"
  - "developers"
  - "devops"
tags:
  - "z-ai"
  - "glm-5-4"
  - "open-weights"
  - "loop-transformer"
  - "vllm"
summary: "Z.ai published open weights for GLM-5.4 on Hugging Face on December 23, 2026 in MXFP8 (727 GiB), FP8 (705 GiB), and BF16 (1,404 GiB), followed by text-only llama.cpp support on December 24. The 754B Loop Transformer MoE ships with a 1M-token window, nightly vLLM and SGLang recipes, and a custom license gating >$1B-revenue MaaS hosts."
keyTakeaways:
  - "Three official Hugging Face repositories dropped December 23: zai-org/GLM-5.4 (MXFP8, 726.65 GiB), zai-org/GLM-5.4-FP8 (Block-128 FP8, 704.96 GiB), and zai-org/GLM-5.4-BF16 (1,404.42 GiB)."
  - "Inspecting config.json confirms 753.99B total parameters (744B-A40B LLM backbone plus 24-layer vision encoder and NextN MTP head) across 78 physical decoder layers that execute 28 middle layers twice for 106 effective layers."
  - "Active 1M-token context depends sharply on HBM: SGLang's verified recipes reach native 1M on Blackwell NVFP4 and 991K on Blackwell MXFP8, but drop to roughly 256K–320K on an 8x H200 FP8 node."
  - "Day-one serving relies on pre-release builds—vLLM requires unreleased 0.37.0+ nightly images, SGLang marks B200/GB200/H100/MI350X/MI355X recipes unverified, and llama.cpp b13688 covers text only."
  - "GLM-5.4 is not MIT-licensed: Clause 2 of the GLM-5.4 License requires Model-as-a-Service operators whose company and affiliates exceed $1B in 12-month revenue to pass Z.AI's security review before commercial use."
sources:
  - title: "zai-org/GLM-5.4 Model Card and Weights"
    url: "https://huggingface.co/zai-org/GLM-5.4"
    publisher: "Z.ai (Hugging Face)"
  - title: "GLM-5.4 License"
    url: "https://huggingface.co/zai-org/GLM-5.4/blob/main/LICENSE"
    publisher: "Z.ai"
  - title: "GLM-5.4 Developer Documentation"
    url: "https://docs.z.ai/guides/llm/GLM-5.4"
    publisher: "Z.ai"
  - title: "Z.AI Model Pricing"
    url: "https://docs.z.ai/guides/overview/pricing"
    publisher: "Z.ai"
  - title: "vLLM Serving Recipe for zai-org/GLM-5.4"
    url: "https://recipes.vllm.ai/zai-org/GLM-5.4"
    publisher: "vLLM"
  - title: "SGLang Deployment Cookbook for GLM-5.4"
    url: "https://cookbook.sglang.io/autoregressive/GLM/GLM-5.4"
    publisher: "SGLang"
  - title: "llama.cpp Release b13688 (GLM-5.4 Text Support)"
    url: "https://github.com/ggml-org/llama.cpp/releases/tag/b13688"
    publisher: "ggml-org"
related:
  - "tool:vllm"
  - "tool:sglang"
  - "tool:llama-cpp"
  - "guide:where-to-rent-nvidia-b300-gpus"
  - "guide:reasoning-effort-test-time-compute-budgeting"
faq:
  - q: "Can cloud inference providers host GLM-5.4 weights commercially under the new license?"
    a: "Most startups and enterprises can deploy or embed GLM-5.4 commercially without extra approval. Under Clause 2 of the GLM-5.4 License, however, any entity operating a Model-as-a-Service business whose aggregate 12-month revenue (including affiliates) exceeds $1 billion USD must pass Z.AI's security review before commercial use; end-user apps with embedded features and simple request relays are exempt."
  - q: "Can a single 8x H200 node serve GLM-5.4 at its full 1M-token context length?"
    a: "Not according to SGLang's December 23 serving cookbook. While GLM-5.4 configures 1,048,576-token context in config.json, SGLang documents tested active context of roughly 256K–320K on 8x H200 FP8—versus 991K on Blackwell MXFP8 and native 1M on Blackwell NVFP4."
  - q: "Does llama.cpp b13688 support GLM-5.4's image and video inputs?"
    a: "No. Release b13688 (PR #35707) adds text-only glm-loop support, loading the 78 physical layers once and keeping the second loop pass on the same device. Native image and video inputs currently require SGLang, vLLM, or Z.ai's hosted API."
---

Z.ai released the [open weights](/glossary/open-weights) for **GLM-5.4** on Hugging Face on December 23, 2026—three weeks after opening its hosted pay-as-you-go API—followed by text-only **`llama.cpp` `b13688`** support on December 24. The drop exposes Z.ai's first **Loop Transformer** flagship (`GlmLoopForConditionalGeneration`) for self-hosting, alongside three constraints missing from the headline specs: pre-release serving stacks, hardware-capped context windows on Hopper GPUs, and a custom commercial license gate for billion-dollar inference hosts.

## Loop Transformer mechanics and checkpoint footprints

Inspecting `config.json` and Hugging Face safetensors metadata resolves parameter-count differences across launch guides. Z.ai's model table lists the text backbone as **744B-A40B**, while the checkpoints contain **`753,985,860,610` total parameters (~754B)** including the 24-layer vision/video encoder (`glm_loop_vision`) and 1-layer NextN multi-token prediction head. Serving docs report different active counts on the same [Mixture-of-Experts](/glossary/mixture-of-experts) graph (3 dense plus 75 sparse layers routing top-8 of 256 experts and 1 shared expert): vLLM cites ~32B active per token, while SGLang lists ~42B physical active (~56B compute-equivalent across the repeated pass).

Instead of adding unique weights, GLM-5.4 structures **78 physical decoder layers** as **26 prelude**, **28 middle layers executed twice** (`loop_cycles = 2`), and **24 coda layers**—**106 effective layers**. Per-token gates scale residual writes between cycles so pass one builds context and pass two refines hard tokens. To keep KV memory bounded at **1,048,576 (1M) context**, Cycle 1 reuses Cycle 0's DeepSeek Sparse Attention (`index_topk = 2048`) indices and full KV bank while adding only a **128-token sliding window** (`loop_swa_window = 128`).

| Checkpoint | Precision | Disk Footprint | Target Hardware (SGLang / vLLM Docs) |
| --- | --- | ---: | --- |
| `zai-org/GLM-5.4` | MXFP8 (`1×32` UE8M0) | 726.65 GiB (780.24 GB) | NVIDIA Blackwell (`4× GB300`, `8× B300`), AMD MI350X/MI355X |
| `zai-org/GLM-5.4-FP8` | FP8 (Block-128) | 704.96 GiB (756.95 GB) | NVIDIA Hopper (`8× H200`, `2×8 H100`), Google TPU7x, Zhenwu M890 |
| `zai-org/GLM-5.4-BF16` | BF16 | 1,404.42 GiB (1,507.98 GB) | Multi-node training, custom quantization |

## Serving runtimes and the 1M-context hardware ceiling

Self-hosting GLM-5.4 today means adopting pre-release containers and verifying HBM headroom before promising million-token prompts:

- **[vLLM](/tools/vllm):** No stable release supports `glm_loop` yet. Teams must pull nightly images (`vllm/vllm-openai:glm54` or `vllm-openai-rocm:glm54`, targeting `v0.37.0+`). The default preset runs `4× GB300 NVL4` (TP4) with `nvfp4_ds_mla` KV cache; `8× MI350X/MI355X` runs DP8+EP8 on `ROCM_AITER_MLA_SPARSE` (about 1.9 concurrent 1M contexts per DP rank), and Huawei Ascend support remains marked experimental.
- **[SGLang](/tools/sglang):** Pre-release images (`lmsysorg/sglang:glm-5.4` plus `-rocm`, `-tpu`, `-ppu`) list 81 hardware recipes—60 verified and 21 explicitly marked **Not Verified** (including B200, GB200, H100, MI350X, and MI355X). SGLang's tested active context reaches **native 1M** on Blackwell NVFP4 (via third-party `RadixArk/GLM-5.4-NVFP4`, ~434 GiB) and **991K** on Blackwell MXFP8, but drops to **~256K–320K on `8× H200` FP8**.
- **[llama.cpp](/tools/llama-cpp):** Release `b13688` (`#35707`) adds **text-only** `glm-loop` execution, keeping the 78 physical layers resident once for GPU fitting and running the second pass on the source device. Vision and video inputs are not supported in `llama.cpp` yet.

## What the GLM-5.4 License restricts for MaaS hosts

Unlike MIT-licensed open-weight peers, all three repositories ship under the custom **GLM-5.4 License** (updated December 23). Most organizations can deploy, fine-tune, and embed the weights commercially at zero cost. Clause 2 adds a specific threshold: if a licensee or its affiliates operate a **Model-as-a-Service (MaaS)** business—giving third parties meaningful control over inference or fine-tuning inputs, parameters, or training data—and exceed **$1 billion USD** in aggregate revenue over any consecutive 12 months, they must pass **Z.AI's security review** before commercial use. End-user applications with embedded model features and plain request relays are explicitly excluded from MaaS.

## Self-hosting checkpoints vs. Z.ai's hosted API

Hosting 705–727 GiB of weights requires at minimum a `4× GB300` tray, an `8× B300` / `8× MI350X` host, or an `8× H200` node—and Hopper clusters still lose two-thirds of the advertised 1M context window. By contrast, Z.ai's hosted API (`glm-5.4`) charges **$1.40 input / $0.26 cached input / $4.40 output per 1M tokens** (matching GLM-5.3, at 70–80 tok/s peak and up to 200 tok/s off-peak).

Unless you have strict data-residency requirements, custom fine-tuning needs, or steady cluster utilization that justifies [renting Blackwell GPU nodes](/guides/comparisons/where-to-rent-nvidia-b300-gpus), keep bursty workloads on the hosted API until stable vLLM `0.37.0` ships. Wherever you run GLM-5.4, note that thinking cannot be switched off and defaults to `reasoning_effort: max`; Z.ai itself flags "marathon thinking" loops as a known limitation, so cap output budgets with a [test-time compute budgeting policy](/guides/advanced/reasoning-effort-test-time-compute-budgeting) and pass `low` or `high` for routine tool calls.
