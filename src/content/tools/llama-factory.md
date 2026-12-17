---
name: "LLaMA-Factory"
title: "LLaMA-Factory"
description: "Apache-2.0 fine-tuning framework (100+ LLMs/VLMs) with CLI, LlamaBoard Web UI, LoRA/QLoRA/DoRA, DPO/PPO/ORPO, and vLLM export."
date: 2026-12-16
reviewed: 2026-12-16
url: "https://llamafactory.readthedocs.io/en/latest/"
pricing: "open-source"
category: "sdk"
repo: "https://github.com/hiyouga/LlamaFactory"
license: "Apache-2.0"
os: ["Linux", "Windows", "macOS"]
color: "orange"
topics: ["mlops-ai-infra"]
audience: ["ai-engineers"]
tags: ["fine-tuning", "lora", "qlora", "vlm", "llamaboard", "dpo"]
featured: false
sameAs:
  - "https://github.com/hiyouga/LlamaFactory"
  - "https://llamafactory.readthedocs.io/en/latest/"
  - "https://pypi.org/project/llamafactory/"
related: ["tool:unsloth", "tool:axolotl", "tool:trl", "tool:vllm", "guide:finetune-dataset-prep", "skill:qlora-finetune-runner"]
alternativeTo: ["unsloth", "axolotl", "trl", "mlx-lm", "verl", "hugging-face"]
summary: "LLaMA-Factory (hiyouga/LlamaFactory, ~76,600 GitHub stars, Apache-2.0, PyPI v0.9.5, Python >=3.11 as of December 2026) unifies fine-tuning and alignment for 100+ LLMs and VLMs behind llamafactory-cli and the no-code LlamaBoard Gradio UI. It covers SFT, DPO, KTO, ORPO, PPO, and SimPO, and can even enable Unsloth or Liger kernels."
faq:
  - q: "Can LLaMA-Factory use Unsloth kernels under the hood?"
    a: "Yes. LLaMA-Factory exposes optional kernel accelerators — including FlashAttention-2, Liger Kernel, and Unsloth — so you can keep LLaMA-Factory's CLI, LlamaBoard UI, and 100+ model registry while opting into faster kernels where supported."
  - q: "How does LLaMA-Factory's license compare to Unsloth's?"
    a: "LLaMA-Factory is licensed entirely under Apache-2.0, including its LlamaBoard web UI. Unsloth's core Python library is Apache-2.0, while its Unsloth Studio UI is AGPL-3.0."
  - q: "Does LLaMA-Factory support vision-language models?"
    a: "Yes. It supports 100+ text and multimodal models including Llama, Qwen/Qwen-VL, DeepSeek, Gemma, Mistral/Mixtral, GLM, Phi, and LLaVA."
---

**LLaMA-Factory** (`hiyouga/LlamaFactory`, roughly 76,600 GitHub stars, Apache-2.0, PyPI v0.9.5 as of December 2026) is an all-in-one open-source fine-tuning suite covering 100+ LLMs and vision-language models. It spans both ends of the workflow: a no-code Gradio UI (**LlamaBoard**) for launching and inspecting runs interactively, and `llamafactory-cli` with YAML configs for repeatable automation.

## Highlights

- **100+ model and VLM templates.** Broad out-of-the-box support for Llama, Qwen and Qwen-VL, DeepSeek, Gemma, Mistral/Mixtral, GLM, Phi, and LLaVA without writing custom chat-template wrappers.
- **Apache-2.0 web UI (LlamaBoard).** Configure datasets, preview samples, launch training, evaluate checkpoints, and watch TensorBoard/W&B/MLflow metrics in a browser — under Apache-2.0 rather than AGPL-3.0 (unlike Unsloth Studio).
- **Rich alignment and PEFT methods.** Supports continual pre-training, SFT, reward modeling, PPO, DPO, KTO, ORPO, and SimPO alongside full tuning, LoRA, QLoRA (2–8 bit), DoRA, GaLore, LoRA+, and PiSSA.
- **Pluggable speedups and serving.** Optionally toggles FlashAttention-2, Liger Kernel, and Unsloth kernels, then exports or serves checkpoints via an OpenAI-compatible local API backed by [vLLM](/tools/vllm) or SGLang.
- **Hardware flexibility.** Ships setups and Docker images for NVIDIA CUDA, AMD ROCm, and Huawei Ascend NPUs.

## In an AI-assisted workflow

Install via PyPI (Python 3.11+) and launch either the browser UI or a declarative YAML CLI job:

```bash
pip install llamafactory
# Launch the LlamaBoard web UI:
llamafactory-cli webui
# Or run a reproducible config-driven job:
llamafactory-cli train examples/train_lora/llama3_lora_sft.yaml
```

## Trade-offs and when to skip

- **Broad wrapper layer.** Because it abstracts 100+ models and dozens of algorithms, diagnosing a model-specific bug or writing a bespoke RL reward loop is slower than dropping straight into [TRL](/tools/trl) or [verl](/tools/verl).
- **Heavier dependency graph.** For minimal single-GPU LoRA speed, [Unsloth](/tools/unsloth) is leaner; for Apple Silicon Macs, [MLX-LM](/tools/mlx-lm) is far simpler.
- **Skip it** if you want fully managed fine-tuning without provisioning GPUs ([Together AI](/tools/together-ai), [Fireworks AI](/tools/fireworks-ai)) or if you already standardized on [Axolotl](/tools/axolotl) for multi-node YAML pipelines. See [Unsloth alternatives](/tools/unsloth/alternatives).
