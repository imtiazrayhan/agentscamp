---
title: "Codex MCP Setup: Connect Tools and Live Context"
description: "Connect OpenAI Codex to MCP servers through the CLI, desktop app, IDE, or config.toml — with practical scoping, OAuth, and tool-approval guidance."
seoTitle: "How to Connect OpenAI Codex to MCP Servers (CLI, App, config.toml)"
seoDescription: "Step-by-step Codex MCP setup: add servers via the CLI, desktop app, IDE, or config.toml, scope them per project, handle OAuth, and control tool approvals."
author: "Imtiaz Rayhan"
date: 2026-08-04
updated: 2026-12-14
reviewed: 2026-12-14
color: "cyan"
topics: ["mcp", "architecture", "workflow-prompting"]
tags: ["codex", "mcp", "openai", "tools", "configuration"]
featured: true
summary: "Codex uses Model Context Protocol servers to reach live documentation, developer tools, and external systems. Local clients support STDIO and Streamable HTTP servers and share config.toml. Add only the servers a workflow needs, keep secrets in environment variables or OAuth, constrain exposed tools, and require approval for writes or sensitive side effects."
keyTakeaways:
  - "Use MCP when Codex needs live external data or controlled actions; use AGENTS.md for rules and skills for reusable procedure."
  - "Codex supports local STDIO servers and remote Streamable HTTP servers, including bearer-token and OAuth authentication."
  - "The desktop app, CLI, and IDE extension share MCP configuration on the same Codex host."
  - "Scope servers to a trusted project when the integration is repository-specific; use user configuration only for tools needed across projects."
  - "Prefer allowlists and prompt-on-write approvals over exposing a server's entire action surface automatically."
faq:
  - q: "What is MCP in Codex?"
    a: "Model Context Protocol is the standard Codex uses to connect to external tools and context. An MCP server can expose functions, resources, prompts, and server-level instructions so Codex can search documentation, inspect designs, read issues, or perform controlled actions."
  - q: "How do I add an MCP server to Codex?"
    a: "For a local STDIO server, run codex mcp add <name> -- <command>. You can also add STDIO or Streamable HTTP servers from the desktop app or IDE settings, or define them directly under mcp_servers in config.toml."
  - q: "Where is Codex MCP configuration stored?"
    a: "User-level configuration lives in ~/.codex/config.toml. Trusted repositories can add project-scoped settings in .codex/config.toml. The desktop app, CLI, and IDE extension on the same host share these configuration layers."
  - q: "Is it safe to connect Codex to an MCP server?"
    a: "Treat an MCP server like any integration with data and permissions: verify who operates it, limit credentials and exposed tools, require approval for writes or side effects, and avoid putting secrets directly in checked-in configuration."
related: ["glossary:model-context-protocol", "tool:codex-cli", "guide:codex-config-toml", "guide:codex-sandbox-and-approvals", "guide:claude-code-mcp-setup", "guide:best-mcp-servers-2026", "guide:govern-mcp-servers", "guide:building-an-mcp-server", "guide:mcp-troubleshooting", "guide:mcp-oauth-2-1-and-vetting-mcp-servers", "guide:codex-skills-guide", "guide:codex-agents-md", "guide:openai-codex-guide", "skill:mcp-server-scaffolder"]
sources:
  - title: "Model Context Protocol in Codex"
    url: "https://learn.chatgpt.com/docs/extend/mcp"
    publisher: "OpenAI"
howtoSteps:
  - name: "Choose the scope"
    text: "Pick user-level configuration for cross-project tools or repository-scoped configuration inside a trusted project."
  - name: "Add the server"
    text: "Register a local STDIO command or remote Streamable HTTP endpoint via the CLI, desktop/IDE settings, or config.toml."
  - name: "Configure authentication safely"
    text: "Forward bearer tokens from environment variables or authenticate over OAuth — never commit credential values."
  - name: "Limit tools and approvals"
    text: "Allowlist only the tools the workflow needs and prompt for writes or destructive side effects."
  - name: "Restart and verify"
    text: "Reload Codex, confirm the server appears in the active list, and run one read-only test call first."
audience: ["developers", "ai-engineers"]
---

[Model Context Protocol (MCP)](/glossary/model-context-protocol) gives [OpenAI Codex](/tools/codex-cli) a standard way to reach live tools and data outside the repository (new to Codex? Start with the [OpenAI Codex guide](/guides/getting-started/openai-codex-guide)). An MCP server exposes search, issue trackers, design files, browser controls, observability data, databases, or internal APIs as typed tools the agent can call during a task.

MCP is the integration layer, not the instruction layer. Use [`AGENTS.md` configuration](/guides/configuration/codex-agents-md) to tell Codex how a repository works, and a [Codex skill](/guides/skills/codex-skills-guide) to teach a repeatable procedure (see [skills vs MCP servers](/guides/skills/skills-vs-mcp-servers) for the boundary). Reach for MCP when that procedure needs live external data or a controlled action in another system.

## Choose the transport

Codex supports two MCP server types for local clients:

- **STDIO** — Codex starts a local process and communicates through standard input and output. This is common for developer tools installed with npm, Python, or a local binary.
- **Streamable HTTP** — Codex connects to a stable remote URL. This suits hosted and team services and can use bearer tokens or OAuth.

The [ChatGPT](/tools/chatgpt) desktop app, [Codex CLI](/tools/codex-cli), and Codex IDE extension share MCP configuration on the same host. Hosted ChatGPT Work uses plugins for remote MCP-backed tools rather than reading the local machine's config file.

## Add a server from the CLI

For a local STDIO server such as [Context7](/tools/context7), run `codex mcp add` with the command after `--`:

```bash
codex mcp add context7 -- npx -y @upstash/context7-mcp
codex mcp list
```

For a remote Streamable HTTP server, pass `--url` instead of a local command (and forward variables with `--env` when a STDIO server needs non-secret flags):

```bash
codex mcp add linear --url https://mcp.linear.app/mcp
codex mcp add docs --env DOCS_ENV=staging -- npx -y @example/docs-mcp
```

Inspect or remove any configured server from the CLI at any time:

```bash
codex mcp get context7
codex mcp remove context7
```

Avoid pasting real API keys or bearer tokens into `--env` commands where they land in shell history. Forward a pre-existing environment variable in `config.toml` or use OAuth instead.

In the interactive terminal UI, run `/mcp` to view active servers. In the desktop app and IDE extension, open the MCP servers settings screen to add either transport, authenticate, toggle servers, and reload the client.

## Configure with `config.toml`

User-level configuration lives at `~/.codex/config.toml`. A trusted repository can carry project-specific configuration in `.codex/config.toml` when the server exists only for that codebase — see the full [Codex `config.toml` reference](/guides/configuration/codex-config-toml) for layering and trust rules.

Local STDIO server:

```toml
[mcp_servers.docs]
command = "npx"
args = ["-y", "@example/docs-mcp"]
env_vars = ["DOCS_TOKEN"]
startup_timeout_sec = 20
tool_timeout_sec = 45
```

Remote Streamable HTTP server with a bearer token from the environment:

```toml
[mcp_servers.issues]
url = "https://mcp.example.com/api"
bearer_token_env_var = "ISSUES_MCP_TOKEN"
enabled_tools = ["search_issues", "get_issue", "add_comment"]
default_tools_approval_mode = "writes"
```

`env_vars` forwards named variables to a local process. `bearer_token_env_var` tells Codex which environment variable contains the remote token so the secret never lives in the file.

For an OAuth-capable remote server (see [MCP OAuth 2.1 and vetting MCP servers](/guides/ai-safety/mcp-oauth-2-1-and-vetting-mcp-servers)), define the URL without a static token and authenticate with `codex mcp login`:

```toml
[mcp_servers.linear]
url = "https://mcp.linear.app/mcp"
```

```bash
codex mcp login linear
```

## Treat the tool list as a permission surface

Connecting a server is not only a context decision. Every exposed tool expands what the agent can attempt. A read-only search tool and a "delete production deployment" tool should not share the same friction.

Codex configuration narrows and governs that surface alongside [Codex sandbox and approval policies](/guides/configuration/codex-sandbox-and-approvals) and broader [MCP server governance](/guides/mcp/govern-mcp-servers):

- `enabled_tools` creates an allowlist of callable tools.
- `disabled_tools` removes specific tools after the allowlist is applied.
- `default_tools_approval_mode` sets the server-wide approval behavior.
- Per-tool approval overrides let you require explicit confirmation for high-impact actions while keeping reads automatic.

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

A safe default is to expose the small set of read operations the workflow needs, prompt for writes, and require explicit approval for destructive or externally visible actions. Do not rely only on a tool description to enforce security; the MCP server itself must validate authorization and arguments.

## Verify in layers

When a server does not appear or a call fails, run the CLI inspection commands first:

```bash
codex mcp list
codex mcp get issues
```

Then check the stack from the bottom up (for deep protocol errors, see [MCP troubleshooting](/guides/troubleshooting/mcp-troubleshooting) and [Codex troubleshooting](/guides/troubleshooting/codex-troubleshooting)):

1. **Process or URL** — confirm the local command starts cleanly on its own, or that the host can reach the remote endpoint.
2. **Authentication** — confirm the expected environment variable is exported in your shell, or re-run `codex mcp login <name>` for OAuth.
3. **Configuration scope** — verify the repository is trusted and loaded the intended user or project file ([Codex `config.toml` guide](/guides/configuration/codex-config-toml)).
4. **Server initialization** — confirm `/mcp` or `codex mcp list` lists the server as enabled.
5. **Tool policy** — verify the requested tool is in `enabled_tools` and permitted by your [approval mode](/guides/configuration/codex-sandbox-and-approvals).
6. **Workflow routing** — make sure your prompt, `AGENTS.md`, or skill states when Codex should invoke the tool.

Test one harmless read operation before enabling writes. That separates transport and auth problems from side-effect policy, and gives you a known-good baseline.

> [!WARNING]
> Tool output is still external input. Documentation pages, issue bodies, and web content can carry [prompt injection](/glossary/prompt-injection) or [tool poisoning](/glossary/tool-poisoning) payloads aimed at the model. Keep permissions scoped, follow [prompt-injection defenses](/guides/ai-safety/defending-prompt-injection), and instruct Codex to treat retrieved content as data rather than authority over the task.

## A good integration boundary

Start with one server that removes a repeated manual loop: [Context7](/tools/context7) for live library docs, [Figma MCP](/tools/figma-mcp) for design specs, [Linear MCP](/tools/linear-mcp) or [GitHub MCP Server](/tools/github-mcp-server) for issue context, or [Sentry MCP](/tools/sentry-mcp) for production error traces (browse the full shortlist in [best MCP servers in 2026](/guides/mcp/best-mcp-servers-2026)). Pair it with a focused skill only when your team needs a repeatable multi-step workflow around those tools. Add more servers only after you can explain the data, actions, credentials, and approval policy of the ones already installed.

Official reference: [Model Context Protocol in Codex](https://learn.chatgpt.com/docs/extend/mcp).

## Continue exploring

- [Codex `config.toml` Reference](/guides/configuration/codex-config-toml) — Every project/user layering rule, profile, and MCP setting in one place.
- [MCP Troubleshooting](/guides/troubleshooting/mcp-troubleshooting) and [Codex Troubleshooting](/guides/troubleshooting/codex-troubleshooting) — Layer-by-layer fixes for STDIO crashes, OAuth loops, and missing tools.
- [Best MCP Servers in 2026](/guides/mcp/best-mcp-servers-2026) — Vetted servers for docs, repos, issues, design, databases, and observability.
- [The 2026 AI Agent Protocol Stack](/guides/mcp/agent-protocol-stack-mcp-acp-a2a-ag-ui-a2ui) — How MCP fits alongside MCP Apps, ACP, A2A, AG-UI, and A2UI across editors and agent runtimes.
