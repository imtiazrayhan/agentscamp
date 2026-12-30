---
title: "Best MCP Gateways in 2027"
description: "ToolHive, IBM ContextForge, Obot, Composio, Cloudflare, Kong, AWS, Microsoft, AnythingMCP, Portkey, LiteLLM, and archived Docker MCP Gateway compared."
seoTitle: "Best MCP Gateways 2027: ToolHive, ContextForge, Composio, Kong"
seoDescription: "Compare MCP gateways for 2027: Docker MCP Gateway archive, ToolHive v0.82.0, LiteLLM CVSS 9.9 patches, Portkey CVE-2026-156320, OAuth custody, and limits."
author: "Imtiaz Rayhan"
date: 2026-11-19
updated: "2026-12-30"
reviewed: "2026-12-30"
color: "blue"
depth: standard
topics: ["mcp"]
audience: ["developers", "devops", "security"]
tags: ["comparison", "mcp", "mcp-gateway", "security", "governance", "best-of"]
featured: false
keywords: ["best mcp gateways", "mcp gateway", "mcp gateway comparison", "toolhive mcp gateway", "open source mcp gateway", "enterprise mcp gateway"]
summary: "MCP gateways centralize OAuth custody, per-profile tool allowlists, and audit logs behind one endpoint—cutting both credential sprawl and startup token bloat. Entering 2027, Stacklok ToolHive (v0.82.0), IBM ContextForge, and Obot lead self-hosted OSS after Docker archived docker/mcp-gateway on Dec 17, 2026—while LiteLLM and Portkey users must patch critical Dec 2026 advisories."
keyTakeaways:
  - "Docker archived docker/mcp-gateway on December 17, 2026 (read-only after v0.44.3 with no public successor roadmap on the repo). Existing users should pin v0.44.3 and audit network bindings; new containerized local and Kubernetes deployments should look to Stacklok ToolHive (v0.82.0, Apache-2.0)."
  - "Patch two critical December 2026 gateway advisories before exposing any proxy: LiteLLM Proxy GHSA-6g5v-v6mm-qqfv (CVSS 9.9, Dec 18—upgrade to >=1.108.33, >=1.112.9, >=1.113.7, or >=1.114.1; 1.114.0 stays vulnerable) and open-source Portkey AI Gateway CVE-2026-156320 (CVSS 8.7—upgrade past 1.16.0 and set admin_token)."
  - "Wiring servers directly into clients burns context fast: across 16 mainstream MCP servers measured by AgentsCamp, raw tool schemas consume 33,874 startup tokens (183 tools)—making per-profile tool filtering as valuable as centralized OAuth and audit logging."
  - "Active open-source MCP gateways entering 2027: Stacklok ToolHive (v0.82.0, Apache-2.0, ~2.4k stars), IBM ContextForge (v1.1.3, Apache-2.0, ~5.0k stars), Obot (v0.29.1, MIT, ~1.3k stars), Microsoft MCP Gateway (v1.0.1, MIT, requires MCP 2026-07-28 clients), and AnythingMCP (v0.55.35, AGPL-3.0, 3-user Community cap)."
  - "Managed picks map to your existing control plane: Composio for multi-tenant SaaS OAuth, Cloudflare MCP server portals (GA Sept 2026) for Cloudflare One/Access, Amazon Bedrock AgentCore Gateway for AWS APIs/Lambdas, Kong AI Gateway Enterprise, and Portkey / Prisma AIRS."
  - "Cross retired proxies off old shortlists: Docker MCP Gateway (archived Dec 17, 2026), Smithery (proxy/hosting shut down Oct 31, 2026), MetaMCP (archived), and Lasso MCP Gateway (stalled since Jan 2026)."
faq:
  - q: "What is an MCP gateway?"
    a: "An MCP gateway is a reverse proxy between AI clients and upstream MCP servers that exposes multiple servers through one governed endpoint. It terminates user/agent authentication, holds or injects upstream credentials so secrets stay out of local mcp.json files, filters which tools each role sees (saving context tokens), enforces rate limits/DLP, and writes a single audit log."
  - q: "What happened to Docker MCP Gateway in December 2026?"
    a: "Docker officially archived the docker/mcp-gateway GitHub repository on December 17, 2026, leaving the repo read-only after v0.44.3 without a public successor roadmap posted on the repository. Existing teams should pin v0.44.3, verify servers aren't network-exposed, and evaluate active containerized alternatives such as Stacklok ToolHive (v0.82.0, Apache-2.0), Obot, or IBM ContextForge."
  - q: "What is the best open-source MCP gateway in 2027?"
    a: "Pick by deployment shape. Stacklok ToolHive (Apache-2.0, v0.82.0) leads containerized local (including native macOS microVMs without Docker Desktop) and Kubernetes MCP isolation with Virtual MCPs and MCP Events. IBM ContextForge (Apache-2.0, v1.1.3) leads multi-protocol self-hosting across MCP, A2A, and REST/gRPC. Obot (MIT, v0.29.1) bundles vMCPs, registries, and hosting. Microsoft MCP Gateway (MIT, v1.0.1) fits Azure/Entra ID on Kubernetes. AnythingMCP (AGPL-3.0, free up to 3 active users) stands out for generating MCP tools from legacy REST, SOAP, OData, and SQL."
  - q: "Which LiteLLM and Portkey versions are safe after the December 2026 advisories?"
    a: "For LiteLLM Proxy (which also fronts /mcp/ servers), BerriAI's December 18, 2026 CVSS 9.9 advisory (GHSA-6g5v-v6mm-qqfv) requires upgrading to >=1.108.33, >=1.112.9, >=1.113.7, or >=1.114.1 (1.114.0 remains vulnerable) and rotating master and provider keys if exposed. For open-source Portkey-AI/gateway, CVE-2026-156320 (CVSS 8.7 unauthenticated /log/stream leak affecting 1.8.3–1.15.2) requires upgrading past 1.16.0, setting admin_token, and rotating exposed keys."
  - q: "Is Smithery still an MCP gateway?"
    a: "No. Following Arcade.dev's August 5, 2026 acquisition, Smithery shut down its hosting, proxy URLs (run.tools and server.smithery.ai), API, Connect, Toolbox, accounts, and CLI on October 31, 2026. Smithery.ai continues only as a non-proxied directory."
  - q: "Do I need an MCP gateway?"
    a: "Skip it if you are a solo developer running three or four local servers—your client's native config is simpler. A gateway pays off as soon as multiple developers share servers, security rejects API keys sitting in laptop configs, you need one audit log, or raw MCP tool schemas are eating tens of thousands of startup tokens."
sources:
  - title: "stacklok/toolhive (v0.82.0)"
    url: "https://github.com/stacklok/toolhive"
    publisher: "Stacklok"
  - title: "docker/mcp-gateway (archived Dec 17, 2026)"
    url: "https://github.com/docker/mcp-gateway"
    publisher: "Docker"
  - title: "Docker MCP Gateway documentation"
    url: "https://docs.docker.com/ai/mcp-catalog-and-toolkit/mcp-gateway/"
    publisher: "Docker"
  - title: "MCP Gateway"
    url: "https://composio.dev/mcp-gateway"
    publisher: "Composio"
  - title: "microsoft/mcp-gateway"
    url: "https://github.com/microsoft/mcp-gateway"
    publisher: "Microsoft"
  - title: "IBM/mcp-context-forge"
    url: "https://github.com/IBM/mcp-context-forge"
    publisher: "IBM"
  - title: "AI MCP Proxy plugin"
    url: "https://developer.konghq.com/plugins/ai-mcp-proxy/"
    publisher: "Kong"
  - title: "MCP server portals are now generally available"
    url: "https://developers.cloudflare.com/changelog/post/2026-09-24-mcp-portals-ga/"
    publisher: "Cloudflare"
  - title: "Portkey MCP Gateway documentation"
    url: "https://portkey.ai/docs/product/mcp-gateway"
    publisher: "Portkey"
  - title: "Portkey-AI/gateway CVE-2026-156320 fix commit"
    url: "https://github.com/Portkey-AI/gateway/commit/669825cbe89ee51569918b8f78a9db486fd69dd4"
    publisher: "Portkey"
  - title: "BerriAI/litellm repository and security advisories"
    url: "https://github.com/BerriAI/litellm"
    publisher: "BerriAI"
  - title: "obot-platform/obot"
    url: "https://github.com/obot-platform/obot"
    publisher: "Obot"
  - title: "Amazon Bedrock AgentCore Gateway"
    url: "https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/gateway.html"
    publisher: "Amazon Web Services"
  - title: "HelpCode-ai/anythingmcp"
    url: "https://github.com/HelpCode-ai/anythingmcp"
    publisher: "helpcode.ai"
  - title: "Open-Source MCP Gateway"
    url: "https://anythingmcp.com/mcp-gateway"
    publisher: "AnythingMCP"
  - title: "lasso-security/mcp-gateway"
    url: "https://github.com/lasso-security/mcp-gateway"
    publisher: "Lasso Security"
  - title: "The future of Smithery"
    url: "https://smithery.ai/future"
    publisher: "Smithery"
  - title: "About the MCP Registry"
    url: "https://modelcontextprotocol.io/registry/about"
    publisher: "Model Context Protocol"
related: ["tool:docker-mcp-toolkit", "tool:composio", "tool:portkey", "tool:litellm", "guide:govern-mcp-servers", "guide:best-mcp-servers-2026", "glossary:mcp-gateway", "guide:deploy-remote-mcp-server", "agent:mcp-security-reviewer", "skill:mcp-config-auditor"]
---

Directly wiring MCP servers into every developer's IDE or CLI works fine for three servers on one laptop. By the tenth server across a twenty-person team, two things break at once: long-lived API tokens get copy-pasted into local `.mcp.json` files with zero revocation audit trail, and raw tool schemas silently eat your context window before anyone types a prompt. In AgentsCamp's live [MCP token overhead benchmark](/calculators/mcp-token-overhead) across 16 mainstream servers, exposing all 16 directly injects **183 tools and 33,874 startup tokens** on turn one—and a single tool-heavy server like Supabase MCP or Chrome DevTools MCP costs roughly 7,000 tokens by itself.

An [MCP gateway](/glossary/mcp-gateway) fixes both problems by placing one governed reverse proxy between your agents and your upstream servers. Late December 2026 shook up the shortlist heading into **2027**: Docker archived `docker/mcp-gateway` on **December 17, 2026**, making **Stacklok ToolHive (`v0.82.0`)**, **IBM ContextForge**, and **Obot** the top active self-hosted open-source options—while teams running **[LiteLLM](/tools/litellm)** or self-hosted **[Portkey](/tools/portkey)** face mandatory late-December security upgrades. For managed stacks, pick the gateway that matches where your identity or APIs already live: [Composio](/tools/composio) for SaaS OAuth, Cloudflare MCP server portals for Cloudflare One, Kong AI Gateway Enterprise, Amazon Bedrock AgentCore Gateway, or Portkey / Prisma AIRS.

## What an MCP gateway solves—and what it does not

Every gateway below covers some combination of five operational controls:
- **Centralized auth:** Agents sign in once through Entra ID, Okta, Auth0, Cloudflare Access, or gateway API keys instead of juggling per-server tokens.
- **Credential custody:** Upstream OAuth refresh tokens and API keys stay in the gateway rather than inside developer dotfiles.
- **Per-profile tool allowlists:** A support agent or frontend developer sees only the 6 tools they need instead of 60—slashing both blast radius and startup token burn. Servers like [Atlassian MCP Server](/tools/atlassian-mcp) even expose `?tools=all` specifically so gateways can filter a flat list cleanly.
- **Policy & DLP:** Role-based access, token/request rate limits, response field redaction, and HTTP data-loss prevention.
- **Unified audit logging:** One SIEM-ready record of which identity invoked which tool and when.

Check protocol alignment too: late-December 2026 releases of the [MCP TypeScript SDK 2.6.0](/news/2026-12-18-mcp-typescript-sdk-2-6-events-tasks) (experimental Events and Tasks on protocol `2026-07-28`) and [MCP Python SDK 2.4.0](/news/2026-12-19-mcp-python-sdk-2-4-oauth-client-skills) (built-in OAuth client and stricter Host/Origin checks) mean gateways are rapidly adopting `2026-07-28` event streams and Protected Resource Metadata validation. Do not confuse a gateway with a registry: the official MCP Registry (`registry.modelcontextprotocol.io`) is a metadata catalog—still in preview as of December 2026—not a runtime proxy. See [Connecting and Governing MCP Servers](/guides/mcp/govern-mcp-servers) for how registries, curation, and gateways fit together.

## Critical December 2026 security advisories to patch first

Because an MCP or AI gateway holds upstream tokens and sees every request payload, a proxy vulnerability exposes your entire tool fleet at once. Audit three December 2026 developments before rolling out or keeping an existing proxy in 2027:

> [!WARNING]
> - **[LiteLLM](/tools/litellm) Proxy (December 18, 2026 — CVSS 9.9):** BerriAI published a batch of critical advisories led by **GHSA-6g5v-v6mm-qqfv (CVSS 9.9)**, where a mixed-case form `Content-Type` header causes the auth layer and route handler to parse the body differently—letting any valid low-privilege virtual key bypass key restrictions and exfiltrate the master key, environment variables, and upstream provider credentials (paired with **GHSA-w3rf-r5cc-8jcg**, CVSS 8.8 spend-log injection to `proxy_admin`, plus MCP OAuth SSRF fixes). **Patched floors:** **`>= 1.108.33`, `>= 1.112.9`, `>= 1.113.7`, or `>= 1.114.1`** (**`1.114.0` is still vulnerable**). Never set `general_settings.parse_request_body_like_route: false`, and rotate master and upstream keys immediately if previously exposed.
> - **Open-source [Portkey](/tools/portkey) AI Gateway (`CVE-2026-156320` — CVSS v4.0 8.7 High):** `Portkey-AI/gateway` versions **`1.8.3` through `1.15.2`** exposed the `/log/stream` SSE route without authentication by default, allowing any network-reachable attacker to harvest upstream provider API keys, Authorization headers, and prompts/responses. Upgrade past **`1.16.0`** (commit `669825cb` / PR `#1657`), configure `admin_token`, keep the gateway off untrusted networks, and rotate exposed keys.
> - **`docker/mcp-gateway` archived (December 17, 2026):** No future upstream security patches will land on the archived repo—pin `v0.44.3` only for short-term local continuity and plan migration to an active gateway.

## The gateways at a glance (2027)

| Gateway | Deployment | License & live pulse (Dec 2026) | Credential custody & auth | Watch-out / gate |
| --- | --- | --- | --- | --- |
| **Stacklok ToolHive** | Local containers / macOS native VMs / K8s Operator | **Apache-2.0** (`v0.82.0`, `~2.4k` stars) | OIDC/OAuth PRM, container isolation, vMCPs, MCP Events | Removed discontinued Roo Code client in `v0.82.0` |
| IBM ContextForge | PyPI, Docker, Kubernetes (+ Redis) | Apache-2.0 (`v1.1.3`, `~5.0k` stars) | Built-in auth, retries, OTel tracing | Broader footprint than a simple proxy |
| Obot | Self-hosted Docker / Kubernetes | MIT (`v0.29.1`, `~1.3k` stars) | Per-user/group tool access & credential filters | Full platform (gateway + registries + hosting) |
| Microsoft MCP Gateway | Self-hosted Kubernetes / Azure | MIT (`v1.0.1`, `~940` stars) | Entra ID + `mcp.admin` RBAC | **Requires MCP `2026-07-28` clients** |
| AnythingMCP | Self-hosted Docker or EU Cloud (Frankfurt) | **AGPL-3.0** (`v0.55.35`, `~880` stars) | OAuth 2.0, AES-256-GCM Postgres secrets, field redaction | **Free cap: 3 active users**; SSO/SCIM is self-hosted Enterprise only; `amd64`-only image |
| [Composio](/tools/composio) | Composio Cloud; Enterprise VPC/self-host | MIT SDKs; proprietary gateway | Composio holds SaaS OAuth tokens (Cloud); SAML/OIDC/SCIM | Check third-party credential custody with security |
| Cloudflare MCP Portals | Managed (Cloudflare One) | Proprietary (GA Sept 24, 2026) | Cloudflare Access, service tokens, DLP, Logpush | Requires Cloudflare One / Zero Trust stack |
| Kong AI Gateway | Self-managed or Konnect | Apache-2.0 core; **Enterprise plugins** | OAuth2 plugin + per-tool ACLs (3.13+) | MCP plugins locked to AI Gateway Enterprise |
| [Portkey](/tools/portkey) MCP Gateway | Hosted or hybrid self-host | **Platform feature** (not MIT; OSS router MIT) | Okta/Auth0, per-user tool provisioning | Owned by Palo Alto Networks (Prisma AIRS); **patch OSS router `>1.16.0` for `CVE-2026-156320`** |
| AWS Bedrock AgentCore | Managed AWS | Proprietary | Inbound/outbound IAM & OAuth + Semantic Tool Selection | Tightly coupled to AWS APIs/Lambda |
| [LiteLLM](/tools/litellm) Proxy (`/mcp/`) | Self-hosted Docker / Kubernetes | MIT core; Enterprise license | Virtual keys, RBAC, budgets across LLMs + MCP + A2A | **Must patch `>=1.114.1` (or branch floor)** for Dec 18 CVSS 9.9 advisory |
| [Docker MCP Gateway](/tools/docker-mcp-toolkit) *(archived)* | Local Docker Desktop / CE | MIT (`v0.44.3` final — **archived Dec 17, 2026**) | Local Docker Desktop secrets + browser OAuth | **Read-only repo**; no public successor roadmap on GitHub |
| Lasso MCP Gateway *(stalled)* | Local Python CLI proxy | MIT (`v1.2.0`, `~400` stars) | Wraps local `mcp.json` | **Stalled** (no commits since Jan 22, 2026) |

## Active self-hosted open-source gateways

### Stacklok ToolHive
With Docker archiving `docker/mcp-gateway`, [Stacklok ToolHive](https://github.com/stacklok/toolhive) (`v0.82.0` released late December 2026, `~2.4k` GitHub stars, **Apache-2.0**) is now the clearest active replacement for teams that want isolated, containerized MCP execution from laptop to Kubernetes. ToolHive bundles a local CLI/desktop runtime, a Kubernetes Operator (`MCPServer` and `MCPRemoteProxy` CRDs), a self-hostable Registry Server, and a central Gateway that aggregates multiple backends into Virtual MCP (vMCP) endpoints with semantic tool search and OpenTelemetry audit logs.

Version **`v0.82.0`** (December 2026) added three practical upgrades for 2027 deployments: **macOS Apple native container runtime support** (running MCP servers inside per-container Linux microVMs without requiring Docker Desktop), full end-to-end **MCP Events** support (authorization, audit logging, rate limiting, and stdio push delivery), and tightened **Remote MCP OAuth Protected Resource Metadata (PRM)** plus SSRF/`allow_host`/`--allow-docker-gateway` networking controls (while dropping discontinued Roo Code client support).

**Pick it** as the default open-source containerized MCP runtime and gateway across developer laptops (especially Apple Silicon) and Kubernetes clusters. **Skip it** if you only want a lightweight non-containerized REST-to-MCP adapter for legacy ERPs.

### IBM ContextForge
At `v1.1.3` (December 9, 2026, `~5.0k` GitHub stars, Apache-2.0), ContextForge remains the highest-starred pure self-hosted enterprise proxy in the open-source field. Beyond MCP, it federates Agent-to-Agent (A2A) endpoints and existing REST/gRPC APIs behind one registry, gateway, admin UI, OpenTelemetry tracing pipeline, and 40+ plugin hooks. You can smoke-test it locally with `uvx --from mcp-contextforge-gateway mcpgateway` before scaling onto Kubernetes with Redis federation. See [MCP vs A2A](/guides/mcp/mcp-vs-a2a) if multi-agent protocol routing is on your roadmap.

**Pick it** when a platform engineering team wants permissive Apache-2.0 self-hosting that bridges MCP, REST/gRPC, and A2A in one layer. **Skip it** if you want per-server container isolation out of the box (ToolHive fits better there).

### Obot
Obot (`v0.29.1`, December 8, 2026, `~1.3k` stars, MIT) ships a full self-hosted MCP platform rather than just a reverse proxy: virtual MCP servers (vMCPs), MCP tunnels, per-user/per-group tool filtering, tool search, correlated audit logs, an LLM gateway, hosted MCP servers, and both MCP and Skills registries. Run it via Docker for evaluation and Kubernetes for production.

**Pick it** if your platform team wants gateway, internal MCP registry, Skills catalog, and server hosting in one MIT stack. **Skip it** if you already operate an API gateway and only need thin MCP proxying.

### Microsoft MCP Gateway
Microsoft's MIT-licensed Kubernetes gateway (`v1.0.1`, `~940` stars) splits a control-plane REST API (`/adapters`, `/tools`) from a stateless `/mcp` router backed by Entra ID and `mcp.admin` RBAC, with one-click Azure deployment and opt-in preview support for Agents and Sessions. **Check one hard compatibility requirement first:** `v1.0.1` enforces MCP **`2026-07-28`** clients, which breaks older MCP harnesses that have not updated to the current spec revision.

**Pick it** for Azure and Entra ID shops running Kubernetes with current `2026-07-28` MCP clients. **Skip it** if you run mixed older clients or live outside Azure.

### AnythingMCP
[AnythingMCP](https://anythingmcp.com/mcp-gateway) ([HelpCode-ai/anythingmcp](https://github.com/HelpCode-ai/anythingmcp), built by helpcode.ai in Germany, `v0.55.35` as of December 15, 2026) solves a problem pure MCP proxies skip: exposing systems that do not have MCP servers yet. Alongside proxying existing MCP servers behind one governed `/mcp` endpoint, it generates MCP tools without code from OpenAPI/REST, Postman collections, SOAP/WSDL, GraphQL, gRPC, OData (including SAP Gateway), IMAP/SMTP, and read-only SQL/MongoDB databases (PostgreSQL, MySQL, MariaDB, SQL Server, Oracle, SAP HANA, SQLite, MongoDB), plus a large JSON adapter catalog for ERP and logistics platforms (note some adapters are generated from vendor specs and flagged untested against live tenants). Every tier includes OAuth 2.0, per-user API keys, AES-256-GCM credentials in PostgreSQL, per-tool role allowlists, minute/hour rate limits, full input/output audit logs, and JSON response mapping that strips sensitive fields before they hit the model (set `"fallbackToRaw": false` to fail closed if a mapping breaks).

Respect three boundaries before adopting: the license is **AGPL-3.0**, the free self-hosted Community tier caps at **3 active users** (larger teams, OIDC SSO/SCIM, >30-day File Search, write-enabled Code Mode, and Company Memory require Enterprise—and SSO/SCIM is self-hosted Enterprise only, not on Frankfurt AnythingMCP Cloud), and the Docker quickstart image is `amd64`-only (emulated on Apple Silicon) and binds to `127.0.0.1` until you wire TLS via `./setup.sh` and Caddy.

**Pick it** when your real headache is safely exposing legacy ERPs, SOAP services, or internal SQL databases with field-level redaction. **Skip it** if every service you use already ships a clean MCP server or AGPL-3.0 / the 3-user cap blocks adoption.

### LiteLLM Proxy (`/mcp/`)
Many platform teams already run [LiteLLM](/tools/litellm) as an LLM proxy and enable its built-in `/mcp/` and A2A routing so model keys, budgets, and tool governance sit in one Postgres-backed gateway. That consolidation is convenient, but treat operational security as non-negotiable after BerriAI's **December 18, 2026** advisories (`GHSA-6g5v-v6mm-qqfv`, CVSS 9.9, plus `GHSA-w3rf-r5cc-8jcg`, CVSS 8.8, and MCP OAuth SSRF fixes): only run **`>= 1.108.33`, `>= 1.112.9`, `>= 1.113.7`, or `>= 1.114.1`** (never `1.114.0` or unpinned `:latest`), and rotate secrets if an unpatched instance was reachable.

**Pick it** only if you already standardize on LiteLLM Proxy for LLM routing and commit to prompt patch management. **Skip it** if you want a dedicated MCP-first gateway with container isolation.

## Managed and enterprise-platform gateways

### Composio MCP Gateway
Composio targets the nastiest operational chore in SaaS agents: managing hundreds of third-party OAuth apps, token refreshes, and per-user scopes. Each team gets a dedicated MCP endpoint carrying only approved tools, fronted by SAML/OIDC sign-in and SCIM provisioning, while combining Composio's managed SaaS toolkits with your own internal MCP servers under one metadata-only audit trail (tool-call payloads are not stored). By default, Composio Cloud holds custody of upstream OAuth credentials; VPC or self-hosted deployments require Enterprise.

**Pick it** when agents mostly talk to third-party SaaS apps (Slack, Linear, HubSpot, Salesforce, Google Workspace) and you refuse to build OAuth refresh plumbing yourself. **Skip it** if your security policy forbids external credential custody without paying for Enterprise VPC.

### Cloudflare MCP server portals
Generally available since September 24, 2026 inside Cloudflare One, MCP server portals put approved servers behind one Cloudflare Access endpoint with HTTP logging, Gateway DLP routing, Code Mode policies, static OAuth or service-token auth, and Logpush straight into your SIEM. (Note these portals are separate from [Cloudflare's own MCP servers](/tools/cloudflare-mcp), which expose Cloudflare APIs to agents.)

**Pick it** if your company already runs Cloudflare Access for zero-trust identity and wants managed MCP governance in an afternoon. **Skip it** if you are not on Cloudflare One and do not want to adopt a new zero-trust vendor just for MCP.

### Kong AI Gateway
Kong's `AI MCP Proxy` plugin (Kong Gateway 3.12+, per-tool ACLs from 3.13+) runs in four modes (`passthrough-listener`, `conversion-listener`, `conversion-only`, `listener`) to convert existing REST endpoints into MCP tools, aggregate upstream servers, emit logs/metrics, and pair with the `AI MCP OAuth2` plugin. The license catch trips up OSS Kong users: **although Kong Gateway's core is Apache-2.0, both MCP plugins require AI Gateway Enterprise** (and Konnect's MCP Registry remains tech preview as of December 2026).

**Pick it** if you already run Kong AI Gateway Enterprise in front of internal REST APIs and want zero-code REST-to-MCP conversion. **Skip it** if you run open-source Kong CE and are not upgrading to Enterprise.

### Portkey MCP Gateway
Portkey routes MCP clients through `https://mcp.portkey.ai/{server-slug}/mcp` with Okta/Auth0 auth, per-user tool provisioning, request- or token-based rate limits per key/server/tool, and unified guardrails alongside LLM traffic (see our [LLM gateways comparison](/guides/advanced/llm-gateways-compared)). Two caveats matter after Palo Alto Networks closed its Portkey acquisition on May 29, 2026 (rebranding docs as **Portkey / Prisma AIRS AI Gateway**): unlike Portkey's MIT LLM router on GitHub, the MCP gateway is a **proprietary platform feature**, not open source—and teams also self-hosting the open-source `Portkey-AI/gateway` router must patch past **`1.16.0`** (with `admin_token` enabled) to close **`CVE-2026-156320`** (CVSS 8.7 unauthenticated `/log/stream` credential leak in `1.8.3–1.15.2`).

**Pick it** if your org already standardizes on Portkey / Prisma AIRS for LLM routing and wants one policy surface for models and MCP tools. **Skip it** if you want a standalone open-source MCP proxy.

### Amazon Bedrock AgentCore Gateway
AgentCore Gateway turns existing OpenAPI specs, Smithy models, and AWS Lambda functions into managed MCP tools with inbound/outbound auth, built-in auditing, and **Semantic Tool Selection** so agents can search across hundreds of tools without stuffing every schema into context.

**Pick it** for AWS-native teams turning internal Lambdas and API Gateway services into governed MCP tools without writing server boilerplate. **Skip it** for multi-cloud or local developer desktop workflows.

## Archived, stalled, and retired gateways to cross off your 2027 shortlist

- **[Docker MCP Gateway](/tools/docker-mcp-toolkit) (`docker/mcp-gateway`):** Officially **archived read-only on December 17, 2026** (final tag `v0.44.3`) with no public successor roadmap posted on the GitHub repository. Existing setups can pin `v0.44.3` locally while migrating, but do not start new team or production rollouts on it—use **ToolHive** for containerized MCP isolation.
- **Lasso MCP Gateway:** MIT-licensed local CLI wrapper (`v1.2.0` January 21, 2026) with **no repository commits since January 22, 2026**—treat as reference code only.
- **[Smithery](/tools/smithery):** Acquired by Arcade.dev on August 5, 2026; shut down its hosted URLs (`run.tools`, `server.smithery.ai`), proxy, API, Connect, Toolbox, accounts, and CLI on **October 31, 2026**. `smithery.ai` survives only as a non-proxied directory.
- **MetaMCP:** Its open-source aggregator GitHub repository is archived—do not start new deployments on it.

## Decision checklist

- **Containerized local isolation (including Apple Silicon without Docker Desktop) or Kubernetes MCP Operator:** **Stacklok ToolHive (`v0.82.0`)**.
- **SaaS-heavy agents needing managed OAuth:** **Composio** (confirm Cloud custody vs. Enterprise VPC).
- **Permissive OSS self-hosting across MCP + A2A + REST/gRPC:** **IBM ContextForge (`v1.1.3`)**.
- **All-in-one MIT platform (gateway + registries + server hosting):** **Obot (`v0.29.1`)**.
- **Kubernetes + Entra ID on MCP `2026-07-28` clients:** **Microsoft MCP Gateway (`v1.0.1`)**.
- **Existing Cloudflare One / Kong Enterprise / AWS / Portkey / LiteLLM shops:** Stay inside your existing gateway only after verifying patch floors (LiteLLM `>=1.114.1` or branch floor; OSS Portkey `>1.16.0`).
- **Legacy ERPs, SOAP, OData, or internal SQL without writing MCP servers:** **AnythingMCP** (factor in AGPL-3.0, 3-user Community cap, and self-hosted Enterprise for SSO/SCIM).

A gateway controls *who* can call a server, not whether the upstream server's code or tool descriptions are safe. Audit servers before exposing them behind any proxy: [mcp-security-reviewer](/agents/quality-security/mcp-security-reviewer) inspects server source and tool descriptions for poisoning, and [mcp-config-auditor](/skills/security/mcp-config-auditor) checks leftover client configs on developer machines.

## Continue exploring

- [Connecting and Governing MCP Servers](/guides/mcp/govern-mcp-servers) — Registries, curation workflows, and MCP supply-chain risk.
- [Best MCP Servers of 2027](/guides/mcp/best-mcp-servers-2026) — Which servers are worth putting behind a gateway in the first place.
- [Deploying a Remote MCP Server](/guides/mcp/deploy-remote-mcp-server) — Hosting and auth patterns when you build servers in-house.
- [Best Claude Skills for MCP Development](/guides/skills/best-claude-skills-for-mcp-development) — Installable skills for building, testing, and auditing MCP servers.
- Definitions & profiles: [MCP gateway](/glossary/mcp-gateway), [AI gateway](/glossary/ai-gateway), [Docker MCP Toolkit](/tools/docker-mcp-toolkit), [Composio](/tools/composio), [Portkey](/tools/portkey), and [LiteLLM](/tools/litellm).
