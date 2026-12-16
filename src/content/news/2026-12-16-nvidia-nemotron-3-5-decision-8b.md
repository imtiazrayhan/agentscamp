---
title: "NVIDIA Open-Sources Nemotron 3.5 Decision 8B for Agent Routing"
description: "NVIDIA releases OpenMDW 1.1 Nemotron 3.5 Decision 8B (BF16 and NVFP4) with 128K context, 18 ms median latency, and day-one llama.cpp/vLLM support."
kind: "update"
category: "open-source"
date: "2026-12-16"
author: "Imtiaz Rayhan"
topics:
  - "ai-agents-systems"
  - "mlops-ai-infra"
  - "llm-app-dev"
  - "ai-safety-security"
audience:
  - "developers"
  - "ai-engineers"
  - "devops"
tags:
  - "nvidia"
  - "nemotron-3-5-decision"
  - "decision-models"
  - "open-weights"
  - "model-routing"
summary: "NVIDIA released Nemotron 3.5 Decision 8B on December 15, 2026 under OpenMDW 1.1 in BF16 (~17 GB) and Blackwell NVFP4 (~7.09 GB) checkpoints. Built on a bidirectional 8.49B Ministral 3 Transformer (128K context), it hits ~18 ms median latency on an RTX PRO 6000 with day-one vLLM, SGLang, llama.cpp, and Ollama support."
keyTakeaways:
  - "Nemotron 3.5 Decision 8B is an 8.49B-parameter dense Transformer with bidirectional attention (fine-tuned from Nemotron-Labs-Diffusion-8B on a Ministral 3 backbone), released under OpenMDW 1.1 for commercial and self-hosted use."
  - "It supports two switchable attention layouts over a 131,072-token (128K) context window: accuracy mode (default, per-question read) and throughput mode (state_sees_no_questions, encoding shared state once across batched questions)."
  - "In NVFP4 throughput mode, it scores 66 on Artificial Analysis Decision Index v2.1 (95% on When2Call, 76% on EvalSafe-O*NET-AA) and 56.53 Full / 70.61 Public on Decision Index 0.4.1 with ~18 ms median latency on 1x RTX PRO 6000."
  - "Day-one serving spans vLLM, SGLang, llama.cpp v1.2.0 (/v1/systemone), Ollama v0.40.23-rc1 (MLX), Transformers 5.23.0+, NVIDIA NIM, OpenRouter, DeepInfra, Baseten, AWS SageMaker JumpStart, Google Cloud, and Microsoft Foundry."
  - "Open NeMo AutoModel and PyTorch post-training recipes let teams fine-tune the BF16 checkpoint on domain rubrics; early partners reported 15–17 point accuracy gains on document classification, lead scoring, and security triage."
sources:
  - title: "NVIDIA Nemotron 3.5 Decision Brings Fast, Accurate Decisions to AI Agents"
    url: "https://developer.nvidia.com/blog/nvidia-nemotron-3-5-decision-brings-fast-accurate-decisions-to-ai-agents/"
    publisher: "NVIDIA"
  - title: "NVIDIA-Nemotron-3.5-Decision-8B-BF16 Model Card"
    url: "https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Decision-8B-BF16"
    publisher: "NVIDIA / Hugging Face"
  - title: "NVIDIA-Nemotron-3.5-Decision-8B-NVFP4 Model Card"
    url: "https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Decision-8B-NVFP4"
    publisher: "NVIDIA / Hugging Face"
  - title: "llama.cpp v1.2.0 Release Notes"
    url: "https://github.com/ggml-org/llama.cpp/releases/tag/v1.2.0"
    publisher: "ggml-org"
related:
  - "tool:vllm"
  - "tool:sglang"
  - "tool:llama-cpp"
  - "tool:ollama"
  - "guide:production-model-routing"
  - "glossary:open-weights"
  - "news:2026-12-14-cloudflare-clef-2-open-weight-decision-model"
faq:
  - q: "What hardware is needed to self-host NVIDIA Nemotron 3.5 Decision 8B?"
    a: "The BF16 checkpoint (NVIDIA-Nemotron-3.5-Decision-8B-BF16) requires NVIDIA Ampere or newer GPUs (compute capability 8.0+) with room for ~17 GB of weights plus KV/activation overhead. The ModelOpt mixed NVFP4/FP8 checkpoint (~7.09 GB / 6.60 GiB) targets NVIDIA Blackwell GPUs for native FP4 execution. Both also have local support landing via llama.cpp v1.2.0 and Ollama v0.40.23-rc1 (MLX)."
  - q: "What is the difference between accuracy mode and throughput mode in Nemotron 3.5 Decision 8B?"
    a: "In accuracy mode (state_sees_own_question, the default), each question is paired with the evidence state in its own bidirectional forward pass so the state can attend to the question. In throughput mode (state_sees_no_questions), the state is encoded once and shared across multiple questions, cutting compute on long inputs at the cost of potential prediction shifts."
  - q: "Does Nemotron 3.5 Decision 8B support images, audio, or video?"
    a: "No. Nemotron 3.5 Decision 8B accepts text and serialized JSON inputs only. Teams needing multimodal decision scoring over images, audio, video, or PDFs need a vision-capable model such as Cloudflare Clef 2 (images) or Google Gemini Decision 2 (image, audio, video, and PDF)."
---

NVIDIA released **Nemotron 3.5 Decision 8B** on December 15, 2026, shipping its first [open-weight](/glossary/open-weights), post-trainable decision model under the commercial-friendly **OpenMDW 1.1** license. Available in both **BF16** (~17 GB) and ModelOpt **NVFP4/FP8** (~7.09 GB) checkpoints on Hugging Face and NVIDIA's API Catalog, the 8.49B model replaces multi-token generative classification with single-pass probability scoring for agent routing, tool selection, and policy gating.

## Architecture and attention layouts

Fine-tuned from `nvidia/Nemotron-Labs-Diffusion-8B` on a **Ministral 3 dense Transformer** backbone, Nemotron 3.5 Decision uses **fully bidirectional attention** and scores candidate answers at a dedicated readout token in one forward pass (without iterative diffusion decoding). Requests supply a text or JSON `state` plus typed `questions` (`choice`, boolean, or ordinal rubric scores) and switch between two attention layouts:

- **Accuracy mode (`state_sees_own_question`, default):** Runs one bidirectional read per question so the state attends directly to what is being asked—preferred for long documents where relevance depends on the query.
- **Throughput mode (`state_sees_no_questions`):** Encodes the state once and shares it across batched questions in a single pass, cutting compute on multi-question requests while blocking state-to-question attention.

Checkpoint metadata (`decision.json`) allows up to **131,072 tokens (128K)** per model read, **512 questions** per request, **256 candidate options** per question, and **1,024 total options** across a shared-state read. Longer inputs are rejected rather than silently truncated.

## Benchmarks, latency, and fine-tuning

Independent leaderboard evaluations tested the **NVFP4 checkpoint in throughput mode** (meaning BF16 and accuracy-mode results can differ):

| Evaluation | Configuration | Result |
| --- | --- | ---: |
| Artificial Analysis Decision Index v2.1 | NVFP4, throughput mode (DeepInfra) | **66** |
| — `When2Call` (AA component) | NVFP4, throughput mode | **95%** acc (0.04 Brier) |
| — `EvalSafe-O*NET-AA` | NVFP4, throughput mode | **76%** acc (0.14 Brier) |
| — `AA-Symmetry v1.1` / `AA-Paperclip` | NVFP4, throughput mode | **48%** / **40%** all-pass |
| — `AA-Omniscience-Decision` / `HLE-MultiChoice` | NVFP4, throughput mode | **11%** / **0%** acc (95% / 90% non-hallucination) |
| Hugging Face Decision Index 0.4.1 | NVFP4, throughput mode (1× RTX PRO 6000) | **56.53** Full / **70.61** Public (~**18 ms** median) |

On Decision Index 0.4.1, maintainers excluded one private new-domain test due to training-data overlap and rescaled remaining scores; NVIDIA reports **~18 ms median latency** per decision on a single RTX PRO 6000—the fastest 5B–10B model on that board—and frontier latency-accuracy on EXO Labs' `local.ai` DGX Spark benchmark.

Because BF16 weights are open alongside [NeMo AutoModel](https://docs.nvidia.com/nemo/automodel/recipes-e2e-examples/nemotron-3-5-decision) and PyTorch recipes, early partners reported substantial [fine-tuning](/glossary/fine-tuning) gains: Docusign lifted document-classification F1 from ~66% to 82% with a short LoRA run, CrowdStrike improved cybersecurity triage accuracy by 15% relative at roughly one-fifth the compute, WRITER gained 17 points for lead scoring, and Thoughtworks measured 59/66 prompt-injection detections and 72/72 sensitive-data catches in 0.48s per message versus 14.2s on Nemotron 3.5 Lightning.

## Serving ecosystem and deployment

Day-one runtime coverage is unusually broad:

- **Self-hosted GPU engines:** Dedicated Docker image `vllm/vllm-openai:nemotron-3.5-decision-8b` for [vLLM](/tools/vllm), [SGLang](/tools/sglang) serving recipes, `Transformers 5.23.0+` (`decision` pipeline with `trust_remote_code=True`), and NVIDIA NIM on NGC.
- **Local inference:** [`llama.cpp v1.2.0`](https://github.com/ggml-org/llama.cpp/releases/tag/v1.2.0) shipped BF16 support via `/v1/systemone` on December 16, and [Ollama](/tools/ollama) `v0.40.23-rc1` added Apple Silicon MLX support.
- **Hosted clouds and routers:** OpenRouter, DeepInfra, Baseten, Crusoe, Lambda, GMI Cloud, AWS SageMaker JumpStart, Google Cloud, and Microsoft Foundry.

## Why it matters for builders

Look closely at the benchmark split before plugging Nemotron 3.5 Decision 8B into [production model routing](/guides/concepts/production-model-routing). Scoring **95% on `When2Call`** at ~18 ms—and taking a short LoRA fine-tune on proprietary tickets or security rules without sending data outside a VPC—makes an 8.49B open checkpoint practical as a fast, low-cost gating layer ahead of expensive reasoning models. Conversely, **0% accuracy on `HLE-MultiChoice`** and **11% on `AA-Omniscience-Decision`** confirm it is not a general knowledge grader: pair it with confidence thresholds that escalate hard questions to frontier tiers, and note NVIDIA's own warning that it feeds into rather than replaces dedicated guardrail models.

Three operational constraints also matter during deployment: the model is **text/JSON only** (no image, audio, or video support, unlike [Cloudflare Clef 2](/news/2026-12-14-cloudflare-clef-2-open-weight-decision-model) or Google's Gemini Decision 2); the 7.09 GB [NVFP4](/glossary/quantization) checkpoint requires Blackwell hardware for native FP4 (Ampere and Hopper clusters must budget ~17 GB for BF16); and default serving wrappers impose tighter limits than the checkpoint (`vLLM` and `SGLang` examples default to 32K reads, while `Transformers 5.23.0` HTTP serving caps requests at 64 questions and 26 options), requiring explicit tuning and separate validation whenever switching from accuracy mode to throughput mode.
