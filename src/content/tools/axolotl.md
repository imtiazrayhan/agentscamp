---
name: "Axolotl"
title: "Axolotl"
description: "Open-source, YAML-driven LLM post-training framework for SFT, LoRA, QLoRA, DPO, and GRPO with DeepSpeed, FSDP, and multi-GPU scaling."
date: 2026-12-16
reviewed: 2026-12-16
url: "https://docs.axolotl.ai/"
pricing: "open-source"
category: "sdk"
repo: "https://github.com/axolotl-ai-cloud/axolotl"
license: "Apache-2.0"
os: ["Linux"]
color: "pink"
topics: ["mlops-ai-infra"]
audience: ["ai-engineers"]
tags: ["fine-tuning", "lora", "qlora", "dpo", "grpo", "deepspeed", "fsdp"]
featured: false
sameAs:
  - "https://github.com/axolotl-ai-cloud/axolotl"
  - "https://docs.axolotl.ai/"
  - "https://pypi.org/project/axolotl/"
related: ["tool:unsloth", "tool:llama-factory", "tool:trl", "tool:verl", "guide:finetune-dataset-prep", "skill:qlora-finetune-runner"]
alternativeTo: ["unsloth", "llama-factory", "trl", "mlx-lm", "verl", "hugging-face"]
summary: "Axolotl (axolotl-ai-cloud/axolotl, ~12,800 GitHub stars, Apache-2.0 core, PyPI v0.22.0, Python >=3.12 as of December 2026) is a YAML-configured post-training framework for open-weight LLMs. It covers SFT, LoRA, QLoRA, DPO, GRPO, and continual pre-training on single or multi-GPU clusters using DeepSpeed, FSDP, and FlashAttention."
faq:
  - q: "When should I pick Axolotl over Unsloth?"
    a: "Pick Axolotl when you want version-controlled YAML recipes, reproducible CI/cluster runs, and mature multi-GPU DeepSpeed or FSDP scaling across full fine-tuning, DPO, and GRPO. Pick Unsloth when squeezing a fast LoRA/QLoRA run onto a single GPU with minimal VRAM matters most."
  - q: "What license does Axolotl use?"
    a: "The core framework is Apache-2.0. Check specific partner/plugin subdirectories in the repository before redistribution, as select extensions may carry separate community license terms."
  - q: "Does Axolotl require writing Python training loops?"
    a: "No. Most runs are defined in a declarative YAML file specifying the base model, dataset format, adapter settings, and DeepSpeed/FSDP strategy, then launched with the Axolotl CLI."
---

**Axolotl** (`axolotl-ai-cloud/axolotl`, roughly 12,800 GitHub stars, PyPI v0.22.0, Python 3.12+ as of December 2026) is the standard YAML-driven post-training framework for teams moving past one-off Jupyter notebooks. Instead of wiring `transformers`, `peft`, dataset packing, DeepSpeed, and FSDP by hand, you commit a single config file and run reproducible training jobs from one GPU to multi-node clusters.

## Highlights

- **Declarative YAML recipes.** Base model, tokenizer, prompt template, dataset mixtures, sequence packing, LoRA/QLoRA ranks, and optimizer settings live in one reviewable YAML file — easy to diff in Git and launch across cloud GPU fleets.
- **Full post-training spectrum.** Supports continual pre-training, supervised fine-tuning (SFT), LoRA, QLoRA, full fine-tuning, DPO, and GRPO across major open-weight architectures (Llama, Mistral/Mixtral, Qwen, GPT-OSS, and others).
- **Multi-GPU scaling built in.** First-class DeepSpeed (ZeRO), PyTorch FSDP, and FlashAttention integration without rewriting training code when a 7B prototype becomes a 70B run.
- **Permissive core license.** Apache-2.0 for the main framework codebase (with some optional partner/plugin integrations subject to separate terms — verify before bundling).

## In an AI-assisted workflow

Pair Axolotl with [Preparing a Fine-Tuning Dataset](/guides/mlops/finetune-dataset-prep) to prepare and validate JSONL splits, then keep your training config versioned next to evaluation scripts:

```bash
pip install axolotl
axolotl preprocess config.yml
axolotl train config.yml
```

Because runs are declarative YAML rather than interactive notebooks, coding agents can safely propose controlled hyperparameter diffs (learning rate, LoRA rank, sample packing, eval cadence) in pull requests.

## Trade-offs and when to skip

- **Linux/CUDA-centric and heavier setup.** Requires Python 3.12+ and typically runs in NVIDIA Linux containers; if you want a no-code UI for quick experiments, [LLaMA-Factory](/tools/llama-factory) is friendlier, and if you want local Apple Silicon training, use [MLX-LM](/tools/mlx-lm).
- **Config surface area.** Hundreds of YAML keys can mask subtle mismatches (like chat-template or packing bugs) until you inspect preprocessed tokens with `axolotl preprocess --debug`.
- **Skip it** if you prefer pure Python Hugging Face trainers ([TRL](/tools/trl)), zero-GPU managed fine-tuning ([Together AI](/tools/together-ai) or [Fireworks AI](/tools/fireworks-ai)), or single-GPU kernel speed ([Unsloth](/tools/unsloth)). Browse [Unsloth alternatives](/tools/unsloth/alternatives) for the full matrix.
