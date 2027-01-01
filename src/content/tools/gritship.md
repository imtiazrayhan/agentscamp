---
name: "GritShip"
title: "GritShip"
description: "Free, GPL-3.0 open-source Apple Silicon Mac app that runs local AI agents for bugs, PRs, SEO, and outreach on your own Claude, Codex, or Antigravity plan."
seoDescription: "GritShip is a free, GPL-3.0 macOS app for Apple Silicon that runs local AI agents (Radar, Forge, Sentinel, Beacon, Signal) on your own AI CLI plan."
date: 2027-01-01
reviewed: 2027-01-01
url: "https://www.gritship.com/"
repo: "https://github.com/imtiazrayhan/gritship"
pricing: "open-source"
category: "agent"
license: "GPL-3.0-only"
os: ["macOS"]
sameAs: ["https://www.gritship.com/docs"]
color: "cyan"
topics: ["ai-agents-systems", "coding-languages", "ai-at-work"]
audience: ["founders", "developers"]
tags: ["agent", "open-source", "coding-agent", "macos", "local-first", "autonomous"]
featured: false
alternativeTo: ["openhands", "goose", "devin", "claude-code", "codex-cli", "factory", "amp"]
related: ["tool:claude-code", "tool:codex-cli", "tool:antigravity", "tool:openhands", "tool:goose", "tool:devin", "guide:best-background-async-coding-agents-2026", "guide:best-ai-agents-2026", "guide:claude-plans-compared-2026", "glossary:ai-agent"]
keywords: ["GritShip", "GritShip macOS", "local AI agent team", "open source AI coding agent Mac", "GritShip vs OpenHands"]
summary: "GritShip is a free, GPL-3.0 open-source macOS app (Apple Silicon, macOS 13+) from DotCamp LLC that runs local AI agents—Helm, Radar, Forge, Sentinel, Beacon, and Signal—on your own Claude Code, Codex CLI, or Antigravity CLI plan. No GritShip server or cloud VM fees; it is in early development and GitHub-only as of January 2027."
faq:
  - q: "Is GritShip free and open source?"
    a: "Yes. As of January 2027 (v0.14.0), GritShip is free and distributed under the GNU General Public License version 3 only (GPL-3.0-only), with no GritShip account, cloud server, or subscription fee. You bring your own signed-in local AI tool (Claude Code, Codex CLI on a ChatGPT login, or Google Antigravity CLI); GritShip intentionally strips API-key environment variables from jobs so usage stays on your existing plan rather than billing a per-token key."
  - q: "Which operating systems, repositories, and AI CLIs does GritShip support?"
    a: "GritShip runs only on Apple Silicon Macs with macOS 13 or later (no Intel Macs, Windows, or Linux) and supports GitHub repositories only (no GitLab or Bitbucket). For repositories, any of Claude Code, Codex CLI (opt-in via AI tools), or Google Antigravity CLI (agy, after passing a per-version limits test) can handle code tasks. Website-only projects, Signal web outreach, and Beacon's web topic searches require Claude Code because Codex and standalone agy do not read the web in GritShip jobs."
  - q: "How does GritShip limit what its background agents can touch or ship?"
    a: "Every AI job runs without a shell inside an isolated folder or task worktree, with SSH keys, mail credentials, and API keys omitted from the environment. After Forge or Beacon edits files, GritShip runs the repository's package.json checks offline inside macOS sandbox-exec (package installs are proxy-gated to the npm/Yarn registry with install scripts disabled) and sends the diff to a second model for review. Standard autopilot stops at opening a pull request so you control merges, and any task derived from untrusted outside text (public GitHub issues, incoming Gmail/Mailbox messages, or web topic research) always waits for your explicit approval before work starts."
  - q: "How does GritShip compare to OpenHands or Devin?"
    a: "Devin is a commercial cloud VM fleet supporting Linux, Windows, macOS, and GPU sandboxes with enterprise Slack/Jira/Linear governance. OpenHands is an MIT-licensed cross-platform coding-agent framework that runs in Docker, Kubernetes, or OpenHands Cloud using BYOK API keys or ACP CLIs. GritShip is narrower in infrastructure—Apple Silicon Mac only, GitHub-only, pauses whenever your Mac sleeps—but combines local repository maintenance with SEO checks (Beacon) and outreach drafting (Signal) in one desktop app using the AI CLI subscriptions you already pay for."
---

[GritShip](https://www.gritship.com/) is a free, open-source macOS desktop application that runs a coordinated team of local AI agents on your Mac against a GitHub repository or public website. Instead of provisioning cloud VMs or charging a separate agent subscription, GritShip drives the AI command-line tools already signed in on your machine—[Claude Code](/tools/claude-code), [Codex CLI](/tools/codex-cli), or [Google Antigravity](/tools/antigravity) (`agy`)—and reports tasks, diffs, screenshots, checks, and outreach drafts back in one local workspace (**Harbor** and **Studio**).

It is built by DotCamp LLC, the same team behind AgentsCamp. As of January 2027 (`v0.14.0`, licensed under `GPL-3.0-only`), GritShip is in early development; this profile is a source audit verified against the [GritShip repository](https://github.com/imtiazrayhan/gritship) and [documentation](https://www.gritship.com/docs) rather than an independent third-party benchmark.

## Highlights

- **Specialized local agent roster.** Built-in agents split product upkeep into distinct roles: **Helm** plans a 30-day schedule and assigns work every five minutes while GritShip runs; **Radar** audits code, lockfile `audit` advisories (up to 20 worst), GitHub Actions failures, Dependabot alerts, live page speed, and headless browser checks; **Forge** edits code on an isolated `gritship/task-<id>` branch; **Sentinel** reviews GitHub pull requests; **Beacon** audits SEO, live robots/sitemap/canonical/JSON-LD hygiene, and repository content rules (such as `CONTENT_STANDARD.md` or `AGENTS.md`) and edits content tasks on its own branch; **Pulse** reads Google Search Console without AI calls; and **Signal** searches the web for publishers, directories, or link-swap partners and drafts plain-text outreach emails.
- **Custom read-only agents.** Each project supports up to five user-defined agents (20–2,000-character plain-text assignments) scheduled daily or weekly by Helm, with optional switches to read GitHub or Gmail—strictly read-only, filing tasks onto the same board (up to 5 tasks per run, 40 open tasks max).
- **Hard job boundaries, not just prompt rules.** Per [What a job can touch](https://www.gritship.com/docs/what-a-job-can-touch), AI jobs run **without a shell** in isolated folders, with stripped environments (`SSH_AUTH_SOCK`, mail secrets, and `OPENAI_API_KEY` / `ANTHROPIC_API_KEY` / `GEMINI_API_KEY` are omitted). Claude Code runs with `--restricted`, `--strict-mcp-config`, and `--permission-prompts none`; Codex runs `codex exec` in a read-only sandbox with a local file helper; and each new `agy` version must pass a 6-job deny-rule limits test before receiving work.
- **Sandboxed project checks and second-model review.** When Forge or Beacon finishes an edit, GritShip runs `package.json` `lint`, `typecheck`, `test`, and `build` scripts on a clean temporary copy under macOS `sandbox-exec`—blocking outbound network during checks and restricting package installation to `registry.npmjs.org` (and `registry.yarnpkg.com` for Yarn 1) with install scripts disabled. A second model then reads the diff in a read-only job, prioritizing a different CLI provider from the writer when multiple tools are connected.
- **Weekly quota protection and Mac strain pauses.** At 70% of a reported weekly AI plan limit, GritShip routes new work to other ready plans; at **85%**, Helm pauses automatic work on that plan until reset so your remaining weekly quota stays free for manual sessions. Helm also pauses automatic looks when macOS reports thermal pressure, battery at or below 20%, or memory exhaustion, plus optional quiet hours (default 22:00–07:00 when turned on).
- **Graduated Autopilot and untrusted-input gates.** Three modes separate discovery from shipping: **Standard autopilot** opens PRs for you to merge (with outreach off by default), **Choose by area** enables specific work areas while holding features or outreach, and **Fully autonomous** unlocks separate release permissions (Sentinel PR merges or direct pushes to main, with a 10-minute live-URL health watch and automatic revert when a live URL is set). Tasks triggered from untrusted outside input—public GitHub issues, incoming Gmail/Mailbox reports, or Beacon's web topic proposals—always carry a **Needs approval** gate that Helm cannot bypass.
- **Optional metrics and mail connections.** Projects can optionally connect Gmail (app password) or Resend (API key) for Studio outreach sending and a local Mailbox, plus PostHog, Stripe, Sentry, and Google Search Console (credentials encrypted via the macOS Keychain entry `"GritShip Safe Storage"`).

## In an AI-assisted workflow

GritShip is packaged as a signed, Apple-notarized `-arm64.dmg` (from `v0.11.1` onward) via GitHub Releases, or built locally on Apple Silicon with Node.js 22.12+ (CI uses Node 24):

```bash
# Prerequisites on Apple Silicon (macOS 13+):
# 1. Sign in to at least one local AI CLI (Claude Code, Codex CLI via ChatGPT login, or agy)
# 2. Authenticate GitHub CLI for automatic PRs and repo reads:
gh auth login

# Optional: run GritShip directly from source instead of the .dmg
git clone https://github.com/imtiazrayhan/gritship.git
cd gritship
npm ci
npm run dev
```

For a first run on a real codebase, start with **Find one bug** rather than turning on ongoing maintenance immediately: paste a GitHub repository URL, describe one concrete user action (such as *"A buyer can complete checkout"*), and let GritShip use up to six AI tool starts to investigate, write a patch with a regression test that fails on the original code and passes with the fix, run local sandboxed checks, and run a second-model review. Everything stays on your Mac until you review the diff and screenshots in Studio and click **Open PR**—and you still decide whether to merge.

Once that loop behaves cleanly on your test suite, switch to **Ongoing maintenance** (default cap: one unfinished change at a time, adjustable to two or three in Helm) while keeping manual PR merges and outreach off until you trust the diff quality.

> [!WARNING]
> Local execution does not mean local inference. Every repo file, diff, or enabled GitHub issue and Gmail thread read by an agent is sent to your connected AI CLI's vendor (Anthropic, OpenAI, or Google) under your plan's terms—and `agy` keeps its own job record on your Mac. Do not enable Gmail reading or point GritShip at sensitive private repos unless your AI plan's privacy terms permit it.

## Pricing and requirements

GritShip itself is **free and open source under `GPL-3.0-only`** as of January 2027, with no GritShip account, no hosted backend, and no cloud VM fee. Your only ongoing cost is whichever AI subscription plan backs your local CLI (see [Claude plans compared](/guides/getting-started/claude-plans-compared-2026) if sizing a Claude tier for background CLI loops; Codex CLI requires `codex login` with ChatGPT rather than an API key, and GritShip deliberately strips API-key environment variables so jobs never bill a token key).

Where GritShip stops being a fit—check these hard limits before adopting:

- **Apple Silicon Mac only (`macOS 13+`).** No Intel Mac, Windows, or Linux builds exist. Work pauses whenever your Mac sleeps or GritShip quits (closing the window leaves the menu-bar ship running).
- **GitHub repositories only.** GitLab and Bitbucket repositories are rejected as of `v0.14.0`.
- **Web jobs require Claude Code.** Codex CLI and standalone `agy` handle repo jobs, but website-only projects, Signal outreach discovery, and Beacon's web topic searches require Claude Code ([Connect an AI](https://www.gritship.com/docs/connect-an-ai)).
- **Node/JS check assumptions.** Sandboxed project checks run `lint`, `typecheck`, `test`, and `build` from a root `package.json` with a committed npm, pnpm, yarn, or bun lockfile (plus at least 2 GB of free disk space). Non-Node repos or repos without fast automated tests lose much of Forge's automated verification loop.
- **macOS `sandbox-exec` dependency.** GritShip's own security docs note that Apple marks `sandbox-exec` deprecated; if a future macOS release removes it, isolated checks will stop starting.
- **Direct push without a live URL skips rollback.** Authorizing direct pushes to the default branch without a live website URL disables post-release health checks and automatic revert—stick to PR-based workflows unless you monitor a live HTTPS URL.
- **Early-development volatility.** At `v0.14.0` (January 2027), workflows, agent permissions, and Sentinel and Signal defaults are still moving rapidly; review diffs and outreach drafts carefully (automatic Signal sending caps at five verified pitches per project per day when a sender is authorized, while link swaps, replies, and follow-ups always wait for human review).

## Good to know

GritShip keeps all project state locally in `~/.gritship/projects/<project>/`—JSON board/activity/profile files, an isolated `repo/` clone that never touches your own working directory, and per-task `work/` folders—so removing a project deletes its local folder without altering your checkout or GitHub repo. See [Download the app](https://www.gritship.com/docs/download) for full uninstall and auto-update details (in-app update checks verify a project signature and SHA-256 checksum on GitHub Releases from `v0.7.0` onward).

Against the alternatives: [OpenHands](/tools/openhands) is the MIT-licensed choice when you need cross-platform Docker/Kubernetes self-hosting, non-Node stacks, or BYOK API-key billing. [Goose](/tools/goose) is an Apache-2.0 local desktop-and-CLI agent spanning macOS, Linux, and Windows with 70+ MCP extensions and Ollama support. [Devin](/tools/devin) and [Factory](/tools/factory) make more sense for multi-engineer teams needing always-on cloud VMs that keep running when laptops close, Jira/Linear/Slack triggers, and enterprise governance. For the broader landscape, compare [best background and async coding agents in 2027](/guides/comparisons/best-background-async-coding-agents-2026) and [the best AI agents in 2027](/guides/comparisons/best-ai-agents-2026), or see [AI agent](/glossary/ai-agent) for core terminology.
