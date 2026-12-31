---
title: "Calling Any Model: Unified LLM Gateways & SDKs in 2027"
seoTitle: "Calling Any Model: Unified LLM Gateways & SDKs (2027)"
description: "LiteLLM, Bifrost, OpenRouter, Vercel AI Gateway, Cloudflare AI Gateway & Portkey for 2027: fee models, fallbacks, caching, and Dec 2026 security patches."
author: "Imtiaz Rayhan"
date: 2026-06-03
updated: "2026-12-31"
reviewed: "2026-12-31"
color: "green"
topics: ["llm-app-dev"]
audience: ["ai-engineers"]
tags: ["gateway", "multi-provider", "litellm", "openrouter", "comparison"]
featured: false
summary: "Updated Dec 31, 2026 for 2027: Put one layer between your app and model providers so model swaps and fallbacks are config changes. Self-host patched LiteLLM (v1.115.1+) or Go-based Bifrost when you must own the request path; use OpenRouter, Vercel AI Gateway (0% routing markup, Audited ZDR, vercel/auto beta), or Cloudflare AI Gateway for zero-ops hosted routing."
keyTakeaways:
  - "A unified layer avoids provider lock-in: swap or mix Claude 5.6, GPT-6.3, Gemini Helium/4, and open-weight models with a config change, not a rewrite."
  - "Gateways add resilience (fallback across models and providers) and control (central virtual keys, budgets, audit logs, rate limits)."
  - "Self-hosted entering 2027: LiteLLM (MIT core, v1.115.1+ mandatory after Dec 18 CVSS 9.9/8.8 patches) for widest provider coverage, or Go-based Bifrost (Apache-2.0, core v1.22.0) when Python proxy latency/RAM hits ceilings."
  - "Hosted: OpenRouter (5.5% credit-purchase fee), Vercel AI Gateway (0% routing markup, zero-markup batching, Audited ZDR, Dec 26 vercel/auto beta), and Cloudflare AI Gateway pass provider token rates through without markup."
  - "Fallback is one config block in each: a fallbacks map in LiteLLM, a models array in OpenRouter, providerOptions.gateway.models in Vercel AI Gateway."
  - "Check ownership and Dec 2026 CVEs before committing: Portkey's enterprise tier is Palo Alto Networks Prisma AIRS AI Gateway while OSS Portkey v1.15.2 needs patching/hardening for CVE-2026-156320, and Helicone stays in maintenance mode."
faq:
  - q: "What is an LLM gateway?"
    a: "An LLM gateway is a layer between your app and one or more model providers. You call the gateway with one interface, usually OpenAI-compatible, and it routes to the chosen model. Gateways typically add fallback across providers, central API-key management, cost tracking, caching and rate limiting."
  - q: "LiteLLM vs OpenRouter: which should I use?"
    a: "LiteLLM is open source: use it as a Python library, or run its proxy yourself when you need the request path inside your own network, custom policy, or per-team virtual keys and budgets. OpenRouter is a hosted service: one API key and one credit balance across many providers, with nothing to operate. Choose LiteLLM to own the gateway and OpenRouter to avoid running one."
  - q: "Do hosted gateways mark up token prices?"
    a: "Verified December 31, 2026: OpenRouter, Vercel AI Gateway, and Cloudflare AI Gateway all pass provider inference rates through without per-token markup. OpenRouter charges a 5.5% credit-purchase fee (plus a BYOK fee above a monthly allowance) and Cloudflare charges a fee on Unified Billing credits, while Vercel AI Gateway charges 0% routing markup (and added Token Pass starting at $5/mo for open-weight models in Dec 2026)."
  - q: "How much latency does a gateway add?"
    a: "For a self-hosted LiteLLM proxy, LiteLLM's published short-prompt benchmark reports 8 ms p95 gateway overhead across four instances at 1,170 requests per second, and 29 ms p95 on two instances. A hosted router adds a network hop to its region instead, which depends on where you and the provider are. Either number is small next to model generation time, but measure time to first token on your own traffic."
  - q: "Is the Vercel AI SDK a gateway?"
    a: "No. The AI SDK is a TypeScript toolkit that runs in your application and gives you provider-agnostic calls, streaming, structured output and tool calling. Vercel AI Gateway is a separate hosted API (ai-gateway.vercel.sh) that handles keys, routing, fallbacks, logs and budgets. They work together, and the gateway also accepts the OpenAI and Anthropic SDKs."
  - q: "Do I need a gateway for a simple app?"
    a: "No. If you call one model and do not need fallback, shared keys or per-team cost attribution, a direct provider SDK is simpler and has one fewer thing to fail. Add a gateway when you need multi-provider resilience, one bill, or a single control point for keys, budgets and rate limits across several apps."
related: ["guide:structured-output-2026", "tool:litellm", "tool:openrouter", "tool:vercel-ai-sdk", "skill:provider-fallback-wrapper", "agent:llm-integration-engineer"]
---

Hardwiring one provider's SDK into your app is a decision you regret the first time that provider has an outage, changes prices, or ships a worse model than a competitor. A unified model-access layer fixes that: you call one interface, and switching or mixing models becomes a config change. It also gives you fallback and a single place for keys and spend.

## What a unified layer gives you

- **No lock-in**: swap or mix providers and models by changing a string.
- **Resilience**: fall back to another model or provider when one is down or rate-limited.
- **Cost control**: central keys, per-team budgets, cost tracking and caching.
- **One interface**: usually OpenAI-compatible, so existing SDKs work unchanged.

## SDK or gateway?

They are different layers, and the names blur them.

- An **SDK** runs inside your application. The [Vercel AI SDK](/tools/vercel-ai-sdk) (TypeScript) and LiteLLM's Python library both give you one call shape across providers. Keys live in your app's environment; there is no shared control plane.
- A **gateway** is a network service every app calls. It holds the provider keys, applies routing and budgets, and logs every request. It can be self-hosted (LiteLLM proxy, Portkey's open-source gateway) or hosted (OpenRouter, Vercel AI Gateway, Cloudflare AI Gateway).

A common setup is both: an SDK in app code for ergonomics, pointed at a gateway for org-wide keys, fallback and cost.

## The options compared

Facts below were verified against vendor docs and security advisories through **December 31, 2026** for 2027.

| | Hosting | Fee model | Fallback | Caching | Keys | Observability & 2027 status |
| --- | --- | --- | --- | --- | --- | --- |
| **[LiteLLM](/tools/litellm)** | Self-hosted proxy or in-process Python library (expanding Rust core); MIT outside `enterprise/` | No gateway fee for OSS; pay providers directly and run infra | `fallbacks`, `context_window_fallbacks`, `content_policy_fallbacks` after `num_retries` | Redis / response cache (`redis-semantic` option) | Provider keys in config; issues virtual keys with budgets & rate limits | Callbacks & spend logs; **patch Dec 18 CVEs via `1.108.33+` / `1.115.1+`** |
| **Bifrost** (`maximhq/bifrost`) | Single compiled **Go** binary (Apache-2.0, `core v1.22.0`) | No gateway fee for OSS | Ordered fallbacks + complexity routers | Exact + semantic caching | Virtual keys, budgets, HashiCorp Vault secrets | OTel export + MCP gateway; lower RAM/latency than Python at high concurrency |
| **[OpenRouter](/tools/openrouter)** | Hosted | Provider rates passed through; **5.5% credit-purchase fee**; BYOK fee above monthly free allowance | `models` array in priority order; billed for model that ran | Provider prompt caching passed through | One OpenRouter key or BYOK | Activity log of usage and cost |
| **Vercel AI Gateway** | Hosted API (`ai-gateway.vercel.sh`); works from any host | **0% routing markup**; PAYG credits + Token Pass ($5/mo for up to $100 open-weight tokens) | `providerOptions.gateway.models` + provider ordering + `vercel/auto` beta (Dec 26) | `caching: 'auto'` + cache-pinned `vercel/auto` | Vercel keys or BYOK (note `vercel/auto` excludes BYOK & Claude today) | Logs, budgets, zero-markup batching (non-ZDR), **Audited ZDR** |
| **Cloudflare AI Gateway** | Hosted on Cloudflare; all plans | Core analytics/caching/rate-limiting free; pass-through rates + Unified Billing credit fee | Request retries, model fallback, dynamic routes | Response caching at Cloudflare's edge | Provider keys or Unified Billing credits | Analytics & logs (Logpush billed separately) |
| **[Portkey](/tools/portkey)** *(Prisma AIRS)* | Enterprise PANW SaaS + MIT OSS gateway (`v1.15.2`) | Enterprise sales-led SaaS (PANW acquisition closed May 29, 2026) | `"strategy": {"mode": "fallback"}` + ordered `targets` | Simple & semantic response cache | Keys in platform or self-hosted config | Built-in logs & guardrails; **OSS `v1.15.2` needs patch/hardening for `CVE-2026-156320`** |

Three operational status notes matter before picking a gateway for 2027:

- **Patch self-hosted gateways immediately:** December 2026 brought critical advisories on both major OSS proxies—**LiteLLM** (`GHSA-6g5v-v6mm-qqfv` CVSS 9.9 virtual-key bypass and `GHSA-w3rf-r5cc-8jcg` CVSS 8.8 spend-log injection/RCE; upgrade to `1.108.33+` LTS or `1.115.1+`) and **Portkey OSS Gateway** (`CVE-2026-156320` CVSS 8.7 unauthenticated `/log/stream` on `v1.8.3`–`v1.15.2`; pass `--headless`/`NODE_ENV=production`, block `/log/stream`, or build `main`). Keep admin routes off the public internet and pin exact versions.
- **Portkey** now operates as **Palo Alto Networks Prisma AIRS AI Gateway** on the enterprise side; evaluate **Bifrost** (`maximhq/bifrost`) if you want a fast-moving, compiled Go self-hosted proxy without Python worker ceilings.
- **[Helicone](/tools/helicone)** remains in **maintenance mode** following its March 2026 acquisition by Mintlify (last tagged release August 2025; November 2026 banner noting a move to Experiential Labs). Keep existing proxies running while planning a migration; do not start greenfield builds there.

## Fallback, in each tool's own config

### LiteLLM proxy

`config.yaml`:

```yaml
model_list:
  - model_name: primary
    litellm_params:
      model: openai/gpt-6.2-sol
      api_key: os.environ/OPENAI_API_KEY
  - model_name: backup
    litellm_params:
      model: anthropic/claude-sonnet-5-6
      api_key: os.environ/ANTHROPIC_API_KEY

litellm_settings:
  num_retries: 3          # per model group, before falling back
  request_timeout: 10     # seconds
  fallbacks: [{"primary": ["backup"]}]

router_settings:
  allowed_fails: 3        # cool a deployment down after 3 failures
  cooldown_time: 30       # seconds
```

Start it with `litellm --config /path/to/config.yaml` (it listens on port 4000), then point any OpenAI client at it:

```python
import openai

client = openai.OpenAI(api_key="<your-litellm-key>", base_url="http://0.0.0.0:4000")

response = client.chat.completions.create(
    model="primary",
    messages=[{"role": "user", "content": "Summarize this ticket in one line."}],
)
```

The app asks for `primary`; the proxy decides what that means. LiteLLM separates three fallback types: `context_window_fallbacks` for prompts that exceed a model's window, `content_policy_fallbacks` for moderation errors, and `fallbacks` for everything else, such as rate limits.

### OpenRouter

No config file. Pass a `models` array; with the OpenAI SDK it goes in `extra_body`:

```python
from openai import OpenAI

client = OpenAI(
    base_url="https://openrouter.ai/api/v1",
    api_key="<OPENROUTER_API_KEY>",
)

response = client.responses.create(
    model="~openai/gpt-sol-latest",
    extra_body={
        "models": ["~anthropic/claude-sonnet-latest", "gryphe/mythomax-l2-13b"],
    },
    input="Summarize this ticket in one line.",
)
```

By default any error can trigger the fallback, including context-length validation errors, moderation flags and rate limiting. You are billed for the model that ran, which the response's `model` attribute names, so log it.

### Vercel AI Gateway

With the AI SDK, fallbacks are a provider option:

```ts
import { generateText } from 'ai';

const { text } = await generateText({
  model: 'anthropic/claude-opus-5-6',
  prompt: 'Summarize this ticket in one line.',
  providerOptions: {
    gateway: {
      models: ['anthropic/claude-sonnet-5-6', 'google/gemini-helium'],
    },
  },
});
```

The same `providerOptions.gateway.models` field works through the OpenAI SDK's `extra_body` when you call the gateway from Python.

## What fallback does not fix

- **Different models, different behavior.** A prompt tuned for one model can fail on its fallback: other tool-call habits, other structured-output limits, a smaller context window. Run your evals against the fallback model too.
- **Silent cost changes.** If the fallback is pricier, an outage raises your bill. Alert on which model served the request.
- **Feature mismatch.** Provider-specific features (prompt caching controls, citations, strict schemas) do not always translate through an OpenAI-compatible surface. Test the ones you depend on.
- **The gateway is now a dependency.** A hosted router is a third party in your request path that sees your prompts. A self-hosted proxy is infrastructure you patch, scale and monitor; LiteLLM's own benchmark runs multiple instances behind a load balancer.
- **Retries multiply.** SDK retries times gateway retries times fallbacks can turn one user request into a dozen provider calls. Set retries in one layer.

## How to choose

- **TypeScript app, one team, want model choice without ops**: the Vercel AI SDK, optionally through Vercel AI Gateway (0% routing markup, Audited ZDR).
- **Prompts must stay inside your network, or you need per-team virtual keys and budgets you control**: patched **LiteLLM proxy (`v1.115.1+`)**, or compiled Go **Bifrost** at high streaming concurrency.
- **Widest model catalog with one key and nothing to run**: OpenRouter (weigh its 5.5% credit fee once monthly spend crosses ~$2,500–$3,000).
- **Already on Cloudflare, want edge response caching and rate limiting in front of provider keys you hold**: Cloudflare AI Gateway.
- **Enterprise governance & PANW security stack**: Portkey (Prisma AIRS AI Gateway; if self-hosting OSS, harden/patch past `v1.15.2`).
- **One model, simple app**: a direct provider SDK. Skip the gateway.

Add the application-side resilience patterns (timeouts, bounded retries, fallback) with the [provider-fallback-wrapper](/skills/api/provider-fallback-wrapper) skill, and let the [llm-integration-engineer](/agents/data-ai/llm-integration-engineer) wire the whole access layer. For a deeper feature-by-feature comparison, see [LLM gateways compared](/guides/advanced/llm-gateways-compared); for the definition, the [AI gateway](/glossary/ai-gateway) glossary entry.

Once you can reach any model, make the responses reliable: [Structured Output vs JSON Mode vs Function Calling](/guides/concepts/structured-output-2026).
