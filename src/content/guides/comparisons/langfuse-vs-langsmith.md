---
title: "Langfuse vs LangSmith: LLM Observability Compared (2027)"
description: "Langfuse (v4.107.0, ClickHouse-owned MIT core) vs LangSmith (LangSmith Engine) compared for 2027 on OTel portability, self-hosting ops, evals, and cost."
author: "Imtiaz Rayhan"
date: 2026-06-11
updated: "2026-12-31"
reviewed: "2026-12-31"
color: "green"
topics: ["llm-evals"]
audience: ["developers"]
tags: ["comparison", "langfuse", "langsmith", "observability", "versus"]
featured: false
summary: "Updated Dec 31, 2026 for 2027: instrument with OpenTelemetry first so either backend stays swappable. LangSmith (now paired with LangSmith Engine) is the deepest managed choice for LangChain/LangGraph stacks; Langfuse (v4.107.0, 39.2k stars, MIT core under ClickHouse) is the framework-neutral self-hostable default—just budget for its Postgres + ClickHouse + Redis + S3 self-hosting footprint."
keyTakeaways:
  - "Both cover the core loop entering 2027: OpenTelemetry OTLP trace ingest, versioned prompt management, LLM-as-judge evals, datasets, and production monitoring."
  - "LangSmith's moat is LangChain/LangGraph gravity (automatic node-level instrumentation, LangSmith Engine, and managed Agent Server hosting), while locking self-hosting behind Enterprise contracts."
  - "Langfuse's moat is openness: MIT core (ee/ commercial), active weekly releases (v4.107.0 on Dec 29, 2026; 39.2k stars under ClickHouse ownership since Jan 2026), and first-class self-hosting."
  - "Know the real self-hosting ops cost: production self-hosted Langfuse requires Postgres, ClickHouse, Redis/Valkey, and S3/blob storage—teams wanting a lighter single-container OSS tracer should also look at MLflow v3.19 (Apache-2.0) or Arize Phoenix v23.5 (ELv2)."
  - "Pricing shapes: both offer free tiers and usage-billed SaaS (LangSmith also charges per seat on Plus); emitting standard OTel GenAI spans keeps swapping between them an env-var change."
faq:
  - q: "Does LangSmith require LangChain?"
    a: "No — it has SDKs for instrumenting any application — but its magic is proportional to LangChain adoption: with LangChain/LangGraph you get rich traces of every chain, node, and tool for free; without them you're hand-instrumenting, at which point LangSmith competes on even terms with neutral tools and its ecosystem advantage evaporates."
  - q: "Can Langfuse really replace LangSmith for evals?"
    a: "For most teams, yes. Langfuse ships datasets, LLM-as-judge evaluators, human annotation queues, and experiment comparison — the standard eval loop. LangSmith's eval UX is arguably more polished and tighter with LangGraph; Langfuse counters with openness and the ability to keep eval data on your infrastructure. Both beat the real enemy: not measuring at all."
  - q: "Which should a team adopt today?"
    a: "Decide on two axes. Stack: deep LangChain/LangGraph → LangSmith; mixed or framework-free → Langfuse. Data: traces can live in vendor SaaS → either; must stay in-house → Langfuse self-hosted. When both axes are neutral, Langfuse's open-source posture makes it the lower-regret default."
sources:
  - title: "ClickHouse acquires Langfuse"
    url: "https://clickhouse.com/blog/clickhouse-acquires-langfuse-open-source-llm-observability"
    publisher: "ClickHouse"
  - title: "Langfuse LICENSE file"
    url: "https://github.com/langfuse/langfuse/blob/main/LICENSE"
    publisher: "Langfuse"
  - title: "Langfuse OpenTelemetry integration"
    url: "https://langfuse.com/integrations/native/opentelemetry"
    publisher: "Langfuse"
  - title: "Trace with OpenTelemetry (LangSmith docs)"
    url: "https://docs.langchain.com/langsmith/trace-with-opentelemetry"
    publisher: "LangChain"
  - title: "LangChain pricing"
    url: "https://www.langchain.com/pricing"
    publisher: "LangChain"
  - title: "Mintlify acquires Helicone"
    url: "https://www.mintlify.com/blog/mintlify-acquires-helicone"
    publisher: "Mintlify"
related: ["tool:langfuse", "tool:langsmith", "guide:best-llm-eval-tools-2026", "guide:write-llm-evals", "agent:llm-observability-engineer", "glossary:llm-as-judge"]
---

Once an LLM feature ships, the questions change: *what did the model actually do, why did this trace cost four dollars, which prompt version regressed?* Answering them is observability, and **Langfuse vs LangSmith** is the category's defining matchup — first-party ecosystem depth versus open-source neutrality.

## The short answer

- **Built on LangChain/LangGraph** → **LangSmith**; the integration depth is unmatched and you'll feel it daily.
- **Framework-mixed stack, or traces must stay on your infra** → **Langfuse**; open source, self-hostable, neutral.
- **Genuinely torn** → Langfuse is the lower-regret default: nothing about it punishes you for not using LangChain, and the exit door stays open.

## What each is

**LangSmith** is LangChain's commercial platform: tracing, evals, prompt management, dashboards, **LangSmith Engine**, and managed Agent Server hosting, built by the team whose framework it instruments. Deep LangGraph (`v1.3.6`) runs unfold node by node with zero setup; datasets and judge-based experiments plug into the same traces; production monitoring closes the loop. It's managed SaaS (with enterprise self-host and hybrid options) and proprietary — you're buying polish and proximity. [LangSmith profile →](/tools/langsmith)

**Langfuse** is the open-source engineering platform for the same job: MIT-core tracing (`v4.107.0` shipped December 29, 2026; ~39.2k GitHub stars), prompt management with versioning and deployment, eval pipelines (LLM-as-judge, human annotation, datasets), and analytics — framework-agnostic by design, with OpenTelemetry-based SDKs (Python/JS), a native OTLP endpoint, and integrations across the gateway/framework landscape. Self-hosting is first-class, not an enterprise afterthought—just budget realistically for its production stack (**Postgres, ClickHouse, Redis/Valkey, and S3/object storage**), which adds real cloud/ops overhead even at $0 license cost. ClickHouse, Inc. acquired Langfuse in January 2026; Langfuse stays MIT-core and self-hostable (with `ee/` enterprise folders commercial). [Langfuse profile →](/tools/langfuse)

## Dimension by dimension (2027 — checked Dec 31, 2026)

| | [Langfuse](/tools/langfuse) (`v4.107.0`) | [LangSmith](/tools/langsmith) |
| --- | --- | --- |
| Source/ownership | Open source (MIT core; `ee/` commercial), owned by ClickHouse since Jan 2026 | Proprietary SaaS (Enterprise self-host / hybrid) |
| Framework fit | Neutral (OTel-based SDKs, native OTLP ingest) | LangChain/LangGraph native + LangSmith Engine; others via SDK or OTLP |
| Tracing depth | Excellent, instrumentation yours | Automatic & deepest on LangChain/LangGraph |
| Evals | Datasets, judges, annotation queues | Datasets, judges, polished experiment UX |
| Prompt management | Versioned, deployable | Versioned, playground-integrated |
| Self-hosting ops | First-class, requires Postgres + ClickHouse + Redis/Valkey + S3 | Enterprise contract only |
| Cost shape | Free OSS + usage SaaS | Free Developer tier + per-seat Plus + usage billing |

## How to actually choose

This is an ecosystem and ops decision disguised as a feature comparison — and because both ingest standard OpenTelemetry OTLP GenAI spans, **instrument with OpenTelemetry first** so your backend stays an env-var swap. **Follow your framework gravity** next: a LangGraph shop forgoing LangSmith leaves daily ergonomics on the table; a mixed or framework-free stack gains little from LangSmith over a neutral backend. **Then apply the data and ops constraint**: if traces must stay inside your VPC and you can operate ClickHouse, self-hosted Langfuse leads; if you want self-hosting *without* ClickHouse, compare **MLflow `v3.19.0`** (full Apache-2.0, SQLite/Postgres) or **Arize Phoenix `v23.5.0`** (single-container ELv2; pin `>=23.3.0` for Dec 2026 security patches) — or **Pydantic Logfire `v6.3.0`** (pin `>=6.0.1` for Dec 21 patches; 10M free records/month) when you want LLM spans inside regular app traces.

Whichever you pick, the observability platform is the *substrate* — the value comes from the [eval discipline you run on it](/guides/evaluation/write-llm-evals) and the [production tracing habits](/agents/data-ai/llm-observability-engineer) that catch regressions before users do. The wider field (including Braintrust, MLflow, Phoenix, Logfire, and maintenance-mode Helicone) is mapped in [Best LLM Observability Tools in 2027](/guides/comparisons/best-llm-observability-tools-2026) and [Best LLM & RAG Evaluation Tools in 2027](/guides/evaluation/best-llm-eval-tools-2026).
