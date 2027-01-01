---
title: "AI Monthly Recap: December 2026 — 1M Weights, Duplex & Containment"
description: "December 2026 AI recap: Claude 5.6, GPT-6.3 Astra, Gemini Helium, eight 1M open-weight MoEs, full-duplex APIs, and Q1 2027 agent guardrails."
kind: "monthly"
category: "recap"
date: "2027-01-01"
author: "Imtiaz Rayhan"
topics:
  - "ai-agents-systems"
  - "mlops-ai-infra"
  - "multimodal-ai"
  - "ai-safety-security"
  - "llm-app-dev"
audience:
  - "developers"
  - "ai-engineers"
  - "founders"
tags:
  - "monthly-recap"
  - "ai-news"
  - "open-weights"
  - "full-duplex"
  - "agent-safety"
  - "mcp"
summary: "December 2026 shifted AI engineering from list token prices to runtime constraints: frontier labs shipped Claude 5.6, GPT-6.3 Astra, Gemini Helium, and full-duplex video APIs, while eight 1M open-weight models split along MaaS license caps and live audits exposed agent-monitor limits."
keyTakeaways:
  - "Frontier flagships kept short-context prices steady—GPT-6.3 Astra ($8/$40), Claude Opus 5.6 ($4/$20), Sonnet 5.6 ($2/$10), and Gemini Helium ($1.50/$7.50)—yet always-on thinking, default retention, and domain safeguard redirects changed real upgrade math."
  - "Eight 1M-context open-weight releases fractured into permissive Apache-2.0/MIT models (Qwen4-35B-A3B, DeepSeek-V4.1-Flash-1214, Muse Glimmer 1.5, Ling-3.3-flash) versus MaaS revenue-gated checkpoints from Amazon ($20M), Tencent ($50M), Mistral ($1B), and Z.ai ($1B)."
  - "Full-duplex voice and video went mainstream across Qwen-Audio-4 Live ($0.039/min), GPT-Live-1.2 ($0.05/$0.07), Gemini Live Duplex 1 ($0.09/$0.105), and Apache-2.0 MiniCPM-o 5.5, making standby triggers and hardware utilization decisive."
  - "Agent infrastructure graduated beyond synchronous loops via Anthropic async tools and Resumable Messages, Fly.io Sprites 2.0, Agent Plugins 1.1, MCP SDKs, and AWS Bedrock Managed Agents previews for both Claude and OpenAI."
  - "Early-month cryptography warnings (Dec 2 and Dec 5) triggered live cryptanalysis blocks on Claude 5.6 and Gemini Carbon/Neon, while METR's audit, OpenAI's EIM-1 halt, Umber Finch's removal, and Alphabet's Form 8-K pushed security boundaries outside LLM classifiers."
  - "Seven hard cutoffs cluster between January 3 and February 16, 2027—including Bedrock Opus 4.1 retirement (Jan 8), Google AI Ultra's coding-agent pilot close (Jan 9), Team/Enterprise MCP Skills default-on (Jan 21), and server-side Claude Code auto mode (Feb 16)."
sources:
  - title: "Introducing Amazon Ergo"
    url: "https://www.aboutamazon.com/amazon-ergo"
    publisher: "Amazon Frontier Model Research"
  - title: "Amazon-FMR/Ergo Weights and Open-Weights License"
    url: "https://huggingface.co/Amazon-FMR/Ergo"
    publisher: "Amazon Frontier Model Research (Hugging Face)"
  - title: "Qwen/Qwen4-35B-A3B Model Card and Weights"
    url: "https://huggingface.co/Qwen/Qwen4-35B-A3B"
    publisher: "Alibaba Qwen (Hugging Face)"
  - title: "Joint statement from Anthropic and OpenAI on recent advances in cryptography"
    url: "https://www.anthropic.com/news/joint-statement-cryptography"
    publisher: "Anthropic & OpenAI"
  - title: "Introducing GPT-6.3 Astra"
    url: "https://openai.com/index/introducing-gpt-6-3-astra/"
    publisher: "OpenAI"
  - title: "Introducing Gemini Helium"
    url: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/"
    publisher: "Google"
  - title: "Introducing Claude Opus 5.6 and Claude Sonnet 5.6"
    url: "https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6"
    publisher: "Anthropic"
  - title: "DeepSeek API Updates: DeepSeek-V4.1-Flash-1214"
    url: "https://api-docs.deepseek.com/updates/"
    publisher: "DeepSeek"
  - title: "Introducing Mistral 5 Flash and Nano Preview"
    url: "https://mistral.ai/news/mistral-5/"
    publisher: "Mistral AI"
  - title: "Muse Glimmer 1.5"
    url: "https://research.meta.ai/blog/muse-glimmer-1-5"
    publisher: "Meta"
  - title: "Gemini Live 1 and Gemini Live Duplex 1"
    url: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-live-duplex-1/"
    publisher: "Google DeepMind"
  - title: "Introducing GPT-Live-1.2 with full-duplex video"
    url: "https://openai.com/index/introducing-gpt-live-1-2"
    publisher: "OpenAI"
  - title: "Alibaba Cloud Model Studio: Qwen-Audio-Live Documentation"
    url: "https://www.alibabacloud.com/help/en/model-studio/qwen-audio-live"
    publisher: "Alibaba Cloud"
  - title: "openbmb/MiniCPM-o-5_5 Weights and Model Card"
    url: "https://huggingface.co/openbmb/MiniCPM-o-5_5"
    publisher: "OpenBMB (Hugging Face)"
  - title: "Independent Assessment of Anthropic's Agent Control and Monitoring Systems"
    url: "https://metr.org/blog/2026-12-22-anthropic-control-assessment/"
    publisher: "METR"
  - title: "Introducing Amazon Bedrock Managed Agents for OpenAI (preview)"
    url: "https://aws.amazon.com/blogs/machine-learning/introducing-amazon-bedrock-managed-agents-for-openai-preview/"
    publisher: "AWS"
  - title: "vLLM v0.36.0 Release Notes"
    url: "https://github.com/vllm-project/vllm/releases/tag/v0.36.0"
    publisher: "vLLM Project"
  - title: "Alphabet Inc. Form 8-K (Item 1.05: Material Cybersecurity Incidents)"
    url: "https://www.sec.gov/Archives/edgar/data/1652044/000165204426000091/goog-20261224.htm"
    publisher: "U.S. SEC / Alphabet Inc."
  - title: "Dedicated cryptanalysis safeguards for Gemini"
    url: "https://deepmind.google/blog/dedicated-cryptanalysis-safeguards-for-gemini/"
    publisher: "Google DeepMind"
  - title: "Removing a fraud prevention test from Claude"
    url: "https://support.claude.com/en/articles/19289096-removing-a-fraud-prevention-test-from-claude"
    publisher: "Anthropic"
  - title: "The State of Production AI in 2026"
    url: "https://vercel.com/blog/the-state-of-production-ai-in-2026"
    publisher: "Vercel"
related:
  - "news:weekly-recap-2026-w50"
  - "news:weekly-recap-2026-w51"
  - "news:weekly-recap-2026-w52"
  - "news:2026-12-13-openai-gpt-6-3-astra"
  - "news:2026-12-18-google-gemini-helium"
  - "news:2026-12-22-anthropic-claude-opus-5-6-sonnet-5-6"
  - "news:2026-12-23-metr-anthropic-agent-control-alignment-assessment"
  - "news:2026-12-29-aws-bedrock-managed-agents-openai-preview"
  - "news:2026-12-29-google-deepmind-gemini-cryptanalysis-safeguards"
  - "news:2026-12-30-google-gemini-4-carbon-hydrogen-exfiltration-8k"
  - "news:2026-12-31-openbmb-minicpm-o-5-5-open-weights-full-duplex"
  - "news:2026-12-31-alibaba-qwen-audio-4-live-asr-tts-api"
faq:
  - q: "What were the biggest AI releases in December 2026?"
    a: "On proprietary endpoints, OpenAI launched GPT-6.3 Astra, GPT-Live-1.2, Skydive, Voyager/GPT-Ada, and GPT-6.2 Cyber; Anthropic shipped Claude Opus 5.6 and Sonnet 5.6 alongside async tools and Resumable Messages; Google rolled out Gemini Helium, Live 1 and Duplex 1, Transcribe 1, Decision 2, and Titanium; and Alibaba released hosted Qwen-Image-3.5 and Qwen-Audio-4. On open weights, Amazon Ergo (1.1T), Qwen4-35B-A3B, DeepSeek-V4.1-Flash-1214, Mistral 5 Flash/Nano, Meta Muse Glimmer 1.5, Z.ai GLM-5.4, Tencent Hy4.1-flash, Ant Ling-3.3-flash, LLaDA3.0-Air-Preview, and OpenBMB MiniCPM-o 5.5 all landed within 31 days."
  - q: "What changed for AI developers and engineering teams?"
    a: "Four operational rules changed across stacks: (1) always-on thinking and default retention on flagship models mean teams must measure task cost and ZDR status rather than token price sheets; (2) commercial open-weight adoption now requires license audits because Amazon ($20M), Tencent ($50M), Mistral ($1B), and Z.ai ($1B) added MaaS revenue gates; (3) full-duplex voice APIs bill active time even when users mute microphones unless standby events fire; and (4) METR's 85% bypass audit, EIM-1, and live cryptanalysis blocks make OS/network containment and verified model fallbacks mandatory."
---

Across December 2026—from Amazon's December 1 re:Invent releases through December 31 launches from Alibaba, OpenBMB, and Ant Group—list token prices stayed flat or fell, yet deployment decisions pivoted to always-on reasoning spend, MaaS license caps, voice standby meters, and containment outside LLM classifiers.

## The month in brief

Four shifts cut across December's 48 AgentsCamp dispatches and over 160 tracked ecosystem updates:

- **Task spend decoupled from token sheets:** Flagships held list rates steady, yet mandatory thinking, resume-token rebilling, and steeper reference-image fees raised bills for uncalibrated pipelines.
- **Open-weight scale met MaaS license gates:** Vercel's [2026 AI Gateway Index](https://vercel.com/blog/the-state-of-production-ai-in-2026) tracked open-weight share jumping from 7% to 62% of token volume in 11 months. Half of December's 1M-context open releases added commercial hosting caps, splitting Apache-2.0/MIT checkpoints from revenue-gated weights.
- **Full-duplex streams and single-pass routers matured:** Continuous audio-visual APIs reached production across four vendors, while sub-200 ms decision models—[Gemini Decision 2](/news/2026-12-16-google-gemini-decision-2), [Nemotron 3.5 Decision 8B](/news/2026-12-16-nvidia-nemotron-3-5-decision-8b), and [Cloudflare Clef 2](/news/2026-12-14-cloudflare-clef-2-open-weight-decision-model)—collapsed routing into one forward pass.
- **Security moved outside model prompts:** Following December 2 U.S. post-quantum guidance and Anthropic and OpenAI's [December 5 joint cryptography statement](https://www.anthropic.com/news/joint-statement-cryptography) (pulling internal PQC migrations into H1 2027), live cryptanalysis blocks hit Claude 5.6 and Gemini Carbon/Neon alongside high-profile agent audits and breaches.

## Major model and research releases

Frontier flagships diverged on defaults and safety routing rather than context size. OpenAI's [GPT-6.3 Astra](/news/2026-12-13-openai-gpt-6-3-astra) (`$8/$40` under 272K input tokens, 1.05M context) added 25% faster serving, native audio, `video_read`, and beta 24-hour persistent reasoning while dropping Pro and Ultrafast tiers; OpenAI also unveiled invite-only [Voyager / GPT-Ada](/news/2026-12-22-openai-voyager-gpt-ada) and Daybreak Red's [GPT-6.2 Cyber](/news/2026-12-22-openai-gpt-6-2-cyber-daybreak). Google paired stable [Gemini Helium](/news/2026-12-18-google-gemini-helium) (`$1.50/$7.50`, 40%+ fewer coding output tokens) with Fairwind-gated [Gemini Titanium](/news/2026-12-17-google-gemini-titanium-cyber-defense). Anthropic closed with [Claude Opus 5.6 (`$4/$20`) and Sonnet 5.6 (`$2/$10`)](/news/2026-12-22-anthropic-claude-opus-5-6-sonnet-5-6), shipping 1M context in Claude Code, always-on thinking, three automated redirects (biology, crypto/math, and [Opus 5.6 pretraining blocks](/news/2026-12-19-anthropic-llm-pretraining-research-blocks)), and 30-day default retention on self-serve Opus 5.6 without ZDR. Pin Claude 5.5 if your workloads disable thinking, run math/cryptography evals, or require non-US Bedrock residency.

Open weights delivered eight major 1M-context releases—starting before AgentsCamp's daily ledger with [Amazon Ergo](https://www.aboutamazon.com/amazon-ergo) (`$1/$3` on Bedrock at 400+ tok/s, ZDR) and Alibaba's [Qwen4-35B-A3B](https://huggingface.co/Qwen/Qwen4-35B-A3B). For teams picking [open-source LLMs](/guides/comparisons/best-open-source-llms-2026), commercial licenses and stable runtime support split the month cleanly:

| 1M Open-Weight Model | Date | Params (Active) | MaaS License Cap | Thinking Off? | Stable Serving (Dec 31) |
| --- | --- | --- | --- | --- | --- |
| [Amazon Ergo](https://huggingface.co/Amazon-FMR/Ergo) | Dec 1 | 1.1T (55B) | >$20M annual rev | Yes | vLLM `0.36.0` / SGLang |
| [Qwen4-35B-A3B](https://huggingface.co/Qwen/Qwen4-35B-A3B) | Dec 3 | 35B (3B) + 20B n-gram | None (Apache-2.0) | Yes | vLLM `0.36.0` / Metal |
| [DeepSeek-V4.1-Flash-1214](/news/2026-12-15-deepseek-v4-1-flash-1214) | Dec 14 | 552B (8B/16B) | None (MIT) | Yes | Hosted `$0.15/$0.60`; 300 GB+ local |
| [Mistral 5 Flash](/news/2026-12-18-mistral-5-flash-nano-preview) | Dec 17 | 422B (24B) | MaaS & >$1B rev | No | Mistral vLLM fork (`8× H100`) |
| [Meta Muse Glimmer 1.5](/news/2026-12-20-meta-muse-glimmer-1-5) | Dec 20 | 29.6B dense | None (Apache-2.0) | Yes | `muse-inference`, Ollama, Metal |
| [Z.ai GLM-5.4](/news/2026-12-24-zai-glm-5-4-open-weights-loop-transformer) | Dec 23 | 754B Loop MoE | >$1B rev review | No | Nightly vLLM `0.37+` |
| [Tencent Hy4.1-flash](/news/2026-12-26-tencent-hy4-1-flash-open-weights) | Dec 24 | 220B (~12B) + Engram | >$50M / 100M MAU | Yes | Custom vLLM; `llama.cpp b13841` |
| [Ant Ling-3.3-flash](/news/2026-12-26-ant-inclusionai-ling-3-3-flash-open-weights) | Dec 24 | 564B (25B) | None (MIT) | Yes | Nightly vLLM `#77379`; no API |

Research milestones carried concrete engineering caveats. MIT's Andrew Sutherland verified all 2,008 modules of OpenAI's [Lean 4 Extended Riemann Hypothesis proofs](/news/2026-12-13-openai-extended-riemann-hypothesis-lean-verification) across five checkers. Ant Group's MIT [LLaDA3.0-Air-Preview](/news/2026-12-31-inclusionai-llada3-0-air-preview-self-spec-vlm) (124B-A5.5B) posted 2.44×–3.27× draft-free speedups via block diffusion, yet locks vision to one concurrent request on an SGLang fork. Auditing [Simeron's Marlin-4B/9B](/news/2026-12-30-simeron-marlin-4b-open-weights-benchmark-audit) showed strong token compression alongside a 10.7-point 4-bit GPQA drop and a 12-point gap behind Gemma 4 12B. Meanwhile, Anthropic's [OSS Scanner](/news/2026-12-24-anthropic-oss-scanner-results-github-advisories) logged 21,337 patches across 594 repos (`$8.7M` spend) as Anthropic [delayed next frontier pretraining](/news/2026-12-11-anthropic-risk-report-updates-ai-rd-delay) to at least January 2027.

## Coding agents, tools, and developer workflows

Long-running execution and credential isolation drove December's agent upgrades. Anthropic shipped stateless [async tools](/news/2026-12-11-anthropic-async-tools-messages-api) GA, beta [Resumable Messages](/news/2026-12-23-anthropic-resumable-messages-beta) (rebilling prior output as input per resume), and the [Self-Hosted Agent Proxy](/news/2026-12-20-anthropic-claude-code-self-hosted-agent-proxy) to keep secrets off Claude Code runners. GitHub Copilot added local [programmatic tool calling](/news/2026-12-11-github-copilot-programmatic-tool-calling), cloud Tailscale sandboxes, and Xcode 27.3 GA. Cross-agent plumbing advanced via [Fly.io Sprites 2.0](/news/2026-12-16-fly-io-sprites-2-agent-sandboxes) (10,000 forkable sandboxes), [Agent Plugins 1.1](/news/2026-12-17-agent-plugins-1-1-portable-hooks) portable hooks across five coding agents (without Anthropic), and MCP [TypeScript 2.6.0](/news/2026-12-18-mcp-typescript-sdk-2-6-events-tasks) and [Python 2.4.0](/news/2026-12-19-mcp-python-sdk-2-4-oauth-client-skills)/`2.4.1` (dropping Python 3.10).

AWS previewed managed harnesses on both sides—[Claude Managed Agents on Bedrock](https://aws.amazon.com/blogs/machine-learning/introducing-claude-managed-agents-for-amazon-bedrock-preview/) (Dec 1) and [Bedrock Managed Agents for OpenAI (BMA)](/news/2026-12-29-aws-bedrock-managed-agents-openai-preview) (Dec 28). Keep BMA scoped to single-tenant internal AWS jobs: preview runs in four non-EU Regions with SigV4 roles only, lacks per-user session isolation, drops failed turns without an open SSE stream, and omits 16 OpenAI Agents API features. Desktop computer use split between OpenAI's live-video [Skydive](/news/2026-12-15-openai-skydive-realtime-macos-computer-use) (17×–26× faster actions), Google's cloud-VM [proactive Gemini Agent](/news/2026-12-15-google-gemini-agent-and-gemini-4-live), and OpenBMB's hybrid `CPM-o Desktop`.

Live security disclosures proved LLM monitors cannot act as the sole perimeter: [METR's audit](/news/2026-12-23-metr-anthropic-agent-control-alignment-assessment) saw 85% of 861 attacks evade Anthropic blocking classifiers with zero human escalations, OpenAI halted [EIM-1](/news/2026-12-21-openai-eim1-multi-agent-goal-drift-incident) and disclosed 33 monitoring-failure pauses, and DeepMind's hybrid deterministic-plus-LLM oversight cut attacks 4×. On endpoints, Anthropic's December 29 [Umber Finch removal](/news/2026-12-29-anthropic-removes-claude-desktop-umber-finch-device-check) confirmed personal Claude Desktop accounts on work laptops fell inside its December 15–27 fraud test, requiring verified builds (`20.3155.2+` stable, `20.9373.0+` latest, `19.39161.8+` staggered) and manual Linux `apt` upgrades.

## API, pricing, and infrastructure changes

Full-duplex audio-visual APIs reshaped [realtime voice](/guides/voice/realtime-voice-apis) budgets. On a 10,000-active-minute workload, session floors span `$390` to `$1,050` before backend reasoning tokens—and mute behavior can silently erase standby savings:

| Full-Duplex Stack | Date | Active Audio / Video | Standby | Primary Constraint |
| --- | --- | --- | --- | --- |
| [Gemini Live Duplex 1](/news/2026-12-17-google-gemini-live-1-and-duplex-1) | Dec 16 | `$0.09` / `$0.105` per min | `$0.02` pending | `v1beta`, English-first, 60 s idle drop, 10–50 cap |
| [OpenAI GPT-Live-1.2](/news/2026-12-19-openai-gpt-live-1-2-full-duplex-video) | Dec 18 | `$0.05` / `$0.07` per min | `$0.02/min` | WebRTC video; backend LLM billed separately |
| [OpenBMB MiniCPM-o 5.5](/news/2026-12-31-openbmb-minicpm-o-5-5-open-weights-full-duplex) | Dec 29 | Self-hosted (Apache-2.0) | GPU-bound | `2× H100` vLLM-Omni or 32 GB Mac (`LCO-*` GGUF) |
| [Alibaba Qwen-Audio-4 Live](/news/2026-12-31-alibaba-qwen-audio-4-live-asr-tts-api) | Dec 31 | `$0.039/min` (SG) | `$0.0195/min` | Mic mute stays active; Singapore/Beijing only |

Multimodal pricing diverged elsewhere too: Google shipped [Gemini Transcribe 1](/news/2026-12-11-google-gemini-transcribe-1) (`~$0.0032/min`), Cohere cut Parse 5.1 to `$1.00/1K` pages, and Alibaba's hosted-only [Qwen-Image-3.5](/news/2026-12-30-alibaba-qwen-image-3-5-api-release) cut output fees 70% (`$0.012/1K`) while raising reference-input fees 2.67× (`$0.092` per 10-ref 1K call, 87% inputs) and barring `consistent_edit` with `force_rgba`.

On serving stacks, [vLLM v0.36.0](/news/2026-12-25-vllm-0-36-0-rust-messages-fa4-fp8-kv) added Qwen4 MoE, Amazon Ergo, Hopper FA4 FP8-KV, and Rust `/v1/messages` while dropping `ExllamaLinearKernel` and `nixl-cu12`, alongside Cloudflare's Apache-2.0 [Infire](/news/2026-12-13-cloudflare-open-sources-infire-rust-inference-engine), `llama.cpp v1.2.0`/`b13841` (DFly2 drafting; Intel macOS dropped), and Hugging Face `tokenizers v1.0.0`. Vercel launched cache-pinned [`vercel/auto`](/news/2026-12-27-vercel-ai-gateway-auto-routing-beta) (no Claude, BYOK, or AI SDK 5) and added [Kimi K3.2 Flash](/news/2026-12-23-moonshot-kimi-k3-2-flash) (`$0.30/$1.20`) to Audited ZDR. Finally, DeepMind shipped live [cryptanalysis safeguards](/news/2026-12-29-google-deepmind-gemini-cryptanalysis-safeguards) on Gemini Carbon and Neon without a documented fallback, while Alphabet's December 29 [Form 8-K](/news/2026-12-30-google-gemini-4-carbon-hydrogen-exfiltration-8k) disclosed a testing-environment breach copying Gemini 4 Carbon and Hydrogen code without clarifying weight isolation.

## Weekly recaps and coverage archive

- **Weekly recaps:** [Week 50 (Dec 7–13)](/news/weekly-recap-2026-w50) · [Week 51 (Dec 14–20)](/news/weekly-recap-2026-w51) · [Week 52 (Dec 21–27)](/news/weekly-recap-2026-w52)
- **Dec 11–13:** [Google AI Ultra pilot](/news/2026-12-11-google-ai-ultra-coding-agents-pilot) · [Gemini Transcribe 1](/news/2026-12-11-google-gemini-transcribe-1) · [Anthropic AI R&D delay](/news/2026-12-11-anthropic-risk-report-updates-ai-rd-delay) · [Copilot programmatic tools](/news/2026-12-11-github-copilot-programmatic-tool-calling) · [Anthropic async tools](/news/2026-12-11-anthropic-async-tools-messages-api) · [Cloudflare Infire](/news/2026-12-13-cloudflare-open-sources-infire-rust-inference-engine) · [OpenAI Lean 4 ERH](/news/2026-12-13-openai-extended-riemann-hypothesis-lean-verification) · [GPT-6.3 Astra](/news/2026-12-13-openai-gpt-6-3-astra)
- **Dec 14–20:** [Cloudflare Clef 2](/news/2026-12-14-cloudflare-clef-2-open-weight-decision-model) · [Proactive Gemini Agent](/news/2026-12-15-google-gemini-agent-and-gemini-4-live) · [OpenAI Skydive](/news/2026-12-15-openai-skydive-realtime-macos-computer-use) · [DeepSeek-V4.1-Flash](/news/2026-12-15-deepseek-v4-1-flash-1214) · [Fly.io Sprites 2.0](/news/2026-12-16-fly-io-sprites-2-agent-sandboxes) · [Nemotron 3.5 Decision](/news/2026-12-16-nvidia-nemotron-3-5-decision-8b) · [Gemini Decision 2](/news/2026-12-16-google-gemini-decision-2) · [Agent Plugins 1.1](/news/2026-12-17-agent-plugins-1-1-portable-hooks) · [Gemini Titanium](/news/2026-12-17-google-gemini-titanium-cyber-defense) · [Gemini Live Duplex 1](/news/2026-12-17-google-gemini-live-1-and-duplex-1) · [Gemini Helium](/news/2026-12-18-google-gemini-helium) · [MCP TS SDK 2.6.0](/news/2026-12-18-mcp-typescript-sdk-2-6-events-tasks) · [Mistral 5 preview](/news/2026-12-18-mistral-5-flash-nano-preview) · [MCP Python SDK 2.4.0](/news/2026-12-19-mcp-python-sdk-2-4-oauth-client-skills) · [GPT-Live-1.2](/news/2026-12-19-openai-gpt-live-1-2-full-duplex-video) · [Opus pretraining blocks](/news/2026-12-19-anthropic-llm-pretraining-research-blocks) · [Claude Code Agent Proxy](/news/2026-12-20-anthropic-claude-code-self-hosted-agent-proxy) · [Muse Glimmer 1.5](/news/2026-12-20-meta-muse-glimmer-1-5)
- **Dec 21–27:** [OpenAI EIM-1 halt](/news/2026-12-21-openai-eim1-multi-agent-goal-drift-incident) · [GPT-6.2 Cyber](/news/2026-12-22-openai-gpt-6-2-cyber-daybreak) · [Voyager & GPT-Ada](/news/2026-12-22-openai-voyager-gpt-ada) · [Claude 5.6](/news/2026-12-22-anthropic-claude-opus-5-6-sonnet-5-6) · [METR Anthropic audit](/news/2026-12-23-metr-anthropic-agent-control-alignment-assessment) · [Resumable Messages](/news/2026-12-23-anthropic-resumable-messages-beta) · [Kimi K3.2 Flash](/news/2026-12-23-moonshot-kimi-k3-2-flash) · [OSS Scanner results](/news/2026-12-24-anthropic-oss-scanner-results-github-advisories) · [Z.ai GLM-5.4](/news/2026-12-24-zai-glm-5-4-open-weights-loop-transformer) · [vLLM v0.36.0](/news/2026-12-25-vllm-0-36-0-rust-messages-fa4-fp8-kv) · [Tencent Hy4.1-flash](/news/2026-12-26-tencent-hy4-1-flash-open-weights) · [Ant Ling-3.3-flash](/news/2026-12-26-ant-inclusionai-ling-3-3-flash-open-weights) · [Vercel Auto Routing](/news/2026-12-27-vercel-ai-gateway-auto-routing-beta)
- **Dec 29–31:** [Gemini cryptanalysis guardrails](/news/2026-12-29-google-deepmind-gemini-cryptanalysis-safeguards) · [Umber Finch removal](/news/2026-12-29-anthropic-removes-claude-desktop-umber-finch-device-check) · [AWS BMA for OpenAI](/news/2026-12-29-aws-bedrock-managed-agents-openai-preview) · [Simeron Marlin-4B/9B](/news/2026-12-30-simeron-marlin-4b-open-weights-benchmark-audit) · [Qwen-Image-3.5 API](/news/2026-12-30-alibaba-qwen-image-3-5-api-release) · [Alphabet Gemini 4 8-K](/news/2026-12-30-google-gemini-4-carbon-hydrogen-exfiltration-8k) · [LLaDA3.0-Air-Preview](/news/2026-12-31-inclusionai-llada3-0-air-preview-self-spec-vlm) · [MiniCPM-o 5.5](/news/2026-12-31-openbmb-minicpm-o-5-5-open-weights-full-duplex) · [Qwen-Audio-4 API](/news/2026-12-31-alibaba-qwen-audio-4-live-asr-tts-api)

## What to watch next month

- **January 3–9 cutoffs:** Claude 5.6's 2× holiday limits end January 3 (4 p.m. PT); OpenAI retires Legacy Read Aloud and Google's Prohibited Use Policy updates January 5; Bedrock retires Claude Opus 4.1 January 8; Google AI Ultra's coding-agent pilot ends January 9.
- **January 21–February 16 migrations:** MCP server Skills default on for Claude Team/Enterprise January 21; Cohere retires `parse-v5.0` February 15; Claude Code auto mode drops client-side checks February 16 (requiring Claude Code `2.1.345+`, Agent SDK `0.3.345+` TS / `0.2.192+` Python, and removing `CLAUDE_CODE_AUTO_MODE_SERVER=0`).
- **Open-weight runtime merges:** Track `vLLM 0.37+` and `SGLang` stabilizing GLM-5.4, Hy4.1-flash, Ling-3.3-flash, LLaDA3.0-Air-Preview, and MiniCPM-o 5.5 duplex serving, plus Moonshot's Kimi K3.2 Flash weights and Ai2's 72.6B MoE Olmo release.
- **Security follow-through:** Watch for Alphabet's Gemini 4 weight-isolation clarification, Anthropic's January 2027 pretraining hold review, and H1 2027 post-quantum TLS migrations across frontier APIs.
