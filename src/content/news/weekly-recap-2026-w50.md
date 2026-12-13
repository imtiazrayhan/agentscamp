---
title: "AI Weekly Recap: GPT-6.3 Astra, Async Tools & Infire (Dec 7–13, 2026)"
description: "OpenAI's GPT-6.3 Astra and Lean ERH proofs, Anthropic's async tools and pretraining delay, Google's Gemini Transcribe 1, and Cloudflare's Infire."
kind: "weekly"
category: "recap"
date: "2026-12-13"
author: "Imtiaz Rayhan"
topics:
  - "ai-agents-systems"
  - "llm-app-dev"
  - "mlops-ai-infra"
  - "ai-safety-security"
audience:
  - "developers"
  - "ai-engineers"
tags:
  - "weekly-recap"
  - "ai-news"
  - "openai"
  - "anthropic"
  - "google"
  - "open-source"
summary: "Long-running agent primitives took center stage during Dec 7–13, 2026: OpenAI launched GPT-6.3 Astra with 24-hour persistent reasoning and MIT-verified Lean 4 ERH proofs, Anthropic shipped async tools while delaying next frontier pretraining, GitHub Copilot added programmatic tool calling, and Cloudflare open-sourced Infire."
keyTakeaways:
  - "OpenAI shipped GPT-6.3 Astra (1.05M context, 25% faster serving, unchanged $8/$40 short-context pricing) with native audio/video inputs and beta 24-hour persistent reasoning, while dropping Pro and Ultrafast modes."
  - "MIT mathematician Andrew Sutherland independently verified all 2,008 Lean 4 modules of OpenAI's Extended Riemann Hypothesis and abc proofs across five proof kernels on pristine Mathlib."
  - "Anthropic launched stateless async tools GA on the Messages API (and beta in Managed Agents) while upgrading automated AI R&D risk to uncertain and delaying next frontier pretraining until at least January 2027."
  - "GitHub Copilot introduced opt-in local programmatic tool calling (run_program) and preview decision models across CLI, desktop, VS Code, and SDK, while Google opened a 30-day AI Ultra pilot for seven third-party coding agents."
  - "Speech and multimodal stacks surged with Google's Gemini Transcribe 1 and Nano Banana 3, Meta's low-cost Muse Ember 1.1, and Apache 2.0 Cohere Transcribe 2."
  - "Cloudflare open-sourced its Rust/CUDA Infire engine as a reference implementation, while Vercel's 2026 Gateway Index showed open-weight models jumped from 7% to 62% of token volume."
sources:
  - title: "Introducing GPT-6.3 Astra"
    url: "https://openai.com/index/introducing-gpt-6-3-astra/"
    publisher: "OpenAI"
  - title: "The extended Riemann hypothesis: verification status"
    url: "https://math.mit.edu/~drew/erh/"
    publisher: "Andrew Sutherland (MIT)"
  - title: "Async tools"
    url: "https://platform.claude.com/docs/en/agents-and-tools/tool-use/async-tools"
    publisher: "Anthropic"
  - title: "Updating the alignment and AI R&D risk assessments from our August Risk Report"
    url: "https://www.anthropic.com/news/risk-report-updates"
    publisher: "Anthropic"
  - title: "Programmatic tool calling in GitHub Copilot"
    url: "https://blog.github.com/changelog/2026-12-10-programmatic-tool-calling-in-github-copilot/"
    publisher: "GitHub"
  - title: "Accurate, robust transcription for real-world audio"
    url: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-transcribe-1/"
    publisher: "Google"
  - title: "Try your Google AI Ultra plan in eligible coding agents"
    url: "https://blog.google/innovation-and-ai/technology/developers-tools/google-ai-ultra-eligible-coding-agents/"
    publisher: "Google"
  - title: "Open-sourcing Infire: Lessons from building an inference engine in Rust"
    url: "https://blog.cloudflare.com/open-sourcing-infire/"
    publisher: "Cloudflare"
  - title: "Build for everyday coding and agent workflows with Muse Ember 1.1"
    url: "https://dev.meta.ai/resources/blog/build-with-muse-ember-1-1"
    publisher: "Meta"
  - title: "Introducing Nano Banana 3"
    url: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/"
    publisher: "Google"
  - title: "Cohere Transcribe 2: Open-Weight Speech Recognition"
    url: "https://cohere.com/blog/transcribe-2"
    publisher: "Cohere"
  - title: "Kimi K3.1 Pro performs comparably to Claude Mythos 5 on our new cyber ranges"
    url: "https://www.aisi.gov.uk/blog/kimi-k3-1-pro-performs-comparably-to-claude-mythos-5-on-our-new-cyber-ranges"
    publisher: "UK AI Security Institute"
  - title: "The State of Production AI in 2026"
    url: "https://vercel.com/blog/the-state-of-production-ai-in-2026"
    publisher: "Vercel"
related:
  - "news:2026-12-13-openai-gpt-6-3-astra"
  - "news:2026-12-13-openai-extended-riemann-hypothesis-lean-verification"
  - "news:2026-12-11-anthropic-async-tools-messages-api"
  - "news:2026-12-11-anthropic-risk-report-updates-ai-rd-delay"
  - "news:2026-12-11-github-copilot-programmatic-tool-calling"
  - "news:2026-12-11-google-gemini-transcribe-1"
  - "news:2026-12-11-google-ai-ultra-coding-agents-pilot"
  - "news:2026-12-13-cloudflare-open-sources-infire-rust-inference-engine"
faq:
  - q: "What was the biggest AI release this week?"
    a: "OpenAI's GPT-6.3 Astra was the flagship model launch of December 7–13, 2026, adding a 1.05M context window at flat short-context pricing ($8/$40 per 1M tokens), 25% faster serving, native audio/video inputs, and beta 24-hour persistent reasoning. In research and agent infrastructure, OpenAI's MIT-verified Lean 4 Extended Riemann Hypothesis proofs and Anthropic's GA async tools on the Messages API were the other defining milestones."
  - q: "Which developer or API changes require action?"
    a: "Four changes need immediate review: (1) Migrating to gpt-6.3-astra breaks payloads using Pro mode (reasoning.mode: \"pro\") or Ultrafast (service_tier: \"ultrafast\"), and Agents API updates fail unless service_tier is changed in the same request. (2) Anthropic Managed Agents now returns explicit always_allow policies on unconfigured custom tools, requiring an ant CLI update before running ant apply, while Messages API async tools need wait_20261101 registered on turn 1 to preserve prompt caching. (3) Google AI Ultra's coding-agent pilot uses Unpaid Services Terms, so keep confidential repositories on a paid Gemini API key. (4) llama.cpp b13190 drops Intel macOS (x64) release builds."
---

Between December 7 and December 13, 2026, agent execution moved past synchronous turn-by-turn loops: OpenAI introduced 24-hour persistent reasoning, Anthropic made stateless async tools generally available, and GitHub Copilot added local programmatic tool calling. Meanwhile, MIT's multi-kernel audit of OpenAI's Lean 4 proofs, Anthropic's pretraining delay, and a surge of multimodal and open-weight speech models reshaped safety expectations and production economics.

## Headline releases

- **OpenAI launches GPT-6.3 Astra:** OpenAI's [GPT-6.3 Astra release](/news/2026-12-13-openai-gpt-6-3-astra) holds short-context pricing at $8/$0.40/$40 per 1M tokens below 272K input tokens ($16/$0.80/$60 above) across a 1.05M context window with 25% faster serving. It adds native `input_audio`, agentic `video_read`, and beta 24-hour persistent reasoning, while dropping Pro and Ultrafast modes.
- **OpenAI's Lean 4 ERH proofs pass MIT kernel checks:** After OpenAI published 12 math manuscripts and 27 Lean 4 challenges, MIT's Andrew Sutherland [independently verified all 2,008 ERH and `abc` modules](/news/2026-12-13-openai-extended-riemann-hypothesis-lean-verification) across five proof checkers on pristine Mathlib—noting human mathematicians must still audit custom formal definitions.
- **Anthropic ships async tools GA on the Messages API:** [Anthropic's async tools launch](/news/2026-12-11-anthropic-async-tools-messages-api) lets apps answer slow custom tools with `status: "running"` and declare `wait_20261101` so conversations continue across Claude API, Bedrock, Google Cloud, Microsoft Foundry, and Claude Managed Agents beta.
- **Anthropic raises AI R&D risk and delays next pretraining:** Updating its Risk Report around internal Model 7, Anthropic [upgraded automated AI R&D risk to uncertain](/news/2026-12-11-anthropic-risk-report-updates-ai-rd-delay) and delayed next frontier pretraining until at least January 2027, paired with [pretraining alignment research](https://alignment.anthropic.com/2026/pretraining-misalignment/) showing corpus-implanted backdoors survive post-training.
- **GitHub Copilot adds programmatic tool calling:** Opt-in across CLI (`v1.0.123+`), desktop (`v1.7.0+`), VS Code (`v1.150.0+`), and SDK (`v2.0.11+`), [Copilot programmatic tool calling](/news/2026-12-11-github-copilot-programmatic-tool-calling) runs local JavaScript via `run_program` inside a restricted runtime to batch calls and filter outputs.
- **Google launches Gemini Transcribe 1 and Live 1:** Google's [Gemini Audio STT lineup](/news/2026-12-11-google-gemini-transcribe-1) pairs 8-hour batch transcription in 93 languages (~$0.0032/min) with 88-language PCM streaming (~$0.0064/min) and 1,000-term vocabulary biasing.
- **Google AI Ultra opens third-party coding-agent pilot:** Through January 9, 2027, personal Ultra subscribers can [run Gemini 4 models in seven third-party coding agents](/news/2026-12-11-google-ai-ultra-coding-agents-pilot) (including Amp, OpenCode, Pi, and Vercel's `fx`) on a separate quota—under Unpaid Services Terms unsuitable for confidential code.
- **Cloudflare open-sources Infire:** Under Apache 2.0, [Cloudflare's Rust/CUDA Infire engine](/news/2026-12-13-cloudflare-open-sources-infire-rust-inference-engine) uses Mooncake RDMA disaggregated prefill/decode to beat SGLang 0.5.18 prefill by up to ~44% on 8x H200s, shipped as a non-production reference rather than replacing vLLM or SGLang.

## Models and research

- **Meta Muse Ember 1.1:** Meta launched [Muse Ember 1.1](https://dev.meta.ai/resources/blog/build-with-muse-ember-1-1) ([research post](https://research.meta.ai/blog/muse-ember-1-1)) for high-volume multimodal coding and subagent loops at $0.07/1M input, $0.35/1M output, and $0.002/1M cached input with no long-context premium (30% below v1.0; $0 intro rates December 8–14 across Meta Model API, OpenRouter, Vercel, OpenCode, Oracle, and Google Cloud), scoring 40.8 on Artificial Analysis Intelligence Index v5.0.2 at $0.077/task.
- **Google Nano Banana 3:** Google introduced [Nano Banana 3](https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/) across Gemini, AI Studio, Flow, Adobe, and Figma with object isolation, layer splitting, hex recoloring, transparent backgrounds, editable SVG outputs, and 4K/8K upscaling.
- **Open-weight cyber capability parity:** The [UK AI Security Institute found](https://www.aisi.gov.uk/blog/kimi-k3-1-pro-performs-comparably-to-claude-mythos-5-on-our-new-cyber-ranges) open-weight Kimi K3.1 Pro solved its hardened *Doing Life* cyber range in 3/10 attempts versus 2/10 for Claude Mythos 5—bypassing real-time antivirus with zero refusals at ~$42 per solve.
- **Science and SVG research:** Google DeepMind released [AlphaFold Kinome](https://deepmind.google/blog/alphafold-kinome-mapping-the-internal-wiring-of-the-cell/) (150M signaling predictions with EMBL-EBI) and [CANOS-PST / CANOS-Switch](https://deepmind.google/blog/canos-pst-and-canos-switch-easing-power-grid-congestion/) for millisecond grid optimization; OpenAI and Ligo Biosciences released [CryoAnalysisBench](https://openai.com/index/reconstructing-molecular-structures-with-ai/); and Alibaba's Qwen team detailed [Qwen-SVG](https://github.com/QwenLM/Qwen-SVG) for SVG-encoded media (no weights yet).

## Coding agents and developer tools

- **GitHub Copilot decision models & GA tools:** GitHub previewed [decision models](https://blog.github.com/changelog/2026-12-12-decision-models-in-github-copilot-cli-and-sdk/) via the SDK `decisions.ask` RPC (up to 32 probability-scored questions per pass) and headless `copilot -p --decision` CLI mode, alongside GA rollouts for [Issue Artifacts](https://blog.github.com/changelog/2026-12-10-issue-artifacts-ga/), [GitHub Desktop 4.0](https://blog.github.com/changelog/2026-12-10-github-desktop-4-0-account-aware-authorship-and-copilot-assisted-commits-ga-ga/), and [GPT Image 2.5 Flare image generation](https://blog.github.com/changelog/2026-12-10-image-generation-in-copilot-ga/).
- **Claude Code (`v2.1.341`–`v2.1.346`):** Added [`customHeadersHelper`](https://github.com/anthropics/claude-code/releases/tag/v2.1.341) for short-lived gateway tokens, [resumable `/workflows` and Vertex/Entra SSO login](https://github.com/anthropics/claude-code/releases/tag/v2.1.345), plus richer [OpenTelemetry spans and `sandbox.allowNewRepositories`](https://github.com/anthropics/claude-code/releases/tag/v2.1.346) on macOS.
- **OpenAI Codex CLI (`v0.177.0`–`v0.177.3`):** Shipped [Cloud `/plugins` search, multi-chat switching, and gateway OTel](https://github.com/openai/codex/releases/tag/rust-v0.177.0), then promoted [GPT-6.3 Astra to default](https://github.com/openai/codex/releases/tag/rust-v0.177.3) across its bundled catalog, Bedrock, and Vertex AI.
- **Vercel Board MCP Events:** [Vercel Board added MCP Events](https://vercel.com/changelog/vercel-board-now-supports-mcp-events) so agents subscribe via signed webhooks and wake on CI failures without polling.

## APIs, SDKs, and infrastructure

- **Official SDK updates:** [OpenAI Node (`v7.72.0`–`v7.74.0`)](https://github.com/openai/openai-node/releases/tag/v7.74.0) and [Python (`v3.67.0`–`v3.68.0`)](https://github.com/openai/openai-python/releases/tag/v3.68.0) added GPT-6.3 Astra, persistent/clock tools, audio/video inputs, Healthcare models, and session expiration; [Anthropic Python (`v2.19.0`–`v2.20.0`)](https://github.com/anthropics/anthropic-sdk-python/releases/tag/v2.20.0) and [TypeScript (`sdk-v1.19.0`–`v1.20.0`)](https://github.com/anthropics/anthropic-sdk-typescript/releases/tag/sdk-v1.20.0) added async tools, Managed Agents policies, and Project cost reports.
- **Cloud & gateway rollouts:** AWS added [Continuous Insights](https://aws.amazon.com/blogs/machine-learning/track-agent-failures-with-continuous-insights-in-amazon-bedrock-agentcore/) to Bedrock AgentCore and detailed [Claude Managed Agents on Bedrock](https://aws.amazon.com/blogs/machine-learning/introducing-claude-managed-agents-for-amazon-bedrock-preview/) and [AgentCore Payments](https://aws.amazon.com/blogs/machine-learning/enable-safe-agentic-payments-through-your-agent-with-agentcore-payments/); Vercel added Alibaba's [HappyWan and HappyWan Prime](https://vercel.com/changelog/happywan-and-happywan-prime-now-available-on-ai-gateway) video models; Google Cloud launched [Verify AI API](https://blog.google/innovation-and-ai/technology/ai/new-updates-to-synthid-detector/) GA with C2PA checks; and Snowflake brought [Gemini 4 Neon to GA](https://docs.snowflake.com/en/release-notes/2026/other/2026-12-10-gemini-4-neon-ga) in Cortex.
- **Production usage & policy:** [Vercel's 2026 AI Gateway Index](https://vercel.com/blog/the-state-of-production-ai-in-2026) showed open-weight models grew from 7% to 62% of token volume in 11 months as agents drove nearly 90% of November spend, while the bipartisan U.S. House [TRACE Act](https://gottheimer.house.gov/posts/release-gottheimer-moolenaar-introduce-bipartisan-legislation-to-stop-cybercriminals-from-using-open-source-ai-hacking-tools) proposed KYC registration on hosts like Hugging Face and GitHub.

## Open source and ecosystem

- **Open-weight speech:** [Cohere released Transcribe 2 (2B) and Transcribe 2 Nano (450M)](https://cohere.com/blog/transcribe-2) under Apache 2.0 across 14 languages with Open ASR Leaderboard leadership; [Tether AI Research open-sourced QVAC TranscribePsy2](https://huggingface.co/blog/qvac/transcribepsy2) (`0.6B` across 25 European languages in GGUF/PyTorch/TensorRT); and [Gradium expanded Phonon TTS](https://huggingface.co/blog/phonon-15-languages) to 15 languages.
- **Local runtimes & models:** [Ollama `v0.40.22`](https://github.com/ollama/ollama/releases/tag/v0.40.22) added disk-backed MLX conversation paging and Apple Silicon support for DeepSeek V4.1 Flash; [Ai2 and Google Cloud previewed](https://huggingface.co/blog/allenai/google-cloud-neurips) a 72.6B (4.1B-active) MoE Olmo pretrained on 14T tokens (weights pending post-training); and [`llama.cpp` b13190](https://github.com/ggml-org/llama.cpp/releases/tag/b13190) dropped Intel macOS (`x64`) release builds.
- **Agent harnesses & security:** Cloudflare open-sourced a redesigned [security-audit agent skill](https://blog.cloudflare.com/new-security-audit-skill/) ($15–$100 typical audit cost), and IBM Research added cron/webhook triggers and multi-channel chat replies to [CUGA](https://huggingface.co/blog/ibm-research/cuga-agents-that-wake-up).

## Quick hits

- **Anthropic Explore Beta:** Shared Artifacts gallery on Claude web and desktop for Team/Enterprise, off by default on Enterprise and without a public gallery in the EU/UK ([Anthropic](https://claude.com/resources/articles/explore-artifacts)).
- **OpenAI resource report:** Direct and indirect water, electricity, and emissions estimates for July 2026 ChatGPT and Codex inference ([OpenAI](https://openai.com/index/how-much-water-and-electricity-does-ai-use)).
- **EU AI Office evals:** Hugging Face published 16 Harmful Manipulation runs in the open Every Eval Ever schema ([Hugging Face](https://huggingface.co/blog/evaleval-eu-ai-office)).
- **NVIDIA Nemotron open data:** Guide mapping open pretraining, synthetic, and post-training datasets for Nemotron 3 and 3.5 ([Hugging Face](https://huggingface.co/blog/nvidia/open-data-behind-nemotron-models)).
- **Local GGUF in Datasette:** Simon Willison shipped `datasette-llama-server` to prompt local Hugging Face GGUF models via `llama-server` ([Simon Willison](https://simonwillison.net/2026/Dec/9/datasette-llama-server/)).
- **Copilot Office canvas & SageMaker:** Copilot app previewed [Word, Excel, and PowerPoint canvas editing](https://blog.github.com/changelog/2026-12-09-create-and-edit-word-excel-and-powerpoint-files-in-the-github-copilot-app/), and AWS integrated [SageMaker AI with Glue Data Catalog and AWS Context](https://aws.amazon.com/blogs/machine-learning/amazon-sagemaker-ai-now-announces-integration-with-aws-glue-data-catalog-and-aws-context/).
