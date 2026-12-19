---
title: "Anthropic Will Block LLM Pretraining Research on Its Next Opus"
description: "Claude's next Opus model will block LLM pretraining work by default. API developers can opt in to fallback, and Anthropic has changed model training too."
kind: "update"
category: "models"
date: "2026-12-19"
author: "Imtiaz Rayhan"
topics:
  - "ai-safety-security"
  - "llm-app-dev"
audience:
  - "developers"
  - "ai-engineers"
tags:
  - "anthropic"
  - "claude-opus"
  - "safeguards"
  - "pretraining"
summary: "Anthropic said on December 18, 2026 that its next Opus model will block LLM pretraining research for all users by default. Blocks will be visible, and Claude apps will fall back to an earlier model."
keyTakeaways:
  - "The blocks cover LLM pretraining data, tokenizers, model architectures, optimizers, and scaling, at all model sizes."
  - "Anthropic says coding and ML work on non-LLM models, such as recommendation or fraud-prevention systems, is not targeted."
  - "Blocked work falls back to an earlier Claude model automatically in Anthropic's apps, and API developers can opt in."
  - "Since Claude Fable 5.2, Anthropic has also changed training of public models to slow their improvement at LLM research and development."
  - "Most reinforcement learning and kernel work is not blocked on the next Opus, but Anthropic says more blocks may come."
sources:
  - title: "Expanding our safeguards on AI research"
    url: "https://www.anthropic.com/news/expanding-safeguards-ai-research"
    publisher: "Anthropic"
faq:
  - q: "Are these blocks active on current Claude models?"
    a: "The announced blocks start with the next Opus model. The training changes are separate and have applied to publicly released models since Claude Fable 5.2."
  - q: "Will a block be silent?"
    a: "No. Anthropic says any blocks will be visible to the user, and it says an earlier safeguard from June that weakened responses without telling users was the wrong choice."
  - q: "Does this affect ordinary ML engineering?"
    a: "Anthropic says work on non-LLM models is not targeted. It also warns the blocks may flag some work it did not mean to block, especially LLM training work."
---

Anthropic is widening its limits on using Claude for AI research. In a post dated December 18, 2026, co-founder and Responsible Scaling Officer Sam McCandlish says that starting with the next Opus model, Claude will block research on LLM pretraining.

## What changed

The blocks cover work on LLM pretraining data, tokenizers, model architectures, optimizers, and scaling, at all model sizes. They apply to all users by default, partly because Anthropic says it often can't tell who is behind a request.

Coding and ML work on non-LLM models, such as financial models, recommendation systems, and fraud-prevention tools, is not targeted. Most reinforcement learning and kernel work is not blocked on the next Opus, though Anthropic says further blocks may follow, possibly including RL.

When a block fires, the user will see it. In Anthropic's apps, the blocked work falls back to an earlier Claude model automatically. API developers can opt in. The post does not name the fallback model or describe the API setting, and it describes no exemption or verification program.

## Training changes already shipped

Separately from blocks, Anthropic says that since Claude Fable 5.2 it has changed how it trains publicly released models to slow their improvement at LLM research and development, including pretraining methods, AI architectures, and kernels. These changes limit what the model knows rather than how it responds to a given request. Its internal evaluations found results on hallucination, coding, and traditional ML within noise of a version without the changes.

Anthropic's concern is "compute multipliers," algorithmic improvements that cut the compute needed to train a model. It cites the spread of dangerous models, progress outpacing human control, and helping China catch up. Internal research models do not carry these limits.

The same post says Anthropic delayed its next major pretraining run by at least six weeks, mainly for model-weight security and alignment, and is testing a 14-day waiting period before using new frontier models for capabilities research.

## Why it matters for builders

If your product or research pipeline asks Claude to help train language models, including small ones, plan for the next Opus to refuse parts of it. The "all model sizes" wording matters: a hobby-scale tokenizer or a tiny research transformer is in scope on the post's own description.

Before switching model IDs, run your real training-related prompts against the new Opus when it ships and count the blocks. Include adjacent tasks such as dataset filtering and optimizer debugging, since Anthropic expects some false positives. If you use the API fallback, log which model actually answered each request. Otherwise evals and cost reports can mix two models under one label.

Teams doing LLM training work should also keep a second model path that they have tested, rather than depending on a single provider for that slice of their workload.
