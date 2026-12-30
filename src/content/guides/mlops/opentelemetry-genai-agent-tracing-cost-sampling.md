---
title: "OpenTelemetry GenAI Tracing for AI Agents: Span Schemas, Tail Sampling, and Observability Cost Math"
seoTitle: "OpenTelemetry GenAI Agent Tracing: Spans, Sampling & Cost Math"
description: "Instrument AI agents with OpenTelemetry GenAI spans (invoke_agent, execute_tool), model Langfuse, Datadog & Braintrust span/GB bills, and wire tail sampling."
seoDescription: "Instrument AI agents with OpenTelemetry GenAI spans (invoke_agent, execute_tool), model Langfuse, Datadog & Braintrust span/GB bills, and wire tail sampling."
author: "AgentsCamp"
date: 2026-12-26
reviewed: 2026-12-26
depth: "cornerstone"
color: "green"
topics: ["mlops-ai-infra", "llm-evals", "ai-agents-systems"]
audience: ["ai-engineers", "developers", "devops"]
tags: ["opentelemetry", "otel", "tracing", "langfuse", "datadog", "braintrust", "tail-sampling", "observability"]
keywords: ["opentelemetry genai semantic conventions", "ai agent tracing opentelemetry", "otel tail sampling llm", "langfuse vs datadog llm observability pricing", "braintrust processed data pricing", "invoke_agent execute_tool spans"]
summary: "Instrument agents once with OpenTelemetry GenAI spans (invoke_agent, chat, execute_tool) and control bills at the OTel Collector. At 100K monthly 12-turn runs (Dec 2026 list rates), full capture costs $297.70 on Langfuse Core, $545.00 on Datadog Pro, and $336.64 on Braintrust Starter; tail sampling cuts all three 66% to 96%."
keyTakeaways:
  - "Emit OpenTelemetry GenAI spans (invoke_agent -> chat -> execute_tool) over OTLP once instead of coupling agent code to vendor SDKs; as of December 2026, Langfuse, Datadog LLM Observability, Braintrust, and Arize Phoenix all ingest OTLP natively."
  - "The three leading observability clouds meter completely different units as of December 2026: Langfuse Cloud bills all units (traces + every span + scores), Datadog LLM Observability bills only direct LLM spans ($0 for tool and agent spans), and Braintrust bills processed data in GB plus eval scores."
  - "In our modeled 100,000-run/month workload (12 turns, 2 tools/turn, 18 KB chat payload, 25 KB tool payload, 5% error rate), 72.7% of raw trace volume (619.2 KB of 851.6 KB per run) comes from tool payloads rather than LLM prompts."
  - "Stripping prompt and tool bodies on healthy traces cuts ingested volume from 85.16 GB to 7.64 GB and drops Braintrust Starter from $336.64/mo to $26.56/mo (-92.1%), but saves exactly $0 on Langfuse Core ($297.70/mo) and Datadog Pro ($545.00/mo) because span counts do not shrink."
  - "Collector-side tail sampling (keeping 100% of error/slow runs with full payloads plus 10% of healthy runs = 14.5% retained) slashes 100K-run bills to $65.84/mo on Langfuse Core (-77.9%), $185.90/mo on Datadog Pro (-65.9%), and $14.38/mo on Braintrust Starter (-95.7%)."
  - "Because Datadog charges $0 for tool spans, tool-heavy agents invert vendor economics: at 100K runs and 12 LLM turns with 100% capture, Datadog Pro ($545.00/mo flat) undercuts Langfuse Core once tool fan-out crosses ~4.9 tool calls per turn."
faq:
  - q: "Why didn't disabling prompt and tool content logging lower my Langfuse or Datadog bill?"
    a: "As of December 2026, Langfuse Cloud bills per billable unit (Traces + Observations + Scores + Facet results, starting at $8 per 100K units above the included 100K), and Datadog LLM Observability bills per LLM span ($3.50 per 10K LLM spans annually above 100K on Pro). Neither meters payload bytes. Stripping prompt bodies shrinks Braintrust's GB meter dramatically, whereas lowering Langfuse or Datadog spend requires dropping healthy traces via tail sampling or consolidating redundant spans."
  - q: "Where do OpenTelemetry GenAI semantic conventions live now?"
    a: "In OpenTelemetry Semantic Conventions 1.46.0 (verified December 2026), the main opentelemetry.io GenAI attribute registry page marks legacy entries as moved and points to the dedicated open-telemetry/semantic-conventions-genai repository on GitHub, which maintains the active invoke_agent, chat, and execute_tool span and metric specifications."
  - q: "Why should I run tail sampling in an OpenTelemetry Collector instead of head sampling in the agent SDK?"
    a: "Head sampling flips a coin at trace start (turn 1) before the agent finishes, which throws away 90% of your tool timeouts, JSON parse failures, and runaway loops if you sample at 10%. Tail sampling buffers the entire 37-span trace tree by trace_id in the Collector (for example, decision_wait: 60s), keeps 100% of failed or slow runs intact, and samples only the healthy baseline."
  - q: "When does Datadog LLM Observability become cheaper than Langfuse Cloud?"
    a: "Datadog bills only direct LLM spans ($0 for execute_tool, retrieval, or invoke_agent spans), while Langfuse counts every span as a billable observation. In our December 2026 model at 100K runs/month and 12 LLM turns under 100% capture, Langfuse Core ($297.70/mo) beats Datadog Pro annual ($545.00/mo) at 2 tools/turn, but Datadog becomes cheaper past roughly 4.9 tool calls per turn ($545.00 vs. $633.70 at 6 tools/turn)."
  - q: "Should small teams below 5,000 agent runs per month deploy a tail-sampling Collector?"
    a: "Usually no. At 5,000 runs/month with 12 turns and 2 tools/turn, full capture models to $36.24/mo on Langfuse Core or $13.03/mo on Braintrust Starter as of December 2026 (and even lower once you drop raw payloads). Running a stateful HA tail-sampling Collector cluster costs more in engineering time and compute than the $20 to $30/month you would save; defer tail sampling until monthly volume exceeds roughly 15K to 20K multi-step runs."
sources:
  - title: "OpenTelemetry Semantic Conventions Registry: GenAI Attributes"
    url: "https://opentelemetry.io/docs/specs/semconv/registry/attributes/gen-ai/"
    publisher: "OpenTelemetry"
  - title: "Inside the LLM Call: GenAI Observability with OpenTelemetry"
    url: "https://opentelemetry.io/blog/2026/genai-observability/"
    publisher: "OpenTelemetry"
  - title: "Semantic Conventions for Generative AI Tool Execution (execute_tool)"
    url: "https://github.com/open-telemetry/semantic-conventions-genai/blob/main/docs/gen-ai/execute-tool.md"
    publisher: "GitHub (open-telemetry/semantic-conventions-genai)"
  - title: "Native OpenTelemetry Integration"
    url: "https://langfuse.com/integrations/native/opentelemetry"
    publisher: "Langfuse"
  - title: "Billable Units"
    url: "https://langfuse.com/docs/administration/billable-units"
    publisher: "Langfuse"
  - title: "Langfuse Pricing"
    url: "https://langfuse.com/pricing"
    publisher: "Langfuse"
  - title: "Datadog LLM Observability Cost Investigation"
    url: "https://docs.datadoghq.com/llm_observability/investigate/cost/"
    publisher: "Datadog"
  - title: "Braintrust Plans and Limits"
    url: "https://docs.braintrust.dev/plans-and-limits"
    publisher: "Braintrust"
  - title: "Setup Tracing Using Phoenix OTEL"
    url: "https://arize.com/docs/phoenix/tracing/how-to-tracing/setup-tracing/setup-using-phoenix-otel"
    publisher: "Arize AI"
related: ["guide:llm-observability-production", "guide:best-llm-observability-tools-2026", "guide:coding-agent-cost-budget-retries-caching", "guide:llm-cost-latency-engineering", "tool:langfuse", "tool:braintrust", "tool:arize-phoenix", "glossary:tracing"]
---

Enabling full prompt and tool-result logging across a multi-step AI agent is the fastest way to discover that observability can rival your model invoice. **Instrument your agent once with OpenTelemetry GenAI semantic conventions (`invoke_agent`, `chat`, `execute_tool`), then control payload size and span volume inside an OpenTelemetry Collector gateway rather than inside application code.** Without a deliberate capture and tail-sampling policy, a single 12-turn coding or support agent emits `37` spans and `851.6 KB` of trace data per run, turning `100,000` monthly runs into `3.81 million` billable units and `85.16 GB` of telemetry.

This guide is written for AI platform and infrastructure engineers wiring production tracing for multi-turn agents and choosing how to budget across [Langfuse](/tools/langfuse), Datadog LLM Observability, [Braintrust](/tools/braintrust), or self-hosted [Arize Phoenix](/tools/arize-phoenix). All monthly cost figures below are calculated analytically from published December 2026 vendor rate cards under explicit turn, payload, error, and evaluation assumptions; they are not audited production invoices, and negotiated enterprise discounts or custom retention windows will shift exact totals.

The cost surprise that catches most teams is that the three major cloud platforms bill on **three completely different meters** as of December 2026:

- **Langfuse Cloud** bills every trace, span (observation), score, and facet result (`Units = Traces + Observations + Scores + Facet results`).
- **Datadog LLM Observability** bills **only direct LLM spans** (`chat`), charging `$0` for tool, retrieval, and agent orchestration spans with unlimited payload size.
- **Braintrust** bills **GB of processed data** plus evaluation scores, regardless of span count.

That structural split changes which optimization actually moves your bill. Stripping large prompt and tool payloads on healthy runs slashes Braintrust Starter at `100,000` runs/month from **`$336.64/mo` to `$26.56/mo` (`-92.1%`)**, yet saves **`$0.00`** on Langfuse Core (`$297.70/mo`) and Datadog Pro (`$545.00/mo`). Only Collector-side **tail sampling** cuts spend across all three backends simultaneously (`-65.9%` to `-95.7%`).

## The OpenTelemetry GenAI span schema for agents

Hard-wiring proprietary vendor tracing decorators into dozens of tool modules creates unnecessary lock-in. As documented in [OpenTelemetry's 2026 GenAI observability guide](https://opentelemetry.io/blog/2026/genai-observability/), production agent runtimes increasingly standardize on OTLP directly: VS Code Copilot emits OTel traces and metrics via `github.copilot.chat.otel.enabled`, OpenAI Codex exports OTel metrics and structured log events, and Claude Code exports OTel metrics and logs (with trace support in beta as of December 2026).

One late-2026 specification shift trips up engineers copying older snippets: in OpenTelemetry Semantic Conventions `1.46.0` (verified December 2026), the [main OpenTelemetry GenAI attribute registry page](https://opentelemetry.io/docs/specs/semconv/registry/attributes/gen-ai/) marks legacy attributes as moved and delegates active schema maintenance to the dedicated [`open-telemetry/semantic-conventions-genai`](https://github.com/open-telemetry/semantic-conventions-genai/blob/main/docs/gen-ai/execute-tool.md) repository. Always check that repository before pinning attribute names in custom wrappers.

![Screenshot of the OpenTelemetry Semantic Conventions 1.46.0 GenAI attributes registry page showing the migration notice pointing to the OpenTelemetry GenAI semantic conventions repository alongside attribute keys gen_ai.agent.description, gen_ai.agent.id, and gen_ai.agent.name](/images/guides/otel-genai-semconv-docs-screenshot.png)

*Figure 1: OpenTelemetry Semantic Conventions `1.46.0` GenAI registry page confirming the migration of active GenAI attribute definitions to the dedicated `semantic-conventions-genai` repository (captured December 2026).*

### Three-layer span tree and required attributes

Model every agent run as a strict three-layer tree sharing one `trace_id`:

1. **Root agent span (`gen_ai.operation.name = "invoke_agent"`):** Wraps the entire user request or background job. Attach `gen_ai.agent.name`, `gen_ai.agent.id`, `gen_ai.conversation.id`, and your application deployment SHA.
2. **Model turn spans (`gen_ai.operation.name = "chat"`):** One child span per provider API call. Record `gen_ai.provider.name`, `gen_ai.request.model`, `gen_ai.response.model`, `gen_ai.usage.input_tokens`, `gen_ai.usage.output_tokens`, `gen_ai.usage.cache_read.input_tokens`, `gen_ai.usage.cache_creation.input_tokens`, and `gen_ai.usage.reasoning.output_tokens`.
3. **Tool execution spans (`gen_ai.operation.name = "execute_tool"`):** One child span per tool invocation (defined in the [OpenTelemetry `execute_tool` spec](https://github.com/open-telemetry/semantic-conventions-genai/blob/main/docs/gen-ai/execute-tool.md), alongside specialized refinements for shell commands, skill loads, and handoff transfers and the `gen_ai.execute_tool.duration` histogram). Record `gen_ai.tool.name`, `gen_ai.tool.type`, and `gen_ai.tool.call.id`.

By default, OpenTelemetry keeps prompt text and tool payloads **off** (`opt-in`). Turning content capture on populates `gen_ai.input.messages`, `gen_ai.output.messages`, `gen_ai.system_instructions`, `gen_ai.tool.call.arguments`, and `gen_ai.tool.call.result`. Those five attributes explain why agent traces balloon in size.

![Three-column OpenTelemetry GenAI architecture diagram: Column 1 shows the 3-layer agent span tree (invoke_agent root at 2.0 KB, 12 chat turns at 18 KB body plus 1.2 KB metadata, and 24 execute_tool calls at 25 KB body plus 0.8 KB metadata); Column 2 shows the OTel Collector gateway pipeline (memory_limiter, transform PII redaction and payload stripping, tail_sampling splitting 100% error/slow full capture and 10% healthy sampled, plus spanmetrics); Column 3 maps the same OTLP stream onto Langfuse, Datadog LLM Observability, Braintrust, and Arize Phoenix with their distinct billing axes](/images/guides/otel-genai-agent-span-tree-architecture.png)

*Figure 2: Reference OTLP architecture separating instrumentation (`invoke_agent` → `chat` → `execute_tool`) from Collector-side redaction, payload stripping, tail sampling, and vendor-specific billing axes (December 2026).*

### Vendor OTLP endpoints without SDK lock-in

Every active backend ingests this exact tree without rewriting instrumentation:

- **Langfuse:** Point your OTLP/HTTP exporter at `/api/public/otel` with Basic auth using your public/secret keys, per [Langfuse's native OpenTelemetry docs](https://langfuse.com/integrations/native/opentelemetry).
- **Arize Phoenix:** Use the [`phoenix-otel`](https://arize.com/docs/phoenix/tracing/how-to-tracing/setup-tracing/setup-using-phoenix-otel) helper or point standard OTLP directly at your self-hosted Phoenix collector (`:4317` gRPC or `:6006/v1/traces` HTTP).
- **Datadog LLM Observability:** Route OTel GenAI spans through the Datadog Collector exporter or agentless OTLP intake to power [LLM Observability cost and latency views](https://docs.datadoghq.com/llm_observability/investigate/cost/).
- **Braintrust:** Export standard OTLP/HTTP to Braintrust's `/otel/v1/traces` endpoint with your API key and project header.

## Modeling span, unit, and GB growth on a realistic agent workload

To compare observability bills without hand-waving, define one concrete multi-turn agent workload and hold it constant across every vendor and capture policy:

- **Turns per run (`chat` spans):** `12` LLM calls.
- **Tool calls per turn (`execute_tool` spans):** `2` calls/turn = `24` tool spans/run.
- **Root span (`invoke_agent`):** `1` span/run → **`37` total spans per run**.
- **Average payload sizes:** `18.0 KB` prompt+completion payload per `chat` span (`+1.2 KB` OTel metadata = `19.2 KB`); `25.0 KB` tool arguments+stdout/DOM payload per `execute_tool` span (`+0.8 KB` metadata = `25.8 KB`); `2.0 KB` root span metadata.
- **Operational rates:** `5%` error or SLO-breach rate (must be captured at `100%` with full payloads for debugging); `10%` online evaluation score rate (`1` score per evaluated run).

Sum the bytes per run before looking at a single vendor rate card:

- **Full payload capture:** `2.0 + (12 × 19.2) + (24 × 25.8) = 851.6 KB/run`. Notice that tool spans alone account for `619.2 KB` (**`72.7%`** of raw telemetry bytes), because file reads, grep results, SQL rows, and DOM snapshots dwarf the model's short assistant replies.
- **Metadata-only capture (no prompt or tool bodies):** `2.0 + (12 × 1.2) + (24 × 0.8) = 35.6 KB/run` (**`23.9×` smaller**).

### Verified December 2026 vendor rate cards

Now check the verified December 2026 published rate cards across all three platforms:

- **Langfuse Cloud** ([Langfuse Pricing](https://langfuse.com/pricing) and [Billable Units](https://langfuse.com/docs/administration/billable-units), verified December 2026): Hobby is `$0/mo` (`50K` units, 2 users, 30d); Core is `$29/mo` (`100K` units included, 90d, unlimited users); Pro is `$199/mo` (`100K` units included, 3y retention). Additional units bill on graduated tiers: `$8/100K` (`100K–1M`), `$7/100K` (`1M–10M`), `$6.50/100K` (`10M–50M`), and `$6/100K` (`50M+`). Every OTel run creates `1` trace + `37` observations = **`38` units/run** before scores.
- **Datadog LLM / Agent Observability** (verified December 2026): Free tier covers up to `40K` LLM spans/month (15d retention); Pro starts at **`$160/mo`** (annual commitment) with `100K` LLM spans included, plus **`$3.50 per 10K` additional LLM spans** annually (`$4.20/10K` month-to-month, `$5.00/10K` on-demand; extended 30/60/90-day retention tiers are `$6.50`, `$8.00`, and `$9.00` per `10K` spans). Crucially, Datadog counts **only `12` LLM spans/run** and charges `$0` for the `24` tool spans and `1` root span.
- **Braintrust** ([Plans and Limits](https://docs.braintrust.dev/plans-and-limits), verified December 2026): Starter is `$0/mo` with `1 GB` processed data (`+$4/GB`) and `10K` scores (`+$2.50/1K`, 14d retention); Pro is **`$249/mo`** with `5 GB` processed data (`+$3/GB`) and `50K` scores (`+$1.50/1K`, 30d retention, `+$0.50/GB/mo` extended).

*Table 1: Modeled monthly bills across 5K, 20K, and 100K agent runs/month under three capture policies (`12` turns, `2` tools/turn, `5%` errors, `10%` evals; verified December 2026 list rates).*

| Runs · Policy | LF Units / GB | LF Core | DD Pro (Ann) | BT Start / Pro |
| --- | --- | ---: | ---: | ---: |
| 5K · 100% Full | 190.5K / 4.26 GB | $36.24 | $160.00 | $13.03 / $249 |
| 5K · Tail (14.5%) | 28.0K / 0.23 GB | $29.00* | $160.00* | $0.00 / $249 |
| 20K · 100% Full | 762.0K / 17.03 GB | $81.96 | $209.00 | $64.13 / $285.10 |
| 20K · 100% Meta | 762.0K / 1.53 GB | $81.96 | $209.00 | $2.11 / $249 |
| 20K · Tail (14.5%) | 112.1K / 0.92 GB | $29.97 | $160.00* | $0.00 / $249 |
| 100K · 100% Full | 3.81M / 85.16 GB | $297.70 | $545.00 | $336.64 / $489.48 |
| 100K · 100% Meta | 3.81M / 7.64 GB | $297.70 | $545.00 | $26.56 / $256.92 |
| 100K · Tail+Full10 | 560.5K / 12.35 GB | $65.84 | $185.90 | $45.39 / $271.04 |
| 100K · Tail (Meta) | 560.5K / 4.60 GB | $65.84 | $185.90 | $14.38 / $249 |

*\*At 5K tail-sampled (`28.0K` units, `8.7K` LLM spans) and 20K tail-sampled (`34.8K` LLM spans), volume actually fits inside Langfuse Hobby (`50K` free) or Datadog Free (`40K` LLM spans free) if team seat and retention limits fit.*

![Two-panel data chart: Panel A shows grouped bars comparing modeled monthly bills at 100,000 agent runs/month across 100% Full, 100% Metadata-Only, and Tail-Sampled policies for Langfuse Core ($298, $298, $66), Datadog Pro ($545, $545, $186), Braintrust Starter ($337, $27, $14), and Braintrust Pro ($489, $257, $249); Panel B plots tool-call fan-out from 0 to 8 tools/turn showing Langfuse Core climbing from $130 to $797/mo against flat Datadog Pro at $545/mo with a crossover at roughly 4.9 tools/turn](/images/guides/otel-agent-observability-cost-chart.png)

*Figure 3: Panel A: Modeled monthly observability cost at 100K runs/month across capture policies (December 2026 list prices). Panel B: Tool-call fan-out crossover between Langfuse Core and Datadog Pro Annual from `otel-trace-budget.mjs`.*

## Why tool fan-out flips Langfuse vs. Datadog economics

Panel B of Figure 3 reveals a billing inflection point that catches teams scaling tool-heavy coding or research agents. Keep `100,000` monthly runs and `12` LLM turns fixed at `100%` capture, then vary only the average number of parallel `execute_tool` calls per LLM turn (for example, an agent issuing parallel `grep`, `read_file`, and MCP queries in a single tool-use step):

*Table 2: Tool fan-out cost crossover at 100,000 runs/month, 12 LLM turns, 100% capture (verified December 2026 list rates).*

| Tools / Turn | Spans / Run | Langfuse Units | LF Core | DD Pro (Ann) |
| ---: | ---: | ---: | ---: | ---: |
| 0 | 13 | 1,410,000 | $129.70 | $545.00 |
| 1 | 25 | 2,610,000 | $213.70 | $545.00 |
| 2 | 37 | 3,810,000 | $297.70 | $545.00 |
| 4 | 61 | 6,210,000 | $465.70 | $545.00 |
| 6 | 85 | 8,610,000 | $633.70 | $545.00 |
| 8 | 109 | 11,010,000 | $796.65 | $545.00 |

Because Datadog meters strictly on the `1,200,000` LLM spans (`$545.00/mo` annual regardless of tool fan-out), while Langfuse counts every `execute_tool` span as a billable observation (`$7/100K` in the `1M–10M` bracket), the two lines cross at **`~4.9` tools per LLM turn** (`~7.34M` units). Below `5` tools per turn (or once you apply tail sampling), Langfuse Core stays substantially cheaper (`$65.84` vs. `$185.90` at `14.5%` tail sampling); on un-sampled, fan-out-heavy agents issuing `6` to `10` parallel tool calls per turn, Datadog's LLM-span-only billing beats Langfuse's per-observation meter.

## Production OTel Collector pipeline: redaction, spanmetrics, and tail sampling

Do not implement sampling inside your agent code. Head sampling decides at turn 1 before the trace fails, dropping `90%` of your errors. Instead, route all agent OTLP traffic through an **OpenTelemetry Collector Contrib** gateway that computes exact metrics *first*, strips PII and healthy payloads, and tail-samples complete trace trees:

```yaml
receivers:
  otlp:
    protocols:
      http: { endpoint: "0.0.0.0:4318" }
      grpc: { endpoint: "0.0.0.0:4317" }

processors:
  memory_limiter:
    check_interval: 2s
    limit_mib: 2048
    spike_limit_mib: 512

  transform/redact_and_strip:
    trace_statements:
      - context: span
        statements:
          - replace_pattern(attributes["gen_ai.input.messages"],
              "(sk-[a-zA-Z0-9_-]{20,}|[\\w.-]+@[\\w.-]+)", "[REDACTED]")
          - replace_pattern(attributes["gen_ai.tool.call.result"],
              "(sk-[a-zA-Z0-9_-]{20,}|[\\w.-]+@[\\w.-]+)", "[REDACTED]")
          # Strip heavy bodies on OK spans; keep full payloads on errors
          - delete_key(attributes, "gen_ai.tool.call.result")
            where status.code != STATUS_CODE_ERROR
          - delete_key(attributes, "gen_ai.input.messages")
            where status.code != STATUS_CODE_ERROR

  tail_sampling:
    decision_wait: 60s
    num_traces: 100000
    policies:
      - name: keep-errors
        type: status_code
        status_code: { status_codes: [ERROR] }
      - name: keep-slow-agents
        type: latency
        latency: { threshold_ms: 30000 }
      - name: sample-healthy-10pct
        type: probabilistic
        probabilistic: { sampling_percentage: 10 }

  batch:
    send_batch_size: 2048
    timeout: 5s

connectors:
  spanmetrics:
    dimensions:
      - name: gen_ai.provider.name
      - name: gen_ai.request.model
      - name: gen_ai.operation.name
      - name: gen_ai.tool.name

exporters:
  otlphttp/langfuse:
    endpoint: "https://cloud.langfuse.com/api/public/otel"
    headers:
      Authorization: "Basic ${env:LANGFUSE_BASIC_AUTH}"

service:
  pipelines:
    traces/metrics:
      receivers: [otlp]
      processors: [memory_limiter]
      exporters: [spanmetrics]
    traces/sampled:
      receivers: [otlp]
      processors: [memory_limiter, transform/redact_and_strip,
                   tail_sampling, batch]
      exporters: [otlphttp/langfuse]
```

### Three Collector operational guardrails

Watch three critical operational details in that YAML before shipping it to Kubernetes:

1. **Compute `spanmetrics` *before* `tail_sampling`:** Because the `traces/metrics` pipeline sees `100%` of spans, your latency histograms (`p50`/`p95`/`p99`), error rates, and tool failure counts remain `100%` exact even after `tail_sampling` drops `85.5%` of healthy traces.
2. **Size `decision_wait` to your real agent duration:** Standard microservices finish in `200 ms`; coding agents routinely run `45–180` seconds. If `decision_wait` is shorter than your p95 run duration, early turns flush before a late-turn tool crash arrives, splitting one trace across sampled and dropped decisions. For multi-minute agents, set `decision_wait` above p95 (or stamp a workflow-completion marker and shard collectors by `trace_id` via the `loadbalancing` exporter so all spans from one run land on the same Collector replica).
3. **Never drop payloads needed by online LLM-as-judge evaluators:** If your online quality rubric runs on the `10%` healthy sample, skip stripping `gen_ai.input.messages` on that `10%` cohort (`Tail+Full10` in Table 1: `12.35 GB` at `100K` runs, keeping Langfuse Core at `$65.84/mo` and Braintrust Starter at `$45.39/mo`).

## Reproduce the observability budget and schema check locally

Save this zero-dependency Node.js script as `otel-trace-budget.mjs` to re-run December 2026 cost projections for your own turn counts, tool fan-out, and payload sizes, and to validate that your exported OTel JSON spans carry every required `gen_ai.*` key:

```js
// Usage: node otel-trace-budget.mjs 100000 12 2 18 25
const [runs, turns, tools, chatKB, toolKB] =
  process.argv.slice(2).map(Number);

const errRate = 0.05, sampleHealthy = 0.10;
const spansPerRun = 1 + turns + turns * tools;
const fullKB = 2 + turns * (1.2 + chatKB) + turns * tools * (0.8 + toolKB);
const metaKB = 2 + turns * 1.2 + turns * tools * 0.8;

function lfCore(u) {
  let rem = Math.max(0, u - 100_000), c = 29;
  for (const [cap, r] of [[9e5, 8], [9e6, 7], [4e7, 6.5], [1e15, 6]]) {
    const t = Math.min(rem, cap); c += (t / 1e5) * r; rem -= t;
  }
  return c;
}
const ddPro = (s) => 160 + (Math.max(0, s - 1e5) / 1e4) * 3.5;
const btStart = (gb, sc) =>
  Math.max(0, gb - 1) * 4 + (Math.max(0, sc - 1e4) / 1e3) * 2.5;

for (const [name, kept, gb] of [
  ["100% Full", runs, (runs * fullKB) / 1e6],
  ["100% Meta", runs, (runs * (errRate * fullKB + (1 - errRate) * metaKB)) / 1e6],
  ["Tail 14.5%", runs * (errRate + (1 - errRate) * sampleHealthy),
    (runs * (errRate * fullKB + (1 - errRate) * sampleHealthy * metaKB)) / 1e6],
]) {
  const sc = Math.round(runs * (name.startsWith("Tail") ? 0.095 : 0.10));
  const units = Math.round(kept * (1 + spansPerRun) + sc);
  const llmSpans = Math.round(kept * turns);
  console.log({
    policy: name, units, llmSpans, gb: +gb.toFixed(2),
    langfuseCore: +lfCore(units).toFixed(2),
    datadogPro: +ddPro(llmSpans).toFixed(2),
    braintrustStart: +btStart(gb, sc).toFixed(2),
  });
}
```

Verify the `100K` baseline locally:

```sh
node otel-trace-budget.mjs 100000 12 2 18 25
# 100% Full  -> units: 3810000, gb: 85.16, LF: $297.70, DD: $545.00, BT: $336.64
# 100% Meta  -> units: 3810000, gb: 7.64,  LF: $297.70, DD: $545.00, BT: $26.56
# Tail 14.5% -> units: 560500,  gb: 4.60,  LF: $65.84,  DD: $185.90, BT: $14.38
```

To verify your actual OTLP span payload before turning traffic up, run a local OTel Collector with the `debug` exporter (or a single `phoenix serve` / Aspire Dashboard container) for one 12-turn agent session and check two numbers: exact serialized byte size per run and whether `gen_ai.usage.cache_read.input_tokens` populates accurately alongside `gen_ai.usage.input_tokens` (missing cache-read fields silently corrupt cost attribution, as shown in [How to Budget a Coding Agent Task](/guides/advanced/coding-agent-cost-budget-retries-caching)).

## When tail sampling is the wrong choice

Two real deployment profiles should skip or modify Collector-side tail sampling:

- **Low-volume deployments inside free tiers (`< 50,000` units/month or `< 1 GB` processed data):** Below roughly `1,300` full 12-turn runs/month (`50K` Langfuse units) or `5,000` metadata-stripped runs/month (`0.38 GB` on Braintrust Starter), your cloud telemetry bill is `$0` to `$36/mo` as of December 2026. Operating a stateful tail-sampling Collector with `trace_id` routing adds operational failure modes (OOM drops, partial traces) for negligible savings. Capture `100%` of traces early so engineers have complete debugging context during launch, and introduce tail sampling once monthly observability spend crosses `$150–$200/mo`.
- **Regulated financial, healthcare, or legal audit workflows requiring 100% transcript retention:** Dropping `85.5%` of healthy traces violates auditability requirements when compliance demands reconstructing every customer-facing model output. Instead of discarding spans in the Collector, keep your SaaS UI on `10%` tail sampling for fast debugging and fan out a **second OTel exporter** from the exact same Collector pipeline writing `100%` of PII-redacted OTLP Parquet/JSONL batches directly to encrypted S3 or Cloudflare R2 (at pennies per GB/month).

For conceptual observability pillars (offline eval loops and alerting), read [LLM Observability in Production](/guides/mlops/llm-observability-production); to compare self-hosting footprints across Langfuse, Phoenix, MLflow, and Logfire, see [Best LLM Observability Tools in 2027](/guides/comparisons/best-llm-observability-tools-2026).
