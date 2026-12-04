---
term: "LLMOps"
description: "LLMOps is the practices and tooling for running LLM apps in production: prompt versioning, evals, tracing, cost and latency monitoring, and guardrails."
summary: "LLMOps is the practice of running LLM applications in production: versioned prompts, eval datasets, tracing every call, and monitoring cost and latency. It differs from MLOps because the model is a hosted API, so the parts that break are the prompts, retrieval context, and tool definitions around it. An LLM app can silently regress with no code change."
date: 2026-06-17
updated: "2026-11-27"
reviewed: "2026-11-27"
topics: ["mlops-ai-infra"]
audience: ["developers", "ai-engineers", "devops"]
tags: ["llmops", "mlops", "observability", "production"]
related: ["glossary:tracing", "glossary:llm-as-judge", "glossary:eval-dataset", "glossary:prompt-caching"]
faq:
  - q: "How is LLMOps different from MLOps?"
    a: "MLOps centers on training, deploying, and monitoring models you own — versioning weights, watching data drift, retraining. LLMOps assumes the model is a hosted API you call, so the work shifts to what surrounds it: prompts, retrieval, tool definitions, evals, and cost. The discipline is the same idea (operate it reliably); the surface area moves from model internals to the application around the model."
  - q: "What do you actually monitor in production?"
    a: "Quality (via offline eval suites and online sampling), cost per request and per user, latency and time-to-first-token, error and refusal rates, and guardrail trips. Because the same prompt can drift in quality when a provider updates a model, regression evals on a fixed dataset are the early-warning system."
  - q: "What does a minimal LLMOps setup look like?"
    a: "Three pieces. Keep prompts in version control so every change is reviewable and reversible. Keep a small eval dataset of real inputs with expected behavior and run it on every prompt or model change. Trace production calls with the prompt version, model, tokens, and latency so a bad answer can be reproduced. Dashboards, judge models, and guardrails are worth adding once those three exist."
---

**LLMOps is the practice of operating LLM-powered applications in production — versioning prompts, running [evals](/glossary/eval-dataset), instrumenting [tracing](/glossary/tracing), and monitoring cost, latency, and guardrails — the LLM-specific evolution of MLOps.**

The shift from MLOps is one of surface area. When the model is a hosted API rather than weights you train, the moving parts that break are the prompts, retrieval context, tool definitions, and chained calls around it. So LLMOps tooling tracks prompt versions like code, captures every call as a trace you can replay, and scores outputs with eval datasets — often using an [LLM-as-judge](/glossary/llm-as-judge) to grade quality at scale rather than reading transcripts by hand.

A concrete setup for a support bot: the prompt lives in the repository next to a 200-case eval dataset, a pull request that edits the prompt runs the suite in CI, and the merge is blocked if the groundedness score falls below the agreed threshold. In production every request is traced with its prompt version, model ID, token counts, and latency, and a weekly sample of live traffic is scored by a judge model. Platforms such as [Langfuse](/tools/langfuse) and [LangSmith](/tools/langsmith) cover the tracing, prompt-management, and eval side, and [promptfoo](/tools/promptfoo) is a common choice for the CI step.

LLMOps is wider than LLM observability. Tracing tells you what happened inside a request; LLMOps also covers deciding what "good" means, testing against it before release, and controlling spend.

The reason it matters: an LLM app can silently regress without any code change — a provider updates the model, a prompt edit shifts behavior, retrieval quality slips. Regression evals on a fixed dataset catch that before users do (see [writing LLM evals from zero to CI](/guides/evaluation/write-llm-evals)), while cost and latency dashboards in [LLM observability tools](/guides/comparisons/best-llm-observability-tools-2026) (and tactics like [prompt caching](/glossary/prompt-caching)) keep the economics sane. The caveat is that none of this is free: building good eval coverage is real engineering, and a thin LLMOps layer gives false confidence.
