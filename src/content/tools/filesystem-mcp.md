---
name: "Filesystem MCP Server"
title: "Filesystem MCP Server"
description: "Official MCP reference server (@modelcontextprotocol/server-filesystem) for directory-scoped, read/write or read-only file access — no shell."
date: 2026-12-16
reviewed: 2026-12-16
url: "https://github.com/modelcontextprotocol/servers/tree/main/src/filesystem"
pricing: "open-source"
category: "mcp"
repo: "https://github.com/modelcontextprotocol/servers"
license: "MIT / Apache-2.0"
os: ["macOS", "Windows", "Linux"]
color: "cyan"
topics: ["mcp", "ai-safety-security"]
audience: ["developers"]
tags: ["mcp", "filesystem", "reference-server", "local-files", "sandbox"]
featured: false
sameAs:
  - "https://github.com/modelcontextprotocol/servers/tree/main/src/filesystem"
  - "https://www.npmjs.com/package/@modelcontextprotocol/server-filesystem"
related: ["tool:desktop-commander", "tool:serena", "tool:repomix", "guide:mcp-server-token-overhead-benchmark", "guide:claude-code-mcp-setup"]
alternativeTo: ["desktop-commander", "serena", "repomix", "claude-code", "goose"]
summary: "Filesystem MCP Server (@modelcontextprotocol/server-filesystem v2.4.3, inside modelcontextprotocol/servers) is the official Node.js reference server for reading, searching, moving, and editing local files over stdio. Unlike Desktop Commander, it has no shell execution and enforces strict CLI directory allowlists plus --read-only and --read-only-dir flags."
faq:
  - q: "How does Filesystem MCP Server differ from Desktop Commander?"
    a: "Desktop Commander extends the filesystem pattern with unrestricted local terminal/shell execution and process management. Filesystem MCP Server exposes file and directory tools only — no shell — and enforces explicit CLI-allowed directories, --read-only, and per-path --read-only-dir boundaries."
  - q: "Should I install Filesystem MCP Server inside Claude Code or Codex CLI?"
    a: "No. Both already ship native file reading, searching, and editing tools. In AgentsCamp's live tools/list benchmark, mounting Filesystem MCP adds 2,926 redundant o200k upfront tokens. Use it in chat clients like Claude Desktop or custom MCP hosts that lack native filesystem access."
  - q: "What license does Filesystem MCP Server use?"
    a: "The modelcontextprotocol/servers repository is in a transition model: new contributions are licensed under Apache-2.0, while legacy code contributed before the transition remains under MIT."
---

**Filesystem MCP Server** (`@modelcontextprotocol/server-filesystem`, v2.4.3 as of December 2026) is the official Node.js reference implementation for local file access inside `modelcontextprotocol/servers`. It is the foundation [Desktop Commander](/tools/desktop-commander) builds on — stripped down to strict, directory-scoped file operations with **no shell execution**.

## Highlights

- **Explicit CLI directory allowlists.** The server refuses to touch any path outside the directories passed on the command line (or via deprecated 2025-era MCP Roots). Passing directories via CLI works across both 2025-era (`initialize`) and 2026-07-28 (`server/discover`) stdio clients.
- **Server-enforced `--read-only` mode.** Passing `--read-only` omits every non-read-only tool (`write_file`, `edit_file`, etc.) from registration completely, so a client cannot even invoke them regardless of prompt or client-side permissions.
- **Per-path `--read-only-dir` protection.** Mix read-only reference folders with writable workspaces in one server. Symlinks are resolved before checking, and write tools re-verify directory identity to guard against rename races between check and write.
- **No terminal blast radius.** Because there is no command runner, an agent cannot escape directory constraints by executing `bash`, `curl`, or a Python script.

## In an AI-assisted workflow

Mount a writable project folder alongside a protected reference folder in a client without native file tools (such as Claude Desktop):

```json
{
  "mcpServers": {
    "filesystem": {
      "command": "npx",
      "args": [
        "-y",
        "@modelcontextprotocol/server-filesystem",
        "--read-only-dir",
        "/path/to/reference-docs",
        "/path/to/workspace"
      ]
    }
  }
}
```

Use `--read-only` alone when auditing a codebase or summarizing sensitive documents where you never want an accidental write.

## Trade-offs and when to skip

- **Redundant inside CLI coding agents.** In our [MCP server token overhead benchmark](/guides/mcp/mcp-server-token-overhead-benchmark) (see also the [MCP Token Overhead Calculator](/calculators/mcp-token-overhead)), Filesystem MCP loads **2,926 upfront o200k tokens** — wasted context inside [Claude Code](/tools/claude-code), [Codex CLI](/tools/codex-cli), or [Goose](/tools/goose), which already have native file tools.
- **No shell or test runner.** If you want an agent inside Claude Desktop to run `npm test` or tail a dev server, you need [Desktop Commander](/tools/desktop-commander) or a standalone agent.
- **Skip it** if you need LSP symbol navigation — use [Serena](/tools/serena) instead — or browse [Desktop Commander alternatives](/tools/desktop-commander/alternatives) for the full comparison.
