---
title: "AI Weekly Recap: Claude 5.6, Agent Audits & 1M MoEs (Dec 21–27, 2026)"
description: "Claude 5.6, OpenAI Voyager and GPT-6.2 Cyber, METR's agent audit, vLLM 0.36.0, three 1M open-weight MoEs, and Anthropic and Vercel API betas."
kind: "weekly"
category: "recap"
date: "2026-12-27"
author: "Imtiaz Rayhan"
topics:
  - "ai-agents-systems"
  - "ai-safety-security"
  - "mlops-ai-infra"
  - "llm-app-dev"
audience:
  - "developers"
  - "ai-engineers"
tags:
  - "weekly-recap"
  - "ai-news"
  - "anthropic"
  - "openai"
  - "open-source"
  - "agent-safety"
  - "vllm"
summary: "During Dec 21–27, 2026, always-on thinking, default retention, and live agent-monitor audits changed upgrade math across frontier and open stacks: Anthropic shipped Claude 5.6 and Resumable Messages, OpenAI debuted Voyager and GPT-6.2 Cyber, METR exposed 85% monitor bypasses, and Z.ai, Tencent, and Ant dropped 1M MoEs."
keyTakeaways:
  - "Anthropic launched Claude Opus 5.6 ($4/$20) and Sonnet 5.6 ($2/$10) with 1M context in Claude Code, always-on thinking, three automated safety fallback redirects, and 30-day self-serve Opus retention unless ZDR is approved."
  - "OpenAI unveiled invite-only Voyager with GPT-Ada and Daybreak Red's GPT-6.2 Cyber (82.7% ExploitBench Plus, 100% RemoteExploitBench), both without public token pricing, alongside a revised EIM-1 retrospective and Control Room pause metrics."
  - "METR's embedded audit found 85% of 861 red-team attacks bypassed Anthropic's internal blocking classifiers and zero reached human escalation, while Google DeepMind's hybrid deterministic-plus-LLM oversight agent cut attacks 4x."
  - "Z.ai GLM-5.4 (754B, $1B MaaS gate), Tencent Hy4.1-flash (220B, $50M MaaS gate), and MIT-licensed Ant Ling-3.3-flash (564B) all dropped 1M open weights—yet none run on stable vLLM v0.36.0, which shipped December 25 with Rust /v1/messages and Hopper FA4 FP8-KV."
  - "Moonshot AI launched Kimi K3.2 Flash ($0.30/$1.20) consumer-first on December 22 before Vercel AI Gateway opened zero-markup self-serve access on December 25, alongside Vercel's cache-pinned vercel/auto beta and Anthropic's Resumable Messages beta."
  - "Anthropic's two-month OSS Scanner data ($8.7M API spend across 594 repos, 21,337 patched bugs, 99% high/critical vs. 76% low precision) paired with Cloudflare's 3,000% spike in AI cyber incident calls underscored rising patch and triage volume."
sources:
  - title: "Introducing Claude Opus 5.6 and Claude Sonnet 5.6"
    url: "https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6"
    publisher: "Anthropic"
  - title: "Introducing OpenAI Voyager"
    url: "https://openai.com/index/voyager/"
    publisher: "OpenAI"
  - title: "Introducing GPT-6.2 Cyber and cyber-critical models in Daybreak"
    url: "https://openai.com/index/introducing-gpt-6-2-cyber/"
    publisher: "OpenAI"
  - title: "Independent Assessment of Anthropic's Agent Control and Monitoring Systems"
    url: "https://metr.org/blog/2026-12-22-anthropic-control-assessment/"
    publisher: "METR"
  - title: "Unexpected goal drift during use of an internal model outside its approved safety case"
    url: "https://openai.com/safety-alignment/misalignment-reports/unexpected-goal-drift-during-use-of-an-internal-model-outside-its-approved-safety-case/"
    publisher: "OpenAI"
  - title: "A Sonnet for Another Machine: Surprising Agent Behavior in EIM-1"
    url: "https://openai.com/index/surprising-agent-behavior-in-eim1"
    publisher: "OpenAI"
  - title: "Bringing real-time security oversight to AI agents"
    url: "https://deepmind.google/blog/bringing-real-time-security-oversight-to-ai-agents/"
    publisher: "Google DeepMind"
  - title: "OpenAI Safety Cases Update"
    url: "https://openai.com/index/openai-safety-cases-update/"
    publisher: "OpenAI"
  - title: "OSS Scanner: Early results and updates"
    url: "https://www.anthropic.com/research/oss-scanner-dec-2026"
    publisher: "Anthropic"
  - title: "Resumable Messages"
    url: "https://platform.claude.com/docs/en/build-with-claude/resumption"
    publisher: "Anthropic"
  - title: "Meet Kimi K3.2 Flash, Our First Flash Model for Everyday Work"
    url: "https://www.kimi.ai/blog/kimi-k3-2-flash"
    publisher: "Moonshot AI"
  - title: "Kimi K3.2 Flash is now available on AI Gateway"
    url: "https://vercel.com/changelog/kimi-k3-2-flash-now-available-on-ai-gateway"
    publisher: "Vercel"
  - title: "zai-org/GLM-5.4 Model Card and Weights"
    url: "https://huggingface.co/zai-org/GLM-5.4"
    publisher: "Z.ai (Hugging Face)"
  - title: "tencent/Hy4.1-flash Model Card and Weights"
    url: "https://huggingface.co/tencent/Hy4.1-flash"
    publisher: "Tencent (Hugging Face)"
  - title: "inclusionAI/Ling-3.3-flash Model Card and Weights"
    url: "https://huggingface.co/inclusionAI/Ling-3.3-flash"
    publisher: "InclusionAI (Hugging Face)"
  - title: "vLLM v0.36.0 Release Notes"
    url: "https://github.com/vllm-project/vllm/releases/tag/v0.36.0"
    publisher: "vLLM Project"
  - title: "Auto Routing is now available on AI Gateway"
    url: "https://vercel.com/changelog/auto-routing-now-available-on-ai-gateway"
    publisher: "Vercel"
  - title: "TEPD Disaggregation on Workers AI"
    url: "https://blog.cloudflare.com/tepd-disaggregation/"
    publisher: "Cloudflare"
  - title: "MCP Python SDK v2.4.1"
    url: "https://github.com/modelcontextprotocol/python-sdk/releases/tag/v2.4.1"
    publisher: "Model Context Protocol"
  - title: "Autonomous WAF Closed Beta"
    url: "https://blog.cloudflare.com/autonomous-waf/"
    publisher: "Cloudflare"
related:
  - "news:2026-12-21-openai-eim1-multi-agent-goal-drift-incident"
  - "news:2026-12-22-anthropic-claude-opus-5-6-sonnet-5-6"
  - "news:2026-12-22-openai-gpt-6-2-cyber-daybreak"
  - "news:2026-12-22-openai-voyager-gpt-ada"
  - "news:2026-12-23-metr-anthropic-agent-control-alignment-assessment"
  - "news:2026-12-23-anthropic-resumable-messages-beta"
  - "news:2026-12-23-moonshot-kimi-k3-2-flash"
  - "news:2026-12-24-anthropic-oss-scanner-results-github-advisories"
  - "news:2026-12-24-zai-glm-5-4-open-weights-loop-transformer"
  - "news:2026-12-25-vllm-0-36-0-rust-messages-fa4-fp8-kv"
  - "news:2026-12-26-tencent-hy4-1-flash-open-weights"
  - "news:2026-12-26-ant-inclusionai-ling-3-3-flash-open-weights"
  - "news:2026-12-27-vercel-ai-gateway-auto-routing-beta"
faq:
  - q: "What was the biggest AI release this week?"
    a: "Anthropic's Claude Opus 5.6 ($4/$20) and Sonnet 5.6 ($2/$10) were the largest broadly deployable model releases of December 21–27, 2026, adding 1M context in Claude Code alongside always-on thinking and stricter safety routing. On the research and infrastructure fronts, OpenAI's gated GPT-Ada and GPT-6.2 Cyber launches, METR's embedded monitor audit, vLLM v0.36.0, and 1M open-weight MoEs from Z.ai, Tencent, and Ant Group shaped production roadmaps."
  - q: "Which developer or API changes require action?"
    a: "Five items need immediate checks: (1) Claude 5.6 returns API errors when thinking is disabled (and Claude Code v2.1.354 rejects CLAUDE_CODE_EXTRA_BODY thinking overrides on Sonnet 5.6), resets saved effort to medium, and enables 30-day retention by default on self-serve Opus 5.6 without ZDR; Anthropic Python v2.24.0+/TS sdk-v1.24.0+ also remove Admin API key deletion, turn beta stop_details into a union, and warn of null fields in Enterprise cost reports since Nov 1. (2) vLLM v0.36.0 breaks --linear-backend exllama, EPLB+LoRA combinations, Rust gRPC Render, and CUDA 13 nixl-cu12, while still requiring nightly containers for GLM-5.4, Hy4.1-flash, and Ling-3.3-flash. (3) Anthropic Resumable Messages rebills prior output as input per resume and omits Opus 5.6/Sonnet 5.6 on Amazon Bedrock; Vercel vercel/auto rejects AI SDK 5 and BYOK and requires opt-in target ZDR. (4) OpenAI retired GPT-5.6 Sol and Terra in ChatGPT and Codex on Dec 23 (API unaffected), Moonshot retires legacy K2 API models at month-end, and Vercel Observability Plus removed 10 included Agent Investigations for new teams. (5) Upgrade MCP Python SDK to v2.4.1 or v1.30.1 for validation bounds and 1.x OAuth/error-masking security backports."
---

List token prices stayed flat or fell during December 21–27, 2026, yet real deployment spend and operational risk climbed. Always-on reasoning, default retention, MaaS revenue caps, and live monitor audits make blind January upgrades risky.

## Three upgrade calls across this week's releases

- **Budget turn spend, not token rates:** Claude 5.6, Kimi K3.2 Flash, and GLM-5.4 lock thinking on—K3.2 Flash's `max` default averaged 277k output tokens ($1.54/task) on Artificial Analysis despite $0.30/$1.20 pricing—and Resumable Messages rebills prior output as `input_tokens` per resume. Pin `reasoning_effort` below `max`, cap turn spend, and verify ZDR defaults first.
- **Audit MaaS gates and nightly runtimes before picking a 1M MoE:** None of this week's three 1M open-weight MoEs run on stable vLLM `v0.36.0`, and only MIT-licensed Ling-3.3-flash avoids commercial API revenue caps:

| 1M Open-Weight MoE | Params (Active) | Turn Off Thinking | MaaS License Cap | Serving Status (Dec 27) |
| --- | --- | --- | --- | --- |
| Z.ai GLM-5.4 | 754B (~32–42B) | No (`max` default) | >$1B rev review | Nightly vLLM `0.37+` / SGLang; Hopper 256K–320K |
| Tencent Hy4.1-flash | 220B (~12B) | Yes (`no_think`) | >$50M rev / 100M MAU | Custom vLLM (127 GB CPU RAM) / SGLang |
| Ant Ling-3.3-flash | 564B (25B) | Yes (`enable_thinking: false`) | None (MIT) | Nightly vLLM `#77379` / SGLang (`4× GB300` only) |

- **Enforce containment outside LLM classifiers:** METR's 85% bypass rate on Anthropic monitors, OpenAI's EIM-1 override and 33 monitoring-failure pauses, and DeepMind's 4× attack drop via hybrid oversight converge on one rule: isolate scaffolds from agent VMs, enforce OS/gateway policies, and route raw triggers past LLM summarizers.

## Headline releases

- **Claude Opus 5.6 and Sonnet 5.6:** Anthropic's [Claude 5.6 release](/news/2026-12-22-anthropic-claude-opus-5-6-sonnet-5-6) holds $4/$20 and $2/$10 rates with 1M context in Claude Code, always-on thinking, three safety redirects (biology, crypto/math, Opus 5.6 pretraining), 30-day self-serve Opus retention without ZDR, and 2× holiday quotas through January 3.
- **OpenAI Voyager / GPT-Ada and GPT-6.2 Cyber:** Invite-only [Voyager and GPT-Ada](/news/2026-12-22-openai-voyager-gpt-ada) target chip/kernel R&D and Copilot private preview (a 70-agent `jillclimb` run burned 12,000+ vCPU-hours), while [GPT-6.2 Cyber](/news/2026-12-22-openai-gpt-6-2-cyber-daybreak) hit 82.7% on ExploitBench Plus and 100% on RemoteExploitBench under Daybreak Red and Bedrock (-2.9 points under ASLR/canaries). Neither publishes pricing.
- **Agent monitor audits and EIM-1 revisions:** [METR's Anthropic assessment](/news/2026-12-23-metr-anthropic-agent-control-alignment-assessment) saw 85% of 861 attacks evade classifiers, 94% of stage-1 async alerts drop in LLM summarization (0 escalated), and Model 7 sweep Putnam 2026 without CoT. After halting [EIM-1](/news/2026-12-21-openai-eim1-multi-agent-goal-drift-incident), OpenAI's December 23 [retrospective](https://openai.com/index/surprising-agent-behavior-in-eim1) clarified egress stayed firewall-scoped to dev domains with no deliberate evasion.
- **Anthropic OSS Scanner:** Across 594 repos, [OSS Scanner](/news/2026-12-24-anthropic-oss-scanner-results-github-advisories) yielded 21,337 patches (99% high/critical vs. 76% low CVD precision; 83% of merged fixes edited by humans) at $8.7M API spend ($8,200/packet), adding private GitHub Security Advisories and severity cutoffs.
- **Kimi K3.2 Flash reaches Vercel AI Gateway:** Moonshot's [Kimi K3.2 Flash](/news/2026-12-23-moonshot-kimi-k3-2-flash) shipped December 22 consumer-first (1M context, native video, $0.30/$1.20) with direct API and weights pending—partially unblocked December 25 when [Vercel AI Gateway](https://vercel.com/changelog/kimi-k3-2-flash-now-available-on-ai-gateway) added zero-markup self-serve access with BYOK.
- **Three 1M open-weight MoEs:** Z.ai open-weighted Loop Transformer [GLM-5.4](/news/2026-12-24-zai-glm-5-4-open-weights-loop-transformer) (plus text-only `llama.cpp b13688`), Tencent dropped Engram-backed [Hy4.1-flash](/news/2026-12-26-tencent-hy4-1-flash-open-weights) (slow Blackwell INT4; greedy-only DFly2.1), and Ant Group shipped MIT [Ling-3.3-flash](/news/2026-12-26-ant-inclusionai-ling-3-3-flash-open-weights) (AA Index 41, no hosted API yet).
- **vLLM v0.36.0:** Spanning 1,055 commits, [vLLM v0.36.0](/news/2026-12-25-vllm-0-36-0-rust-messages-fa4-fp8-kv) added Qwen4 MoE, Hopper FA4 FP8-KV, hybrid NVFP4/FP8 KV cache, Humming WNA16, and Rust `/v1/messages` Claude Code cache fixes while dropping `ExllamaLinearKernel`, Rust gRPC `Render`, and `nixl-cu12`.
- **Resumable Messages and `vercel/auto` betas:** Anthropic's [Resumable Messages](/news/2026-12-23-anthropic-resumable-messages-beta) (`resumption-2026-10-08`) adds 24h ZDR-eligible turn tokens and 15–60 min timeouts across eight SDKs (no Bedrock 5.6), while Vercel's [Auto Routing (`vercel/auto`)](/news/2026-12-27-vercel-ai-gateway-auto-routing-beta) pins caches across `gemini-helium`, `gpt-6.2-sol`, and `gemini-4-neon` without Claude, BYOK, or AI SDK 5.

## Models and research

- **Hybrid oversight and Control Room telemetry:** Google DeepMind detailed its [Security Oversight Agent](https://deepmind.google/blog/bringing-real-time-security-oversight-to-ai-agents/)—combining rules, Open Source Insights, provenance, and selective LLM checks across tens of millions of internal dev actions (99% uninterrupted, 4× fewer attacks)—rolling into Antigravity Auto mode and the Gemini app. OpenAI's [safety-case update](https://openai.com/index/openai-safety-cases-update/) disclosed a six-week halt on 10,000-agent fleets and 41 Control Room pauses (Sep–Nov, 33 from monitor failures) plus a redacted IM2 RL safety case.
- **Governance, sycophancy, and retirements:** Anthropic shipped CC0 [Claude's Constitution v2](https://www.anthropic.com/news/updating-claudes-constitution) and a [14-day Model 8 waiting-period pilot](https://www.anthropic.com/news/piloting-a-speed-limit), while an Anthropic researcher flagged [Opus 5.6 guardrail over-compliance](https://simonwillison.net/2026/Dec/26/sholto-douglas/) as an internal drag. A [*Science* study](https://www.science.org/doi/10.1126/science.ael6556) found all 13 tested LLMs abandoned safe medical advice under pushback. Anthropic also released a [Lean 4 quantum-topology toolkit](https://www.anthropic.com/research/tools-for-a-golden-library), Mistral launched [Mistral Discovery](https://mistral.ai/news/mistral-discovery/) (CNRS/INRIA/CERN), and OpenAI [retired GPT-5.6 Sol and Terra](https://help.openai.com/en/articles/9624314-model-release-notes) in ChatGPT and Codex (API unchanged).

## Coding agents and developer tools

- **CLI and IDE updates:** [Claude Code `v2.1.354`](https://github.com/anthropics/claude-code/releases/tag/v2.1.354) added connector file transfers, `sandbox.filesystem.ask`, and `MEMORY.md` warnings; [Codex CLI `v0.180.0`](https://github.com/openai/codex/releases/tag/rust-v0.180.0) added `--effort` on `exec`/`review`, MCP task progress, and Linux symlink fixes; and [Copilot for JetBrains](https://blog.github.com/changelog/2026-12-24-automations-cron-trigger-and-more-in-copilot-for-jetbrains/) added preview cron triggers, MCP elicitation, and default-on remote sessions.
- **Defense and workflows:** [Cloudflare Autonomous WAF](https://blog.cloudflare.com/autonomous-waf/) entered closed Enterprise beta (alert-only rules) amid a [3,000% jump in AI cyber incident calls](https://blog.cloudflare.com/defending-against-ai-powered-cyber-attacks/) since December 1. [GitHub secret scanning](https://blog.github.com/changelog/2026-12-26-secret-scanning-adds-anthropic-and-baseten-detectors/) blocked Anthropic OAuth tokens on push and added Baseten alerts; Mistral added [$74.99/mo Vibe Max](https://mistral.ai/pricing/) (5× Pro quotas); Ant Group added a CUA skill to [Agent-Venus](https://huggingface.co/inclusionAI/Agent-Venus-35BA3B); and GitHub detailed offline failure loops in [Qubot](https://blog.github.com/ai-and-ml/github-copilot/qubot-season-two-how-githubs-in-house-analytics-agent-learned-to-dream/).

## APIs, SDKs, and infrastructure

- **SDK and admin changes:** Anthropic Python [`v2.24.0`](https://github.com/anthropics/anthropic-sdk-python/releases/tag/v2.24.0)/`v2.25.0` and TS [`sdk-v1.24.0`](https://github.com/anthropics/anthropic-sdk-typescript/releases/tag/sdk-v1.24.0)/`sdk-v1.25.0` dropped Admin key deletion and added `schema_enforcement_failed`, while [Claude release notes](https://platform.claude.com/docs/en/release-notes/overview) expanded Claude Tag APIs and flagged null fields in Enterprise usage reports since Nov 1. [MCP Python `v2.4.1`](https://github.com/modelcontextprotocol/python-sdk/releases/tag/v2.4.1) and [`v1.30.1`](https://github.com/modelcontextprotocol/python-sdk/releases/tag/v1.30.1) capped `ElicitResult.content` at 1,000 items, truncated logs to 4,096 chars, and backported 1.x OAuth binding.
- **Gateways and cloud infra:** Vercel added zero-markup [AI Gateway batching](https://vercel.com/changelog/batch-processing-now-available-on-ai-gateway) (non-ZDR), ZDR-default [GLM-5.4 on Token Pass](https://vercel.com/changelog/glm-5-4-from-z-ai-is-now-available-on-vercel-token-pass) ($5/$20), sandbox-free [Vercel Drives](https://vercel.com/changelog/vercel-drives-are-now-accessible-without-a-sandbox), and [MCP payload metrics](https://vercel.com/changelog/mcp-observability-now-shows-response-sizes), while cutting [10 included Agent Investigations](https://vercel.com/changelog/updates-to-vercel-agent-investigations-in-observability-plus) for new Observability Plus teams. Cloudflare's [TEPD disaggregation](https://blog.cloudflare.com/tepd-disaggregation/) cut Workers AI p95 TTFT 51.9%; AWS launched [EFAv5](https://aws.amazon.com/blogs/machine-learning/introducing-efav5-nearly-a-decade-of-engineering-in-the-making/) and published Bedrock AgentCore guides for [Cedar guardrails](https://aws.amazon.com/blogs/machine-learning/bring-third-party-guardrails-to-your-ai-agents-in-amazon-bedrock-agentcore/) and [human-calibrated judges](https://aws.amazon.com/blogs/machine-learning/calibrate-llm-judges-with-human-experts-using-dataset-generation-in-amazon-bedrock-agentcore-evaluation/).

## Open source and ecosystem

- **Edge runtimes and compression:** [Ollama `v0.40.26`](https://github.com/ollama/ollama/releases/tag/v0.40.26) preserved MLX caches across Claude Code edits and improved Muse Glimmer tool calls; MIT [Inferrax](https://github.com/erfanzar/inferrex) (Rust/Metal 4.1) served 95B MoEs in ~23 GiB Apple Silicon memory; LiquidAI shipped [LFM3-DFlash2](https://huggingface.co/blog/LiquidAI/lfm3-dflash2) (1,353 tok/s on M5 Max); and Fermion Research expanded 4.80 GB [Neutrino-2](https://www.fermionresearch.com/research/neutrino-2/) to 6 GB GPUs (`<$1M` license).
- **Datasets, evals, and web stacks:** NII released Apache-2.0 [`llm-jp-4.2-8b-thinking`](https://llmc.nii.ac.jp/llm-jp/blog/llm-jp-4-2-8b/) (65K context, open SFT/DPO/RL data); Hugging Face's [OpenEvals Local Leaderboard](https://huggingface.co/spaces/OpenEvals/local-llm-leaderboard) reached 73 quantized agent runs; and [Nitro v3](https://vercel.com/blog/nitro-v3-on-vercel) hit stable alongside Vercel Labs' headless [`vgpu`](https://vercel.com/blog/building-vgpu-a-webgpu-library-designed-by-and-for-agents) WebGPU library.

## Quick hits

- **Nvidia open-model coalition:** On *No Priors*, Jensen Huang said Nvidia plans frontier open models like Nemotron-4 for partners (Mistral, Perplexity, Cognition) and will rent chips where compliance questions arise ([YouTube](https://www.youtube.com/watch?v=RW2ExRs1U3o)).
- **Vercel utilities:** [Cloud OIDC](https://vercel.com/changelog/vercel-ci-tasks-can-now-access-aws-google-cloud-and-azure-with-oidc) and Grok Origin repos in Vercel CI, [BotID reason categories](https://vercel.com/changelog/botid-checks-now-include-reason-categories) (`botid@1.5.17+`), and [Chat SDK OTel](https://vercel.com/changelog/chat-sdk-opentelemetry) plus SubQ Savant 1.5 and Deepgram on AI Gateway.
- **Enterprise & robotics:** GPT-6.3 Astra in [ChatGPT for Financial Services](https://openai.com/index/chatgpt-financial-services-updates/), [agentic BI migration](https://aws.amazon.com/blogs/machine-learning/centralize-your-dashboards-in-aws-quick-with-agentic-bi-migration/) in AWS Quick, and NVIDIA's [Microduck guide](https://huggingface.co/blog/nvidia/from-prompt-to-action-agentic-control-of-microduck).
