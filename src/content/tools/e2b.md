---
name: "E2B"
description: "Open-source Firecracker-microVM sandboxes where AI agents safely run untrusted code — stateful interpreters, full Linux, pause/resume, desktop VMs."
date: 2026-06-11
updated: 2026-11-30
reviewed: 2026-11-30
url: "https://e2b.dev"
pricing: "freemium"
category: "platform"
repo: "https://github.com/e2b-dev/E2B"
license: "Apache-2.0"
os: ["Web"]
color: "orange"
topics: ["ai-agents-systems"]
audience: ["ai-engineers", "devops"]
tags: ["sandbox", "code-execution", "agents", "firecracker"]
featured: false
alternativeTo: ["daytona", "modal", "vercel-sandbox", "browserbase"]
sameAs:
  - "https://github.com/e2b-dev/E2B"
  - "https://docs.e2b.dev/"
  - "https://github.com/e2b-dev/runtime"
related: ["guide:sandboxing-ai-generated-code", "tool:daytona", "tool:modal", "tool:vercel-sandbox", "glossary:computer-use", "glossary:agent-engineering"]
summary: "E2B is the category-defining agent sandbox: Firecracker microVMs your agent spins up to run untrusted code — stateful interpreters, full Linux, snapshots/live forking, pause/resume, and a Desktop Sandbox for computer-use agents. SDKs and the production runtime (e2b-dev/runtime) are Apache-2.0; hosted cloud is freemium with per-second billing."
faq:
  - q: "What is E2B used for?"
    a: "Giving agents a safe computer. The canonical case is the code interpreter: the LLM writes Python, E2B executes it in an isolated microVM and returns results (including charts), so generated code never touches your infrastructure. Beyond that: full Linux terminals for agent workflows, data analysis over uploaded files, and cloud desktops for computer-use agents."
  - q: "Is E2B open source?"
    a: "Genuinely, by sandbox-category standards: the SDKs AND the production cloud runtime (e2b-dev/runtime, renamed from e2b-dev/infra, including single-machine Embed mode) are Apache-2.0, so self-hosting the real stack is possible. Plans as of November 2026 from e2b.dev/pricing: Hobby has no plan fee and a one-time $100 in usage credits (10 concurrent), Pro is $150/month plus usage (100 concurrent, expandable via +$500/mo per +500 slots), and Enterprise starts at a $2,000/month commit (500 concurrent included). Compute meters per second at $0.000014 per vCPU-second and $0.0000045 per GiB-second."
  - q: "How do sessions and persistence work?"
    a: "Sandboxes are stateful while running (Hobby caps continuous sessions at 1 hour, Pro at 24), pause/resume (with optional autoResume) preserves filesystem and memory indefinitely by default, and snapshots, live sandbox forking (up to 100 clones), and persistent volumes cover branching and durable state. Three SDK packages cover the stack: base e2b, e2b-code-interpreter, and e2b-desktop."
---

E2B named the category: when agents started writing code that *had to run somewhere*, "somewhere" needed to be disposable, isolated, and fast. E2B's answer — Firecracker microVMs behind a two-line SDK — became the default pattern, with Perplexity, Hugging Face, and Groq among the users its Series A announced.

## Highlights

- **Code-interpreter sandboxes** — run LLM-generated Python, JavaScript/TypeScript, R, Java, and Bash out of the box (custom templates for other runtimes) with rich outputs including charts; `e2b-code-interpreter` makes it `Sandbox.create()` + `run_code(...)`.
- **A full Linux VM per sandbox** — terminal, package installation, filesystem, WebSocket SSH, persistent volumes, and internet: agent workflows that need a real computer, not just an `eval()`.
- **Snapshots, live forking & pause/resume** — full filesystem and memory state preserved indefinitely on pause (with `onTimeout: "pause"` + `autoResume: true`), plus point-in-time snapshots and live sandbox forking (up to 100 clones per request).
- **Desktop Sandbox** — cloud Linux desktops with a GUI via `e2b-desktop` / `@e2b/desktop`, purpose-built for [computer-use agents](/glossary/computer-use).
- **Open runtime** — SDKs and the production stack (`e2b-dev/runtime`, renamed from `e2b-dev/infra`) are Apache-2.0, supporting cloud Terraform deploys and single-machine Linux `Embed` mode.
- **Per-second economics** — pay for CPU/RAM by the second; a free Hobby tier (with one-time credits) covers development.

## In an AI-assisted workflow

```bash
pip install e2b-code-interpreter   # or: npm i @e2b/code-interpreter
# export E2B_API_KEY=...
# sbx = Sandbox.create(); sbx.run_code("import pandas as pd; ...")
```

The integration point is the agent's "execute code" tool: generated code goes to the sandbox, stdout/results come back as observations — the [agent loop](/glossary/ai-agent) with the dangerous part outsourced.

> [!NOTE]
> Three SDK packages cover the stack: `e2b` is the base sandbox SDK, `e2b-code-interpreter` adds the `run_code` conveniences most agent builders want, and `e2b-desktop` (`@e2b/desktop`) drives GUI desktops. (And the GitHub repo is uppercase `E2B`; packages are lowercase.)

## Good to know

$21M Series A led by Insight Partners (July 2025), with 3B+ sandboxes started (as of November 2026). Hobby sessions cap at one hour (10 GiB disk) and Pro at 24 hours (20 GiB disk; pause/resume to go longer); sandboxes are Linux-only including desktops. Plan fees, as of November 2026 from `e2b.dev/pricing`: Hobby $0 with a one-time $100 in usage credits (10 concurrent; some accounts require a $5 card verification credited to usage), Pro $150/month plus per-second usage (100 concurrent, expandable by +500 slots for +$500/mo), and Enterprise from a **$2,000/month** commit (500 concurrent included). How it compares to [Daytona](/tools/daytona)'s multi-OS speed play, [Modal](/tools/modal)'s broader compute platform, and [Vercel Sandbox](/tools/vercel-sandbox)'s ecosystem integration: [Sandboxing AI-Generated Code](/guides/advanced/sandboxing-ai-generated-code). For side-by-side switching trade-offs, browse [E2B alternatives](/tools/e2b/alternatives).
