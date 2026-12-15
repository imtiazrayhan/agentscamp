---
title: "Structured Output vs JSON Mode vs Function Calling: Which to Use in 2026"
seoTitle: "Structured Output vs JSON Mode vs Function Calling (2026)"
description: "What JSON mode, function calling, and native structured outputs guarantee on OpenAI, Claude, Gemini, Ollama, and vLLM—plus real grammar limits and code."
author: "Imtiaz Rayhan"
date: 2026-06-03
updated: 2026-12-15
reviewed: 2026-12-15
color: "green"
topics: ["llm-app-dev"]
audience: ["ai-engineers"]
tags: ["structured-output", "json-mode", "function-calling", "concepts"]
featured: true
summary: "Use native structured outputs when your code consumes typed data, and strict function calling when the model takes an action. JSON mode only prevents prose wrappers—not missing fields. Even with constrained decoding, check stop reasons for refusals/truncation and re-validate dropped JSON Schema bounds in your own code."
keyTakeaways:
  - "Stop relying on JSON mode for schemas: it guarantees valid syntax, not your fields, types, or enums—use native JSON Schema constrained decoding instead."
  - "Exact wire parameters differ across providers (verified December 2026): OpenAI text.format (Responses API) or response_format, Claude output_config.format (the old top-level output_format 400s without the legacy 2025-11-13 beta header), Gemini Interactions response_format, Ollama format, and vLLM response_format / structured_outputs (guided_json was removed in v0.12.0)."
  - "Constrained decoding compiles your schema into a grammar—hitting provider limits causes 400 errors or slow cold starts: Claude caps 24 optional params, 16 union params, and 20 strict tools per request (caching grammars 24h), and OpenAI requires additionalProperties: false plus all fields listed in required."
  - "Providers silently drop or skip numeric/length bounds (minimum, maxLength, uniqueItems)—always run Pydantic or Zod validation client-side after decoding."
  - "A schema never prevents refusals (Claude stop_reason: 'refusal' returns HTTP 200) or truncation (max_tokens / incomplete), and adding a 'reasoning' field on Claude can trigger a reasoning_extraction refusal."
  - "Native SDK helpers (responses.parse, messages.parse) remove boilerplate for single-provider apps; add Instructor, BAML, or Vercel AI SDK when you need cross-provider retries or partial-object streaming."
faq:
  - q: "What's the difference between JSON mode and structured outputs?"
    a: "JSON mode guarantees syntactically parseable JSON—stopping markdown fences and prose preambles—but lets the model omit required keys, invent fields, or return wrong types. Native structured outputs constrain token decoding directly to your JSON Schema so keys, types, and enums match."
  - q: "Should I use function calling or structured outputs for data extraction?"
    a: "Use native structured outputs whenever the goal is returning typed data to your app. Reserve function/tool calling (with strict: true) for actions where the model invokes external tools or queries your system. Using a forced tool call for extraction is now a legacy fallback for providers lacking native JSON Schema decoding."
  - q: "Do I need Instructor or Vercel AI SDK when provider SDKs have .parse()?"
    a: "Not for single-provider pipelines: OpenAI's responses.parse and Anthropic's messages.parse already accept Pydantic or Zod models directly. Reach for Instructor, BAML, or Vercel AI SDK when you switch providers, need automatic validation-error retry loops (max_retries), or stream partial objects to a UI."
  - q: "Can native structured outputs still crash my parser in production?"
    a: "Yes, in three ways. First, safety refusals return HTTP 200 with non-matching output (check stop_reason == 'refusal' on Claude or refusal on OpenAI). Second, hitting max_tokens truncates the JSON mid-object (Claude stop_reason: 'max_tokens'; OpenAI status: 'incomplete'). Third, dropped bounds like minimum/maxLength or bad domain judgment pass the grammar—always inspect stop reasons and re-validate business rules."
  - q: "Why does Claude return 400 when I pass output_format or combine structured output with citations?"
    a: "Two documented API boundaries: Anthropic moved top-level output_format into output_config.format (the old field now 400s unless you send the deprecated structured-outputs-2025-11-13 beta header), and structured JSON outputs are incompatible with Claude citations—extract structured fields in a second pass when you need citations."
related: ["guide:calling-any-model-gateways", "agent:llm-integration-engineer", "skill:llm-output-schema-generator", "tool:instructor", "tool:baml", "guide:production-tool-calling"]
---

Asking an LLM to "return valid JSON" passes every local unit test and then breaks in production at 2 a.m.—wrapped in a polite `"Here is your JSON:"` sentence, missing an enum field, or truncated mid-string because a reasoning burst ate your output budget.

There are four ways to extract structured data from an LLM, and only two belong in production code. Below is the exact boundary between them, the provider wire parameters and grammar-compilation ceilings that trip teams up, and the four failure modes that still slip past constrained decoding.

## Four mechanisms, weakest to strongest

1. **Prompt-and-parse (skip in production):** Asking for JSON in prose and calling `JSON.parse`. Zero structural guarantee; fails on rare edge-case inputs you didn't put in your test suite.
2. **JSON mode (legacy fallback only):** Forces syntactically valid JSON (`{"type": "json_object"}` on OpenAI; `"format": "json"` on Ollama). Stops prose wrappers, but the model can still omit keys, invent extra keys, or return `"high"` where your schema expects `1`.
3. **Native structured outputs (the default for typed data):** Supply a JSON Schema and the provider constrains token sampling to a compiled grammar matching your exact fields, types, and enums.
4. **Strict function / tool calling (the default for actions):** Use when the model should *invoke* an external operation rather than merely format an answer. Setting `strict: true` (supported by both OpenAI and Anthropic) applies the same grammar constraint to tool arguments—see [Production Tool & Function Calling](/guides/concepts/production-tool-calling).

## Provider wire parameters and grammar ceilings

| Provider | Exact parameter & SDK helper | Hard grammar limits & breaking changes |
| --- | --- | --- |
| **OpenAI** | Responses API: `text.format` (`type: "json_schema"`, `strict: true`); Chat Completions: `response_format`; SDK: `responses.parse(text_format=Model)` | Root must be an `object` (not `anyOf`). **Every** property must appear in `required` (use `["string", "null"]` for optional fields) and `additionalProperties: false` on every object. Max 5,000 properties, 10 nesting levels. |
| **Claude API** | `output_config.format` (`type: "json_schema"`); SDK: `messages.parse(output_format=Model)` | **Old `output_format` 400s** as of December 2026 without the legacy `structured-outputs-2025-11-13` beta header. No recursive schemas; no numeric bounds (`minimum`, `maximum`, `multipleOf`). `additionalProperties: false` required. Per-request caps: **24 optional params, 16 union params, 20 strict tools**. Incompatible with citations or prefilling. |
| **Gemini API** | Interactions API: `response_format` with `type: "text"`, `mime_type: "application/json"`, and `schema` | Subset of JSON Schema; `minLength`, `maxLength`, `uniqueItems`, and `minProperties` are accepted but **silently unenforced**. Overly complex grammars reject with `400 INVALID_ARGUMENT`. |
| **[Ollama](/tools/ollama)** | `format` set to a JSON Schema object | Enforcement quality varies by local model size and quantization—never skip client-side validation. |
| **[vLLM](/tools/vllm)** | OpenAI-compat `response_format` (`type: "json_schema"`), or `extra_body={"structured_outputs": {...}}` (`json`, `regex`, `choice`, `grammar`) | **Breaking change:** legacy `guided_json`, `guided_regex`, and `guided_choice` fields were removed in `v0.12.0`. Backends: `xgrammar` and `guidance`. |

Watch **cold-start grammar latency** on hosted APIs: both OpenAI and Anthropic compile a new schema into a finite-state grammar on first use (Anthropic caches compiled grammars for 24 hours from last hit). If your app dynamically generates a slightly different JSON Schema per user request (e.g., injecting per-tenant enum values into the schema itself), you pay grammar-compilation latency on every call—keep schemas static and validate dynamic IDs in application code.

## One production extraction, four ways

Parsing an incoming billing-outage email into a typed incident ticket:

```python
from typing import Literal
from pydantic import BaseModel

class IncidentTicket(BaseModel):
    reporter_email: str
    service: str
    severity: Literal["low", "medium", "high"]
    summary: str

EMAIL = (
    "From ops@northstar-payments.example: checkout-webhook on billing-api has "
    "returned HTTP 500 on every Stripe invoice.paid event since 09:00 UTC."
)
```

**Raw Claude API (with explicit refusal and truncation guard):**

```python
import json
import anthropic

client = anthropic.Anthropic()

response = client.messages.create(
    model="claude-opus-5-5",
    max_tokens=1024,
    messages=[{"role": "user", "content": f"Extract the incident ticket: {EMAIL}"}],
    output_config={
        "format": {
            "type": "json_schema",
            "schema": {
                "type": "object",
                "properties": {
                    "reporter_email": {"type": "string"},
                    "service": {"type": "string"},
                    "severity": {"type": "string", "enum": ["low", "medium", "high"]},
                    "summary": {"type": "string"},
                },
                "required": ["reporter_email", "service", "severity", "summary"],
                "additionalProperties": False,
            },
        }
    },
)

if response.stop_reason in ("refusal", "max_tokens"):
    raise RuntimeError(f"Unusable structured output: {response.stop_reason}")

text = next(block.text for block in response.content if block.type == "text")
ticket = IncidentTicket.model_validate(json.loads(text))
```

**Native SDK helper (OpenAI `responses.parse` / Anthropic `messages.parse`):**

```python
from openai import OpenAI

client = OpenAI()

response = client.responses.parse(
    model="gpt-6.3-astra",
    input=[
        {"role": "system", "content": "Extract the incident ticket."},
        {"role": "user", "content": EMAIL},
    ],
    text_format=IncidentTicket,
)

if response.status != "completed":
    raise RuntimeError(f"Incomplete response: {response.status}")

ticket = response.output_parsed
```

Anthropic's Python/TS SDK exposes the mirror helper: `client.messages.parse(..., output_format=IncidentTicket)` returning `response.parsed_output`.

**[Instructor](/tools/instructor) (multi-provider + validation-error retries):**

```python
import instructor

client = instructor.from_provider("openai/gpt-6-luna")

ticket = client.create(
    response_model=IncidentTicket,
    messages=[{"role": "user", "content": f"Extract the incident ticket: {EMAIL}"}],
    max_retries=3,
)
```

**[Vercel AI SDK](/tools/vercel-ai-sdk) (TypeScript + Zod):** Current versions attach structured output to `generateText` and `streamText` via `output: Output.object(...)` (replacing the older standalone `generateObject` helper):

```ts
import { generateText, Output } from 'ai';
import { z } from 'zod';

const { output } = await generateText({
  model: 'anthropic/claude-sonnet-5.5',
  output: Output.object({
    schema: z.object({
      reporter_email: z.string(),
      service: z.string(),
      severity: z.enum(['low', 'medium', 'high']),
      summary: z.string(),
    }),
  }),
  prompt: `Extract the incident ticket: ${email}`,
});
```

Failures reject with `AI_NoObjectGeneratedError`, and `streamText` exposes `partialOutputStream` for progressive UI rendering.

## Six things constrained decoding does NOT protect you from

1. **HTTP 200 refusals:** On Claude, a safety refusal returns HTTP `200` with `stop_reason: "refusal"` and non-schema text; OpenAI surfaces a `refusal` field. Always check stop/refusal state before `json.loads`.
2. **Mid-JSON truncation:** When thinking tokens + JSON exhaust `max_tokens`, decoding stops halfway through an object (Claude `stop_reason: "max_tokens"`; OpenAI `status == "incomplete"` with `incomplete_details.reason == "max_output_tokens"`). Raise `max_tokens` and retry.
3. **Silently stripped constraints:** Bounds like `minimum: 0`, `maxLength: 80`, or `uniqueItems: true` are either stripped into descriptions by Anthropic's SDK (validated only client-side) or accepted and ignored by Gemini. Never skip Pydantic/Zod validation after the API call.
4. **Schema-valid bad judgment:** Returning `"severity": "low"` for a live checkout outage passes every JSON Schema check. Grammar enforcement guarantees *shape*, never *accuracy*—evals handle accuracy.
5. **The `"reasoning"` field trap on Claude:** Adding a `"reasoning"` or `"chain_of_thought"` property inflates output latency and can trigger a `reasoning_extraction` refusal on Claude. If you need a brief audit trail, name the field `"rationale"` or `"explanation"` and constrain it to one sentence.
6. **Raw streaming breaks parsers:** With raw provider APIs, buffer the full response before parsing; use Vercel AI SDK, [Instructor](/tools/instructor), or [BAML](/tools/baml) if you need partial JSON streaming.

## Fast selection matrix

| Scenario | Pick | Skip |
| --- | --- | --- |
| Single provider (OpenAI or Claude), typed extraction | Provider SDK `.parse()` (`responses.parse` / `messages.parse`) | Hand-rolled JSON Schema + regex stripping |
| Multi-provider routing or automatic business-rule retry loops | [Instructor](/tools/instructor) (Python), [Vercel AI SDK](/tools/vercel-ai-sdk) (TS), or [BAML](/tools/baml) | Raw JSON mode |
| Dynamic runtime schema from OpenAPI or DB metadata | Raw provider `json_schema` parameter | Static Pydantic/Zod-only helpers |
| Model needs to trigger an external action | Strict tool calling (`strict: true`) | Structured text response |
| Self-hosted open weights needing regex, fixed choice, or EBNF grammar | [vLLM](/tools/vllm) `structured_outputs` (`regex`, `choice`, `grammar`) | Legacy `guided_json` (removed in v0.12.0) |
| Claude response that also needs inline citations | Two-step pipeline (citations first, structured extraction second) | Combining citations + `output_config.format` (returns 400) |

> [!TIP]
> Keep schemas flat and tight: descriptive field names, closed `enum`s, and as few optional or union fields as possible. Every extra optional/union field expands grammar compilation cost and inches toward Claude's 24-optional / 16-union per-request caps.

Design clean schemas from sample payloads with the [llm-output-schema-generator](/skills/api/llm-output-schema-generator) skill, wire production retries and gateways via [Calling Any Model](/guides/concepts/calling-any-model-gateways), or delegate full integration wiring to the [llm-integration-engineer](/agents/data-ai/llm-integration-engineer) agent.
