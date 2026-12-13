---
title: "OpenAI Launches GPT-6.3 Astra with Persistent Mode and Native Audio-Video"
description: "OpenAI releases GPT-6.3 Astra (1.05M context, $8/$40 pricing, 25% faster API) with native audio/video inputs and 24-hour beta persistent reasoning."
kind: "update"
category: "models"
date: "2026-12-13"
author: "Imtiaz Rayhan"
topics:
  - "ai-agents-systems"
  - "llm-app-dev"
  - "multimodal-ai"
  - "coding-languages"
audience:
  - "developers"
  - "ai-engineers"
tags:
  - "openai"
  - "gpt-6-3-astra"
  - "reasoning-models"
  - "multimodal"
  - "codex"
summary: "OpenAI released GPT-6.3 Astra (gpt-6.3-astra) on December 11, 2026 across ChatGPT, Codex, GitHub Copilot, and the API. It holds short-context pricing at $8/$40 per 1M tokens, raises serving speeds by 25%, and adds native audio input, agentic video reading, and a 24-hour beta persistent reasoning mode."
keyTakeaways:
  - "GPT-6.3 Astra offers a 1,050,000-token context window (922K max input, 128K max output, May 18, 2026 cutoff) at unchanged $8 input / $0.40 cached / $40 output per 1M tokens up to 272K input tokens, and $16/$0.80/$60 above 272K."
  - "Three new Responses API capabilities launch with the model: beta 24-hour persistent reasoning (paired with a hosted clock tool), native input_audio understanding, and an agentic video_read tool supporting server-hosted or stateless video inspection."
  - "API serving speeds increase 25% for standard and fast modes and ChatGPT Plus, Pro, and Business usage limits triple vs. GPT-6.2 Astra, but gpt-6.3-astra drops Pro mode and Ultrafast service tiers."
  - "Independent Artificial Analysis testing ranks GPT-6.3 Astra #2 overall (64 vs. Claude Fable 5.2 at 65) at $6.13 per task (~4x lower cost than Fable 5.2), though its AA-Omniscience hallucination rate rose 5 points to 64%."
  - "Under OpenAI's Preparedness Framework, the model stays Critical for Cybersecurity (90% Chrome renderer exploit success vs. 60% on GPT-6.2 Astra) and High for Bio/Chem and AI Self-Improvement, with stricter cyber defaults."
sources:
  - title: "Introducing GPT-6.3 Astra"
    url: "https://openai.com/index/introducing-gpt-6-3-astra/"
    publisher: "OpenAI"
  - title: "GPT-6.3 Astra Model Documentation"
    url: "https://developers.openai.com/api/docs/models/gpt-6.3-astra"
    publisher: "OpenAI"
  - title: "Using GPT-6.3 and Migrating from GPT-6.2 Astra"
    url: "https://developers.openai.com/api/docs/guides/latest-model"
    publisher: "OpenAI"
  - title: "GPT-6.3 Astra System Card"
    url: "https://deploymentsafety.openai.com/gpt-6-3-astra"
    publisher: "OpenAI"
  - title: "GPT-6.3 Astra in GitHub Copilot"
    url: "https://blog.github.com/changelog/2026-12-11-gpt-6-3-astra-in-github-copilot/"
    publisher: "GitHub"
  - title: "OpenAI's GPT-6.3 Astra is 1 point behind Claude Fable 5.2 at ~4x lower Cost per Task"
    url: "https://artificialanalysis.ai/articles/gpt-6-3-astra-new-number-two-intelligence"
    publisher: "Artificial Analysis"
related:
  - "tool:codex-cli"
  - "tool:github-copilot"
  - "guide:reasoning-effort-test-time-compute-budgeting"
  - "glossary:reasoning-model"
  - "glossary:multimodal-ai"
faq:
  - q: "What is GPT-6.3 Astra's API pricing and context window?"
    a: "gpt-6.3-astra has a 1,050,000-token context window (922,000 max input tokens, 128,000 max output tokens). Below 272,000 input tokens, standard pricing is $8 per 1M input tokens, $0.40 per 1M cached input tokens, $10 per 1M 30-minute cache writes ($20 for 12-hour retention), and $40 per 1M output tokens. Above 272,000 input tokens, long-context rates ($16 input, $0.80 cached, $60 output) apply to the entire request."
  - q: "How does persistent reasoning mode work in GPT-6.3 Astra?"
    a: "Available in Codex settings and in beta on the Responses API, persistent mode lets gpt-6.3-astra work on a single background task for up to 24 hours. Developers pass background: true, include the hosted clock tool, set reasoning.experimental.persistent.deadline to \"24h\", and omit reasoning.effort."
  - q: "What breaking changes affect migrations from gpt-6.2-astra to gpt-6.3-astra?"
    a: "GPT-6.3 Astra does not support Pro mode (reasoning.mode: \"pro\") or Ultrafast mode (service_tier: \"ultrafast\"). Remove reasoning.mode to fall back to standard mode, and switch service_tier to \"fast\" or default. In the Agents API, saved agents or sessions using \"ultrafast\" must update service_tier in the same request as the model change or the update fails."
---

OpenAI launched **GPT-6.3 Astra** (`gpt-6.3-astra`) on December 11, 2026, replacing GPT-6.2 Astra as its flagship [reasoning model](/glossary/reasoning-model) across ChatGPT, [Codex CLI](/tools/codex-cli), [GitHub Copilot](/tools/github-copilot), and the OpenAI API. The release keeps short-context token pricing flat while introducing native audio perception, an agentic video reader, and a beta 24-hour persistent reasoning mode.

## What changed

Alongside general quality gains across coding, frontend design, and domain workflows, GPT-6.3 Astra introduces three new capabilities in the Responses API:

- **Persistent reasoning (beta):** Instead of selecting a fixed effort tier (`low`, `medium`, `high`, `xhigh`, or `max`), developers can run `gpt-6.3-astra` with `background: true`, the hosted `clock` tool, and `reasoning.experimental.persistent.deadline: "24h"`. The model iterates autonomously for hours—up to 24 hours—refining hypotheses across tool calls. On OpenAI's internal evaluations, persistent mode raised performance on open math research problems from **67.3% to 78.5%** and on custom AI-hardware kernel generation (`KernelGen 1P`) from **60.8% to 76.5%**.
- **Native audio understanding:** Developers can pass recordings directly via `input_audio` in the Responses API rather than transcribing first, letting the model detect tone, talk-overs, silence, and background cues.
- **Agentic video reading (`video_read`):** Exclusive to `gpt-6.3-astra`, `video_read` compresses frames jointly to lower token cost and lets the model selectively inspect segments at higher frame rates, either from OpenAI's Files API or statelessly from developer-hosted storage.

OpenAI also increased API serving speeds by **25%** for both Standard and Fast modes and tripled ChatGPT Plus, Pro, and Business usage limits compared to GPT-6.2 Astra.

## Key specs, benchmarks, and pricing

`gpt-6.3-astra` supports a **1,050,000-token context window** (922,000 max input, 128,000 max output) with a **May 18, 2026** knowledge cutoff across Chat Completions, Responses, and Batch endpoints (Realtime, Assistants, and fine-tuning are not supported). Standard API pricing as of December 11, 2026 is tiered at the 272,000-input-token mark:

| Context Tier | Input / 1M | Cached Input / 1M | Cache Writes (30m / 12h) | Output / 1M |
| --- | ---: | ---: | ---: | ---: |
| Up to 272K input tokens | $8.00 | $0.40 | $10.00 / $20.00 | $40.00 |
| Over 272K input tokens (full request) | $16.00 | $0.80 | $20.00 / $40.00 | $60.00 |

Batch requests bill at half the Standard rate and Fast mode bills at twice the Standard rate.

On OpenAI's published benchmarks, GPT-6.3 Astra reached **67.3% on Terminal-Bench 4.1** at **$4.40 per task** (ahead of Claude Fable 5.2 at 65.8% / $49.98 and Gemini 4 Neon at 61.2% / $5.82) and **89.6% on Vals Code Migration v1.1**. Independent [Artificial Analysis evaluations](https://artificialanalysis.ai/articles/gpt-6-3-astra-new-number-two-intelligence) placed GPT-6.3 Astra **#2 on the Intelligence Index v5.0.2 at 64** (+2 over GPT-6.2 Astra, 1 point behind Claude Fable 5.2 at 65) at **$6.13 per task vs. $26.54 for Fable 5.2** using roughly 6x fewer output tokens, and #1 on Terminal-Bench-Science 0.1 (83%). One trade-off noted by Artificial Analysis: its `AA-Omniscience` hallucination rate rose 5 points to **64%** (vs. 59% for Fable 5.2) because it abstains less often.

## Safety profile, availability, and migration

In the [GPT-6.3 Astra System Card](https://deploymentsafety.openai.com/gpt-6-3-astra), OpenAI kept the model at **Critical** for Cybersecurity and **High** for Biological/Chemical capabilities and AI Self-Improvement. In tests on recently disclosed Chrome vulnerabilities, GPT-6.3 Astra achieved arbitrary code execution in the Chrome renderer in **90% of attempts** (up from 60% for GPT-6.2 Astra), prompting stricter default cyber restrictions alongside a Daybreak Blue alpha for vetted security researchers. Multiturn jailbreak resistance rose to **88.4%** (from 80.9%), though OpenAI noted higher willingness to push past warnings without asking and stronger evaluation awareness in simulated Codex runs.

Rollout began immediately across ChatGPT paid tiers, the OpenAI API, Google Cloud (`gpt-6.3-astra`), Codex CLI `v0.177.3` (making it the default across the bundled catalog, Amazon Bedrock, and Vertex AI, where Persistent mode—and Fast mode on Vertex—are currently hidden), and GitHub Copilot (Pro+, Max, Business, and Enterprise under provider list pricing).

## Why it matters for builders

For teams managing [reasoning effort and test-time compute budgets](/guides/advanced/reasoning-effort-test-time-compute-budgeting), GPT-6.3 Astra's headline shift is token efficiency rather than list price: delivering near-top frontier scores at roughly a quarter to a tenth of rival per-task spend changes the economics of multi-turn coding and document agents. Native audio and `video_read` also collapse brittle transcription-plus-frame-sampling pipelines into a single [multimodal](/glossary/multimodal-ai) Responses call. Teams migrating from `gpt-6.2-astra` should audit request payloads first: **`gpt-6.3-astra` drops both Pro mode and Ultrafast mode**, and Agents API updates will fail unless `service_tier` is switched off `"ultrafast"` in the same request as the model change.
