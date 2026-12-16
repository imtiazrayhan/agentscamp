---
title: "Best AI Agent Sandboxes in 2026: E2B vs Daytona vs Modal vs Vercel vs Sprites"
seoTitle: "Best AI Agent Sandboxes (2026): E2B, Daytona, Modal & More"
description: "E2B, Daytona, Modal, Vercel Sandbox, Fly.io Sprites, Blaxel, Cloudflare, Depot Sandboxes, and Microsandbox compared on isolation, pause/resume, billing & GPUs."
author: "Imtiaz Rayhan"
date: "2026-12-04"
updated: "2026-12-16"
reviewed: "2026-12-16"
color: "green"
depth: standard
topics: ["ai-agents-systems", "devops-infra", "ai-safety-security"]
audience: ["developers", "ai-engineers", "devops", "security"]
tags: ["comparison", "best-of", "sandboxes", "ai-agents", "microvms", "security"]
keywords: ["ai agent sandboxes 2026", "e2b alternatives", "e2b vs daytona vs modal", "code execution sandbox for ai agents", "fly io sprites vs e2b", "cloudflare sandboxes vs vercel sandbox"]
summary: "AI agent sandboxes isolate untrusted code without turning LLM waits into runaway bills. E2B leads on Apache-2.0 Firecracker maturity, Modal and Daytona on GPUs (Daytona adds macOS/Windows), Vercel Sandbox on Active CPU and Drives, Fly.io Sprites and Blaxel on auto-pause compute, Cloudflare on default-deny egress, Depot Sandboxes on bare-metal microVMs, and Microsandbox on local-first OSS."
keyTakeaways:
  - "Do not equate every sandbox with a microVM: E2B, Vercel Sandbox, Fly.io Sprites, Blaxel, Cloudflare Containers, Depot Sandboxes, and Microsandbox isolate with microVMs by default, whereas Modal defaults to gVisor (with opt-in Linux VMs) and Daytona defaults to shared-kernel Linux containers (with opt-in VM classes)."
  - "Idle 'LLM thinking time' billing splits into four models: auto-pause to zero compute (Fly.io Sprites, Blaxel), hybrid Active CPU plus wall-clock provisioned RAM (Vercel Sandbox, Cloudflare Sandboxes), bursting from a tiny default floor (Modal), and wall-clock billing until explicit pause or stop (E2B, Daytona, Depot Sandboxes, Microsandbox Cloud)."
  - "Cloudflare Sandboxes 1.0 is the only cloud platform here with default-deny outbound internet (enableInternet: true is opt-in); every other cloud option defaults to open internet (except Daytona Tier 1–2 accounts)."
  - "Only Modal (NVIDIA T4 through B300 on gVisor) and Daytona (NVIDIA plus AMD MI355X on ephemeral Linux containers) document GPU sandboxes as of December 2026."
  - "Check open-source maintenance before betting on self-hosting: E2B's runtime (e2b-dev/runtime) and Microsandbox (beta as of December 2026) are actively maintained under Apache-2.0, whereas Daytona archived its AGPL-3.0 open-source repo in 2026 after moving core development private."
  - "Watch preview boundaries carefully: Blaxel's Carbon snapshots/forking and Proxy domain filtering, Cloudflare's durable_object scheduling policy and Container Snapshots, Modal's Exit Snapshots and Sidecars, E2B's Volumes, and Depot's @depot/sandbox SDK (v0.1.0-beta.8) and detached commands all carry beta or preview caveats as of December 2026."
faq:
  - q: "Which AI agent sandbox avoids paying for compute while the agent waits on LLM calls?"
    a: "Fly.io Sprites (two-stage auto-pause after roughly 30 seconds idle) and Blaxel (automatic standby after roughly 5–15 seconds idle) drop compute charges to zero automatically while keeping state ready to resume. Vercel Sandbox and Cloudflare Sandboxes drop CPU billing during waits via Active CPU metering, but still bill provisioned memory (and disk on Cloudflare) wall-clock until stopped. Modal keeps idle cost low if you leave its tiny default reservation (0.125 CPU cores and 128 MiB RAM) and let sandboxes burst."
  - q: "Which agent sandboxes support GPUs or non-Linux operating systems?"
    a: "Only Modal Sandboxes (NVIDIA T4 through B300, requiring gVisor runtime) and Daytona (NVIDIA H100/H200/B200/B300/RTX/L40S and AMD MI355X on ephemeral Linux containers) document GPU sandboxes. For non-Linux guests, only Daytona offers Windows VMs and macOS VMs (on dedicated Apple Silicon Mac minis reserved in 24-hour blocks); the other eight platforms run Linux guests."
  - q: "Which AI agent sandboxes can I actually self-host under an open-source license?"
    a: "Two runtimes here are actively maintained open source under Apache-2.0 as of December 2026: E2B's production runtime (e2b-dev/runtime, cloud Terraform or single-node E2B Embed) and Microsandbox (local-first zero-daemon libkrun microVMs, explicitly beta as of December 2026). Daytona archived its AGPL-3.0 open-source repository (v0.190.0) in 2026; Modal, Vercel Sandbox, Fly.io Sprites, Blaxel, Cloudflare Sandboxes, and Depot Sandboxes are proprietary managed platforms with open-source SDKs."
  - q: "Which sandbox has the strictest default network security?"
    a: "Cloudflare Sandboxes 1.0 is the only cloud sandbox here that starts with outbound internet disabled by default (requiring enableInternet: true), pairing programmable Worker outbound handlers for credential injection. E2B, Modal (OutboundPolicy), Vercel Sandbox (Firewall), Fly.io Sprites (DNS policy + Connectors), and Microsandbox (placeholder substitution with block-and-terminate) all offer strong opt-in egress controls and secret brokering."
  - q: "How does this guide differ from the sandboxing security guide?"
    a: "Our sandboxing AI-generated code guide focuses on threat models, OS/microVM isolation mechanics, and policy design across four core runtimes. This guide compares nine production platforms head-to-head on pause/resume semantics, idle thinking-time billing, GPU and OS coverage, egress defaults, MCP support, and late-2026 maturity caveats."
sources:
  - title: "E2B Documentation and Runtime"
    url: "https://docs.e2b.dev/"
    publisher: "E2B"
  - title: "Daytona Sandboxes Documentation"
    url: "https://www.daytona.io/docs/en/sandboxes/"
    publisher: "Daytona"
  - title: "Modal Sandboxes Guide"
    url: "https://modal.com/docs/guide/sandboxes"
    publisher: "Modal"
  - title: "Modal Outbound Policies"
    url: "https://modal.com/docs/guide/outbound-policies"
    publisher: "Modal"
  - title: "Vercel Sandbox Documentation"
    url: "https://vercel.com/docs/sandbox"
    publisher: "Vercel"
  - title: "Sprites by Fly.io Documentation"
    url: "https://docs.fly.io/sprites"
    publisher: "Fly.io"
  - title: "Blaxel Sandboxes Overview"
    url: "https://docs.blaxel.ai/Sandboxes/Overview"
    publisher: "Blaxel"
  - title: "Cloudflare Sandboxes Documentation"
    url: "https://developers.cloudflare.com/sandbox/"
    publisher: "Cloudflare"
  - title: "Cloudflare Sandbox SDK 1.0 Changelog"
    url: "https://developers.cloudflare.com/changelog/post/2026-09-30-sandbox-sdk-1-0/"
    publisher: "Cloudflare"
  - title: "Depot Sandboxes Overview"
    url: "https://depot.dev/docs/sandboxes/overview"
    publisher: "Depot"
  - title: "Depot Sandbox SDK Reference"
    url: "https://depot.dev/docs/api/sandbox-sdk-reference"
    publisher: "Depot"
  - title: "Announcing Depot Metal"
    url: "https://depot.dev/blog/announcing-depot-metal"
    publisher: "Depot"
  - title: "Depot Network Policies"
    url: "https://depot.dev/docs/network-policies"
    publisher: "Depot"
  - title: "Depot MCP Server"
    url: "https://depot.dev/docs/mcp"
    publisher: "Depot"
  - title: "Microsandbox Documentation"
    url: "https://docs.microsandbox.dev/getting-started/introduction"
    publisher: "Microsandbox"
related: ["tool:e2b", "tool:daytona", "tool:modal", "tool:vercel-sandbox", "guide:sandboxing-ai-generated-code", "guide:best-background-async-coding-agents-2026", "guide:best-durable-execution-engines-for-ai-agents-2026"]
---

Executing LLM-generated code on your application server is a security incident waiting to happen—[sandboxing AI-generated code](/guides/advanced/sandboxing-ai-generated-code) explains why containers alone often leave too much host kernel exposed. Once you decide to isolate agent tool runs in dedicated sandboxes, however, the real engineering trade-offs shift quickly: **who pays while the VM sits idle waiting on a 45-second reasoning call**, whether pause/resume preserves live RAM or only disk, whether egress starts open or denied, and whether you need GPUs, macOS, or an open-source runtime you can self-host.

Prices change frequently; the linked tool pages and vendor pricing pages track current rates. This guide compares nine production sandbox platforms on architecture, billing mechanics, egress controls, and December 2026 maturity boundaries.

## The summary table

| Platform | Default isolation | Memory pause / resume | Idle "LLM thinking time" billing | GPUs | Default egress | Self-host / OSS runtime |
| --- | --- | --- | --- | --- | --- | --- |
| [E2B](/tools/e2b) | Firecracker microVM | Full RAM + disk pause (optional filesystem-only mode) | Wall-clock allocated vCPU + RAM until paused (zero compute paused) | No | Open (opt-in CIDR/domain allowlist + proxy secrets) | Yes: `e2b-dev/runtime` (Apache-2.0) + Embed / BYOC |
| [Daytona](/tools/daytona) | Linux container (opt-in Linux/Windows/macOS VMs) | VM classes only (60m auto-pause); containers disk-only stop/archive | Wall-clock reserved vCPU + RAM + disk until auto-stop (15m) or auto-pause | Yes (NVIDIA & AMD MI355X containers) | Restricted Tier 1–2; Open Tier 3–4 (live allowlists) | Archived (`v0.190.0` AGPL-3.0 frozen Jun 2026); Enterprise BYOC |
| [Modal](/tools/modal) | gVisor (opt-in `runtime="vm"` Linux VM) | Filesystem Snapshots (GA); Exit Snapshots (beta as of Dec 2026); Memory Snapshots (alpha as of Dec 2026) | `max(request, actual)` at 3x non-preemptible rate; bursts from tiny 0.125-core / 128 MiB default | Yes (NVIDIA T4–B300, gVisor only) | Open public IPs (`OutboundPolicy` live rules + HTTPS secret injection) | No (proprietary SaaS; Apache-2.0 SDKs) |
| [Vercel Sandbox](/tools/vercel-sandbox) | Firecracker microVM | Disk-only (persistent by default via `.vhs` snapshots on stop) | Hybrid: Active CPU (zero idle CPU) + wall-clock Provisioned Memory | No | Open (live Firewall rules + managed npm credential brokering) | No (proprietary SaaS; Apache-2.0 SDK/CLI) |
| Fly.io Sprites | Firecracker/KVM microVM | Automatic 2-stage pause: warm RAM-frozen (~30s idle) → cold disk-only | Auto-pause to zero compute (~30s idle); bills storage only | No | Open (live DNS domain policy + Connectors credential gateway) | No (proprietary SaaS; MIT SDKs) |
| Blaxel | Dedicated microVM (VMM unnamed in docs) | Automatic perpetual standby (~5–15s idle, RAM + disk kept); manual Fork (private preview as of Dec 2026) | Auto-standby to zero compute (~5–15s idle); bills snapshot storage only | No | Open (Proxy secret injection & domain filtering public preview as of Dec 2026) | No OSS runtime (Enterprise BYOM; MIT/Apache-2.0 SDKs) |
| Cloudflare Sandboxes | Linux microVM (Containers) + V8 isolates (Dynamic Workers) | Disk-only via Container Snapshots (public beta as of Dec 2026) or R2 backup | Hybrid: Active CPU + wall-clock Provisioned Memory & Disk (Workers Paid required) | No | **Default-deny** in SDK 1.0 (`enableInternet: true` opt-in + Worker handlers) | No (proprietary edge SaaS; Apache-2.0 SDK) |
| Depot Sandboxes | Dedicated Linux microVM on Depot Metal (VMM unnamed; full Linux syscalls + Docker) | Disk-only via `sandbox.snapshot()` (home dir minus caches/toolchains + all of `/workspace`, up to 25 GiB; skips `/tmp`); no restart | Wall-clock per vCPU-second (no 1m minimum; shared 4-product minutes pool measured at 2 vCPU) until stopped or timeout | Not documented | Open unless a Network Policy profile is assigned (Tailscale auto-join when enabled for sandboxes) | No OSS runtime (Business adds custom regions + deploy-in-your-AWS; MIT Node.js SDK) |
| Microsandbox | `libkrun` microVM (KVM / Apple HVF / Windows WHP preview as of Dec 2026) | Local: full RAM pause/resume + live fork; Cloud: stopped disk snapshots only | Local: zero cloud cost. Cloud: running CPU+RAM+disk (cheaper Shared CPU tier) | No | Open public IPs (private/metadata blocked; placeholder secrets + block-and-terminate) | Yes: local-first Apache-2.0 (`superradcompany/microsandbox`, beta as of Dec 2026) |

## Four idle-billing models to understand first

Coding and research agents spend most of their wall-clock time waiting on model APIs rather than burning CPU. Pick the wrong billing model and a fleet of sleeping REPLs quietly drains your budget:

- **Automatic scale-to-zero compute.** Fly.io Sprites (~30 seconds idle) and Blaxel (~5–15 seconds idle) automatically freeze memory and stop compute charges during waits, billing only storage until the next command or HTTP request wakes the VM.
- **Active CPU plus wall-clock provisioned memory.** Vercel Sandbox and Cloudflare Sandboxes bill CPU only while code executes, so waiting on an LLM call burns zero CPU—**but** provisioned RAM (and disk on Cloudflare) keeps billing every minute until you stop the sandbox or an inactivity timeout fires.
- **Elastic bursting from a tiny reservation floor.** Modal bills `max(request, actual)` at a 3x non-preemptible CPU/RAM multiplier, yet its default reservation is just 0.125 physical cores and 128 MiB RAM—leaving idle cost low if you avoid inflating explicit resource requests and pair sandboxes with `idle_timeout`.
- **Allocated wall-clock until explicit pause or stop.** E2B, Daytona, Depot Sandboxes, and Microsandbox Cloud bill reserved compute continuously while running; you must rely on pause/stop calls or automatic timeout policies to stop the meter.

## The platforms, one at a time

### E2B: the Apache-2.0 Firecracker baseline

[E2B](https://docs.e2b.dev/) ([tool profile](/tools/e2b)) is the established Firecracker microVM standard for AI agents: one dedicated Linux kernel per sandbox, booted from pre-booted VM snapshots with lazy `userfaultfd` memory loading and copy-on-write overlays. Pause/resume preserves full RAM and disk by default with unlimited paused retention, and `onTimeout: "pause"` plus `autoResume` wakes sleeping VMs automatically on incoming traffic. SDK v2.55+ also added lighter filesystem-only snapshots (`mode: 'filesystem'`, which cannot combine with `autoResume`), and live `fork()` spawns up to 20 clones per SDK or CLI request (briefly pausing the source sandbox and dropping open streams).

E2B ships Python and JS/TS SDKs across base, Code Interpreter, and Ubuntu Desktop (computer-use) packages, plus an in-sandbox **MCP Gateway** covering 200+ Docker MCP Catalog servers (note that the older standalone `e2b-dev/mcp-server` repository was archived in April 2026). Outbound networking adds CIDR/domain allowlists (HTTP 80 / TLS 443 SNI—not UDP/QUIC), egress secret injection, workload identity, and per-host request transforms (public beta as of December 2026). Crucially, E2B's actual production runtime (`e2b-dev/runtime`, including single-node E2B Embed) is actively maintained under **Apache-2.0**, alongside Enterprise BYOC.

Limits: E2B is explicitly **CPU-only** (even on BYOC) and Linux-only; continuous runtime caps at 1 hour on Hobby and 24 hours on Pro; running sandboxes bill allocated vCPU and RAM wall-clock until paused; and **Volumes** remain in private beta as of December 2026 with documented `flock()`/`fcntl()` locking hangs and disabled metadata caching.

**Verdict:** the default choice when you want mature Firecracker isolation, full memory pause/resume, and a genuinely maintained Apache-2.0 runtime you can self-host or run BYOC.

### Daytona: multi-OS (Windows/macOS), GPUs, and container/VM classes

[Daytona](https://www.daytona.io/docs/en/sandboxes/) ([tool profile](/tools/daytona)) covers the widest OS and hardware matrix in this guide, split across distinct sandbox classes: **Linux containers** (default, vendor-claimed under 90 ms creation), **Linux VMs and Windows VMs** (hardware-isolated), **macOS VMs** running on dedicated Apple Silicon Mac minis, and **ephemeral GPU containers** (up to 8 GPUs per sandbox across NVIDIA H100, H200, B200, B300, RTX, L40S and AMD MI355X, on-demand and spot). It ships five official Apache-2.0 SDKs (Python, TypeScript, Go, Ruby, Java), built-in Computer Use across Linux/Windows/macOS, S3-backed shared Volumes, and a local CLI MCP server (`daytona mcp`).

Be careful not to mix up class capabilities. Default **containers** share the host kernel and support stop/archive only (15-minute default auto-stop, 7-day auto-archive); full **memory pause/resume, live fork, and hot memory snapshots** apply only to VM classes (60-minute default auto-pause). Note four further catches: Daytona **archived its AGPL-3.0 open-source repo (`v0.190.0`)** in 2026 after moving core development private (private compute now runs through Enterprise BYOC); macOS sandboxes reserve a dedicated Mac mini for **24 hours at a time** rather than per-second billing; GPU sandboxes are ephemeral containers in the unpinned `earth` region; and Tier 1–2 accounts cannot customize per-sandbox network allowlists.

**Verdict:** the only platform here if your agents need Windows VMs, Apple Silicon macOS builds, or AMD/NVIDIA GPU containers—just remember to select a VM snapshot whenever you need hypervisor isolation or memory pause.

### Modal Sandboxes: deepest GPU catalog, gVisor + VMs, and Outbound Policies

[Modal Sandboxes](https://modal.com/docs/guide/sandboxes) ([tool profile](/tools/modal)) pairs the category's broadest NVIDIA GPU catalog (**T4, L4, A10, L40S, A100, H100, H200, B200, and B300**) with two selectable isolation runtimes: **`gvisor`** (default user-space kernel, required for all GPU sandboxes) and **`runtime="vm"`** (full Linux VM for Docker-in-Docker, FUSE mounts, and nested cgroups). Modal ships Python, JS/TS, and Go SDKs (Apache-2.0) and a recurring monthly free credit allowance on Starter.

Late-2026 releases upgraded Modal's security and snapshot tooling substantially: [Outbound Policies](https://modal.com/docs/guide/outbound-policies) (`modal.OutboundPolicy`) superseded older beta allowlist flags with live updates on running sandboxes, DNS filtering on default-block routes, and per-domain HTTPS secret injection. **Exit Snapshots** (automatic filesystem capture on timeout, exit, or OOM) and **Sandbox Sidecars** (co-located isolated proxy/harness containers) are in beta as of December 2026, while **Memory Snapshots** (7-day fixed TTL) are in alpha as of December 2026; Filesystem Snapshots now default to a 30-day TTL.

Limits: proprietary SaaS only (no self-hosting), Linux-only, 24-hour maximum continuous lifetime, no first-party hosted Sandbox MCP server, GPU sandboxes cannot use `runtime="vm"`, and all Sandbox CPU/RAM bills at a 3x non-preemptible multiplier (so requesting large explicit reservations instead of relying on the default 0.125-core / 128 MiB burst floor makes idle time expensive).

**Verdict:** the clear winner for GPU-backed ML, data science, and reinforcement-learning agent sandboxes—and a strong CPU option when you want live-updatable egress policies and elastic idle bursting.

### Vercel Sandbox: Firecracker persistence by default, Drives, and Active CPU

[Vercel Sandbox](https://vercel.com/docs/sandbox) ([tool profile](/tools/vercel-sandbox)), GA since January 2026 (SDK v5.2.0, Apache-2.0), runs dedicated AWS Firecracker microVMs across 19 regions on Ubuntu 26.04 managed images (`amd64` and `arm64`) or custom OCI images from Vercel Container Registry. Sandboxes are **persistent by default**: stopping a sandbox auto-snapshots its filesystem in compressed `.vhs` format (30-day default retention) and automatically restores it on the next SDK call, complemented by up to four mountable **Vercel Drives** (no live RAM freeze across stops).

Network controls include a live-updatable **Sandbox Firewall** (`deny-all`, domain/CIDR rules for install-then-lockdown workflows), managed npm credential brokering outside the VM, and Enterprise Secure Compute VPC peering. Active CPU metering stops CPU charges during LLM waits, while Provisioned Memory bills wall-clock until stopped. Hobby includes a monthly free allotment that hard-pauses creation with zero overages (4 vCPU / 8 GB RAM / 45-minute max session), scaling to 10,000 concurrent sandboxes and 24-hour sessions on Pro and Enterprise.

Limits: CPU-only, Linux-only, proprietary cloud tied to Vercel project auth (local OIDC tokens expire every 12 hours), no hosted Sandbox MCP server, and default persistence accumulates billed snapshots on ephemeral CI/eval runs unless you explicitly pass `persistent: false`.

**Verdict:** the smoothest Firecracker experience for teams already on Vercel who want automatic disk persistence, multi-region `arm64`/`amd64` support, and live-updatable egress firewalls.

### Fly.io Sprites: persistent 100 GB microVMs with automatic zero-compute pause

[Sprites by Fly.io](https://docs.fly.io/sprites) (GA since January 2026; `sprites.dev` redirects to `fly.io/sprites/`) positions itself as persistent "Linux computers for agents" built on Fly Machines' Firecracker/KVM stack. Every Sprite gets fixed **8 vCPUs**, platform-managed autoscaling RAM, and a real **100 GB persistent ext4 root filesystem** (SQLite works natively; a newer S3 Block Device storage backend is in early access as of December 2026). After roughly 30 seconds of inactivity, a Sprite automatically drops to `warm` (RAM frozen, vendor-claimed 100–500 ms wake) and later `cold` (RAM dropped, disk intact, vendor-claimed 1–2 s wake)—**stopping CPU and RAM billing completely in both idle states**, while egress bandwidth is currently unmetered.

Sprites pair copy-on-write filesystem Checkpoints (browsable read-only at `/.sprite/checkpoints/`) with an official hosted remote MCP server (`https://sprites.dev/mcp` via Fly.io OAuth), a live-reloading DNS network policy (blocking raw and private IPs), and **Connectors** (a deny-by-default credential gateway keeping GitHub/OpenRouter/Slack/custom tokens out of the VM), plus MIT SDKs in JS/TS, Python, Go, and Elixir.

Limits: proprietary Fly.io service, CPU-only, no permanent free tier (small no-card 7-day trial only), fixed 8 vCPU / 100 GB envelope with no custom base OCI images or `systemd`, and **open TCP connections drop on every pause**—long background work must register as a Service or renew a Tasks API heartbeat (max 1 hour per hold). Pay-as-you-go also caps creation at 10 Sprites per minute.

**Verdict:** ideal for long-lived, stateful coding or personal agent computers where automatic zero-compute idle pause and a real persistent ext4 disk matter more than custom container images.

### Blaxel: perpetual standby microVMs and built-in per-sandbox MCP

[Blaxel](https://docs.blaxel.ai/Sandboxes/Overview) builds its GA Mark 3.0 Sandboxes around **automatic perpetual standby**: hardware-isolated dedicated microVMs (Blaxel's docs do not name a specific VMM) that snapshot full RAM, running processes, and filesystem after roughly 5–15 seconds without an active connection, drop compute billing to zero in standby, and claim sub-25 ms resume even after weeks. Active compute bills per second on memory (CPU scales automatically with RAM), and **every sandbox automatically exposes a streamable HTTP MCP server** for processes, files, and previews alongside MIT/Apache-2.0 SDKs in TypeScript, Python, and Go.

Read Blaxel's December 2026 maturity badges carefully before designing production security or branching workflows around it: while Mark 3.0 standby is GA, Blaxel explicitly labels **Carbon (Mark 3.1) Snapshots & Forking**, **Archive/Unarchive**, and **Dedicated Egress Gateways** as private preview as of December 2026 and **Proxy Secrets Injection & Domain Filtering** as public preview as of December 2026—each stamped *"not recommended for production use"* (and strict proxy enforcement requires setting `firewall: { rulesets: ["proxy"] }` immutably at creation). **Agent Drive** shared storage is in beta as of December 2026. Also note four regions (`us-pdx-1`, `us-was-1`, `eu-lon-1`, `eu-fra-1`), a 1-volume-per-sandbox undetachable limit, rolling 30-day top-up quota tiers that can auto-downgrade, and a documented `ttl-idle` footgun that counts only suspend/resume transitions and can delete continuously active sessions.

**Verdict:** compelling for ultra-fast standby wakeups and out-of-the-box per-sandbox MCP servers, provided you do not depend on its snapshot, forking, or proxy-filtering features (still in preview as of December 2026) in production yet.

### Cloudflare Sandboxes: default-deny egress, Durable Objects, and Dynamic Workers

[Cloudflare Sandboxes](https://developers.cloudflare.com/sandbox/) (Containers GA April 2026; [Sandbox SDK 1.0](https://developers.cloudflare.com/changelog/post/2026-09-30-sandbox-sdk-1-0/) Apache-2.0 released September 30, 2026) offers a distinctive **two-runtime model** orchestrated directly inside your own Cloudflare Workers and Durable Objects (`this.ctx.container`): **Containers** (each inside a dedicated Linux microVM, vendor-claimed 1–3 s cold starts) for arbitrary toolchains and Docker-in-Docker, paired with **Dynamic Workers** (V8 isolates loading JS, Python, or Wasm in milliseconds, per Cloudflare's docs).

Its standout security property: **Sandbox SDK 1.0 is the only cloud platform here with default-deny outbound internet** (`enableInternet: true` is opt-in), using programmable Worker outbound handlers to filter domains and inject credentials outside the microVM.

Important December 2026 catches: there is **no free tier** (Workers Paid plan required); Active CPU stops during idle waits, but Provisioned Memory and Disk bill wall-clock until the container stops; the **`durable_object` scheduling policy** used by 1.0 sandboxes, **Container Snapshots** (filesystem-only, fixed 30-day TTL, max 20 GB, no list/delete API yet), and **Inbound TCP/gRPC** are in public beta as of December 2026. Default per-instance ceilings stop at 4 vCPU / 12 GiB RAM / 20 GB disk with no swap, `setInactivityTimeout()` (max 6 hours) ignores internal container code and resets on Durable Object restarts, and every in-container process shares root capabilities (never multiplex untrusted users inside one sandbox).

**Verdict:** the best fit for TypeScript teams already running on Cloudflare Workers and Durable Objects who want default-deny egress, programmable credential proxies, and V8 isolate speed alongside Linux microVMs.

### Depot Sandboxes: bare-metal Linux microVMs with Docker, Tailscale, and durable logs

[Depot Sandboxes](https://depot.dev/docs/sandboxes/overview) exposes the same **[Depot Metal](https://depot.dev/blog/announcing-depot-metal)** bare-metal compute and storage layer that powers Depot CI and Depot Managed Agents: isolated Linux microVMs running on AWS bare-metal EC2 hosts (5th-generation AMD EPYC CPUs in a 1:1 vCPU-to-core layout, NVMe-backed storage servers over NVMe-oF/TCP, and S3 for base images and snapshots; Depot's docs do not name a specific VMM). Each sandbox provides a full Linux syscall interface—including **Docker inside the sandbox**—on either **`amd64` (x86-64) or `arm64`**, configurable from **2 to 64 vCPUs** (defaulting to 2 vCPUs, 4,096 MB RAM, and 100 GB disk) with a default 120-minute timeout and a **24-hour maximum lifetime** measured from sandbox creation (`sandbox.setTimeout()` resets the deadline but cannot extend past that 24-hour cap).

Programmatic control runs through the MIT-licensed Node.js/TypeScript SDK ([`@depot/sandbox`](https://depot.dev/docs/api/sandbox-sdk-reference), `v0.1.0-beta.8` as of December 2026, requiring Node.js 20+), which pairs direct-exec command streaming (`sandbox.runCommand()`, with `detached: true` in beta), a `node:fs/promises`-shaped filesystem API (`sandbox.fs()`), and **durable logs** (`sandbox.logs.tail()`, `fetch()`, and `stream()`) queryable even after a sandbox stops. Sandboxes automatically join your organization's **Tailscale** tailnet when the Tailscale integration is configured and enabled for sandboxes (`disableTailnet: true` to opt out), inject **Depot CI secrets** as environment variables, and auto-configure **Depot Cache** for build tools like Bazel, Gradle, Maven, Turborepo, Nx, and `sccache`. Compute bills **wall-clock per vCPU-second** with no one-minute minimum from one monthly minutes pool (included minutes measured at 2 vCPU) shared across four products—**Depot Sandboxes, Depot CI, Depot Managed Agents, and Depot Review Agents** (Managed Agents also runs Claude Code, Claude Managed Agents, Amp, Devin, and OpenAI directly on Depot Sandboxes with automatic workspace snapshots).

Read the December 2026 boundaries carefully before wiring up untrusted agent fleets:
- **Disk-only snapshots and no restart:** `sandbox.snapshot()` preserves the user's home directory (skipping package caches and image toolchain directories) and **all of writable `/workspace`** (including `node_modules`) up to 25 GiB, while `/tmp` is not saved (requires `/bin/sh` and Node.js 22.19+ in the image)—not live RAM or running processes. You cannot restart a stopped sandbox—you boot a fresh one with `Sandbox.create(client, {snapshot})`, and sandboxes carrying repository- or environment-scoped CI secrets cannot be snapshotted.
- **Idle billing and SDK scope:** Wall-clock vCPU-second billing runs while the sandbox is alive (including LLM wait time), there is no permanent free tier (7-day no-card trial; paid Developer/Startup/Business plans), and `@depot/sandbox` is Node.js/TypeScript-only (`v0.1.0-beta.8` as of December 2026, with named runtimes still on the roadmap).
- **Custom images and OS:** Custom images must be **Depot snapshot images** in Depot Registry (standard container images such as `ubuntu:24.04` or `docker build` images cannot boot directly), and Depot Sandboxes are **Linux-only** (macOS sandboxes live on Depot CI).
- **Security defaults for untrusted code:** Outbound internet is unrestricted unless an organization [Network policy](https://depot.dev/docs/network-policies) profile (allow/deny profiles up to 500 rules) is assigned; Network Logs list Sandboxes as a traffic source and let you search across a 31-day date range. Depot's own SDK docs warn to set `disableDepotCache: true` when running untrusted code (so it cannot read or poison shared build caches) and note that command output does not mask injected CI secret values. Note too that Depot's hosted OAuth [MCP server](https://depot.dev/docs/mcp) (`https://mcp.depot.dev/mcp`, launched December 2026) is for CI/build failure investigation, usage queries, and docs search—not direct sandbox code execution. Proprietary cloud with **US and EU regions on every plan**; Business adds custom regions alongside AWS-account deployment, PrivateLink, static outbound IPs, and audit logging.

**Verdict:** a strong fit for TypeScript/Node.js teams—especially those already on Depot CI or running Docker-heavy agent builds—that want bare-metal x86-64/ARM64 Linux microVMs up to 64 vCPUs, Tailscale private networking, and durable post-stop logs, and can manage explicit `snapshot()`/`stop()` lifecycles and cache opt-outs for untrusted code.

### Microsandbox: local-first Apache-2.0 `libkrun` microVMs

[Microsandbox](https://docs.microsandbox.dev/getting-started/introduction) (`superradcompany/microsandbox`, formerly `zerocore-ai/microsandbox`, Apache-2.0) takes a local-first, zero-daemon approach: every sandbox spawns directly as a non-root child process using Red Hat's **`libkrun`** microVM library and `smoltcp` userspace networking—running on Linux KVM, Apple Silicon macOS (Hypervisor.framework), and Windows 10+ (Windows Hypervisor Platform, preview as of December 2026) with vendor-claimed guest boot times under 100 ms on Apple M1. Five official SDKs (TypeScript, Python, Rust, Go, Ruby) and an Apache-2.0 **`microsandbox-mcp`** server work identically locally or against **Microsandbox Managed Cloud** (`MSB_BACKEND=remote`).

Locally, Microsandbox's feature set is unusually rich: full RAM pause/resume, live forking, full memory snapshots (including nested VMs), local TLS inspection, and **placeholder secret substitution** that blocks—and can automatically terminate—any sandbox attempting to leak credentials to an unapproved host.

Two big caveats govern adoption today. First, its own README warns clearly that Microsandbox is **still beta software** (`v0.8.x`) as of December 2026 with breaking changes across minor releases. Second, **Managed Cloud lags local parity significantly**: pause/resume, full memory snapshots, live forking, and TLS inspection are local-only (Cloud supports stopped disk snapshots only). Local execution also requires `/dev/kvm` on Linux (absent on most standard cloud VMs) or Apple Silicon on macOS (no Intel Macs), and there is no GPU support.

**Verdict:** the best open-source local-first sandbox for running untrusted coding agents on Apple Silicon Macs or bare-metal KVM servers at zero cloud cost—watch its beta status as of December 2026 and local-vs-cloud feature gap before standardizing production cloud fleets on it.

## How to choose

- **Mature Firecracker isolation, memory pause/resume, and an actively maintained Apache-2.0 runtime:** [E2B](/tools/e2b).
- **NVIDIA GPUs (up to B300), live-updatable `OutboundPolicy`, and elastic idle bursting:** [Modal Sandboxes](/tools/modal).
- **Windows VMs, Apple Silicon macOS sandboxes, AMD/NVIDIA GPU containers, or Computer Use:** [Daytona](/tools/daytona).
- **Automatic disk persistence, Drives, and Active CPU inside a Vercel stack:** [Vercel Sandbox](/tools/vercel-sandbox).
- **Long-lived persistent Linux agent computers that auto-pause to zero compute billing:** Fly.io Sprites.
- **Fast perpetual RAM standby and a built-in streamable HTTP MCP server per sandbox:** Blaxel (avoid relying on its snapshot/proxy features, still in preview as of December 2026, in production yet).
- **Default-deny outbound internet and programmable Worker proxies inside a Cloudflare stack:** Cloudflare Sandboxes.
- **Bare-metal x86-64/ARM64 Linux microVMs up to 64 vCPUs with Docker inside, Tailscale, and durable logs in a Node.js/Depot stack:** [Depot Sandboxes](https://depot.dev/docs/sandboxes/overview) (noting disk-only snapshots and `v0.1.0-beta.8` SDK status as of December 2026).
- **Zero-daemon Apache-2.0 microVMs on your own Mac or KVM server:** Microsandbox (accepting pre-1.0 beta status as of December 2026).

For the underlying security threat model—and why execution sandboxes should pair with crash-proof orchestration—read [sandboxing AI-generated code](/guides/advanced/sandboxing-ai-generated-code) and [the best durable execution engines for AI agents](/guides/comparisons/best-durable-execution-engines-for-ai-agents-2026).
