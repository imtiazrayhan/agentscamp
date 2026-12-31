---
title: "Fine-Tune vs RAG vs Prompt vs Distill: The 2027 Decision Tree"
seoTitle: "Fine-Tune vs RAG vs Prompt vs Distill (2027 Decision Tree)"
description: "When to reach for prompt engineering, RAG, single-pass decision models, fine-tuning, or distillation in 2027 — what each changes and how they combine."
author: "Imtiaz Rayhan"
date: 2026-06-04
updated: "2026-12-31"
reviewed: "2026-12-31"
color: "green"
topics: ["mlops-ai-infra"]
audience: ["ai-engineers"]
tags: ["fine-tuning", "rag", "prompt-engineering", "distillation", "mlops"]
featured: true
summary: "Updated Dec 31, 2026 for 2027: Four levers solve different gaps—prompt engineering (plus 1M context caching and zero-output decision models) shapes instructions first, RAG grounds private or changing facts, fine-tuning (now predominantly open-weight after OpenAI closed self-serve fine-tuning on Dec 15, 2026) locks in consistent behavior, and distillation cuts cost once a pipeline already works."
keyTakeaways:
  - "Start with prompt engineering—million-token prompt caching (90%–95% off) and single-pass decision models (Gemini Decision 2, Cloudflare Clef 2, Nemotron 3.5 Decision 8B) eliminate many classification fine-tunes before you train a single weight."
  - "RAG is for knowledge: changing, private, or factual information the model must ground in and cite. It doesn't change how the model behaves."
  - "Fine-tuning is for behavior: consistent format, tone, or a narrow task — it changes the weights. Now that OpenAI ended self-serve fine-tuning job creation on Dec 15, 2026, most new fine-tuning targets open-weight models (Unsloth/TRL) or Bedrock/Vertex."
  - "Distillation transfers a working frontier pipeline into a smaller, cheaper, faster open-weight student (4B–32B) — reach for it only after you've proven the task works."
  - "These compose: a common 2027 production stack pairs a fine-tuned or distilled open-weight model for behavior with RAG for live facts and prompt engineering tying them together."
faq:
  - q: "When should I fine-tune instead of using RAG?"
    a: "Fine-tune when you need consistent behavior — a specific output format, tone, or a narrow task the base model does unreliably — because fine-tuning changes the model's weights to internalize that pattern. Use RAG when you need the model to know changing, private, or factual information, because RAG retrieves that knowledge at query time and grounds the answer in it. The rule of thumb: fine-tune for how the model behaves, RAG for what the model knows. They're complementary, and many production systems use both."
  - q: "Does fine-tuning teach a model new facts?"
    a: "Mostly no, and trying to use it that way is a common, expensive mistake. Fine-tuning is good at shaping behavior, format, and style, but it's an unreliable and costly way to inject knowledge: facts get baked in statically (so they go stale), aren't citable, and can be 'overwritten' or hallucinated around. If the goal is for the model to answer from specific or current information, use RAG, which keeps knowledge external, updatable, and grounded with citations."
  - q: "What is model distillation?"
    a: "Distillation transfers the capability of a large, expensive model into a smaller, cheaper, faster one — typically by fine-tuning the small model on the large model's outputs (or its probability distributions). You reach for it after you have a working pipeline built on a frontier model and want to cut cost and latency at scale: the distilled model approximates the big model's behavior on your specific task at a fraction of the inference cost. It trades some general capability for efficiency on the narrow task it was distilled for."
  - q: "Can I combine RAG and fine-tuning?"
    a: "Yes, and it's a powerful pattern. Fine-tune a model to reliably follow your task's format, tone, and tool-use behavior, then use RAG to feed it the current, specific knowledge it needs at query time. The fine-tuning handles 'how to respond,' RAG handles 'what to respond about.' This is common in production — for example a support assistant fine-tuned for your voice and answer structure, retrieving from your live docs for the facts."
related: ["guide:how-rag-works", "guide:self-host-vs-api-llm", "guide:finetune-dataset-prep", "agent:finetuning-engineer", "guide:choosing-the-right-model"]
---

When a model isn't doing what you need, there are four levers — prompt engineering, RAG, fine-tuning, and distillation — and teams routinely grab the wrong one: fine-tuning to add facts (RAG's job), or building a RAG pipeline to fix a formatting problem (a prompt's job). They aren't competitors ranked by power; they solve **different problems.** Pick by naming the gap, not by reaching for the most sophisticated tool.

## What each one actually changes

- **Prompt engineering** changes *behavior through instructions* — system prompts, few-shot examples, output schemas. It's the cheapest and fastest lever, changes nothing about the model, and is bounded by what the model can already do and what fits in context. Entering 2027, million-token context windows with 90%–95% [prompt caching](/glossary/prompt-caching) discounts keep static small-to-medium corpora in the prompt tier much longer before RAG pays off—and late-2026 **single-pass decision models** (**Google Gemini Decision 2** at `$0.10/1M` input / `$0` output, **NVIDIA Nemotron 3.5 Decision 8B**, and Apache-2.0 **Cloudflare Clef 2** at `$0.24/$0`) handle routing, moderation, and guardrail classification without needing a custom fine-tuned classifier at all.
- **RAG** changes *what the model knows at answer time* by retrieving relevant passages and grounding the response in them. It's how you make a model answer from private, changing, or factual data — and cite it. It does **not** change the model's behavior or style. (See [How RAG Actually Works](/guides/concepts/how-rag-works).)
- **Fine-tuning** changes *the model's weights* to internalize a behavior: a consistent format, a tone, a narrow task it otherwise does unreliably, or tool-use patterns (via supervised fine-tuning on gold examples, preference methods like [DPO](/glossary/dpo) and [RLHF](/glossary/rlhf), or reinforcement fine-tuning / GRPO when you have a programmatic grader — while frontier labs also align base safety through approaches like [Constitutional AI](/glossary/constitutional-ai)). With **OpenAI having ended self-serve fine-tuning job creation on December 15, 2026** (and retiring `gpt-4.1` fine-tunes on January 14, 2027), new production fine-tuning and distillation overwhelmingly target **open-weight models** (LoRA/QLoRA via Unsloth or TRL on Qwen3/4, DeepSeek, Meta Muse Glimmer 1.5, or Mistral, reflecting Vercel's 2026 Gateway Index showing open-weight token share rising from 7% to 62%) or managed tuning on Amazon Bedrock and Google Vertex AI. Fine-tuning *can* absorb facts, but it's an unreliable, data-hungry way to do it — fresh knowledge belongs in RAG.
- **Distillation** changes *the cost/latency profile* by transferring a big model's capability into a smaller one (usually by training the small model on a legally permissive open-weight teacher's verified outputs or token logits). It's an optimization for a pipeline that already works.

## The decision tree

1. **Always start with prompt engineering.** Better instructions, few-shot examples, and a structured output spec solve a surprising fraction of problems for near-zero cost. Exhaust this before anything else.
2. **Need external, changing, or private knowledge (cited)?** → **RAG.** If the failure is "the model doesn't *know* X" or "X changes," retrieval is the answer, not training.
3. **Need consistent behavior, format, or a narrow skill the model does poorly?** → **Fine-tune.** If, after good prompting, the model is *capable but inconsistent* — drifts from your format, won't hold a tone, fumbles a specialized task — bake it into the weights.
4. **Have a working pipeline that's too slow or expensive at scale?** → **Distill** (or right-size to a smaller model). Only once it works; you can't distill a capability you haven't yet achieved.

> [!TIP]
> The order matters because cost and iteration speed go *up* and reversibility goes *down* as you move down the tree. A prompt change ships in minutes; a fine-tune is a dataset, a training run, an eval, and a deploy. Don't pay for a lower rung until a cheaper one provably can't clear the bar — and measure with an [eval set](/guides/evaluation/write-llm-evals) so "provably" means a number.

## They compose

The framing as a *choice* is a simplification — the strongest systems combine them. A canonical production stack: a **fine-tuned** model that reliably follows your format and tool-use behavior, fed by **RAG** for current knowledge, orchestrated with **prompt engineering**, and later **distilled** to a smaller model once the behavior is locked in. Fine-tuning handles *how*, RAG handles *what*, prompting glues them, distillation makes it cheap.

## Putting it together

Name the gap before you pick the tool: missing capability the model already has latent → **prompt**; missing knowledge → **RAG**; inconsistent behavior/format → **fine-tune**; too slow or costly → **distill**. Climb the tree only as far as the problem forces you, prove each step with evals, and remember they stack.

When the answer is fine-tuning, [Preparing a Fine-Tuning Dataset](/guides/mlops/finetune-dataset-prep) is where the real work is, and the [finetuning-engineer](/agents/data-ai/finetuning-engineer) runs it end to end. When the answer is distilling a working frontier workflow into a smaller model, follow [Frontier-to-Small-Model Distillation and Synthetic-Data Flywheel](/guides/mlops/frontier-to-small-model-distillation-synthetic-flywheel) for teacher licensing, rejection sampling, collapse guards, and cascade cutover. When the answer involves running your own model, [Self-Host vs API](/guides/mlops/self-host-vs-api-llm) decides whether that pays off.
