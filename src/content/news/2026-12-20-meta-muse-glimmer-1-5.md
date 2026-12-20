---
title: "Meta Releases Muse Glimmer 1.5, a 30B Local Agentic Model"
description: "Meta released Muse Glimmer 1.5 under Apache 2.0: a 30B dense multimodal model with 1M context, native video input, 4-bit weights, and muse-inference."
kind: "update"
category: "models"
date: "2026-12-20"
author: "Imtiaz Rayhan"
topics:
  - "ai-agents-systems"
  - "mlops-ai-infra"
  - "multimodal-ai"
audience:
  - "developers"
  - "ai-engineers"
  - "devops"
tags:
  - "meta"
  - "muse-glimmer"
  - "open-weights"
  - "local-llms"
  - "multimodal"
summary: "Meta Superintelligence Labs released Muse Glimmer 1.5 on December 18, 2026 under Apache 2.0. The 29.6B dense multimodal model expands context from 131K to 1M+ tokens, adds native video input, and ships with QAD 4-bit weights, DFlash-2 drafters, and muse-inference."
keyTakeaways:
  - "Muse Glimmer 1.5 keeps the 29.6B dense architecture of 1.0 while expanding context from 131K to 1M+ tokens and adding native video input alongside text and images."
  - "Meta reports a jump from 4.4 to 74.1 on DeepSWE v1.1, 0.5 to 34.9 on Terminal-Bench 4.1-AA, and 6 to 34 on Artificial Analysis Intelligence Index v5.0.2 using 88.7M output tokens."
  - "Two quantization-aware-distilled 4-bit checkpoints (NVFP4 and INT4) pair with 2.8B DFlash-2 drafters and 4-bit global KV caches, needing ~21.8–22.1 GiB for weights plus 1M KV cache before runtime buffers."
  - "Meta open-sourced muse-inference (PyTorch, ExecuTorch, and Helion) for local macOS 26.2+ Apple Silicon and x86-64 Linux CUDA/ROCm serving, with Ollama v0.40.25 and Vercel AI Gateway live on December 19."
  - "24 GiB GPUs top out at 512K context unless the 1.8B vision encoder is offloaded to CPU, and default muse-inference pulls are text-only until a vision variant is selected."
sources:
  - title: "Muse Glimmer 1.5: Pushing the Frontier of Local Agentic Models"
    url: "https://research.meta.ai/blog/muse-glimmer-1-5"
    publisher: "Meta"
  - title: "Muse Glimmer 1.5 Model Card (meta-models/Muse-Glimmer-1.5-30B)"
    url: "https://huggingface.co/meta-models/Muse-Glimmer-1.5-30B"
    publisher: "Meta Superintelligence Labs"
  - title: "muse-inference on GitHub"
    url: "https://github.com/meta-models/muse-inference"
    publisher: "Meta"
  - title: "Muse Glimmer 1.5 now available on AI Gateway"
    url: "https://vercel.com/changelog/muse-glimmer-1-5-now-available-on-ai-gateway"
    publisher: "Vercel"
related:
  - "guide:best-open-source-llms-2026"
  - "guide:best-local-llm-tools-2026"
  - "glossary:speculative-decoding"
  - "glossary:quantization"
faq:
  - q: "Can Muse Glimmer 1.5 run a 1M-token context window on a 24 GB GPU?"
    a: "Not without offloading. Meta's quantized weights plus 1M KV cache take ~21.8 GiB (NVFP4) or ~22.1 GiB (INT4) before ~2.5–3.5 GiB of runtime compute and activation buffers. A 24 GiB card fits 512K context, or 1M only if the vision encoder is offloaded to CPU; 32 GB machines fit 1M in memory."
  - q: "Does muse-inference support Windows or images out of the box?"
    a: "No to both. muse-inference requires macOS 26.2+ on Apple Silicon or x86-64 Linux with CUDA 13.2 or ROCm 10.0, and the default pull on Apple Silicon and CUDA is text-only. Image input requires explicitly pulling a -text-vision variant."
  - q: "What license covers the weights, drafters, and inference code?"
    a: "Meta released the BF16, INT4, GGUF, and NVFP4 model weights, the DFlash-2 drafters, and the ViT-G/14 perception encoder under Apache 2.0, subject to the Muse Glimmer 1.5 Usage Policy."
---

Meta Superintelligence Labs released Muse Glimmer 1.5 on December 18, 2026 under an Apache 2.0 license. The release pairs a 29.6-billion-parameter dense multimodal model with quantized 4-bit checkpoints, companion speculative-decoding drafters, and a new open-source local serving package called `muse-inference`.

## What changed

Muse Glimmer 1.5 keeps the 52-layer dense Transformer layout of Muse Glimmer 1.0 (39 sliding-window-2048 local layers and 13 global layers, with a ~1.8B frozen ViT-G/14 perception encoder) but upgrades three areas that matter for local coding and agent loops:

- **Context and modalities:** Native context expands from 131K to 1M+ tokens, and video joins text and images as a native input (output remains text only, with no audio support). Knowledge cutoff is `2026-02-28`, and `reasoning_effort` supports `low`, `medium`, `high`, and `xhigh` (default `xhigh`).
- **Agentic and coding scores:** In Meta's reported evaluations (at `xhigh` effort), Muse Glimmer 1.5 jumps from `4.4` to `74.1` on DeepSWE v1.1, `0.5` to `34.9` on Terminal-Bench 4.1-AA, `6.8` to `65.0` on AutomationBench-AA, `1.9` to `32.1` on OSWorld v2.1, and `52.3` to `66.0` on VideoMME v2. On Artificial Analysis Intelligence Index v5.0.2, it scores `34` using `88.7M` output tokens—ahead of Qwen4-35B-A3B (`25` at `174.6M` tokens) and Qwen 3.8-27B (`20` at `127.8M`). Siren AgentDojo attack pass@5 drops from `32.2` to `1.3`.
- **Quantization and local speed:** Rather than relying on post-training compression alone, Meta ships two [quantization](/glossary/quantization)-aware-distilled 4-bit schemes—NVFP4 for NVIDIA Blackwell GPUs and INT4 (`INT4w/INT8a`) for Apple Silicon, pre-Blackwell NVIDIA, AMD/Intel GPUs, and CPUs—each bundled with ~2.8B 5-layer DFlash-2 [speculative decoding](/glossary/speculative-decoding) drafters and 4-bit KV caches on the 13 global attention layers.

## Hardware footprints and throughput

| Format | Target hardware | Weights + 1M KV cache* | Avg accuracy drop** |
| --- | --- | --- | --- |
| NVFP4 (ModelOpt) | NVIDIA Blackwell+ (SM120) | ~21.8 GiB | 1.3% |
| INT4 (GGUF / packed) | Apple Silicon, pre-Blackwell NVIDIA, AMD/Intel, CPU | ~22.1 GiB | 2.0% |

\* Excludes ~2.5–3.5 GiB of runtime compute and activation buffers. \*\* Averaged across 16 Meta benchmarks against BF16 (59.6 GB weights + 5.5 GB drafter).

With DFlash-2 enabled at batch size 1, Meta reports decode throughput of `258.6 tok/s` at 128 input tokens (`162.1 tok/s` at 128K) on an RTX 5090 in NVFP4, `271.8 tok/s` (`182.7 tok/s` at 128K) on an RTX 5090 in INT4, and `55.6 tok/s` (`45.8 tok/s` at 128K) on an Apple M5 Max.

## Availability and tooling

All eight Hugging Face repositories—BF16, GGUF `Q4_K` (`17.4 GB` + `1.9 GB` drafter), NVFP4 ModelOpt (`17.4 GB` + `1.9 GB`), packed INT4 (`16.0 GB` + `1.8 GB`), and ExecuTorch exports—are live under Apache 2.0. Meta's new `muse-inference` package (built on PyTorch, ExecuTorch, and Helion) runs a local HTTP server with tool calling via `uv pip install muse-inference`, `muse-inference pull glimmer_1_5`, and `muse-inference serve`.

Upstream PRs for native video, hybrid 4-bit KV caches, and DFlash-2 are open in `llama.cpp`, SGLang, and vLLM. Outside `muse-inference`, [Ollama](/tools/ollama) added `muse-glimmer-1.5` in `v0.40.25` and Vercel added hosted inference on AI Gateway (`meta/muse-glimmer-1.5`) on December 19.

## Why it matters for builders

For teams choosing among [open-weight LLMs](/guides/comparisons/best-open-source-llms-2026), Muse Glimmer 1.5 narrows the gap between datacenter MoE models and a single workstation—specifically by cutting output-token bloat in agent loops (`88.7M` vs `174.6M` tokens for Qwen4-35B-A3B across the Artificial Analysis suite) alongside DFlash-2 drafting.

Plan hardware budgets around the footnotes, not the headline numbers. Adding `2.5–3.5 GiB` of runtime buffers to `21.8–22.1 GiB` pushes a 1M-context run past `24 GiB`, so RTX 4090 and RX 7900 XTX rigs are effectively 512K machines unless you offload the 1.8B vision encoder to CPU; true 1M local runs need a 32 GB+ card or unified-memory Mac. On the software side, `muse-inference` requires macOS 26.2+ or x86-64 Linux (CUDA 13.2 or ROCm 10.0) with no Windows build, and its default pull omits vision until you pass `--variant metal-int4-text-vision`, `cuda-int4-text-vision`, or `cuda-nvfp4-text-vision`.

Finally, Meta's own table shows an `AA-Omniscience v1.1` score of `-5.9` (compared to `+2.0` for Qwen4-35B-A3B) and a February 2026 knowledge cutoff. Treat it as a grounded local tool-calling and coding engine backed by repo search or docs retrieval rather than a standalone factual oracle, and check our comparison of [local LLM tools](/guides/comparisons/best-local-llm-tools-2026) while upstream `llama.cpp` and vLLM kernels finish merging.
