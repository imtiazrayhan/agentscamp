---
name: "verl"
title: "verl"
description: "Apache-2.0 distributed RL post-training library (PPO, GRPO, RLOO) combining FSDP/Megatron-LM with vLLM and SGLang rollout engines."
date: 2026-12-16
reviewed: 2026-12-16
url: "https://verl-project.github.io"
pricing: "open-source"
category: "sdk"
repo: "https://github.com/verl-project/verl"
license: "Apache-2.0"
os: ["Linux"]
color: "blue"
topics: ["mlops-ai-infra"]
audience: ["ai-engineers"]
tags: ["rlhf", "grpo", "ppo", "post-training", "distributed-training", "fine-tuning"]
featured: false
sameAs:
  - "https://github.com/verl-project/verl"
  - "https://verl-project.github.io"
  - "https://pypi.org/project/verl/"
related: ["tool:unsloth", "tool:trl", "tool:axolotl", "tool:vllm", "tool:sglang", "guide:finetune-dataset-prep"]
alternativeTo: ["unsloth", "trl", "axolotl", "llama-factory", "hugging-face"]
summary: "verl (verl-project/verl, ~24,600 GitHub stars, Apache-2.0, PyPI v0.10.0, Python >=3.10,<3.13 as of December 2026) is the open-source HybridFlow RL post-training engine originated by ByteDance/Volcano Engine. It decouples training (FSDP, Megatron-LM) from generation (vLLM, SGLang) for high-throughput PPO, GRPO, and RLOO across GPU clusters."
faq:
  - q: "When should I choose verl instead of Unsloth?"
    a: "Choose verl when running large-scale distributed RL post-training (PPO, GRPO, RLOO) across multi-GPU or multi-node clusters where rollout generation throughput is the bottleneck. Choose Unsloth for single-GPU SFT, LoRA/QLoRA, or small-scale GRPO experiments."
  - q: "Which training and inference backends does verl integrate with?"
    a: "verl pairs PyTorch FSDP and Megatron-LM for training updates with vLLM and SGLang for fast rollout generation, using a 3D-HybridEngine to cut redundant memory and resharding latency between phases."
  - q: "What Python versions does verl support?"
    a: "PyPI v0.10.0 (as of December 2026) specifies Python >=3.10 and <3.13 on Linux GPU environments."
---

**verl** (`verl-project/verl`, roughly 24,600 GitHub stars, Apache-2.0, PyPI v0.10.0 as of December 2026; formerly `volcengine/verl`) is a production-oriented reinforcement learning post-training library implementing the HybridFlow architecture. Whereas single-GPU tools focus on fitting LoRA adapters onto one card, `verl` targets the bottleneck that hits reasoning and agentic post-training at scale: synchronizing millions of rollout tokens with multi-GPU policy updates.

## Highlights

- **Decoupled training and rollout engines.** Combines PyTorch FSDP or Megatron-LM for gradient updates with [vLLM](/tools/vllm) or [SGLang](/tools/sglang) for high-throughput generation — letting each phase run with its ideal parallelism layout.
- **3D-HybridEngine.** Eliminates duplicate actor-model memory copies and lowers communication overhead when switching GPUs between rollout generation and training updates.
- **Modern RL dataflows.** Built-in recipes for PPO, GRPO, RLOO, and GSPO suited to math, code, tool-use, and verifiable-reward post-training.
- **Open community governance.** Apache-2.0 under `verl-project`, widely adopted for reproducing and scaling open-weight reasoning models.

## In an AI-assisted workflow

Deploy `verl` inside a pinned Linux GPU container (Python 3.10–3.12; PyPI v0.10.0 excludes Python 3.13+):

```bash
pip install verl
```

In practice, teams prototype SFT and small reward checks in [TRL](/tools/trl) or [Unsloth](/tools/unsloth) on a single machine, then move the verified reward pipeline into `verl` once rollout throughput across 8+ GPUs dominates training cost.

## Trade-offs and when to skip

- **Cluster complexity — overkill for simple SFT.** Setting up Ray, FSDP/Megatron-LM, and vLLM/SGLang version alignment is unnecessary overhead if you only need supervised LoRA/QLoRA on a 7B model.
- **Python 3.13 not yet supported on PyPI v0.10.0.** Pin Python 3.11 or 3.12 (unlike [Axolotl](/tools/axolotl), which requires 3.12+).
- **Skip it** for single-GPU fine-tuning ([Unsloth](/tools/unsloth)), GUI-driven runs ([LLaMA-Factory](/tools/llama-factory)), or managed fine-tuning APIs ([Together AI](/tools/together-ai), [Fireworks AI](/tools/fireworks-ai)). Compare options in [Unsloth alternatives](/tools/unsloth/alternatives).
