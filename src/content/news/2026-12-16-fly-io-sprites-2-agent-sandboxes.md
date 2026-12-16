---
title: "Fly.io Launches Sprites 2.0 GA with Forkable Agent Sandboxes"
description: "Fly.io launches Sprites 2.0 GA, rebuilding persistent Linux agent VMs with checkpoint forking, host-enforced egress controls, and WireGuard VPCs."
kind: "update"
category: "agents"
date: "2026-12-16"
author: "Imtiaz Rayhan"
topics:
  - "ai-agents-systems"
  - "devops-infra"
  - "ai-safety-security"
  - "mlops-ai-infra"
audience:
  - "developers"
  - "ai-engineers"
  - "devops"
  - "security"
tags:
  - "fly-io"
  - "sprites-2"
  - "agent-sandboxes"
  - "microvm"
  - "security"
summary: "Fly.io made Sprites 2.0 generally available on December 15, 2026 on a rebuilt orchestrator and custom object-store disk. It adds checkpoint forking (up to 10,000 live forks), custom container images, systemd, cron, plain SSH, host-enforced egress and credential connectors, and scoped WireGuard access."
keyTakeaways:
  - "Sprites 2.0 replaces server-pinned Fly Machines with a new orchestrator and custom object-store-backed disk, enabling instant checkpoint forking (up to 10,000 live forks, 8 ancestor depth, 100 checkpoints kept per Sprite)."
  - "VMs gain full Linux ergonomics: plain SSH control plane (no CLI required), SCP/SFTP/rsync/Git, full systemd (including Docker), custom container images (such as NixOS), ephemeral scratch disks, and scheduled cron automations."
  - "Zero-trust networking runs on the host outside the VM: strict egress filtering by host/path/HTTP method, gateway-injected API tokens (connectors), per-service Sprite-to-Sprite TCP grants, and scoped WireGuard Fly Connectors to Fly Machines and Managed Postgres."
  - "Per-second pricing bills $0.0385/CPU-hour, $0.021875/GB-hour RAM, $0.50/GiB-month hot cache, and $0.02/GiB-month cold storage; Sprites above 16 GB (up to 32 GB) bill reserved RAM and cannot suspend memory."
  - "Day-one limitations include Virginia-only hosting (iad), no SOC 2 report or EU data processing terms yet, no automated Sprites 1 migration tool, and breaking API/CLI/token changes (fm2_ tokens and flyctl v0.5.34+)."
sources:
  - title: "Sprites 2.0"
    url: "https://fly.io/blog/sprites-2/"
    publisher: "Fly.io"
  - title: "Sprites 2 overview"
    url: "https://docs.fly.io/sprites/sprites-2/overview"
    publisher: "Fly.io"
  - title: "Get started with Sprites 2"
    url: "https://docs.fly.io/sprites/sprites-2/getting-started"
    publisher: "Fly.io"
  - title: "Spend limits (Sprites 2)"
    url: "https://docs.fly.io/sprites/sprites-2/spend-limits"
    publisher: "Fly.io"
related:
  - "guide:best-ai-agent-sandboxes-2026"
  - "guide:sandboxing-ai-generated-code"
  - "guide:owasp-agentic-top-10"
  - "tool:e2b"
  - "tool:daytona"
  - "tool:modal"
  - "tool:vercel-sandbox"
faq:
  - q: "How does Fly.io Sprites 2.0 pricing work when a Sprite is idle versus running?"
    a: "Sprites 2.0 bills by the second with no minimum: $0.0385 per CPU-hour, $0.021875 per GB-hour of RAM, $0.50 per GiB-month for hot cache while awake, $0.02 per GiB-month for cold storage, $0.005 per 1,000 storage writes/listings, and free storage egress. Sleeping Sprites pay only for cold storage; VMs up to 16 GB bill touched memory, while VMs above 16 GB (up to 32 GB) bill reserved memory."
  - q: "How does Sprites 2.0 protect API tokens and private databases from untrusted agent code?"
    a: "Network rules, API credentials, and WireGuard keys live on the host outside the guest VM. Strict egress rules filter outbound traffic by host, path, and HTTP method; Connectors inject tokens like GitHub or OpenRouter at the gateway so keys never enter the VM; and the Fly Connector scopes private WireGuard access down to a single Fly app or Managed Postgres cluster."
  - q: "Can existing Sprites 1 workloads upgrade automatically to Sprites 2.0?"
    a: "No. Fly.io provides no automatic migration tool—teams create new Sprites 2 instances and copy files over. Sprites 2 also requires flyctl v0.5.34+ (the older sprite CLI does not work), permanent fm2_ org tokens, and the Sprites-Api-Version: 2026-12-01 header, and removes fs/read, fs/list, services/signal, and /proxy endpoints."
---

Fly.io made **Sprites 2.0** generally available on December 15, 2026, rebuilding its persistent Linux environments for AI agents from the ground up. Moving off server-pinned Fly Machines onto a new single-writer orchestrator and a custom object-store-backed disk, Sprites 2.0 adds instant checkpoint forking, host-enforced network and credential isolation, private Sprite-to-Sprite networking, and scoped WireGuard access to existing Fly infrastructure.

## What changed

Rather than treating [AI agent sandboxes](/guides/comparisons/best-ai-agent-sandboxes-2026) as ephemeral code-execution containers, Sprites 2.0 decouples compute placement from durable state so a VM can wake on any host with spare capacity while guaranteeing no two hosts mount the same disk simultaneously:

- **Checkpoint forking and custom images:** Configure a base environment once, checkpoint its disk, and fork up to **10,000 live Sprites** (8 ancestors deep; 100 checkpoints per Sprite; disk-only forks). Sprites boot any public or private container image—including `systemd` images like NixOS—with a durable root disk (up to **1 TB**) or a fast **ephemeral disk** (up to 100 GB) resetting on every cold start.
- **Standard Linux ergonomics:** Sprites 2.0 adds a plain **SSH control plane** (`ssh my-org@sprites.dev`, plus per-Sprite SSH/SCP/SFTP/rsync/Git with no CLI install), full **`systemd`** (including Docker), always-on mode, per-service public or private URLs, and timezone-aware **cron automations** that wake sleeping Sprites on schedule.
- **Host-enforced security and private networking:** Egress filtering (by host, path, and HTTP method), gateway-injected API tokens (**Connectors** for GitHub, OpenRouter, or custom HTTP APIs), and WireGuard keys live outside the VM on the host. A scoped **Fly Connector** links chosen Sprites to specific Fly Machines or Managed Postgres clusters, while **service grants** let Sprites talk privately over HTTP/TCP without shared volumes.
- **Per-Sprite spend limits:** Admins can cap monthly USD spend per Sprite (checked roughly every 5 minutes; cold storage and egress do not count).

## Key specs, pricing, and limits

Sprites 2.0 bills per second with no minimum; sleeping Sprites incur only cold storage charges:

| Resource / Limit | Sprites 2.0 Specification |
| --- | --- |
| Default / Maximum VM size | 8 CPUs, 8 GB RAM, 100 GB disk / 16 vCPUs, 32 GB RAM |
| CPU / Memory rate | $0.0385 / CPU-hour; $0.021875 / GB-hour |
| Hot cache / Cold storage | $0.50 / GiB-month (awake); $0.02 / GiB-month (stored) |
| Storage ops / Egress | $0.005 per 1,000 writes & listings; egress free |
| Default rate limits | 10 creates/min; 10 running Sprites; 30 checkpoint/fork ops/min |
| Exec timeouts & concurrency | 32 concurrent execs/Sprite; 30s default timeout (max 10 min via `timeout_ms`) |

Official adapters and guides cover OpenAI Agents SDK, Google ADK, Claude Managed Agents, Gemini Managed Agents, Pydantic AI, TanStack AI, Hugging Face OpenEnv, and Fly's hosted MCP server (`mcp.fly.io`).

## Migration and availability caveats

New organizations start on Sprites 2 automatically; existing Sprites 1 users must opt in via org settings or spin up a separate Sprites 2 organization. Upgrading carries explicit operational constraints documented in Fly.io's [Sprites 2 overview](https://docs.fly.io/sprites/sprites-2/overview):

- **Compliance and region limits:** Sprites 2 runs strictly in **Virginia (`iad`)** and is **not yet covered by Fly.io's SOC 2 report or EU data processing terms** (Fly instructs regulated teams to stay on Sprites 1 for now).
- **Breaking API, CLI, and token changes:** Enabling Sprites 2 permanently moves new org tokens to the `fm2_` format, breaks the standalone `sprite` CLI (requiring `fly sprites` in `flyctl v0.5.34+`), drops `fs/read`, `fs/list`, `services/signal`, and `/proxy`, and requires `Sprites-Api-Version: 2026-12-01` with no automatic Sprites 1 migration tool.

## Why it matters for builders

For teams [sandboxing AI-generated code](/guides/advanced/sandboxing-ai-generated-code) alongside alternatives like [E2B](/tools/e2b), [Daytona](/tools/daytona), and [Modal](/tools/modal), moving egress rules, WireGuard keys, and API tokens **out of the guest VM onto the host** closes the primary blast radius in the [OWASP Agentic Top 10](/guides/ai-safety/owasp-agentic-top-10): prompt-injected shell commands can no longer read raw credentials from environment variables or scan an entire private VPC. Meanwhile, cold storage at **$0.02/GiB-month** makes maintaining thousands of forked per-user or per-PR workspaces cheap (~$0.20/month idle for a 10 GiB disk).

Two sharp cliffs in the spec still demand careful sizing. First, crossing **16 GB RAM** flips memory billing from touched pages to full reserved memory and disables memory suspend/resume—turning intermittent bursts into continuous reserved-RAM spend. Second, single-region `iad` placement, missing SOC 2/EU DPA coverage, and a 10-minute cap on synchronous SSH/HTTP exec calls mean European enterprises and long-running single-command builds cannot migrate production workloads off Sprites 1 or multi-region clusters until Fly ships compliance coverage and EU capacity.
