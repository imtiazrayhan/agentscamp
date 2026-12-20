---
title: "AI Weekly Recap: Gemini Helium, Skydive & Mistral 5 (Dec 14–20, 2026)"
description: "Google's Gemini Helium and Duplex 1, OpenAI's Skydive and GPT-Live-1.2, 1M open models from DeepSeek, Mistral, and Meta, plus MCP SDKs and Sprites 2.0."
kind: "weekly"
category: "recap"
date: "2026-12-20"
author: "Imtiaz Rayhan"
topics:
  - "ai-agents-systems"
  - "multimodal-ai"
  - "mcp"
  - "ai-safety-security"
audience:
  - "developers"
  - "ai-engineers"
tags:
  - "weekly-recap"
  - "ai-news"
  - "google"
  - "openai"
  - "anthropic"
  - "mcp"
  - "open-source"
summary: "Real-time full-duplex agents and 1M-context open weights defined Dec 14–20, 2026: Google shipped Gemini Helium, Live Duplex 1, Decision 2, and Titanium; OpenAI launched Skydive and GPT-Live-1.2; DeepSeek, Mistral, and Meta released 1M open models; and MCP SDKs, Agent Plugins 1.1, and Sprites 2.0 upgraded agent plumbing."
keyTakeaways:
  - "Google launched stable Gemini Helium ($1.50/$7.50 per 1M tokens, 1M context), full-duplex Gemini Live Duplex 1 ($0.09/min audio), Gemini Decision 2 ($0.10/1M input), proactive Gemini Agent, and Fairwind-gated Gemini Titanium."
  - "OpenAI shipped Skydive for live-video macOS computer use (17x–26x lower action latency) and GPT-Live-1.2 adding full-duplex video to ChatGPT and the API ($0.05/min audio, $0.07/min with video)."
  - "Three 1M-context open-weight agentic releases landed: MIT-licensed DeepSeek-V4.1-Flash-1214 (552B MoE), Mistral 5 Flash and Nano previews, and Apache 2.0 Meta Muse Glimmer 1.5 (29.6B dense) with local 4-bit weights."
  - "Single-pass decision models broke out for agent routing and guardrails via Google Gemini Decision 2, OpenMDW NVIDIA Nemotron 3.5 Decision 8B (~18 ms on RTX PRO 6000), and Apache 2.0 Cloudflare Clef 2."
  - "Agent infrastructure leveled up with Fly.io Sprites 2.0 GA forkable sandboxes, Agent Plugins 1.1 portable hooks across five coding agents, Claude Code Self-Hosted Agent Proxy beta, and MCP TS 2.6.0 / Python 2.4.0 SDKs."
  - "Anthropic announced its next Opus model will block LLM pretraining research by default and set a February 16, 2027 deadline for mandatory server-side Claude Code auto mode safety checks."
sources:
  - title: "Introducing Gemini Helium"
    url: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/"
    publisher: "Google"
  - title: "Introducing GPT-Live-1.2"
    url: "https://openai.com/index/introducing-gpt-live-1-2"
    publisher: "OpenAI"
  - title: "Meet Skydive"
    url: "https://openai.com/index/meet-skydive/"
    publisher: "OpenAI"
  - title: "Gemini Live 1 and Gemini Live Duplex 1"
    url: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-live-duplex-1/"
    publisher: "Google DeepMind"
  - title: "A new proactive Gemini agent"
    url: "https://blog.google/innovation-and-ai/products/gemini-app/new-gemini-agent/"
    publisher: "Google"
  - title: "DeepSeek API Updates: DeepSeek-V4.1-Flash-1214"
    url: "https://api-docs.deepseek.com/updates/"
    publisher: "DeepSeek"
  - title: "Introducing Mistral 5 Flash and Nano Preview"
    url: "https://mistral.ai/news/mistral-5/"
    publisher: "Mistral AI"
  - title: "Muse Glimmer 1.5"
    url: "https://research.meta.ai/blog/muse-glimmer-1-5"
    publisher: "Meta"
  - title: "Gemini Decision 2"
    url: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-decision-2/"
    publisher: "Google DeepMind"
  - title: "NVIDIA Nemotron 3.5 Decision Brings Fast, Accurate Decisions to AI Agents"
    url: "https://developer.nvidia.com/blog/nvidia-nemotron-3-5-decision-brings-fast-accurate-decisions-to-ai-agents/"
    publisher: "NVIDIA"
  - title: "Clef 2 on Workers AI"
    url: "https://developers.cloudflare.com/changelog/post/2026-12-11-clef-2-workers-ai/"
    publisher: "Cloudflare"
  - title: "Sprites 2.0 GA"
    url: "https://fly.io/blog/sprites-2/"
    publisher: "Fly.io"
  - title: "Agent Plugins 1.1 brings portable hooks to agents"
    url: "https://vercel.com/changelog/agent-plugins-1-1-brings-portable-hooks-to-agents"
    publisher: "Vercel"
  - title: "Proxy for self-hosted Claude Code"
    url: "https://claude.com/changelog/proxy-for-self-hosted-claude-code"
    publisher: "Anthropic"
  - title: "MCP TypeScript SDK v2.6.0"
    url: "https://github.com/modelcontextprotocol/typescript-sdk/releases/tag/v2.6.0"
    publisher: "Model Context Protocol"
  - title: "MCP Python SDK v2.4.0"
    url: "https://github.com/modelcontextprotocol/python-sdk/releases/tag/v2.4.0"
    publisher: "Model Context Protocol"
  - title: "Gemini Titanium for frontier cyber defense"
    url: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-titanium-frontier-cyber-defense/"
    publisher: "Google DeepMind"
  - title: "Expanding safeguards for AI research"
    url: "https://www.anthropic.com/news/expanding-safeguards-ai-research"
    publisher: "Anthropic"
  - title: "Auto mode changes taking effect February 16, 2027"
    url: "https://claude.com/changelog/auto-mode-changes-february-16"
    publisher: "Anthropic"
  - title: "Hugging Face tokenizers v1.0.0 release"
    url: "https://huggingface.co/blog/tokenizers-v1-release"
    publisher: "Hugging Face"
  - title: "HarnessAgent v2 adds durable execution"
    url: "https://vercel.com/changelog/harnessagent-v2-durable-execution"
    publisher: "Vercel"
  - title: "Cohere Parse 5.1 changelog"
    url: "https://docs.cohere.com/v2/changelog/parse-v5-1"
    publisher: "Cohere"
related:
  - "news:2026-12-18-google-gemini-helium"
  - "news:2026-12-19-openai-gpt-live-1-2-full-duplex-video"
  - "news:2026-12-17-google-gemini-live-1-and-duplex-1"
  - "news:2026-12-15-google-gemini-agent-and-gemini-4-live"
  - "news:2026-12-15-openai-skydive-realtime-macos-computer-use"
  - "news:2026-12-15-deepseek-v4-1-flash-1214"
  - "news:2026-12-18-mistral-5-flash-nano-preview"
  - "news:2026-12-20-meta-muse-glimmer-1-5"
  - "news:2026-12-16-google-gemini-decision-2"
  - "news:2026-12-16-nvidia-nemotron-3-5-decision-8b"
  - "news:2026-12-14-cloudflare-clef-2-open-weight-decision-model"
  - "news:2026-12-16-fly-io-sprites-2-agent-sandboxes"
  - "news:2026-12-17-agent-plugins-1-1-portable-hooks"
  - "news:2026-12-20-anthropic-claude-code-self-hosted-agent-proxy"
  - "news:2026-12-18-mcp-typescript-sdk-2-6-events-tasks"
  - "news:2026-12-19-mcp-python-sdk-2-4-oauth-client-skills"
  - "news:2026-12-17-google-gemini-titanium-cyber-defense"
  - "news:2026-12-19-anthropic-llm-pretraining-research-blocks"
faq:
  - q: "What was the biggest AI release this week?"
    a: "Full-duplex real-time models and 1M-context open weights shared the spotlight during December 14–20, 2026. Google launched stable Gemini Helium alongside full-duplex Gemini Live Duplex 1, Gemini Decision 2, and Fairwind-gated Gemini Titanium; OpenAI countered with Skydive live-video macOS computer use and GPT-Live-1.2; and DeepSeek, Mistral, and Meta shipped open-weight 1M-context agentic models."
  - q: "Which developer or API changes require action?"
    a: "Four areas need attention: (1) Claude Code auto mode requires server-side safety checks starting February 16, 2027 (upgrade to Claude Code 2.1.345+, Agent SDK 0.3.345+ TS / 0.2.192+ Python, and remove CLAUDE_CODE_AUTO_MODE_SERVER=0), Anthropic SDK v2.21.0/sdk-v1.21.0+ renamed content_scan.reason values from kebab-case to snake_case, MCP Server Skills default on for Team/Enterprise on January 21, 2027, and Bedrock Opus 4.1 retires January 8, 2027. (2) Upgrade MCP TypeScript clients before servers on v2.6.0 (protocol 2026-07-28 requires Mcp-Name on event methods); MCP Python v2.4.0 drops Python 3.10, masks unexpected handler errors on legacy sessions, and adds bound_issuer/bound_client_id fields to TokenStorage. (3) Recalibrate score thresholds when moving to Gemini Decision 2, migrate Sprites 2.0 to flyctl v0.5.34+ and fm2_ tokens, and treat Vercel HarnessAgent v2 sessions as incompatible with v1. (4) Replace deprecated GitHub Copilot models (legacy Claude/Gemini/Grok, Kimi K3, MAI-Code-1.1-Flash), OpenAI gpt-daybreak aliases (and Legacy Read Aloud by January 5, 2027), and Cohere parse-v5.0 by February 15, 2027."
---

Between December 14 and December 20, 2026, live audio-visual streams replaced screenshot-and-turn loops across consumer and developer agents, while three major open-weight releases pushed 1M-token context windows down to local hardware. At the same time, single-pass decision models emerged as a dedicated routing tier alongside forkable sandboxes, portable plugin hooks, and stricter frontier cyber and AI R&D controls.

## Headline releases

- **Google launches Gemini Helium:** Stable [`gemini-helium`](/news/2026-12-18-google-gemini-helium) matches Gemini 4 Hydrogen's $1.50/$7.50 per 1M token pricing and 1M context across the API, AI Studio, Antigravity, and the Gemini app, cutting coding costs 20–30% in Google's tests with over 40% fewer output tokens at default thinking.
- **Full-duplex audio-visual models hit APIs:** OpenAI's [GPT-Live-1.2](/news/2026-12-19-openai-gpt-live-1-2-full-duplex-video) brings full-duplex video to ChatGPT and the API ($0.05/min audio, $0.07/min with video, $0.02/min standby), days after Google shipped [Gemini Live 1 and full-duplex Gemini Live Duplex 1](/news/2026-12-17-google-gemini-live-1-and-duplex-1) ($0.09/min audio, $0.105/min with 1 FPS video, plus thinking tokens) and rolled out the free cloud-VM [proactive Gemini Agent and Gemini 4 Live](/news/2026-12-15-google-gemini-agent-and-gemini-4-live).
- **OpenAI Skydive brings live-video macOS computer use:** Inside ChatGPT desktop for Pro and Business Premium users, [OpenAI Skydive](/news/2026-12-15-openai-skydive-realtime-macos-computer-use) streams live desktop video and voice into GPT-6.1 Terra with zero media retention, cutting action latency 17x–26x and OSWorld 2.1 task time from ~11 minutes to ~2 minutes behind a two-tier synchronous safety monitor.
- **Three 1M-context open-weight agent models:** DeepSeek shipped MIT-licensed [DeepSeek-V4.1-Flash-1214](/news/2026-12-15-deepseek-v4-1-flash-1214) (552B MoE, 8B/16B active) with native computer use and parallel tools at unchanged $0.15/$0.60 off-peak pricing; Mistral previewed open-weight [Mistral 5 Flash and Nano](/news/2026-12-18-mistral-5-flash-nano-preview) ($0.21/$0.60 and half that, with MaaS/>$1B license limits on Flash); and Meta released Apache 2.0 [Muse Glimmer 1.5](/news/2026-12-20-meta-muse-glimmer-1-5), a 29.6B dense model with native video, QAD 4-bit weights, DFlash-2 drafters, and `muse-inference`.
- **Single-pass decision models arrive for agent routing:** Google's [Gemini Decision 2](/news/2026-12-16-google-gemini-decision-2) ties #1 on the Decision Index (79) scoring 1,000 multimodal questions across 256K tokens at $0.10/1M input ($0 output); NVIDIA open-sourced [Nemotron 3.5 Decision 8B](/news/2026-12-16-nvidia-nemotron-3-5-decision-8b) (~18 ms on an RTX PRO 6000); and Cloudflare shipped Apache 2.0 [Clef 2](/news/2026-12-14-cloudflare-clef-2-open-weight-decision-model) on Workers AI ($0.24/1M input, up to 32 images).
- **Agent sandboxes, portable hooks, and credential proxies:** Fly.io moved [Sprites 2.0](/news/2026-12-16-fly-io-sprites-2-agent-sandboxes) to GA with up to 10,000 instant checkpoint forks and host-enforced egress; [Agent Plugins 1.1](/news/2026-12-17-agent-plugins-1-1-portable-hooks) standardized `hooks.json` across Codex, Copilot, Antigravity, Grok Build, and Kiro (without Anthropic); and Anthropic launched the [Self-Hosted Agent Proxy beta](/news/2026-12-20-anthropic-claude-code-self-hosted-agent-proxy) to inject internal credentials on Claude Code runners.
- **MCP TypeScript and Python SDK milestones:** [MCP TypeScript SDK 2.6.0](/news/2026-12-18-mcp-typescript-sdk-2-6-events-tasks) added experimental Events (SEP-3415) and pollable Tasks with stricter `Mcp-Name` header checks, while [MCP Python SDK 2.4.0](/news/2026-12-19-mcp-python-sdk-2-4-oauth-client-skills) added a built-in OAuth client, provisional Skills, and middleware while dropping Python 3.10.
- **Frontier cyber and AI R&D guardrails:** Google DeepMind unveiled [Gemini Titanium](/news/2026-12-17-google-gemini-titanium-cyber-defense) ($6/$30 per 1M tokens) under Fairwind Beacon after testers reported 100+ zero-days in 48 hours, and Anthropic announced its next Opus model will [visibly block LLM pretraining research by default](/news/2026-12-19-anthropic-llm-pretraining-research-blocks) with fallback to earlier Claude models.

## Models and research

- **Creative and domain models:** Google DeepMind launched [Lyria 4](https://blog.google/innovation-and-ai/models-and-research/google-deepmind/lyria-4/) for structured 48 kHz music co-production up to five minutes and [EmbeddingGemma for Biomedicine](https://blog.google/innovation-and-ai/technology/health/embeddinggemma-biomed/). Meta released [Muse Video 2 and Muse Image 2](https://research.meta.ai/blog/muse-video2-and-image2) ($0.08/sec 720p video with audio; $0.01/image) and brought [Muse Realtime Voice 1.0](https://vercel.com/changelog/muse-realtime-voice-1-0-now-available-on-ai-gateway) to Vercel AI Gateway.
- **Offensive security and clinical reliability:** OpenAI demonstrated [dynamic weird machine programming](https://openai.com/index/dynamic-weird-machine-programming/) with GPT-6 Cyber reliably exploiting an NGINX HTTP/2 heap bug, Vector 35 detailed an [AI agent extracting HDCP 2.x keys](https://binary.ninja/2026/12/10/breaking-hdcp-2x-keys-in-the-firmware.html) across 303 monitor models, and blinded [RadAIBench](https://radaibench.org/articles/why-impressive-radiology-ai-scores-fall-apart-on-real-ct-reports/) evals showed models fail 81–93% of full CT reports.
- **Applied ML and governance:** IBM Research previewed [Programmatic Inference (ProgInf)](https://huggingface.co/blog/ibm-research/programmatic-inference) on Granite 4.1, Voyage AI shipped [ilogs](https://blog.voyageai.com/2026/12/15/way-faster-lossless-compression-with-llms/) for 26x faster lossless agent-log compression, and Anthropic released its December [Economic Index](https://www.anthropic.com/research/economic-index-december-2026-report), [$100M Claude Conjectures grants](https://www.anthropic.com/conjectures), and the unmaintained [Rattle](https://github.com/anthropics/rattle) verified language preview. OpenAI pledged [against closed-loop recursive self-improvement](https://openai.com/index/preserving-human-understanding/) and studied [Codex research oversight](https://openai.com/index/human-oversight-of-ai-research), while Anthropic urged [2027 laws for embedded frontier evaluators](https://www.anthropic.com/news/policy-principles-embedded-evaluators).

## Coding agents and developer tools

- **Claude Code (`v2.1.347`–`v2.1.353`) and auto mode deadline:** Anthropic promoted [MCP server Skills to GA](https://claude.com/changelog/skills-from-mcp-servers-are-generally-available) (default-on for Team/Enterprise January 21, 2027), set a February 16, 2027 deadline for [server-side auto mode safety checks](https://claude.com/changelog/auto-mode-changes-february-16), and shipped Remote SSH GA, voice conversations beta, `/eval-builder`, stacked-branch reviews, and per-parameter MCP rules across [`v2.1.347`](https://github.com/anthropics/claude-code/releases/tag/v2.1.347)–[`v2.1.353`](https://github.com/anthropics/claude-code/releases/tag/v2.1.353) and the [Claude changelog](https://claude.com/changelog).
- **GitHub Copilot cloud, Xcode, and retirements:** GitHub shipped [cloud sandbox terminal, filesystem, and Tailscale GA](https://github.blog/changelog/2026-12-15-new-ways-to-build-and-test-with-copilot-in-the-cloud/), [Adaptive/Max Code Review GA](https://github.blog/changelog/2026-12-15-copilot-code-review-max-adaptive-security-scans-and-holiday-discount/), [Xcode 27.3 GA](https://blog.github.com/changelog/2026-12-16-github-copilot-in-xcode-now-in-stable-ga/), [cloud computer use](https://blog.github.com/changelog/2026-12-15-github-copilot-computer-use-available-on-linux-and-in-the-cloud-select-an-option/), [MCP Apps preview](https://blog.github.com/changelog/2026-12-16-mcp-apps-in-ghcp-app-public-preview/), [dotfiles sync](https://blog.github.com/changelog/2026-12-17-sync-your-copilot-customizations-to-the-cloud-with-dotfiles/), and Copilot CLI [`v1.0.126-4`](https://github.com/github/copilot-cli/releases/tag/v1.0.126-4). Copilot added [Gemini Helium](https://blog.github.com/changelog/2026-12-18-gemini-helium-in-github-copilot/) and [Kimi K3.1 Pro](https://blog.github.com/changelog/2026-12-15-kimi-k3-1-pro-is-now-available-in-github-copilot/) while retiring legacy models on [Dec 14](https://blog.github.com/changelog/2026-12-15-github-copilot-models-deprecated-on-december-14-2026/) and [Dec 18](https://blog.github.com/changelog/2026-12-18-github-copilot-models-deprecated-on-december-18-2026/).
- **Codex CLI, ChatGPT, Cline, and Vercel:** OpenAI [Codex CLI `v0.178.0`](https://github.com/openai/codex/releases/tag/rust-v0.178.0)–[`v0.179.0`](https://github.com/openai/codex/releases/tag/rust-v0.179.0) added `/persistent` mode and stricter unsandboxed retry approvals as OpenAI [unified ChatGPT and Codex allowances](https://help.openai.com/en/articles/6825453-chatgpt-release-notes). [Cline `v4.1.29`](https://github.com/cline/cline/releases/tag/v4.1.29) added a Local Models tab and untrusted-folder prompt, while Vercel shipped durable [AI SDK HarnessAgent v2](https://vercel.com/changelog/harnessagent-v2-durable-execution), [Workflow SDK unlimited snapshot runs](https://vercel.com/changelog/workflow-sdk-now-supports-unlimited-events-per-run) with [`experimental_lock()`](https://vercel.com/changelog/workflow-sdk-adds-concurrency-controls), and [flag-cleanup PRs](https://vercel.com/changelog/vercel-agent-can-now-clean-up-vercel-flags).

## APIs, SDKs, and infrastructure

- **Anthropic and OpenAI SDKs:** Anthropic launched its [Rust SDK beta, OTel export GA, and Sign in with Claude beta](https://platform.claude.com/docs/en/release-notes/overview), added [MCP image tool results](https://claude.com/changelog/mcp-tool-images-on-the-messages-api), and graduated plugins in Python [`v2.21.0`](https://github.com/anthropics/anthropic-sdk-python/releases/tag/v2.21.0)–[`v2.23.0`](https://github.com/anthropics/anthropic-sdk-python/releases/tag/v2.23.0) (switching `content_scan.reason` to snake_case). OpenAI [Python `v3.74.1`](https://github.com/openai/openai-python/releases/tag/v3.74.1) and [Node `v7.80.0`](https://github.com/openai/openai-node/releases/tag/v7.80.0) added GPT-Live-1.2, `gpt-6.3-astra-law`, video cache breakpoints, and session outcomes while retiring `gpt-daybreak` aliases.
- **Document parsing and cloud platforms:** [Cohere Parse 5.1](https://docs.cohere.com/v2/changelog/parse-v5-1) expanded to 80 languages at ~4x speed and $1.00/1,000 pages (`parse-v5.0` deprecates February 15, 2027). AWS added [Bedrock AgentCore Guardrails effects](https://aws.amazon.com/blogs/machine-learning/introducing-support-for-new-effects-with-amazon-bedrock-guardrails-in-amazon-bedrock-agentcore-policy-authoring/), [SageMaker live monitoring](https://aws.amazon.com/blogs/machine-learning/monitor-compare-and-improve-models-with-generative-ai-online-model-monitoring-in-sagemaker-ai-optimizer/) and [numeric SLO recommendations](https://aws.amazon.com/blogs/machine-learning/set-numeric-targets-in-amazon-sagemaker-ai-inference-recommendations/), and [GLM 5.4 on Bedrock](https://aws.amazon.com/blogs/machine-learning/introducing-glm-5-4-on-amazon-bedrock/); Vercel added [Audited ZDR routing](https://vercel.com/changelog/audited-zdr-is-now-live-on-ai-gateway); and GitHub added [batch REST autofix](https://blog.github.com/changelog/2026-12-16-assign-code-scanning-alerts-to-agentic-autofix-with-github-rest-api/) for up to 25 code-scanning alerts.

## Open source and ecosystem

- **Hugging Face `tokenizers` v1.0.0 and Diffusers.js:** [`tokenizers` v1.0.0](https://huggingface.co/blog/tokenizers-v1-release) delivers up to 50x faster single-thread encoding, 2.7x lower memory, and `<2 MB` WebAssembly bindings (`transformers` remains on `v0.23` for training and offset APIs), while [Diffusers.js](https://huggingface.co/blog/diffusersjs) previews in-browser WebGPU image, video, and music generation across eight model families.
- **Local runtimes and edge weights:** [`llama.cpp` v1.2.0](https://github.com/ggml-org/llama.cpp/releases/tag/v1.2.0) added Clef 2, Nemotron 3.5 Decision 8B, Cohere Transcribe 2.0, Unix-socket service mode, and built-in MCP; Ollama [`v0.40.23`](https://github.com/ollama/ollama/releases/tag/v0.40.23)–[`v0.40.25`](https://github.com/ollama/ollama/releases/tag/v0.40.25) added local decision models, Ai2's MolmoWeb2 browser agents, and day-one Muse Glimmer 1.5 and Mistral 5 MLX support. Gradium released [11.5 MB Phonon TTS](https://huggingface.co/blog/phonon-small), and NVIDIA and Kumo Labs open-sourced [Tabular Language Prediction (TLP)](https://huggingface.co/blog/nvidia/nvidia-kumo-labs-tabular-language-prediction-model).

## Quick hits

- **Model Hardware Standard:** Anthropic, Arm, and HHMI Janelia detailed their research-preview spec for safe agent control of physical devices alongside Infineon, NXP, Universal Robots, AWS, and Oracle ([Anthropic](https://www.anthropic.com/news/model-hardware-standard-arm)).
- **GitHub security and workspaces:** Invite-only [Noodles workspace](https://github.blog/changelog/2026-12-15-github-noodles-in-technical-preview/), [weak and post-quantum crypto AI Scan alerts](https://blog.github.com/changelog/2026-12-18-ai-scan-support-for-cryptographic-strength-and-pqc-migration-alerts-public-previ/), and `list_code_quality_findings` in the [GitHub MCP server](https://blog.github.com/changelog/2026-12-17-list-github-code-quality-findings-with-the-github-mcp-server/).
- **Vercel AI Gateway deals:** [Token Pass starts at $5/month](https://vercel.com/changelog/token-pass-now-starts-at-5-for-up-to-100-in-tokens) (up to $100 in open-weight tokens), and LangChain's 5M-context trajectory evaluator [`raven-1`](https://vercel.com/changelog/raven-1-now-available-on-ai-gateway-for-free) is free through December 31, 2026.
- **Engineering and creative previews:** OpenAI explained its [ChatGPT Intelligent UI compiler and runtime](https://openai.com/index/how-we-built-intelligent-ui), and Google Labs opened an AI Ultra preview for its multi-shot [Google Flow creative agent](https://blog.google/innovation-and-ai/models-and-research/google-labs/google-flow-agent-preview/).
