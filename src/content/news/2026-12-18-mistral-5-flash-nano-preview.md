---
title: "Mistral 5 Flash and Nano Preview With Open Weights and 1M Context"
description: "Mistral previewed Mistral 5 Flash and Nano, open-weight MoE reasoning models with 1M context, priced from $0.105 per million input tokens."
kind: "update"
category: "models"
date: "2026-12-18"
author: "Imtiaz Rayhan"
topics:
  - "llm-app-dev"
  - "ai-agents-systems"
  - "mlops-ai-infra"
audience:
  - "developers"
  - "ai-engineers"
  - "devops"
tags:
  - "mistral"
  - "open-weights"
  - "mixture-of-experts"
  - "reasoning-models"
  - "model-release"
summary: "Mistral released Mistral 5 Flash (422B total, 24B active) and Nano (95B, 7B) in preview on December 17, 2026, with open weights and 1M-token context. Flash costs $0.21 input and $0.60 output per million tokens."
keyTakeaways:
  - "Both models are open-weight mixture-of-experts reasoning models with 1M-token context, built with NVIDIA and the Nemotron Coalition."
  - "Flash is $0.21 input, $0.025 cached input, and $0.60 output per million tokens; Nano is exactly half of each."
  - "Reasoning is always on, with low, high, or max effort settings."
  - "Flash's license requires a separate agreement for Model-as-a-Service operators and organizations with more than $1B in annual revenue."
  - "Self-hosting Flash calls for at least 8x H100, 4x H200, 2x B200, or 2x B300, with a Mistral-maintained vLLM fork as the recommended path."
sources:
  - title: "Mistral 5. Nano and Flash"
    url: "https://mistral.ai/news/mistral-5/"
    publisher: "Mistral AI"
  - title: "Mistral 5 Flash Preview model card (NemoChonk-Flash-422B-A24B-Preview)"
    url: "https://huggingface.co/mistralai/NemoChonk-Flash-422B-A24B-Preview"
    publisher: "Mistral AI"
  - title: "Mistral 5 Flash and Nano now available on AI Gateway"
    url: "https://vercel.com/changelog/mistral-5-flash-and-nano-now-available-on-ai-gateway"
    publisher: "Vercel"
related:
  - "glossary:mixture-of-experts"
  - "glossary:open-weights"
  - "tool:mistral-vibe"
  - "tool:vllm"
faq:
  - q: "What are the API model IDs for Mistral 5?"
    a: "On the Mistral API they are mistral-5-flash and mistral-5-nano. On Vercel AI Gateway they are mistral/mistral-5-flash and mistral/mistral-5-nano."
  - q: "Can I use Mistral 5 Flash commercially?"
    a: "The license is a modified MIT license. The Flash model card says Model-as-a-Service businesses and organizations with annual revenue above $1B need a separate agreement with Mistral. Read the license text before deploying."
  - q: "Can I turn reasoning off?"
    a: "No. Vercel's listing says both models always reason. You choose low, high, or max effort, and the Flash model card gives high as the default."
---

Mistral released previews of **Mistral 5 Flash** and **Mistral 5 Nano** on December 17, 2026. Both are [open-weight](/glossary/open-weights) [mixture-of-experts](/glossary/mixture-of-experts) reasoning models. Mistral says it pre-trained them jointly with NVIDIA's Nemotron team as part of the Nemotron Coalition, then post-trained them itself.

## What changed

- **Two sizes:** Flash has 422B total and 24B active parameters. Nano has 95B total and 7B active.
- **Context and input:** Both have a 1M-token context window and accept images and PDFs, according to [Vercel's AI Gateway listing](https://vercel.com/changelog/mistral-5-flash-and-nano-now-available-on-ai-gateway), which also lists tool calling, structured outputs, and prompt caching.
- **Reasoning:** Always on, at low, high, or max effort.
- **Availability:** Open weights on Hugging Face, the Mistral API, OpenRouter, Vercel AI Gateway, and [Mistral Vibe](/tools/mistral-vibe) for paid users. Mistral labels the release a preview and promises further improvements.

## Pricing

Prices per million tokens on Mistral's platform:

| Model | Input | Cached input | Output |
| --- | --- | --- | --- |
| Mistral 5 Flash | $0.21 | $0.025 | $0.60 |
| Mistral 5 Nano | $0.105 | $0.0125 | $0.30 |

## Benchmarks

The [Flash model card](https://huggingface.co/mistralai/NemoChonk-Flash-422B-A24B-Preview) reports these Artificial Analysis scores at max reasoning effort:

| Index | Mistral 5 Flash | DeepSeek V4.1 Flash | GLM-5.3 |
| --- | --- | --- | --- |
| Intelligence v5.0.2 | 40.4 | 40.6 | 31.3 |
| Coding Agent v2.1 | 43.1 | 49.0 | 40.1 |
| Cyber v1 (preliminary) | 65.0 | 56.8 | 36.4 |

Mistral also reports that Flash solves 77% of tasks built from pull requests in its internal monorepo, against 60% for Mistral Large 4. That is a private test you cannot reproduce. Nano scores 35.6 on the Intelligence Index.

Offensive security work such as red teaming is supported only for vetted partners through Mistral's Cyber Program, which requires identity checks.

## Self-hosting and license

The model card lists a minimum of 8x H100, 4x H200, 2x B200, or 2x B300 GPUs for Flash, and recommends a Mistral-maintained fork of [vLLM](/tools/vllm). The weights ship under the Mistral 5 Ecosystem Open-Weight License, a modified MIT license. Model-as-a-Service operators and organizations with more than $1B in annual revenue need a separate agreement.

## Why it matters for builders

Do not switch a coding agent to Flash on the headline alone. On the card's own numbers, Flash is level with DeepSeek V4.1 Flash on general intelligence (40.4 vs 40.6) but 5.9 points behind on the Coding Agent Index. Its clearest lead is the preliminary cyber index.

Those scores are also at max effort, while the default is high. Because reasoning cannot be disabled, measure output tokens and latency at each setting on your own tasks before estimating cost. A low price per token does not fix a long reasoning trace.

For self-hosting, the dependency on a Mistral vLLM fork is the thing to check first. If your serving stack requires upstream vLLM releases, start with the hosted API and test the weights separately.
