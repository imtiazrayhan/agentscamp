---
title: "Google Releases Gemini Decision 2 with Multimodal 256K Scoring"
description: "Google launches Gemini Decision 2 ($0.10/1M input, $0 output) scoring up to 1,000 multimodal questions in 120–170 ms across a 262K context window."
kind: "update"
category: "models"
date: "2026-12-16"
author: "Imtiaz Rayhan"
topics:
  - "ai-agents-systems"
  - "llm-app-dev"
  - "multimodal-ai"
  - "rag-retrieval"
audience:
  - "developers"
  - "ai-engineers"
tags:
  - "google"
  - "gemini-decision-2"
  - "decision-models"
  - "model-routing"
  - "multimodal"
summary: "Google DeepMind released Gemini Decision 2 (gemini-decision-2) on December 15, 2026 across Google AI Studio, Google Cloud Preview, Vercel AI Gateway, and OpenRouter. It ties for first on the Artificial Analysis Decision Index (79, up 13 points) at 120–170 ms latency, pricing at $0.10 per 1M input tokens with $0 output fees."
keyTakeaways:
  - "Gemini Decision 2 ties for first place on the Artificial Analysis Decision Index with a score of 79 (+13 points over Gemini Decision 1) while cutting end-to-end API latency to 120–170 ms."
  - "A single prefill pass evaluates 1 to 1,000 typed questions (noul boolean, choice, or ordered score with up to 255 options/levels) against shared text, JSON, image, audio, video, or PDF inputs up to 262,144 tokens."
  - "Pricing holds at $0.10 per 1M input tokens and $0 for output tokens—billing shared input once per request regardless of question count—with a free prototyping tier in Google AI Studio."
  - "Upgrading from Gemini Decision 1 requires threshold recalibration: noul probabilities are now unclipped across (0, 1) and score confidence measures probability clustering around the expected score."
  - "Google Cloud Preview omits single-region endpoints, data residency commitments, CMEK, ITAR/IL5, context caching, and batch inference—and caches derived multimodal tokens in memory for up to 24 hours with no disableCache override."
sources:
  - title: "Gemini Decision 2: A frontier decision model"
    url: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-decision-2/"
    publisher: "Google DeepMind"
  - title: "Decisions API overview"
    url: "https://docs.cloud.google.com/gemini/platform/models/capabilities/decisions"
    publisher: "Google Cloud"
  - title: "Gemini Decision 2 model specifications"
    url: "https://docs.cloud.google.com/gemini/platform/models/gemini/decision"
    publisher: "Google Cloud"
  - title: "Gemini Decision 2 now available on AI Gateway"
    url: "https://vercel.com/changelog/gemini-decision-2-now-available-on-ai-gateway"
    publisher: "Vercel"
related:
  - "tool:gemini"
  - "guide:production-model-routing"
  - "guide:structured-output-2026"
  - "guide:multimodal-rag-images-pdfs"
  - "glossary:model-routing"
  - "news:2026-12-14-cloudflare-clef-2-open-weight-decision-model"
faq:
  - q: "How is Gemini Decision 2 priced when evaluating multiple questions?"
    a: "Gemini Decision 2 costs $0.10 per 1M input tokens and $0 for output tokens, with a free prototyping tier in Google AI Studio. Input billing counts the shared context once per request plus the text of all questions (up to 1,000 questions within 262,144 total input tokens), with zero generated or thinking output tokens."
  - q: "Do developers need to change code or thresholds when migrating from Gemini Decision 1?"
    a: "The request schema is unchanged—switch the model ID to gemini-decision-2—but probability distributions changed. Boolean noul scores now span the full unclipped (0, 1) range and score confidence reflects how tightly probability mass clusters around the expected score, so existing production cutoffs must be recalibrated on labeled eval data."
  - q: "Does Gemini Decision 2 support zero data retention on Google Cloud?"
    a: "Only for text-only requests. During Preview on Google Cloud, derived image and audio tokens from multimodal inputs are cached in memory per project for up to 24 hours, and cacheConfig.disableCache does not disable it; Google explicitly advises against multimodal Decisions API calls when zero data retention is required."
---

Google DeepMind released **Gemini Decision 2** (`gemini-decision-2`) on December 15, 2026 across Google AI Studio, Google Cloud (`global`, `us`, and `eu` endpoints in Preview), Vercel AI Gateway, and OpenRouter. Following more than 30 billion decisions scored through the [Gemini](/tools/gemini) Decisions API since its launch last month, the second-generation model gains 13 points on the Artificial Analysis Decision Index while cutting end-to-end API latency to **120–170 ms** at unchanged pricing.

## What changed

Unlike generative models that autoregressively emit JSON strings for classification or [structured outputs](/guides/concepts/structured-output-2026), `gemini-decision-2` executes a single prefill pass over a shared payload and returns calibrated probability distributions with zero generated output tokens. Key upgrades over Gemini Decision 1 include:

- **Higher accuracy across long context and modalities:** Gemini Decision 2 ties for first on the Artificial Analysis Decision Index with a score of **79** (+13 points). Google reports the steepest gains on multi-step reasoning, 256K long-context evaluation, rubric scoring, multilingual understanding, and native multimodal judgment (`AA-Omniscience-Decision` and `MMLU-Pro`).
- **Native five-modality scoring:** A single request accepts text, serialized JSON, images (`png`, `jpeg`, `webp`, `heic`, `heif`), audio (`wav`, `mp3`, `flac`, `ogg`, `webm`, `pcm`, and more), video (`mp4`, `webm`, `mov`, etc.), and PDFs (`application/pdf`)—letting teams grade customer support audio directly without a separate speech-to-text pass or inspect video frames and multi-page contracts in one call.
- **Unclipped calibration and clustering confidence:** Requests still accept 1 to 1,000 named questions across three types—`noul` (boolean), `choice` (2–255 mutually exclusive options, sorted in UTF-8 byte order), and `score` (2–255 ordered 0-indexed rubric levels)—but `noul` probabilities now span the full `(0, 1)` range and `score` `confidence` measures how tightly probability mass clusters around the expected value.

## Key specs, pricing, and limits

| Specification | Gemini Decision 2 (`gemini-decision-2`) |
| --- | --- |
| Input token limit | 262,144 tokens (shared input + all questions) |
| Output token limit | 0 (no text generation or thinking tokens) |
| Questions per request | 1 to 1,000 (`noul`, `choice`, `score`) |
| Pricing | $0.10 / 1M input tokens; $0 output (free tier in AI Studio) |
| Typical API latency | 120–170 ms end-to-end |
| Visual resolution controls | `low`, `medium`, `high` (images/video/PDF); `ultra_high` (images) |
| Supported endpoints | Dedicated Decisions API only (`v1` / `v1beta1`); rejects `generateContent` and `chat/completions` |

On Google Cloud, `gemini-decision-2` supports Standard PayGo, Priority PayGo (via `X-Vertex-AI-LLM-Shared-Request-Type: priority`), VPC Service Controls (inline base64 or `gs://` URIs only—no HTTP/HTTPS media URLs), and Cloud Logging Data Access audit logs. Third-party integrations are live at launch on [Vercel AI Gateway](https://vercel.com/changelog/gemini-decision-2-now-available-on-ai-gateway) (`google/gemini-decision-2` via AI SDK `7.0.128+` `experimental_decide`), OpenRouter, LangChain, LiteLLM, Pydantic AI, Pipecat, LiveKit, and OpenCode.

## Preview caveats and migration

Switching from `gemini-decision-1` requires changing only the model identifier, plus re-tuning decision cutoffs for the updated `noul` and `score` calibration. Teams evaluating Google Cloud Preview should check four explicit constraints in the [Decisions API documentation](https://docs.cloud.google.com/gemini/platform/models/capabilities/decisions):

- **No multimodal zero data retention:** Derived image and audio tokens stay cached in memory (project-scoped) for up to 24 hours, and `cacheConfig.disableCache` does not turn that cache off during Preview.
- **No data residency or CMEK:** Even on the `us` and `eu` multi-region endpoints with Priority PayGo, Google offers no data residency commitment, single-region routing, CMEK, or ITAR/IL5 support in Preview.
- **No batch or caching primitives:** Context caching, batch inference, Provisioned Throughput, tuning, and tool calling are unsupported.

## Why it matters for builders

At **$0.10 per 1M input tokens** billed once across up to 1,000 shared-input questions, running 100 compliance or [model routing](/guides/concepts/production-model-routing) checks over a 20K-token PDF or agent transcript costs roughly **$0.002 per document** in 120–170 ms—and handles audio, video, and PDFs natively, where [Cloudflare's Clef 2](/news/2026-12-14-cloudflare-clef-2-open-weight-decision-model) ($0.24/1M input on Workers AI, 64K context) excludes audio/video and NVIDIA's new Nemotron 3.5 Decision 8B is text-only. Still, the Preview compliance gaps are binding: regulated workloads needing strict EU data residency, CMEK, or multimodal zero data retention cannot ship `gemini-decision-2` to production yet, and existing Decision 1 pipelines must re-run threshold calibration before flipping the model ID so unclipped probabilities do not silently shift block or escalation rates.
