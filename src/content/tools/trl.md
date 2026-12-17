---
name: "Hugging Face TRL"
title: "Hugging Face TRL"
description: "Hugging Face's Apache-2.0 post-training library for SFT, DPO, reward modeling, and GRPO (including AsyncGRPOTrainer with vLLM rollouts)."
date: 2026-12-16
reviewed: 2026-12-16
url: "https://huggingface.co/docs/trl/index"
pricing: "open-source"
category: "sdk"
repo: "https://github.com/huggingface/trl"
license: "Apache-2.0"
os: ["Linux", "Windows", "macOS"]
color: "yellow"
topics: ["mlops-ai-infra"]
audience: ["ai-engineers"]
tags: ["fine-tuning", "rlhf", "dpo", "grpo", "sft", "huggingface"]
featured: false
sameAs:
  - "https://github.com/huggingface/trl"
  - "https://huggingface.co/docs/trl/index"
  - "https://pypi.org/project/trl/"
related: ["tool:hugging-face", "tool:unsloth", "tool:axolotl", "tool:verl", "guide:finetune-dataset-prep", "skill:qlora-finetune-runner"]
alternativeTo: ["unsloth", "axolotl", "llama-factory", "mlx-lm", "verl", "hugging-face"]
summary: "TRL (huggingface/trl, ~20,000 GitHub stars, Apache-2.0, PyPI v1.20.0, Python >=3.11 as of December 2026) is Hugging Face's official Python library for LLM post-training: SFTTrainer, DPOTrainer, GRPOTrainer, AsyncGRPOTrainer (streaming vLLM rollouts), and reward modeling — scaling from single-GPU QLoRA to multi-node Accelerate/DeepSpeed."
faq:
  - q: "How does TRL relate to Unsloth?"
    a: "Unsloth actually runs on top of TRL's SFTTrainer and swaps in custom Triton/CUDA kernels to cut VRAM and speed up single-GPU training. Using TRL directly removes that extra wrapper so you get day-zero compatibility with new Hugging Face model architectures and trainers."
  - q: "Does TRL support online RL like GRPO?"
    a: "Yes. TRL ships GRPOTrainer and AsyncGRPOTrainer, which decouples rollout generation (via vLLM) from gradient updates for faster reasoning and verifiable-reward post-training."
  - q: "When is TRL better than Axolotl or LLaMA-Factory?"
    a: "Choose TRL when you want standard Python trainer classes you can subclass, customize, and debug directly without navigating a YAML abstraction layer or waiting for a downstream framework to wrap a brand-new algorithm."
---

**Hugging Face TRL** (Transformer Reinforcement Learning — `huggingface/trl`, roughly 20,000 GitHub stars, Apache-2.0, PyPI v1.20.0 as of December 2026) is Hugging Face's flagship Python library for post-training transformer models. It is the exact layer [Unsloth](/tools/unsloth) wraps — giving you `SFTTrainer`, `DPOTrainer`, `GRPOTrainer`, and `AsyncGRPOTrainer` directly on top of `transformers`, `datasets`, `peft`, and `accelerate`.

## Highlights

- **Day-zero ecosystem parity.** New model architectures, tokenizers, and quantization backends in `transformers` and `peft` land in TRL immediately without waiting for custom kernel patches.
- **Full post-training trainer API.** Clean Python classes for supervised fine-tuning (`SFTTrainer`), preference optimization (`DPOTrainer`, etc.), reward modeling, and reasoning RL (`GRPOTrainer` plus `AsyncGRPOTrainer` streaming rollouts from [vLLM](/tools/vllm)).
- **Code-first extensibility.** Easy to write custom reward functions, data collators, and callbacks directly in Python — ideal when training agents or verifying structured code/SQL outputs.
- **Scales via Accelerate.** Move from a single-GPU QLoRA notebook to multi-GPU DDP, FSDP, or DeepSpeed with the same trainer script and an `accelerate launch` config.

## In an AI-assisted workflow

Install TRL (Python 3.11+) alongside `peft` for LoRA/QLoRA runs, and invoke `SFTTrainer` directly in Python:

```bash
pip install trl peft
```

When debugging a custom reward function or subtle loss spike, keeping the entire loop inside plain TRL Python code eliminates the indirection of YAML wrappers or patched model classes.

## Trade-offs and when to skip

- **Higher VRAM and slower raw kernels than Unsloth on one GPU.** Without Unsloth's hand-tuned Triton kernels (or Liger Kernel), vanilla TRL uses more memory on a single consumer GPU — though adding `peft` + 4-bit `bitsandbytes` + gradient checkpointing still fits 7B–8B runs easily.
- **No built-in GUI.** Unlike [LLaMA-Factory](/tools/llama-factory) (LlamaBoard) or Unsloth Studio, TRL is strictly a Python/CLI library.
- **Skip it** if you want zero-code YAML recipes ([Axolotl](/tools/axolotl)), massive multi-thousand-GPU RLHF throughput ([verl](/tools/verl)), Apple Silicon native training ([MLX-LM](/tools/mlx-lm)), or managed endpoints ([Together AI](/tools/together-ai)). Compare in [Unsloth alternatives](/tools/unsloth/alternatives).
