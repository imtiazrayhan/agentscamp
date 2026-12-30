---
title: "Structured Output vs JSON Mode vs Function Calling: Which to Use in 2027"
seoTitle: "Structured Output vs JSON Mode vs Function Calling (2027)"
description: "JSON mode, strict tool calling, and native structured outputs for 2027: Claude 5.6 schema_enforcement_failed, GPT-6.3 Astra, Gemini Helium, and vLLM."
author: "Imtiaz Rayhan"
date: 2026-06-03
updated: "2026-12-30"
reviewed: "2026-12-30"
color: "green"
topics: ["llm-app-dev"]
audience: ["ai-engineers"]
tags: ["structured-output", "json-mode", "function-calling", "concepts"]
featured: true
summary: "Use native structured outputs when code consumes typed data, and strict function calling for actions. Entering 2027, stop assuming constrained decoding never fails: Claude 5.6 dropped the 100% guarantee (adding HTTP 200 stop_reason: 'schema_enforcement_failed' and rejecting nonstandard schema keywords), while GPT-6.3 Astra and Gemini Helium expand multimodal extraction."
keyTakeaways:
  - "Breaking December 2026 shift on Claude 5.6: Anthropic's Opus 5.6 and Sonnet 5.6 dropped the absolute schema-match guarantee—returning HTTP 200 with stop_reason: 'schema_enforcement_failed' (and still billing tokens, or HTTP 400 on Bedrock). Always inspect stop_reason before JSON parsing, discard failed outputs, and add bounded retries."
  - "Claude 5.6 also tightens JSON Schema rules and thinking budgets: nonstandard keywords like inline nullable: true return HTTP 400 (use ['string', 'null']), thinking is always on (so budget higher max_tokens), and Resumable Messages beta cannot pause mid-block on strict schemas."
  - "Stop relying on JSON mode for schemas: it guarantees valid syntax, not your fields, types, or enums—use native JSON Schema constrained decoding instead."
  - "Exact wire parameters differ across providers (verified December 2026): OpenAI text.format (Responses API, including GPT-6.3 Astra with native audio/video inputs), Claude output_config.format (old top-level output_format 400s without the legacy 2025-11-13 beta header), Gemini response_format (Gemini Helium adds minimal thinking for low-cost extraction), Ollama format, and vLLM structured_outputs."
  - "Providers silently drop or skip numeric/length bounds (minimum, maxLength, uniqueItems)—always run Pydantic or Zod validation client-side after decoding."
  - "Native SDK helpers (responses.parse, messages.parse) cut single-provider boilerplate, but messages.parse does not auto-retry schema_enforcement_failed—add Instructor, BAML, Vercel AI SDK, or explicit bounded retry wrappers when switching providers or enforcing business rules."
faq:
  - q: "What is Claude 5.6's schema_enforcement_failed stop reason?"
    a: "Introduced with Claude Opus 5.6 and Sonnet 5.6 in December 2026, stop_reason: 'schema_enforcement_failed' signals that the model failed to conform to your JSON Schema or strict tool definition. On the direct Claude API it returns HTTP 200 (with empty, truncated, or invalid content) and still bills output/thinking tokens; on Amazon Bedrock it typically surfaces as HTTP 400. SDK helpers like messages.parse do not auto-retry—check stop_reason == 'end_turn' first, discard failed turns without appending them to history, and retry with a low cap (2–3 attempts)."
  - q: "What's the difference between JSON mode and structured outputs?"
    a: "JSON mode guarantees syntactically parseable JSON—stopping markdown fences and prose preambles—but lets the model omit required keys, invent fields, or return wrong types. Native structured outputs constrain token decoding to your JSON Schema so keys, types, and enums match (though Claude 5.6+ still requires checking stop_reason for rare enforcement failures)."
  - q: "Should I use function calling or structured outputs for data extraction?"
    a: "Use native structured outputs whenever the goal is returning typed data to your app. Reserve function/tool calling (with strict: true) for actions where the model invokes external tools or queries your system. Using a forced tool call for extraction is now a legacy fallback for providers lacking native JSON Schema decoding."
  - q: "Which late-2026 model is easiest for cheap multimodal structured extraction?"
    a: "Gemini Helium (gemini-helium, released December 18, 2026 at $1.50/$7.50 per 1M tokens) accepts text, images, video, audio, and PDFs with 1M context, native structured outputs, and a reintroduced minimal thinking level to avoid burning reasoning tokens on straightforward extraction. For maximum reasoning accuracy over audio/video, OpenAI's GPT-6.3 Astra adds native input_audio and agentic video_read on responses.parse."
  - q: "Why does Claude return 400 when I pass output_format, nullable: true, or citations?"
    a: "Three documented API boundaries: Anthropic moved top-level output_format into output_config.format (the old field 400s without the deprecated structured-outputs-2025-11-13 beta header), Claude 5.6 rejects nonstandard schema keywords such as nullable: true (use type arrays like ['string', 'null'] instead), and structured JSON outputs remain incompatible with Claude citations."
related: ["guide:calling-any-model-gateways", "agent:llm-integration-engineer", "skill:llm-output-schema-generator", "tool:instructor", "tool:baml", "guide:production-tool-calling"]
---

Asking an LLM to "return valid JSON" passes every local unit test and then breaks in production at 2 a.m.—wrapped in a polite `"Here is your JSON:"` sentence, missing an enum field, or truncated mid-string because a reasoning burst ate your output budget. And heading into **2027**, even native structured outputs require defensive stop-reason checks after Anthropic's December 21, 2026 **Claude 5.6** release dropped the absolute schema-match guarantee in favor of an explicit `schema_enforcement_failed` stop reason.

There are four ways to extract structured data from an LLM, and only two belong in production code. Below is the exact boundary between them, the provider wire parameters and grammar-compilation ceilings (updated for **Claude 5.6**, **GPT-6.3 Astra**, **Gemini Helium**, and **vLLM `v0.36.0`**), and the failure modes that still slip past constrained decoding.

## Four mechanisms, weakest to strongest

1. **Prompt-and-parse (skip in production):** Asking for JSON in prose and calling `JSON.parse`. Zero structural guarantee; fails on rare edge-case inputs you didn't put in your test suite.
2. **JSON mode (legacy fallback only):** Forces syntactically valid JSON (`{"type": "json_object"}` on OpenAI; `"format": "json"` on Ollama). Stops prose wrappers, but the model can still omit keys, invent extra keys, or return `"high"` where your schema expects `1`.
3. **Native structured outputs (the default for typed data):** Supply a JSON Schema and the provider constrains token sampling to match your fields, types, and enums.
4. **Strict function / tool calling (the default for actions):** Use when the model should *invoke* an external operation rather than merely format an answer. Setting `strict: true` (supported by both OpenAI and Anthropic) applies schema enforcement to tool arguments—see [Production Tool & Function Calling](/guides/concepts/production-tool-calling).

## Provider wire parameters and grammar ceilings (2027)

| Provider | Exact parameter & SDK helper | Hard grammar limits & late-2026 breaking changes |
| --- | --- | --- |
| **OpenAI** (`gpt-6.3-astra`, `gpt-6-luna`) | Responses API: `text.format` (`type: "json_schema"`, `strict: true`); Chat Completions: `response_format`; SDK: `responses.parse(text_format=Model)` | Root must be an `object` (not `anyOf`). **Every** property must appear in `required` (use `["string", "null"]` for optional fields) and `additionalProperties: false` on every object. Max 5,000 properties, 10 nesting levels. **[GPT-6.3 Astra](/news/2026-12-13-openai-gpt-6-3-astra)** (Dec 11, 2026) adds native `input_audio` & `video_read` for multimodal extraction, but drops `reasoning.mode: "pro"` and `service_tier: "ultrafast"`. |
| **Claude API** (`claude-opus-5-6`, `claude-sonnet-5-6`) | `output_config.format` (`type: "json_schema"`); SDK: `messages.parse(output_format=Model)` | **[Claude 5.6](/news/2026-12-22-anthropic-claude-opus-5-6-sonnet-5-6)** (Dec 21, 2026) **dropped the 100% match guarantee**: rare failures return HTTP `200` with `stop_reason: "schema_enforcement_failed"` (HTTP `400` on Bedrock), still bill tokens, and do not auto-retry. Nonstandard keywords like `nullable: true` now `400` (use `["string", "null"]`). Thinking is **always on** (raise `max_tokens`). Old top-level `output_format` 400s without the legacy `2025-11-13` beta header. Caps: 24 optional params, 16 union params, 20 strict tools; incompatible with citations or mid-block [Resumable Messages](/news/2026-12-23-anthropic-resumable-messages-beta). |
| **Gemini API** (`gemini-helium`, `gemini-4-neon`) | Interactions API: `response_format` with `type: "text"`, `mime_type: "application/json"`, and `schema` | Subset of JSON Schema; `minLength`, `maxLength`, `uniqueItems`, and `minProperties` are accepted but **silently unenforced**. Overly complex grammars reject with `400 INVALID_ARGUMENT`. **[Gemini Helium](/news/2026-12-18-google-gemini-helium)** (Dec 18, 2026, `$1.50/$7.50`, 1M context, text/image/video/audio/PDF in) reintroduced `minimal` thinking for fast, low-cost extraction. |
| **[Ollama](/tools/ollama)** | `format` set to a JSON Schema object | Enforcement quality varies by local model size and quantization—and Ollama Cloud models do not support structured outputs as of November 2026. Never skip client-side validation. |
| **[vLLM](/tools/vllm)** (`v0.36.0`) | OpenAI-compat `response_format` (`type: "json_schema"`), or `extra_body={"structured_outputs": {...}}` (`json`, `regex`, `choice`, `grammar`) | Legacy `guided_json`, `guided_regex`, and `guided_choice` were removed in `v0.12.0`. Backends: `xgrammar` and `guidance`. **[vLLM `v0.36.0`](/news/2026-12-25-vllm-0-36-0-rust-messages-fa4-fp8-kv)** (Dec 25, 2026) adds `/v1/messages` to the Rust frontend, and DeepSeek's [`deepseek-recipe`](/news/2026-12-15-deepseek-v4-1-flash-1214) handles `json_schema`/`regex` encoding for DeepSeek-V4.1-Flash-1214. |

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

**Raw Claude 5.6 API (guarding `schema_enforcement_failed`, refusals, and always-on thinking `max_tokens`):**

```python
import json
import anthropic

client = anthropic.Anthropic()

response = client.messages.create(
    model="claude-sonnet-5-6",
    max_tokens=2048,  # budget extra headroom because thinking is always on in 5.6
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

if response.stop_reason == "schema_enforcement_failed":
    # Discard response completely (never append to history or run tools); retry up to 2–3x
    raise RuntimeError("Schema enforcement failed; discard and retry with a cap")
if response.stop_reason != "end_turn":
    raise RuntimeError(f"Unusable structured output: {response.stop_reason}")

text = next(block.text for block in response.content if block.type == "text")
ticket = IncidentTicket.model_validate(json.loads(text))
```

**Native SDK helper (OpenAI `responses.parse` on `gpt-6.3-astra` / Anthropic `messages.parse`):**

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

Anthropic's Python/TS SDK exposes the mirror helper `client.messages.parse(..., output_format=IncidentTicket)` returning `response.parsed_output`—remember that on Claude 5.6, `messages.parse` does **not** auto-retry `schema_enforcement_failed` and will raise a validation error unless you catch and retry cleanly.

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
  model: 'google/gemini-helium',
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

## Seven things constrained decoding does NOT protect you from

1. **Claude 5.6 `schema_enforcement_failed` (billed HTTP 200):** On models newer than Claude 5.5, rare enforcement failures return HTTP `200` with empty, truncated, or malformed content and still bill generated/thinking tokens (Bedrock returns HTTP `400`). Check `stop_reason == "end_turn"` before parsing, discard the failed message from conversation history, never execute tool calls from that turn, cap retries at 2–3, and verify any LLM proxy (such as LiteLLM) doesn't mis-map `schema_enforcement_failed` to a normal `"stop"`.
2. **HTTP 200 refusals:** On Claude, a safety refusal returns HTTP `200` with `stop_reason: "refusal"` and non-schema text; OpenAI surfaces a `refusal` field. Always check stop/refusal state before `json.loads`.
3. **Mid-JSON truncation from always-on thinking:** When hidden thinking tokens + JSON exhaust `max_tokens`, decoding stops halfway through an object (Claude `stop_reason: "max_tokens"`; OpenAI `status == "incomplete"` with `incomplete_details.reason == "max_output_tokens"`). Because Claude 5.6 cannot disable thinking, budget ~2× expected JSON length in `max_tokens` (or use Gemini Helium at `minimal` thinking for simple extractions).
4. **Silently stripped constraints:** Bounds like `minimum: 0`, `maxLength: 80`, or `uniqueItems: true` are stripped into descriptions by Anthropic's SDK or accepted and ignored by Gemini—while Claude 5.6 rejects nonstandard keywords like `nullable: true` with HTTP `400`. Never skip Pydantic/Zod validation after the API call.
5. **Schema-valid bad judgment:** Returning `"severity": "low"` for a live checkout outage passes every JSON Schema check. Grammar enforcement guarantees *shape*, never *accuracy*—evals handle accuracy.
6. **The `"reasoning"` field trap on Claude:** Adding a `"reasoning"` or `"chain_of_thought"` property inflates output latency and can trigger a `reasoning_extraction` refusal on Claude. If you need a brief audit trail, name the field `"rationale"` or `"explanation"` and constrain it to one sentence.
7. **Raw streaming breaks parsers:** With raw provider APIs, buffer the full response before parsing; use Vercel AI SDK, [Instructor](/tools/instructor), or [BAML](/tools/baml) if you need partial JSON streaming.

## Fast selection matrix (2027)

| Scenario | Pick | Skip |
| --- | --- | --- |
| Single provider (OpenAI or Claude), typed extraction | Provider SDK `.parse()` + explicit `stop_reason` / `status` guard | Hand-rolled JSON Schema + regex stripping |
| Fast, low-cost multimodal extraction (PDF/image/audio/video) | `gemini-helium` at `minimal` thinking (or `gpt-6.3-astra` for hard audio/video reasoning) | Paying heavy always-on thinking tokens on trivial fields |
| Multi-provider routing or automatic business-rule retry loops | [Instructor](/tools/instructor) (Python), [Vercel AI SDK](/tools/vercel-ai-sdk) (TS), or [BAML](/tools/baml) | Raw JSON mode |
| Dynamic runtime schema from OpenAPI or DB metadata | Raw provider `json_schema` parameter | Static Pydantic/Zod-only helpers |
| Model needs to trigger an external action | Strict tool calling (`strict: true`) | Structured text response |
| Self-hosted open weights needing regex, fixed choice, or EBNF grammar | [vLLM](/tools/vllm) `v0.36.0` `structured_outputs` (`regex`, `choice`, `grammar`) | Legacy `guided_json` (removed in `v0.12.0`) |
| Claude response that also needs inline citations or mid-block resumption | Two-step pipeline (citations/draft first, structured extraction second) | Combining citations or [Resumable Messages](/news/2026-12-23-anthropic-resumable-messages-beta) mid-block pauses with `output_config.format` |

> [!TIP]
> Keep schemas flat, standard, and tight: standard JSON Schema nullable arrays (`["string", "null"]`, never `nullable: true`), closed `enum`s, and minimal optional or union fields. Every extra optional/union field expands grammar compilation cost and inches toward Claude's 24-optional / 16-union per-request caps.

Design clean schemas from sample payloads with the [llm-output-schema-generator](/skills/api/llm-output-schema-generator) skill, wire production retries and gateways via [Calling Any Model](/guides/concepts/calling-any-model-gateways), or delegate full integration wiring to the [llm-integration-engineer](/agents/data-ai/llm-integration-engineer) agent.
