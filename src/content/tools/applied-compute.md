---
name: "Applied Compute"
title: "Applied Compute"
description: "Custom AI model training and inference platform (AC2) for post-training open models, dedicated Blackwell serving, and workload-trained model routers."
date: 2026-12-01
updated: "2026-12-17"
reviewed: "2026-12-17"
url: "https://www.appliedcompute.com"
pricing: "enterprise"
category: "platform"
os: ["Web"]
color: "blue"
topics: ["mlops-ai-infra", "llm-app-dev"]
audience: ["ai-engineers"]
tags: ["inference", "fine-tuning", "rl", "open-models", "gpu", "openai-compatible", "routing"]
featured: false
alternativeTo: ["together-ai", "fireworks-ai", "baseten", "modal", "groq"]
sameAs:
  - "https://docs.appliedcompute.com"
  - "https://www.linkedin.com/company/applied-compute"
  - "https://x.com/appliedcompute"
related: ["guide:best-llm-inference-providers-2026", "guide:self-host-vs-api-llm", "guide:deploying-llms-to-production", "guide:finetune-vs-rag-vs-prompt", "tool:together-ai", "tool:fireworks-ai", "tool:baseten"]
keywords: ["Applied Compute", "AC2", "Applied Compute Agent Cloud", "AC2 Inference", "AC2 Routers", "open-weight LLM inference", "enterprise RL post-training"]
summary: "Applied Compute is a custom AI model training and inference platform that trains open models on a company's own work, serves them on dedicated reserved NVIDIA Blackwell GPUs through its Applied Compute Agent Cloud (AC2), and leaves the customer owning the result. In November 2026, Palo Alto Networks announced a definitive $4.5 billion all-stock agreement to acquire Applied Compute."
faq:
  - q: "What is Applied Compute (AC2)?"
    a: "Applied Compute is a custom AI model training and inference platform that trains open models on a company's own work, serves them, and leaves the customer owning the result. Its Applied Compute Agent Cloud (AC2) is a training and inference cloud for open-weight models unifying post-training (GRPO, SFT, on-policy self-distillation, and multi-teacher distillation using hosted harnesses or Bring Your Own Harness), dedicated serving, workload-trained routing, and continuous improvement."
  - q: "Is Applied Compute OpenAI- and Anthropic-compatible?"
    a: "AC2 Inference deployments expose an OpenAI-compatible Chat Completions endpoint at https://inference.appliedcompute.com/v1/chat/completions using project-qualified serving names (<project>/<name>). AC2 Routers (in private beta as of December 2026) accept OpenAI Chat Completions and Responses requests at https://router.appliedcompute.com/v1 and pass through Anthropic Messages requests at https://router.appliedcompute.com/anthropic/rtr_<router-id> to targets that support that API, including Claude Code."
  - q: "How is Applied Compute priced?"
    a: "As of December 2026, AC2 is in private beta, which you [ask to join](https://www.appliedcompute.com/beta), with no self-serve sign-up. Cluster access and organization rates are arranged through an Applied Compute contact, and the inference page shows only illustrative list prices. AC2's FAQ states that run charges depend on compute usage, model API usage, and organization rates (shown per run in the console's Usage view), while the admin billing SDK tracks compute ACUs, model API and sandbox costs, and hosted inference GPU-hours and token usage."
  - q: "Did Palo Alto Networks acquire Applied Compute?"
    a: "On November 18, 2026, Palo Alto Networks announced a definitive agreement to acquire Applied Compute in an all-stock transaction valued at $4.5 billion, subject to regulatory clearance and customary closing conditions, with closing expected in Palo Alto Networks' fiscal third quarter of 2027. Palo Alto Networks said Applied Compute will continue serving AI-native companies, digital natives, and large enterprises."
---

[Applied Compute](https://www.appliedcompute.com) is a custom AI model training and inference platform that trains open models on a company's own work, serves them, and leaves the customer owning the result. Its **Applied Compute Agent Cloud (AC2)** is a training and inference cloud for open-weight models, unifying post-training, serving, routing, and continuous improvement so the same harness, numerical setup, and trace loop span training and serving. Founded by former OpenAI researchers Yash Patil, Rhythm Garg, and Linden Li, Applied Compute focuses on AI-native companies and enterprise AI teams that want to train, run, and own custom models rather than call static frontier APIs.

On November 2, 2026, Applied Compute announced it had reached a $100 million annualized revenue run rate in under 18 months — with customers including Microsoft, DoorDash, Shopify, Harvey, Cognition, and Clay — serves more than 1 trillion tokens a day on AC Inference, and raised $350 million at a $3.25 billion valuation with NVIDIA participating. Its published case studies report a Benchling model finishing 11 points above the strongest frontier model evaluated on BenchBench-Protocol, Harvey reaching better quality at less than half the inference cost on Review Table, and a custom router cutting Clay's inference costs by up to 47 percent (all company-reported figures). On November 18, 2026, Palo Alto Networks announced a definitive agreement to acquire Applied Compute in an all-stock transaction valued at $4.5 billion (subject to adjustments; expected to close in Palo Alto Networks' fiscal Q3 2027), saying Applied Compute will continue serving AI-native and enterprise customers while CEO Yash Patil will become Co-Chief AI Officer upon close.

## Highlights

- **Dedicated open-weight serving (AC2 Inference).** As an inference provider for fine-tuned open-weight models, AC2 Inference deploys catalog open-weight models or promoted AC2 training checkpoints onto dedicated reserved NVIDIA Blackwell GPUs by default, with fixed replica counts or concurrency-based autoscaling (`ScalingConfig`), speculative decoding for low-latency serving (custom, user-supplied, or OSS speculators), North America and Europe region locking, and 99.9% availability targets with custom SLAs. Deployments answer OpenAI-compatible Chat Completions requests at `https://inference.appliedcompute.com/v1/chat/completions` using project-qualified `<project>/<name>` serving names. As of December 2026, the AC2 serving catalog lists 9 models across Moonshot AI (Kimi K3, bring-your-own weights), Z.ai (GLM-5.3, GLM-5.3-Flash), DeepSeek (DeepSeek-V4.1-Flash), NVIDIA (Nemotron 3 Ultra, Nemotron 3.5 Lightning), OpenAI (GPT-OSS 120B), and Qwen (Qwen3.8-27B, Qwen3.6-35B-A3B).
- **Post-training and continuous improvement.** Supports **GRPO** (RL from harness grader scores), **SFT** (supervised fine-tuning from conversations), **OPSD** (on-policy self-distillation from a teacher model), and **MOPD** (distilling several specialist checkpoints into one student), alongside VLM training and separate-access decision-model training. As of December 2026, AC2 lists 26 self-serve training entries (19 models, seven with a vision variant) spanning Kimi K3 and K3.1 Pro, Amazon Ergo, Meta Muse Spark Open, GLM-5.3 and GLM-5.3-Flash, Inkling 2 Small, DeepSeek-V4.1-Flash, NVIDIA Nemotron (3 Ultra, 3 Super, 3.5 Lightning, 3 Nano), Qwen 3 through 4, and Perplexity `pplx-decider-v1-27b`. Harnesses can run hosted in AC2 sandboxes or inside your own infrastructure via **Bring Your Own Harness (BYOH)**, with **Ari** (AC2's in-console research agent) inspecting runs and rollouts. Checkpoints promote straight to inference or download as Hugging Face model directories via `ac2 checkpoints download`.
- **Workload-trained model routers (AC2 Routers).** In private beta as of December 2026 (requiring access from Applied Compute), routers place a single stable endpoint (`rtr_<router-id>`) in front of multiple deployments or external OpenAI models to cut inference costs at scale. Supported policies include `decision_model`, `classifier` (trained on your traffic), `weighted` (up to 10 targets), and `shadow` rollouts. Routers accept OpenAI Chat Completions and Responses requests at `https://router.appliedcompute.com/v1` and pass through Anthropic Messages requests at `https://router.appliedcompute.com/anthropic/rtr_<router-id>` unchanged to targets that support that API, with `X-Conversation-Id` stickiness and per-router rate limits.
- **Enterprise deployment, ZDR, and compliance.** Supports serverless, VPC, and BYOC deployment options (including your own Kubernetes cluster or object storage arranged with Applied Compute), SSO with optional SCIM provisioning, role-based access control, and per-deployment **zero data retention (ZDR)** (`ac2 inference retention ... --zdr`) that excludes request and response bodies from telemetry. Applied Compute's [trust center](https://trust.appliedcompute.com) lists **SOC 2 Type II**, **ISO 42001**, **ISO 27001**, **ISO 27701**, and **HIPAA**.
- **Read-only MCP server and CLI.** The `ac2` CLI installs a read-only MCP server (`ac2 mcp install` for Cursor, Claude Code, Codex, and VS Code, or direct HTTP at `https://api.appliedcompute.com/v1/mcp/`) so coding agents can inspect projects, runs, deployments, traces, metrics, ClickHouse SQL analytics, and AC2 docs.

## In an AI-assisted workflow

Deploy a catalog open-weight model from the `ac2` CLI and call it over the OpenAI-compatible endpoint (adapted from AC2's serving docs):

```bash
ac2 -p my-project inference deploy --name chat --model Qwen/Qwen3.8-27B

curl https://inference.appliedcompute.com/v1/chat/completions \
  -H "Authorization: Bearer $AC2_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "my-project/chat",
    "messages": [{"role": "user", "content": "Hello"}],
    "max_tokens": 128
  }'
```

To point Claude Code at an AC2 Router (once router access is enabled and every target behind it accepts Anthropic Messages requests):

```bash
export ANTHROPIC_BASE_URL=https://router.appliedcompute.com/anthropic/rtr_<router-id>
export ANTHROPIC_AUTH_TOKEN=$AC2_API_KEY
export CLAUDE_CODE_GATEWAY_HINT_HEADERS=1
claude
```

To let Claude Code inspect AC2 runs, traces, deployments, and docs through the read-only MCP server, run `ac2 mcp install --agent claude` or `claude mcp add ac2 ac2 mcp`.

## Pricing

As of December 2026, AC2 is in [private beta](https://www.appliedcompute.com/beta) with no self-serve sign-up. Cluster access and per-organization rates are arranged through an Applied Compute contact. The cost calculator on `www.appliedcompute.com/inference` shows illustrative list prices per million tokens and states that any pricing shown is for example purposes only rather than guaranteed pricing. AC2's FAQ notes that run charges reflect compute usage, model API usage, and your organization's rates (visible by run in the console's Usage view), while the admin billing SDK (`client.billing`) also exposes compute ACUs, sandbox usage, and hosted inference usage (`gpu_hours` and `token_usd`).

## Good to know

- **Enterprise onboarding and private SDK.** The quickstart requires AC2 cluster access from an Applied Compute contact, and `ac2 login` configures credentials for the private Python SDK (`ac2.sdk`). Teams looking for instant credit-card serverless tokens on a 100+ model catalog will find a faster start on [Together AI](/tools/together-ai) or [Fireworks AI](/tools/fireworks-ai).
- **Pending Palo Alto Networks acquisition.** Announced on November 18, 2026 ($4.5 billion all-stock deal, subject to adjustments), closing is subject to regulatory clearance and expected in Palo Alto Networks' fiscal Q3 2027. Palo Alto Networks states Applied Compute will continue serving AI-native and enterprise customers and that CEO Yash Patil will become Co-Chief AI Officer upon close; factor that integration roadmap into multi-year commitments.
- **Deployments stay running until deleted.** Closing your terminal does not stop remote training runs, evals, or inference deployments — stop or delete them explicitly with `ac2 inference delete`, `ac2 train stop`, or `ac2 eval stop`.
- **ZDR and live monitoring.** Enabling zero data retention (`--zdr`) on an inference deployment excludes request and response bodies from telemetry. AC2's judge monitors need those records, so they can't run on ZDR traffic, while [probes](https://docs.appliedcompute.com/platform/serving/monitoring.md), which score every reply from the model's own activations, still work.
- **Kimi K3 and Routers caveats.** In the serving catalog, `moonshotai/Kimi-K3` requires customers to bring their own weights. AC2 Routers are in private beta as of December 2026 and require separate enablement; routing decisions time out with HTTP `504` after 30 seconds, and router request bodies must be uncompressed and are capped at 128 MiB.

For how Applied Compute compares with Groq, fal, Cerebras, Together AI, Fireworks AI, Baseten, Modal, and Replicate, see [the best LLM inference providers in 2026](/guides/comparisons/best-llm-inference-providers-2026).
