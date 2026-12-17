---
name: "MLX-LM"
title: "MLX-LM"
description: "Apple's MIT-licensed Python package for running and LoRA/QLoRA fine-tuning LLMs locally on Apple Silicon unified memory via Metal."
date: 2026-12-16
reviewed: 2026-12-16
url: "https://github.com/ml-explore/mlx-lm"
pricing: "open-source"
category: "sdk"
repo: "https://github.com/ml-explore/mlx-lm"
license: "MIT"
os: ["macOS"]
color: "purple"
topics: ["mlops-ai-infra"]
audience: ["ai-engineers", "developers"]
tags: ["fine-tuning", "mlx", "apple-silicon", "macos", "lora", "qlora", "local-llm"]
featured: false
sameAs:
  - "https://github.com/ml-explore/mlx-lm"
  - "https://pypi.org/project/mlx-lm/"
related: ["tool:unsloth", "tool:llama-cpp", "tool:ollama", "tool:lm-studio", "guide:finetune-dataset-prep"]
alternativeTo: ["unsloth", "axolotl", "llama-factory", "trl", "llama-cpp", "ollama"]
summary: "MLX-LM (ml-explore/mlx-lm, ~8,000 GitHub stars, MIT license, PyPI v0.32.2, Python >=3.11 as of December 2026) runs and fine-tunes open-weight LLMs directly on Apple Silicon (M-series) Macs using Metal and unified memory. Install mlx-lm[train] for local LoRA and QLoRA without CUDA, Docker, or cloud GPUs."
faq:
  - q: "Does MLX-LM work on Linux or NVIDIA GPUs?"
    a: "No — MLX-LM targets Apple Silicon Macs (M-series) using Metal and Apple's unified memory pool. For NVIDIA CUDA or Linux servers, use Unsloth, Axolotl, TRL, or LLaMA-Factory."
  - q: "How do I install and run LoRA fine-tuning with MLX-LM?"
    a: "Install with pip install \"mlx-lm[train]\", prepare a JSONL dataset directory (train.jsonl/valid.jsonl), and run mlx_lm.lora --model <model> --train --data <data-dir> --adapter-path <adapters>."
  - q: "Why pick MLX-LM over Unsloth on a Mac?"
    a: "Unsloth's Mac training runs through Unsloth Studio (AGPL-3.0) on top of MLX anyway. Using MLX-LM directly gives you a tiny MIT-licensed Python package and CLI with direct access to the mlx-community Hugging Face model ecosystem and no AGPL UI."
---

**MLX-LM** (`ml-explore/mlx-lm`, roughly 8,000 GitHub stars, MIT license, PyPI v0.32.2 as of December 2026) is Apple's lightweight open-source package for running, quantizing, and fine-tuning LLMs directly on Apple Silicon Macs via the MLX array framework. Because M-series chips share a single unified memory pool between CPU and GPU, a 64 GB or 128 GB Mac can LoRA/QLoRA fine-tune models that would otherwise overflow a single consumer NVIDIA card's VRAM.

## Highlights

- **Unified-memory LoRA and QLoRA.** Runs natively on Metal across M1/M2/M3/M4 Macs with zero CUDA setup, letting you fit quantized 14B–32B+ models locally on high-RAM MacBooks and Mac Studios.
- **Tiny MIT-licensed CLI and library.** Install `"mlx-lm[train]"` and run `mlx_lm.lora` against a standard JSONL dataset — then fuse adapters (`mlx_lm.fuse`), quantize, or serve locally with `mlx_lm.server` (OpenAI-compatible).
- **Direct access to `mlx-community`.** Thousands of pre-converted 4-bit and 8-bit weights for Llama, Qwen, Mistral, and Gemma pull straight from Hugging Face with no manual conversion step.
- **No AGPL wrapper.** [Unsloth](/tools/unsloth) uses MLX under the hood on macOS through its AGPL-3.0 Studio app; `mlx-lm` stays strictly MIT-licensed for code and CLI workflows (subject to each base model's own weight license).

## In an AI-assisted workflow

Install the training extra (Python 3.11+) and launch a local LoRA run on an Apple Silicon Mac:

```bash
pip install "mlx-lm[train]"
mlx_lm.lora \
  --model mlx-community/Qwen2.5-7B-Instruct-4bit \
  --train \
  --data ./data \
  --adapter-path ./adapters
```

It is particularly practical for sensitive local datasets that cannot leave a developer laptop during rapid prompt-distillation experiments.

## Trade-offs and when to skip

- **Apple Silicon only and slower than datacenter GPUs.** Compute throughput (TFLOPS) lags behind an H100/RTX 5090, so large-dataset runs still belong on Linux CUDA clusters using [Axolotl](/tools/axolotl), [TRL](/tools/trl), or [Unsloth](/tools/unsloth).
- **Narrower RL post-training suite.** Built for SFT, LoRA/QLoRA, quantization, and local inference — not distributed GRPO/PPO clusters (use [verl](/tools/verl) or [TRL](/tools/trl) for that).
- **Skip it** on Linux/Windows machines or multi-user production serving (use [vLLM](/tools/vllm) or [SGLang](/tools/sglang)). Compare options in [Unsloth alternatives](/tools/unsloth/alternatives).
