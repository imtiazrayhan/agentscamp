---
title: "Best Background & Async Coding Agents in 2026: Devin vs Claude Code vs Codex vs Cursor"
seoTitle: "Best Background & Async Coding Agents (2026)"
description: "Devin, Claude Code Cloud, Codex Cloud, Cursor (Grok Build), Copilot, Factory, OpenHands, Amp Orbs, and sunsetting Jules compared on cloud VMs and PRs."
author: "Imtiaz Rayhan"
date: "2026-12-04"
reviewed: "2026-12-04"
color: "green"
depth: standard
topics: ["ai-agents-systems", "workflow-prompting", "coding-languages"]
audience: ["developers", "devops"]
tags: ["comparison", "best-of", "coding-agents", "cloud-agents", "async-agents"]
keywords: ["background coding agents 2026", "async coding agents", "cloud coding agents", "devin alternatives", "cursor cloud agents vs devin", "claude code cloud vs codex cloud"]
summary: "Headless cloud coding agents turn GitHub issues, Slack threads, and Linear tickets into tested PRs in the background. Devin, Cursor (Grok Build), Factory, and Amp Orbs lead on managed plus self-hosted VMs; Claude Code and Codex use existing subscriptions; Copilot fits GitHub teams; OpenHands leads open source; Google Jules shuts down December 31, 2026."
keyTakeaways:
  - "Repo readiness beats model choice: cached environment snapshots, a concise AGENTS.md (Devin truncates auto-injection at 16 KiB, Codex defaults to 32 KiB), and a fast scriptable test suite decide whether async PRs merge cleanly."
  - "Google Jules is no longer an active option: Google placed Jules into read-only mode on November 11, 2026, and is shutting it down completely on December 31, 2026, pointing users toward Google Antigravity."
  - "Outbound-only self-hosted workers became standard in 2026: Devin Outposts, Cursor Self-Hosted Machines, Amp Self-Hosted Orbs, OpenHands Agent Canvas, GitHub Actions ARC runners, Claude Code Self-Hosted Environments (public beta as of December 2026), and Factory OpenCompute (private preview as of December 2026) all avoid opening inbound firewall ports; only Codex Cloud has no self-hosted cloud worker."
  - "Watch default network posture and secret handling: Claude Code and Codex Cloud inject HTTP secrets outside the VM through an egress proxy, whereas Cursor Cloud Agents start with outbound internet on by default and Amp stores secrets inside ~/.env."
  - "Amp is a full cloud-VM async agent via Orbs (Debian cloud sandboxes, Self-Hosted Orbs, Automations, and Linear/Slack triggers), not a local-only CLI."
  - "Parallel fan-out moves the bottleneck from writing code to reviewing PRs—watch the bot-authorship loophole where a developer can self-approve a PR opened by a GitHub App bot unless branch rules require two approvals."
faq:
  - q: "Which background coding agent is best if I want to keep code inside my own VPC or Kubernetes cluster?"
    a: "For open-source self-hosting with zero vendor lock-in, pick OpenHands (MIT, per-conversation Docker or Kubernetes Helm). Among managed platforms with outbound-only self-hosted workers, Devin Outposts, Cursor (Grok Build) Self-Hosted Machines, Amp Self-Hosted Orbs, and GitHub Actions ARC runners are GA as of December 2026; Claude Code Self-Hosted Environments are in public beta and Factory OpenCompute is in private preview as of December 2026."
  - q: "Is Google Jules still available for asynchronous coding tasks?"
    a: "No. Google announced the Jules Turndown on October 29, 2026, moved Jules into read-only mode on November 11, 2026, and is shutting the service down completely on December 31, 2026. Existing users can export settings, setup scripts, and session logs with the @google/jules CLI before December 31."
  - q: "Does Amp support asynchronous cloud VM execution?"
    a: "Yes. Amp's primary remote execution model is Orbs—isolated Debian cloud sandboxes spun up per thread, auto-paused at zero compute cost when idle, and triggered via CLI (amp -ox), Linear, Slack, GitHub, GitLab, natural-language Automations, or plugin webhooks, alongside Self-Hosted Orbs on Kubernetes."
  - q: "How do Claude Code in the Cloud and Codex Cloud handle API keys and private networks?"
    a: "Both keep sensitive API credentials outside the sandbox using proxy-substituted Network Secrets rather than exposing raw tokens in VM environment variables. Neither supports API-key billing for cloud sessions (both require paid subscriptions). For private networks, Claude Code offers Self-Hosted Environments (public beta as of December 2026), whereas Codex Cloud has no self-hosted cloud worker and instead connects inward via Tailscale VPN and AWS/GCP/Azure OIDC."
  - q: "Why do background coding agents fail even with frontier models?"
    a: "Most async failures are environment and verification failures, not reasoning failures: uncached dependency installs that time out, missing private registry credentials, vague issue descriptions, oversized AGENTS.md files that truncate, or repositories without fast automated tests. Investing in a deterministic setup snapshot and a fast CI check improves merge rates more than switching models."
sources:
  - title: "Devin Blueprints, Outposts, and Security Profiles"
    url: "https://docs.devin.ai/onboard-devin/environment/blueprints"
    publisher: "Cognition"
  - title: "Devin Outposts overview"
    url: "https://docs.devin.ai/cloud/outposts/overview"
    publisher: "Cognition"
  - title: "Claude Code on the Web"
    url: "https://code.claude.com/docs/en/claude-code-on-the-web"
    publisher: "Anthropic"
  - title: "Claude Code Cloud Environments and Routines"
    url: "https://code.claude.com/docs/en/cloud-environments"
    publisher: "Anthropic"
  - title: "Codex Cloud Environments"
    url: "https://learn.chatgpt.com/docs/environments/cloud-environments"
    publisher: "OpenAI"
  - title: "Cursor / Grok Build Cloud Agents"
    url: "https://docs.grok.com/build/agents-window/cloud-agent"
    publisher: "SpaceX / Cursor"
  - title: "GitHub Copilot in the cloud"
    url: "https://docs.github.com/en/copilot/concepts/copilot-surfaces/copilot-on-github"
    publisher: "GitHub"
  - title: "Factory Droid Computers and Delegations"
    url: "https://docs.factory.com/droid-computers/overview"
    publisher: "Factory"
  - title: "OpenHands Agent Canvas Backends"
    url: "https://docs.openhands.dev/openhands/usage/agent-canvas/backends"
    publisher: "OpenHands"
  - title: "Amp Orbs documentation"
    url: "https://ampcode.com/docs/orbs"
    publisher: "Amp"
  - title: "Google Jules Changelog (Turndown Notice)"
    url: "https://jules.google/docs/changelog/"
    publisher: "Google Labs"
related: ["tool:devin", "tool:jules", "tool:factory", "tool:openhands", "tool:amp", "tool:claude-code", "tool:codex-cli", "tool:cursor", "tool:github-copilot", "guide:best-claude-code-alternatives-2026", "guide:ai-coding-agents-cli-2026"]
---

Interactive terminal and IDE coding agents keep a human in the seat watching every diff. Background—or asynchronous—coding agents flip that workflow: you assign a GitHub issue, delegate a Linear ticket, tag a bot in Slack, or fire a scheduled automation, and the agent boots an isolated cloud VM, installs dependencies from a cached snapshot, edits code, runs your test suite, and opens a pull request while you do something else.

By December 2026, almost every major coding-agent vendor ships a cloud-VM async surface—including [Amp](/tools/amp) via Orbs and [GitHub Copilot](/tools/github-copilot) via its October 2026 Copilot in the cloud rollout—while Google's [Jules](/tools/jules) is shutting down on December 31, 2026. Prices change often; the linked tool pages track current plans. This guide compares the nine tools on the engineering factors that actually decide whether background PRs ship: runtime isolation, self-hosted workers, repo readiness, network security, review burden, and billing units.

## The summary table

| Tool | Status (Dec 2026) | Cloud runtime | Self-hosted workers? | Repo setup & snapshot | Default network posture | Billing meter |
| --- | --- | --- | --- | --- | --- | --- |
| [Devin](/tools/devin) | Active (GA) | Cognition VMs (Ubuntu, Windows, macOS, T4 GPU) | Yes: Devin Outposts (outbound HTTPS, K8s) | YAML Blueprints → snapshots; `AGENTS.md` (16 KiB auto-inject cap) | Unrestricted unless bound to Security Profile allowlist | Enterprise: ACUs; Self-serve: refreshing quotas + rollover credits |
| [Claude Code](/tools/claude-code) | Active (GA; Scheduled Tasks preview, Self-Hosted beta as of Dec 2026) | Anthropic Ubuntu 24.04 VMs (4 vCPU / 16 GB / 30 GB) + CI Actions | Public beta as of Dec 2026 (Team/Enterprise outbound HTTPS) | `CLAUDE.md` / `AGENTS.md`, `SessionStart` hooks, Bash setup script (cached ≤5 min) | Limited (package-manager allowlist); proxy-held GitHub & Network secrets | Shared Claude subscription allowance + usage credits (no separate VM fee) |
| [Codex Cloud](/tools/codex-cli) | Active (GA; migrating from Legacy) | OpenAI VMs (Plus 2 vCPU/8 GiB; Pro+ 4 vCPU/16 GiB/32 GiB) | No cloud worker (Tailscale VPN & OIDC from OpenAI VMs) | Agent-led Published Environments; `AGENTS.md` (32 KiB default cap) | Restricted allowlist or full public (Legacy: off by default); proxy HTTP secrets | Paid ChatGPT plan allowance + ChatGPT credits (no API-key cloud access) |
| [Cursor](/tools/cursor) (Grok Build) | Active (GA; docs at `docs.grok.com/build`) | Per-agent Firecracker microVMs (Ubuntu) | Yes: Self-Hosted Machines (`My Machines` & Enterprise `Pools`) | `.cursor/environment.json` + background Builds (30d TTL); `AGENTS.md` | **Internet ON by default**; allowlist lockable on Enterprise | X Subscription weekly pool (first-party models) + prepaid credits (3rd-party models) |
| [GitHub Copilot](/tools/github-copilot) | Active (GA; Copilot in the cloud Oct 2026) | Cloud sandbox (default, multi-repo) OR GitHub Actions runner (59m cap) | Yes: Actions ARC self-hosted runners & Remote environments | `copilot-setup-steps.yml` (Actions only); dotfiles (sandbox); `AGENTS.md`/`CLAUDE.md` | Firewall ON by default (Bash + Playwright; disable on self-hosted/Windows) | Dual meters: GitHub AI Credits (tokens) + GitHub Actions/compute allowance |
| [Factory](/tools/factory) | Active (GA; OpenCompute private preview as of Dec 2026) | Droid Computers (persistent auto-pausing VMs) & Dynamic/Pool VMs | Remote Control; OpenCompute VPC (private preview as of Dec 2026); Airgapped | Ready Environments; `AGENTS.md` + `DESIGN.md` + `SKILL.md` | Blocks public inbound; outbound WebSocket relay; Enterprise network policies | Rolling 5h/7d/30d Standard Credits + compute + Droid Core free pool + Extra Usage |
| [OpenHands](/tools/openhands) | Active (GA; MIT open source) | OpenHands Cloud, Modal, DigitalOcean, or self-hosted Docker/K8s | First-class MIT: Agent Canvas + per-conversation Docker / K8s Helm | `.openhands/setup.sh`, `.openhands/hooks.json` (Stop gates), `AGENTS.md` | Hardened Docker (`--cap-drop ALL`); local npm install is unsandboxed | MIT OSS + BYOK LLM bill (or ACP CLI subs); Cloud & Teams seat tiers |
| [Amp](/tools/amp) | Active (GA) | Orbs (Debian 12/13, 6 sizes, 60 GB disk) + macOS Satellites + Boxes | Yes: Self-Hosted Orbs (K8s Helm) + local Runners | `.agents/setup` (snapshot ≤72h), `.agents/resume`, `AGENTS.md` | Dynamic egress IPs (Tailscale for private); OIDC tokens; secrets in `~/.env` | Unbundled: zero-markup model API / BYOK + active Orb compute minutes (zero paused) |
| [Jules](/tools/jules) | **Sunsetting** (read-only Nov 11; closes Dec 31, 2026) | Google Ubuntu cloud VMs (20 GB) | No | `AGENTS.md` + web setup snapshots | Internet-enabled cloud VM | Rolling 24h consumer task quotas — no new sessions |

## What actually makes background coding agents work

Every vendor's production docs converge on the same bottleneck: **repository readiness, not model IQ**. Three investments determine whether headless PRs merge or rot in your review queue:

- **Deterministic setup snapshots.** Asking an agent to rediscover how to install private packages, seed Postgres, and compile native modules on every task wastes time and fails randomly. Every active platform now has a snapshot step—Devin Blueprints, Amp `.agents/setup` plus `.agents/resume`, Cursor Builds, Claude Code's 5-minute cached setup script, Codex Published Environments, Copilot's `copilot-setup-steps.yml`, Factory Ready Environments, or OpenHands `.openhands/setup.sh`.
- **Short `AGENTS.md` files backed by automated checks.** All nine tools read `AGENTS.md`, but silently cap how much they auto-inject—Devin stops at 16 KiB and Codex defaults to 32 KiB. Keep root instructions tight (build, lint, test commands, and architecture invariants) and enforce correctness with fast unit tests, typechecks, and Stop hooks rather than prose walls.
- **Guardrails against the PR review bottleneck and bot self-approval.** Firing ten parallel tasks shifts engineering time from authoring to reviewing diffs, which is why Devin Review 2.0, Claude Ship, Cursor Bugbot, Copilot Agent Merge, and `@codex review` all emerged in 2026. Watch one subtle governance trap explicitly called out in Factory's docs: when an agent opens a PR under a GitHub App bot identity (`factory-droid[bot]` or similar), the *requesting developer* is no longer the GitHub PR author and can self-approve their own delegated change under a single-approval branch protection rule unless you require two approvals or a separate check.

## The agents, one at a time

### Devin: multi-OS blueprints, Managed Devins, and Outposts

[Devin](https://docs.devin.ai/onboard-devin/environment/blueprints) (from Cognition, which also renamed Windsurf to Devin Desktop in June 2026) remains the broadest managed cloud-VM platform: per-session Ubuntu, Windows, macOS (with Xcode and iOS Simulator), Android Emulator, and NVIDIA T4 GPU VMs built from declarative three-tier YAML **Blueprints** cached as frozen snapshots. Triggers span Slack, Linear, GitHub, GitLab, Bitbucket, Azure DevOps, PagerDuty, Incident.io, Pylon, Automations, persistent **Devin Bots** (Slack and iMessage), REST API v3, and MCP—with Jira Cloud and Microsoft Teams gated to Enterprise.

For parallel fan-out, **Managed Devins** lets one coordinator session spawn isolated child VMs with per-child caps, while **Dynamic Workflows** script deterministic fan-out/combine pipelines and **Stacked PRs** break large changes into ordered reviews. [Devin Outposts](https://docs.devin.ai/cloud/outposts/overview) keeps planning in Cognition's cloud while running code and file edits inside your own network over outbound-only HTTPS (with a Kubernetes operator and turnkey integrations for Modal, Daytona, E2B, Cloudflare Sandboxes, Namespace, and NVIDIA Brev/OpenShell). Managed VMs support hierarchical mandatory **Security Profiles** (hostname/CIDR allowlists and read-only git scopes), and idle VMs auto-sleep after five minutes by default (30 minutes on Windows and GPU VMs) with zero idle burn (Enterprise bills ACUs; self-serve uses refreshing quotas plus non-expiring rollover credits).

Limits to check: Jira and Teams require Enterprise, `AGENTS.md` auto-injection truncates at 16 KiB, Windows sessions consume roughly 9% more usage than Linux, and on self-hosted Outposts enforcing `spec.network_policy` is the customer's responsibility rather than Cognition's.

**Verdict:** the pick when you need multi-OS cloud VMs (especially macOS/Xcode, Windows, or GPUs), mature parallel delegation, and enterprise governance across multiple Git hosts.

### Claude Code in the Cloud: proxy-isolated secrets on your Claude plan

[Claude Code on the Web](https://code.claude.com/docs/en/claude-code-on-the-web) runs async sessions on Anthropic-managed Ubuntu 24.04 x86_64 VMs (4 vCPUs, 16 GB RAM, 30 GB disk) with no separate VM charge—usage draws from your existing Claude Pro, Max, Ultra, Team, or Enterprise allowance (plus optional usage credits). You can fire background runs from the browser, mobile, desktop, or terminal (`claude --cloud`, pulling a cloud run back locally with `--teleport`), schedule recurring or webhook/GitHub-triggered runs via **Cloud Scheduled Tasks** (research preview as of December 2026), respond to Slack via **Claude Tag**, and layer **Claude Ship** (Code Review GA; PR Steward and Approvals in public beta as of December 2026) on top of PRs. **Self-Hosted Environments** (public beta for Team and Enterprise as of December 2026) run sessions on customer-operated outbound-HTTPS runners.

Anthropic's [cloud environment security model](https://code.claude.com/docs/en/cloud-environments) stands out for secret hygiene: GitHub tokens stay inside a server-side GitHub proxy and API keys configured as **Network Secrets** are injected by an outbound agent proxy only for approved hosts, so raw credentials never exist in VM environment variables or disk files. Outbound network access defaults to **Limited** (package-manager allowlist plus custom domains).

Four catches narrow where it fits: cloud sessions require a `claude.ai` subscription login (no Console API key, Bedrock, or Vertex billing for cloud runs), organizations using Zero Data Retention (ZDR), HIPAA configuration, or CMEK cannot use Anthropic's cloud sessions or self-hosted cloud environments, cloud PR creation is GitHub-only (GitLab and Bitbucket upload only as local bundles that cannot push back), and the GitHub proxy blocks GraphQL calls (breaking `gh pr` and `gh issue` commands unless routed through built-in tools or REST `gh api`).

**Verdict:** the lowest-friction async agent for GitHub teams already paying for Claude who want strong proxy-held secret isolation and zero extra VM billing—unless ZDR, HIPAA, or GitLab push support is mandatory.

### Codex Cloud: published environments, Tailscale VPN, and OIDC

[Codex Cloud](https://learn.chatgpt.com/docs/environments/cloud-environments) (whose docs now live at `learn.chatgpt.com/docs/` as OpenAI migrates off Codex Cloud Legacy) executes tasks in OpenAI-managed VMs—2 vCPUs / 8 GiB RAM / 8 GiB disk on Plus, and 4 vCPUs / 16 GiB RAM / 32 GiB disk on Pro, Business, and Enterprise—with saved filesystem state recoverable for up to seven days. Instead of maintaining Dockerfiles, Codex sets up a repository interactively and publishes a reusable environment snapshot with background dependency refreshes. It works with GitHub.com and GitLab.com, Slack (`@ChatGPT`), Linear (`@Codex`), scheduled tasks, and event triggers from Gmail, Slack, and GitHub, alongside `@codex review` and `@codex security review`.

Where Codex Cloud excels for enterprise networking is reaching private services without a self-hosted worker: it pairs proxy-substituted **HTTP Network Secrets** (keys stay outside the VM) and domain allowlists with native **Tailscale VPN** support (subnet routes and private DNS) plus short-lived **OIDC federation** into AWS, Google Cloud, and Azure.

The constraints are clear. Codex Cloud has **no self-hosted cloud worker** and **no GitHub Enterprise Server (GHES)** support. Cloud features are unavailable via OpenAI API keys (a paid ChatGPT plan is required; Free and Go cover desktop only). Plus VMs have a tight 8 GiB disk ceiling for large monorepos, and during the late-2026 migration, GitHub Code Review and Linear integrations still depend on Legacy environments.

**Verdict:** a strong fit for ChatGPT-standardized GitHub.com or GitLab.com teams that want fast agent-led environment setup, proxy secrets, and Tailscale/OIDC access without running worker fleets.

### Cursor (Grok Build) Cloud Agents: Firecracker microVMs and broad self-hosted pools

Following SpaceX's August 2026 acquisition of Cursor, `cursor.com/agents` and `.cursor/environment.json` remain active while technical docs now live under [Grok Build](https://docs.grok.com/build/agents-window/cloud-agent) (`docs.grok.com/build`), billing runs through The X Subscription on `grok.com/dashboard`, and GitHub `@cursor` mentions rename to `@build` on December 7, 2026. Managed Cloud Agents run in per-agent **Firecracker microVMs** with single- or multi-repo workspaces, Computer Use, live remote desktop control, and video/screenshot demo artifacts attached directly to PRs. Triggers span Slack, Microsoft Teams, Linear, Jira, GitHub, GitLab, Bitbucket Cloud, Azure DevOps, **Automations** (14 GitHub triggers plus Sentry, PagerDuty, and webhooks), **Bugbot**, and a Terraform provider.

**Self-Hosted Machines** (GA since September 2026) supports both personal `My Machines` and Enterprise `Pools` over outbound HTTP/2 HTTPS across Kubernetes and 11 partner platforms (including Modal, Daytona, E2B, Cloudflare Containers, AWS Lambda MicroVMs, and Namespace). Every commit carries an HSM-backed Ed25519 signature, and **Build Secrets** stay isolated from runtime agents.

Watch two operational surprises before rolling it out. First, managed Cloud Agents ship with **outbound internet ON by default** while auto-running shell commands—teams should configure allowlists (Enterprise admins can lock them org-wide) to limit prompt-injection exfiltration. Second, billing splits sharply by model: Cloud Agents require Premium or higher, first-party Grok/Composer models draw from the weekly subscription pool, and **all third-party models (Claude, GPT, Gemini) bill prepaid credits from request #1** plus the Grok Build Token Rate. Automations also skip forked PRs (except `Pull request merged`) and run only in public Slack channels.

**Verdict:** the strongest choice for multi-repo PR automation, visual browser demo artifacts, and broad issue-tracker/self-hosted pool coverage—especially if your team uses first-party Grok/Composer models.

### GitHub Copilot in the cloud: native GitHub workflow, split runtime matrix

GitHub's October 28, 2026 rollout of [Copilot in the cloud](https://docs.github.com/en/copilot/concepts/copilot-surfaces/copilot-on-github) turns issue assignment (`@copilot`, public preview as of December 2026), security campaigns, **Copilot Automations**, and **Agent Merge** ("Watch and fix" for failing CI and merge conflicts) into first-class GitHub surfaces—supporting `AGENTS.md`, `CLAUDE.md`, `GEMINI.md`, and `.github/copilot-instructions.md` out of the box.

The crucial detail is its **split across three runtimes**:
1. **Cloud Sandbox (new default):** Fast startup, multi-repository scope within an org, continuous handoff across GitHub.com, Mobile, Desktop, VS Code, and CLI, dotfiles, and personal MCP servers—but **no** `copilot-setup-steps.yml`, no custom VM sizing, and no self-hosted runners.
2. **GitHub Actions Runner:** Single-repository only, **hard 59-minute execution cap**, and 28-day chat retention—but supports `.github/workflows/copilot-setup-steps.yml`, larger runners, Windows 64-bit, Azure private networking, and self-hosted Actions Runner Controller (ARC) fleets.
3. **Remote Custom Environment:** User-managed Linux hosts or Codespaces.

Copilot's built-in **Agent Firewall** is on by default for Bash and built-in Playwright, posting blocked-host warnings directly in the PR—but it does not govern custom MCP servers or setup steps and must be disabled on self-hosted or Windows runners. Billing draws on **two separate meters**: **GitHub AI Credits** for model tokens and your monthly **GitHub Actions / compute allowance** for sandboxes and runners. It is strictly GitHub-only (no GitLab or Bitbucket), offers no macOS runners, blocks Automations on public repos, and requires a paid Copilot plan.

**Verdict:** the natural choice for GitHub-standardized orgs that want minimal vendor sprawl, native issue/PR triggers, and predictable per-run credit caps—just verify whether your repos need Actions mode or fit inside Cloud Sandbox.

### Factory: Droid Computers, Delegations, and multi-milestone Missions

[Factory](https://docs.factory.com/droid-computers/overview) consolidates cloud execution around **Droid Computers** (persistent auto-pausing Linux VMs with SSH/port-forwarding over outbound WebSocket relay), **Dynamic** per-delegation VMs built from Ready Environment snapshots, and **Persistent Pools** (1–20 machines running parallel git worktrees). Teams delegate directly from Slack, Linear, Jira Cloud, Microsoft Teams, and Google Chat through shared **Agent Profiles**, or kick off **Factory Missions** (`/missions`) to orchestrate multi-milestone feature sets with automated QA loops.

Factory also offers unusually flexible model and infrastructure independence: **Remote Control** attaches your own VMs over outbound WebSocket, **Factory Private / OpenCompute** (private preview as of December 2026) places sandboxes inside your VPC, **Airgapped** supports zero-internet networks, and inference can route through BYOK gateways, Bedrock, Azure AI Foundry, or linked subscriptions (including a Free BYOK individual tier). Paid individual plans use three rolling windows (5-hour, 7-day, 30-day) over Factory Standard Credits plus cloud compute, backed by a free **Droid Core** model pool and prepaid **Extra Usage** credits.

Catches to check: **Missions** require Extra Usage enabled and high repository readiness (Factory recommends its Agent Readiness Level 4+ with scriptable QA harnesses and notes Missions are not fire-and-forget); there is no managed commit signing on Droid Computers; if an Environment includes any repo an Agent Profile lacks access to, delegations fail upfront; and `factory-droid[bot]` PRs require two-approval rules to prevent requester self-approval.

**Verdict:** a strong fit for engineering teams that want persistent auto-pausing VMs, broad chat/ticket delegations, model/BYOK independence, and structured large-scope Missions.

### OpenHands: MIT open-source Agent Canvas and self-hosted sandboxes

[OpenHands](https://docs.openhands.dev/openhands/usage/agent-canvas/backends) (formerly OpenDevin, MIT-licensed) is the open-source anchor of this category. In 2026 it replaced its older Docker web UI with **Agent Canvas**, letting you run asynchronous sessions across **OpenHands Cloud**, per-conversation hardened Docker containers (`--cap-drop ALL`, `no-new-privileges`, non-root UID, 20-minute idle auto-stop), Kubernetes via Helm, Modal, or DigitalOcean Managed Agents. Through the Agent Client Protocol (ACP), OpenHands can even execute **Claude Code, Codex, and Gemini CLI** inside its sandboxes alongside its own LiteLLM-backed agent.

Triggers cover GitHub (`openhands` label and `@openhands` mentions), GitLab, Bitbucket, Slack, Linear, Jira, Git-synced Automations, and a V1 REST API for warm sandbox pools. Repository customization stands out for deterministic enforcement: `.openhands/setup.sh` prepares dependencies, `.agents/skills/` loads portable Agent Skills, and `.openhands/hooks.json` supports **Stop hooks** that block task completion until tests and linters actually pass.

Know the security and operational edges documented by OpenHands: installing Agent Canvas locally via npm runs **unsandboxed** unless you select a Docker/cloud backend; sharing one sandbox across multiple conversations is explicitly **not** a security boundary; `@openhands` PR mentions fail on external forks where the source repo isn't authorized; Enterprise automations default to org-wide transcript visibility; and the self-hosted Teams plan caps at 5,000 sessions per month.

**Verdict:** the clear winner when MIT open-source ownership, full Kubernetes/Docker self-hosting, BYOK/local models, or multi-agent ACP orchestration matters most.

### Amp Orbs: auto-pausing Debian sandboxes and unbundled compute

Contrary to older descriptions of Amp as a CLI-only tool, [Amp Orbs](https://ampcode.com/docs/orbs) makes Amp a complete cloud-VM asynchronous coding agent. Every remote thread gets a fresh Debian 12/13 sandbox (six compute sizes from 1 to 16 vCPUs, 60 GB disk, Docker, Chrome for Testing, and live Portals), which you can hot-swap mid-thread or run on **Self-Hosted Orbs** (Kubernetes Helm chart), **macOS Satellites** (for Xcode/iOS), **Boxes** (always-on app hosting with an embedded runner), or local **Runners**. You can fire-and-forget from the terminal (`amp -ox`), route Linear issues with standing start instructions, coordinate via Slack (**Puck**), use GitHub/GitLab apps, or attach natural-language **Automations** ("Snooze Until I'm Needed") and plugin **Webhooks** that wake paused orbs.

Amp's lifecycle split—`.agents/setup` (snapshot cached up to 72 hours) plus `.agents/resume` (runs on every wake from pause)—and its **OIDC workload identity** (`amp orb id-token` for keyless AWS/GCP/Azure/MCP auth) are unusually clean. Billing is cleanly unbundled: active orb compute meters by the minute and drops to **zero when paused** (auto-pausing after 5 minutes of agent idle), while non-Enterprise tiers offer zero-markup API pricing, zero Amp token fees on BYOK or linked ChatGPT/Claude subscriptions, and free unlimited Self-Hosted Orbs.

Important caveats: **Enterprise workspaces are charged standard orb compute rates even for self-hosted orbs** and cannot link personal ChatGPT/Claude subscriptions; Amp-hosted orbs have no documented built-in per-orb domain egress firewall; secrets sit inside `~/.env` (`0600`) inside the orb rather than outside in a proxy; and inactive project orbs are deleted after seven days (backing up Git changes up to 50 MB total / 16 MB per file, flattening unpushed commits).

**Verdict:** the most developer-centric cloud-VM option for individuals and Teams wanting unbundled BYOK pricing, fast `.agents/setup` + `.agents/resume` workflows, Linear routing, and free self-hosted Kubernetes orbs.

### Google Jules: sunsetting December 31, 2026 (do not adopt)

Per Google Labs' October 29, 2026 [Jules Turndown notice](https://jules.google/docs/changelog/), **Jules moved to read-only mode on November 11, 2026, and shuts down permanently on December 31, 2026**. Google is folding Jules's learnings into Google Antigravity and offers a local export workflow via `@google/jules` (`jules login`) to save setup scripts, memories, scheduled tasks, and session patches before year-end.

Jules pioneered several ergonomics now standard across this category—cached Environment Snapshots from `AGENTS.md`, plan-then-execute diff approval, CI failure auto-fix, a `jules` GitHub issue label, and a generous free consumer quota—but remained consumer `@gmail.com`-only and GitHub-only without enterprise networking or self-hosted runners. Do not build new workflows on it; migrate active repos to one of the eight platforms above.

## How to choose

- **Multi-OS managed VMs (macOS/Windows/GPU), parallel Managed Devins, and enterprise security profiles:** [Devin](/tools/devin).
- **Already on Claude and GitHub, wanting proxy-isolated secrets with no separate VM charge:** [Claude Code](/tools/claude-code) in the Cloud (skip if you need ZDR/HIPAA or GitLab push).
- **Already on paid ChatGPT, wanting fast setup snapshots, Tailscale VPN, and AWS/GCP/Azure OIDC:** [Codex Cloud](/tools/codex-cli) (skip if you need self-hosted workers or API-key billing).
- **Multi-repo Firecracker microVMs, visual PR demo artifacts, and broad self-hosted pools:** [Cursor](/tools/cursor) / Grok Build Cloud Agents (lock down default internet egress and watch third-party token metering).
- **GitHub-native orgs wanting issue assignment, Agent Merge, and single-vendor governance:** [GitHub Copilot](/tools/github-copilot) in the cloud.
- **Persistent auto-pausing VMs, broad Slack/Linear/Jira/Teams delegations, and BYOK freedom:** [Factory](/tools/factory).
- **MIT open-source ownership, full Kubernetes/Docker self-hosting, or running multiple agents via ACP:** [OpenHands](/tools/openhands).
- **Unbundled BYOK/subscription inference, Linear routing, and free self-hosted K8s orbs (non-Enterprise):** [Amp](/tools/amp) Orbs.

If you are still deciding on an interactive terminal or IDE coding agent first, start with [the best Claude Code alternatives](/guides/comparisons/best-claude-code-alternatives-2026) and [AI coding agents in the terminal](/guides/prompting/ai-coding-agents-cli-2026).
