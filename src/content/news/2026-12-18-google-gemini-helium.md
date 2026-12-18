---
title: "Google Releases Gemini Helium at the Same Price as Gemini 4 Hydrogen"
description: "Gemini Helium ships in the Gemini API at $1.50/$7.50 per million tokens with a 1M context, and Google claims 20-30% lower coding costs than Hydrogen."
kind: "update"
category: "models"
date: "2026-12-18"
author: "Imtiaz Rayhan"
topics:
  - "llm-app-dev"
  - "ai-agents-systems"
audience:
  - "developers"
  - "ai-engineers"
tags:
  - "gemini"
  - "gemini-helium"
  - "google"
  - "model-release"
  - "api-pricing"
summary: "Google released Gemini Helium (gemini-helium) on December 18, 2026, across the Gemini API, AI Studio, Antigravity, and the Gemini app. It keeps Gemini 4 Hydrogen's $1.50/$7.50 per-million-token price and 1M-token context, and Google's internal tests put coding costs 20-30% lower at medium thinking."
keyTakeaways:
  - "The API model code is gemini-helium, listed as stable, with a 1,048,576-token context window shared by input and output and 65,536 output tokens per request by default."
  - "Standard pricing is $1.50 per million input tokens and $7.50 per million output tokens, thinking included, the same list price as Gemini 4 Hydrogen. Batch and Flex halve both rates."
  - "Google says Helium matches Hydrogen's top intelligence score at default thinking while using over 40% fewer output tokens, based on its own evaluations."
  - "Helium takes text, image, video, audio, and document input but outputs text only, with no image or audio generation and no Live API."
  - "Gemini 4 Hydrogen has no announced shutdown date, so existing integrations keep working while you test."
sources:
  - title: "Introducing Gemini Helium"
    url: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/"
    publisher: "Google"
  - title: "Gemini Helium model page"
    url: "https://aistudio.google.com/docs/models/gemini-helium"
    publisher: "Google AI Studio"
  - title: "Gemini Developer API pricing"
    url: "https://aistudio.google.com/docs/pricing"
    publisher: "Google AI Studio"
  - title: "Gemini API deprecations"
    url: "https://aistudio.google.com/docs/deprecations"
    publisher: "Google AI Studio"
  - title: "Go agentic across robotics domains with Gemini Helium and Google Antigravity"
    url: "https://developers.googleblog.com/go-agentic-across-robotics-domains-with-gemini-helium-and-google-antigravity/"
    publisher: "Google for Developers"
related:
  - "tool:gemini"
  - "news:2026-12-15-google-gemini-agent-and-gemini-4-live"
faq:
  - q: "Is Gemini Helium more expensive than Gemini 4 Hydrogen?"
    a: "No. The list prices are identical: $1.50 per million input tokens and $7.50 per million output tokens on the Standard tier. Any savings come from using fewer tokens per task, which Google measured in its own tests."
  - q: "Do I have to migrate off Gemini 4 Hydrogen now?"
    a: "No. Google's deprecations page lists no shutdown date for gemini-4-hydrogen. Google does point new projects to Helium and publishes migration guidance."
  - q: "Can Gemini Helium generate images or audio?"
    a: "No. It accepts text, images, video, audio, and documents but returns text only. Image generation, audio generation, and the Live API are not supported."
---

Google released Gemini Helium on December 18, 2026, and is rolling it out globally across its developer, enterprise, and consumer products. Google positions it for high-volume workloads, parallel subagents, and complex everyday tasks, and compares it directly with Gemini 4 Hydrogen.

## What changed

Helium's headline claim is efficiency at the same price. Google says that at its default thinking setting, Helium matches Hydrogen's top intelligence score while using over 40% fewer output tokens. In Google's live internal coding tests, estimated costs fell 20% to 30% at medium thinking, coding turns finished up to twice as fast at the highest thinking level, and developers canceled or reverted its changes 40% less often.

Google also published third-party and internal results against Hydrogen, including 18.9% versus 13.5% on SWE-sweep using the Antigravity CLI harness with parallel subagents, and 86.8% versus 58.5% on the GraphWalks long-context test (256K to 1M tokens). On Gray Swan's indirect prompt injection benchmark, 1.3% of attacks succeeded against Helium, compared with 3.7% against Hydrogen.

## Key specs and pricing

- **Model code:** `gemini-helium`, listed as stable.
- **Context:** 1,048,576 tokens, shared between input and output. Output defaults to 65,536 tokens per request.
- **Modalities:** text, image, video, audio, and documents (PDF, Office, OpenDocument) in; text out.
- **Thinking levels:** minimal, low, medium, high, and xhigh. Google reintroduced the minimal level for API users.
- **Tools:** function calling, structured outputs, code execution, computer use, file search, URL context, and grounding with Google Search and Google Maps.
- **Standard price:** $1.50 per million input tokens and $7.50 per million output tokens, thinking tokens included. Batch and Flex cost $0.75 and $3.75, and Priority costs $2.70 and $13.50.

These are the same list prices as Gemini 4 Hydrogen. A free tier is available on Standard, where Google may use your content to improve its products.

## Availability and migration

Helium is live in the Gemini API, Google AI Studio, and [Google Antigravity](/tools/antigravity). In the [Gemini app](/tools/gemini) it is available to all users. Free users get it through automatic model selection when it fits the prompt. It is the default model for the [new Gemini agent](/news/2026-12-15-google-gemini-agent-and-gemini-4-live) and powers AI Mode in Search for Google AI Pro and Ultra subscribers. Google's announcement does not mention Vertex AI.

Gemini 4 Hydrogen stays available with no announced shutdown date, and Google points new projects to Helium.

## Why it matters for builders

Because the price per token did not change, Helium saves money only if it actually uses fewer tokens on your workload. Output tokens cost five times as much as input tokens here, and thinking is billed as output. That makes output and thinking volume the number to watch. If Google's 40% figure holds for your traffic, an agent loop that produced 1 million output tokens on Hydrogen ($7.50) would cost about $4.50 on Helium.

Treat that as a hypothesis to test, not a budget line. Every efficiency number above comes from Google's own evaluations. Run your eval set on both model IDs, log output and thinking tokens per task, and switch only where the token count actually drops. Hydrogen has no shutdown date, so you can take a week to measure.

Skip Helium for anything that needs image or audio output or a realtime voice session. It returns text only and does not support the Live API.
