---
title: "Anthropic Launches Self-Hosted Agent Proxy Beta for Claude Code"
description: "Anthropic's Linux Agent Proxy lets self-hosted Claude Code runners call internal APIs without holding secrets, while checking requests with Anthropic."
kind: "update"
category: "agents"
date: "2026-12-20"
author: "Imtiaz Rayhan"
topics:
  - "ai-agents-systems"
  - "ai-safety-security"
  - "devops-infra"
audience:
  - "developers"
  - "ai-engineers"
  - "devops"
  - "security"
tags:
  - "anthropic"
  - "claude-code"
  - "self-hosted"
  - "agent-security"
  - "credentials"
summary: "Anthropic launched the self-hosted Agent Proxy for Claude Code in public beta on December 18, 2026. The Linux proxy runs inside a team's network to inject credentials for internal APIs on self-hosted runners without exposing raw secrets to sessions."
keyTakeaways:
  - "Shipped in public beta alongside Claude Code v2.1.353 (claude self-hosted-agent-proxy), the Linux proxy runs on a dedicated VM or Kubernetes pod separate from every runner."
  - "Sessions send HTTPS requests through the proxy, which checks each request with Anthropic and injects credentials from a local YAML secrets file, an AWS/GCP cloud identity, or Claude Tag org settings."
  - "An optional local executable hook (SELF_HOSTED_AGENT_PROXY_HOOKS_DIR) can block or answer non-Anthropic requests before Anthropic evaluates them."
  - "Running the proxy on-prem does not keep traffic off Anthropic's servers: request checks include method, host, path, query strings, and non-Authorization headers (including cookies and API keys) unless redacted."
  - "The beta requires Claude Tag on eligible Team or Enterprise plans, excludes restricted compliance setups such as HIPAA, and requires updating all environment runners before issuing a proxy key."
sources:
  - title: "The self-hosted Agent Proxy for Claude Code is now available in beta"
    url: "https://claude.com/changelog/proxy-for-self-hosted-claude-code"
    publisher: "Anthropic"
  - title: "Self-hosted Agent Proxy"
    url: "https://code.claude.com/docs/en/self-hosted-agent-proxy"
    publisher: "Anthropic"
  - title: "What the self-hosted Agent Proxy sends to Anthropic"
    url: "https://code.claude.com/docs/en/self-hosted-agent-proxy-data"
    publisher: "Anthropic"
  - title: "Claude Code changelog (v2.1.353)"
    url: "https://code.claude.com/docs/en/changelog"
    publisher: "Anthropic"
related:
  - "tool:claude-code"
  - "guide:claude-code-settings-permissions"
  - "guide:sandboxing-ai-generated-code"
faq:
  - q: "Does the self-hosted Agent Proxy keep all session traffic inside our VPC?"
    a: "No. Anthropic documents that request checks send method, host, path, query strings, and non-Authorization headers (including cookies and API keys) to Anthropic unless redacted. Model calls, session transcripts, and Anthropic-managed GitHub relay traffic also pass through Anthropic."
  - q: "Where do credentials live when using the self-hosted Agent Proxy?"
    a: "Teams can store secrets locally via a YAML secrets file referenced as secret:<id> in claude.ai (reading local files, environment variables, or cloud secret managers), mint tokens from the proxy's AWS or Google Cloud identity, or use org-saved credentials in Claude Tag bundles. Setting SELF_HOSTED_AGENT_PROXY_ACCEPT_INLINE_SECRETS=false refuses org-saved inline secrets."
  - q: "Can organizations with HIPAA or strict outbound proxy rules deploy it?"
    a: "Not currently. The beta is unavailable under restricted compliance settings such as HIPAA, and forwarded session requests plus OAuth 2.0 token calls ignore HTTPS_PROXY, requiring direct network routes from the proxy host."
---

Anthropic released the self-hosted Agent Proxy for [Claude Code](/tools/claude-code) in public beta on December 18, 2026, shipping alongside Claude Code `v2.1.353`. The Linux binary (`claude self-hosted-agent-proxy`) lets self-hosted coding runners call internal APIs and tools without placing service credentials inside the agent session.

## How the proxy works

The Agent Proxy adds a fourth network component to self-hosted Claude Code environments (alongside the environment config, runners, and sessions). It must run as a non-root process on its own Linux VM or Kubernetes pod, isolated from every runner.

When a session makes an outbound request:

1. The proxy decrypts traffic using its interception certificate authority (CA), which runners trust.
2. If `SELF_HOSTED_AGENT_PROXY_HOOKS_DIR` is set, a single local executable named `request` runs first on any host other than `api.anthropic.com` and can block or answer the call locally.
3. The proxy sends a request check to Anthropic, which decides whether an applicable Claude Tag bundle permits the call.
4. If allowed, the proxy injects the matching credential and forwards the request from inside your network. Hosts not allowed by a bundle or default Anthropic allowlist are rejected.

Teams can supply credentials from three sources: a local YAML secrets file referenced in `claude.ai` as `secret:<id>` (backed by mounted files, environment variables, or cloud secret managers and locked to `allowed_hosts`), the proxy's own AWS or Google Cloud machine/pod identity, or credentials stored in organization settings under Claude Tag. Setting `SELF_HOSTED_AGENT_PROXY_ACCEPT_INLINE_SECRETS=false` blocks inline credentials sent from Anthropic, and `SELF_HOSTED_AGENT_PROXY_BLOCK_DANGEROUS_CLOUD_CALLS` adds best-effort blocks for sensitive cloud API categories.

## Data flow and deployment limits

Anthropic's data-flow documentation spells out what still leaves your network:

| Traffic type | What reaches Anthropic |
| --- | --- |
| Request checks | Method, host, path, plus query strings and headers (including cookies and non-`Authorization` API keys) by default unless redacted; no request or response bodies today. |
| API calls | Model calls, `claude.ai` connector traffic, token redemption, and session transcripts. |
| Anthropic-managed git | Full GitHub traffic (headers, cookies, query string, body) and GitHub's response. |

Several operational limits apply during the beta:

- **Plan and compliance:** Available to eligible Team and Enterprise organizations with Claude Tag configured; unavailable under restricted compliance settings such as HIPAA.
- **Network routing:** Forwarded session traffic and OAuth 2.0 token requests ignore `HTTPS_PROXY`, so the proxy host requires direct routes to target services and `api.anthropic.com`. IPv6-only networks reaching IPv4 hosts via NAT64 are unsupported.
- **Rollout order:** Issuing an environment's first Agent Proxy key can break sessions on outdated Claude Code versions—even on runners not using the proxy—so every runner must be upgraded first.

## Why it matters for builders

Separating credential injection from the agent container solves a real failure mode in [sandboxed agent execution](/guides/advanced/sandboxing-ai-generated-code): a prompt-injected shell command cannot `env` or `cat` an API key that the runner never receives. Pairing `secret:<id>` references with `SELF_HOSTED_AGENT_PROXY_ACCEPT_INLINE_SECRETS=false` gives security teams a clean way to keep static tokens out of `claude.ai` while still letting sessions reach internal staging APIs.

The "self-hosted" label requires careful threat modeling, though. Because default check metadata transmits query parameters and non-`Authorization` headers (such as `X-Api-Key` or session cookies) to Anthropic, teams should configure redaction rules before routing internal web apps through the proxy and keep cloud secret-manager hosts out of any cloud-identity allowlist. Equally critical: the proxy is not a firewall on its own—without strict runner egress rules blocking direct internet and VPC access, a session can bypass the proxy entirely. Before rolling this out alongside [Claude Code permissions](/guides/configuration/claude-code-settings-permissions), verify your egress rules, confirm whether corporate `HTTPS_PROXY` requirements rule out direct proxy routing, and audit every bundle's `Everywhere` scope so internal tokens do not silently attach to unrelated cloud sessions.
