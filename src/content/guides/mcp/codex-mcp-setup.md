---
title: "Codex MCP Setup: Connect Tools and Live Context"
description: "Connect OpenAI Codex to STDIO and Streamable HTTP MCP servers via CLI, desktop app, IDE, or config.toml—with bearer env vars, OAuth, allowlists, and token budgets."
seoTitle: "How to Connect OpenAI Codex to MCP Servers (CLI, App, config.toml)"
seoDescription: "Step-by-step Codex MCP setup: codex mcp add flags, config.toml allowlists, bearer env vars, OAuth 2.1, startup token costs, and layer-by-layer debugging."
author: "Imtiaz Rayhan"
date: 2026-08-04
updated: 2026-12-15
reviewed: 2026-12-15
color: "cyan"
topics: ["mcp", "architecture", "workflow-prompting"]
tags: ["codex", "mcp", "openai", "tools", "configuration"]
featured: true
summary: "OpenAI Codex shares MCP config across CLI, desktop app, and IDE via ~/.codex/config.toml and trusted project .codex/config.toml files. Wire servers with codex mcp add (--url, --bearer-token-env-var, OAuth), scope tool allowlists to prevent both blast-radius leaks and startup token bloat, and prompt on writes."
keyTakeaways:
  - "MCP connects Codex to live external tools and data; keep static repo rules in AGENTS.md and reusable workflows in Codex skills."
  - "Every attached MCP server taxes startup context: AgentsCamp's live benchmark measured 3,940–7,143 tokens for single tool-heavy servers (33,874 tokens across 16 servers)—so enabled_tools allowlists and project-scoped .codex/config.toml save both tokens and blast radius."
  - "codex mcp add supports STDIO commands after -- and Streamable HTTP endpoints via --url, plus direct --bearer-token-env-var and OAuth client flags (--oauth-client-id, --oauth-client-registration, --oauth-resource)."
  - "Never paste live secrets into --env flags where they end up in shell history—forward pre-existing shell variables with env_vars or bearer_token_env_var in config.toml, or use codex mcp login/logout for OAuth."
  - "Separate reads from writes with default_tools_approval_mode = \"writes\" and per-tool approval_mode = \"always\" overrides on destructive operations."
faq:
  - q: "What is MCP in Codex?"
    a: "Model Context Protocol is the open integration layer OpenAI Codex uses to call external tools and retrieve live context—docs, issue trackers, databases, design specs, or observability traces—from local STDIO processes or remote Streamable HTTP servers."
  - q: "How do I add an MCP server to Codex?"
    a: "Run codex mcp add <name> -- <command> for a local STDIO server, or codex mcp add <name> --url <endpoint> (optionally with --bearer-token-env-var <ENV_VAR>) for a remote Streamable HTTP server. You can also configure servers in the desktop app/IDE UI or directly under [mcp_servers.<name>] in config.toml."
  - q: "Where is Codex MCP configuration stored?"
    a: "User-wide servers live in ~/.codex/config.toml; repository-specific servers live in .codex/config.toml inside a trusted project. The Codex CLI, ChatGPT desktop app, and IDE extension on the same host read the same layered config."
  - q: "Why is my project .codex/config.toml MCP server not loading?"
    a: "Two usual culprits: the repository has not been marked trusted in Codex yet (untrusted repos ignore project config for security), or a cold npx -y STDIO launch timed out before initialization finished (raise startup_timeout_sec or pre-install the package)."
  - q: "Is it safe to connect Codex to an MCP server?"
    a: "Only when treated as a privileged integration: vet who operates the server, keep credentials in env vars or OAuth, expose only required tools via enabled_tools, require approvals on writes/deletes, and treat retrieved web or issue text as untrusted data that can contain prompt injections."
related: ["glossary:model-context-protocol", "tool:codex-cli", "guide:codex-config-toml", "guide:codex-sandbox-and-approvals", "guide:claude-code-mcp-setup", "guide:best-mcp-servers-2026", "guide:govern-mcp-servers", "guide:building-an-mcp-server", "guide:mcp-troubleshooting", "guide:mcp-oauth-2-1-and-vetting-mcp-servers", "guide:codex-skills-guide", "guide:codex-agents-md", "guide:openai-codex-guide", "skill:mcp-server-scaffolder"]
sources:
  - title: "Model Context Protocol in Codex"
    url: "https://learn.chatgpt.com/docs/extend/mcp"
    publisher: "OpenAI"
howtoSteps:
  - name: "Pick user vs. project scope"
    text: "Put cross-repo utilities in ~/.codex/config.toml and repository-specific integrations in a trusted repo's .codex/config.toml so you don't pay startup token overhead everywhere."
  - name: "Register the transport via CLI or config.toml"
    text: "Use codex mcp add <name> -- <cmd> for local STDIO or --url <endpoint> for remote Streamable HTTP."
  - name: "Wire credentials without shell-history leaks"
    text: "Use --bearer-token-env-var, config.toml env_vars, or OAuth (codex mcp login)—never pass raw secrets in --env or committed files."
  - name: "Narrow exposed tools and approval friction"
    text: "Set enabled_tools, disabled_tools, default_tools_approval_mode = \"writes\", and per-tool approval_mode = \"always\" on destructive actions."
  - name: "Verify with one read-only call first"
    text: "Run codex mcp list and codex mcp get <name>, then test a harmless read call before allowing writes."
audience: ["developers", "ai-engineers"]
---

Wiring five MCP servers globally into [OpenAI Codex](/tools/codex-cli) sounds convenient until two real issues show up: a tool-heavy server silently eats thousands of context tokens on every turn even when you aren't using it, and an overly broad token gives the agent write access to production issues or databases without an approval gate.

[Model Context Protocol (MCP)](/glossary/model-context-protocol) is the integration layer (new to Codex? Start with the [OpenAI Codex guide](/guides/getting-started/openai-codex-guide)). Keep durable repo conventions in [`AGENTS.md`](/guides/configuration/codex-agents-md) and repeatable procedures in [Codex skills](/guides/skills/codex-skills-guide) (see [skills vs MCP servers](/guides/skills/skills-vs-mcp-servers)). Add an MCP server only when Codex needs live external data or controlled side effects in another system.

## Transport choice and where config lives

Local Codex clients—the [ChatGPT](/tools/chatgpt) desktop app, [Codex CLI](/tools/codex-cli), and IDE extension—share the same MCP config on a host across two transports (hosted ChatGPT Work uses plugins for remote MCP tools instead of local TOML files):
- **STDIO:** Codex spawns a local child process (`npx`, `uvx`, or a local binary) over stdin/stdout. Best for local dev utilities; watch cold-start downloads on slow networks.
- **Streamable HTTP:** Codex talks to a remote URL using bearer tokens or OAuth 2.1. Best for shared team SaaS and internal gateways.

Store cross-project tools in `~/.codex/config.toml` and repo-specific tools in a trusted project's `.codex/config.toml` (see the full [Codex `config.toml` reference](/guides/configuration/codex-config-toml)). Scoping matters for context efficiency too: in AgentsCamp's live [MCP token overhead benchmark](/calculators/mcp-token-overhead), a single tool-rich server like Chrome DevTools MCP (33 tools, 6,924 tokens) or Supabase MCP (36 tools, 7,143 tokens) burns thousands of tokens before your first prompt, and 16 mainstream servers combined hit **33,874 startup tokens**.

## Adding and inspecting servers from the CLI

Verified directly against `codex mcp --help` and `codex mcp add --help`, the CLI covers the full lifecycle (`list`, `get`, `add`, `remove`, `login`, `logout`) without requiring manual TOML edits for common cases:

```bash
# 1. Local STDIO server (example: Context7 live docs)
codex mcp add context7 -- npx -y @upstash/context7-mcp

# 2. Remote Streamable HTTP server with bearer token read from an env var (no secret in history)
codex mcp add issues --url https://mcp.example.com/api --bearer-token-env-var ISSUES_MCP_TOKEN

# 3. Remote OAuth-backed server (Linear)
codex mcp add linear --url https://mcp.linear.app/mcp
codex mcp login linear

# 4. Inspect, log out, or remove
codex mcp list
codex mcp get issues
codex mcp logout linear
codex mcp remove context7
```

For pre-registered enterprise OAuth clients or custom resource scopes, `codex mcp add` also exposes `--oauth-client-id`, `--oauth-client-secret`, `--oauth-client-registration <auto|cimd|dcr>`, and `--oauth-resource`, while `-c <key=value>` overrides a single TOML setting on the fly without editing `config.toml`.

**Never paste real API keys into `--env KEY=secret`**—that writes the credential straight into `~/.zsh_history`. Use `--env` only for non-secret flags (`DOCS_ENV=staging`), and forward real secrets via `--bearer-token-env-var` or `env_vars` in `config.toml`. Inside the interactive TUI, run `/mcp` to see loaded servers; in the desktop app and IDE extension, manage and reload servers from MCP settings.

## Hardening `config.toml` as a permission and token boundary

Every exposed tool widens both your attack surface and startup token footprint. Narrow every server directly in `~/.codex/config.toml` or `.codex/config.toml` alongside [Codex sandbox and approval policies](/guides/configuration/codex-sandbox-and-approvals) and [MCP server governance](/guides/mcp/govern-mcp-servers):

Local STDIO server with forwarded secret env var and explicit timeouts:

```toml
[mcp_servers.docs]
command = "npx"
args = ["-y", "@example/docs-mcp"]
env_vars = ["DOCS_TOKEN"]
startup_timeout_sec = 20
tool_timeout_sec = 45
```

Remote Streamable HTTP server with allowlist, denylist, write prompting, and a mandatory confirmation on destructive actions:

```toml
[mcp_servers.issues]
url = "https://mcp.example.com/api"
bearer_token_env_var = "ISSUES_MCP_TOKEN"
enabled_tools = ["search_issues", "get_issue", "add_comment", "close_issue"]
disabled_tools = ["delete_issue"]
default_tools_approval_mode = "writes"

[mcp_servers.issues.tools.close_issue]
approval_mode = "always"
```

For OAuth servers (see [MCP OAuth 2.1 and vetting MCP servers](/guides/ai-safety/mcp-oauth-2-1-and-vetting-mcp-servers)), omit `bearer_token_env_var` and authenticate interactively with `codex mcp login <name>`:

```toml
[mcp_servers.linear]
url = "https://mcp.linear.app/mcp"
```

Do not rely on tool descriptions or client-side prompts as your only security layer—the upstream MCP server must still enforce authentication and argument authorization server-side.

## Four real failure modes (and layer-by-layer debugging)

When a server fails to show up or errors on invocation, run `codex mcp list` and `codex mcp get <name>` first, then check these four most frequent real-world failures (for deeper traces, see [MCP troubleshooting](/guides/troubleshooting/mcp-troubleshooting) and [Codex troubleshooting](/guides/troubleshooting/codex-troubleshooting)):

| Failure symptom | Usual root cause | Fix |
| --- | --- | --- |
| Project `.codex/config.toml` server missing | Repo is not marked trusted in Codex | Trust the workspace or move cross-repo tools to `~/.codex/config.toml` |
| STDIO server fails on first boot | Cold `npx -y` download exceeds `startup_timeout_sec` | Pre-install the binary locally or raise `startup_timeout_sec` |
| `401 Unauthorized` on HTTP server | Env var not exported in the shell that launched Codex, or stale OAuth token | Verify `echo "${ISSUES_MCP_TOKEN:+set}"`, or re-run `codex mcp login <name>` |
| Tool exists on server but Codex can't call it | Missing from `enabled_tools` or blocked by `disabled_tools` / approval policy | Check `codex mcp get <name>` and test one read-only tool call first |

Walk the stack bottom-up: (1) run the STDIO command or curl the HTTP endpoint directly outside Codex, (2) verify exported env vars or OAuth login, (3) confirm workspace trust and active config scope, (4) check `/mcp` or `codex mcp list`, (5) inspect `enabled_tools` and approval rules, and (6) confirm your prompt or `AGENTS.md` actually tells Codex when to invoke the tool. Always verify one read-only tool before enabling write operations.

> [!WARNING]
> Retrieved docs, GitHub issues, and web pages are untrusted external input that can embed [prompt injection](/glossary/prompt-injection) or [tool poisoning](/glossary/tool-poisoning) payloads. Keep tool lists tight, apply [prompt-injection defenses](/guides/ai-safety/defending-prompt-injection), and instruct Codex to treat MCP tool outputs as data rather than instructions.

## Start with one server, not ten

Pick one server that eliminates a copy-paste loop you hit every day: [Context7](/tools/context7) for live library docs, [Figma MCP](/tools/figma-mcp) for design specs, [Linear MCP](/tools/linear-mcp) or [GitHub MCP Server](/tools/github-mcp-server) for issue context, or [Sentry MCP](/tools/sentry-mcp) for stack traces (compare vetted options in [best MCP servers in 2026](/guides/mcp/best-mcp-servers-2026)). Add a second server only once you can state the exact data, credentials, token cost, and approval rules of the first.

Official reference: [Model Context Protocol in Codex](https://learn.chatgpt.com/docs/extend/mcp).

## Continue exploring

- [Codex `config.toml` Reference](/guides/configuration/codex-config-toml) — Every project/user layering rule, profile, and MCP setting in one place.
- [MCP Troubleshooting](/guides/troubleshooting/mcp-troubleshooting) and [Codex Troubleshooting](/guides/troubleshooting/codex-troubleshooting) — Layer-by-layer fixes for STDIO crashes, OAuth loops, and missing tools.
- [Best MCP Servers in 2026](/guides/mcp/best-mcp-servers-2026) — Vetted servers for docs, repos, issues, design, databases, and observability.
- [The 2026 AI Agent Protocol Stack](/guides/mcp/agent-protocol-stack-mcp-acp-a2a-ag-ui-a2ui) — How MCP fits alongside MCP Apps, ACP, A2A, AG-UI, and A2UI across editors and agent runtimes.
