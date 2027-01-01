---
title: "Best AI Agent Sandboxes in 2027: E2B vs Daytona vs Modal vs Vercel vs Sprites"
seoTitle: "Best AI Agent Sandboxes (2027): E2B, Daytona, Modal & More"
description: "Ten AI agent sandboxes for 2027 including E2B, Daytona v2, Modal, Vercel, Sprites 2.0, Blaxel, Cloudflare, Depot, BlinkVM & Microsandbox."
author: "Imtiaz Rayhan"
date: "2026-12-04"
updated: "2027-01-01"
reviewed: "2026-12-31"
color: "green"
depth: standard
topics: ["ai-agents-systems", "devops-infra", "ai-safety-security"]
audience: ["developers", "ai-engineers", "devops", "security"]
tags: ["comparison", "best-of", "sandboxes", "ai-agents", "microvms", "security"]
keywords: ["ai agent sandboxes 2027", "ai agent sandboxes 2026", "e2b alternatives", "e2b vs daytona vs modal", "code execution sandbox for ai agents", "fly io sprites 2 vs e2b", "cloudflare sandboxes vs vercel sandbox", "opensandbox"]
summary: "Compare ten sandboxes by what happens while an agent waits. E2B leads on Apache-2.0 Firecracker, Modal on GPUs, Daytona v2 on Linux and macOS, Vercel on Drives, Sprites 2.0 on forks, Blaxel on standby, Cloudflare on default-deny egress, Depot on bare-metal microVMs, BlinkVM on per-second Firecracker memory pause (AGPL-3.0), and Microsandbox on local OSS."
keyTakeaways:
  - "Daytona v2 uses Firecracker for standard Linux sandboxes. Each has its own kernel. E2B, Vercel Sandbox, Fly.io Sprites 2.0, Blaxel, Cloudflare Containers, Depot Sandboxes, BlinkVM and Microsandbox also use microVMs by default. Modal defaults to gVisor and offers Linux VMs."
  - "Fly.io Sprites 2.0 (up to 16 GB RAM) and Blaxel automatically pause compute. Vercel and Cloudflare bill active CPU plus provisioned RAM. Modal and Daytona Linux bill at least the guaranteed resources and charge for bursts above them. E2B, Depot, BlinkVM and Microsandbox Cloud bill allocated compute while running."
  - "December 2026 reshaped two platforms: Fly.io launched Sprites 2.0 GA on December 15, 2026 with 10,000-way checkpoint forking, custom container images, systemd, and host-enforced egress, while Cloudflare's legacy Sandbox SDK 0.x reaches its official bug and security fix cutoff on December 31, 2026."
  - "Cloudflare Sandboxes 1.0 alone starts with outbound internet disabled among the cloud options here. Daytona v2 starts with open outbound access and closed inbound ports."
  - "Modal documents NVIDIA GPUs on gVisor. Daytona documents NVIDIA and AMD GPUs on ephemeral Linux VMs, with full v2 support still forthcoming."
  - "Open-source self-hosting now centers on four projects: E2B's runtime (e2b-dev/runtime, Apache-2.0), Microsandbox (Apache-2.0, beta as of Dec 2026), BlinkVM's single-host Firecracker engine (blink-new/blinkvm, AGPL-3.0), and Linux Foundation AAIF's OpenSandbox (contributed by Alibaba in Oct 2026), while Daytona moved core development private in June 2026 and archived its legacy AGPL-3.0 repo in December. December 2026's CVSS 9.9 OpenShift OLMv0 flaw (CVE-2026-133354) underscored that cluster RBAC bugs can bypass VM isolation."
  - "Watch preview and regional caveats entering 2027: Sprites 2.0 runs Virginia-only (iad) without SOC 2/EU DPA yet; Blaxel Carbon snapshots and Proxy filtering, Cloudflare Container Snapshots and durable_object scheduling, Modal Exit Snapshots, E2B Volumes, and Depot's @depot/sandbox SDK (v0.1.0-beta.8) all carry beta or preview boundaries."
faq:
  - q: "Which AI agent sandbox avoids paying for compute while the agent waits on LLM calls?"
    a: "Fly.io Sprites 2.0 (for VMs up to 16 GB RAM, billing only cold storage while sleeping; crossing 16 GB switches to reserved RAM and disables memory suspend) and Blaxel (automatic standby after roughly 5–15 seconds idle) drop compute charges to zero automatically while keeping state ready to resume. E2B and BlinkVM also stop compute charges while keeping live RAM, disk, and processes on an explicit pause() call. A persistent Daytona v2 Linux sandbox can pause without attached volumes. Saved memory and persistent disk data still incur storage charges. Vercel Sandbox and Cloudflare Sandboxes drop CPU billing during waits via Active CPU metering, but still bill provisioned memory (and disk on Cloudflare) wall-clock until stopped. Modal keeps idle cost low if you leave its tiny default reservation (0.125 CPU cores and 128 MiB RAM) and let sandboxes burst."
  - q: "Which agent sandboxes support GPUs or non-Linux operating systems?"
    a: "Modal supports NVIDIA GPUs on gVisor. Daytona documents NVIDIA and AMD GPUs in ephemeral Linux VMs and is the only provider here with Windows and macOS guests. Its Windows and GPU pages still flag full v2 support as forthcoming. macOS requires a whole Mac reservation for 24 hours or 30 days."
  - q: "Which AI agent sandboxes can I actually self-host under an open-source license in 2027?"
    a: "Among the ten platforms compared here, three runtimes are actively maintained open source as of December 31, 2026: E2B's production runtime (e2b-dev/runtime, Apache-2.0, cloud Terraform or single-node E2B Embed), Microsandbox (Apache-2.0, local-first zero-daemon libkrun microVMs, explicitly beta as of December 2026), and BlinkVM's Firecracker engine (blink-new/blinkvm, AGPL-3.0, single Linux KVM host with in-memory pause only; off-host checkpoints are cloud-only). Separately, OpenSandbox—originally open-sourced by Alibaba in March 2026 and contributed to the Linux Foundation's Agentic AI Foundation (AAIF) on October 22, 2026—offers a vendor-neutral open-source sandbox protocol across Docker, Firecracker, and Kubernetes. Daytona moved core development private in June 2026 and archived the AGPL-3.0 v0 repository in December. Modal, Vercel Sandbox, Fly.io Sprites, Blaxel, Cloudflare Sandboxes, and Depot Sandboxes are proprietary managed platforms with open-source SDKs."
  - q: "Which sandbox has the strictest default network security?"
    a: "Cloudflare Sandboxes 1.0 is the only cloud sandbox here that starts with outbound internet disabled by default (requiring enableInternet: true), pairing programmable Worker outbound handlers for credential injection. Daytona v2 starts open and supports a deny-all policy with domain and CIDR exceptions. Fly.io Sprites 2.0 (host-enforced host/path/HTTP-method egress rules, Connectors, and scoped WireGuard Fly Connectors), E2B, Modal (OutboundPolicy), Vercel Sandbox (Firewall), BlinkVM (per-sandbox domain/CIDR allow-lists and egress-proxy secret rules), and Microsandbox (placeholder substitution with block-and-terminate) all offer strong opt-in egress controls and secret brokering."
  - q: "How does this guide differ from the sandboxing security guide?"
    a: "Our sandboxing AI-generated code guide focuses on threat models, OS/microVM isolation mechanics, and policy design across four core runtimes. This guide compares ten production platforms head-to-head for 2027 on pause/resume semantics, idle thinking-time billing, GPU and OS coverage, egress defaults, MCP support, and verified late-December 2026 maturity caveats."
sources:
  - title: "E2B Documentation and Runtime"
    url: "https://docs.e2b.dev/"
    publisher: "E2B"
  - title: "Daytona v2 sandbox virtualization"
    url: "https://www.daytona.com/docs/sandboxes#virtualization"
    publisher: "Daytona"
  - title: "Daytona sandbox billing"
    url: "https://www.daytona.com/docs/billing#sandbox-billing"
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
  - title: "Sprites 2.0 Announcement and Overview"
    url: "https://docs.fly.io/sprites/sprites-2/overview"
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
  - title: "Migrate from Cloudflare Sandbox SDK 0.x"
    url: "https://developers.cloudflare.com/sandbox/sdk/migrate/"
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
  - title: "BlinkVM Sandboxes Overview"
    url: "https://blinkvm.dev/sandboxes/"
    publisher: "BlinkVM"
  - title: "BlinkVM Sandbox Benchmarks"
    url: "https://blinkvm.dev/benchmarks/sandboxes/"
    publisher: "BlinkVM"
  - title: "BlinkVM Sandbox Lifecycle"
    url: "https://blinkvm.dev/docs/concepts/sandboxes/"
    publisher: "BlinkVM"
  - title: "BlinkVM Regions"
    url: "https://blinkvm.dev/docs/concepts/regions/"
    publisher: "BlinkVM"
  - title: "BlinkVM Pause and Resume"
    url: "https://blinkvm.dev/docs/sandboxes/pause-resume/"
    publisher: "BlinkVM"
  - title: "BlinkVM Security"
    url: "https://blinkvm.dev/security/"
    publisher: "BlinkVM"
  - title: "BlinkVM MCP Server"
    url: "https://blinkvm.dev/docs/mcp/"
    publisher: "BlinkVM"
  - title: "BlinkVM Pricing"
    url: "https://blinkvm.dev/pricing/"
    publisher: "BlinkVM"
  - title: "BlinkVM Self-Hosting"
    url: "https://blinkvm.dev/docs/self-hosting/"
    publisher: "BlinkVM"
  - title: "Microsandbox Documentation"
    url: "https://docs.microsandbox.dev/getting-started/introduction"
    publisher: "Microsandbox"
related: ["tool:e2b", "tool:daytona", "tool:modal", "tool:vercel-sandbox", "guide:sandboxing-ai-generated-code", "guide:best-background-async-coding-agents-2026", "guide:best-durable-execution-engines-for-ai-agents-2026", "news:2026-12-16-fly-io-sprites-2-agent-sandboxes"]
---

Executing LLM-generated code on your application server is a security incident waiting to happen—[sandboxing AI-generated code](/guides/advanced/sandboxing-ai-generated-code) explains why containers alone often leave too much host kernel exposed, and December 2026's critical CVSS 9.9 Red Hat OpenShift OLMv0 privilege-escalation advisory (`CVE-2026-133354`, affecting operators including OpenShift Sandboxed Containers via global RBAC aggregation) proved that self-managed cluster control planes can break tenant isolation even above hardware VMs. Once you decide to isolate agent tool runs in dedicated sandboxes, the real engineering trade-offs shift quickly: **who pays while the VM sits idle waiting on a 45-second reasoning call**, whether pause/resume preserves live RAM or only disk, whether egress starts open or denied, and whether you need GPUs, macOS, or an open-source runtime you can self-host.

Prices change frequently; the linked tool pages and vendor pricing pages track current rates. This guide compares ten production sandbox platforms for 2027 on architecture, billing mechanics, egress controls, and verified late-December 2026 milestones—including [Fly.io Sprites 2.0 GA](/news/2026-12-16-fly-io-sprites-2-agent-sandboxes) (December 15, 2026), Cloudflare's Sandbox SDK 0.x end-of-support cutoff (December 31, 2026), and the rise of Linux Foundation AAIF's open-source **OpenSandbox** standard.

## The 2027 comparison table (checked Dec 31, 2026)

**January 1, 2027 correction.** We rechecked Daytona for v2. The earlier container defaults, idle timers and tier-based network rules described v0. The other nine entries retain their December 31 review.

| Platform | Default isolation | Memory pause / resume | Idle "LLM thinking time" billing | GPUs | Default egress | Self-host / OSS runtime |
| --- | --- | --- | --- | --- | --- | --- |
| [E2B](/tools/e2b) | Firecracker microVM | Full RAM + disk pause (optional filesystem-only mode) | Wall-clock allocated vCPU + RAM until paused (zero compute paused) | No | Open (opt-in CIDR/domain allowlist + proxy secrets) | Yes: `e2b-dev/runtime` (Apache-2.0) + Embed / BYOC |
| [Daytona v2](/tools/daytona) | Firecracker microVM on standard Linux | Persistent Linux can pause with RAM and disk unless a volume is attached | Higher of guaranteed or used CPU and RAM per second, plus retained storage | NVIDIA and AMD documented, check v2 availability | Open with optional domain and CIDR rules | Managed Enterprise BYOC. Legacy v0 core archived |
| [Modal](/tools/modal) | gVisor (opt-in `runtime="vm"` Linux VM) | Filesystem Snapshots (GA); Exit Snapshots (beta as of Dec 2026); Memory Snapshots (alpha as of Dec 2026) | `max(request, actual)` at 3x non-preemptible rate; bursts from tiny 0.125-core / 128 MiB default | Yes (NVIDIA T4–B300, gVisor only) | Open public IPs (`OutboundPolicy` live rules + HTTPS secret injection) | No (proprietary SaaS; Apache-2.0 SDKs) |
| [Vercel Sandbox](/tools/vercel-sandbox) | Firecracker microVM | Disk-only (persistent by default via `.vhs` snapshots on stop) | Hybrid: Active CPU (zero idle CPU) + wall-clock Provisioned Memory | No | Open (live Firewall rules + managed npm credential brokering) | No (proprietary SaaS; Apache-2.0 SDK/CLI) |
| Fly.io Sprites 2.0 | Firecracker/KVM microVM (rebuilt orchestrator, GA Dec 15, 2026) | Auto-pause to cold storage (memory suspend disabled >16 GB RAM); 10,000-way disk checkpoint forking | Auto-pause to zero compute (≤16 GB bills touched RAM; >16 GB bills reserved RAM); sleeping pays cold storage only | No | Open (host-enforced host/path/method egress rules + Connectors + scoped WireGuard Fly Connector) | No (proprietary SaaS; MIT SDKs) |
| Blaxel | Dedicated microVM (VMM unnamed in docs) | Automatic perpetual standby (~5–15s idle, RAM + disk kept); manual Fork (private preview as of Dec 2026) | Auto-standby to zero compute (~5–15s idle); bills snapshot storage only | No | Open (Proxy secret injection & domain filtering public preview as of Dec 2026) | No OSS runtime (Enterprise BYOM; MIT/Apache-2.0 SDKs) |
| Cloudflare Sandboxes | Linux microVM (Containers) + V8 isolates (Dynamic Workers) | Disk-only via Container Snapshots (public beta as of Dec 2026) or R2 backup | Hybrid: Active CPU + wall-clock Provisioned Memory & Disk (Workers Paid required) | No | **Default-deny** in SDK 1.0 (`enableInternet: true` opt-in + Worker handlers); 0.x fixes end Dec 31, 2026 | No (proprietary edge SaaS; Apache-2.0 SDK) |
| Depot Sandboxes | Dedicated Linux microVM on Depot Metal (VMM unnamed; full Linux syscalls + Docker) | Disk-only via `sandbox.snapshot()` (home dir minus caches/toolchains + all of `/workspace`, up to 25 GiB; skips `/tmp`); no restart | Wall-clock per vCPU-second (no 1m minimum; shared 4-product minutes pool measured at 2 vCPU) until stopped or timeout | — | Open unless a Network Policy profile is assigned (Tailscale auto-join when enabled for sandboxes) | No OSS runtime (Business adds custom regions + deploy-in-your-AWS; MIT Node.js SDK) |
| BlinkVM | Firecracker microVM up to 8 vCPUs / 16 GiB (jailed monitor: chroot, namespaces, seccomp, cgroup caps); dedicated machine above that | Full RAM + disk + processes saved off-host on manual pause (vendor-reported median: 158 ms pause, 175 ms resume after 10s pause); memory+disk fork; `autoResume: true` | Wall-clock per vCPU-second + GiB-second until paused, deleted or timeout (zero compute paused; saved state free to 50 GiB/team) | No | Open on TCP 22/53/80/443/9418 + DNS (per-sandbox off or domain/CIDR allow-list; metadata and private ranges blocked) | Yes: AGPL-3.0 engine (`blink-new/blinkvm`, single KVM host) + Apache-2.0 SDKs/MCP |
| Microsandbox | `libkrun` microVM (KVM / Apple HVF / Windows WHP preview as of Dec 2026) | Local: full RAM pause/resume + live fork; Cloud: stopped disk snapshots only | Local: zero cloud cost. Cloud: running CPU+RAM+disk (cheaper Shared CPU tier) | No | Open public IPs (private/metadata blocked; placeholder secrets + block-and-terminate) | Yes: local-first Apache-2.0 (`superradcompany/microsandbox`, beta as of Dec 2026) |

## Four idle-billing models to understand first

Coding and research agents spend most of their wall-clock time waiting on model APIs rather than burning CPU. Pick the wrong billing model and a fleet of sleeping REPLs quietly drains your budget:

- **Automatic scale-to-zero compute.** Fly.io Sprites (~30 seconds idle) and Blaxel (~5–15 seconds idle) automatically freeze memory and stop compute charges during waits, billing only storage until the next command or HTTP request wakes the VM.
- **Active CPU plus wall-clock provisioned memory.** Vercel Sandbox and Cloudflare Sandboxes bill CPU only while code executes, so waiting on an LLM call burns zero CPU—**but** provisioned RAM (and disk on Cloudflare) keeps billing every minute until you stop the sandbox or an inactivity timeout fires.
- **Guaranteed resources plus bursts.** Modal bills `max(request, actual)` at a 3x non-preemptible CPU/RAM multiplier, with a default of 0.125 physical cores and 128 MiB RAM. [Daytona Linux](/tools/daytona) defaults to half a core and 1 GiB. For both, a process that sleeps while holding 4 GiB can still incur charges for 4 GiB. Measure memory use during the wait.
- **Allocated compute while running.** E2B, Depot Sandboxes, BlinkVM and Microsandbox Cloud charge for reserved compute until a pause, stop or timeout. E2B and BlinkVM preserve live memory and processes across a pause by default.

## The platforms, one at a time

### E2B: the Apache-2.0 Firecracker baseline

[E2B](https://docs.e2b.dev/) ([tool profile](/tools/e2b)) is the established Firecracker microVM standard for AI agents: one dedicated Linux kernel per sandbox, booted from pre-booted VM snapshots with lazy `userfaultfd` memory loading and copy-on-write overlays. Pause/resume preserves full RAM and disk by default with unlimited paused retention, and `onTimeout: "pause"` plus `autoResume` wakes sleeping VMs automatically on incoming traffic. SDK v2.55+ also added lighter filesystem-only snapshots (`mode: 'filesystem'`, which cannot combine with `autoResume`), and live `fork()` spawns up to 20 clones per SDK or CLI request (briefly pausing the source sandbox and dropping open streams).

E2B ships Python and JS/TS SDKs across base, Code Interpreter, and Ubuntu Desktop (computer-use) packages, plus an in-sandbox **MCP Gateway** covering 200+ Docker MCP Catalog servers (note that the older standalone `e2b-dev/mcp-server` repository was archived in April 2026). Outbound networking adds CIDR/domain allowlists (HTTP 80 / TLS 443 SNI—not UDP/QUIC), egress secret injection, workload identity, and per-host request transforms (public beta as of December 2026). Crucially, E2B's actual production runtime (`e2b-dev/runtime`, including single-node E2B Embed) is actively maintained under **Apache-2.0**, alongside Enterprise BYOC.

Limits: E2B is explicitly **CPU-only** (even on BYOC) and Linux-only; continuous runtime caps at 1 hour on Hobby and 24 hours on Pro; running sandboxes bill allocated vCPU and RAM wall-clock until paused; and **Volumes** remain in private beta as of December 2026 with documented `flock()`/`fcntl()` locking hangs and disabled metadata caching.

**Verdict:** the default choice when you want mature Firecracker isolation, full memory pause/resume, and a genuinely maintained Apache-2.0 runtime you can self-host or run BYOC.

### Daytona v2 for Linux microVMs and dedicated Macs

[Daytona v2](https://www.daytona.com/docs/sandboxes#virtualization) gives each sandbox its own kernel. Standard Linux runs on Firecracker with KVM. A team testing a macOS build can reserve an entire Apple silicon Mac for [24 hours or 30 days](https://www.daytona.com/docs/macos-sandboxes/reservations) and run VMs through Apple's Virtualization framework. Budget for the reservation even if the build takes only ten minutes.

Daytona describes QEMU with KVM for [Windows](https://www.daytona.com/docs/windows-sandboxes) and [GPU jobs](https://www.daytona.com/docs/gpu-sandboxes). Both pages still flag full v2 support as forthcoming. Confirm access to the target hardware before choosing a provider. [NVIDIA and AMD GPU sandboxes](https://www.daytona.com/docs/gpu-sandboxes/gpu-types) are ephemeral, cannot pause or stop, and require paid credits or postpaid billing.

**For a 45-second model call**, a running Linux VM keeps accruing CPU and memory charges. If you need to resume a live process after a longer wait, choose [persistent Linux](https://www.daytona.com/docs/persistence) at creation and leave volumes detached so you can pause. Compute charges end on pause, while saved memory and disk data [still cost money](https://www.daytona.com/docs/billing#sandbox-billing). A stop keeps only disk. The default ephemeral sandbox loses its local state at the [lifetime deadline](https://www.daytona.com/docs/lifecycle#lifetime-timeout), which falls back to five minutes if the project has no override, subject to the organization cap.

[Outbound internet starts open](https://www.daytona.com/docs/network-limits#default-network-access). The [v2 SDKs](https://github.com/daytona/clients) cover Python, TypeScript and Go. See the [Daytona profile](/tools/daytona) for a cost calculation or the [Python example](/guides/advanced/sandboxing-ai-generated-code) for a restricted network policy and cleanup.

**Choose Daytona** if your team wants Linux microVMs and dedicated Macs under one API. For your own hardware, [Enterprise BYOC](https://www.daytona.com/docs/bring-your-own-compute) uses Daytona's control plane. The [archived AGPL-3.0 runtime](https://github.com/daytonaio/daytona) predates v2.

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

### Fly.io Sprites 2.0: forkable persistent microVMs with host-enforced security

[Sprites by Fly.io](https://docs.fly.io/sprites/sprites-2/overview) went through a ground-up rebuild on December 15, 2026 when [Fly.io launched Sprites 2.0 GA](/news/2026-12-16-fly-io-sprites-2-agent-sandboxes) (following Sprites 1's January 2026 debut). Moving off server-pinned Fly Machines onto a single-writer orchestrator and a custom object-store-backed disk, Sprites 2.0 lifts the old fixed-image ceiling: VMs now scale up to **16 vCPUs and 32 GB RAM** (default 8 CPUs / 8 GB RAM / 100 GB disk), boot custom public or private container images (including `systemd` images such as NixOS and Docker-in-VM), mount durable root disks up to **1 TB** or ephemeral scratch disks up to 100 GB, and support **instant disk checkpoint forking** up to **10,000 live forks** (8 ancestor depth, 100 checkpoints per Sprite).

Day-to-day ergonomics and zero-trust isolation also stepped up sharply: Sprites 2.0 adds a plain **SSH control plane** (`ssh my-org@sprites.dev`, plus SCP/SFTP/rsync/Git with no CLI install), timezone-aware **cron automations**, per-Sprite monthly spend limits, Fly's hosted MCP server (`mcp.fly.io`), and **host-enforced security** outside the guest VM—filtering egress by host, path, and HTTP method, injecting GitHub/OpenRouter/custom API keys through gateway **Connectors**, granting private Sprite-to-Sprite TCP access, and scoping WireGuard **Fly Connectors** down to a single Fly app or Managed Postgres cluster. Sleeping Sprites drop compute charges to zero and bill cold storage only (with free storage egress).

Limits entering 2027: Sprites 2.0 currently runs strictly in **Virginia (`iad`)** and is **not yet covered by Fly.io's SOC 2 report or EU data processing terms** (Fly directs regulated teams to stay on Sprites 1 until compliance lands). Watch two technical cliffs as well: crossing **16 GB RAM** flips billing from touched pages to full reserved RAM and disables memory suspend/resume, synchronous exec calls cap at 10 minutes (`timeout_ms`), and upgrading from Sprites 1 requires a manual rebuild using `flyctl v0.5.34+` and permanent `fm2_` org tokens.

**Verdict:** ideal for long-lived, stateful or heavily forked agent computers where automatic zero-compute idle pause, custom container images with `systemd`, and host-enforced egress/WireGuard isolation matter—provided Virginia-only placement without SOC 2/EU DPA fits your workload.

### Blaxel: perpetual standby microVMs and built-in per-sandbox MCP

[Blaxel](https://docs.blaxel.ai/Sandboxes/Overview) builds its GA Mark 3.0 Sandboxes around **automatic perpetual standby**: hardware-isolated dedicated microVMs (Blaxel's docs do not name a specific VMM) that snapshot full RAM, running processes, and filesystem after roughly 5–15 seconds without an active connection, drop compute billing to zero in standby, and claim sub-25 ms resume even after weeks. Active compute bills per second on memory (CPU scales automatically with RAM), and **every sandbox automatically exposes a streamable HTTP MCP server** for processes, files, and previews alongside MIT/Apache-2.0 SDKs in TypeScript, Python, and Go.

Read Blaxel's December 2026 maturity badges carefully before designing production security or branching workflows around it: while Mark 3.0 standby is GA, Blaxel explicitly labels **Carbon (Mark 3.1) Snapshots & Forking**, **Archive/Unarchive**, and **Dedicated Egress Gateways** as private preview as of December 2026 and **Proxy Secrets Injection & Domain Filtering** as public preview as of December 2026—each stamped *"not recommended for production use"* (and strict proxy enforcement requires setting `firewall: { rulesets: ["proxy"] }` immutably at creation). **Agent Drive** shared storage is in beta as of December 2026. Also note four regions (`us-pdx-1`, `us-was-1`, `eu-lon-1`, `eu-fra-1`), a 1-volume-per-sandbox undetachable limit, rolling 30-day top-up quota tiers that can auto-downgrade, and a documented `ttl-idle` footgun that counts only suspend/resume transitions and can delete continuously active sessions.

**Verdict:** compelling for ultra-fast standby wakeups and out-of-the-box per-sandbox MCP servers, provided you do not depend on its snapshot, forking, or proxy-filtering features (still in preview as of December 2026) in production yet.

### Cloudflare Sandboxes: default-deny egress, Durable Objects, and Dynamic Workers

[Cloudflare Sandboxes](https://developers.cloudflare.com/sandbox/) (Containers GA April 2026; [Sandbox SDK 1.0](https://developers.cloudflare.com/changelog/post/2026-09-30-sandbox-sdk-1-0/) Apache-2.0 released September 30, 2026) offers a distinctive **two-runtime model** orchestrated directly inside your own Cloudflare Workers and Durable Objects (`this.ctx.container`): **Containers** (each inside a dedicated Linux microVM, vendor-claimed 1–3 s cold starts) for arbitrary toolchains and Docker-in-Docker, paired with **Dynamic Workers** (V8 isolates loading JS, Python, or Wasm in milliseconds, per Cloudflare's docs).

Its standout security property: **Sandbox SDK 1.0 is the only cloud platform here with default-deny outbound internet** (`enableInternet: true` is opt-in), using programmable Worker outbound handlers to filter domains and inject credentials outside the microVM.

Important late-2026 catches entering 2027: **legacy Sandbox SDK 0.x reaches its official bug and security fix cutoff on December 31, 2026**—deployed 0.x apps keep running, but [migrating a class to Sandbox SDK 1.0](https://developers.cloudflare.com/sandbox/sdk/migrate/) and the `durable_object` scheduling policy is a **one-way switch** (rolled-back 0.x code cannot start containers for a migrated class). There is **no free tier** (Workers Paid plan required); Active CPU stops during idle waits, but Provisioned Memory and Disk bill wall-clock until the container stops; the **`durable_object` scheduling policy**, **Container Snapshots** (filesystem-only, fixed 30-day TTL, max 20 GB, no list/delete API yet), and **Inbound TCP/gRPC** remain in public beta as of December 2026. Default per-instance ceilings stop at 4 vCPU / 12 GiB RAM / 20 GB disk with no swap, `setInactivityTimeout()` (max 6 hours) ignores internal container code and resets on Durable Object restarts, and every in-container process shares root capabilities (never multiplex untrusted users inside one sandbox).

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

### BlinkVM: Firecracker memory pause, per-second billing, and an AGPL-3.0 engine

[BlinkVM](https://blinkvm.dev/sandboxes/) (from 1Flow, Inc.) runs each sandbox as a Linux VM with its own kernel, disk, and network. Sandboxes up to `xlarge-x64` (8 vCPUs and 16 GiB) run as Firecracker microVMs on shared hosts in AWS `us-west-2` (Oregon)—sharing no kernel, files, or processes, with the monitor jailed as its own user in a chroot, separate PID/IPC/UTS/mount namespaces, Firecracker's seccomp filter, and cgroup caps on memory, disk I/O, and processes—while sizes larger than that start on a dedicated machine in AWS `us-east-2` (Ohio) ([security](https://blinkvm.dev/security/), [regions](https://blinkvm.dev/docs/concepts/regions/)). The default sandbox is 2 vCPUs and 2 GiB on x86_64 Debian with Python 3.12, Node 22, git and curl. You can build templates from a Dockerfile (`POST /v1/templates`) or start from ready-made `claude`, `codex` and code-interpreter templates.

Its pitch is E2B-style memory pause with per-second billing. `sandbox.pause()` returns `200` once memory, disk, and running processes are saved off-host to regional storage—so a paused sandbox survives host loss unless its state is too large to upload—and releases the machine; `Sandbox.connect(id)` resumes it from any program holding the ID ([lifecycle](https://blinkvm.dev/docs/concepts/sandboxes/), [pause and resume](https://blinkvm.dev/docs/sandboxes/pause-resume/)). BlinkVM's own production [benchmarks](https://blinkvm.dev/benchmarks/sandboxes/) (2026-12-16, raw rows published) measure a median **175 ms** resume after a 10-second pause (12 runs, slowest 203 ms) and **10.6 ms** median / **13.4 ms** p95 for a short command (30 runs), alongside earlier 2026-12-12 benchmarks (2 vCPU / 4 GiB) reporting p50s of 481 ms from create to first command output with reused connections, 158 ms to pause, and 1.21 s for a memory-and-disk fork; treat these as vendor-reported. Running sandboxes bill $0.000006 per vCPU-second plus $0.000002 per GiB-second ($0.0576 an hour at the default size) with no minimum. Paused sandboxes pay no compute, and saved state is free up to 50 GiB per team, then $0.10 per GiB-month ([pricing](https://blinkvm.dev/pricing/)). Plans run from Free (10 sandboxes at once) to Scale ($749 a month, 5,000).

Programmatic control comes through Apache-2.0 TypeScript (`@blinkdotnew/blinkvm`) and Python (`blinkvm`, with an `AsyncSandbox` twin) SDKs over a REST API, plus packages for LangChain Deep Agents and Mastra. A local stdio [MCP server](https://blinkvm.dev/docs/mcp/) (`@blinkdotnew/blinkvm-mcp`, Node.js 22+) exposes 25 scope-gated tools to Claude Code, Cursor and other MCP clients, covering create, exec, file push/pull, pause, resume, fork, named snapshots and signed port-preview URLs. Each tool is listed only when the API token carries its scopes.

Read the late-December 2026 boundaries before standardizing on it:
- **Pausing is manual:** there is no automatic idle-timer pause, so a running sandbox bills vCPU and memory wall-clock (LLM wait time included) until you pause or delete it or its lifetime ends. Lifetimes default to 5 minutes from an SDK create (1 hour over REST) and cap at 24 hours on Free and 7 days on paid plans. Paused time doesn't count; two settings bridge the gap: `onTimeout: "pause"` pauses at the end of the lifetime instead of deleting, and `autoResume: true` resumes the sandbox automatically on the next command, file call, or preview request. Paused sandboxes are deleted with their state after 30 days.
- **Network defaults:** outbound traffic is open on TCP ports 22, 53, 80, 443 and 9418 plus DNS. A per-sandbox policy can turn it off or limit it to a domain and CIDR allow-list, enforced on the host by a filtering DNS resolver, and the cloud metadata service, private ranges and host loopback are always blocked. Write-only **secret rules** have a host egress proxy inject credentials for matching hosts, so only a placeholder enters the sandbox.
- **Scope:** Linux x86_64 and CPU-only (no GPU sandboxes), two US AWS regions (`us-west-2` Oregon for shared-host microVMs up to 8 vCPUs / 16 GiB; `us-east-2` Ohio for larger dedicated machines), and a new team adds a card to start while paying nothing until usage (the Free plan's $10 starter credit is one-time, per GitHub account and per card). The service is young: public uptime monitoring began December 11, 2026. Growth and Scale add OIDC single sign-on and SCIM, and every team gets an append-only audit log.
- **Self-hosting:** the Firecracker engine (`odr-hostd serve-local`), guest agents, 10 Firecracker v1.18.0 patches and a 45-check isolation suite are open source under **AGPL-3.0** at [`blink-new/blinkvm`](https://github.com/blink-new/blinkvm) ([guide](https://blinkvm.dev/docs/self-hosting/)). It runs on one Linux x86-64 KVM host, and self-hosted pause freezes VMs in memory: off-host checkpoints that survive host loss are BlinkVM Cloud only. Check AGPL-3.0's network-use terms before embedding it in a hosted product.

**Verdict:** a strong fit for Python or TypeScript agent teams that want full off-host memory pause on Firecracker, per-second billing with zero compute while paused, and an engine they can inspect or self-host. It suits teams comfortable with US-only AWS regions (`us-west-2` and `us-east-2`), x86_64 CPU-only sandboxes, and explicit pause calls (or `onTimeout: "pause"` + `autoResume: true`) in their agent loop.

### Microsandbox: local-first Apache-2.0 `libkrun` microVMs

[Microsandbox](https://docs.microsandbox.dev/getting-started/introduction) (`superradcompany/microsandbox`, formerly `zerocore-ai/microsandbox`, Apache-2.0) takes a local-first, zero-daemon approach: every sandbox spawns directly as a non-root child process using Red Hat's **`libkrun`** microVM library and `smoltcp` userspace networking—running on Linux KVM, Apple Silicon macOS (Hypervisor.framework), and Windows 10+ (Windows Hypervisor Platform, preview as of December 2026) with vendor-claimed guest boot times under 100 ms on Apple M1. Five official SDKs (TypeScript, Python, Rust, Go, Ruby) and an Apache-2.0 **`microsandbox-mcp`** server work identically locally or against **Microsandbox Managed Cloud** (`MSB_BACKEND=remote`).

Locally, Microsandbox's feature set is unusually rich: full RAM pause/resume, live forking, full memory snapshots (including nested VMs), local TLS inspection, and **placeholder secret substitution** that blocks—and can automatically terminate—any sandbox attempting to leak credentials to an unapproved host.

Two big caveats govern adoption today. First, its own README warns clearly that Microsandbox is **still beta software** (`v0.8.x`) as of December 2026 with breaking changes across minor releases. Second, **Managed Cloud lags local parity significantly**: pause/resume, full memory snapshots, live forking, and TLS inspection are local-only (Cloud supports stopped disk snapshots only). Local execution also requires `/dev/kvm` on Linux (absent on most standard cloud VMs) or Apple Silicon on macOS (no Intel Macs), and there is no GPU support.

**Verdict:** the best open-source local-first sandbox for running untrusted coding agents on Apple Silicon Macs or bare-metal KVM servers at zero cloud cost—watch its beta status as of December 2026 and local-vs-cloud feature gap before standardizing production cloud fleets on it. Teams standardizing on vendor-neutral open-source sandbox APIs across Docker, Firecracker, and Kubernetes should also track **OpenSandbox** (originally open-sourced by Alibaba in March 2026 and contributed to the Linux Foundation's Agentic AI Foundation on October 22, 2026).

## How to choose

- **Mature Firecracker isolation, memory pause/resume, and an actively maintained Apache-2.0 runtime:** [E2B](/tools/e2b).
- **NVIDIA GPUs (up to B300), live-updatable `OutboundPolicy`, and elastic idle bursting:** [Modal Sandboxes](/tools/modal).
- **Linux microVMs and dedicated Macs** are a reason to shortlist [Daytona v2](/tools/daytona). Check availability first for Windows or GPU jobs.
- **Automatic disk persistence, Drives, and Active CPU inside a Vercel stack:** [Vercel Sandbox](/tools/vercel-sandbox).
- **Forkable persistent Linux agent VMs with `systemd`, custom images, host-enforced egress, and zero-compute idle pause:** [Fly.io Sprites 2.0](/news/2026-12-16-fly-io-sprites-2-agent-sandboxes) (watching Virginia-only `iad` placement and >16 GB RAM reserved billing).
- **Fast perpetual RAM standby and a built-in streamable HTTP MCP server per sandbox:** Blaxel (avoid relying on its snapshot/proxy features, still in preview as of December 2026, in production yet).
- **Default-deny outbound internet and programmable Worker proxies inside a Cloudflare stack:** Cloudflare Sandboxes 1.0 (plan off 0.x after the December 31, 2026 support cutoff).
- **Bare-metal x86-64/ARM64 Linux microVMs up to 64 vCPUs with Docker inside, Tailscale, and durable logs in a Node.js/Depot stack:** [Depot Sandboxes](https://depot.dev/docs/sandboxes/overview) (noting disk-only snapshots and `v0.1.0-beta.8` SDK status as of December 2026).
- **Firecracker memory pause (RAM, disk and processes) saved off-host with per-second billing, zero compute while paused, and an AGPL-3.0 engine you can self-host:** [BlinkVM](https://blinkvm.dev/sandboxes/) (US AWS regions `us-west-2` and `us-east-2`, x86_64 CPU-only, manual pause with `onTimeout: "pause"` and `autoResume: true`).
- **Zero-daemon Apache-2.0 microVMs on your own Mac or KVM server:** Microsandbox (accepting pre-1.0 beta status as of December 2026), or track Linux Foundation AAIF's **OpenSandbox** for a vendor-neutral multi-runtime protocol.

For the underlying security threat model—and why execution sandboxes should pair with crash-proof orchestration—read [sandboxing AI-generated code](/guides/advanced/sandboxing-ai-generated-code) and [the best durable execution engines for AI agents](/guides/comparisons/best-durable-execution-engines-for-ai-agents-2026).
