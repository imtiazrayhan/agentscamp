---
title: "Few-Shot vs Chain-of-Thought vs Structured Prompting: What to Use When (2027)"
seoTitle: "Few-Shot vs Chain-of-Thought vs Structured Prompting (2027)"
description: "When to reach for few-shot examples, chain-of-thought reasoning, or structured/output-constrained prompting — a 2027 decision guide to the core techniques."
author: "Imtiaz Rayhan"
date: 2026-06-04
updated: 2026-12-30
reviewed: 2026-12-30
color: "green"
topics: ["workflow-prompting"]
tags: ["prompting", "few-shot", "chain-of-thought", "structured-output", "comparison"]
featured: false
summary: "Few-shot teaches format and style by example; chain-of-thought trades tokens and latency for accuracy on multi-step reasoning; structured prompting constrains the output shape so code can parse it. They are complementary, not rivals. This 2027 guide maps each technique — plus reasoning-effort knobs and decision models — to the failure mode it fixes."
keyTakeaways:
  - "Few-shot prompting shows the model the shape of the answer with examples — the most reliable lever for fixing format, tone, and house-style drift."
  - "Chain-of-thought (\"think step by step\") lifts accuracy on multi-step reasoning for non-reasoning models, but adds tokens and latency and adds little on simple tasks."
  - "Structured prompting constrains the output to a schema so it's parseable downstream — back it with native structured-output/JSON mode, not just prose instructions."
  - "Late-2026 reasoning models handle chain-of-thought internally — and models like Claude 5.6 and GLM-5.4 lock thinking always on — so control depth with effort parameters rather than prompt phrases, and watch for over-thinking scope creep."
  - "For high-speed binary or multi-label classification and routing, single-pass decision models (Gemini Decision 2, Nemotron 3.5 Decision 8B, Cloudflare Clef 2) often beat full generative prompts on latency and cost."
  - "Pick by failure mode — wrong format → few-shot/structured; wrong answer on hard reasoning → reasoning effort or CoT; unparseable output → native structured output."
faq:
  - q: "What's the difference between few-shot and chain-of-thought prompting?"
    a: "Few-shot prompting puts a handful of input→output examples in the prompt so the model imitates their format, style, and conventions — it teaches the model what a good answer looks like. Chain-of-thought prompting instead asks the model to reason through intermediate steps before answering, which improves accuracy on tasks that need multi-step logic (math, planning, complex extraction). They solve different problems: few-shot fixes the shape of the answer, chain-of-thought improves the correctness of the reasoning behind it. You can use both at once — few-shot examples that themselves demonstrate the reasoning steps."
  - q: "Does chain-of-thought still help with 2027 reasoning models?"
    a: "Less than it did with older models. Reasoning models — including OpenAI's GPT-6.3 Astra, Anthropic's Claude Opus 5.6 and Sonnet 5.6 (which lock thinking permanently on and error if disabled), and Google's Gemini Helium — already reason internally before answering, so an explicit \"think step by step\" is redundant and can constrain how the model reasons. Set the reasoning effort parameter (`low`, `medium`, `high`, or `minimal` on Gemini Helium) instead, and save explicit CoT for non-reasoning models or checkpoints where thinking is turned off."
  - q: "When should I use structured prompting or structured output?"
    a: "Whenever the model's output is consumed by code rather than read by a human — extraction, classification, form-filling, tool arguments, anything you'll parse. Structured prompting means specifying the exact output shape (a JSON schema, a table, a fixed set of fields), and it's most reliable when paired with the provider's native structured-output or JSON mode and a validate-and-retry loop, rather than just asking for JSON in prose. For pure high-volume routing or yes/no gating, a single-pass decision model can replace structured JSON generation altogether."
  - q: "Can I combine few-shot, chain-of-thought, and structured prompting?"
    a: "Yes — that's the normal production pattern, not an exception. A robust prompt often pins the output shape with a structured-output spec, includes two or three few-shot examples that demonstrate that exact shape (and the tricky edge cases), and adds reasoning only where the task genuinely needs multi-step logic. The techniques target different failure modes — format, accuracy, parseability — so they stack rather than compete. Add them one at a time and measure, so you know which one actually moved the metric."
  - q: "How many few-shot examples should I use?"
    a: "Usually two to five. The goal is to demonstrate the pattern and its boundaries — including the edge cases and the desired \"unknown\"/refusal behavior — not to flood the context. A little variety across examples teaches the limits of the pattern better than one long example, which tends to overfit to its own specifics. More examples cost tokens and latency and can over-anchor the model, so add them only when an eval slice shows the model getting a case wrong that an example would fix."
related: ["guide:prompt-patterns", "guide:dspy-prompt-optimization", "tool:dspy", "skill:prompt-optimizer", "guide:structured-output-2026", "guide:context-engineering", "agent:prompt-engineer"]
audience: ["ai-engineers", "sales", "marketers"]
---

"Few-shot," "chain-of-thought," and "structured output" get talked about as if you have to choose one. You don't — they fix different problems. Few-shot fixes the *shape* of the answer, chain-of-thought improves the *correctness* of hard reasoning, and structured prompting makes the output *parseable*. The skill is knowing which failure mode you're staring at and reaching for the technique that addresses it — then composing them. This guide is that decision map for 2027 (verified as of December 2026).

## Few-shot: teach the shape by example

Few-shot prompting puts a small set of input→output examples in the prompt and lets the model imitate them. For coding and data tasks it's far more precise than adjectives — "idiomatic," "consistent," "concise" are vague; a worked example is unambiguous.

It's the highest-leverage technique when the problem is *format or convention*: API handlers that should all follow one house style, extraction that must return the same fields every time, a tone you can show but struggle to describe.

```text
Classify each support ticket. Follow these examples exactly:

Input: "card declined twice at checkout"     → {"category": "billing", "urgency": "high"}
Input: "how do I export my data?"            → {"category": "how-to", "urgency": "low"}
Input: "site is completely down for our team" → {"category": "outage",  "urgency": "high"}

Input: "the dashboard chart looks wrong"      →
```

Three short, varied examples beat one long one: variety teaches the *boundaries* of the pattern, while a single example tends to overfit to its own specifics. Deliberately include the edge cases — the ambiguous input, the empty field, the "unknown" answer — so the model learns the behavior you want there too. Note one model-card caveat from late 2026 (flagged on releases like Tencent's Hy4.1-flash): heavy synthetic instruction data during mid-training can distort base-model few-shot formatting on some open checkpoints, so re-test few-shot templates whenever you swap models.

## Chain-of-thought: reason before answering

Chain-of-thought (CoT) asks the model to work through intermediate steps before committing to an answer. On tasks that need multi-step logic — arithmetic, planning, multi-hop extraction, anything where the answer depends on a chain of sub-decisions — it reliably improves accuracy on non-reasoning models, because the model commits to its reasoning where it can't skip a step.

The cost is real: more output tokens, higher latency, and a longer trace to read. And on *simple* tasks it can actually hurt — asking a model to over-explain a one-step answer invites it to talk itself into a wrong one.

> [!NOTE]
> Reasoning models changed the calculus completely by late 2026. Frontier releases — including OpenAI's [GPT-6.3 Astra](/news/2026-12-13-openai-gpt-6-3-astra) (with `low` through `max` effort plus beta 24-hour persistent reasoning), Anthropic's [Claude Opus 5.6 and Sonnet 5.6](/news/2026-12-22-anthropic-claude-opus-5-6-sonnet-5-6) (which lock thinking permanently on and return API errors if disabled), Google's [Gemini Helium](/news/2026-12-18-google-gemini-helium) (`minimal` through `xhigh` thinking), and open-weight GLM-5.4 — already reason internally before they answer. Explicit "think step by step" instructions are redundant on these models and can even degrade quality. Spend your prompt on a crisp task spec, constraints, and examples instead.

On reasoning models, how much the model thinks is a **request parameter**, not a phrase in the prompt (`reasoning.effort` in OpenAI's Responses API, `effort` on Claude, thinking level on Gemini). Start at `low` or `medium` and raise effort only when evals show a real lift: late-2026 benchmarks like FrontierCode 2.0 showed higher reasoning effort can *hurt* scores by triggering scope creep, and uncapped `max` defaults can explode output-token bills (for instance, Kimi K3.2 Flash's `max` default averaged 277k output tokens per task on Artificial Analysis in December 2026). Save explicit CoT for non-reasoning models or checkpoints with thinking explicitly disabled (`no_think` / `enable_thinking: false`), and ask for the final answer inside a delimited tag (such as `<answer>`) so your parser separates reasoning from output.

## Structured prompting: constrain the output

Structured prompting pins the *output shape* — a JSON object, a table, a fixed set of fields — so the result is machine-parseable instead of free-form prose you have to scrape. It's what makes an LLM call a dependable step in a pipeline rather than a thing a human reads.

The key in 2027: don't just *ask* for JSON in prose and hope. Back the request with the provider's **native structured-output or JSON mode** and handle schema-enforcement failures explicitly (for example, Anthropic's December 2026 SDKs expose a dedicated `schema_enforcement_failed` stop state) inside a **validate-and-retry** loop, so malformed output is caught rather than crashing a downstream parser. (The full breakdown of the mechanisms — JSON mode vs. function calling vs. constrained decoding — is in [Structured Output vs JSON Mode vs Function Calling](/guides/concepts/structured-output-2026).)

```text
Respond with ONLY a JSON object matching this shape — no prose, no code fence:
{ "category": "billing | how-to | outage | other", "urgency": "low | medium | high" }
```

Enums and explicit field names do more work than a paragraph of instructions: they make an invalid answer structurally hard to produce.

When your task is purely fast routing, guardrailing, or multi-label yes/no classification, check whether a **single-pass decision model** fits better than structured generative prompting. Late 2026 produced a dedicated tier — [Google Gemini Decision 2](/news/2026-12-16-google-gemini-decision-2) (`$0.10/1M` input, `$0` output as of December 2026), NVIDIA Nemotron 3.5 Decision 8B (~18 ms on an RTX PRO 6000), Cloudflare Clef 2 (`$0.24/1M` input), and GitHub Copilot's preview decision models (`decisions.ask`) — that score dozens of binary questions in one forward pass with zero output-token latency.

## How to choose

Diagnose by the failure you're seeing, then apply the matching lever:

| Symptom | Reach for |
|---|---|
| Output format keeps drifting / wrong style | **Few-shot** (and/or a structured-output spec) |
| Wrong answer on multi-step reasoning | **Chain-of-thought** on non-reasoning models; a higher **reasoning effort** on reasoning models |
| Model over-edits or burns excessive thinking tokens | Lower **reasoning effort** (`low`/`medium` or `minimal`), tighten scope constraints |
| Output isn't reliably parseable by code | **Structured prompting** + native structured output + retry on schema failure |
| High-volume routing, triage, or binary gating | **Single-pass decision model** (or tight structured enum on a small non-reasoning tier) |
| Model fumbles edge cases (empty, ambiguous) | **Few-shot** examples that *cover those cases* |
| Right answer, far too many tokens | Drop redundant CoT; trim examples to the few that pay |

## They compose

The strongest production prompts stack all three: a **structured-output contract** for the shape, **two or three few-shot examples** that demonstrate that exact shape and its edge cases, and **calibrated reasoning effort** only where the task needs multi-step logic. Because each technique targets a different failure mode, they add up instead of fighting.

The discipline is to add them **one at a time and measure** — change a single thing, re-run your eval set, keep it only if the score moves. That's the difference between prompting and guessing, and it's the core of the [prompt-engineer](/agents/data-ai/prompt-engineer) agent's workflow. When hand-tuning stops scaling, the next step is to let an optimizer search instructions and examples for you — see [Programmatic Prompt Optimization with DSPy](/guides/prompting/dspy-prompt-optimization), or hand a single underperforming prompt to the [prompt-optimizer](/skills/workflow/prompt-optimizer) skill. For the broader patterns that wrap these techniques into agent workflows, see [Prompt Patterns for Coding Agents](/guides/prompting/prompt-patterns).
