---
title: "Cloudflare Releases Clef 2, Open-Weight Multimodal Decision Model"
description: "Cloudflare launches Apache 2.0 Clef 2 on Workers AI ($0.24/1M input, $0 output) with 32-image input, up to 2.7x faster latency, and Qwen4 MoE weights."
kind: "update"
category: "models"
date: "2026-12-14"
author: "Imtiaz Rayhan"
topics:
  - "ai-agents-systems"
  - "llm-app-dev"
  - "multimodal-ai"
  - "mlops-ai-infra"
audience:
  - "developers"
  - "ai-engineers"
tags:
  - "cloudflare"
  - "clef-2"
  - "decision-models"
  - "open-weights"
  - "workers-ai"
summary: "Cloudflare released Clef 2 (@cf/cloudflare/clef-2) on December 11, 2026 on Workers AI and Hugging Face under Apache 2.0. Built on a Qwen4-35B-A3B MoE backbone, it evaluates text, JSON, and up to 32 images in a single forward pass at $0.24/1M input tokens ($0 output) and runs up to 2.7x faster than Clef 1."
keyTakeaways:
  - "Clef 2 pairs a Qwen/Qwen4-35B-A3B Mixture-of-Experts backbone (with vision encoder) and a 4-layer joint schema transformer head, with open weights released under Apache 2.0 at huggingface.co/Cloudflare/clef-2."
  - "On Workers AI (@cf/cloudflare/clef-2), pricing stays unchanged at $0.24 per 1M input tokens (21,818 neurons/M) with $0 output token charges, a 65,536-token context window, zero data retention, and up to 64 typed questions per request."
  - "Multimodal capacity expands 8x from 4 to 32 images per request (up to 12 for per-image answers, capped at 1,024 tokens per image), while median latency improves 1.9x to 2.7x on long-input benchmarks (~100 ms typical)."
  - "On Cloudflare's Decision Score evaluations, Clef 2 outperforms OpenAI GPT-6 Luna (Decisions), Microsoft-Decision-1.1, and Google Gemini Decision 1 on When2Call (99.5), EvalSafe-O*NET (95.2), and HLE (60.1)."
  - "Across TypeSafe's open-source business workflow evals, Clef 2 leads invoice processing (72.2%), security incidents (71.7%), and agent trace observability (75.2%), while trailing Clef 1 and Jev 1.14 on customer service (74.5%)."
sources:
  - title: "Introducing Clef 2: our most accurate decision model, now on Workers AI"
    url: "https://developers.cloudflare.com/changelog/post/2026-12-11-clef-2-workers-ai/"
    publisher: "Cloudflare"
  - title: "Cloudflare/clef-2 Model Card"
    url: "https://huggingface.co/Cloudflare/clef-2"
    publisher: "Cloudflare (Hugging Face)"
  - title: "clef-2 Workers AI Model Documentation"
    url: "https://developers.cloudflare.com/workers-ai/models/clef-2/"
    publisher: "Cloudflare"
  - title: "Workers AI Decision Models"
    url: "https://developers.cloudflare.com/workers-ai/concepts/decision-models/"
    publisher: "Cloudflare"
related:
  - "guide:structured-output-2026"
  - "guide:production-model-routing"
  - "guide:production-tool-calling"
  - "glossary:structured-output"
  - "glossary:mixture-of-experts"
faq:
  - q: "What is Clef 2's pricing, context window, and image limit on Workers AI?"
    a: "On Workers AI, @cf/cloudflare/clef-2 costs $0.24 per 1M input tokens (21,818 neurons/M) with no output token charges and zero data retention. It supports a 65,536-token context window, 1 to 64 typed questions (noul, choice, or score), and up to 32 images per request (capped at 1,024 tokens per image; up to 12 images when requesting a separate answer per image)."
  - q: "How does Clef 2 differ from using a general LLM with JSON structured outputs?"
    a: "Instead of autoregressively decoding tokens into a JSON string, Clef 2 runs a single forward pass through its Qwen4-35B-A3B backbone and a joint schema head that emits one logit per allowed option across every question simultaneously. Developers get calibrated option probabilities with zero free-form generation, no output parsing failures, and no output-token billing."
  - q: "How do developers migrate from Clef 1 to Clef 2, and does it support audio or video?"
    a: "On Workers AI, switch the model ID to @cf/cloudflare/clef-2 and the model selector to clef-2; the System One API, question types, 64-question limit, and response format stay unchanged. Workers AI does not accept audio or video on Clef 2 (use Clef-omni instead), though the Apache 2.0 Hugging Face release includes Qwen4's image and video processor for self-hosted deployments."
---

Cloudflare launched **Clef 2** (`@cf/cloudflare/clef-2`) on December 11, 2026, releasing the second generation of its [open-weight](/glossary/open-weights) multimodal decision model on Workers AI alongside full **Apache 2.0** weights at [`huggingface.co/Cloudflare/clef-2`](https://huggingface.co/Cloudflare/clef-2). Replacing the 27B dense Clef 1 architecture with a [Mixture-of-Experts](/glossary/mixture-of-experts) backbone, Clef 2 raises classification, reasoning, and tool-selection accuracy while cutting long-input latency up to 2.7x at unchanged pricing.

## What changed

Decision models take an application state (text, JSON, or images) plus a schema of typed questions (`noul` boolean, `choice`, or ordered `score`) and return calibrated probabilities for every allowed option in **one forward pass**—eliminating autoregressive token decoding and JSON parsing.

Key architectural and platform upgrades in Clef 2 include:

- **Qwen4 MoE backbone + joint schema head:** Built on `Qwen/Qwen4-35B-A3B` in BF16 (including its vision encoder) paired with a 4-layer, 16-head joint schema transformer head that scores all options across up to **64 questions** jointly.
- **8x higher image capacity:** Workers AI requests now accept up to **32 images per call** (up from 4 in Clef 1), letting workflows evaluate full sets of product photos, document pages, or UI screenshots together—or request per-image answers across up to 12 images. Each image is tokenized in 32×32-pixel patches (plus 3 marker tokens) and capped at **1,024 tokens**.
- **Faster long-context inference:** Typical requests return in roughly **100 ms**, and median latency drops **1.9x to 2.7x** versus Clef 1 across Cloudflare's eight longest-input benchmarks—cutting `API-Bank` from 1,215 ms to **473 ms**, `ToolRet` from 1,802 ms to **677 ms**, and `BRIGHT` from 2,429 ms to **1,009 ms**.

## Benchmarks and workflow evaluations

Cloudflare compared Clef 2 against proprietary decision models from OpenAI, Microsoft, and Google using Decision Score (0–100, rewarding correct answers and penalizing confident mistakes), as well as open and hosted alternatives on public test sets:

| Benchmark (Metric) | Clef 2 | Clef 1 | OpenAI GPT-6 Luna (Decisions) | Microsoft-Decision-1.1 | Google Gemini Decision 1 |
| --- | ---: | ---: | ---: | ---: | ---: |
| `When2Call` (Decision Score) | **99.5** | 77.2 | 79.5 | 95.1 | 80.5 |
| `EvalSafe-O*NET` (Decision Score) | **95.2** | 85.7 | 85.2 | 88.8 | 87.1 |
| `HLE` (Decision Score) | **60.1** | 42.6 | 42.6 | 46.1 | 48.7 |

On Cloudflare's broader decision shortlist, Clef 2 beat `Jev 1.14` on every listed benchmark and made its steepest gains over Clef 1 on `MMLU-Pro` (**91.0%** vs. 66.0%), `When2Call` MCQ (**96.7%** vs. 72.5%), `PhishNChips` (**99.8%** vs. 79.4%), `Amazon ESCI` (**72.9%** vs. 57.4%), and `MuSR` (**94.9%** vs. 83.8%), alongside **71.9%** on `GPQA Diamond` (up from 48.5%) on the Hugging Face model card. On TypeSafe's open-source end-to-end business workflow evaluations, Clef 2 led three of four suites—**Invoice processing** (**72.2%** exact actions vs. 64.7% Clef 1 / 71.1% Jev 1.14), **Security incidents** (**71.7%** vs. 62.9% / 60.8%), and **Agent trace observability** (**75.2%** primary action vs. 68.5% / 71.6%). Trade-offs remain: Clef 2 trailed `Baseten Bison 1` on `ToolRet` (65.3 vs. 72.9) and `Home appliances` (87.5 vs. 100.0), and trailed Clef 1 and `Jev 1.14` on TypeSafe's Customer service workflow (74.5% vs. 76.3% / 78.3%).

## Pricing, availability, and migration

As of December 11, 2026, Clef 2 is live on Cloudflare Workers AI via `env.AI.run("@cf/cloudflare/clef-2", ...)`, the `/ai/run` REST API, and AI Gateway, with **zero data retention** and a **65,536-token context window**. Pricing matches Clef 1 at **$0.24 per 1M input tokens** (21,818 neurons/M) and **$0 for output tokens**, with image patches billed at the input rate.

Migrating from Clef 1 requires only changing the model ID to `@cf/cloudflare/clef-2` and the `model` selector to `clef-2`. One caveat: Workers AI does not accept audio or video inputs on Clef 2 (Cloudflare directs audio/video workloads to `Clef-omni`), whereas the self-hosted Apache 2.0 package on Hugging Face retains the Qwen4 processor's `images` and `videos` support with a default `16,384`-token `encode_record` limit.

## Why it matters for builders

Teams implementing [structured outputs](/guides/concepts/structured-output-2026), [production model routing](/guides/concepts/production-model-routing), and [production tool calling](/guides/concepts/production-tool-calling) frequently pay frontier-model latency and output-token costs just to answer discrete routing, safety, or triage questions. An Apache 2.0 model that scores up to 64 typed decisions across 32 images in a single ~100 ms forward pass—and beats proprietary decision endpoints from OpenAI, Microsoft, and Google on `When2Call` and `EvalSafe-O*NET`—gives agent engineers a fast, self-hostable gating layer without vendor lock-in.
