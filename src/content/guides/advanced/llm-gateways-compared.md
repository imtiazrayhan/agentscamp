---
title: "LLM Gateways Compared: Portkey vs LiteLLM vs Helicone vs Bifrost (2026)"
description: "LiteLLM, Portkey (Prisma AIRS), Helicone, Bifrost & OpenRouter compared on live Dec 2026 repo status, markup math, caching traps, and proxy security."
seoTitle: "Portkey vs LiteLLM vs Helicone: Best LLM Gateway in 2026"
seoDescription: "LiteLLM (v1.113.5), Portkey (PANW), Bifrost, Helicone & OpenRouter compared on Dec 2026 activity, 5.5% fee math, prompt vs semantic caching, and security."
author: "Imtiaz Rayhan"
date: 2026-06-04
updated: 2026-12-15
reviewed: 2026-12-15
color: "green"
topics: ["devops-infra"]
audience: ["developers", "ai-engineers"]
tags: ["gateway", "caching", "cost-control", "observability", "comparison"]
featured: false
summary: "Don't add an LLM gateway until multiple services need shared keys, spend caps, or fallbacks—and fix provider prompt caching before risking semantic cache misses. As of Dec 2026: LiteLLM (65k stars, v1.113.5) leads Python self-hosting; Bifrost (Go, Apache-2.0) leads low-overhead self-hosting; Portkey moved under Palo Alto Networks (Prisma AIRS); Helicone is in maintenance mode."
keyTakeaways:
  - "Live Dec 15, 2026 GitHub pulse reveals major divergence: LiteLLM (65.1k stars, v1.113.5 shipped Dec 15) and Go-based Bifrost (10.5k stars, Apache-2.0) ship constantly; Portkey's OSS gateway repo last tagged a release on Jan 12, 2026 (now Prisma AIRS under Palo Alto Networks); Helicone's last tagged release dates to Aug 2025."
  - "Do the router-fee math before using OpenRouter at scale: its 5.5% credit-purchase fee is trivial at $200/month ($11), but burns $275/month ($3,300/year) on $5,000/month of API spend—enough to justify self-hosting LiteLLM or Bifrost."
  - "Fix provider-side prompt caching (90%–95% off deterministically) BEFORE enabling gateway semantic caching, which risks returning wrong answers on subtly different queries."
  - "Treat any self-hosted LLM gateway like an authentication server—it holds every provider master key and sees every prompt. LiteLLM's remediated 2026 PyPI supply-chain incident and CVE-2026-42208 SQLi prove why version pinning, private ingress, and per-key spend caps are mandatory."
  - "Skip Helicone for new builds: Mintlify placed it in maintenance mode in March 2026 (with a November 2026 shift toward Experiential Labs) and Docker images are over a year old."
faq:
  - q: "What is an LLM gateway and when do I actually need one?"
    a: "An LLM gateway is a central proxy between your apps and model providers that standardizes APIs, manages virtual keys and per-team budgets, enforces rate limits, routes fallbacks, and caches repeated calls. Skip it for a single prototype calling one provider—direct SDK calls plus provider prompt caching are simpler. Add a gateway once two or more services need shared spend caps, audit logs, or automatic provider failover."
  - q: "Portkey vs LiteLLM — which should I choose in late 2026?"
    a: "Pick LiteLLM (65k stars, v1.113.5) when you want an actively shipping, self-hosted Python library or proxy with zero vendor lock-in—or Go-based Bifrost if Python proxy latency/memory becomes a bottleneck. Pick Portkey when you want an enterprise managed control plane and governance suite (now sold as Palo Alto Networks Prisma AIRS AI Gateway following PANW's May 29, 2026 acquisition, with pricing via sales); note its OSS gateway repo has not cut a new GitHub release since January 2026."
  - q: "When is OpenRouter cheaper or more expensive than a self-hosted gateway?"
    a: "Under roughly $1,000/month in model spend, OpenRouter's 5.5% credit-purchase fee ($55/month at $1K spend) is usually cheaper than the engineering time and server bill of running and patching a self-hosted gateway. Above $3,000–$5,000/month ($165–$275/month in credit fees), running your own LiteLLM or Bifrost proxy pays for itself immediately while giving you direct provider contracts and prompt-cache control."
  - q: "Is Helicone still a good choice in 2026?"
    a: "Only for keeping an existing deployment running while you plan a migration. Mintlify acquired Helicone in March 2026 and placed it in maintenance mode (no new features; last tagged release and Docker image were August 21, 2025; a November 2026 site banner noted a move to Experiential Labs). For new projects, pair LiteLLM or Bifrost with Langfuse, MLflow, or Phoenix for observability."
  - q: "Is it safe to self-host an LLM gateway?"
    a: "Yes, if you harden it like security-critical infrastructure—because it holds every provider master key and inspects every prompt. 2026 drove that home with LiteLLM's briefly compromised PyPI release and CVE-2026-42208 SQL injection (both patched). Never expose admin routes publicly, pin container digests/package hashes, store master keys in a secret manager, and enforce hard per-virtual-key spend limits."
sources:
  - title: "LiteLLM repository"
    url: "https://github.com/BerriAI/litellm"
    publisher: "LiteLLM"
  - title: "Portkey AI Gateway repository"
    url: "https://github.com/Portkey-AI/gateway"
    publisher: "Portkey"
  - title: "Bifrost AI Gateway repository"
    url: "https://github.com/maximhq/bifrost"
    publisher: "Maxim AI"
  - title: "Mintlify acquires Helicone"
    url: "https://www.mintlify.com/blog/mintlify-acquires-helicone"
    publisher: "Mintlify"
  - title: "OpenRouter FAQ"
    url: "https://openrouter.ai/docs/faq"
    publisher: "OpenRouter"
related: ["tool:portkey", "tool:helicone", "tool:litellm", "guide:llm-cost-latency-engineering", "skill:prompt-cache-optimizer", "agent:llm-cost-optimizer", "guide:calling-any-model-gateways", "tool:openrouter", "guide:litellm-vs-openrouter", "guide:best-llm-observability-tools-2026"]
---

If you have one Next.js app calling Claude or OpenAI, **you probably do not need an [LLM gateway](/glossary/ai-gateway) yet**—adding an extra network hop, another container to patch, and another place where streaming SSE chunks can stall solves a problem you don't have.

You earn a gateway the moment two or more services (or internal teams) need **one place to issue virtual keys, cap monthly spend before a runaway loop burns $4,000 overnight, fail over across inference providers, and unify OpenAI-compatible routing**.

The catch in late 2026 is that the three names every older tutorial recommends—[Portkey](/tools/portkey), [LiteLLM](/tools/litellm), and [Helicone](/tools/helicone)—no longer have remotely similar trajectories. Two were acquired in 2026, one entered maintenance mode, and a fast Go-native challenger (**Bifrost**) showed up for teams hitting Python-proxy ceilings.

## Live repo pulse and status (December 2026)

Before putting any proxy in your production request path, check whether its open-source repository is actually shipping. We pulled live GitHub release and commit timestamps on **December 15, 2026**:

| Gateway | Live repo pulse (Dec 15, 2026) | Architecture & licence | Caching | Cost & governance | Real 2026 status |
| --- | --- | --- | --- | --- | --- |
| **[LiteLLM](/tools/litellm)** | **65,089 stars**, `v1.113.5` (Dec 15), pushed Dec 15 | Python library or self-hosted proxy (MIT core + Enterprise) | Exact / Redis proxy cache | Virtual keys, per-team budgets, rate limits, spend logs | Hyper-active default for self-hosting |
| **[Portkey](/tools/portkey)** *(Prisma AIRS)* | **13,517 stars**, last OSS release `v1.15.2` (Jan 12, 2026), last push Nov 20 | TypeScript/Node OSS gateway (MIT) + hosted enterprise control plane | Simple + semantic caching | Virtual keys, budgets, guardrails, prompt management | Acquired by Palo Alto Networks (May 29, 2026); enterprise-focused |
| **Bifrost** (`maximhq/bifrost`) | **10,456 stars**, `v2.9.1` (Dec 11), pushed Dec 15 | **Go** self-hosted proxy (Apache-2.0) | Exact + semantic caching | Virtual keys, budgets, fallbacks, OTel | Strong high-concurrency alternative to Python proxies |
| **[Helicone](/tools/helicone)** | **6,317 stars**, last release `v2025.08.21-1` (Aug 21, 2025) | Apache-2.0 proxy + observability | Proxy exact cache | Cost/latency analytics | **Maintenance mode** since March 2026 Mintlify deal |
| **[OpenRouter](/tools/openrouter)** *(hosted router)* | Hosted SaaS (no proxy to run) | Multi-provider hosted marketplace | Provider prompt-cache passthrough | Per-key limits; **5.5% credit-purchase fee** | Best zero-ops router under ~$1K/mo spend |

## The four options, assessed honestly

### LiteLLM: broadest ecosystem, heaviest ops responsibility

[LiteLLM](/tools/litellm) dominates self-hosted deployments for a practical reason: it supports 100+ providers as either an in-process Python library or a standalone OpenAI-compatible proxy (`litellm --config config.yaml`), with Postgres-backed virtual keys, per-team spend caps, fallbacks, and model-alias routing (detailed in [Calling Any Model](/guides/concepts/calling-any-model-gateways)).

Two real operational trade-offs come with it:
1. **Python overhead under heavy concurrent streaming:** At moderate traffic (tens of requests/sec), LiteLLM Proxy is fine. At high concurrency with thousands of simultaneous SSE streams, Python's memory footprint and worker overhead become noticeable—where a compiled proxy like Go-based Bifrost runs leaner.
2. **Release velocity cuts both ways:** Shipping nearly daily releases (`v1.113.5`) means new models land within hours, but blind `latest` upgrades invite regressions. Treat version upgrades with a staging canary and pin exact versions.

**Pick it** when you want full self-hosted ownership, virtual keys, and day-one coverage of every niche provider. **Skip it** if you have zero appetite to patch and secure a proxy container—or if ultra-high-throughput low-latency proxying is your bottleneck.

### Portkey (now Palo Alto Networks Prisma AIRS AI Gateway)

[Portkey](/tools/portkey) paired a lightweight MIT routing gateway (1,600+ models, retries, fallbacks, simple + semantic caching) with a polished [LLMOps](/glossary/llmops) control plane for virtual keys, guardrails, prompt management, and budgets.

The big 2026 shift is corporate gravity: **Palo Alto Networks closed its acquisition of Portkey on May 29, 2026**, folding the managed platform into **Prisma AIRS AI Gateway**. As of December 2026, `portkey.ai/pricing` routes straight to a Palo Alto Networks sales form (while docs still note a 10k-request free tier), and the public `Portkey-AI/gateway` GitHub repo has not cut a tagged release since **January 12, 2026** (last commit November 20).

**Pick it** if you are an enterprise security/platform team already working with Palo Alto Networks and want a vendor-managed AI security + governance control plane. **Skip it** if you want a fast-moving community-driven self-hosted OSS gateway or transparent self-serve startup pricing.

### Bifrost: the compiled Go alternative to Python proxies

For teams who want LiteLLM's self-hosted ownership without Python worker overhead, Apache-2.0 **Bifrost** (`maximhq/bifrost`, 10.5k stars, shipping actively through December 2026) runs as a single Go binary with OpenAI/Anthropic/Bedrock/Vertex routing, virtual keys, fallback policies, semantic caching, and OpenTelemetry export. It adds sub-millisecond proxy overhead and far lower RAM per concurrent stream than Python-based gateways.

**Pick it** when you are self-hosting at high concurrency or prefer deploying a single Go binary over a Python+Postgres stack. **Skip it** if you rely on LiteLLM's long tail of obscure community provider adapters.

### Helicone: do not start a new gateway here

> [!WARNING]
> **Helicone's 2026 status:** Mintlify [acquired Helicone](https://www.mintlify.com/blog/mintlify-acquires-helicone) in March 2026 and placed it in **maintenance mode** (no new feature roadmap; last tagged GitHub release and Docker images date to August 21, 2025; a November 2026 site banner announced a further move to Experiential Labs with no roadmap). Existing self-hosted proxies keep working, so migrate on your own schedule—do not adopt it for a greenfield project.

For observability once you leave Helicone, use an OTel-native backend from [best LLM observability tools](/guides/comparisons/best-llm-observability-tools-2026) (Langfuse, MLflow, Phoenix, or Logfire).

## The two traps that waste money on gateways

### 1. OpenRouter's 5.5% credit fee crossover math

Many teams ask whether they should just use [OpenRouter](/tools/openrouter) instead of running a gateway at all (see [LiteLLM vs OpenRouter](/guides/comparisons/litellm-vs-openrouter)). Do the arithmetic against your monthly token spend:

- At **$200/month** in LLM usage, OpenRouter's 5.5% credit-purchase fee is **$11/month**—far cheaper than the cloud VM and engineering time to run LiteLLM. Use OpenRouter.
- At **$1,000/month**, the fee is **$55/month**—still borderline worth paying for zero ops.
- At **$5,000/month**, the fee hits **$275/month ($3,300/year)** purely for routing convenience—and at **$20,000/month** it hits **$1,100/month ($13,200/year)**. Above ~$2,500–$3,000/month, self-hosting LiteLLM or Bifrost directly against provider keys pays back quickly and gives you direct zero-data-retention agreements and committed discounts.

### 2. Fix provider prompt caching BEFORE turning on semantic caching

Gateway vendors love demoing **semantic caching** (embedding incoming prompts and returning a previous LLM answer when cosine similarity exceeds ~0.95). In real applications, semantic caching is treacherous: `"Cancel invoice #4812"` and `"Cancel invoice #4821"` have near-identical embeddings, and returning a cached answer for a slightly different date, user role, or SQL filter causes silent data bugs.

Flip the order of operations:
1. **Fix provider-side prompt caching first** (system prompt + tool schemas + static context first, variable input last). Anthropic, OpenAI, Google, and DeepSeek discount cached input tokens by **90%–95% deterministically** with zero false-hit risk—use our [prompt-cache-optimizer](/skills/performance/prompt-cache-optimizer) skill to structure prefixes cleanly.
2. **Use exact-match proxy caching** only for idempotent, deterministic calls (`temperature=0`, identical prompt + model, e.g., document classification or static FAQ lookup).
3. **Save semantic caching** strictly for narrow, read-only public FAQ bots where you have calibrated the similarity threshold against real adversarial near-duplicate pairs.

## Harden a self-hosted gateway like an auth server

A gateway is a high-value target because it holds **every master provider API key** and logs **every customer prompt** in plaintext. 2026 made that threat concrete: LiteLLM suffered both a briefly compromised PyPI release (remediated with a hardened CI pipeline) and a critical proxy SQL-injection flaw (**CVE-2026-42208**, patched) that attackers actively scanned for within hours of disclosure.

Before putting *any* self-hosted gateway (LiteLLM, Bifrost, or Portkey OSS) into production:

- **Pin immutable versions and container digests** (`@sha256:...`), never `:latest`, and verify lockfiles in CI.
- **Keep the proxy and its admin UI off the public internet**—bind to private VPC/internal mesh ingress only.
- **Separate master provider keys from app virtual keys**, issuing one scoped virtual key per service with a **hard monthly dollar ceiling** so a leaked staging key stops at $50 instead of draining your corporate card.
- **Turn off raw prompt-body logging** on routes carrying PII or secrets, keeping only token counts, latency, status codes, and hashed user IDs.

## Quick selection guide

- **Under ~$1,000/mo spend, zero ops appetite:** [OpenRouter](/tools/openrouter) (or direct provider SDKs with a lightweight fallback wrapper).
- **Self-hosted default with widest provider ecosystem:** [LiteLLM](/tools/litellm) (hardened, pinned, private network).
- **Self-hosted at high streaming concurrency (Go, single binary):** **Bifrost** (`maximhq/bifrost`).
- **Enterprise governance & PANW security stack:** [Portkey](/tools/portkey) (Prisma AIRS AI Gateway).
- **On Helicone today:** keep existing proxy running stably while migrating observability to Langfuse/MLflow/Phoenix and routing to LiteLLM or Bifrost.

For the full cost-reduction stack behind the gateway, see [LLM Cost and Latency Engineering](/guides/advanced/llm-cost-latency-engineering), [LiteLLM vs OpenRouter](/guides/comparisons/litellm-vs-openrouter), and our [llm-cost-optimizer](/agents/data-ai/llm-cost-optimizer) agent.
