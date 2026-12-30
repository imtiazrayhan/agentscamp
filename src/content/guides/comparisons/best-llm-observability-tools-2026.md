---
title: "The Best LLM Observability Tools in 2027: Langfuse vs LangSmith vs Braintrust vs Phoenix vs Pydantic Logfire"
description: "2027 LLM observability tools (checked Dec 30, 2026): Langfuse, LangSmith, Braintrust, Phoenix, Logfire, MLflow, Helicone & AgentOps on OTel, ops & Dec CVEs."
seoTitle: "Best LLM Observability Tools 2027: Langfuse vs LangSmith vs Logfire"
seoDescription: "2027 LLM observability compared (Dec 30, 2026): Langfuse v4.107, MLflow 3.19, Phoenix v23.5, Logfire v6.3, late-Dec CVEs, OTel portability & self-host ops."
author: "Imtiaz Rayhan"
date: "2026-09-11"
updated: "2026-12-30"
reviewed: "2026-12-30"
depth: "standard"
color: "green"
topics: ["mlops-ai-infra", "llm-evals", "ai-agents-systems"]
audience: ["ai-engineers", "devops"]
tags: ["comparison", "best-of", "llm-observability", "tracing", "opentelemetry", "self-hosted"]
keywords: ["langfuse alternatives", "alternatives to langfuse", "llm observability tools 2027", "langfuse competitors", "langsmith alternatives", "langsmith free alternative", "braintrust alternatives", "self hosted braintrust alternative", "agentops monitoring agents", "prompt observability", "llm observability tools"]
summary: "Checked Dec 30, 2026 for 2027: instrument with OpenTelemetry first so backends stay swappable. Langfuse (39.2k stars, v4.107.0, MIT core) is the default pick—though self-hosting needs ClickHouse. Pick MLflow v3.19 (Apache-2.0) or Phoenix v23.5 (ELv2) for lighter self-hosting, LangSmith for LangGraph, Braintrust for eval gates, and Logfire v6.3 for app+AI traces. Pin patched Dec 2026 floors."
keyTakeaways:
  - "Live Dec 30, 2026 GitHub pulse separates active platforms from stalled ones: Langfuse (v4.107.0, 39.2k stars), Arize Phoenix (v23.5.0, 12.9k stars), MLflow (v3.19.0, 30.9k stars), and Logfire (SDK v6.3.0) ship weekly; Helicone has had no tagged GitHub release since Aug 2025 (maintenance mode under Mintlify); AgentOps has had no SDK release since Aug 2025 (last push Jun 2026)."
  - "Pin late-December 2026 security floors before rolling into 2027: Logfire published two critical template-injection advisories on Dec 21 (CVE-2026-156488 / CVE-2026-156489, including MCP instrumentation — upgrade to logfire >=6.0.1), and Arize Phoenix published Dec 14–21 credential/auth/reset advisories (CVE-2026-157865, GHSA-5whm-2r8h-5gj4, GHSA-xffh-vgvr-5fpf — upgrade to arize-phoenix >=23.3.0)."
  - "'Free self-hosted' is not free operations: Langfuse self-hosting requires Postgres, ClickHouse, Redis/Valkey, and S3/blob storage; if you don't want to run ClickHouse, MLflow (SQLite/Postgres, full Apache-2.0) or Phoenix (single container, ELv2) is much lighter, and Logfire's free 10M-record tier often beats self-hosting for small teams."
  - "All six active picks accept OpenTelemetry OTLP traces natively and map GenAI semantic conventions—meaning swapping Langfuse Cloud for LangSmith or Logfire is an env-var change, not a codebase rewrite."
  - "LangSmith wins inside LangChain/LangGraph stacks and Braintrust wins when production scorers double as CI release gates; both lock self-hosting behind Enterprise contracts."
  - "Check the exact licence boundary before adopting enterprise features: Langfuse keeps ee/ folders commercial, Phoenix's ELv2 bars offering it as a hosted service, and MLflow is full OSI Apache-2.0."
  - "Pair observability with offline evals rather than expecting one dashboard to prevent regressions."
faq:
  - q: "What are the best Langfuse alternatives in 2027?"
    a: "Checked December 30, 2026: pick LangSmith on LangChain/LangGraph stacks, Braintrust when offline and online evals gate releases, MLflow (v3.19.0) for full Apache-2.0 self-hosting on SQLite/Postgres without ClickHouse or commercial ee/ folders, Arize Phoenix (v23.5.0) for single-container ELv2 self-hosting, and Pydantic Logfire (SDK v6.3.0) if you want LLM spans inside the same traces as your Postgres queries and HTTP handlers. Langfuse itself stays MIT-core under ClickHouse (acquired January 2026) and shipped v4.107.0 on December 29, 2026."
  - q: "What is the real cost of self-hosting Langfuse vs MLflow or Phoenix?"
    a: "Software licences are $0 for all three cores, but operational footprint differs sharply. Self-hosted Langfuse in production requires Postgres, ClickHouse, Redis/Valkey, and object storage—which easily runs a few hundred dollars a month in managed cloud databases plus on-call upkeep. MLflow starts on SQLite (Postgres + object storage for prod), and Phoenix starts with a single phoenix serve container."
  - q: "What is the best free alternative to LangSmith?"
    a: "Self-hosted Langfuse (MIT core) and MLflow (full Apache-2.0) are the closest open-source replacements, both accepting native OTLP traces. Arize Phoenix adds free ELv2 self-hosting plus two free Phoenix Cloud instances, and Pydantic Logfire's free Personal tier includes 10M records/month (30-day retention, no overage charges)."
  - q: "Is Helicone still maintained entering 2027?"
    a: "Only in maintenance mode. Mintlify acquired Helicone on March 3, 2026, its last tagged GitHub release (v2025.08.21-1) and Docker Hub image date to August 21, 2025, and a November 2026 banner noted a further transition to Experiential Labs with no published roadmap. Security fixes have continued sporadically (repo pushed December 20, 2026), but do not start a new project on it."
  - q: "Is AgentOps still a good choice for monitoring agents?"
    a: "No for new production services. Although AgentOps built a useful session-replay UI, its last SDK release was 0.4.21 on August 29, 2025 and its GitHub repository has not seen a push since June 25, 2026. Langfuse, LangSmith, Phoenix, Braintrust, Logfire, and MLflow all actively maintain agent session tracing."
  - q: "Is Pydantic Logfire only for Pydantic AI?"
    a: "No. Logfire is a general OpenTelemetry observability backend with MIT SDKs for Python, TypeScript, and Rust plus OTLP ingest for any language. It instruments OpenAI, Anthropic, LiteLLM, and 26+ agent frameworks alongside your normal web/DB spans; Pydantic AI is simply its deepest integration, where two lines of code send every agent run to Logfire. The free Personal plan includes 10 million records a month."
  - q: "What is prompt observability?"
    a: "Prompt observability tags every production trace with the exact prompt template version that produced it, letting you measure whether a prompt edit actually improved quality, latency, or token spend. Langfuse, LangSmith, Braintrust, Phoenix, and MLflow all link versioned prompts directly to traces."
sources:
  - title: "ClickHouse acquires Langfuse"
    url: "https://clickhouse.com/blog/clickhouse-acquires-langfuse-open-source-llm-observability"
    publisher: "ClickHouse"
  - title: "Langfuse OpenTelemetry integration"
    url: "https://langfuse.com/integrations/native/opentelemetry"
    publisher: "Langfuse"
  - title: "Self-hosting Langfuse"
    url: "https://langfuse.com/self-hosting"
    publisher: "Langfuse"
  - title: "Langfuse v4.107.0 release"
    url: "https://github.com/langfuse/langfuse/releases/tag/v4.107.0"
    publisher: "Langfuse (GitHub)"
  - title: "Langfuse v4.0.0 release"
    url: "https://github.com/langfuse/langfuse/releases/tag/v4.0.0"
    publisher: "Langfuse (GitHub)"
  - title: "Trace with OpenTelemetry"
    url: "https://docs.langchain.com/langsmith/trace-with-opentelemetry"
    publisher: "LangChain"
  - title: "Introducing LangSmith Engine"
    url: "https://www.langchain.com/blog/introducing-langsmith-engine"
    publisher: "LangChain"
  - title: "Braintrust documentation"
    url: "https://www.braintrust.dev/docs"
    publisher: "Braintrust"
  - title: "Braintrust OpenTelemetry integration"
    url: "https://www.braintrust.dev/docs/integrations/sdk-integrations/opentelemetry"
    publisher: "Braintrust"
  - title: "Arize Phoenix license"
    url: "https://github.com/Arize-ai/phoenix/blob/main/LICENSE"
    publisher: "Arize AI (GitHub)"
  - title: "Phoenix release notes"
    url: "https://arize.com/docs/phoenix/release-notes"
    publisher: "Arize AI"
  - title: "Arize Phoenix security advisory GHSA-5whm-2r8h-5gj4"
    url: "https://github.com/Arize-ai/phoenix/security/advisories/GHSA-5whm-2r8h-5gj4"
    publisher: "Arize AI (GitHub)"
  - title: "Mintlify acquires Helicone"
    url: "https://www.mintlify.com/blog/mintlify-acquires-helicone"
    publisher: "Mintlify"
  - title: "Pydantic Logfire"
    url: "https://pydantic.dev/logfire"
    publisher: "Pydantic"
  - title: "Logfire advisory CVE-2026-156488 (GHSA-jr2p-9px8-3rhq)"
    url: "https://github.com/pydantic/logfire/security/advisories/GHSA-jr2p-9px8-3rhq"
    publisher: "Pydantic (GitHub)"
  - title: "Logfire advisory CVE-2026-156489 (GHSA-rgqf-mf77-7rcf)"
    url: "https://github.com/pydantic/logfire/security/advisories/GHSA-rgqf-mf77-7rcf"
    publisher: "Pydantic (GitHub)"
  - title: "Logfire pricing"
    url: "https://pydantic.dev/pricing"
    publisher: "Pydantic"
  - title: "Self-hosted Logfire"
    url: "https://pydantic.dev/docs/logfire/deploy/self-hosted-deployment/overview/"
    publisher: "Pydantic"
  - title: "MLflow Tracing for LLM and Agent Observability"
    url: "https://mlflow.org/docs/latest/genai/tracing"
    publisher: "MLflow"
  - title: "MLflow OpenTelemetry Integration"
    url: "https://mlflow.org/docs/latest/genai/tracing/opentelemetry/"
    publisher: "MLflow"
  - title: "MLflow Evaluation Quickstart"
    url: "https://mlflow.org/docs/latest/genai/eval-monitor/quickstart/"
    publisher: "MLflow"
  - title: "MLflow v3.19.0 release"
    url: "https://github.com/mlflow/mlflow/releases/tag/v3.19.0"
    publisher: "MLflow (GitHub)"
  - title: "AgentOps documentation"
    url: "https://docs.agentops.ai/v2/introduction"
    publisher: "AgentOps"
related: ["tool:langfuse", "tool:langsmith", "tool:braintrust", "tool:arize-phoenix", "tool:helicone", "tool:agentops", "tool:pydantic-ai", "guide:llm-observability-production", "guide:best-llm-eval-tools-2026"]
---

The biggest mistake teams make picking an LLM observability tool is hard-wiring a proprietary tracing SDK into fifty files before realizing their data-residency or pricing needs changed six months later. Entering **2027** (updated **December 30, 2026**), all six active platforms below ingest **OpenTelemetry (`OTLP`) traces with GenAI semantic conventions natively**. Instrument with OpenTelemetry once, and choosing between [Langfuse](/tools/langfuse), [LangSmith](/tools/langsmith), [Braintrust](/tools/braintrust), [Arize Phoenix](/tools/arize-phoenix), [MLflow](https://mlflow.org/docs/latest/genai/tracing), and [Pydantic Logfire](https://pydantic.dev/logfire) turns from a risky architecture bet into an exporter config change.

As a starting point, Langfuse is the default for most teams. Choose LangSmith on LangChain or LangGraph, Braintrust when evals already gate your releases, Phoenix for a light source-available tracer, MLflow for full Apache-2.0 tracing without ClickHouse, or Logfire for AI traces alongside full-stack app telemetry.

Three operational checks save wasted weeks up front: **"free open source" still has an ops bill** (self-hosting Langfuse means operating ClickHouse, Postgres, Redis/Valkey, and object storage, whereas MLflow starts on SQLite/Postgres and Phoenix runs in one container), **two familiar names are no longer safe defaults** ([Helicone](/tools/helicone) has been in maintenance mode since Mintlify acquired it in March 2026, and [AgentOps](/tools/agentops) has not shipped an SDK release in 16 months), and **December 2026 security advisories on Logfire and Arize Phoenix** require pinning patched floors (`logfire >=6.0.1`, `arize-phoenix >=23.3.0`) before 2027 deployments.

(This guide covers production tracing, latency/cost attribution, and agent debugging; for offline test harnesses like DeepEval and promptfoo, see [the best LLM eval tools](/guides/evaluation/best-llm-eval-tools-2026). For caching and routing proxies, see [LLM gateways compared](/guides/advanced/llm-gateways-compared).)

## Live repo pulse and platform overview (2027)

Open-source repository status and release tags checked via the GitHub API on **December 30, 2026** to separate actively shipping codebases from stalled ones:

| Tool | Live status (Dec 30, 2026) | License | Self-host footprint | Native OTLP | Real fit |
| --- | --- | --- | --- | --- | --- |
| [Langfuse](/tools/langfuse) | ClickHouse-owned; **39.2k stars**, `v4.107.0` (Dec 29) | MIT core + commercial `ee/` | Free: Postgres + ClickHouse + Redis/Valkey + S3 | Yes (HTTP) | Best all-around default |
| [LangSmith](/tools/langsmith) | LangChain; very active | Proprietary (MIT SDK) | Enterprise add-on only | Yes | LangChain & LangGraph stacks |
| [Braintrust](/tools/braintrust) | Independent (Series B Feb 2026); active | Proprietary (OSS SDKs) | Enterprise only | Yes | Eval-gated release pipelines |
| [Arize Phoenix](/tools/arize-phoenix) | Arize AI; **12.9k stars**, `v23.5.0` (Dec 29) | ELv2 (source-available) | Free: single container / Helm | Yes | Fast local & internal self-host |
| [Logfire](https://pydantic.dev/logfire) | Pydantic; SDK `v6.3.0` (Dec 19), very active | Proprietary (MIT SDKs) | Enterprise K8s only | Yes (HTTP + gRPC) | Unified app, DB, and AI traces |
| [MLflow](https://mlflow.org/docs/latest/genai/tracing) | Linux Foundation; **30.9k stars**, `v3.19.0` (Dec 21) | **Apache-2.0 (full)** | Free: SQLite default; Postgres + blob for prod | Yes (HTTP) | Pure OSS tracing + ML registry |
| [Helicone](/tools/helicone) | Mintlify / Experiential Labs; **6.3k stars**, last release Aug 21, 2025 | Apache-2.0 | Stale Docker images (Aug 2025) | Via OpenLLMetry | Maintenance mode — migrate off |
| [AgentOps](/tools/agentops) | **6.1k stars**, last push Jun 25, 2026; SDK `0.4.21` (Aug 2025) | MIT SDK; `app/` ELv2 conflict | Docker Compose | OTel-based SDK | Stalled — avoid for new builds |

### Minimum patched versions heading into 2027 (December 2026 advisories)

Before upgrading or rolling out self-hosted tracers and SDKs in January 2027, verify your lockfiles and container tags clear these disclosed 2026 advisories (verified via GitHub Security Advisories on December 30, 2026):

- **Pydantic Logfire Python SDK (`>=6.0.1`, latest `v6.3.0`):** On December 21, 2026, Pydantic published two critical message-template-injection advisories—[`CVE-2026-156488`](https://github.com/pydantic/logfire/security/advisories/GHSA-jr2p-9px8-3rhq) (logging, Loguru, and structlog integrations, `>=0.27.0, <6.0.1`) and [`CVE-2026-156489`](https://github.com/pydantic/logfire/security/advisories/GHSA-rgqf-mf77-7rcf) (MCP integration `logfire.instrument_mcp()` when handling untrusted MCP server tool names, `>=3.12.0, <6.0.1`). Pin `logfire>=6.0.1`.
- **Arize Phoenix (`>=23.3.0`, latest `v23.5.0`; `arize-phoenix-evals >=5.1.1`):** December 14–21 advisories covered password-reset `Referer` header poisoning (`CVE-2026-157865`, affecting `5.0.0`–`23.2.0`), missing auth on secret/provider reads and playground `base_url` API-key exfiltration ([`GHSA-5whm-2r8h-5gj4`](https://github.com/Arize-ai/phoenix/security/advisories/GHSA-5whm-2r8h-5gj4) and `GHSA-xffh-vgvr-5fpf`, fixed in `23.0.0`), `F_STRING` resource exhaustion (`GHSA-4fr3-cj6w-hcw9`, fixed in `23.1.0`), PXI Agent GraphQL mutation bypass (`GHSA-r942-gq85-88p5`, fixed in `20.0.0`), and format-string follow-ups in `arize-phoenix-evals` (`<5.1.1`) and `arize-phoenix-client` (`<5.1.0`).
- **Older self-hosted Langfuse & MLflow floors:** Keep self-hosted Langfuse at **`v4.82.0+`** (latest `v4.107.0`; fixes GitHub Enterprise SSO SSRF `CVE-2026-134835`) and MLflow at **`v3.17.0+`** (latest `v3.19.0`; fixes scorer deserialization RCE `CVE-2026-116692`).

## Pick by need

| Need | Pick | Why |
| --- | --- | --- |
| Traces stay on your infrastructure, on a budget | Langfuse, MLflow, or Phoenix | Free self-hosting; Langfuse needs the biggest stack, Phoenix and MLflow the smallest |
| You build on LangChain or LangGraph | LangSmith | Native tracing of chains and graph nodes |
| AI traces next to the rest of your telemetry | Logfire | General observability built on OpenTelemetry, with LLM, agent, and eval views on the same traces |
| Evals decide what ships | Braintrust | Experiments, scorers, and online scoring are the core product |
| Debugging multi-step agents | LangSmith, Phoenix, Braintrust, MLflow, or Logfire | Thread and session views; Logfire finds agent runs automatically from OTel GenAI, OpenInference, and OpenLLMetry spans |
| Cost per user, model, or step | Langfuse, LangSmith, Braintrust, Phoenix, or Logfire | Built-in or overrideable token-cost tables; Logfire uses Pydantic's open-source `genai-prices` dataset |

## The six active tools, assessed honestly

### Langfuse: best overall default, watch the ClickHouse ops footprint

When ClickHouse acquired [Langfuse](https://clickhouse.com/blog/clickhouse-acquires-langfuse-open-source-llm-observability) on January 16, 2026, skeptics braced for a rug pull. The opposite happened: Langfuse kept its MIT core intact, shipped v4.0.0 in July 2026 (bringing full-text search, monitors/alerts, and faster v2 Metrics APIs to self-hosters), and reached **[`v4.107.0`](https://github.com/langfuse/langfuse/releases/tag/v4.107.0) on December 29, 2026**—over a hundred releases in five months, adding MCP tool-call guardrails, trace topic groups, and scheduled audit-log exports to S3, GCS, or Azure Blob Storage in December. Its v4 Python SDK sits cleanly on top of OpenTelemetry:

```python
from langfuse import observe

@observe()
def synthesize_answer(query: str, chunks: list[str]):
    return {"query": query, "chunks_used": len(chunks)}
```

You get multi-turn agent sessions, graph views, per-`userId` cost tracking, prompt versioning, annotation queues, and LLM/code evaluators in one UI. Two boundaries to check before deploying: anything under `ee/`, `web/src/ee/`, or `worker/src/ee/` is commercially licensed, and **production self-hosting means operating four stateful services** (Postgres, ClickHouse, Redis/Valkey, and S3-compatible blob storage). If your team has zero ClickHouse experience and <50k traces/month, start on Langfuse Cloud's free Hobby tier (50k units/month, 30-day access) rather than burning engineering hours babysitting self-hosted storage.

**Pick it** as the lowest-regret default for general LLM and agent apps, especially if you want an open exit path to self-hosting later. **Skip self-hosting it** if nobody on your team wants to own ClickHouse operations (use Langfuse Cloud, MLflow, or Phoenix instead). Head-to-head breakdown: [Langfuse vs LangSmith](/guides/comparisons/langfuse-vs-langsmith).

### LangSmith: unbeatable ergonomics on LangGraph, expensive lock-in elsewhere

[LangSmith](https://docs.langchain.com/langsmith/trace-with-opentelemetry) wins on pure frictionless setup inside LangChain and LangGraph: export two environment variables (`LANGSMITH_TRACING=true` and `LANGSMITH_API_KEY`) and every graph node, tool call, retry, and custom `usage_metadata.total_cost` shows up automatically. Its 2026 headline addition is **[LangSmith Engine](https://www.langchain.com/blog/introducing-langsmith-engine)** (public beta since May 2026), which clusters production failures into named issues, traces root causes against your repository, and opens candidate PRs with eval coverage.

Outside LangChain/LangGraph, LangSmith loses its unfair advantage: pricing combines per-seat fees with usage, the free Developer tier caps at one seat and 5k base traces/month (14-day retention), and self-hosting requires an Enterprise add-on.

**Pick it** when your agents already run on LangGraph or LangSmith Deployment (formerly LangGraph Platform) and you want zero-boilerplate trace trees. **Skip it** if you don't use LangChain, want unlimited team seats without per-seat tax, or need free self-hosting.

### Braintrust: built for teams where evals gate every merge

[Braintrust](https://www.braintrust.dev/docs) (Series B in February 2026) approaches observability backwards from most rivals: instead of bolting basic LLM judges onto a trace viewer, it starts from **experiments, CI scorers, and online production scoring** so the exact same graders block bad PRs and monitor live traffic. It adds multi-turn agent threads, coding-agent recipes (Claude Code, Cursor, Codex), an AI assistant (`Loop`) that drafts scorers from trace failures, and a built-in tracing gateway for OpenAI/Anthropic. The free Starter tier allows unlimited seats (1 GB processed data, 14-day retention); self-hosting (on-prem or hybrid data plane) is Enterprise-only.

**Pick it** when evaluation rigor—not just debugging crashes—is why you are buying a platform. **Skip it** if you need free self-hosting or want a single pane of glass with your backend infrastructure metrics.

### Arize Phoenix: lightest free self-hosted tracer

[Arize Phoenix](https://arize.com/docs/phoenix/release-notes) (12.9k GitHub stars, **`v23.5.0`** shipped December 29, 2026) is built on OpenTelemetry + OpenInference and auto-converts OTel GenAI semantic attributes at ingest. In 2026 it added persistent agent sessions, span-topology trace filtering, a remote OAuth2 MCP server, "Evals as Tests" for pytest/Vitest/Jest, and its PXI debugging agent. Self-hosters upgrading for 2027 should deploy `v23.3.0+` (and `arize-phoenix-evals >=5.1.1`) to clear December's password-reset and playground API-key advisories. Starting a full local instance takes one command—no ClickHouse cluster required:

```bash
uvx arize-phoenix serve
```

Check the licence before building a product on top of it: Phoenix uses **Elastic License 2.0 (ELv2)**, which is source-available rather than OSI open source—totally fine for internal company self-hosting (plus two free Phoenix Cloud instances), barred only from reselling Phoenix itself as a managed service.

**Pick it** for fast local agent debugging and low-ops internal self-hosting via Docker or Helm. **Skip it** if procurement insists strictly on OSI-approved MIT/Apache-2.0 licences.

### Pydantic Logfire: AI traces inside full-stack observability

Dedicated LLM tracers have one glaring blind spot: when an agent endpoint spikes to 14 seconds, they show the 3-second LLM call and leave you guessing whether the other 11 seconds disappeared inside a Postgres lock, an upstream webhook, or a slow vector query. [Logfire](https://pydantic.dev/logfire), from the team behind Pydantic, closes it. It's a general observability platform for application traces, logs, metrics, and infrastructure with LLM, agent, and eval views on top, so a model call sits in the same trace as the database queries and HTTP requests around it. It's built on OpenTelemetry and accepts OTLP from any OpenTelemetry SDK, with native SDKs for Python, TypeScript, and Rust. The SDKs are MIT; the platform is proprietary.

For AI workloads it adds:

- an LLMs view with calls, errors, latency, tokens, cache reads, and cost per model, estimated from Pydantic's open-source `genai-prices` dataset;
- LLM panels that show the messages, tool calls, tokens, and cost of each model call;
- an Agents view that finds agent runs automatically from OTel GenAI, OpenInference, and OpenLLMetry spans;
- offline evals, live evals on production traffic, and human review;
- SQL over every trace with PostgreSQL-compatible syntax, plus dashboards and alerts to Slack and PagerDuty;
- a hosted remote MCP server, so a coding agent can query your traces.

The Pydantic AI integration is two lines:

```python
import logfire

logfire.configure()
logfire.instrument_pydantic_ai()
```

Similar one-line calls cover OpenAI, Anthropic, and LiteLLM, and the docs have setup guides for 26+ agent frameworks across Python, TypeScript, Go, Rust, and .NET, including the OpenAI Agents SDK, CrewAI, Google ADK, the Claude Agent SDK, and Mastra. LangChain and LangGraph traces arrive through LangSmith's OpenTelemetry settings; use OpenInference instead if you want those runs on the Agents page.

Pricing counts records, where one span, log, or metric is one record. As of December 30, 2026, the free Personal plan is unusually generous: **10 million records a month**, 30-day retention, no card, and no overage billing. Team costs $49 a month with five seats and adds output evaluations with human review, and Growth costs $249 a month with unlimited seats and up to 90-day retention; both include 10 million records, then charge $2 per million. Data stays in a US or EU region, Logfire is SOC 2 Type 2 certified, and Growth includes a boilerplate HIPAA BAA. Self-hosting is Enterprise-only, on Kubernetes with a Helm chart. If you run the Python SDK with `logfire.instrument_mcp()` or logging handlers, pin **`logfire >=6.0.1`** (latest `v6.3.0`) to clear December 21's critical template-injection advisories (`CVE-2026-156488` and `CVE-2026-156489`).

**Pick it** when you want LLM and agent traces in the same tool as the rest of your application's telemetry (Postgres queries, FastAPI or Node handlers, agent loops), especially on Python or TypeScript backends or Pydantic AI. **Skip it** if you need free self-hosting (use Langfuse, MLflow, or Phoenix) or a prompt CMS for non-technical teammates.

### MLflow: full Apache-2.0 tracing, evals and prompt registry

[MLflow](https://mlflow.org/docs/latest/genai/tracing) (30.9k GitHub stars, **[`v3.19.0`](https://github.com/mlflow/mlflow/releases/tag/v3.19.0)** shipped December 21, 2026) quietly became the cleanest **100% Apache-2.0** alternative to Langfuse and Phoenix. There are no commercial `ee/` directories and no ELv2 source-available caveats. It brings native OTLP ingest/export (`/v1/traces`), 40+ one-line `autolog()` hooks (including coding agents like Claude Code, OpenCode, Codex CLI, and Gemini CLI), `session_id`/`user` grouping, integrated LLM/code scorers, Prompt Registry, and an experimental MCP server (`mlflow[mcp]>=3.5.1`). Release `3.19.0` adds programmatic agent issue detection from Python (`mlflow.genai.detect_issues`), AI-generated trace filters, and trace-to-eval dataset conversion—note that `3.19.0` also raises the runtime floor to **Python 3.11+** and caps OTLP export batches at 10,000 spans by default. Self-hosting starts with `uvx mlflow server` (SQLite default since 3.7.0, scaling cleanly to Postgres + object storage—no ClickHouse required).

**Pick it** if legal mandates full Apache-2.0 open source, you want Postgres-only self-hosting, or your ML team already runs MLflow/Databricks. **Skip it** if you want the slickest SaaS-first prompt playground out of the box without running your own server.

### Why to skip Helicone and AgentOps for new builds

- **[Helicone](/tools/helicone):** Acquired by Mintlify on March 3, 2026 and placed in maintenance mode (with a November 2026 site banner citing a further shift to Experiential Labs). Its last tagged GitHub release (`v2025.08.21-1`) and Docker Hub images are now **16 months old**. Existing deployments still work, so migrate calmly—just don't start anything new on it.
- **[AgentOps](/tools/agentops):** Session replay was ahead of its time, but its last SDK release (`0.4.21`) dates to **August 29, 2025** and the repo hasn't seen a commit since **June 25, 2026**, with an unresolved MIT-vs-ELv2 licence mismatch in `app/`. Too risky for production request paths.

*(Also worth tracking in the wider ecosystem: **Datadog Agent Observability** for existing Datadog shops ingesting OTel GenAI spans directly; **[Opik](/tools/opik)** by Comet for Apache-2.0 tracing + Claude Code MCP; **[W&B Weave](/tools/weave)** under CoreWeave, transitioning toward Agent Lens; and **OpenLLMetry**, whose maker Traceloop joined ServiceNow in May 2026.)*

## Keeping your backend swappable with OpenTelemetry

Because all six active tools ingest `gen_ai.*` OTLP spans, wire your application to standard OpenTelemetry exporters and treat the vendor as a deployment variable:

| Backend | OTLP endpoint | Notes |
| --- | --- | --- |
| **Langfuse** | `https://cloud.langfuse.com/api/public/otel` *(or `us.cloud...`)* | HTTP only; pass `x-langfuse-ingestion-version=4` |
| **LangSmith** | `https://api.smith.langchain.com/otel` | Omit `/v1/traces` (OTel HTTP exporters append it) |
| **Braintrust** | `https://api.braintrust.dev/otel/v1/traces` | Maps `gen_ai.*` + `braintrust.*` |
| **Arize Phoenix** | Local/cloud OTLP collector endpoint | Auto-converts `gen_ai.*` to OpenInference |
| **Pydantic Logfire** | `https://logfire-us.pydantic.dev` *(or `-eu`)* | HTTP or gRPC; write token in `Authorization` |
| **MLflow** | `<mlflow-server>/v1/traces` | OTLP HTTP ingest + export to Datadog/Grafana |

```bash
# Example: swap Langfuse Cloud <-> LangSmith purely through env config
OTEL_EXPORTER_OTLP_ENDPOINT="https://cloud.langfuse.com/api/public/otel"
OTEL_EXPORTER_OTLP_HEADERS="Authorization=Basic ${AUTH_STRING},x-langfuse-ingestion-version=4"
```

Modern TypeScript frameworks (like Mastra and AI SDK 7, covered in [Mastra vs LangChain](/guides/comparisons/mastra-vs-langchain)) emit GenAI semantic conventions out of the box. For exact `invoke_agent`/`execute_tool` attribute schemas, Collector tail-sampling YAML, and modeled span-vs-GB monthly bills across Langfuse, Datadog, and Braintrust, read [OpenTelemetry GenAI Tracing for AI Agents](/guides/mlops/opentelemetry-genai-agent-tracing-cost-sampling). For setting up context propagation and trace-wide sampling cleanly, use our [distributed tracing instrumenter](/skills/observability/distributed-tracing-instrumenter) skill.

## Fast decision checklist

1. **Instrument once with OTel** and fan traffic out to two finalists for one sprint via an OpenTelemetry Collector (see [LLM observability in production](/guides/mlops/llm-observability-production)).
2. **Replay your ugliest multi-step agent failure**—verify you can trace every retry, tool payload, and token spike by `userId` and `session_id` (see [why your agent loops](/guides/troubleshooting/debugging-ai-agents) and the [token usage profiler](/skills/data/token-usage-profiler) skill).
3. **Match ops appetite honestly:**
   - **Default open choice (cloud or ClickHouse-capable self-host):** Langfuse.
   - **Full Apache-2.0 on SQLite/Postgres (zero ClickHouse):** MLflow.
   - **One-command local / low-ops internal self-host:** Arize Phoenix.
   - **AI + backend DB/HTTP traces in one UI (or 10M free records):** Pydantic Logfire.
   - **LangGraph shop:** LangSmith.
   - **Eval-gated CI/CD:** Braintrust.

Pair your chosen tracer with an offline regression suite from [the best LLM eval tools](/guides/evaluation/best-llm-eval-tools-2026), hand instrumentation setup to our [LLM observability engineer](/agents/data-ai/llm-observability-engineer) agent, and use [LLM cost and latency engineering](/guides/advanced/llm-cost-latency-engineering) to act on what the traces expose.
