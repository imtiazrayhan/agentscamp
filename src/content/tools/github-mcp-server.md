---
name: "GitHub MCP Server"
description: "GitHub's official MCP server — repos, issues, PRs, Actions, and security data for your agent, as a free hosted remote or a local Docker server."
date: 2026-06-11
updated: 2026-11-30
reviewed: 2026-11-30
url: "https://github.com/mcp"
pricing: "open-source"
category: "mcp"
repo: "https://github.com/github/github-mcp-server"
license: "MIT"
os: ["Web", "macOS", "Windows", "Linux"]
color: "blue"
topics: ["mcp"]
audience: ["developers"]
tags: ["mcp", "github", "git", "ci", "code-review"]
featured: true
sameAs:
  - "https://github.com/github/github-mcp-server"
  - "https://docs.github.com/en/copilot/how-tos/copilot-in-your-ide/copilot-for-common-tasks/use-the-github-mcp-server"
related: ["guide:best-mcp-servers-2026", "guide:claude-code-mcp-setup", "agent:git-github-expert", "command:create-pr", "command:review-pr", "guide:claude-code-ci-github-actions"]
alternativeTo: ["deepwiki-mcp", "gitmcp", "atlassian-mcp", "linear-mcp"]
summary: "GitHub's official MCP server gives agents the full GitHub surface — repositories, issues, pull requests, Actions, code and secret scanning, Dependabot, discussions, projects — organized into 25 selective toolsets (each with a read-only variant) plus Lockdown Mode. Use the hosted remote at api.githubcopilot.com/mcp with OAuth or a PAT, or run it locally via Docker."
faq:
  - q: "How do I add the GitHub MCP server to Claude Code?"
    a: "Hosted remote (Claude Code 2.1.1+): claude mcp add-json github '{\"type\":\"http\",\"url\":\"https://api.githubcopilot.com/mcp\",\"headers\":{\"Authorization\":\"Bearer YOUR_GITHUB_PAT\"}}' (or --transport http as the Windows fallback). Locally via Docker, GitHub now recommends zero-PAT browser OAuth (-p 127.0.0.1:8085:8085 -e GITHUB_OAUTH_CALLBACK_PORT=8085) with PAT as an optional override."
  - q: "What can the GitHub MCP server do?"
    a: "As of November 2026 (v2.3.0), 23 core toolsets plus 2 remote-only toolsets (copilot_spaces and github_support_docs_search) cover repos, issues, pull_requests, actions, code_quality, code_security, secret_protection, dependabot, discussions, governance, projects, and more (default enables 5: context, repos, issues, pull_requests, users). Any toolset can be mounted read-only or scoped via X-MCP-Toolsets / X-MCP-Tools."
  - q: "Do I need a Copilot subscription to use it?"
    a: "No — the server is MIT-licensed and the hosted remote is free with a GitHub account and a PAT. The one exception is the remote-only create_pull_request_with_copilot tool, which delegates work to the Copilot coding agent and requires a Copilot plan."
---

The GitHub MCP Server is GitHub's official bridge between agents and everything on github.com — and the most consequential MCP server for day-to-day development work. Issues become readable context, PRs become something the agent can review and update, Actions logs become debuggable, and security findings become fixable, all without leaving the session.

## Highlights

- **25 toolsets, enabled selectively** — 23 core toolsets (`context`, `repos`, `issues`, `pull_requests`, `actions`, `code_quality`, `code_security`, `secret_protection`, `dependabot`, `discussions`, `governance`, `projects`, and more; `default` enables 5) plus 2 remote-only (`copilot_spaces`, `github_support_docs_search`). Scope down to exact tools with `--tools` or `X-MCP-Tools` / `X-MCP-Toolsets` headers.
- **Read-only variants & Lockdown Mode** — append `/readonly` to any hosted URL for review-and-triage agents, and enable `--lockdown-mode` (`X-MCP-Lockdown: true`) on public repos to filter issues, PRs, and comments from non-push-access users as a best-effort prompt-injection defense.
- **Hosted or local (with browser OAuth)** — the free hosted remote at `api.githubcopilot.com/mcp` (and `copilot-api.<subdomain>.ghe.com/mcp` for GitHub Enterprise Cloud with data residency), or the same MIT server locally via Docker with zero-PAT browser OAuth (`GITHUB_OAUTH_CALLBACK_PORT=8085`) or PAT auth.
- **Per-toolset URLs & Insiders skills** — `…/mcp/x/issues` mounts a single toolset; `/insiders` (`X-MCP-Insiders: true`) or local `--features=skills` exposes 18 bundled workflow skills, and core tools emit MCP `2026-07-28` typed structured outputs.
- **Copilot handoff** — the remote-only `create_pull_request_with_copilot` tool delegates a task to the Copilot coding agent (Copilot subscription required).

## In an AI-assisted workflow

```bash
claude mcp add --transport http github https://api.githubcopilot.com/mcp \
  -H "Authorization: Bearer YOUR_GITHUB_PAT"
# then:
# > Triage the open issues labeled "bug", reproduce the top one, and draft a fix PR
```

The agent reads the issue thread, checks related PRs and CI runs, and works the task with real project state instead of your paraphrase of it.

> [!WARNING]
> The server can do whatever your token can. Use a fine-grained PAT scoped to the repos and permissions the agent actually needs (the docs' minimum: `repo`, `read:packages`, `read:org`), and prefer read-only toolsets for agents that shouldn't write. Then mirror those limits in [Claude Code's own permission rules](/guides/configuration/claude-code-settings-permissions) — `mcp__github__*` deny rules are your second fence.

## Good to know

MIT-licensed, ~35k GitHub stars (`v2.3.0`, verified November 2026), and actively developed by GitHub itself — the hosted remote went GA in late 2025 with OAuth 2.1 + PKCE. One Windows-specific gotcha from GitHub's own install guide: if `claude mcp add-json` fails with "Invalid input", use the `--transport http` form shown above instead. For driving GitHub from CI rather than a session, the same plumbing powers the [Claude Code GitHub Action](/guides/advanced/claude-code-ci-github-actions). Because GitHub's full toolset is large, check its schema footprint in our [MCP server token overhead benchmark](/guides/mcp/mcp-server-token-overhead-benchmark), compare it with peers in [the best MCP servers](/guides/mcp/best-mcp-servers-2026), or browse [GitHub MCP Server alternatives](/tools/github-mcp-server/alternatives).
