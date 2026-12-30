---
title: "Cline vs Kilo Code vs Roo Code (2027): Replit Buyout, Pricing & Which to Use"
description: "For 2027 (checked Dec 30, 2026): Roo is archived, Replit bought Cline (ClinePass ends Jan 15, 2027), and Anaconda owns Kilo Code. Compare BYOK & Pass math."
seoTitle: "Cline vs Kilo Code vs Roo Code (2027): Replit Deal & Cost Math"
seoDescription: "Cline vs Kilo Code for 2027 (checked Dec 30, 2026): ClinePass ends Jan 15, 2027 after Replit's deal, Anaconda's Kilo v7.11, Roo archived & BYOK cost math."
author: "Imtiaz Rayhan"
date: "2026-09-11"
updated: "2026-12-30"
reviewed: "2026-12-30"
depth: "cornerstone"
color: "green"
topics: ["coding-languages", "ai-agents-systems"]
audience: ["developers"]
tags: ["comparison", "versus", "vscode", "open-source", "coding-agents", "migration"]
keywords: ["cline vs kilo code vs roo code", "cline vs kilo code 2027", "kilo code vs cline", "cline vs kilo code", "cline replit acquisition", "clinepass shutdown", "roo code alternative", "kilo pass pricing"]
summary: "Updated Dec 30, 2026 for 2027: Roo Code shut down May 15, 2026, leaving Cline (acquired by Replit Dec 16, 2026; ClinePass and hosted credits end Jan 15, 2027) and Kilo Code (Anaconda-owned, v7.11.3, MIT). Pick Cline for a calm Apache-2.0 Plan/Act BYOK loop; pick Kilo Code for in-editor subagents, 0% Gateway fees, Kilo Pass, or Roo migration."
keyTakeaways:
  - "Roo Code shut down on May 15, 2026 (repo archived at v3.54.0) and Continue went read-only after Cursor acquired it in June 2026, leaving Cline and Kilo Code as the two active open-source VS Code coding agents."
  - "Replit acquired Cline on December 16, 2026: the core VS Code extension, CLI, Desktop app, and SDK remain Apache-2.0, but new Cline accounts, ClinePass ($9.99/mo), and hosted credit top-ups closed immediately, existing hosted credits and ClinePass stop working January 15, 2027, and hosted account data is deleted by February 12, 2027."
  - "Anaconda acquired Kilo Code on July 15, 2026, and Kilo v7 rebuilt on the OpenCode server under MIT—delivering in-editor subagents, Agent Manager git worktrees, inline autocomplete, and late-2026 Enterprise SSO and org shell-validation controls."
  - "Kilo's December 2026 gateway and team billing docs state it is not currently charging its historical 5% payment-processing fee on credit purchases or Kilo Pass ($1 purchased equals $1 usage), reversing the old BYOK-vs-Gateway fee penalty."
  - "At steady full utilization ($278.60/mo raw spend), Kilo Pass Expert ($199/mo with 40% steady-state monthly bonus) saves $79.60/mo (-28.6%) versus direct BYOK—but in a light $60/mo sprint it still bills $199/mo upfront (+$139 over BYOK) while leaving monthly-expiring bonus credits unused."
  - "For teams, Kilo Teams costs $15/seat/month billed annually ($18/seat/month monthly) with zero bundled credits: a 5-seat team spending $150/seat on inference plus 10 Standard Cloud Agent hours and 4 Code Review hours per seat totals $891.60/mo versus $750.00/mo on self-managed Cline BYOK (+18.9%)."
faq:
  - q: "What happened to Cline and ClinePass after Replit acquired Cline?"
    a: "Replit announced its acquisition of Cline on December 16, 2026. The core Cline extension, CLI, Desktop app, and SDK stay open source under Apache-2.0, and local task history and settings remain on disk. However, new Cline accounts, ClinePass ($9.99/month), credit purchases, and auto-renewals closed December 16, 2026; existing Cline credits, ClinePass subscriptions, and Teams plans stop working January 15, 2027; and hosted account data is scheduled for deletion by February 12, 2027. Users keep running Cline by switching to BYOK keys, OpenRouter, Vercel AI Gateway, or local Ollama/LM Studio models."
  - q: "Is Roo Code still maintained, and what is the fastest replacement?"
    a: "No. Roo Code shut down on May 15, 2026, and its GitHub repository is archived at v3.54.0. Its README points remaining users to ZooCode (a community fork) and upstream to Cline. For developers who relied on Roo's multi-mode workflow, Kilo Code is the fastest hop because it publishes a 1:1 file migration guide mapping custom modes, .roorules, and MCP configs into AGENTS.md and .kilo/ files."
  - q: "Does Kilo Gateway still charge a 5% credit-purchase processing fee?"
    a: "No, not currently. Older 2026 reviews quote a 5% Stripe processing fee on Kilo credit purchases and Kilo Pass subscriptions, but Kilo's December 2026 billing documentation states Kilo is not currently charging a payment-processing fee on credit purchases, auto top-ups, or Kilo Pass ($1 purchased funds $1 of usage, with 0% token markup). Historical purchases made while the 5% fee applied retain that charge."
  - q: "When does Kilo Pass actually save money over direct BYOK?"
    a: "Kilo Pass ($19 Starter, $49 Pro, $199 Expert) only saves money when your steady monthly model spend clears your tier's paid base so you actually consume the monthly-expiring bonus credits (ramping from 10% in Month 1 to 40% steady-state monthly, or 50% on annual plans). At $278.60/month steady spend, Expert ($199/mo at 40% bonus) cuts your bill by 28.6% (-$79.60/mo). If your spend swings wildly and drops to $60/month, direct BYOK in Cline or Kilo avoids paying $199 upfront (+$139 cash tied up in 1-year rollover credits) and losing unused monthly-expiring bonus value."
  - q: "Why doesn't Cline run subagents inside VS Code?"
    a: "Per Cline's subagents documentation, Subagents run in Cline CLI and Cline Desktop rather than inside the VS Code or JetBrains extensions (and Cline's multi-agent Agent Teams run in CLI, SDK, and Kanban rather than the IDE extensions). In VS Code, Cline keeps a single-thread Plan and Act approval loop. If you want parallel subagents and isolated git worktrees inside VS Code, Kilo Code's Agent Manager is the better fit."
  - q: "What should Continue users switch to?"
    a: "Cursor acquired Continue in June 2026, ended recurring billing, deleted hosted user data, and set the repository read-only after v2.0.0 on June 19, 2026. If you want an active open-source VS Code agent with inline autocomplete plus BYOK or local models, Kilo Code is the closest match; Cline covers the BYOK and local agent loop without inline autocomplete."
sources:
  - title: "Replit Acquires Cline to Accelerate Enterprise AI Software Development"
    url: "https://replit.com/news/replit-acquires-cline"
    publisher: "Replit"
  - title: "Cline is joining Replit"
    url: "https://docs.cline.bot/joining-replit"
    publisher: "Cline"
  - title: "Cline Subagents documentation"
    url: "https://docs.cline.bot/features/subagents"
    publisher: "Cline"
  - title: "Cline repository"
    url: "https://github.com/cline/cline"
    publisher: "Cline"
  - title: "AI on Your Own Terms: Anaconda Acquires Kilo Code"
    url: "https://www.anaconda.com/blog/anaconda-acquires-kilo-code"
    publisher: "Anaconda"
  - title: "Kilo pricing"
    url: "https://kilo.ai/pricing"
    publisher: "Kilo Code"
  - title: "Kilo AI Gateway Usage & Billing"
    url: "https://kilo.ai/docs/gateway/usage-and-billing"
    publisher: "Kilo Code"
  - title: "Kilo for Teams Billing"
    url: "https://kilo.ai/docs/collaborate/teams/billing"
    publisher: "Kilo Code"
  - title: "Kilo Code repository"
    url: "https://github.com/Kilo-Org/kilocode"
    publisher: "Kilo Code"
  - title: "Kilo Code legacy repository end-of-life notice"
    url: "https://github.com/Kilo-Org/kilocode-legacy"
    publisher: "Kilo Code"
  - title: "Roo Code to Kilo Code migration guide"
    url: "https://kilo.ai/articles/roo-to-kilo-migration-guide"
    publisher: "Kilo Code"
  - title: "The new Kilo for VS Code is live"
    url: "https://blog.kilo.ai/p/new-kilo-for-vs-code-is-live"
    publisher: "Kilo Code"
  - title: "Orchestrator mode (deprecated)"
    url: "https://kilo.ai/docs/code-with-ai/agents/orchestrator-mode"
    publisher: "Kilo Code"
  - title: "Kilo Code checkpoints"
    url: "https://kilo.ai/docs/code-with-ai/features/checkpoints"
    publisher: "Kilo Code"
  - title: "Roo Code repository and shutdown notice"
    url: "https://github.com/RooCodeInc/Roo-Code"
    publisher: "Roo Code"
  - title: "Continue has joined Cursor"
    url: "https://continue.dev/"
    publisher: "Continue"
  - title: "Continue repository"
    url: "https://github.com/continuedev/continue"
    publisher: "Continue"
  - title: "Use your own language model key in VS Code"
    url: "https://code.visualstudio.com/blogs/2026/06/18/byok-vscode"
    publisher: "Visual Studio Code"
related: ["tool:cline", "tool:kilo-code", "tool:roo-code", "tool:continue", "tool:github-copilot", "tool:claude-code", "tool:opencode", "guide:ai-coding-agents-cli-2026", "guide:coding-agent-cost-budget-retries-caching", "guide:codex-cli-vs-opencode-vs-gemini-cli"]
---

If you are picking an open-source VS Code coding extension for **2027** (checked **December 30, 2026**), one of the original trio is gone and the other two changed owners during 2026. **[Roo Code](/tools/roo-code) shut down on May 15, 2026**, archiving its repository at `v3.54.0`. **[Kilo Code](/tools/kilo-code) was acquired by Anaconda on July 15, 2026** after rebuilding its v7 engine on [OpenCode](/tools/opencode) under MIT. And on **December 16, 2026, Replit acquired [Cline](/tools/cline)**—keeping the core extension, CLI, Desktop app, and SDK open source under Apache-2.0, while closing new Cline accounts and shutting down ClinePass and Cline hosted credits in just over two weeks on **January 15, 2027** (with hosted account data deleted by February 12, 2027).

That reshapes the engineering call cleanly. **Pick Cline** if you want a calmer, Apache-2.0 Plan/Act approval loop running strictly on your own API keys, OpenRouter, Vercel AI Gateway, or local Ollama/LM Studio models with zero hosted vendor account in the middle. **Pick Kilo Code** if you want parallel subagents and isolated git worktrees directly inside VS Code, inline autocomplete, a 1:1 Roo Code migration path, a hosted 500+ model gateway with Kilo Pass credit discounts, centralized Teams billing and shared BYOK, or Enterprise SSO and organizational policy controls.

In an illustrative solo heavy-coding workload of $278.60/month in raw model spend at December 2026 published Kilo rates with zero payment-processing fee and a 40% steady-state monthly Kilo Pass bonus, our deterministic calculation outputs kilo_pass (expert): $199.00/mo vs $278.60 (-$79.60, -28.6%). Changing the workload to a five-developer team on Kilo Teams ($15/seat/month billed annually, with zero bundled credits) spending $150/seat/month on raw inference plus 10 Standard Cloud Agent hours and 4 Code Review hours per seat reverses the cost gap to kilo_teams (5 seats): $891.60/mo vs $750.00 (+$141.60, +18.9%).

These deterministic offline calculations model December 2026 published platform, Kilo Pass, and cloud-compute rate cards under stated monthly inference and hour assumptions and cannot establish live model patch quality, token consumption per repository task, or actual vendor invoices.

## What changed in 2026: two acquisitions and one shutdown

Most comparison threads written earlier in 2026 treat Cline, Roo Code, and Kilo Code as three closely related forks of the same VS Code extension. By late December 2026, that mental model will steer you into dead config paths and retired billing plans. Three corporate milestones split the trio completely:

- **Roo Code shut down (May 15, 2026):** Per the [Roo Code repository shutdown notice](https://github.com/RooCodeInc/Roo-Code), maintainers ended the extension at `v3.54.0`, archived the repository, and pointed remaining users to ZooCode (a community fork) or back upstream to Cline. `roocode.com` now redirects to `roomote.dev`.
- **Anaconda acquired Kilo Code (July 15, 2026):** Months after Kilo threw away its Roo-derived fork in April 2026 and rebuilt v7 on the [OpenCode](/tools/opencode) server (with the [legacy repository](https://github.com/Kilo-Org/kilocode-legacy) hitting end of life July 31, 2026), [Anaconda announced its acquisition of Kilo Code](https://www.anaconda.com/blog/anaconda-acquires-kilo-code). Anaconda positioned Kilo—then reporting over 3 million developers and nearly 10 trillion tokens a month—as the developer-facing IDE and CLI layer tied into Anaconda's enterprise governance, security, and local model ecosystem.
- **Replit acquired Cline (December 16, 2026):** [Replit announced its acquisition of Cline](https://replit.com/news/replit-acquires-cline) on December 16, 2026. According to Cline's official [transition notice](https://docs.cline.bot/joining-replit), the open-source [Cline repository](https://github.com/cline/cline) remains Apache-2.0, while standalone Cline Cloud tasks ended immediately on December 16 and existing Cline hosted accounts, hosted credits, ClinePass (`$9.99/month`), and Cline Teams access wind down on a 30-day clock ending **January 15, 2027**.

Understanding this split prevents two expensive mistakes. First, do not build a new team onboarding doc around ClinePass or Cline hosted credits—neither accepts new sign-ups and both stop functioning on January 15, 2027. Second, stop reading 2025 comparisons that describe Kilo Code as "Roo with extra buttons": comparing Cline and Kilo today means comparing **Cline's Apache-2.0 SDK and Plan/Act BYOK runtime** against **Anaconda-backed Kilo's MIT OpenCode multi-agent platform**.

## Live repo pulse, release cadence, and adoption

Install counts tell you who arrived early; commit velocity and release structure show how each extension behaves when VS Code updates on a Monday morning. The table below updates the GitHub repository metrics via the live GitHub API on **December 30, 2026** alongside the preserved December 15 30-day commit window and November 30, 2026 Marketplace baselines.

*Table 1: Repository activity (checked Dec 30, 2026), 30-day commit pulse (Dec 15, 2026), and Marketplace installs (Nov 30, 2026) across Cline, Kilo Code, and archived Roo Code entering 2027.*

| Metric | [Cline](/tools/cline) | [Kilo Code](/tools/kilo-code) | [Roo Code](/tools/roo-code) |
| --- | --- | --- | --- |
| Status (Dec 30, 2026) | Active (Replit) | Active (Anaconda) | Shut down May 2026 |
| Latest release (Dec 30) | `v4.1.30` (Dec 16) | `v7.11.3` (Dec 23); JB `v7.2.1` (Dec 28) | `v3.54.0` (final) |
| 30d commits (Dec 15) | 44 | 100+ | 0 (archived) |
| Stars / forks (Dec 30) | 72.4k / 8.3k | 28.4k / 3.5k | 24.2k / 3.4k |
| Open issues (Dec 15) | 1,902 | 1,119 | 1,024 (frozen) |
| Core license | Apache-2.0* | MIT (clients)** | Apache-2.0 |
| VS Code installs | ~6.09M | ~1.78M *(incl. old)* | ~2.12M *(frozen)* |
| Open VSX downloads | ~7.57M | ~4.89M | ~2.07M *(frozen)* |

*\*Cline's VS Code extension, CLI (`cline@3.0.76`, 2.31 MB unpacked, 5 deps as of Dec 15), Desktop app, and `@cline/sdk` are Apache-2.0; its JetBrains plugin is closed source. \*\*Kilo's VS Code, JetBrains, and CLI clients (`@kilocode/cli`, 21.3 KB wrapper, 0 deps as of Dec 15) are MIT-licensed; its gateway and cloud backend are source-available under a separate non-MIT license (not open source).*

That 30-day commit contrast (**44 commits on Cline versus 100+ on Kilo Code**, with Kilo moving rapidly from `v7.9.0` on December 15 through `v7.10.0` and `v7.11.3` later in December) reflects a real operational difference. Kilo ships aggressively across its extension, CLI, Desktop, and enterprise auth layers, which brings new surfaces faster but makes older troubleshooting posts stale quickly. Cline moves at a steadier pace across its extension and SDK, with late-December `v4.1.x` releases focusing on refreshed model catalogs, Anthropic/Bedrock prompt-cache fixes, and a dedicated **Local Models** settings tab that checks local hardware specs for Ollama and LM Studio fits.

## Architecture and surface trade-offs inside VS Code and the CLI

Both tools speak the [Model Context Protocol](/glossary/model-context-protocol), so MCP servers you wire up for Postgres, GitHub, Sentry, or docs work across either agent. Where they diverge sharply is how they structure autonomy inside your editor.

*Table 2: Architectural, surface, and billing capabilities verified against Cline and Kilo Code documentation as of December 30, 2026 (entering 2027).*

| Dimension | Cline | Kilo Code | Roo Code *(May 2026)* |
| --- | --- | --- | --- |
| Workflow model | Plan and Act | Code, Plan, Ask, Debug | Code, Architect, Ask |
| Subagents | CLI & Desktop only | In-editor + worktrees | Orchestrator |
| Checkpoints | Workspace snapshots | Snapshot Git repo | Shadow checkpoints |
| Project rules | `.clinerules` + Skills | `AGENTS.md`, `.kilo/` | `.roorules`, `.roo/` |
| Inline autocomplete | No | Yes | No |
| Surfaces | VS Code, JB*, CLI, Desk | VS Code, JB, CLI, Mob | VS Code only |
| Hosted billing | Ending Jan 15, 2027 | Gateway + Pass + Teams | BYOK only |

*\*Cline's JetBrains plugin is closed source; check transition notices for enterprise JetBrains seats after Replit's acquisition.*

### Cline's strength and its VS Code surface split

Cline's core discipline is **Plan and Act**. In Plan mode, the agent reads files and lays out a change plan without touching the workspace; only when you switch to Act does it edit files or invoke shell commands, with command auto-approval **off by default**. On unfamiliar repositories or database migrations, that explicit gate stops an overeager edit loop from running destructive scripts before you read the diff.

The catch that surprises developers moving from terminal agents or Roo Code is Cline's **surface boundary**. Per [Cline's subagents documentation](https://docs.cline.bot/features/subagents), parallel **Subagents** (stateless context-quarantined explorers) run in **Cline CLI and Cline Desktop**, not inside the VS Code or JetBrains extensions (and Cline's multi-agent **Agent Teams** target CLI, SDK, and Kanban rather than the IDE extensions). Inside VS Code, Cline remains a single-thread Plan/Act loop. If you want parallel tasks without leaving VS Code, you either open a terminal pane running `cline` alongside the editor or choose Kilo Code.

### Kilo Code's OpenCode v7 rebuild and parallel worktrees

In [launching the new Kilo for VS Code](https://blog.kilo.ai/p/new-kilo-for-vs-code-is-live), Kilo replaced Roo's legacy core with the [OpenCode](/tools/opencode) server and deprecated legacy [Orchestrator mode](https://kilo.ai/docs/code-with-ai/agents/orchestrator-mode). Built-in agents (`Code`, `Plan`, `Ask`, `Debug`, plus custom `.kilo/agents/*.md` files) now invoke subagents directly when a task warrants delegation.

Inside VS Code, Kilo's standout differentiator is **Agent Manager**, which spawns parallel agents in isolated git worktrees with inline diff review and side-by-side multi-model runs on the same prompt. Layer on built-in inline autocomplete, granular per-tool permissions (`Allow`, `Ask`, `Deny`), `kilo run --auto` for headless CI, native `AGENTS.md` loading, and a mobile companion app for checking Cloud Agents, and Kilo puts far more multi-agent tooling inside the IDE than Cline does today.

## Cline after the Replit acquisition: deadlines and provider exit

If you already run Cline—or are considering installing it this week—act on the exact dates in Cline's [joining Replit notice](https://docs.cline.bot/joining-replit) rather than relying on outdated pricing pages:

1. **December 16, 2026 (already in effect):** New Cline account registrations, new ClinePass (`$9.99/month`) subscriptions, credit top-ups, auto-renewals, and standalone Cline Cloud tasks closed immediately (existing Cloud sessions no longer appear in the apps). Active ClinePass users were offered a one-month free Replit Core coupon, and active Cline Teams purchases are automatically refunded while remaining usable through January 15.
2. **January 15, 2027 (hard service cutoff):** Remaining Cline hosted credits, active ClinePass subscriptions, and standalone Cline Teams plans stop working and disappear from the app's provider list. Account sign-ins, dashboards, and hosted Desktop connectors (such as Gmail) disconnect.
3. **By February 12, 2027 (data deletion):** Hosted user account data is permanently deleted per Cline's privacy notice (except where retention is legally, regulatory, tax, accounting, or security required). Enterprise accounts are contacted separately for transition planning.

One detail prevents unnecessary panic during migration: **your local extension and CLI data stays on your machine.** Task history, `.clinerules`, MCP configs, and local settings are untouched by the hosted account shutdown.

### Recovery checklist before January 15, 2027

If your Cline setup still points at the Cline provider or ClinePass, do four concrete checks before January 15:

- **Burn or request refunds on unused balances.** Use remaining Cline credits before January 15, or submit a request via the official refund portal (`app.cline.bot/refund-request`) linked from your Cline dashboard (Cline's transition docs advise using that portal rather than emailing support because email response times are delayed).
- **Swap the API provider in Settings.** Cline's transition guide explicitly lists direct provider keys (Anthropic, OpenAI, Google, AWS Bedrock, GCP Vertex), **OpenRouter**, **Vercel AI Gateway**, or local models via **Ollama** and **LM Studio** (now aided by Cline's Local Models hardware-fit tab). Because Cline speaks standard OpenAI-compatible endpoints, you can even point Cline at Kilo Gateway if you want one multi-model wallet while keeping Cline's Plan/Act UI.
- **Audit JetBrains and Enterprise dependencies.** Remember that Cline's VS Code extension, CLI, Desktop app, and `@cline/sdk` are Apache-2.0, while the JetBrains plugin was closed source and historically tied to Enterprise plans. Verify how your JetBrains seats are licensed if your team standardizes on IntelliJ or PyCharm.
- **Check prompt-caching behavior after switching providers.** If you move from Cline's hosted route to direct Anthropic or Bedrock keys, verify `cache_read_input_tokens` across multi-turn tool calls so a pinned breakpoint does not quietly triple your bill—see [How to Budget a Coding Agent Task](/guides/advanced/coding-agent-cost-budget-retries-caching) for the exact diagnostic formula.

## Kilo Code under Anaconda: velocity, checkpoints, and enterprise controls

Since [Anaconda acquired Kilo Code](https://www.anaconda.com/blog/anaconda-acquires-kilo-code) in July 2026, Kilo's release stream has tilted noticeably toward enterprise governance alongside IDE speed. Late-December `v7.10.x` and `v7.11.x` releases (core `v7.11.3` on December 23 and JetBrains `v7.2.1` on December 28) on [`Kilo-Org/kilocode`](https://github.com/Kilo-Org/kilocode) added stricter organizational shell-command validation (checking Bash and PowerShell scripts and aliases against org policy), smoother managed SSO and UTS-only authentication flows (`kilo auth list`, device-code auth fallbacks when headless browsers fail), v1-to-v2 local takeover safeguards, preserved imported cloud session history when continuing remotely, and local GGUF and Anaconda Desktop local model-server discovery. Note the tier split before budgeting: **Teams** (`$15/user/month` annual, `$18/user/month` monthly) covers centralized billing, shared BYOK, shared custom agents, and analytics, whereas **SSO (SAML/OIDC), SCIM, audit logs, and enterprise provider/model governance require Kilo Enterprise** (listed as Custom on [Kilo's pricing page](https://kilo.ai/pricing), or `$60/user/month` annual / `$72/user/month` monthly via self-serve in [Kilo's organization billing docs](https://kilo.ai/docs/collaborate/teams/billing)).

Two operational failure modes still catch teams adopting Kilo in production repositories:

- **Snapshot Git checkpoints bloat on dirty monorepos.** Per [Kilo Code's checkpoints documentation](https://kilo.ai/docs/code-with-ai/features/checkpoints), checkpoints—configured via `"snapshot": true` in `kilo.jsonc`—stay enabled by default and write workspace states to a dedicated snapshot Git repository outside your project's `.git` directory (replacing legacy shadow repos). That keeps your real git history clean until a monorepo accumulates gigabytes of untracked `.next` caches, `node_modules`, build artifacts, or Python virtualenvs. Add `.kilocodeignore` (or `.clineignore` on Cline) *before* starting a multi-file session, or checkpoint snapshotting stalls every turn.
- **Fast churn breaks old config recipes.** Because Kilo rebuilt on OpenCode in April 2026 and pushes 100+ commits per month, forum answers older than mid-2026 often reference legacy Roo-fork flags or deprecated Orchestrator settings. Pin extension versions for shared teams when stability matters more than weekly features, and verify every config key against v7 docs.

## Monthly cost math: Cline BYOK vs Kilo Gateway, Kilo Pass, and Teams

Both extensions cost `$0` to install for individuals and run local Ollama or LM Studio weights at zero per-token spend (see our [local LLM tools roundup](/guides/comparisons/best-local-llm-tools-2026)). Where developers miscalculate in late 2026 is assuming two stale rules that no longer hold:

1. **ClinePass (`$9.99/month`) is dead for new users.** After January 15, 2027, Cline has zero flat subscription or hosted credit tier—your baseline is direct BYOK or a third-party router at `0%` Cline markup.
2. **Kilo Gateway is NOT currently charging its historical `5%` payment-processing fee.** Earlier 2026 comparisons (including prior editions of this guide) penalized Kilo Gateway by `+$10/month` on `$200` of usage for Stripe processing fees. As of December 2026, [Kilo's gateway usage and billing documentation](https://kilo.ai/docs/gateway/usage-and-billing) and [Teams billing documentation](https://kilo.ai/docs/collaborate/teams/billing) explicitly state: Kilo is **not currently charging a payment-processing fee** on credit purchases (including auto top-ups) or on Kilo Pass purchases (`$1` purchased funds `$1` of usage, at `0%` token markup). Purchases made while the earlier `5%` fee applied keep that charge, and our calculator retains a `processingFeePct` parameter so you can re-check break-evens immediately if Kilo ever reinstates it.

With the `5%` fee waived, **Kilo Pass** (`Starter $19/mo`, `Pro $49/mo`, `Expert $199/mo` on [Kilo's pricing page](https://kilo.ai/pricing)) becomes the decisive solo-developer pricing lever—*with one critical catch*. Your monthly subscription converts 1:1 into **paid credits** (which roll over for **one calendar year** per Kilo's [gateway](https://kilo.ai/docs/gateway/usage-and-billing) and [Teams](https://kilo.ai/docs/collaborate/teams/billing) billing docs) plus **free bonus credits** that ramp on a continuous monthly streak (starting at `10%` in Month 1, with a `50%` welcome milestone in Month 2 and scaling up to a **`40%` max steady-state monthly bonus** by Month 8—giving up to `$26.60`, `$68.60`, and `$278.60` total monthly value—or a flat **`50%` bonus every month on Annual plans**).

The catch is **expiration and utilization**: free bonus credits **expire at the end of each monthly billing cycle**. Also note a subtle documentation split worth checking in your live dashboard: Kilo's pricing page describes bonus credits activating once you finish your base paid credits each month, whereas Kilo's billing documentation states that earliest-expiring credits are drawn first. When your monthly spend clears `base + bonus` (full utilization), both rules yield identical savings. When spend drops below `base` in a slow month, cash outlay stays fixed at `base`, you lock surplus cash into 1-year rollover credits, and under the base-first unlock rule 100% of that month's bonus expires unused.

*Table 3: Illustrative solo-developer monthly cash outlay across December 2026 published billing routes (`1` seat, `0%` current processing fee unless noted; computed offline via `experiment.mjs`).*

| Monthly scenario | Cash / mo | vs. BYOK | Effective diff |
| --- | ---: | ---: | ---: |
| `$68.60` Cline/Kilo BYOK | $68.60 | $0.00 | 0.0% |
| `$68.60` Gateway (0% fee) | $68.60 | $0.00 | 0.0% |
| `$68.60` Gateway (5% hist.) | $72.03 | +$3.43 | +5.0% |
| `$68.60` Pro Pass (10% m1) | $63.70 | -$4.90 | -7.1% |
| `$68.60` Pro Pass (40% m8+) | $49.00 | -$19.60 | -28.6% |
| `$278.60` Expert (40% m8+) | $199.00 | -$79.60 | -28.6% |
| `$278.60` Expert (5% hist.) | $208.95 | -$69.65 | -25.0% |
| `$60.00` light mo on Expert | $199.00 | +$139.00 | +231.7%* |

*\*Cash paid that month (`$199.00` subscription) versus `$60.00` BYOK. Under Kilo's base-first unlock rule (modeled in `experiment.mjs`), all `$79.60` of monthly bonus expires and `$139.00` of paid credits roll over for one year; under earliest-expiring drawdown, `$60.00` consumes bonus first (`$19.60` bonus expires) and `$199.00` of paid credits roll over—either way, monthly cash outlay stays `$199.00` (`+$139.00` vs. BYOK).*

Notice the percentage illusion in Table 3: a **`40%` credit bonus** produces a **`28.6%` price discount** (`1 - 1 / 1.40`), and a **`50%` annual bonus** produces a **`33.3%` price discount** (`1 - 1 / 1.50`), *only* when you spend all of it every month. Drop to `$25/month` on Pro (`$49`) or `$60/month` on Expert (`$199`) during a vacation or planning sprint, and direct BYOK wins immediately on cash efficiency.

### Team seat and cloud-compute math flips the comparison

Now look at a five-developer engineering team. Per [Kilo Pricing](https://kilo.ai/pricing) and [Kilo Teams Billing](https://kilo.ai/docs/collaborate/teams/billing), **Kilo Teams costs `$15/user/month` billed annually (`$18/user/month` billed monthly) and includes zero Kilo credits.** Centralized billing, shared BYOK, usage analytics, and shared custom agents are pure platform overhead on top of your token bill—and under Kilo's published cloud-compute rates on [Kilo Pricing](https://kilo.ai/pricing), **Cloud Agents** (`$0.60/hr` Docker/Small, `$1.20/hr` Standard) and **Cloud Code Review** (`$0.33/hr`) bill per-second compute separately from model inference (meaning BYOK keys cover direct provider tokens only, not cloud container compute).

*Table 4: Illustrative five-developer team spending `$150/seat/month` (`$750.00/mo`) on raw model inference, comparing self-managed Cline BYOK against Kilo Teams and Cloud Compute (December 2026 published annual Teams rate of `$15/seat/mo`, `0%` current fee unless noted; monthly billing at `$18/seat/mo` adds `$15/mo` across 5 seats; computed offline via `experiment.mjs`).*

| Team configuration (5 seats) | Total / mo | Overhead | vs. BYOK |
| --- | ---: | ---: | ---: |
| Cline BYOK (self-managed) | $750.00 | $0.00 | 0.0% |
| Kilo Teams + BYOK (0 cloud) | $825.00 | $75.00 | +10.0% |
| Teams + Small CA + Review* | $861.60 | $111.60 | +14.9% |
| Teams + Std CA + Review** | $891.60 | $141.60 | +18.9% |
| Teams + Std CA + 5% hist.*** | $932.43 | $182.43 | +24.3% |

*\*`10` Small Cloud Agent hrs/seat (`$0.60/hr`) + `4` Code Review hrs/seat (`$0.33/hr`) = `$36.60/mo` cloud + `$75.00` seats. \*\*`10` Standard Cloud Agent hrs/seat (`$1.20/hr`) + `4` Code Review hrs/seat (`$0.33/hr`) = `$66.60/mo` cloud + `$75.00` seats. \*\*\*Applies the historical `5%` credit-purchase fee to the full `$816.60` Kilo credit draw (`$750.00` inference + `$66.60` cloud compute = `$40.83` fee, plus `$75.00` seats). With shared BYOK inference (`byokInference: true`), a `5%` credit fee applies only to the `$66.60` cloud-compute draw (`$894.93/mo`, `$144.93` overhead, `+19.3%`).*

For token-level prompt-caching math—how a `0%` cache hit or a pinned breakpoint inside a 16-turn Claude Sonnet 5.6 loop multiplies that `$150/seat` raw inference baseline by `3×` to `5×` on *either* extension—pair these numbers with [How to Budget a Coding Agent Task](/guides/advanced/coding-agent-cost-budget-retries-caching).

## Reproduce the monthly billing calculation offline

Save the zero-dependency script below as `experiment.mjs` and run it in Node.js (verified offline on Node `v26.14.0`, zero npm packages, zero network calls). Substitute your own `monthlyInferenceUsd`, `seats`, `passTier`, `bonusPct`, `processingFeePct`, `byokInference`, and `cloudAgentHours` to test any Cline vs. Kilo billing combination locally.

```js
const cfg = JSON.parse(process.argv[2]);
const {
  route = "cline_byok",
  monthlyInferenceUsd: inf = 150,
  seats = 1,
  passTier = "pro",
  bonusPct = 0.4,
  processingFeePct: fee = 0,
  byokInference = false,
  cloudAgentHours: caHrs = 0,
  cloudAgentRate: caRate = 1.2,
  codeReviewHours: crHrs = 0,
  codeReviewRate: crRate = 0.33,
  teamSeatPrice: seatFee = 15,
} = cfg;

const tiers = { starter: 19, pro: 49, expert: 199 };
const rawInf = inf * seats;
const cloudPerSeat = caHrs * caRate + crHrs * crRate;
const cloud = seats * cloudPerSeat;
const unit = seats === 1 ? "seat" : "seats";
const sgn = (n) => (n <= -1e-9 ? "-" : n >= 1e-9 ? "+" : "");
const fmt = (n) => Math.abs(n).toFixed(2);
const pct = (d) => (rawInf ? Math.abs((d / rawInf) * 100) : 0);

if (route === "cline_byok") {
  console.log(
    `cline_byok (${seats} ${unit}): $${rawInf.toFixed(2)}/mo ` +
    `vs $${rawInf.toFixed(2)} ($0.00, 0.0%)`,
  );
} else if (route === "kilo_byok") {
  const total = rawInf + cloud * (1 + fee);
  const d = total - rawInf;
  console.log(
    `kilo_byok (${seats} ${unit}): $${total.toFixed(2)}/mo ` +
    `vs $${rawInf.toFixed(2)} ` +
    `(${sgn(d)}$${fmt(d)}, ${sgn(d)}${pct(d).toFixed(1)}%)`,
  );
} else if (route === "kilo_gateway") {
  const total = (rawInf + cloud) * (1 + fee);
  const d = total - rawInf;
  console.log(
    `kilo_gateway (${seats} ${unit}): $${total.toFixed(2)}/mo` +
    ` vs $${rawInf.toFixed(2)} ` +
    `(${sgn(d)}$${fmt(d)}, ${sgn(d)}${pct(d).toFixed(1)}%)`,
  );
} else if (route === "kilo_pass") {
  const base = tiers[passTier];
  if (!base) throw new Error(`Unknown tier: ${passTier}`);
  const bonus = base * bonusPct;
  const need = inf + cloudPerSeat;
  const over = Math.max(0, need - (base + bonus));
  const used = Math.min(bonus, Math.max(0, need - base));
  const lost = (bonus - used) * seats;
  const cash = seats * (base + over) * (1 + fee);
  const d = cash - rawInf;
  const tail = lost > 0
    ? `$${lost.toFixed(2)} lost`
    : `${sgn(d)}${pct(d).toFixed(1)}%`;
  console.log(
    `kilo_pass (${passTier}): $${cash.toFixed(2)}/mo ` +
    `vs $${rawInf.toFixed(2)} (${sgn(d)}$${fmt(d)}, ${tail})`,
  );
} else if (route === "kilo_teams") {
  const seatCost = seats * seatFee;
  const creditDraw = byokInference ? cloud : rawInf + cloud;
  const byokInf = byokInference ? rawInf : 0;
  const total = seatCost + byokInf + creditDraw * (1 + fee);
  const d = total - rawInf;
  console.log(
    `kilo_teams (${seats} ${unit}): $${total.toFixed(2)}/mo ` +
    `vs $${rawInf.toFixed(2)} ` +
    `(${sgn(d)}$${fmt(d)}, ${sgn(d)}${pct(d).toFixed(1)}%)`,
  );
} else {
  throw new Error(`Unsupported route: ${route}`);
}
```

Replay both headline workloads from your terminal (join each JSON string onto one line when pasting):

```sh
# Case 1: Solo heavy coding, Kilo Pass Expert (40% bonus)
node experiment.mjs '{"route":"kilo_pass","passTier":"expert",
"bonusPct":0.4,"monthlyInferenceUsd":278.6,"seats":1,
"processingFeePct":0}'

# Case 2: 5-seat Kilo Teams + Standard Cloud Agents + Review
node experiment.mjs '{"route":"kilo_teams","seats":5,
"monthlyInferenceUsd":150,"cloudAgentHours":10,
"cloudAgentRate":1.2,"codeReviewHours":4,
"codeReviewRate":0.33,"processingFeePct":0}'
```

Running both commands locally on Node `v26.14.0` produces exact outputs:

```text
kilo_pass (expert): $199.00/mo vs $278.60 (-$79.60, -28.6%)
kilo_teams (5 seats): $891.60/mo vs $750.00 (+$141.60, +18.9%)
```

Keep what this automated check cannot establish front and center when reviewing budgets: it treats upstream token spend per task as identical across both extensions, excludes enterprise custom pricing and taxes, models Kilo Pass bonus spoilage under the base-first unlock rule described on Kilo's pricing page (rather than multi-month drawdown of 1-year rolled-over paid credits), and cannot measure whether Cline's Plan/Act loop or Kilo's parallel worktrees burn fewer retries on your specific codebase. Pull one week of real provider token logs before locking into an annual Kilo Pass or a multi-seat Teams contract.

## Migrating off Roo Code without getting locked in again

Roo Code's shutdown—and now Cline's hosted-credit sunset—both teach the same architectural habit: **do not bury your repository's engineering rules inside one extension's proprietary config format.** Before uninstalling Roo Code, back up your custom modes, `.roorules`, `.roo/rules/`, `.roo/mcp.json`, `.rooignore`, and provider keys.

### Moving Roo Code to Kilo Code (fastest path, ~15–30 minutes)

Kilo publishes an explicit 1:1 [Roo Code to Kilo Code migration guide](https://kilo.ai/articles/roo-to-kilo-migration-guide):

*Table 5: One-to-one configuration mapping from archived Roo Code to Kilo Code v7.*

| Roo Code | Kilo Code | Role |
| --- | --- | --- |
| Custom modes | `.kilo/agents/*.md` | Agent prompts |
| `.roorules` | `AGENTS.md` | Portable rules |
| `.roo/rules/` | `.kilo/rules/` | Scoped rules |
| `.roo/mcp.json` | `.kilocode/mcp.json` | MCP servers |
| `.rooignore` | `.kilocodeignore` | Ignore paths |
| `roo-cline.` keys | `kilo-code.` keys | Keybindings |

API keys never migrate automatically, so re-enter them after installation. In Kilo's migration wizard, copying `.roomodes` to `.kilocodemodes` lets Kilo convert custom modes into `.kilo/agents/*.md`, `.kilocode/mcp.json` merges into `kilo.jsonc`, and `.kilocodeignore` is converted into tool permission rules automatically. Moving `.roorules` into [`AGENTS.md`](/glossary/agents-md) is the highest-leverage step: it is an open repository convention read by Kilo Code, Codex CLI, OpenCode, and other coding agents, so you avoid translating project standards again if another acquisition reshuffles tools in 2027.

### Moving Roo Code to Cline (manual)

Cline does not publish an automated Roo migration script. Move your repo standards into `.clinerules` (or reference a shared `AGENTS.md` so rules stay portable), re-register MCP servers, and configure direct BYOK, OpenRouter, Vercel AI Gateway, or local Ollama/LM Studio models (skipping the retiring Cline provider). Convert recurring Roo mode personas into modular `.clinerules` sections or reusable [Agent Skills](/guides/skills/agent-skills-open-standard).

### What about ZooCode?

Roo Code's archived README points to ZooCode as the community fork preserving Roo's legacy codebase (Apache-2.0, roughly 2.2k GitHub stars as of late November 2026 versus Cline's 72.2k and Kilo's 28.3k). It is a workable stopgap if deeply customized legacy Roo modes block an immediate move, but weigh maintainer bus-factor and upstream model-catalog lag before standardizing a team on a small fork.

## What happened to Continue and when to skip open-source extensions

### Continue is no longer an active fallback

[Continue](/tools/continue) still surfaces in older "best open-source VS Code AI extension" lists, but [Continue joined Cursor](https://continue.dev/) in June 2026. Hosted user data was deleted, recurring billing ended, and the [Continue GitHub repository](https://github.com/continuedev/continue) went read-only after its final `v2.0.0` release on June 19, 2026 stripped telemetry and auth. Developers leaving Continue who need inline autocomplete alongside BYOK or local models map most cleanly to Kilo Code; Cline covers the BYOK and local agent loop without inline autocomplete.

### Commercial IDE and terminal alternatives

- **[GitHub Copilot](/tools/github-copilot) and VS Code built-in BYOK:** Closed source, so skip it if Apache-2.0 or MIT licensing is a hard requirement. If your work stays inside VS Code and you mainly want API-key or local-model chat without adding a third-party extension, VS Code's June 18, 2026 [Use your own language model key in VS Code](https://code.visualstudio.com/blogs/2026/06/18/byok-vscode) release lets you connect Azure, Anthropic, Google Gemini, OpenAI, OpenRouter, Hugging Face, Ollama, or Foundry Local directly inside VS Code chat and agent workflows without requiring a GitHub account or a paid Copilot tier.
- **[Claude Code](/tools/claude-code) and open-source terminal agents:** If you already pay for Claude Pro, Max, Ultra, or Team—or want OS-kernel sandboxing in the terminal—evaluate Claude Code, Codex CLI, and OpenCode directly. Compare terminal options in [AI Coding Agents in 2027: The Open-Source & CLI Edition](/guides/prompting/ai-coding-agents-cli-2026) and [Codex CLI vs OpenCode vs Gemini CLI](/guides/comparisons/codex-cli-vs-opencode-vs-gemini-cli).

## Conditions that reverse the recommendation

No single extension wins every team or spending profile. Four concrete conditions flip the headline pick immediately:

1. **Variable or light monthly spend reverses Kilo Pass back to BYOK.** If a solo developer's raw token usage swings from `$200` during launch weeks down to `$40`–`$60` during planning or vacation months, buying Kilo Pass Expert (`$199/month`) locks excess cash into 1-year credit rollover and wastes expiring monthly bonuses—making direct BYOK on Cline or Kilo strictly more capital-efficient.
2. **Needing centralized team billing or enterprise SSO reverses self-managed Cline BYOK back to Kilo Teams or Enterprise.** Our 5-seat team calculation shows Kilo Teams plus Cloud Compute adds `+$141.60/month` (`+18.9%`) over raw BYOK. For a team that needs centralized billing, shared BYOK, shared custom agents, and usage analytics without maintaining an internal proxy, `$15/seat/month` (annual; `$18/seat/month` monthly) on Kilo Teams is far cheaper than engineering those controls in-house—especially with Cline Teams ending January 15, 2027. If compliance requires **SSO (SAML/OIDC), SCIM, audit logs, or organization-wide model and policy controls**, budget for **Kilo Enterprise** (listed as Custom on [Kilo's pricing page](https://kilo.ai/pricing), or `$60/user/month` annual / `$72/user/month` monthly self-serve per [Kilo's organization billing docs](https://kilo.ai/docs/collaborate/teams/billing), also with zero bundled credits)—not `$15/seat` Teams.
3. **Needing open-source JetBrains or strict Apache-2.0 compliance changes the editor pick.** Cline's VS Code extension, CLI, Desktop app, and `@cline/sdk` are Apache-2.0, but its JetBrains plugin is closed source. Kilo's VS Code extension, JetBrains plugin, and CLI clients are MIT-licensed, while its hosted gateway and cloud backend are source-available under a separate non-MIT license (with security and abuse-protection code excluded). Verify license boundaries with security review before rolling out across IntelliJ or PyCharm fleets.
4. **Heavy local open-weight workflows favor Cline's new hardware-check setup or pure BYOK.** If you run local Ollama or LM Studio models exclusively, Kilo Gateway and Kilo Pass contribute `$0` value—pick purely between Cline's calmer Plan/Act loop (plus its Local Models hardware-fit tab) and Kilo's in-editor Agent Manager worktrees and inline autocomplete.

### How to validate your pick in 20 minutes

Do not settle the choice from a feature table alone. Both extensions are free to install and speak MCP, so run a clean A/B check on a throwaway branch of a real repository:

1. **Wire both extensions to the exact same model and direct API key** so you measure harness behavior rather than model differences.
2. **Add `.clineignore` and `.kilocodeignore` first** so neither extension snapshots build directories or virtualenvs.
3. **Run one realistic multi-file task** (for example, adding a validated API route with integration tests) and check four operational signals: how cleanly each scopes context without reading irrelevant files, whether prompt-cache reads grow across tool turns in your provider usage logs, whether Cline's Plan/Act gate or Kilo's Agent Manager worktrees fit your review cadence, and how cleanly checkpoint rollback restores the tree after a forced bad turn.

Put shared repo instructions in `AGENTS.md`, keep tools in standard MCP servers, and you can move between Cline, Kilo Code, OpenCode, and Claude Code in under an hour if ownership or pricing shifts again.
