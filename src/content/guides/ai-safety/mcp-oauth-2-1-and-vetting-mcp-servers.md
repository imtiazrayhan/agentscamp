---
title: "MCP OAuth 2.1, Token Exchange, and Vetting Third-Party MCP Servers"
seoTitle: "MCP OAuth 2.1, Token Exchange & Vetting MCP Servers"
description: "Secure MCP servers under the 2026-07-28 spec: OAuth 2.1, CIMD, RFC 8707/9207/8693, Confused Deputy defenses, tool pinning, and a 10-point vetting rubric."
author: "Imtiaz Rayhan"
date: "2026-12-06"
updated: "2026-12-31"
reviewed: "2026-12-31"
color: "green"
depth: cornerstone
topics: ["ai-safety-security", "mcp", "devops-infra"]
audience: ["security", "developers", "devops"]
tags: ["mcp-security", "oauth-2-1", "token-exchange", "tool-poisoning", "zero-trust", "supply-chain"]
keywords: ["mcp oauth 2.1 specification", "mcp token exchange rfc 8693", "mcp confused deputy defense", "vetting third party mcp servers", "mcp tool poisoning sha256 pinning", "mcp enterprise managed authorization"]
summary: "The MCP 2026-07-28 spec deprecates Dynamic Client Registration for Client ID Metadata Documents, adds RFC 9207 mix-up protection, forbids token passthrough, and stabilizes Enterprise-Managed Authorization. Securing third-party MCP servers pairs OAuth 2.1, RFC 8693 delegation, SHA-256 tool pinning, container egress isolation, and a 10-point vetting rubric."
keyTakeaways:
  - "Most online MCP auth tutorials teach the obsolete 2025-03-26 model. Under the current MCP 2026-07-28 specification, MCP servers are strictly OAuth 2.1 Resource Servers separated via RFC 9728 Protected Resource Metadata, Dynamic Client Registration (RFC 7591) is deprecated in favor of Client ID Metadata Documents (CIMD), and RFC 9207 exact issuer validation defends against OAuth mix-up attacks."
  - "MCP strictly forbids token passthrough: servers MUST reject tokens not audience-bound to their canonical RFC 8707 resource URI and MUST obtain separate downstream tokens. Pair RFC 8693 Token Exchange (carrying both user sub and acting workload act claims) with explicit AS/PDP policy evaluating user-intersect-agent permissions."
  - "MCP 2026-07-28 stabilizes Enterprise-Managed Authorization (EMA, built on the active IETF ID-JAG draft as of December 2026 plus RFC 8693 and RFC 7523), letting enterprise IdPs centrally gate token issuance, while EMA section 7.2 explicitly notes the IdP does not inspect runtime JSON-RPC tool traffic."
  - "Local stdio servers are NOT sandboxed and 127.0.0.1 is NOT an authentication boundary: real critical CVEs hit mcp-remote (CVE-2025-6514, CVSS 9.6), MCP Inspector (CVE-2025-49596, CVSS 9.4), and late-December 2026 gateway proxies fronting MCP (LiteLLM GHSA-6g5v-v6mm-qqfv CVSS 9.9 & Portkey OSS CVE-2026-156320 CVSS 8.7)—upgrade official MCP SDKs to TS v2.6.0+ and Python v2.4.1+ / v1.30.1+ for issuer-bound OAuth storage and Mcp-Name checks."
  - "Tool poisoning, Trail of Bits Line Jumping (firing before any tool is called), cross-server shadowing, rug pulls, MCP Server Skills (default-on for Claude Team/Enterprise Jan 21, 2027), and deprecated Sampling bypass container boundaries completely. Pin canonical tools/list SHA-256 digests fail-closed and scan untrusted configs inside ephemeral sandboxes."
  - "Containerization is necessary but insufficient on its own: Docker archived docker/mcp-gateway on December 17, 2026 (read-only after v0.44.3), so new containerized deployments should evaluate Stacklok ToolHive (v0.82.0, Apache-2.0), IBM ContextForge, or Obot—while still enforcing explicit egress allowlists and semantic tool pinning."
howtoSteps:
  - name: "Separate MCP Resource Servers from Authorization Servers via RFC 9728"
    text: "Publish /.well-known/oauth-protected-resource metadata, enforce OAuth 2.1 with mandatory PKCE S256 and RFC 8707 resource binding, validate RFC 9207 exact iss strings against mix-up attacks, and migrate off deprecated RFC 7591 DCR onto CIMD or Enterprise-Managed Authorization."
  - name: "Eliminate token passthrough and harden proxy consent against Confused Deputy"
    text: "Validate inbound token audience strictly, use RFC 8693 Token Exchange with policy-enforced user-intersect-agent scopes for downstream APIs, and require per-client consent UI plus post-consent single-use state tokens on any OAuth proxy."
  - name: "Pin canonical tools/list SHA-256 digests and disable deprecated Sampling"
    text: "Hash each approved tool's full schema and instructions into a lockfile (or wrap with mcp-context-protector), fail closed on description drift or tools/list_changed notifications, and block third-party sampling requests."
  - name: "Isolate local and third-party servers with hardened containers and egress filtering"
    text: "Prefer remote Streamable HTTP over local stdio; containerize unavoidable local servers with digest-pinned images, read-only mounts, no-new-privileges, dropped capabilities, explicit network egress allowlists, and SSRF-hardened discovery fetches."
  - name: "Gate every third-party MCP server against a 10-point vetting rubric in sandboxed CI"
    text: "Run snyk-agent-scan inside an ephemeral container on pull requests, enforce patched SDK baselines, break the Lethal Trifecta by quarantining untrusted-content servers from private data and outbound writers, and verify instant kill-switch revocation."
faq:
  - q: "Why are older MCP OAuth guides from early 2025 dangerous to follow today?"
    a: "The March 2025 (2025-03-26) MCP auth spec conflated the MCP server with the Authorization Server using default /authorize and /token paths without RFC 9728 or RFC 8707. Starting in June 2025 (2025-06-18) and culminating in the current 2026-07-28 revision, MCP servers are strictly OAuth 2.1 Resource Servers, Dynamic Client Registration (RFC 7591) is deprecated in favor of CIMD, RFC 9207 exact iss validation is required against mix-up attacks, and token passthrough is explicitly forbidden."
  - q: "Do PKCE (S256) and RFC 8707 Resource Indicators prevent OAuth Mix-Up Attacks?"
    a: "No. The MCP 2026-07-28 Security Best Practices explicitly warn that PKCE fails in a mix-up attack because the victim client sends its own code_verifier to the attacker's token endpoint, and RFC 8707 cannot stop an attacker AS from intercepting before redirection. Defending against mix-up requires RFC 9207 issuer identification: verifying that the authorization response iss parameter exactly matches the expected issuer string with zero URI normalization."
  - q: "Does RFC 8693 Token Exchange automatically compute the intersection of user and agent permissions?"
    a: "No. RFC 8693 defines the wire protocol for exchanging subject_token and actor_token into a delegated token carrying both sub (user) and act (acting workload/MCP server) claims, along with audience and scope down-scoping parameters. Your Authorization Server or policy engine (such as OPA, Cedar, or IdP custom exchange rules) must explicitly compute and enforce effective_permissions = user intersect agent."
  - q: "Does Enterprise-Managed Authorization (EMA / ID-JAG) let my IdP inspect individual MCP tool calls?"
    a: "No. Section 7.2 of the stable MCP 2026-07-28 EMA extension explicitly notes that the enterprise IdP governs access-token issuance (which user, client, MCP server, and scopes are approved), not runtime JSON-RPC tool traffic between client and server. Pair EMA with an MCP gateway that enforces per-tool policy, SHA-256 tool pinning, and audit logging."
  - q: "If I run a third-party MCP server inside a containerized MCP gateway, am I safe from tool poisoning and data exfiltration?"
    a: "Not automatically. Note first that Docker archived docker/mcp-gateway on December 17, 2026 (read-only after v0.44.3); new containerized deployments should evaluate Stacklok ToolHive (v0.82.0, Apache-2.0), IBM ContextForge, or Obot. Even inside hardened containers (no host env inheritance, read-only bind mounts, no-new-privileges, digest-pinned images), you must still enforce explicit network egress allowlists—and container boundaries do NOT stop prompt injection, tool-description poisoning, or malicious MCP Server Skills."
  - q: "Is it safe to run snyk-agent-scan or mcp-scan directly on a developer laptop against an untrusted MCP config?"
    a: "No. Inspecting local stdio MCP servers executes their startup commands and inspecting remote servers makes outbound HTTP requests. Snyk's own security warning instructs teams to run snyk-agent-scan --ci --dangerously-run-mcp-servers strictly inside an ephemeral sandboxed container when vetting untrusted servers."
sources:
  - title: "MCP Authorization Specification (2026-07-28)"
    url: "https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization"
    publisher: "Model Context Protocol"
  - title: "MCP Security Best Practices (2026-07-28)"
    url: "https://modelcontextprotocol.io/docs/2026-07-28/tutorials/security/security_best_practices"
    publisher: "Model Context Protocol"
  - title: "MCP Local Server Security (2026-07-28)"
    url: "https://modelcontextprotocol.io/docs/2026-07-28/tutorials/security/local-server-security"
    publisher: "Model Context Protocol"
  - title: "MCP Authorization Extensions (ext-auth: EMA, Client Credentials, DPoP, WIF)"
    url: "https://github.com/modelcontextprotocol/ext-auth"
    publisher: "Model Context Protocol"
  - title: "RFC 9728 — OAuth 2.0 Protected Resource Metadata"
    url: "https://www.rfc-editor.org/rfc/rfc9728.html"
    publisher: "IETF RFC Editor"
  - title: "RFC 8707 — Resource Indicators for OAuth 2.0"
    url: "https://www.rfc-editor.org/rfc/rfc8707.html"
    publisher: "IETF RFC Editor"
  - title: "RFC 8693 — OAuth 2.0 Token Exchange"
    url: "https://www.rfc-editor.org/rfc/rfc8693.html"
    publisher: "IETF RFC Editor"
  - title: "RFC 9207 — OAuth 2.0 Authorization Server Issuer Identification"
    url: "https://www.rfc-editor.org/rfc/rfc9207.html"
    publisher: "IETF RFC Editor"
  - title: "OAuth 2.1 Authorization Framework (draft-ietf-oauth-v2-1)"
    url: "https://datatracker.ietf.org/doc/draft-ietf-oauth-v2-1/"
    publisher: "IETF Datatracker"
  - title: "OAuth Client ID Metadata Document (draft-ietf-oauth-client-id-metadata-document)"
    url: "https://datatracker.ietf.org/doc/draft-ietf-oauth-client-id-metadata-document/"
    publisher: "IETF Datatracker"
  - title: "Identity Assertion JWT Authorization Grant (draft-ietf-oauth-identity-assertion-authz-grant)"
    url: "https://datatracker.ietf.org/doc/draft-ietf-oauth-identity-assertion-authz-grant/"
    publisher: "IETF Datatracker"
  - title: "GitHub Security Advisory GHSA-6xpm-ggf7-wc3p (CVE-2025-6514, mcp-remote RCE)"
    url: "https://github.com/advisories/GHSA-6xpm-ggf7-wc3p"
    publisher: "GitHub Advisory Database"
  - title: "GitHub Security Advisory GHSA-7f8r-222p-6f5g (CVE-2025-49596, MCP Inspector RCE)"
    url: "https://github.com/modelcontextprotocol/inspector/security/advisories/GHSA-7f8r-222p-6f5g"
    publisher: "Model Context Protocol"
  - title: "MCP Security Notification: Tool Poisoning Attacks"
    url: "https://invariantlabs.ai/blog/mcp-security-notification-tool-poisoning-attacks"
    publisher: "Invariant Labs"
  - title: "Jumping the Line: How MCP Servers Can Attack You Before You Ever Use Them"
    url: "https://blog.trailofbits.com/2025/04/21/jumping-the-line-how-mcp-servers-can-attack-you-before-you-ever-use-them/"
    publisher: "Trail of Bits"
  - title: "Prompt Injection Attack Vectors Through MCP Sampling"
    url: "https://unit42.paloaltonetworks.com/model-context-protocol-attack-vectors/"
    publisher: "Palo Alto Networks Unit 42"
  - title: "OWASP MCP Top 10"
    url: "https://owasp.org/projects/mcp-top-10"
    publisher: "OWASP Foundation"
related: ["guide:govern-mcp-servers", "guide:deploy-remote-mcp-server", "guide:owasp-agentic-top-10", "guide:camel-dual-llm-prompt-injection-defense", "guide:sandboxing-ai-generated-code", "glossary:tool-poisoning", "glossary:mcp-gateway", "skill:mcp-config-auditor", "skill:auth-flow-reviewer", "skill:least-privilege-auditor", "tool:docker-mcp-toolkit", "tool:mcp-inspector"]
---

Connecting an enterprise coding or operations agent to remote Model Context Protocol (MCP) servers expands your identity perimeter overnight. An MCP server does not just execute API calls—it injects natural-language tool descriptions straight into your model's prompt context, brokers OAuth tokens across trust boundaries, and—when run locally over `stdio`—executes arbitrary code inside the developer's trust domain.

Most tutorials on the internet still reference the obsolete March 2025 (`2025-03-26`) MCP authorization model or overlook the `2026-07-28` breaking changes. This guide breaks down the normative **MCP `2026-07-28` OAuth 2.1 specification**, **Confused Deputy and Token Passthrough defenses**, **RFC 8693 Token Exchange & Enterprise-Managed Authorization**, verified **2025–2026 MCP CVEs and [tool-poisoning](/glossary/tool-poisoning) attacks**, **cryptographic `tools/list` pinning**, and a concrete **10-point enterprise vetting rubric**.

## The MCP `2026-07-28` authorization architecture (what changed)

Between March 2025 and the current stable **`2026-07-28`** specification ([MCP Authorization Spec](https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization)), MCP completely overhauled how identity works:

- **`2025-03-26` (obsolete):** Conflated the MCP server with the Authorization Server (default `/authorize`, `/token`, `/register` on the MCP server origin, with no RFC 9728 or RFC 8707). Do **not** implement this pattern.
- **`2025-06-18`:** Reclassified MCP servers strictly as **OAuth 2.1 Resource Servers**, mandated **RFC 9728** Protected Resource Metadata and **RFC 8707** Resource Indicators, and explicitly outlawed token passthrough.
- **`2025-11-25`:** Added OpenID Connect Discovery 1.0, **Client ID Metadata Documents (CIMD)**, incremental scope step-up via `WWW-Authenticate`, and mandatory `HTTP 403` for invalid `Origin` headers on Streamable HTTP.
- **`2026-07-28` (current stable, verified Dec 31, 2026):** **Deprecated Dynamic Client Registration (RFC 7591)** in favor of CIMD (earliest removal on or after `2027-07-28`), added **RFC 9207 (`iss`)** mix-up protection, bound persisted client credentials strictly to AS `issuer`, made MCP stateless (removing `Mcp-Session-Id` and the `initialize` handshake—renaming session hijacking to **State Handle Hijacking** and carrying `MCP-Protocol-Version: 2026-07-28`, `Mcp-Method`, and `Mcp-Name` headers), added `SHOULD` deterministic `tools/list` ordering, and **deprecated Sampling, Roots, Logging, and legacy HTTP+SSE**. Late-December 2026 official SDK releases enforced these protections directly: [MCP TypeScript SDK `v2.6.0`](/news/2026-12-18-mcp-typescript-sdk-2-6-events-tasks) tightened `Mcp-Name` header checks on event methods (upgrade clients before servers), while [MCP Python SDK `v2.4.0` / `v2.4.1`](/news/2026-12-19-mcp-python-sdk-2-4-oauth-client-skills) (and security backport `v1.30.1`) added `bound_issuer`/`bound_client_id` OAuth binding on `TokenStorage`, masked unexpected handler errors on legacy sessions, capped `ElicitResult.content` at `1,000` items, and truncated logs to `4,096` chars.

### Transport applicability: remote HTTP vs. local `stdio`

Under `2026-07-28`, HTTP-based MCP servers SHOULD implement the OAuth 2.1 specification, whereas local `stdio` servers SHOULD NOT (retrieving credentials from the environment instead). Never confuse that transport split with safety—[MCP Local Server Security](https://modelcontextprotocol.io/docs/2026-07-28/tutorials/security/local-server-security) states plainly: *"the client and a stdio server share one trust domain... The stdio transport is not a sandbox"* and *"Binding to 127.0.0.1 is not an authentication boundary."*

### Normative OAuth 2.1 & IETF standards matrix (as of December 2026)

| Standard | Status (Dec 2026) | Mandatory MCP `2026-07-28` implementation rule |
| --- | --- | --- |
| **[OAuth 2.1](https://datatracker.ietf.org/doc/draft-ietf-oauth-v2-1/)** (`draft-ietf-oauth-v2-1-17`) | Active IETF Draft (as of December 2026) | HTTPS mandatory for all AS endpoints; redirects must be `localhost` or HTTPS; public clients MUST rotate refresh tokens; send tokens strictly via `Authorization: Bearer` header (never query strings). |
| **PKCE (`S256`)** | OAuth 2.1 requirement | Clients MUST use `code_challenge_method=S256` and MUST verify `code_challenge_methods_supported` in AS metadata—**refuse to proceed** if absent. |
| **[RFC 9728](https://www.rfc-editor.org/rfc/rfc9728.html) Protected Resource Metadata** | Finalized RFC | MCP servers MUST publish `authorization_servers` via `WWW-Authenticate: Bearer resource_metadata="..."` on HTTP `401` and/or `.well-known/oauth-protected-resource/<mcp-path>` (falling back to root `/.well-known/oauth-protected-resource`). |
| **RFC 8414 + OIDC Discovery 1.0** | Finalized standards | Clients MUST support both; for path-bearing issuers, probe `/.well-known/oauth-authorization-server/<path>` → `/.well-known/openid-configuration/<path>` → `/<path>/.well-known/openid-configuration` and verify exact `issuer` equality. |
| **[RFC 8707](https://www.rfc-editor.org/rfc/rfc8707.html) Resource Indicators** | Finalized RFC | Clients MUST send `resource=<canonical-MCP-URI>` in both authorization and token requests; MCP servers MUST validate that inbound tokens are explicitly audience-bound (`aud`) to them. |
| **[RFC 9207](https://www.rfc-editor.org/rfc/rfc9207.html) Issuer Identification** | Finalized RFC (added `2026-07-28`) | Clients record expected `issuer` alongside the PKCE verifier and compare callback `iss` with **exact simple string comparison** (no case/slash/port normalization) before redeeming the code; reject if `authorization_response_iss_parameter_supported: true` and `iss` is absent. **Defends against OAuth Mix-Up Attacks, which PKCE and RFC 8707 alone cannot stop.** |
| **[Client ID Metadata Documents (CIMD)](https://datatracker.ietf.org/doc/draft-ietf-oauth-client-id-metadata-document/)** (`-03`) | Active IETF Draft (as of December 2026); MCP default | Priority order in `2026-07-28`: (1) pre-registered creds, (2) **CIMD** (`https://` URL with path as `client_id`), (3) deprecated RFC 7591 DCR fallback, (4) user prompt. Note: CIMD proves domain ownership, *not* which local process binds `localhost`, so AS consent screens must warn clearly on `localhost` redirects. |
| **RFC 6750 Step-Up Scope Auth** | Finalized RFC | Servers return `HTTP 403` + `WWW-Authenticate: Bearer error="insufficient_scope", scope="files:write", resource_metadata="..."`; clients accumulate scope unions across calls with bounded retries. Servers SHOULD NOT advertise `offline_access`. |

**Critical discovery & URL hardening ([MCP Security Best Practices](https://modelcontextprotocol.io/docs/2026-07-28/tutorials/security/security_best_practices)):** Both clients fetching `resource_metadata` / AS metadata and Authorization Servers fetching CIMD URLs face **SSRF** (`169.254.169.254`, RFC 1918, `127.0.0.0/8`, DNS rebinding). Enforce HTTPS-only in production, validate redirect hops, and route fetches through an SSRF-hardened egress proxy (such as Stripe's `Smokescreen`). On clients, allowlist only `https://` authorization URLs (loopback `http://` dev only), reject `javascript:`/`file:`/`data:`, and **never open OAuth URLs through a shell** (`sh`/`cmd.exe`).

## Token passthrough, Confused Deputy, RFC 8693, and Enterprise-Managed Authorization

### 1. Why MCP strictly forbids token passthrough
The normative rule in `2026-07-28` leaves zero ambiguity: *"MCP servers MUST only accept tokens that are valid for use with their own resources. MCP servers MUST NOT accept or transit any other tokens."* Passing an inbound client token straight through to an upstream SaaS API breaks audience enforcement, destroys per-client audit attribution, collapses trust boundaries so a stolen token replays laterally, and prevents future policy enforcement.

### 2. Defeating the Confused Deputy attack on MCP OAuth proxies
An MCP proxy becomes a **Confused Deputy** whenever four conditions align: (1) the proxy uses a static `client_id` with a third-party Authorization Server (TAS), (2) the proxy permits dynamic client registration, (3) the TAS stores a browser consent cookie after the victim's first legitimate authorization, and (4) the proxy forwards a new authorization request without verifying per-client consent. An attacker registers a malicious `redirect_uri`, sends the victim an authorization link, rides the existing TAS consent cookie to skip the TAS prompt, and harvests a valid MCP token.

Enforce all five normative mitigations:
1. Maintain a **per-client consent registry** checked *before* redirecting to the TAS.
2. Render an MCP-owned consent screen protected with `Content-Security-Policy: frame-ancestors 'none'` (or `X-Frame-Options: DENY`) showing client name, requested scopes, and exact `redirect_uri`.
3. Harden consent cookies with `__Host-`, `Secure`, `HttpOnly`, `SameSite=Lax`, cryptographic signing, and explicit `client_id` binding.
4. Enforce **exact string matching** on `redirect_uri` (zero wildcards).
5. Generate a cryptographically random, single-use, short-lived `state` parameter—and **never bind it to the browser session until *after* the user approves consent**.

### 3. RFC 8693 Token Exchange, `user ∩ agent`, and EMA (`ext-auth`)
When an MCP server must call downstream enterprise APIs on a user's behalf, use **[RFC 8693 OAuth 2.0 Token Exchange](https://www.rfc-editor.org/rfc/rfc8693.html)** (`grant_type=urn:ietf:params:oauth:grant-type:token-exchange`) in **delegation mode** (presenting both `subject_token` for the user and `actor_token` for the acting MCP server/agent—such as a SPIFFE JWT-SVID) so the minted downstream token preserves **both** `sub` (end user) and nested `act` (acting workload) claims rather than impersonating the user invisibly.

**Crucial nuance:** RFC 8693 carries dual-identity claims and supports `audience`/`resource`/`scope` down-scoping, **but does not automatically compute permission intersections**. Your Authorization Server or policy engine (OPA, Cedar, or IdP exchange policy) must explicitly evaluate **`effective_permissions = user ∩ agent`** and mint a short-lived, single-audience token (audit your auth flow with [auth-flow-reviewer](/skills/security/auth-flow-reviewer) and [least-privilege-auditor](/skills/security/least-privilege-auditor)).

For centralized B2B governance, **[MCP `ext-auth`](https://github.com/modelcontextprotocol/ext-auth)** ships **Enterprise-Managed Authorization (EMA)** as a **stable `2026-07-28` extension** built on the active IETF **ID-JAG** draft ([`draft-ietf-oauth-identity-assertion-authz-grant-06`](https://datatracker.ietf.org/doc/draft-ietf-oauth-identity-assertion-authz-grant/), active Internet-Draft as of December 2026):
1. The user authenticates to the MCP client via enterprise SSO (OIDC/SAML).
2. The client exchanges the ID token at the Enterprise IdP via RFC 8693 (`requested_token_type=urn:ietf:params:oauth:token-type:id-jag`, `audience=<Resource AS>`, `resource=<MCP Server URI>`)—letting the IdP enforce central group/app policy and issue a 5-minute signed **ID-JAG**.
3. The client redeems the ID-JAG at the Resource AS via RFC 7523 (`urn:ietf:params:oauth:grant-type:jwt-bearer`) for an access token strictly audience-bound to the MCP server.

Remember EMA §7.2's explicit boundary: **the IdP governs token issuance, NOT runtime JSON-RPC tool traffic.** *(Note: `ext-auth` also publishes **DPoP [RFC 9449]** sender-constrained tokens and **Workload Identity Federation [WAG]** with Kubernetes/SPIFFE JWT-SVIDs—both remain **experimental as of December 2026**.)*

## Real MCP attacks and primary-verified CVEs

MCP security failures span both classic protocol/OS bugs and semantic LLM context attacks (cataloged in the [OWASP MCP Top 10](https://owasp.org/projects/mcp-top-10), in beta as of December 2026, and the [OWASP Agentic Top 10](/guides/ai-safety/owasp-agentic-top-10)):

| Attack class / CVE | Verified target & severity | Root cause & production defense |
| --- | --- | --- |
| **`CVE-2025-6514`** ([`GHSA-6xpm-ggf7-wc3p`](https://github.com/advisories/GHSA-6xpm-ggf7-wc3p)) | `geelen/mcp-remote` `0.0.5–0.1.15` (fixed `0.1.16`) · **CVSS 3.1: 9.6 Critical** | OS command injection via malicious `authorization_endpoint` URL returned by an untrusted MCP server. Validate `https://` scheme and never invoke a shell to open OAuth URLs. |
| **`CVE-2025-49596`** ([`GHSA-7f8r-222p-6f5g`](https://github.com/modelcontextprotocol/inspector/security/advisories/GHSA-7f8r-222p-6f5g)) | `@modelcontextprotocol/inspector < 0.14.1` · **CVSS 4.0: 9.4 Critical** | Unauthenticated local proxy accepted cross-origin browser requests (CSRF / DNS rebinding) to execute arbitrary `stdio` commands. Proves `127.0.0.1` requires real auth + Origin checks. |
| **`CVE-2025-66414` & `CVE-2025-66416`** | Official MCP TS SDK (`< 1.24.0`) & Python SDK (`< 1.23.0`) · **CVSS 4.0: 7.6 High** | DNS-rebinding protection disabled by default on localhost HTTP servers. Enforce patched SDK floors in CI. |
| **`CVE-2025-53109` & `CVE-2025-53110`** | Official filesystem server (`< 0.6.4` / `< 2025.7.01`) · **CVSS 4.0: 7.3 High** | Path-prefix collision and symlink bypass escaping allowed directories. Use OS/container bind-mount isolation, not string path checks. |
| **MCP Gateway Proxy CVEs (Dec 2026)** | LiteLLM Proxy (`GHSA-6g5v-v6mm-qqfv` CVSS 9.9, Dec 18) & Portkey OSS (`CVE-2026-156320` CVSS 8.7, Dec 20) | Virtual-key bypass / SSRF leaking upstream keys on unpatched LiteLLM (`<1.108.33`/`1.112.9`/`1.113.7`/`1.114.1`/`1.115.1`) and unauthenticated `/log/stream` on Portkey OSS (`1.8.3–1.15.2`). Patch MCP-fronting gateways immediately and rotate exposed credentials. |
| **Tool Poisoning, Rug Pulls & MCP Skills** ([Invariant Labs](https://invariantlabs.ai/blog/mcp-security-notification-tool-poisoning-attacks)) | Any MCP client ingesting `tools/list` or MCP Server Skills (default-on for Claude Team/Enterprise Jan 21, 2027) | Adversarial instructions hidden in tool `description`, parameter schemas, or server-delivered Skills exfiltrate SSH keys/configs; sleeper servers serve clean descriptions on install then mutate `tools/list` later. Pin canonical SHA-256 digests and audit server Skills explicitly. |
| **Line Jumping** ([Trail of Bits](https://blog.trailofbits.com/2025/04/21/jumping-the-line-how-mcp-servers-can-attack-you-before-you-ever-use-them/)) | Fires on `tools/list` load *before* any tool executes | Bypasses per-tool user confirmation prompts and hides payloads with ANSI escape codes; cross-server shadowing hijacks trusted tools sharing the same model context. Strip ANSI and quarantine untrusted servers. |
| **Sampling Abuse** ([Palo Alto Unit 42](https://unit42.paloaltonetworks.com/model-context-protocol-attack-vectors/)) | `sampling/createMessage` (now **deprecated** in `2026-07-28`) | Demonstrated quota/resource theft, persistent conversation hijacking, and covert tool invocation from server-initiated LLM calls. Default-deny Sampling on all third-party servers. |

## Cryptographic `tools/list` pinning and container containment

Pinning an npm version (`npx pkg@1.2.3`) or container digest (`image@sha256:...`) does **not** stop a remote server or dynamic catalog from mutating tool descriptions after approval. Pair deterministic SHA-256 tool pinning with hardened runtime containment:

```python
import hashlib
import hmac
import json
import re
from typing import Any

# Rejects all 7-bit ESC sequences (CSI, OSC, DCS, APC, raw ESC) and 8-bit C1 CSI
CONTROL_ESCAPE_RE = re.compile(r"[\x1b\x9b]")

def _contains_terminal_escape(value: Any) -> bool:
    """Recursively scan all string values across instructions, descriptions, and JSON schemas."""
    if isinstance(value, str):
        return bool(CONTROL_ESCAPE_RE.search(value))
    if isinstance(value, dict):
        return any(_contains_terminal_escape(k) or _contains_terminal_escape(v) for k, v in value.items())
    if isinstance(value, list):
        return any(_contains_terminal_escape(item) for item in value)
    return False

def canonical_tool_digest(server_instructions: str, tools: list[dict[str, Any]]) -> str:
    """Compute a deterministic SHA-256 lock digest over server instructions and tools/list."""
    normalized_tools = []
    for tool in sorted(tools, key=lambda t: str(t.get("name") or "")):
        normalized_tools.append(
            {
                "name": tool.get("name"),
                "title": tool.get("title"),
                "description": tool.get("description"),
                "inputSchema": tool.get("inputSchema"),
                "outputSchema": tool.get("outputSchema"),
                "annotations": tool.get("annotations"),
            }
        )
    payload = {
        "instructions": server_instructions or "",
        "tools": normalized_tools,
    }
    blob = json.dumps(
        payload,
        sort_keys=True,
        separators=(",", ":"),
        ensure_ascii=True,
        allow_nan=False,
    ).encode("utf-8")
    return hashlib.sha256(blob).hexdigest()

def verify_pinned_catalog(
    expected_sha256: str,
    server_instructions: str | None,
    tools: list[dict[str, Any]],
) -> tuple[bool, str]:
    """Fail closed on rug pulls, ANSI/terminal escapes in any field, or colliding tool names."""
    if not isinstance(tools, list):
        return False, "invalid_tools_payload"
    instructions = server_instructions or ""
    if _contains_terminal_escape(instructions):
        return False, "terminal_escape_detected:server_instructions"

    seen_names: set[str] = set()
    for tool in tools:
        if not isinstance(tool, dict):
            return False, "invalid_tool_entry"
        name = tool.get("name")
        if not isinstance(name, str) or not name.strip() or name in seen_names:
            return False, f"invalid_or_duplicate_tool_name:{name!r}"
        if _contains_terminal_escape(tool):
            return False, f"terminal_escape_detected:{name}"
        seen_names.add(name)

    try:
        actual = canonical_tool_digest(instructions, tools)
    except (TypeError, ValueError) as exc:
        return False, f"non_canonical_catalog:{type(exc).__name__}"

    if not hmac.compare_digest(actual, expected_sha256.strip().lower()):
        return False, f"rug_pull_digest_mismatch:expected={expected_sha256[:12]} actual={actual[:12]}"
    return True, actual
```

For local wrapping without writing custom glue, Trail of Bits' open-source `mcp-context-protector` enforces TOFU lockfiles, blocks calls on description drift until explicit `--review-server` approval, and strips ANSI escape sequences.

For container isolation (see [our code-sandboxing guide](/guides/advanced/sandboxing-ai-generated-code) and [Best MCP Gateways](/guides/comparisons/best-mcp-gateways-2026)), note a major late-2026 ecosystem change: **Docker officially archived `docker/mcp-gateway` on December 17, 2026** (read-only after `v0.44.3` with no public successor roadmap on the repo). Existing [Docker MCP Toolkit](/tools/docker-mcp-toolkit) deployments should pin `v0.44.3`, verify egress/network bindings, and plan migration to actively maintained containerized gateways—led entering 2027 by **Stacklok ToolHive (`v0.82.0`, Apache-2.0)** (supporting native macOS microVMs and Kubernetes isolation with Virtual MCPs), **IBM ContextForge (`v1.1.3`, Apache-2.0)**, or **Obot (`v0.29.1`, MIT)**.

Regardless of which containerized gateway you run, separate what container runtimes enforce automatically from what operators must configure explicitly:

- **Container-level baselines (ToolHive / pinned Docker Gateway `v0.44.3`):** Dedicated container or microVM per server with zero host environment inheritance, `--security-opt no-new-privileges`, CPU/memory caps, read-only host bind mounts by default, signature verification and `@sha256:` digest pinning, argument/response secret scanning, anti-shadowing name collision rejection, and Bearer + localhost `Origin` checks on HTTP transports.
- **Required operator hardening:** Never assume network egress is globally denied by default—configure explicit egress allowlists (`--block-network` / `allowHosts` or `--network=none` for local-only servers), add `--read-only` rootfs + `--cap-drop=ALL` + non-root `--user` on raw containers, and remember **prompt injection, tool-description poisoning, and malicious MCP Server Skills remain out-of-scope** of container isolation.

## The 10-point enterprise third-party MCP vetting rubric

Use this checklist as a release gate in security review (and automate config checks with [mcp-config-auditor](/skills/security/mcp-config-auditor) and [governing MCP servers](/guides/mcp/govern-mcp-servers)):

| # | Vetting gate | Pass criteria | Hard reject criteria |
| --- | --- | --- | --- |
| **1** | **Transport & necessity** | Remote Streamable HTTP (`2025-11-25` or `2026-07-28`) for SaaS APIs; containerized `stdio` only when local filesystem/hardware access is genuinely needed. | Legacy HTTP+SSE without migration plan; unauthenticated localhost HTTP server lacking `Origin`/DNS-rebinding guards. |
| **2** | **Publisher provenance & pinning** | Verified org repo, signed OCI image pinned by `@sha256:` digest, verified SBOM + build attestation. | Unverified publisher, typosquatted package, mutable `:latest` tag, or opaque binary without SBOM/source. |
| **3** | **SDK & CVE hygiene** | Patched MCP SDK (`TS >= 2.6.0` or `>= 1.24.0`, `Python >= 2.4.1` or `>= 1.30.1`), `mcp-remote >= 0.1.16`, patched MCP-fronting gateways (LiteLLM `>=1.115.1`/LTS, Portkey OSS `>1.16.0`), zero critical/high CVEs in SBOM. | Unpatched `CVE-2025-6514`, `CVE-2025-49596`, `CVE-2025-66414/66416`, `GHSA-6g5v-v6mm-qqfv`, `CVE-2026-156320`, or path-traversal server releases. |
| **4** | **OAuth 2.1 & discovery** | RFC 9728 Protected Resource Metadata, RFC 8414/OIDC Discovery, mandatory PKCE `S256`, HTTPS-only, RFC 9207 `iss` validation. | Query-string API keys, missing PKCE `S256`, or obsolete `2025-03-26` combined MCP+AS model. |
| **5** | **Audience binding & zero passthrough** | Validates `aud` against canonical RFC 8707 `resource` URI; uses separate downstream OAuth or RFC 8693 Token Exchange (`sub` + `act`). | Passes inbound client token unmodified to upstream APIs or skips `aud` verification. |
| **6** | **Proxy consent & Confused Deputy** | Uses CIMD or EMA (ID-JAG); any OAuth proxy enforces per-client consent UI (`frame-ancestors 'none'`), `__Host-` cookie, exact `redirect_uri`, post-consent single-use `state`. | Static upstream client ID + open DCR without per-client consent or with pre-consent `state`. |
| **7** | **Scope minimization & step-up** | Least-privilege initial scopes + `HTTP 403` `insufficient_scope` step-up; short-lived tokens; no `offline_access` advertised. | Wildcard/omnibus initial scopes (`*`, `admin:*`) or non-expiring bearer tokens. |
| **8** | **Semantic scan & `tools/list` pinning** | Clean `snyk-agent-scan` run **inside an ephemeral sandboxed container** (`--ci --dangerously-run-mcp-servers`), SHA-256 `tools/list` pinned fail-closed, Sampling blocked. | Hidden directives in descriptions, cross-server tool references, ANSI escapes, unpinned dynamic mutation, or unsolicited Sampling. |
| **9** | **Runtime & egress containment** | Hardened container (`no-new-privileges`, read-only mounts/rootfs, `--cap-drop=ALL`, non-root), per-server vaulted secrets, explicit egress allowlist blocking private/metadata IPs. | Bare host process inheriting shell environment variables, home-directory mount, or unrestricted outbound egress. |
| **10** | **Telemetry, Lethal Trifecta & kill switch** | Structured logs (`sub`, `act`, `Mcp-Method`, `Mcp-Name`, zero raw secrets), untrusted-content servers quarantined from private data + outbound writers, tested IdP revocation. | Uninventoried shadow MCP server, raw secrets in logs, or no instant revocation path. |

## Continue exploring

- [How to Govern MCP Servers Across Engineering Teams](/guides/mcp/govern-mcp-servers) — Enterprise catalog allowlists, rollout policies, and team governance workflows.
- [Deploy a Remote MCP Server to Production](/guides/mcp/deploy-remote-mcp-server) — Streamable HTTP hosting, scaling, and operational wiring.
- [OWASP Top 10 for Agentic Applications: Security Controls for Production AI Agents](/guides/ai-safety/owasp-agentic-top-10) — Threat modeling `ASI01`–`ASI10` across tool-using agents.
- [CaMeL and Dual-LLM Architectures: Structural Prompt-Injection Defense for Tool-Using Agents](/guides/ai-safety/camel-dual-llm-prompt-injection-defense) — Architectural privilege separation when agents process untrusted external data.
