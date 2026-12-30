---
title: "Alibaba Ships Qwen-Image-3.5 API With 70% Lower Output Cost & RGBA Caps"
description: "Alibaba launched hosted-only qwen-image-3.5 at $0.012 per 1K output, but 2.67x higher input fees and an RGBA/consistent_edit conflict reshape pipelines."
kind: "update"
category: "models"
date: "2026-12-30"
author: "Imtiaz Rayhan"
topics:
  - "multimodal-ai"
  - "llm-app-dev"
audience:
  - "developers"
  - "ai-engineers"
  - "designers"
tags:
  - "alibaba"
  - "qwen"
  - "qwen-image-3-5"
  - "image-generation"
  - "api-pricing"
  - "multimodal"
summary: "Alibaba released Qwen-Image-3.5 (qwen-image-3.5) on December 30, 2026 across six Alibaba Cloud Model Studio regions and fal.ai as a unified text-to-image and editing API. Output rates drop up to 70% below qwen-image-3.0-pro ($0.012/1K, $0.024/2K), but input fees jump 2.67x to $0.008/image and iterative consistent_edit cannot run with force_rgba."
keyTakeaways:
  - "Model ID qwen-image-3.5 launched December 30, 2026 across six Alibaba Cloud Model Studio regions (Singapore, US Virginia, Beijing, Hong Kong, Frankfurt, Tokyo) and fal.ai, unifying generation and multi-round editing behind one endpoint."
  - "International and fal.ai pricing drops output rates up to 70% versus qwen-image-3.0-pro ($0.012 per 1K output <= 2,250,000 px, $0.024 per 2K output up to 2048x2048), while input image fees jump 2.67x from $0.003 to $0.008 per reference image."
  - "A single 10-reference 1K fusion call costs $0.092 on International rates ($0.080 in input fees alone—87% of the bill); a 100-round sequential edit chain costs $2.00 with one base image per step versus $9.20 if 10 references are re-sent every round."
  - "Model Studio's December 30 API reference marks consistent_edit and force_rgba as strictly mutually exclusive, drops negative_prompt (3.0-only), and flips default prompt rewriting to prompt_extend_mode: agent with enable_thinking: true."
  - "No open weights accompanied the launch on Hugging Face, where Qwen's newest downloadable image checkpoints remain the September–October 2026 Qwen-Image-2.1 series."
sources:
  - title: "Qwen-Image-3.5 Launch Announcement"
    url: "https://qwen.ai/blog?id=qwen-image-3.5"
    publisher: "Alibaba Qwen"
  - title: "Qwen-Image Generation and Editing API Reference"
    url: "https://www.alibabacloud.com/help/en/model-studio/qwen-image-generation-and-editing-api-reference"
    publisher: "Alibaba Cloud Model Studio"
  - title: "Alibaba Cloud Model Studio Pricing"
    url: "https://www.alibabacloud.com/help/en/model-studio/model-pricing"
    publisher: "Alibaba Cloud Model Studio"
  - title: "Qwen Image 3.5 Text-to-Image API on fal"
    url: "https://fal.ai/models/alibaba/qwen-image-3.5/text-to-image"
    publisher: "fal.ai"
  - title: "Qwen Image 3.5 Edit API on fal"
    url: "https://fal.ai/models/alibaba/qwen-image-3.5/edit"
    publisher: "fal.ai"
related:
  - "guide:best-ai-image-generators-2026"
  - "glossary:text-to-image"
  - "glossary:open-weights"
faq:
  - q: "Can you run multi-round consistent_edit chains with native transparent RGBA output on Qwen-Image-3.5?"
    a: "No. Alibaba Cloud Model Studio's December 30, 2026 API reference states that consistent_edit and force_rgba are mutually exclusive, and instructs callers running iterative edits to supply RGB reference images and avoid requesting transparent backgrounds in the prompt."
  - q: "Are open weights available for Qwen-Image-3.5 on Hugging Face?"
    a: "No. As of December 30, 2026, Qwen-Image-3.5 is a hosted commercial API available through Alibaba Cloud Model Studio and launch partners such as fal.ai. The latest open-weight image releases under Alibaba's Qwen Hugging Face organization remain Qwen-Image-2.1 and Qwen-Image-2.1-Turbo."
  - q: "How does Alibaba Cloud meter 1K versus 2K pricing on qwen-image-3.5?"
    a: "Billing splits on output pixel area (width × height): outputs at or below 2,250,000 pixels bill at the 1K tier ($0.012 International / $0.011307 Global), and larger outputs up to 2048×2048 bill at the 2K tier ($0.024 International / $0.022613 Global), plus per-input-image fees on every reference image."
---

Alibaba released **Qwen-Image-3.5** (`qwen-image-3.5`) on December 30, 2026 via its [official launch post](https://qwen.ai/blog?id=qwen-image-3.5), Alibaba Cloud Model Studio, and partner host [fal.ai](https://fal.ai/models/alibaba/qwen-image-3.5/text-to-image). The release unifies [text-to-image](/glossary/text-to-image) generation, 10-image reference fusion, native four-channel RGBA transparency, and long-horizon iterative editing behind one endpoint—at 68% to 70% lower per-output prices than `qwen-image-3.0-pro`. Reading Alibaba Cloud's December 30 API reference and billing sheet exposes three constraints that reshape pipeline design and budgets.

## Unified endpoint specs, defaults, and API constraints

Model Studio serves `qwen-image-3.5` across six regions—Singapore, US (Virginia), Beijing, Hong Kong, Frankfurt, and Tokyo—returning `1` to `6` images per request (`n=1` for `b64_json`) across `512x512` to `2048x2048` pixel areas (`1:8` to `8:1` aspect ratio). Reference inputs return to **1 to 10 images** (up from 1 to 3 on the 3.0 series), capped at `10 MB`, `8000 px` per side, and `10:1` aspect ratio. A 10-image trial quota (combining inputs and outputs, valid 90 days) applies only in Singapore.

Three parameter rules in the [API reference](https://www.alibabacloud.com/help/en/model-studio/qwen-image-generation-and-editing-api-reference) alter migration behavior:

- **`consistent_edit` and `force_rgba` are mutually exclusive:** Iterative pixel-locking (`consistent_edit: true`) cannot run with native alpha output (`force_rgba: true`). Alibaba instructs iterative callers to pass RGB inputs and avoid requesting transparent backgrounds in prompts; with multiple references under `consistent_edit: true`, the model uses the first image after prompt rewriting as the base.
- **No `negative_prompt`:** Negative prompts remain restricted to the Qwen-Image 3.0 series.
- **Higher-latency defaults:** `prompt_extend` defaults to `true`, `prompt_extend_mode` flips from `direct` (3.0/2.1 default) to `agent` (now supported for both generation and editing), and `enable_thinking` defaults to `true`—increasing generation latency unless disabled.

## Pricing math: cheap generation, input-heavy multi-reference edits

Alibaba Cloud bills every input image plus every successfully returned output image (failed outputs are not billed), splitting 1K and 2K tiers at **`2,250,000` output pixels**:

| Model & Tier (Dec 30, 2026) | Input | 1K Output | 2K Output | 10-Ref 1K Call | 100-Round 1K (1 Ref/Step) |
| --- | ---: | ---: | ---: | ---: | ---: |
| `qwen-image-3.5` (Intl / fal.ai) | $0.008 | $0.012 | $0.024 | $0.092 | $2.00 |
| `qwen-image-3.5` (Global, 6 regions) | $0.007067 | $0.011307 | $0.022613 | $0.081977 | $1.84 |
| `qwen-image-3.0-pro` (Intl) | $0.003 | $0.040 | $0.075 | N/A (max 3) | $4.30 |
| `qwen-image-3.0` (Intl) | $0.003 | $0.030 | $0.030 | N/A (max 3) | $3.30 |

Output fees fall **70.0% at 1K** and **68.0% at 2K** versus `qwen-image-3.0-pro`, cutting bills on pure generation and single-image edits. Because input charges jumped **2.67×** (`$0.008` vs. `$0.003`), however, input images drive **87.0% of a 10-reference 1K call** (`$0.080` of `$0.092`). A 100-round 1K edit chain passing one evolving base image per turn costs **$2.00** International (`$3.20` at 2K); re-attaching a 10-image brand pack every round pushes that chain to **$9.20**.

## No open weights and OpenAI-compatible SDK pitfalls

Checking Alibaba's `Qwen` organization on Hugging Face on December 30 confirms `qwen-image-3.5` ships hosted-only; downloadable [open-weights](/glossary/open-weights) checkpoints stop at `Qwen/Qwen-Image-2.1` (September 2026) and `Qwen-Image-2.1-Turbo` (October 2026). Teams needing self-hosting or custom LoRAs stay on 2.1 or local alternatives in our [AI image generators guide](/guides/comparisons/best-ai-image-generators-2026).

Model Studio's OpenAI-compatible endpoint (`/compatible-mode/v1/images/generations`) also enforces three deviations from standard OpenAI Images clients: it is synchronous and non-streaming (batch runs need DashScope's async `task_id` endpoint); edits route through `/images/generations` with `image` rather than `/images/edits` (no multipart uploads or masks); and the OpenAI Python SDK requires nesting `image`, `seed`, `prompt_extend`, `prompt_extend_mode`, `enable_thinking`, `consistent_edit`, `force_rgba`, and `watermark` inside `extra_body`, with `x` (`1024x1024`) instead of DashScope's asterisk separator.

## Pipeline rules before migrating off Qwen-Image 3.0 or 2.1

Split workflows that need both iterative stability and transparency: finish multi-round RGB edits under `consistent_edit: true`, then run a final `force_rgba: true` pass (or dedicated alpha matting) for transparent PNG exports. Remove `negative_prompt` from migrated 3.0 payloads, test `enable_thinking: false` when interactive latency matters, and feed one evolving base image—not a repeated 10-image reference list—inside long edit chains to keep input billing predictable.
