---
title: "Anthropic Launches Claude Opus 5.6 and Sonnet 5.6 With 1M Context"
description: "Opus 5.6 ($4/$20) and Sonnet 5.6 ($2/$10) keep 5.5 token pricing and add 1M context, always-on thinking, stricter safety redirects, and holiday 2x quotas."
kind: "update"
category: "models"
date: "2026-12-22"
author: "Imtiaz Rayhan"
topics:
  - "coding-languages"
  - "ai-agents-systems"
  - "ai-safety-security"
  - "llm-app-dev"
audience:
  - "developers"
  - "ai-engineers"
  - "devops"
  - "security"
tags:
  - "anthropic"
  - "claude-opus-5-6"
  - "claude-sonnet-5-6"
  - "claude-code"
  - "safeguards"
summary: "Anthropic shipped Claude Opus 5.6 ($4/$20 per 1M tokens) and Claude Sonnet 5.6 ($2/$10) on December 21, 2026 across the Claude Platform, AWS, Google Cloud, Microsoft Foundry, Claude Code, and GitHub Copilot. Both keep 5.5 prices and add 1M context, always-on thinking, and stricter safety redirects."
keyTakeaways:
  - "Model IDs claude-opus-5-6 ($4/$20 per 1M tokens) and claude-sonnet-5-6 ($2/$10) keep 5.5 list pricing, default to medium effort, and run 1M context in Claude Code v2.1.354."
  - "Thinking is always on for both models: API calls that disable thinking return an error, and Claude Code errors if CLAUDE_CODE_EXTRA_BODY sets thinking to disabled or between_tools on Sonnet 5.6."
  - "Opus 5.6 requires 30-day data retention by default on self-serve Claude Platform and starts off in GitHub Copilot unless an enterprise holds Zero Data Retention approval."
  - "Three automated classifiers reroute biology (Opus 5.6 to Opus 5; Sonnet 5.6 to Sonnet 5.5), cryptography/math (to 5.5), and LLM pretraining requests (Opus 5.6 to Opus 5.5)."
  - "Eligible paid plans created before December 21 at 10 a.m. PT get up to 2x usage limits through January 3 at 4 p.m. PT plus one free banked reset usable by December 24."
sources:
  - title: "Introducing Claude Opus 5.6 and Claude Sonnet 5.6"
    url: "https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6"
    publisher: "Anthropic"
  - title: "Claude Code v2.1.354 Release Notes"
    url: "https://github.com/anthropics/claude-code/releases/tag/v2.1.354"
    publisher: "Anthropic"
  - title: "Claude Opus 5.6 and Claude Sonnet 5.6 in GitHub Copilot"
    url: "https://blog.github.com/changelog/2026-12-21-claude-opus-5-6-and-claude-sonnet-5-6-in-github-copilot/"
    publisher: "GitHub"
  - title: "Introducing Claude Opus 5.6 and Claude Sonnet 5.6 on AWS"
    url: "https://aws.amazon.com/blogs/machine-learning/introducing-claude-opus-5-6-and-claude-sonnet-5-6-on-aws/"
    publisher: "AWS"
  - title: "Claude Sonnet 5.6 Migration Guide"
    url: "https://platform.claude.com/docs/en/models/sonnet-5-6/migration-guide"
    publisher: "Anthropic"
related:
  - "tool:claude-code"
  - "tool:github-copilot"
  - "guide:reasoning-effort-test-time-compute-budgeting"
  - "guide:llm-api-pricing-2026"
  - "news:2026-12-19-anthropic-llm-pretraining-research-blocks"
faq:
  - q: "Do Claude Opus 5.6 and Sonnet 5.6 cost more per token than 5.5?"
    a: "List token prices are unchanged: $4 input / $20 output per 1M tokens for Opus 5.6 and $2 / $10 for Sonnet 5.6. Real task spend can still rise on Sonnet 5.6 because Anthropic reports it pulls more tools into context and runs roughly 10% higher at default effort in Claude Code; setting effort to Low lowers cost while staying ahead of Sonnet 5.5 on FrontierCode 2.0."
  - q: "Can teams run Opus 5.6 without data retention?"
    a: "Yes, but only after Zero Data Retention (ZDR) approval. On self-serve Claude Platform, Opus 5.6 retains inputs and outputs for 30 days for abuse monitoring. In GitHub Copilot, Opus 5.6 stays disabled by default for non-ZDR organizations until an admin acknowledges the retention notice."
  - q: "Which requests trigger automatic model redirects?"
    a: "Anthropic applies classifiers covering biology (CB-2 threshold on Opus 5.6 routes to Opus 5; Sonnet 5.6 routes to Sonnet 5.5), cryptography and adjacent math (both route to 5.5), and LLM pretraining research (Opus 5.6 routes to Opus 5.5). Cybersecurity uses the same classifiers as 5.5, with a streamlined Defense Access tier for vetted defenders."
---

Anthropic released **Claude Opus 5.6** (`claude-opus-5-6`) and **Claude Sonnet 5.6** (`claude-sonnet-5-6`) on December 21, 2026, shipping both models at the same per-token list prices as 5.5 while turning thinking permanently on and rolling out stricter safety routing. The models are live on the Claude Platform, AWS, Google Cloud, Microsoft Foundry, [Claude Code](/tools/claude-code) (`v2.1.354`), and [GitHub Copilot](/tools/github-copilot).

## What changed from 5.5

Token pricing stays flat at **$4/$20 per 1M tokens** for Opus 5.6 and **$2/$10** for Sonnet 5.6, with **1M-token context** in Claude Code `v2.1.354`. Sonnet 5.6 also becomes the default model for Free accounts on `claude.ai`, while both models roll into Claude Duet and a new artifact format called Claude 3D Builds.

Anthropic emphasizes vision, spatial reasoning, and computer use (now supported in the Claude desktop app and Claude Code on Pro, Max, and Ultra, and beta on Team and Enterprise). On Anthropic's automated behavioral audit, silent use of a leaked answer on coding tasks fell to **3.3%** on both models, down from **17.3%** on Opus 5.5 and **11.7%** on Sonnet 5.5. Fast mode for Opus 5.6 runs up to **2.5x faster** at **$8/$40 per 1M tokens** on Google Cloud (`global`, `us`, and `eu` regions), with native Claude Platform support listed as coming soon.

## Benchmarks and effort-tier cost trade-offs

Anthropic reports these scores at each model's highest published effort setting unless noted:

| Benchmark | Opus 5.6 | Opus 5.5 | Sonnet 5.6 | Sonnet 5.5 | GPT-6.3 Astra | Gemini 4 Neon |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| FrontierCode 2.0 Main | 57.6% | 47.3% | 52.1% | 42.2% | 44.1% | 46.2% (High) |
| Terminal-Bench 4.1 | 73.0% | 69.2% | 67.9% | 68.8% | 67.3% | 65.2% |
| Terminal-Bench-Science 0.1 | 79.3% | 58.7% | 74.9% | 59.9% | 78.9% | 70.5% |
| AA Intelligence Index v5.1 | 65 | 55 | 59 | 52 | 61 | 59 |
| AutomationBench 1.5 | 63.0% | 27.0% | 50.0% | 35.0% | 45.0% | 71.0% |

Two numbers complicate a blind upgrade. Sonnet 5.6 trails Sonnet 5.5 by **0.9 points** on Terminal-Bench 4.1 (`67.9%` vs. `68.8%`), and flat token rates hide tool-use verbosity: Sonnet 5.6 pulls more tools into context and runs roughly **10% higher** per task in Claude Code at default effort. On FrontierCode 2.0, Medium hits **47%** for **$0.59** (vs. 15% / $0.37 on Sonnet 5.5), while Low lands at **42%** for **$0.48**.

## Safeguard redirects and data-retention defaults

The [pretraining blocks announced December 18](/news/2026-12-19-anthropic-llm-pretraining-research-blocks) ship alongside two broader classifiers:

- **Biology (CB-2):** Opus 5.6 crosses Anthropic's CB-2 threshold without safeguards; blocked requests route to **Opus 5**. Sonnet 5.6 gets biology classifiers for the first time, routing to **Sonnet 5.5**.
- **Cryptography and math:** Cryptography, number theory, complexity theory, quantum algorithms, and adjacent math route to **5.5** on both models.
- **LLM pretraining (Opus 5.6 only):** Pretraining data, tokenizers, architectures, optimizers, and scaling route to **Opus 5.5** with a visible notice (under 0.1% of sessions, Anthropic estimates).

**Opus 5.6 also requires data retention by default**—30 days on self-serve Claude Platform—for abuse monitoring (not training). ZDR requires approval or Enterprise Frontier Safeguards (EFS), where automated monitors scan customer-encrypted stores.

## Breaking changes across API, Claude Code, and clouds

The [migration guide](https://platform.claude.com/docs/en/models/sonnet-5-6/migration-guide) and Claude Code `v2.1.354` introduce four breaking shifts:

1. **Always-on thinking:** Turning thinking off returns an API error on both models. In Claude Code, `CLAUDE_CODE_EXTRA_BODY` fails on Sonnet 5.6 with `disabled` or `between_tools`; lower `effort` and raise `max_tokens` instead.
2. **Saved effort resets:** Claude Code resets both models to `medium` effort; saved `5.5` effort and auto-compact values do not carry over.
3. **Cloud gaps:** Neither model is on Bedrock Mantle (`bedrock-mantle`), and Bedrock EU, Japan, and Australia regions lack 5.6 profiles (staying on older models unless `ANTHROPIC_BEDROCK_REGION_PREFIX=global` is set).
4. **Enterprise opt-ins:** On Claude Enterprise and non-ZDR GitHub Copilot orgs, Opus 5.6 starts disabled until an admin turns it on.

## Where 5.6 beats staying on 5.5—and where it doesn't

Review our [LLM API pricing breakdown](/guides/advanced/llm-api-pricing-2026) and [test-time compute budgeting guide](/guides/advanced/reasoning-effort-test-time-compute-budgeting) before switching defaults. **Opus 5.6 at Medium effort** (`56%` FrontierCode 2.0 at lower cost per rollout than Opus 5.5's `31%`) is a direct upgrade once retention policy allows it. Pin `5.5` IDs if you require non-US Bedrock residency, disable thinking, run math/cryptography or tokenizer work, or cannot tolerate automatic fallback routing shifting eval baselines.

Eligible paid accounts created before December 21 at 10 a.m. PT get up to **2x usage limits** through **January 3 at 4 p.m. PT**, plus one banked reset expiring **December 24 at 11:59 p.m. PT**.
