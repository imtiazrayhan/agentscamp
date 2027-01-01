---
name: "Daytona"
description: "Daytona v2 runs agent code in hardware-isolated VMs. See Linux Firecracker defaults, persistence, network policy, SDK setup and a worked hourly cost."
date: 2026-06-11
updated: 2027-01-01
reviewed: 2027-01-01
url: "https://www.daytona.com"
pricing: "freemium"
category: "platform"
repo: "https://github.com/daytona/clients"
license: "Apache-2.0 (SDKs)"
os: ["Web"]
color: "green"
topics: ["ai-agents-systems"]
audience: ["ai-engineers", "devops"]
tags: ["sandbox", "code-execution", "agents", "infrastructure"]
featured: false
alternativeTo: ["e2b", "modal", "vercel-sandbox"]
sameAs:
  - "https://github.com/daytona/clients"
  - "https://www.daytona.com/docs/"
  - "https://app.daytona.com"
related: ["guide:sandboxing-ai-generated-code", "guide:best-ai-agent-sandboxes-2026", "tool:e2b", "tool:modal", "tool:vercel-sandbox", "glossary:computer-use"]
summary: "Daytona v2 runs agent code in hardware-isolated virtual machines. Standard Linux sandboxes use Firecracker and disappear at timeout by default. Choose persistence at creation to keep files across stops or resume a process after a pause. Even an idle Linux VM incurs CPU and memory charges while it runs."
faq:
  - q: "Does Daytona use containers or virtual machines?"
    a: "The old Linux container default described Daytona v0. Each v2 sandbox has its own kernel. Standard Linux uses Firecracker, macOS uses Apple's Virtualization framework, and Daytona documents QEMU for Windows and GPU guests. Its Windows and GPU docs still flag full v2 support as forthcoming."
  - q: "What makes Daytona different from E2B?"
    a: "Both use Firecracker for Linux. Daytona also lets you reserve a dedicated Mac for macOS jobs. Its Bring Your Own Compute option connects your hardware to a managed control plane. E2B is the stronger fit if you need a maintained open-source runtime you can operate yourself."
  - q: "How much does an idle Daytona Linux sandbox cost?"
    a: "At the January 1, 2027 on-demand AMD Zen 3 rate, the default guarantees of half a CPU core and 1 GiB of RAM work out to $0.0667 per running hour. Usage above either guarantee costs more. Pausing stops compute charges, while retained disk data and saved memory still incur storage charges."
---

Daytona gives an agent a virtual machine for a task. A one-off test run can throw the machine away as soon as the agent collects the log. A notebook that has to resume with a model already loaded needs a different setup. **Choose persistence when you create the sandbox.** You cannot switch it on later.

## Highlights

- **Isolation.** [Daytona v2](https://www.daytona.com/docs/sandboxes#virtualization) gives each sandbox its own kernel. Standard Linux runs on Firecracker with KVM. The shared-kernel container default belonged to v0.
- **State.** A [persistent Linux sandbox](https://www.daytona.com/docs/persistence) keeps files across stops. A pause also saves live processes and RAM. An attached volume prevents a Linux pause. If the timeout action is pause, the sandbox stops instead and loses in-memory state.
- **Hardware.** macOS runs under Apple's Virtualization framework on dedicated Apple silicon. [Reserve a whole Mac](https://www.daytona.com/docs/macos-sandboxes/reservations) for 24 hours or 30 days. Daytona documents QEMU with KVM for [Windows](https://www.daytona.com/docs/windows-sandboxes) and [GPU sandboxes](https://www.daytona.com/docs/gpu-sandboxes). Both pages say full v2 support is still coming, so confirm availability for your project.
- **Deployment.** Use Daytona Cloud or connect your own runners to Daytona's control plane through [Enterprise Bring Your Own Compute](https://www.daytona.com/docs/bring-your-own-compute). The [Apache-2.0 clients](https://github.com/daytona/clients) cover Python, TypeScript and Go. The [archived AGPL-3.0 core](https://github.com/daytonaio/daytona) is a legacy release.

## In an AI-assisted workflow

For a Python agent running tests on generated code, keep `DAYTONA_API_KEY` in the calling process. Install the [Python SDK](https://www.daytona.com/docs/python-sdk) on Python 3.10 or later.

```bash
python -m pip install "daytona>=2,<3"
```

1. Create a client with `from daytona import Daytona` and `with Daytona() as client:`, then call `client.v2.create()` for new work. Set `network_policy={"block_all": True}` for offline tests. [Outbound internet is open by default](https://www.daytona.com/docs/network-limits#default-network-access), while inbound access stays closed until you expose a port.
2. Give the job an explicit [lifetime](https://www.daytona.com/docs/lifecycle#lifetime-timeout). The project default applies if set, otherwise the fallback is 300 seconds, subject to the organization limit. A busy test suite can still hit that deadline. Check for the `started` state before running the tests.
3. Copy the test log out and call `client.v2.delete(sandbox)` in `finally`. The [Python example in our sandboxing guide](/guides/advanced/sandboxing-ai-generated-code) handles a queued response and limits outbound access to one host.

If an older integration calls `.v0.create()`, follow the [migration guide](https://www.daytona.com/docs/migrate-from-v0). Archived v0 sandboxes need individual imports. The old auto-archive and delete-after-stop timers do not carry over.

## What a running Linux sandbox costs

Daytona [meters CPU and RAM separately each second](https://www.daytona.com/docs/billing#sandbox-billing). For each resource you pay for the higher of the guarantee and actual use. The default Linux guarantees are [0.5 CPU cores](https://www.daytona.com/docs/linux-sandboxes/cpu-cores) and [1 GiB of RAM](https://www.daytona.com/docs/linux-sandboxes/memory).

Select **On-demand** on [Daytona's pricing page](https://www.daytona.com/pricing). As of January 1, 2027, the listed AMD Zen 3 rates give a minimum cost per running hour of `0.5 × $0.101 + 1 × $0.0162 = $0.0667`. A thousand 45-second waits at those guarantees add up to 12.5 running hours, or about **$0.83**. Using more CPU or memory increases that bill.

Ephemeral SSD is free. Pausing or stopping ends compute charges. Persistent disk data beyond the base image and memory saved on pause cost $0.000108 per GiB-hour. A personal organization can get $100 in compute credits for verifying an email and another $100 for adding a card. Free credits exclude GPUs and GPU reservations.

Compare [Daytona alternatives](/tools/daytona/alternatives) or see how [ten sandbox providers bill for idle time](/guides/comparisons/best-ai-agent-sandboxes-2026).
