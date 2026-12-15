---
title: "Best Background & Async Coding Agents in 2026: Devin vs Claude Code vs Codex vs Cursor"
seoTitle: "Best Background & Async Coding Agents (2026)"
description: "Devin, Claude Code Cloud, Codex Cloud, Cursor (Grok Build), Copilot, Factory, OpenHands, Amp Orbs, and sunsetting Jules compared on VMs, secrets, and PRs."
author: "Imtiaz Rayhan"
date: "2026-12-04"
updated: "2026-12-15"
reviewed: "2026-12-15"
color: "green"
depth: standard
topics: ["ai-agents-systems", "workflow-prompting", "coding-languages"]
audience: ["developers", "devops"]
tags: ["comparison", "best-of", "coding-agents", "cloud-agents", "async-agents"]
keywords: ["background coding agents 2026", "async coding agents", "cloud coding agents", "devin alternatives", "cursor cloud agents vs devin", "claude code cloud vs codex cloud"]
summary: "Background coding agents turn issues, Slack threads, and Linear tickets into tested PRs inside cloud VMs. Repo snapshots, secret proxies, egress defaults, and PR review rules decide merge rates far more than model choice—while Google Jules shuts down permanently on December 31, 2026."
keyTakeaways:
  - "Repo readiness beats model IQ: cached environment snapshots, a tight AGENTS.md (Devin truncates auto-injection at 16 KiB, Codex defaults to 32 KiB), and fast scriptable tests decide whether async PRs merge cleanly."
  - "Secret isolation and default internet access split the field: Claude Code and Codex Cloud inject HTTP secrets outside the VM through an egress proxy, Amp stores secrets inside ~/.env, and Cursor Cloud Agents boot with outbound internet ON by default."
  - "Outbound-only self-hosted workers became standard in 2026: Devin Outposts, Cursor Self-Hosted Machines, Amp Self-Hosted Orbs, OpenHands Agent Canvas, GitHub Actions ARC, Claude Code Self-Hosted (public beta), and Factory OpenCompute (private preview) all avoid inbound firewall ports; only Codex Cloud lacks a self-hosted worker."
  - "Google Jules is no longer adoptable: Google moved Jules to read-only mode on November 11, 2026 and shuts it down completely on December 31, 2026."
  - "Firing parallel background tasks shifts the bottleneck from writing code to reviewing diffs—and exposes a GitHub bot-authorship loophole where a requester can self-approve their own delegated PR unless branch protection requires two approvals."
  - "Amp is a full cloud-VM async agent via Debian Orbs (auto-pausing at zero idle compute, Self-Hosted Orbs, Linear/Slack triggers, and OIDC identity), not a local-only CLI."
faq:
  - q: "Which background coding agent is best if I want to keep code inside my own VPC or Kubernetes cluster?"
    a: "For MIT open-source ownership with zero vendor lock-in, pick OpenHands (per-conversation Docker or Kubernetes Helm). Among managed platforms with outbound-only self-hosted workers, Devin Outposts, Cursor (Grok Build) Self-Hosted Machines, Amp Self-Hosted Orbs, and GitHub Actions ARC runners are GA as of December 2026; Claude Code Self-Hosted Environments are in public beta and Factory OpenCompute is in private preview."
  - q: "Is Google Jules still available for asynchronous coding tasks?"
    a: "No. Google placed Jules into read-only mode on November 11, 2026 and shuts the service down completely on December 31, 2026. Existing users should export settings, setup scripts, and session patches with the @google/jules CLI before December 31."
  - q: "Does Amp support asynchronous cloud VM execution?"
    a: "Yes. Amp executes remote threads inside Orbs—isolated Debian 12/13 cloud sandboxes that auto-pause at zero compute cost after 5 minutes idle, triggered via CLI (amp -ox), Linear, Slack, GitHub, GitLab, Automations, or plugin webhooks, alongside Self-Hosted Orbs on Kubernetes."
  - q: "How do Claude Code in the Cloud and Codex Cloud handle API keys and private networks?"
    a: "Both keep API credentials outside the VM via proxy-substituted Network Secrets so raw tokens never appear in sandbox environment variables or disk files. Neither supports API-key billing for cloud sessions (both require paid subscriptions). For private networks, Claude Code offers Self-Hosted Environments (public beta as of December 2026), while Codex Cloud uses Tailscale VPN and AWS/GCP/Azure OIDC from OpenAI VMs."
  - q: "Why do background coding agents fail even with frontier models?"
    a: "Most async failures are environment and verification failures: uncached dependency installs that time out, missing private registry tokens, oversized AGENTS.md files whose bottom test commands get truncated, or repos without fast automated tests. Fixing setup snapshots and CI speed raises merge rates far more than swapping models."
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

Interactive terminal and IDE coding agents still keep an engineer babysitting every file diff. Background—or asynchronous—coding agents invert that loop: you assign a GitHub issue, delegate a Linear ticket, tag a bot in Slack, or fire a webhook, and the platform boots an isolated cloud VM from a cached snapshot, edits code, runs your test suite, and opens a pull request while you work on something else.

By December 2026, almost every major coding-agent vendor ships a cloud-VM async surface—including [Amp](/tools/amp) via Debian Orbs and [GitHub Copilot](/tools/github-copilot) via its October 2026 Copilot in the cloud rollout—while Google's [Jules](/tools/jules) is days from its December 31, 2026 permanent shutdown. Rather than repeating vendor demos or volatile price tables (each linked tool profile tracks dated plans), this comparison focuses on the six engineering realities that decide whether background PRs ship or clog your queue: runtime isolation, secret hygiene, self-hosted workers, repo snapshots, review governance, and billing meters.

## The nine platforms at a glance (December 2026)

| Tool | Status (Dec 2026) | Cloud runtime | Self-hosted workers? | Snapshot & repo config | Billing meter |
| --- | --- | --- | --- | --- | --- |
| [Devin](/tools/devin) | Active (GA) | Ubuntu, Windows, macOS, T4 GPU VMs | Yes: Devin Outposts (outbound HTTPS, K8s) | YAML Blueprints; `AGENTS.md` (16 KiB cap) | Enterprise ACUs; self-serve quotas + rollover |
| [Claude Code](/tools/claude-code) | Active (GA; Self-Hosted beta) | Anthropic Ubuntu 24.04 VMs (4 vCPU / 16 GB / 30 GB) | Public beta (Team/Enterprise outbound HTTPS) | `CLAUDE.md`/`AGENTS.md`, `SessionStart` hooks, cached setup (≤5m) | Shared Claude plan + usage credits (no VM fee) |
| [Codex Cloud](/tools/codex-cli) | Active (GA; migrating off Legacy) | Plus 2 vCPU/8 GiB; Pro+ 4 vCPU/16 GiB/32 GiB | **No** (uses Tailscale VPN & OIDC from OpenAI VMs) | Agent-led Published Environments; `AGENTS.md` (32 KiB cap) | Paid ChatGPT plan + credits (no API-key cloud) |
| [Cursor](/tools/cursor) (Grok Build) | Active (GA; `docs.grok.com/build`) | Per-agent Firecracker microVMs (Ubuntu) | Yes: Self-Hosted Machines (`My Machines` & `Pools`) | `.cursor/environment.json` + Builds (30d TTL) | X Sub weekly pool (1st-party) + prepaid credits (3rd-party) |
| [GitHub Copilot](/tools/github-copilot) | Active (GA; Cloud Oct 2026) | Cloud Sandbox (default, multi-repo) OR Actions runner (59m) | Yes: Actions ARC runners & Remote environments | `copilot-setup-steps.yml` (Actions only); dotfiles (Sandbox) | Dual meters: GitHub AI Credits + Actions compute |
| [Factory](/tools/factory) | Active (GA; OpenCompute preview) | Droid Computers (auto-pausing) & Dynamic/Pool VMs | Remote Control; OpenCompute VPC (preview); Airgapped | Ready Environments; `AGENTS.md` + `DESIGN.md` + `SKILL.md` | Rolling 5h/7d/30d Credits + compute + Droid Core |
| [OpenHands](/tools/openhands) | Active (GA; MIT open source) | OpenHands Cloud, Modal, DO, or Docker/K8s | First-class MIT: Agent Canvas + Docker / K8s Helm | `.openhands/setup.sh`, `hooks.json` (Stop gates), `AGENTS.md` | MIT OSS + BYOK LLM bill (or Cloud/Teams tiers) |
| [Amp](/tools/amp) | Active (GA) | Debian 12/13 Orbs (1–16 vCPU, 60 GB) + macOS Satellites | Yes: Self-Hosted Orbs (K8s Helm) + local Runners | `.agents/setup` (≤72h), `.agents/resume`, `AGENTS.md` | Unbundled: zero-markup API/BYOK + active Orb mins |
| [Jules](/tools/jules) | **Sunsetting** (closes Dec 31, 2026) | Google Ubuntu cloud VMs (20 GB) | No | `AGENTS.md` + web snapshots | Read-only since Nov 11 — no new sessions |

## Secret handling and default network posture

Security teams reject background agents for one concrete risk: an agent reading an untrusted GitHub issue or dependency README hits a prompt injection and runs `curl` to exfiltrate `$GITHUB_TOKEN` or `$STRIPE_KEY` out of the sandbox. The eight active platforms handle that threat very differently:

| Platform | Where runtime secrets live | Default outbound internet | Private-network reach | Notable security catch |
| --- | --- | --- | --- | --- |
| **Claude Code Cloud** | **Outside VM** (GitHub proxy + Network Secrets proxy) | Limited (package-manager allowlist) | Self-Hosted Environments (public beta) | ZDR, HIPAA, and CMEK orgs cannot use cloud or self-hosted cloud runs; proxy blocks GitHub GraphQL (`gh pr`) |
| **Codex Cloud** | **Outside VM** (proxy-substituted HTTP secrets) | Restricted allowlist or full public | Native Tailscale VPN + AWS/GCP/Azure OIDC | No self-hosted worker; no GitHub Enterprise Server (GHES) |
| **Devin** | Managed vault / Outposts local env | **Unrestricted** unless Security Profile bound | Devin Outposts (outbound HTTPS, K8s) | On Outposts, enforcing `spec.network_policy` is the customer's job |
| **Cursor (Grok Build)** | Build Secrets isolated from runtime agents | **ON by default** while auto-running shell | Self-Hosted Machines (`My Machines` / `Pools`) | Lock org allowlists before rollout; HSM-backed Ed25519 commit signing is a strong plus |
| **GitHub Copilot** | GitHub Actions / Copilot environment secrets | **Agent Firewall ON** (Bash + built-in Playwright) | Actions ARC runners / Azure private networking | Firewall skips custom MCP servers and setup steps, and turns off on self-hosted/Windows runners |
| **Factory** | Isolated env + VPC/Airgapped options | Blocks public inbound; outbound WebSocket relay | Remote Control / OpenCompute / Airgapped | No managed commit signing on Droid Computers |
| **OpenHands** | Container env / BYOK secrets | Hardened Docker (`--cap-drop ALL`, non-root) | Full self-hosted Docker or K8s Helm | Local npm install is **unsandboxed**; sharing one sandbox across threads is not a security boundary |
| **Amp Orbs** | **Inside VM** (`~/.env`, mode `0600`) + OIDC tokens | Open egress (dynamic IPs; no built-in per-orb domain firewall) | Self-Hosted Orbs (K8s) + Tailscale | Prefer keyless `amp orb id-token` OIDC over static keys in `~/.env` |

## Why most async agent rollouts stall in week two

Switching models almost never fixes a low PR merge rate. Across production teams running async agents, three repository bottlenecks cause nearly all wasted sessions:

1. **Uncached setup scripts.** Asking an agent to reinstall private npm/PyPI packages, boot Postgres, and build native binaries from scratch burns 10 minutes per run and flakes on registry blips. Set up the platform's snapshot primitive first—Devin Blueprints, Amp `.agents/setup` + `.agents/resume`, Cursor Builds, Claude Code's 5-minute cached setup script, Codex Published Environments, Copilot `copilot-setup-steps.yml`, Factory Ready Environments, or OpenHands `.openhands/setup.sh`.
2. **Silent `AGENTS.md` truncation.** Putting build and test commands at the bottom of a 40 KB architecture bible breaks headless runs silently: Devin truncates auto-injected `AGENTS.md` at **16 KiB** and Codex defaults to **32 KiB**. Keep root `AGENTS.md` under ~8 KiB with exact install, typecheck, lint, and single-file test commands at the top, and enforce invariants with automated tests and Stop hooks rather than prose walls.
3. **Review-queue saturation and the bot self-approval loophole.** Spawning ten background tasks moves engineering time from writing diffs to reviewing them—which is why Devin Review 2.0, Claude Ship, Cursor Bugbot, Copilot Agent Merge, and `@codex review` all emerged in 2026. Also audit your GitHub branch protection rules: as Factory's docs explicitly warn, when an agent opens a PR under a GitHub App bot identity (`factory-droid[bot]` or similar), the *human who prompted the agent* is no longer the PR author and can self-approve their own delegated PR under a single-approval rule unless you require **two approvals** or enforce a separate reviewer check.

## The agents, one at a time

### Devin: multi-OS blueprints, Managed Devins, and Outposts

[Devin](https://docs.devin.ai/onboard-devin/environment/blueprints) (from Cognition, which renamed Windsurf to Devin Desktop in June 2026) remains the broadest managed VM fleet: per-session Ubuntu, Windows, macOS (with Xcode and iOS Simulator), Android Emulator, and NVIDIA T4 GPU VMs built from declarative three-tier YAML **Blueprints** cached as frozen snapshots. Triggers cover Slack, Linear, GitHub, GitLab, Bitbucket, Azure DevOps, PagerDuty, Incident.io, Pylon, Automations, persistent **Devin Bots** (Slack and iMessage), REST API v3, and MCP—with Jira Cloud and Microsoft Teams gated to Enterprise.

**Managed Devins** lets a coordinator fan out child VMs with per-child usage caps, **Dynamic Workflows** script deterministic fan-out/combine pipelines, and **Stacked PRs** break large diffs into reviewable chains. [Devin Outposts](https://docs.devin.ai/cloud/outposts/overview) keeps planning in Cognition's cloud while executing inside your network over outbound-only HTTPS (Kubernetes operator plus Modal, Daytona, E2B, Cloudflare Sandboxes, Namespace, and NVIDIA Brev/OpenShell). Idle VMs auto-sleep after five minutes (30 minutes on Windows/GPU) with zero idle burn.

Watch four operational edges: Jira and Teams require Enterprise, `AGENTS.md` truncates at 16 KiB, Windows runs burn ~9% more usage than Linux, and on Outposts you are responsible for enforcing `spec.network_policy`.

**Pick it** when you need macOS/Xcode, Windows, or GPU cloud VMs, multi-host Git governance, and mature parallel delegation. **Skip it** if you only touch standard Linux web repos and do not want a separate enterprise contract on top of Claude or ChatGPT.

### Claude Code in the Cloud: proxy-isolated secrets on your Claude plan

[Claude Code on the Web](https://code.claude.com/docs/en/claude-code-on-the-web) runs async jobs on Anthropic-managed Ubuntu 24.04 x86_64 VMs (4 vCPU, 16 GB RAM, 30 GB disk) with **zero separate VM fee**—sessions draw straight from your Claude Pro, Max, Ultra, Team, or Enterprise allowance plus optional usage credits. Trigger jobs from web, mobile, desktop, or CLI (`claude --cloud`, pulling runs back locally with `--teleport`), schedule recurring or webhook runs with **Cloud Scheduled Tasks** (research preview as of December 2026), respond in Slack via **Claude Tag**, and layer **Claude Ship** (Code Review GA; PR Steward and Approvals public beta) onto PRs. **Self-Hosted Environments** (public beta for Team/Enterprise) run on customer-operated outbound-HTTPS runners.

Anthropic's [cloud security model](https://code.claude.com/docs/en/cloud-environments) is the cleanest in the category for secret hygiene: GitHub credentials stay inside a server-side proxy, **Network Secrets** are injected outside the VM only on allowlisted hosts, and default egress stays locked to a package-manager allowlist.

Four hard boundaries rule it out for some teams: cloud sessions require a `claude.ai` login (no Console API key, Bedrock, or Vertex billing); **ZDR, HIPAA, and CMEK orgs cannot use Anthropic's cloud or self-hosted cloud runs**; cloud PR push is GitHub-only (GitLab and Bitbucket only upload local bundles); and the GitHub proxy blocks GraphQL calls, breaking `gh pr` and `gh issue` unless routed via REST `gh api` or built-in tools.

**Pick it** if you are a GitHub team already paying for Claude and want proxy-held secret isolation without a separate VM bill. **Skip it** if you require ZDR/HIPAA compliance, API-key billing, or native GitLab push.

### Codex Cloud: published environments, Tailscale VPN, and OIDC

[Codex Cloud](https://learn.chatgpt.com/docs/environments/cloud-environments) (docs at `learn.chatgpt.com/docs/` as OpenAI sunsets Codex Cloud Legacy) executes in OpenAI VMs—2 vCPU / 8 GiB RAM / 8 GiB disk on Plus, and 4 vCPU / 16 GiB RAM / 32 GiB disk on Pro, Business, and Enterprise—keeping filesystem state recoverable for seven days. Instead of hand-writing Dockerfiles, Codex configures the repo interactively and publishes a cached environment with background dependency refreshes. It connects to GitHub.com and GitLab.com, Slack (`@ChatGPT`), Linear (`@Codex`), Gmail/Slack/GitHub event triggers, and `@codex review` / `@codex security review`.

Its sharpest enterprise feature is reaching private infrastructure **without maintaining worker fleets**: proxy-substituted **HTTP Network Secrets** pair with native **Tailscale VPN** (subnet routes and private DNS) and short-lived **OIDC federation** into AWS, GCP, and Azure.

The limits are rigid: **no self-hosted cloud worker**, **no GitHub Enterprise Server (GHES)**, and **no API-key billing** (paid ChatGPT Plus+ required; Free and Go are desktop-only). Plus VMs also hit an 8 GiB disk ceiling quickly on monorepos, and GitHub Code Review and Linear integrations still tie into Legacy environments during OpenAI's late-2026 transition.

**Pick it** if your team already standardizes on ChatGPT Business/Pro on GitHub.com or GitLab.com and wants Tailscale/OIDC reach without managing Kubernetes runners. **Skip it** if your security policy requires code never to leave your VPC or if you run GHES.

### Cursor (Grok Build) Cloud Agents: Firecracker microVMs and visual PR demos

After SpaceX acquired Cursor in August 2026, `cursor.com/agents` and `.cursor/environment.json` stayed live while docs moved to [Grok Build](https://docs.grok.com/build/agents-window/cloud-agent) (`docs.grok.com/build`), billing consolidated into The X Subscription on `grok.com/dashboard`, and GitHub `@cursor` mentions renamed to `@build` on December 7, 2026. Managed Cloud Agents run in per-agent **Firecracker microVMs** with multi-repo workspaces, Computer Use, live remote desktop control, and **video/screenshot demo artifacts attached straight to PRs**. Integrations span Slack, Teams, Linear, Jira, GitHub, GitLab, Bitbucket Cloud, Azure DevOps, **Automations** (14 GitHub triggers plus Sentry, PagerDuty, webhooks), **Bugbot**, and a Terraform provider.

**Self-Hosted Machines** (GA since September 2026) supports personal `My Machines` and Enterprise `Pools` over outbound HTTP/2 across Kubernetes and 11 partner runtimes (Modal, Daytona, E2B, Cloudflare Containers, AWS Lambda MicroVMs, Namespace), with HSM-backed Ed25519 commit signing and isolated Build Secrets.

Watch two operational traps before rollout: managed Cloud Agents start with **outbound internet ON by default** while executing shell commands (lock org allowlists immediately), and billing splits steeply by model—Cloud Agents need Premium+, first-party Grok/Composer models use your weekly pool, and **every third-party model (Claude, GPT, Gemini) burns prepaid credits from request #1** plus the Grok Build Token Rate. Automations also skip forked PRs (except merge) and run only in public Slack channels.

**Pick it** for multi-repo PR automation, visual browser demo clips on UI PRs, and wide tracker/self-hosted pool coverage—especially on first-party Grok/Composer models. **Skip it** if your team refuses prepaid credit metering for Claude/GPT models or expects locked-down egress out of the box.

### GitHub Copilot in the cloud: native GitHub governance, split runtime matrix

GitHub's October 28, 2026 [Copilot in the cloud](https://docs.github.com/en/copilot/concepts/copilot-surfaces/copilot-on-github) release wires `@copilot` issue assignment (public preview as of December 2026), security campaigns, **Copilot Automations**, and **Agent Merge** (auto-fixing failing CI and merge conflicts) directly into GitHub, reading `AGENTS.md`, `CLAUDE.md`, `GEMINI.md`, and `.github/copilot-instructions.md`.

The architecture catch you must check before deploying is its **three-runtime split**:
1. **Cloud Sandbox (default):** Fast boot, multi-repo org scope, seamless web/mobile/desktop/VS Code/CLI handoff, dotfiles, and personal MCP servers—but **no** `copilot-setup-steps.yml`, no custom VM sizing, and no self-hosted runners.
2. **GitHub Actions Runner:** Single-repo only, **hard 59-minute cap**, and 28-day chat retention—but supports `copilot-setup-steps.yml`, larger/Windows runners, Azure private networking, and self-hosted ARC fleets.
3. **Remote Custom Environment:** User-managed Linux hosts or Codespaces.

Its built-in **Agent Firewall** stays on by default for Bash and built-in Playwright (posting blocked hosts right in the PR), but skips custom MCP servers and setup steps and turns off on self-hosted or Windows runners. Billing hits **two meters** (GitHub AI Credits + Actions compute allowance), and it is strictly GitHub-only with no macOS runners and no Automations on public repos.

**Pick it** if your enterprise already standardizes on GitHub, wants zero additional vendor procurement, and fits cleanly inside either Cloud Sandbox or 59-minute Actions runs. **Skip it** if you run GitLab/Bitbucket, need macOS builds, or run long multi-hour migration jobs.

### Factory: Droid Computers, Delegations, and multi-milestone Missions

[Factory](https://docs.factory.com/droid-computers/overview) splits execution across **Droid Computers** (persistent auto-pausing Linux VMs with SSH/port-forwarding over outbound WebSocket), **Dynamic** per-delegation VMs from Ready Environments, and **Persistent Pools** (1–20 machines running parallel git worktrees). Teams delegate from Slack, Linear, Jira Cloud, Microsoft Teams, and Google Chat via shared **Agent Profiles**, or launch **Factory Missions** (`/missions`) for multi-milestone feature loops with automated QA.

Its strongest enterprise differentiator is deployment and model independence: **Remote Control** attaches your own VMs over outbound WebSocket, **Factory Private / OpenCompute** (private preview as of December 2026) puts sandboxes inside your VPC, **Airgapped** supports zero-internet networks, and inference routes via BYOK gateways, Bedrock, Azure AI Foundry, or linked subscriptions (including a Free BYOK individual tier).

Check four real edges: **Missions** require Extra Usage enabled plus high repo readiness (Factory itself advises Agent Readiness Level 4+ with scriptable QA and warns Missions are not fire-and-forget); Droid Computers have no managed commit signing; delegations fail upfront if an Environment includes any repo the Agent Profile cannot access; and `factory-droid[bot]` PRs require two-approval branch rules to block requester self-approval.

**Pick it** when you want persistent auto-pausing VMs, broad Jira/Linear/Slack/Teams delegation, BYOK/Bedrock independence, and structured multi-milestone Missions. **Skip it** on messy legacy repos that lack fast automated test harnesses—Missions will stall quickly without them.

### OpenHands: MIT open-source Agent Canvas and self-hosted sandboxes

[OpenHands](https://docs.openhands.dev/openhands/usage/agent-canvas/backends) (formerly OpenDevin, MIT) is the open-source backbone of this category. Its 2026 **Agent Canvas** executes async sessions across **OpenHands Cloud**, per-conversation hardened Docker containers (`--cap-drop ALL`, `no-new-privileges`, non-root UID, 20-minute idle auto-stop), Kubernetes Helm, Modal, or DigitalOcean Managed Agents. Over the Agent Client Protocol (ACP), OpenHands can even orchestrate **Claude Code, Codex, and Gemini CLI** inside its own hardened sandboxes alongside its LiteLLM-backed agent.

Triggers span GitHub (`openhands` label and `@openhands`), GitLab, Bitbucket, Slack, Linear, Jira, Git-synced Automations, and a V1 REST API for warm sandbox pools. Repository hooks are unusually enforceable: `.openhands/setup.sh`, portable `.agents/skills/`, and `.openhands/hooks.json` **Stop hooks** that prevent the agent from declaring victory until lint and test commands actually return zero.

Respect its documented security lines: installing Agent Canvas locally via npm runs **unsandboxed** unless you pick a Docker/cloud backend; sharing one sandbox across conversations is explicitly **not** a security boundary; `@openhands` mentions fail on unauthorized external forks; Enterprise automations default to org-wide transcripts; and self-hosted Teams caps at 5,000 sessions/month.

**Pick it** when MIT license ownership, full Docker/Kubernetes self-hosting, BYOK/local models, or multi-agent ACP orchestration is non-negotiable. **Skip it** if your team has nobody to maintain Docker/Helm infrastructure and wants turnkey hosted polish.

### Amp Orbs: auto-pausing Debian sandboxes and unbundled compute

Older summaries still mislabel Amp as a local CLI; [Amp Orbs](https://ampcode.com/docs/orbs) makes it a full cloud-VM async platform. Every remote thread boots a Debian 12/13 sandbox (1–16 vCPU across six sizes, 60 GB disk, Docker, Chrome for Testing, live Portals), hot-swappable mid-thread or runnable on **Self-Hosted Orbs** (Kubernetes Helm), **macOS Satellites** (Xcode/iOS), **Boxes**, or local **Runners**. Fire jobs from CLI (`amp -ox`), Linear routing, Slack (**Puck**), GitHub/GitLab apps, natural-language **Automations** ("Snooze Until I'm Needed"), or plugin webhooks.

Two design choices make Amp feel built by practicing infrastructure engineers: splitting `.agents/setup` (snapshot cached ≤72h) from `.agents/resume` (runs on every wake) and shipping native **OIDC workload identity** (`amp orb id-token`) for keyless AWS/GCP/Azure/MCP auth. Billing stays cleanly unbundled: active Orb minutes drop to **zero when paused** (auto-pause after 5 minutes idle), while non-Enterprise plans offer zero-markup API pricing, zero Amp token fees on BYOK or linked Claude/ChatGPT subscriptions, and free unlimited Self-Hosted Orbs.

Watch four sharp caveats: **Enterprise workspaces pay standard orb compute rates even for self-hosted orbs** and cannot link personal ChatGPT/Claude subscriptions; Amp-hosted orbs have no built-in per-orb domain egress firewall; static secrets sit inside `~/.env` (`0600`) inside the orb rather than an external proxy (use OIDC wherever possible); and inactive project orbs delete after seven days (backing up Git changes up to 50 MB / 16 MB per file and flattening unpushed commits).

**Pick it** for individual developers and non-Enterprise teams wanting unbundled BYOK economics, crisp `.agents/setup` + `.agents/resume` lifecycle control, Linear routing, and free self-hosted K8s orbs. **Skip it** on Enterprise if paying cloud compute rates for your own Kubernetes nodes breaks the math, or if your compliance team demands proxy-held secrets outside the VM.

### Google Jules: sunsetting December 31, 2026 (do not adopt)

Under Google Labs' October 29, 2026 [Jules Turndown notice](https://jules.google/docs/changelog/), **Jules entered read-only mode on November 11, 2026 and shuts down permanently on December 31, 2026**. Google is folding its async workflows into Google Antigravity and provides `@google/jules` (`jules login`) to export setup scripts, memories, schedules, and session patches before year-end.

Jules helped normalize cached `AGENTS.md` snapshots and GitHub-label issue dispatch, but stayed trapped as a consumer `@gmail.com`-only, GitHub-only beta without enterprise networking. **Skip it** and finish exporting any remaining session patches before December 31.

## Fast selection matrix

- **Multi-OS managed VMs (macOS/Windows/GPU), parallel Managed Devins, multi-Git enterprise governance:** [Devin](/tools/devin).
- **Claude + GitHub teams wanting proxy-held secret isolation and zero extra VM fee:** [Claude Code](/tools/claude-code) in the Cloud (skip if ZDR/HIPAA or GitLab push is mandatory).
- **ChatGPT teams wanting fast setup snapshots, Tailscale VPN, and AWS/GCP/Azure OIDC without running workers:** [Codex Cloud](/tools/codex-cli) (skip if you need self-hosted workers or GHES).
- **Multi-repo Firecracker microVMs, video/screenshot PR demos, and broad self-hosted pools:** [Cursor](/tools/cursor) / Grok Build Cloud Agents (lock down default egress and watch 3rd-party credit burn).
- **GitHub-standardized enterprises wanting native issue assignment and single-vendor procurement:** [GitHub Copilot](/tools/github-copilot) in the cloud (verify Sandbox vs 59-minute Actions limits).
- **Persistent auto-pausing VMs, broad Jira/Slack/Linear/Teams delegation, and BYOK/Bedrock freedom:** [Factory](/tools/factory).
- **MIT open-source ownership, full Kubernetes/Docker self-hosting, Stop hooks, or multi-agent ACP:** [OpenHands](/tools/openhands).
- **Unbundled BYOK/subscription inference, clean setup/resume snapshots, OIDC, and free non-Enterprise K8s orbs:** [Amp](/tools/amp) Orbs.

If you are choosing an interactive terminal or IDE agent before wiring up background cloud VMs, start with [the best Claude Code alternatives](/guides/comparisons/best-claude-code-alternatives-2026) and [AI coding agents in the terminal](/guides/prompting/ai-coding-agents-cli-2026).
