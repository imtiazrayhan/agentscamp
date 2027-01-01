---
title: "Sandboxing AI-Generated Code: E2B vs Modal vs Daytona vs Vercel Sandbox"
description: "Where should agent-written code run? E2B vs Modal vs Daytona vs Vercel Sandbox compared on isolation, persistence, and cost, plus rules for safe execution."
seoTitle: "E2B vs Modal vs Daytona vs Vercel Sandbox: AI Agent Sandboxes Compared"
seoDescription: "Where should agent-written code run? E2B, Modal, Daytona, and Vercel Sandbox compared on isolation, persistence, and cost, plus rules for safe execution."
author: "Imtiaz Rayhan"
date: 2026-06-11
updated: 2027-01-01
reviewed: 2026-11-27
color: "green"
topics: ["ai-agents-systems", "ai-safety-security"]
audience: ["developers", "ai-engineers", "devops", "security"]
tags: ["sandboxing", "code-execution", "agents", "comparison", "security"]
featured: true
summary: "Give agent-written code a disposable sandbox and restrict outbound access before it runs. E2B, Vercel Sandbox and Daytona v2 on Linux use Firecracker microVMs. Modal uses gVisor or microVMs. All four allow outbound internet by default. On Daytona v2, the lifetime clock keeps ticking even while code runs."
keyTakeaways:
  - "Code a model wrote runs in isolation, with its own filesystem and network, never in your application's process or on your host."
  - "E2B, Vercel Sandbox and Daytona v2 on Linux give each sandbox its own kernel with Firecracker. Modal uses gVisor or microVMs."
  - "All four start with open outbound internet. Deny outbound traffic at creation and allow only the hostnames or IP ranges the job requires."
  - "E2B, Modal and Vercel Sandbox default to five minutes. Daytona v2 uses the project lifetime or five minutes, subject to the organization cap. An ephemeral sandbox is deleted at expiry even if a job is still running."
  - "Modal and Daytona document GPU sandboxes. Check availability before relying on Daytona v2 for GPUs or Windows."
  - "E2B has a maintained Apache-2.0 runtime for self-hosting. Daytona offers a managed control plane for your hardware and has archived its older AGPL-3.0 runtime."
faq:
  - q: "Why can't the agent just run code on my server?"
    a: "Because generated code is untrusted by definition. It is not necessarily malicious, but nobody reviewed it: it can read your environment variables, exhaust memory, or follow instructions injected through content the model read. A sandbox gives it a real computer with nothing of yours inside, disposable by design. This is least privilege applied to execution."
  - q: "Which sandbox platform should I pick?"
    a: "Pick E2B for a code interpreter with rich outputs or a maintained runtime you can self-host. Pick Modal if you already run GPU inference there. Consider Daytona v2 for Linux microVMs or macOS on dedicated Macs. Confirm Windows and GPU support for your deployment first. Pick Vercel Sandbox if your app deploys on Vercel and you want credentials brokered at the firewall."
  - q: "Do these sandboxes block network access by default?"
    a: "All four allow outbound internet by default. For an offline job, use allow_internet_access=False on E2B, block_network=True on Modal, network_policy with block_all set to True on Daytona v2, or the deny-all network policy on Vercel Sandbox. Daytona v2 closes inbound access until you expose a port."
  - q: "Is a domain allowlist enough to stop data exfiltration?"
    a: "It narrows the path but does not close it. E2B, Modal and Vercel Sandbox match HTTPS traffic on the TLS SNI hostname, and Modal's and Vercel's docs both warn that a client can send an allowlisted SNI with a different Host header (domain fronting) when two sites share a TLS endpoint. Allowlist narrow, single-purpose hostnames and keep secrets out of the sandbox."
  - q: "Do I need a sandbox for code the agent writes into my repo?"
    a: "That is a different threat. Repo code gets reviewed and tested before it runs with privileges. Sandboxes are for code that executes immediately inside the agent loop (analysis snippets, generated scripts, tool-built programs) where review before run is impossible by design."
related: ["tool:e2b", "tool:daytona", "tool:modal", "tool:vercel-sandbox", "guide:how-computer-use-agents-work", "glossary:guardrails", "glossary:agent-engineering", "guide:owasp-agentic-top-10"]
---

Generated code is **untrusted input that executes**. Give it a disposable computer and decide what it can contact before it runs. [E2B](/tools/e2b), [Modal](/tools/modal), [Daytona](/tools/daytona) and [Vercel Sandbox](/tools/vercel-sandbox) all allow outbound internet by default. Even a program with its own kernel can send your data to an outside server.

**January 1, 2027 update.** The Daytona column and Python example now cover v2, the default for new work. The previous container and idle-stop instructions described [Daytona v0](https://www.daytona.com/docs/migrate-from-v0). The other three columns reflect the November 2026 documentation review.

## Side by side

| | E2B | Modal Sandboxes | Daytona v2 | Vercel Sandbox |
| --- | --- | --- | --- | --- |
| Isolation | Firecracker microVM | gVisor or microVMs | Firecracker microVM on Linux, separate kernel per sandbox | Firecracker microVM |
| Guest OS | Linux | Linux | Linux and macOS. Check Windows availability | Linux (default image is Ubuntu-based with Node.js and Python) |
| SDKs | Python, JavaScript/TypeScript | Python, JavaScript, Go | Python, TypeScript, Go | JavaScript/TypeScript, Python, CLI |
| Default lifetime | 5-minute timeout | 5-minute timeout | Project lifetime or 5 minutes, subject to the organization cap | 5-minute timeout |
| Longest continuous run | 1 hour on Hobby, 24 hours on Pro; pausing resets the clock | 24 hours | 24 hours unless the organization or plan sets a different maximum | 45 minutes on Hobby, 24 hours on Pro |
| State between runs | Pause/resume with memory, snapshots, volumes | Filesystem snapshots, volumes | Ephemeral by default. Persistent Linux can keep disk on stop or RAM and disk on pause | Persistent by default (state saved on stop), snapshots, Drives |
| GPU | No, CPU-only | Yes | NVIDIA and AMD documented. Check v2 availability | Not documented |
| Outbound network default | Open | Open | Open | Open (`allow-all`) |
| Egress controls | On/off switch, CIDR and domain allow/deny lists | Block all, CIDR allowlist, domain allowlist | Block all, CIDR allowlist, domain allowlist | `deny-all`, domain and CIDR allow rules, credentials brokering |
| Self-host | Apache-2.0 runtime, actively developed | No | Enterprise BYOC with a managed control plane. Legacy core archived | No |
| Billing model | Per second of running sandbox | Per second, on max(requested, used) CPU and memory | Per second on the higher of guaranteed or used CPU and RAM, plus retained storage | Active CPU time plus provisioned memory |
| Free allowance | One-time credits on the Hobby plan | Monthly credits on the Starter plan | Up to $200 in one-time personal compute credits | Monthly Hobby allotment |

See the pricing notes for [E2B](/tools/e2b), [Modal](/tools/modal), [Daytona](/tools/daytona) and [Vercel Sandbox](/tools/vercel-sandbox).

## What the rows mean in practice

**Check which kernel runs the code.** E2B and Vercel Sandbox use Firecracker microVMs. Modal uses gVisor or microVMs. [Daytona v2 gives each sandbox its own kernel](https://www.daytona.com/docs/sandboxes#virtualization). Standard Linux runs on Firecracker with KVM. Daytona documents QEMU with KVM for Windows and GPU workloads, and Apple's Virtualization framework on dedicated Apple silicon for macOS. The [Windows](https://www.daytona.com/docs/windows-sandboxes) and [GPU](https://www.daytona.com/docs/gpu-sandboxes) pages still flag full v2 support as forthcoming.

**Measure time to the first result.** [Daytona advertises](https://www.daytona.com/docs/) Linux startup in under 90 ms. A [capacity queue](https://www.daytona.com/docs/lifecycle#capacity-queue) can delay a request. Time your actual image from the create call through the first successful command, including any wait for a host.

**Decide what should survive a stop.** E2B can pause a sandbox with its memory so running processes resume. Vercel Sandbox saves state when a sandbox stops and resumes it by default. Modal's route for work longer than 24 hours is a filesystem snapshot restored into a new sandbox.

On Daytona v2, a job that writes a report in minute four can lose the file in minute five. The [lifetime](https://www.daytona.com/docs/lifecycle#lifetime-timeout) counts wall-clock time even while the job is busy. An idle timer is a separate option. Copy the report out before expiry or choose [persistence](https://www.daytona.com/docs/persistence) at creation. On persistent Linux, stopping keeps files and pausing also preserves memory and processes. An attached volume prevents a Linux pause, so a scheduled pause falls back to a stop.

**Budget for waits.** Modal charges on the larger of what you requested and what you used, and bills sandboxes at its non-preemptible rate. [Daytona v2](https://www.daytona.com/docs/billing#sandbox-billing) applies the higher of the guarantee and usage separately to CPU and RAM each second. Pausing stops compute charges but retained storage still costs money. Vercel's Active CPU model favours agents that spend most of their time waiting on a model call. E2B's Pro plan raises limits without adding credits.

## A locked-down sandbox on each platform

Each example restricts outbound access to one placeholder host, `api.example.com`. For code that needs no network, leave the allowlist empty and deny all outbound traffic. Set a lifetime and release the sandbox on every exit path.

**E2B** (Python, `pip install e2b-code-interpreter`, key in `E2B_API_KEY`):

```python
from e2b_code_interpreter import Sandbox

sbx = Sandbox.create(
    timeout=120,  # seconds; the default is 5 minutes
    network={
        "allow_out": ["api.example.com"],
        "deny_out": lambda ctx: [ctx.all_traffic],
    },
)
try:
    execution = sbx.run_code("print(sum(range(10)))")
    print(execution.logs)
finally:
    sbx.kill()
```

Domain rules require denying all other traffic, and they filter HTTP on port 80 and TLS on port 443 only. When any domain is listed, E2B also allows the `8.8.8.8` nameserver so names resolve.

**Modal** (Python, `pip install modal`):

```python
import modal

app = modal.App.lookup("agent-sandbox", create_if_missing=True)
sb = modal.Sandbox.create(
    app=app,
    timeout=120,
    outbound_domain_allowlist=["api.example.com"],
)
p = sb.exec("python", "-c", "print(sum(range(10)))", timeout=10)
print(p.stdout.read())
sb.terminate()
```

Modal's domain allowlist is in beta as of November 2026 and covers TLS on port 443. For a hard block use `block_network=True`, or `outbound_cidr_allowlist` for IP ranges. DNS stays open unless all outbound traffic is blocked.

**Daytona v2** (Python). Install `pip install daytona==2.24.0` and set `DAYTONA_API_KEY` in the calling process. Keep that key outside the sandbox.

```python
from daytona import Daytona

with Daytona() as client:
    sandbox = client.v2.create(
        persistent=False,
        network_policy={"block_all": True, "allow_domains": ["api.example.com"]},
        lifecycle_policy={"timeout_seconds": 120, "on_timeout": "delete"},
    )
    try:
        if sandbox.state != "started":
            raise RuntimeError(f"Sandbox {sandbox.id} is {sandbox.state}")
        result = sandbox.run_code("print(sum(range(10)))", timeout=10)
        print(result.logs.stdout)
    finally:
        client.v2.delete(sandbox)
```

The [network policy](https://www.daytona.com/docs/network-limits#default-network-access) denies outbound traffic except to the named host. The command gets 10 seconds. The sandbox gets a separate 120-second lifetime in case the caller disappears. This example cancels a queued job. If you can wait for capacity, [wait for the same sandbox](https://www.daytona.com/docs/lifecycle#capacity-queue) before submitting more work.

A local check with CPython 3.12.14 and the [Daytona Python SDK](https://www.daytona.com/docs/python-sdk) 2.24.0 intercepted the HTTP requests and simulated the execution result. The create request specified a 120-second lifetime and one allowed domain. The client requested deletion in all three cases we simulated, including a successful run, an execution error and a queued response. Setting `timeout_seconds` to `0` raised `BadRequestError` before any request went out. This checks client behavior only. Hosted network enforcement and startup time were outside the test.

**Vercel Sandbox** (TypeScript, `@vercel/sandbox`):

```ts
import { Sandbox } from '@vercel/sandbox';

const sandbox = await Sandbox.create({
  networkPolicy: {
    allow: ['api.example.com'],
  },
});

// Later, once dependencies are installed, cut the network entirely:
await sandbox.update({ networkPolicy: 'deny-all' });
```

Policies can change at runtime without restarting the sandbox, which gives you a useful two-phase pattern: install packages with the network open, then switch to `deny-all` before the generated code touches user data.

## The rules that keep it safe

A sandbox contains the blast; configuration decides the radius.

1. **Restrict outbound access.** Deny all traffic first, then allow the specific hosts the task needs. All four platforms start with outbound internet open.
2. **No ambient secrets.** Never copy your environment into the sandbox. Prefer injection at the egress proxy, where the credential is added to outbound requests and never enters the sandbox: Vercel Sandbox calls this credentials brokering, E2B has stored secrets referenced from network rules, and Modal has secret injection (beta as of November 2026).
3. **Budget everything.** Set the timeout explicitly, cap CPU and memory, and limit agent steps. A runaway loop then costs a bounded amount.
4. **Treat outputs as untrusted too.** Results feed back into the model, and [prompt injection](/glossary/prompt-injection) can ride a return value or a file the code downloaded.
5. **Log execution.** Record what ran, what it wrote and which hosts it contacted. That is your audit trail when something odd happens.
6. **Clean up in `finally`.** Terminate disposable sandboxes when the job ends. On Daytona v2, call `client.v2.delete(sandbox)`. Stopping a persistent sandbox keeps its disk and can leave a storage bill.

This is [guardrails](/glossary/guardrails) discipline applied to the execution layer, and it covers the unexpected-code-execution entry on the [OWASP agentic top 10](/guides/ai-safety/owasp-agentic-top-10).

## Where each one loses

- **E2B**: no GPUs, and the Hobby plan caps a continuous run at one hour. Domain filtering does not cover UDP protocols such as QUIC.
- **Modal**: no self-host option, sandboxes are billed above its base compute rate, and the domain allowlist is still beta as of November 2026.
- **Daytona v2** deletes ephemeral work at expiry. You must choose persistence up front, and the [archived AGPL runtime](https://github.com/daytonaio/daytona) predates v2. [Bring Your Own Compute](https://www.daytona.com/docs/bring-your-own-compute) keeps Daytona's control plane.
- **Vercel Sandbox**: no documented GPU option, tied to a Vercel account and its plan limits, and the Hobby plan stops creating sandboxes once the monthly allotment is used.

## How to choose

If you need a separate Linux kernel by default, shortlist E2B, Daytona v2 and Vercel Sandbox. Choose E2B if you also need a maintained runtime to self-host. Vercel Sandbox shares auth and billing with an app already on Vercel. For GPU work, compare Modal with the Daytona hardware available to your organization.

For a data-analysis tool that returns charts, start with E2B's code-interpreter SDK. For [computer-use](/glossary/computer-use) agents, E2B has Linux desktop sandboxes and Daytona offers dedicated Macs. Confirm Windows support before committing to a Daytona v2 workflow. Compare idle costs, hardware and pause behavior across [ten AI agent sandboxes](/guides/comparisons/best-ai-agent-sandboxes-2026).
