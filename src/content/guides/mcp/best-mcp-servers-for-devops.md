---
title: "Best MCP Servers for DevOps, Cloud & Observability (2026)"
description: "Cloudflare MCP Code Mode, Sentry MCP, Docker MCP Toolkit, GitHub Actions/Security, Arize Phoenix, Opik, Braintrust, Weave, and MCP gateways compared."
seoTitle: "Best MCP Servers for DevOps, Cloud & Observability (2026)"
seoDescription: "Best DevOps & observability MCP servers in 2026: Cloudflare Code Mode, Sentry + Seer, Docker MCP Toolkit, GitHub Actions, Arize Phoenix, Opik & Braintrust."
author: "Imtiaz Rayhan"
date: "2026-12-14"
reviewed: "2026-12-14"
color: "green"
depth: standard
topics: ["mcp", "devops-infra", "mlops-ai-infra"]
audience: ["devops", "developers", "ai-engineers", "security"]
tags: ["mcp", "devops", "observability", "cloud", "comparison", "best-of"]
featured: false
keywords: ["best mcp servers for devops", "best mcp servers for observability", "cloudflare mcp code mode", "sentry mcp server", "docker mcp toolkit", "opik mcp", "arize phoenix mcp"]
summary: "Connect coding agents to live infra and traces without leaking broad keys: Cloudflare MCP covers 2,500+ edge endpoints in ~1,000 tokens via Code Mode; Sentry MCP adds errors, replays, and Seer root-cause analysis; Docker MCP Toolkit isolates 300+ catalog servers in containers; GitHub MCP scopes Actions/security; and Phoenix, Opik, Braintrust & Weave close the LLM trace-to-fix loop."
keyTakeaways:
  - "DevOps & observability MCP servers divide into four layers: cloud/edge infra (Cloudflare MCP, GitHub Actions/Security), application error triage (Sentry MCP), LLM & agent trace debugging (Arize Phoenix, Opik, Braintrust, Weave), and containerized runtime/gateway governance (Docker MCP Toolkit, Portkey, LiteLLM, Composio)."
  - "Cloudflare MCP's Code Mode is the context-budget gold standard: four tools running inside an isolated Dynamic Worker reach 2,500+ Cloudflare API endpoints in ~1,000 tokens versus ~244,000 tokens without Code Mode."
  - "Always scope operational MCP servers tightly: use Sentry's project-scoped URL (/mcp/<org>/<project>) and subagent isolation, GitHub's /readonly + X-MCP-Toolsets: actions,code_security, and Cloudflare's minimal OAuth scopes so a bug triage session cannot delete DNS or Workers."
  - "Docker MCP Toolkit lets DevOps teams run 300+ signed catalog servers (including observability and infra vendors) inside 1-CPU / 2-GB containers with no host-filesystem access by default and centralized secret storage."
  - "Stop installing deprecated endpoints: Cloudflare's 10 legacy per-product servers (and /sse returning 410 Gone) and legacy npx @sentry/mcp-server@latest are superseded by unified remote servers and the Sentry CLI."
faq:
  - q: "What is Cloudflare MCP Code Mode, and why does it matter?"
    a: "Instead of registering hundreds of individual JSON tool schemas (which would consume ~244,000 tokens), Cloudflare's hosted MCP exposes four tools (search, execute, docs, whoami) that discover endpoints and run scoped JavaScript inside an isolated Dynamic Worker — covering 2,500+ Cloudflare API endpoints in roughly 1,000 context tokens."
  - q: "How should I connect Sentry MCP safely without overwhelming context or hitting rate limits?"
    a: "Use the org-and-project-scoped hosted URL (https://mcp.sentry.dev/mcp/<org>/<project>) with default read-only inspect and seer skills enabled, avoid firing parallel Sentry queries because of API rate limits, and install Sentry's Claude Code plugin so raw trace payloads run inside an isolated sentry-mcp subagent."
  - q: "How do I connect infrastructure tools like Grafana or New Relic when no single vendor CLI fits?"
    a: "Docker MCP Toolkit (docker/mcp-gateway, MIT) packages 300+ catalog servers — including signed Docker images for observability and cloud vendors — inside isolated 1-CPU / 2-GB containers with centralized secret storage, OCI-shareable profiles, and per-tool allowlists."
  - q: "Which MCP server is best for debugging LLM and agent traces directly from Claude Code?"
    a: "Opik (Apache-2.0, uvx opik mcp configure) is fully open source and adds Claude Code/Codex/MCP Cost Intelligence alongside 30+ eval metrics. Arize Phoenix exposes /mcp on every OTel/OpenInference instance (Elastic-2.0 source-available), while Braintrust and W&B Weave fit teams already running hosted evals and traces there."
  - q: "When does a platform team need an MCP gateway instead of per-developer configs?"
    a: "Once more than a handful of engineers connect to shared staging/production telemetry or SaaS servers and you need centralized audit logs, OAuth custody, RBAC, and spend limits. Compare Docker MCP Toolkit (local containers), LiteLLM (self-hosted MIT proxy), Portkey / Prisma AIRS, and Composio in our MCP gateways comparison."
sources:
  - title: "Cloudflare MCP Server Documentation"
    url: "https://developers.cloudflare.com/agents/model-context-protocol/cloudflare/servers-for-cloudflare/"
    publisher: "Cloudflare"
  - title: "Sentry MCP Documentation"
    url: "https://mcp.sentry.dev"
    publisher: "Sentry"
  - title: "Docker MCP Toolkit Documentation"
    url: "https://docs.docker.com/ai/mcp-catalog-and-toolkit/toolkit/"
    publisher: "Docker"
  - title: "GitHub MCP Server Repository"
    url: "https://github.com/github/github-mcp-server"
    publisher: "GitHub"
  - title: "Arize Phoenix Documentation"
    url: "https://phoenix.arize.com"
    publisher: "Arize AI"
  - title: "Opik Documentation"
    url: "https://www.comet.com/site/products/opik/"
    publisher: "Comet"
  - title: "Braintrust"
    url: "https://www.braintrust.dev"
    publisher: "Braintrust"
  - title: "Weights & Biases Weave"
    url: "https://wandb.ai/site/weave/"
    publisher: "Weights & Biases"
related: ["guide:best-mcp-servers-2026", "guide:best-mcp-gateways-2026", "guide:best-llm-observability-tools-2026", "guide:govern-mcp-servers", "guide:claude-code-ci-github-actions", "guide:distributed-tracing-opentelemetry", "guide:slo-error-budget-guide", "guide:best-claude-skills-for-devops-sre", "guide:best-claude-skills-for-observability", "guide:mcp-server-token-overhead-benchmark", "glossary:model-context-protocol", "tool:cloudflare-mcp", "tool:sentry-mcp", "tool:docker-mcp-toolkit", "tool:github-mcp-server", "tool:arize-phoenix", "tool:opik", "tool:braintrust", "tool:weave", "tool:mcp-inspector", "tool:portkey", "tool:litellm", "tool:composio"]
---

In incident response and platform engineering, the real bottleneck is rarely typing the fix — it is pulling stack traces from Sentry, failing workflow logs from GitHub Actions, edge analytics from Cloudflare, and LLM trace spans from Phoenix or Opik into one coherent picture. [Model Context Protocol (MCP)](/glossary/model-context-protocol) puts those telemetry feeds directly inside [Claude Code](/tools/claude-code), [Cursor](/tools/cursor), or [Codex CLI](/tools/codex-cli) so the agent inspects live failures against your repository before proposing a patch.

DevOps MCPs also demand strict operational discipline: narrow scopes, read-only defaults during triage, container isolation for third-party servers, and zero credentials committed to `.mcp.json`. *(Looking specifically to choose an OTel ingestion platform or a multi-team proxy? See [Best LLM Observability Tools in 2026](/guides/comparisons/best-llm-observability-tools-2026) and [Best MCP Gateways in 2026](/guides/comparisons/best-mcp-gateways-2026).)*

## Quick comparison

Plan prices and feature statuses below are verified as of December 2026.

| Server | Layer / Job | Status & license | Transport & auth | Standout capabilities / token cost | Pricing |
| --- | --- | --- | --- | --- | --- |
| [Cloudflare MCP](/tools/cloudflare-mcp) | Edge infra, Workers, DNS, R2, D1, analytics | Official GA, Apache-2.0 | Hosted HTTP + OAuth (`mcp.cloudflare.com/mcp`) | **Code Mode:** 2,500+ API endpoints in **~1,000 tokens** (docs server **252 tokens**) | Free w/ Cloudflare plan |
| [Sentry MCP](/tools/sentry-mcp) | App errors, traces, logs, replays & Seer RCA | Official GA, FSL-1.1-Apache-2.0 | Hosted HTTP + OAuth (`/mcp/<org>/<project>`) or local `sentry mcp` CLI | 80 tools grouped by skill (`inspect`, `seer` default ON; `triage` opt-in); subagent plugin | Free w/ Sentry plan |
| [Docker MCP Toolkit](/tools/docker-mcp-toolkit) | Containerized runner for 300+ catalog MCPs | Beta, MIT gateway (`docker/mcp-gateway`) | Local Docker MCP Gateway | 1-CPU / 2-GB isolated containers, no host FS default, centralized OAuth/secrets, OCI profiles | Freemium (Docker Desktop tiers) |
| [GitHub MCP Server](/tools/github-mcp-server) | CI/CD Actions, Dependabot & code scanning | Official GA, MIT (`v2.3.0`) | Hosted HTTP + OAuth / PAT (`/readonly` + `X-MCP-Toolsets`) | Debug failing Actions runs, security/secret alerts, and deployments without repo write access | Free / Open source |
| [Arize Phoenix](/tools/arize-phoenix) | Self-hosted OTel LLM & agent trace MCP | Active, Elastic-2.0 (source-available) | Remote `/mcp` on every Phoenix instance + CLI plugin | Query OTel/OpenInference spans, datasets, experiments, and prompt playground | Free self-host (Arize AX $0/$50+) |
| [Opik](/tools/opik) | Apache-2.0 LLM observability, evals & cost | Active, Apache-2.0 | Hosted HTTP or self-hosted (`uvx opik mcp configure`) | Read failed traces, run 30+ evals, plus Claude Code/Codex/MCP Cost Intelligence | Open source / Cloud ($0 / $19/mo) |
| [Braintrust](/tools/braintrust) | Hosted trace logs, experiments & Loop RCA | Active hosted | Official MCP server | Connects coding agents directly to Braintrust projects, experiment diffs, and trace logs | Freemium ($0 Starter, Pro $249/mo) |
| [W&B Weave](/tools/weave) | OTel LLM tracing & scorers (CoreWeave) | Active, Apache-2.0 | Official MCP server + W&B skills | Trace inspection and scorer feedback for teams already in W&B | Freemium (1 GB/mo Free) |

## Pick by workflow

- **Cloudflare Workers, DNS, R2, D1, and edge analytics:** [Cloudflare MCP](/tools/cloudflare-mcp) (Code Mode — never legacy per-product servers).
- **Production crashes, stack traces, and root-cause triage:** [Sentry MCP](/tools/sentry-mcp) scoped to `/<org>/<project>` (paired with the Claude Code plugin subagent).
- **Running third-party infra/observability servers (Grafana, New Relic, etc.) safely on laptops:** [Docker MCP Toolkit](/tools/docker-mcp-toolkit).
- **CI/CD pipeline failures and security/Dependabot alerts:** [GitHub MCP Server](/tools/github-mcp-server) locked to `X-MCP-Toolsets: actions,code_security,dependabot,secret_protection` + `/readonly`.
- **Closing the LLM/agent trace-to-fix loop in open source:** [Opik](/tools/opik) (Apache-2.0) or [Arize Phoenix](/tools/arize-phoenix) (local OTel).
- **Testing your own internal DevOps MCP server before rolling it out:** [MCP Inspector](/tools/mcp-inspector).

---

## Cloud, edge, CI/CD, and production error servers

### Cloudflare MCP: best low-token cloud infrastructure server

[Cloudflare MCP](/tools/cloudflare-mcp) (Apache-2.0) solved the biggest problem in cloud-provider MCPs: API sprawl. Its **Code Mode** server exposes just four tools (`search`, `execute`, `docs`, `whoami`) backed by an isolated Dynamic Worker sandbox, letting agents query and script **2,500+ Cloudflare API endpoints** (Workers, DNS, R2, D1, Zero Trust, GraphQL Analytics) in **~1,000 context tokens** instead of ~244,000 tokens. Cloudflare also serves a lightweight keyless docs server (`docs.mcp.cloudflare.com/mcp`, **252 `o200k` tokens** in our [token benchmark](/guides/mcp/mcp-server-token-overhead-benchmark)).

```bash
# Unified Code Mode server (OAuth prompts on connect)
claude mcp add --transport http cloudflare https://mcp.cloudflare.com/mcp

# Read-only Cloudflare documentation server (252 tokens)
claude mcp add --scope user --transport http cloudflare-docs https://docs.mcp.cloudflare.com/mcp
```

**Trade-offs and caveats:** Because `execute` can mutate or delete DNS zones, Workers, and storage, grant only the narrowest OAuth account/resource scopes needed for the session. **Ten legacy per-product Cloudflare MCP servers** (AI Gateway, Observability, Workers Bindings, Audit Logs, Logpush, etc.) are deprecated and `/sse` returns `410 Gone`. Compare peers on [Cloudflare MCP alternatives](/tools/cloudflare-mcp/alternatives).

### Sentry MCP: best for live production errors and root-cause triage

[Sentry MCP](/tools/sentry-mcp) (`getsentry/toolkit`, source-available `FSL-1.1-Apache-2.0`) exposes natural-language issue search, stack traces, breadcrumbs, logs, replays, and Seer root-cause analysis (`analyze_issue_with_seer`). Its tool surface is grouped into permission "skills" — `inspect` and `seer` default ON, while write-capable `triage` and `project-management` stay opt-in (`?skills=inspect,triage`).

```bash
# Project-scoped remote URL (keeps incidents isolated to one service)
claude mcp add --scope project --transport http sentry \
  https://mcp.sentry.dev/mcp/YOUR_ORG/YOUR_PROJECT
```

**Trade-offs and caveats:** Self-hosted Sentry requires running local `sentry mcp` via the Sentry CLI, drops Seer, and requires an LLM API key for AI `search_*` tools. Avoid firing parallel Sentry tool calls (Sentry's API rate limits trip quickly), install Sentry's Claude Code plugin to isolate verbose traces inside its `sentry-mcp` subagent, and skip legacy `npx @sentry/mcp-server@latest`. See [Sentry MCP alternatives](/tools/sentry-mcp/alternatives).

### GitHub MCP Server (CI/CD & Security): best for failing builds and alerts

Instead of exposing full repository writes, DevOps and SRE teams can mount [GitHub MCP Server](/tools/github-mcp-server) strictly for CI diagnostics and vulnerability triage:

```bash
claude mcp add --scope project --transport http github-ci \
  https://api.githubcopilot.com/mcp/readonly \
  -H "Authorization: Bearer $GITHUB_PAT" \
  -H "X-MCP-Toolsets: actions,code_security,dependabot,secret_protection"
```

**Trade-offs and caveats:** Pairs cleanly with [Claude Code in GitHub Actions](/guides/advanced/claude-code-ci-github-actions) for automated triage without exposing code-push credentials inside local incident sessions.

---

## Containerized MCP runtime and gateways

### Docker MCP Toolkit: best for isolating third-party infra MCP servers

[Docker MCP Toolkit](/tools/docker-mcp-toolkit) (MIT `docker/mcp-gateway`) turns unruly `npx`/`uvx` servers into **1-CPU / 2-GB isolated containers** with no host-filesystem access by default, centralized OAuth and secrets outside client JSON files, OCI-shareable team profiles, and per-tool allowlists across **300+ catalog servers** — including signed Docker images for observability vendors like Grafana and New Relic that do not require raw host installs.

```bash
docker mcp catalog pull mcp/docker-mcp-catalog
docker mcp client connect claude-code --profile devops-triage
```

**Trade-offs and caveats:** Still beta as of December 2026 with shifting CLI flags, requires paid Docker Desktop licenses for larger commercial orgs ($9–$24/user/month as of December 2026), and Docker's own FAQ notes its security controls are best-effort rather than an airtight sandbox. For multi-team server-side routing, audit logs, and RBAC, compare [Portkey](/tools/portkey) (now Palo Alto Networks Prisma AIRS AI Gateway), [LiteLLM](/tools/litellm) (MIT proxy fronting MCP at `/mcp/`, requires Postgres for budgets), and [Composio](/tools/composio) on [Docker MCP Toolkit alternatives](/tools/docker-mcp-toolkit/alternatives).

---

## LLM and agent observability MCP servers

When your production service *is* an LLM or agent pipeline, standard APM stack traces miss prompt drift, tool loops, and token spikes:

- **[Opik](/tools/opik)** (`uvx opik mcp configure` for Cloud or `--local-server` for Docker Compose): Fully **Apache-2.0**, combining trace inspection, 30+ evaluation metrics, an agent optimizer, and **Claude Code / Codex / MCP Cost Intelligence**. *Caveat:* near-daily releases — pin versions in production.
- **[Arize Phoenix](/tools/arize-phoenix)**: Every Phoenix instance exposes a remote `/mcp` endpoint (plus `npx @arizeai/phoenix-cli setup`) over OpenTelemetry/OpenInference traces, datasets, and experiments. *Caveat:* Elastic License 2.0 (source-available, not OSI open source) and frequent major versions (`v22.1.0`) — pin container tags.
- **[Braintrust](/tools/braintrust)** & **[W&B Weave](/tools/weave)**: Both ship official MCP servers connecting coding agents to live traces, experiments, and scorers. *Caveats:* Braintrust's LLM-as-judge scorers bill both Braintrust scores and provider tokens; CoreWeave's docs position Agent Lens as Weave's successor (confirm roadmap before standardizing).

---

## Skip these (deprecated servers and testing gaps)

- **Cloudflare's 10 deprecated per-product MCP servers** and legacy `/sse` endpoints (`410 Gone`): Use unified Code Mode at `https://mcp.cloudflare.com/mcp`.
- **Legacy `npx @sentry/mcp-server@latest`:** Use hosted `https://mcp.sentry.dev/mcp/<org>/<project>` or the official `sentry mcp` CLI.
- **Unvetted community Kubernetes/AWS/Terraform npm wrappers with wildcard admin tokens:** If you need classic infra servers outside our profiled catalog, verify official vendor provenance first, sandbox them through [Docker MCP Toolkit](/tools/docker-mcp-toolkit), and test every tool schema with [MCP Inspector](/tools/mcp-inspector) (`npx @modelcontextprotocol/inspector`) before handing them to an agent.

## Recommended 2–3 server stacks and context hygiene

| Team / workflow | Recommended MCP pairing | Why it works |
| --- | --- | --- |
| Full-stack SRE / on-call triage | Sentry MCP (`/org/project`) + GitHub MCP (`actions,code_security` `/readonly`) + Postgres MCP Pro (`restricted`) | Correlates crashes, CI deploys, and slow queries with zero write blast radius |
| Edge / Cloudflare platform team | Cloudflare MCP (Code Mode, narrow OAuth) + Sentry MCP + Cloudflare Docs MCP | Covers 2,500+ edge endpoints and live errors in ~2k total tokens |
| AI engineering & LLM ops | Opik (or Arize Phoenix) + Sentry MCP + GitHub MCP (`/readonly`) | Links failing LLM traces and eval regressions directly to code fixes |
| Security-conscious enterprise DevOps | Docker MCP Toolkit (profile allowlist) + MCP Inspector (pre-rollout vetting) | Isolates third-party servers in containers and keeps secrets out of `.mcp.json` |

Three operational rules prevent an incident-triage agent from creating a bigger incident:

1. **Separate read-only triage profiles from mutation sessions.** Mount `/readonly` and `inspect` skills by default; require explicit human confirmation via [Claude Code permissions](/guides/configuration/claude-code-settings-permissions) before any deploy, DNS edit, or rollback.
2. **Isolate noisy telemetry into subagents and measure token cost.** Raw traces and logs fill context windows fast — use Sentry's subagent plugin and check baseline tool overhead in our [MCP Server Token Overhead Benchmark](/guides/mcp/mcp-server-token-overhead-benchmark).
3. **Pair live MCP telemetry with runbook & SRE skills.** MCP fetches the live trace or alert; your [DevOps/SRE skills](/guides/skills/best-claude-skills-for-devops-sre) and [observability skills](/guides/skills/best-claude-skills-for-observability) enforce structured root-cause checklists and SLO discipline (see [MCP governance](/guides/mcp/govern-mcp-servers)).

## Continue exploring

- [Best MCP Gateways in 2026](/guides/comparisons/best-mcp-gateways-2026) — Centralize auth, RBAC, and audit logs across engineering teams.
- [Best LLM Observability Tools in 2026](/guides/comparisons/best-llm-observability-tools-2026) — Deep dive into Langfuse, LangSmith, Arize Phoenix, Opik, Braintrust, and Weave.
- [Best MCP Servers for Databases](/guides/mcp/best-mcp-servers-for-databases) and [Best MCP Servers for Coding](/guides/mcp/best-mcp-servers-for-coding) — Complete the rest of the engineering stack.
