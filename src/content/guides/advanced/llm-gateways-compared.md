---
title: "LLM Gateways Compared: Portkey vs LiteLLM vs Helicone vs Bifrost (2027)"
description: "LiteLLM, Portkey (Prisma AIRS), Bifrost, Helicone & OpenRouter compared for 2027 on Dec 2026 security patches, markup math, caching traps & Vercel Auto."
seoTitle: "Portkey vs LiteLLM vs Helicone: Best LLM Gateway in 2027"
seoDescription: "LiteLLM (v1.115.1), Portkey (CVE-2026-156320), Bifrost, Helicone, OpenRouter & Vercel AI Gateway compared for 2027 on security patches, fees & caching."
author: "Imtiaz Rayhan"
date: 2026-06-04
updated: "2026-12-30"
reviewed: "2026-12-30"
color: "green"
topics: ["devops-infra"]
audience: ["developers", "ai-engineers"]
tags: ["gateway", "caching", "cost-control", "observability", "comparison"]
featured: false
summary: "Updated Dec 30, 2026 for 2027: skip a gateway until multiple services need shared spend caps or fallbacks, and patch late-Dec 2026 advisories immediately. LiteLLM (v1.115.1; patch GHSA-6g5v-v6mm-qqfv / GHSA-w3rf-r5cc-8jcg) and Go-based Bifrost lead self-hosting; Portkey OSS hit CVE-2026-156320; Helicone stays in maintenance mode."
keyTakeaways:
  - "Late-December 2026 security advisories hit both major OSS gateways: LiteLLM's Dec 18 batch (GHSA-6g5v-v6mm-qqfv CVSS 9.9 request-body bypass + GHSA-w3rf-r5cc-8jcg CVSS 8.8 spend-log injection/RCE) requires 1.108.33 / 1.112.9 / 1.113.7 / 1.114.1 / 1.115.1+, and Portkey OSS Gateway's Dec 20 CVE-2026-156320 (CVSS 8.7) left /log/stream unauthenticated on v1.8.3–v1.15.2."
  - "Checked Dec 30, 2026: LiteLLM (65k+ stars, v1.115.1) and Go-based Bifrost (Apache-2.0, core v1.22.0) ship continuously; Portkey's enterprise control plane is Palo Alto Networks Prisma AIRS while its OSS repo needs patches past Jan 2026's v1.15.2; Helicone has had no new release since Aug 2025."
  - "For zero-ops hosted routing, weigh OpenRouter's 5.5% credit-purchase fee ($275/mo on $5,000/mo spend) against Vercel AI Gateway (0% routing markup, Audited ZDR, and Dec 26's cache-pinned vercel/auto beta—though vercel/auto excludes BYOK and Claude today)."
  - "Fix provider-side prompt caching (90%–95% off deterministically) BEFORE enabling gateway semantic caching, which risks returning wrong answers on subtly different queries."
  - "Treat any self-hosted LLM gateway like an authentication server: bind admin routes privately, pin immutable versions/digests, enforce per-virtual-key spend caps, and rotate master and provider API keys if an unpatched instance was reachable."
  - "Skip Helicone for new builds in 2027: Mintlify placed it in maintenance mode in March 2026 (with a November 2026 shift toward Experiential Labs) and its tagged Docker images are over a year old."
faq:
  - q: "What is an LLM gateway and when do I actually need one?"
    a: "An LLM gateway is a central proxy between your apps and model providers that standardizes APIs, manages virtual keys and per-team budgets, enforces rate limits, routes fallbacks, and caches repeated calls. Skip it for a single prototype calling one provider—direct SDK calls plus provider prompt caching are simpler. Add a gateway once two or more services need shared spend caps, audit logs, or automatic provider failover."
  - q: "Portkey vs LiteLLM — which should I choose in 2027?"
    a: "Pick LiteLLM (65k+ stars, v1.115.1+) when you want an actively shipping self-hosted Python library or proxy with broad provider coverage—making sure you are on a post-December 18, 2026 patched release—or Go-based Bifrost if Python proxy latency/memory becomes a bottleneck. Pick Portkey when you want an enterprise managed control plane and governance suite (sold as Palo Alto Networks Prisma AIRS AI Gateway following PANW's May 29, 2026 acquisition); if you self-host the OSS Portkey gateway, patch past v1.15.2 immediately for CVE-2026-156320."
  - q: "Which LiteLLM and Portkey security patches are mandatory entering 2027?"
    a: "For LiteLLM Proxy, December 18, 2026 advisories (including CVSS 9.9 GHSA-6g5v-v6mm-qqfv virtual-key bypass and CVSS 8.8 GHSA-w3rf-r5cc-8jcg spend-log injection/RCE) require upgrading to at least 1.108.33 (LTS), 1.112.9, 1.113.7, 1.114.1, or 1.115.1+ (note 1.114.0 remained affected, and 1.109–1.111 have no backport). For OSS Portkey AI Gateway, December 20, 2026's CVE-2026-156320 (CVSS 8.7) exposed /log/stream without auth in v1.8.3–v1.15.2—upgrade past v1.15.2 (incorporating commit 669825c), set admin_token, restrict network access, and rotate exposed provider keys."
  - q: "When is OpenRouter cheaper or more expensive than a self-hosted gateway?"
    a: "Under roughly $1,000/month in model spend, OpenRouter's 5.5% credit-purchase fee ($55/month at $1K spend) is usually cheaper than the engineering time and server bill of running and patching a self-hosted gateway (or compare Vercel AI Gateway's 0% routing markup). Above $3,000–$5,000/month ($165–$275/month in OpenRouter credit fees), running your own patched LiteLLM or Bifrost proxy pays for itself immediately while giving you direct provider contracts and prompt-cache control."
  - q: "Is Helicone still a good choice in 2027?"
    a: "Only for keeping an existing deployment running while you plan a migration. Mintlify acquired Helicone in March 2026 and placed it in maintenance mode (no new features; last tagged release and Docker image were August 21, 2025; a November 2026 site banner noted a move to Experiential Labs). For new projects, pair LiteLLM or Bifrost with Langfuse, MLflow, or Phoenix for observability."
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
  - title: "Auto Routing is now available on AI Gateway"
    url: "https://vercel.com/changelog/auto-routing-now-available-on-ai-gateway"
    publisher: "Vercel"
related: ["tool:portkey", "tool:helicone", "tool:litellm", "guide:llm-cost-latency-engineering", "skill:prompt-cache-optimizer", "agent:llm-cost-optimizer", "guide:calling-any-model-gateways", "tool:openrouter", "guide:litellm-vs-openrouter", "guide:best-llm-observability-tools-2026"]
---

If you have one Next.js app calling Claude or OpenAI, **you probably do not need an [LLM gateway](/glossary/ai-gateway) yet**—adding an extra network hop, another container to patch, and another place where streaming SSE chunks can stall solves a problem you don't have.

You earn a gateway the moment two or more services (or internal teams) need **one place to issue virtual keys, cap monthly spend before a runaway loop burns $4,000 overnight, fail over across inference providers, and unify OpenAI-compatible routing**.

**Updated Dec 30, 2026 for 2027:** The three names every older tutorial recommends—[Portkey](/tools/portkey), [LiteLLM](/tools/litellm), and [Helicone](/tools/helicone)—no longer have similar trajectories, and **late December 2026 delivered mandatory security patches for both LiteLLM Proxy and the open-source Portkey gateway**. Meanwhile, Go-native **Bifrost** matured for teams hitting Python-proxy ceilings, and hosted options expanded as **Vercel AI Gateway** added zero-markup batching, Audited ZDR, and cache-aware Auto Routing (`vercel/auto`) in public beta on December 26, 2026.

## 2027 gateway status, releases, and security baseline (checked Dec 30, 2026)

Before putting any proxy in your production request path, verify both release activity and whether your pinned image clears December 2026's security advisories:

| Gateway (2027 stack) | Status & latest checked (Dec 30, 2026) | Architecture & licence | Caching | Cost & governance | Mandatory security / 2027 note |
| --- | --- | --- | --- | --- | --- |
| **[LiteLLM](/tools/litellm)** | **65k+ stars**, `v1.115.1` (Dec 2026), hybrid Rust core expanding | Python library or self-hosted proxy (MIT core + Enterprise) | Exact / Redis proxy cache | Virtual keys, per-team budgets, rate limits, spend logs | **Patch Dec 18 advisories** (`1.108.33` / `1.112.9` / `1.113.7` / `1.114.1` / `1.115.1+`) |
| **[Portkey](/tools/portkey)** *(Prisma AIRS)* | **13.5k+ stars**; OSS `v1.15.2` (Jan 12, 2026) affected by Dec 20 CVE; enterprise PANW SaaS | TypeScript/Node OSS gateway (MIT) + hosted enterprise control plane | Simple + semantic caching | Virtual keys, budgets, guardrails, prompt management | Acquired by PANW (May 29, 2026); **patch OSS past `v1.15.2` (`CVE-2026-156320`)** |
| **Bifrost** (`maximhq/bifrost`) | **10.5k+ stars**, `core v1.22.0` / `framework v1.19.0` (Dec 2026) | **Go** self-hosted LLM & MCP proxy (Apache-2.0) | Exact + semantic caching | Virtual keys, budgets, complexity routers, Vault secrets, OTel | Strong high-concurrency alternative to Python proxies |
| **[Helicone](/tools/helicone)** | **6.3k stars**, last release `v2025.08.21-1` (Aug 21, 2025) | Apache-2.0 proxy + observability | Proxy exact cache | Cost/latency analytics | **Maintenance mode** since March 2026 Mintlify deal—do not start new builds |
| **[OpenRouter](/tools/openrouter)** / **Vercel AI Gateway** | Hosted SaaS (no proxy to run); Vercel `vercel/auto` beta Dec 26, 2026 | Multi-provider hosted routers | Provider prompt-cache passthrough (+ Vercel session pinning) | OpenRouter: **5.5% credit fee**; Vercel: **0% routing markup** (no BYOK on `vercel/auto`) | Best zero-ops routers under ~$1K–$3K/mo spend |

## The options, assessed honestly

### LiteLLM: broadest ecosystem, heaviest patching responsibility

[LiteLLM](/tools/litellm) dominates self-hosted deployments for a practical reason: it supports 100+ providers as either an in-process Python library or a standalone OpenAI-compatible proxy (`litellm --config config.yaml`), with Postgres-backed virtual keys, per-team spend caps, fallbacks, MCP governance, and model-alias routing (detailed in [Calling Any Model](/guides/concepts/calling-any-model-gateways)).

Two real operational trade-offs come with it:
1. **Python overhead under heavy concurrent streaming:** At moderate traffic (tens of requests/sec), LiteLLM Proxy is fine—and late-2026 releases expanded its hybrid Rust core. Still, at high concurrency with thousands of simultaneous SSE streams, Python's memory footprint and worker overhead stay heavier than a compiled Go proxy like Bifrost.
2. **Release velocity and security exposure cut both ways:** Shipping rapid releases (`v1.115.1` in late December 2026) brings day-one model coverage, but also demands disciplined security patching and staging canaries rather than unpinned `:latest` deploys.

**Pick it** when you want full self-hosted ownership, virtual keys, and day-one coverage of every niche provider—and have an ops cadence to apply security releases promptly. **Skip it** if you have zero appetite to patch and secure a proxy container—or if ultra-high-throughput low-latency proxying is your bottleneck.

### Portkey (now Palo Alto Networks Prisma AIRS AI Gateway)

[Portkey](/tools/portkey) paired a lightweight MIT routing gateway (1,600+ models, retries, fallbacks, simple + semantic caching) with a polished [LLMOps](/glossary/llmops) control plane for virtual keys, guardrails, prompt management, and budgets.

The big 2026 shift is corporate gravity: **Palo Alto Networks closed its acquisition of Portkey on May 29, 2026**, folding the managed platform into **Prisma AIRS AI Gateway**. As of December 30, 2026, `portkey.ai/pricing` routes straight to a Palo Alto Networks sales form (while docs still note a 10k-request free tier). On the self-hosted open-source side, `Portkey-AI/gateway` went most of 2026 without cutting a tagged release after **January 12, 2026 (`v1.15.2`)**—and on **December 20, 2026**, `CVE-2026-156320` disclosed unauthenticated access to `/log/stream` across `v1.8.3`–`v1.15.2` (see the hardening section below).

**Pick it** if you are an enterprise security/platform team already working with Palo Alto Networks and want a vendor-managed AI security + governance control plane. **Skip it** if you want a fast-moving community-driven self-hosted OSS gateway or transparent self-serve startup pricing.

### Bifrost: the compiled Go alternative to Python proxies

For teams who want LiteLLM's self-hosted ownership without Python worker overhead, Apache-2.0 **Bifrost** (`maximhq/bifrost`, 10.5k+ stars, shipping `core v1.22.0` and routing plugin updates through December 2026) runs as a single Go binary with OpenAI/Anthropic/Bedrock/Vertex routing, MCP gateway capabilities, virtual keys, complexity-based routers, Vault secrets backends, HA StatefulSet Helm charts, semantic caching, and OpenTelemetry export. It adds sub-millisecond proxy overhead and far lower RAM per concurrent stream than Python-based gateways.

**Pick it** when you are self-hosting at high concurrency or prefer deploying a single Go binary over a Python+Postgres stack. **Skip it** if you rely on LiteLLM's long tail of obscure community provider adapters.

### Helicone: do not start a new gateway here

> [!WARNING]
> **Helicone's 2026–2027 status:** Mintlify [acquired Helicone](https://www.mintlify.com/blog/mintlify-acquires-helicone) in March 2026 and placed it in **maintenance mode** (no new feature roadmap; last tagged GitHub release and Docker images date to August 21, 2025; a November 2026 site banner announced a further move to Experiential Labs with no roadmap). Existing self-hosted proxies keep working, so migrate on your own schedule—do not adopt it for a greenfield project.

For observability once you leave Helicone, use an OTel-native backend from [best LLM observability tools](/guides/comparisons/best-llm-observability-tools-2026) (Langfuse, MLflow, Phoenix, or Logfire).

### Hosted zero-ops alternatives: OpenRouter vs. Vercel AI Gateway

If you want multi-provider routing without operating a proxy at all, two hosted routers stand out entering 2027:
- **[OpenRouter](/tools/openrouter):** Broadest model marketplace with simple per-key limits, charging a **5.5% credit-purchase fee**.
- **Vercel AI Gateway:** Charges **0% routing markup** on provider list rates, added zero-markup batching and **Audited ZDR** routing in December 2026, and launched cache-preserving [Auto Routing (`vercel/auto`)](/news/2026-12-27-vercel-ai-gateway-auto-routing-beta) in public beta on December 26, 2026. Check `vercel/auto`'s beta boundaries carefully: as of December 30, 2026, it routes across three live models (`gemini-helium`, `gpt-6.2-sol`, `gemini-4-neon`) with no Anthropic Claude target, no BYOK, no AI SDK 5 support, billed `vercel/decision` classifier calls, and opt-in rather than default target-model ZDR.

## The two traps that waste money on gateways

### 1. OpenRouter's 5.5% credit fee crossover math

Many teams ask whether they should just use [OpenRouter](/tools/openrouter) instead of running a gateway at all (see [LiteLLM vs OpenRouter](/guides/comparisons/litellm-vs-openrouter)). Do the arithmetic against your monthly token spend:

- At **$200/month** in LLM usage, OpenRouter's 5.5% credit-purchase fee is **$11/month**—far cheaper than the cloud VM and engineering time to run LiteLLM. Use OpenRouter or Vercel AI Gateway.
- At **$1,000/month**, OpenRouter's fee is **$55/month**—still borderline worth paying for zero ops.
- At **$5,000/month**, the fee hits **$275/month ($3,300/year)** purely for routing convenience—and at **$20,000/month** it hits **$1,100/month ($13,200/year)**. Above ~$2,500–$3,000/month, self-hosting LiteLLM or Bifrost directly against provider keys pays back quickly and gives you direct zero-data-retention agreements and committed discounts.

### 2. Fix provider prompt caching BEFORE turning on semantic caching

Gateway vendors love demoing **semantic caching** (embedding incoming prompts and returning a previous LLM answer when cosine similarity exceeds ~0.95). In real applications, semantic caching is treacherous: `"Cancel invoice #4812"` and `"Cancel invoice #4821"` have near-identical embeddings, and returning a cached answer for a slightly different date, user role, or SQL filter causes silent data bugs.

Flip the order of operations:
1. **Fix provider-side prompt caching first** (system prompt + tool schemas + static context first, variable input last). Anthropic, OpenAI, Google, and DeepSeek discount cached input tokens by **90%–95% deterministically** with zero false-hit risk—use our [prompt-cache-optimizer](/skills/performance/prompt-cache-optimizer) skill to structure prefixes cleanly.
2. **Use exact-match proxy caching** only for idempotent, deterministic calls (`temperature=0`, identical prompt + model, e.g., document classification or static FAQ lookup).
3. **Save semantic caching** strictly for narrow, read-only public FAQ bots where you have calibrated the similarity threshold against real adversarial near-duplicate pairs.

## Harden a self-hosted gateway like an auth server (Dec 2026 patch checklist)

A gateway is a high-value target because it holds **every master provider API key** and sees **every customer prompt** in plaintext. Alongside earlier 2026 incidents (LiteLLM's remediated PyPI supply-chain compromise and patched `CVE-2026-42208` SQL injection), **late December 2026 brought critical disclosures on both major open-source gateways**:

> [!CAUTION]
> **Mandatory late-December 2026 patches (checked Dec 30, 2026):**
> - **LiteLLM Proxy (December 18, 2026 — five advisories):** Includes **`GHSA-6g5v-v6mm-qqfv` (CVSS 9.9)**—a mixed-case form `Content-Type` header bypass letting any valid low-privilege virtual key trigger SSRF and read proxy environment variables, master keys, and upstream API keys—and **`GHSA-w3rf-r5cc-8jcg` (CVSS 8.8)**, a spend-log query injection escalating to `proxy_admin` and chaining into container RCE via custom-code guardrails. Upgrade immediately to **`1.108.33+` (LTS)**, **`1.112.9+`**, **`1.113.7+`**, **`1.114.1+`**, or **`1.115.1+`**. Note that `1.114.0` remained vulnerable and release lines `1.109`–`1.111` receive no direct backports.
> - **Portkey OSS AI Gateway (December 20, 2026 — `CVE-2026-156320`, CVSS v4.0 8.7):** Missing authentication (`CWE-306`) on the `/log/stream` SSE route in default configurations of `Portkey-AI/gateway` **`1.8.3` through `1.15.2`** lets any unauthenticated caller with network access to the gateway port stream live upstream provider API keys, `Authorization` headers, prompts, and responses. Upgrade past `v1.15.2` (incorporating upstream commit `669825c`) and enforce `admin_token` in `conf.json`.
> - **Rotate secrets if exposed:** Patching the binary does not revoke already-leaked keys. If an affected LiteLLM or Portkey instance was reachable from the public internet or untrusted networks before patching, rotate your gateway master/admin keys and every upstream provider API key immediately.

Before putting *any* self-hosted gateway (LiteLLM, Bifrost, or Portkey OSS) into 2027 production:

- **Pin immutable versions and container digests** (`@sha256:...`), never `:latest`, and subscribe to GitHub Security Advisories for rapid patch turnaround.
- **Keep the proxy, `/log/stream`, and admin UI off the public internet**—bind to private VPC/internal mesh ingress only.
- **Separate master provider keys from app virtual keys**, issuing one scoped virtual key per service with a **hard monthly dollar ceiling** so a leaked staging key stops at $50 instead of draining your corporate card.
- **Turn off raw prompt-body logging** on routes carrying PII or secrets, keeping only token counts, latency, status codes, and hashed user IDs.

## Quick selection guide

- **Under ~$1,000/mo spend, zero ops appetite:** [OpenRouter](/tools/openrouter) or **Vercel AI Gateway** (or direct provider SDKs with a lightweight fallback wrapper).
- **Self-hosted default with widest provider ecosystem:** [LiteLLM](/tools/litellm) (on `1.115.1+` / patched LTS, pinned, private network).
- **Self-hosted at high streaming concurrency (Go, single binary):** **Bifrost** (`maximhq/bifrost`).
- **Enterprise governance & PANW security stack:** [Portkey](/tools/portkey) (Prisma AIRS AI Gateway; if self-hosting OSS, patch past `v1.15.2`).
- **On Helicone today:** keep existing proxy running stably while migrating observability to Langfuse/MLflow/Phoenix and routing to LiteLLM or Bifrost.

For the full cost-reduction stack behind the gateway, see [LLM Cost and Latency Engineering](/guides/advanced/llm-cost-latency-engineering), [LiteLLM vs OpenRouter](/guides/comparisons/litellm-vs-openrouter), and our [llm-cost-optimizer](/agents/data-ai/llm-cost-optimizer) agent.
