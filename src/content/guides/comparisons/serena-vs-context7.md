---
title: "Serena vs Context7 (2027): Codebase LSP Intelligence vs Library Docs MCP"
description: "Serena vs Context7 for 2027: local LSP symbol navigation across 40+ languages (essential for OpenCode 2) vs hosted version-pinned library docs (1,138 tokens)."
seoTitle: "Serena vs Context7 (2027): Codebase LSP vs Library Docs MCP"
seoDescription: "Serena vs Context7 for 2027: local LSP symbol edits across 40+ languages vs hosted version-pinned library docs (1,138 tokens), GPL-3.0 licensing, and pairing."
author: "Imtiaz Rayhan"
date: "2026-12-14"
updated: "2026-12-31"
reviewed: "2026-12-31"
color: "green"
depth: standard
topics: ["mcp", "coding-languages", "architecture"]
audience: ["developers", "ai-engineers"]
tags: ["comparison", "versus", "mcp", "coding", "context-engineering"]
keywords: ["serena vs context7", "context7 vs serena", "serena mcp", "context7 mcp", "best mcp for large codebase 2027", "lsp mcp vs docs mcp"]
summary: "Updated Dec 31, 2026 for 2027: Serena and Context7 solve opposite halves of coding context. Serena runs locally via LSP across 40+ languages (GPL-3.0-or-later v2.0+), making it the go-to LSP layer for Claude Code, Codex CLI, and OpenCode 2 (which dropped V1's built-in LSP). Context7 fetches version-pinned library docs (1,138 tokens). Run Context7 everywhere; add Serena on large repos."
keyTakeaways:
  - "Serena and Context7 are complements, not rivals: Serena gives your agent LSP symbol navigation and surgical editing inside your own repository, while Context7 injects current, version-pinned documentation for third-party libraries your code imports."
  - "Serena became even more relevant heading into 2027 because OpenCode 2 (v2.6.7, 233k+ stars) dropped V1's built-in LSP tools—leaving Serena as the clean local LSP MCP drop-in for OpenCode 2, Claude Code (v2.1.354), and Codex CLI (v0.180.0)."
  - "Context7 is instant, zero-LSP hosted HTTP (or stdio) and helps on every repo size, costing 1,138 o200k tokens for 2 tools in our live benchmark (though Claude Code's deferred tool search avoids paying upfront, and 14 of 20 major docs sites also return free Markdown via Accept: text/markdown)."
  - "Serena runs 100% locally over stdio (Python 3.11–3.14 + uv) across 40+ languages so source code never leaves your machine, but built-in grep/file reads are usually faster on small repositories under ~20k lines."
  - "Watch the licensing split: Serena v2.0+ (October 2026) relicensed from MIT to GPL-3.0-or-later (SolidLSP remains MIT), while Context7's client/CLI is MIT over Upstash's private crawl and API backend."
  - "Inside Claude Code, Codex, or Cursor, always start Serena with --context claude-code (or ide/codex) so it disables redundant file/shell tools and saves prompt tokens."
faq:
  - q: "Does Serena replace Context7, or should I use both?"
    a: "Neither replaces the other — on medium-to-large codebases, most developers run both together. Serena only understands symbols inside your own local repository (and free LSP find_declaration rarely reaches external packages); Context7 only fetches documentation for third-party frameworks and SDKs (and knows nothing about your uncommitted code)."
  - q: "Which one should I install first if I only want one MCP server?"
    a: "Install Context7 first. It takes 30 seconds over hosted HTTP, works identically on every language and repo size, and immediately stops coding agents from hallucinating deprecated framework APIs. Add Serena once your repository grows large enough that text grep misses symbol references or burns too many file-read tokens."
  - q: "How many context tokens do Context7 and Serena consume?"
    a: "In our live November 25, 2026 benchmark, Context7 v4.8.0 used 1,138 o200k tokens across 2 tools (resolve-library-id at 572 tokens and query-docs at 564 tokens). Serena was not included in that 16-server benchmark run, so we do not quote a synthetic schema count — in practice, pass --context claude-code to disable Serena's redundant file/shell tools, or test v2's beta single-tool serena_repl mode."
  - q: "Is Serena free and open source?"
    a: "Serena's core MCP server and free LSP backend are open source under GPL-3.0-or-later as of v2.0.0 (relicensed from MIT on October 13, 2026; SolidLSP stays MIT). Running it locally is free with no API key; an optional JetBrains IDE Plugin backend is paid (with a free trial) for advanced refactorings like move/inline and type hierarchy."
  - q: "Does Context7 work on private repositories?"
    a: "The Context7 Free plan (1,000 API calls/month with a free API key, plus 20 bonus calls/day when capped, as of December 2026) covers public libraries only. Private-repository indexing requires Context7 Pro or Enterprise — or an alternative like Ref Context."
  - q: "When is Serena overkill?"
    a: "In repositories under roughly 20,000 lines, Claude Code's or Cursor's native ripgrep and file reads are usually faster than installing uv, Python 3.11–3.14, and language-server dependencies. Serena pays off once cross-file symbol renaming, finding every caller, and avoiding whole-file reads save real time and tokens."
sources:
  - title: "Serena Documentation"
    url: "https://oraios.github.io/serena"
    publisher: "Oraios"
  - title: "Serena GitHub Repository"
    url: "https://github.com/oraios/serena"
    publisher: "Oraios"
  - title: "Context7 Documentation"
    url: "https://context7.com/docs"
    publisher: "Upstash"
  - title: "Context7 GitHub Repository"
    url: "https://github.com/upstash/context7"
    publisher: "Upstash"
related: ["tool:serena", "tool:context7", "guide:best-mcp-servers-for-coding", "guide:best-mcp-servers-2026", "guide:mcp-server-token-overhead-benchmark", "guide:claude-code-mcp-setup", "guide:context-engineering", "glossary:model-context-protocol", "tool:ref-tools", "tool:deepwiki-mcp", "tool:gitmcp", "tool:claude-context", "agent:refactoring-specialist"]
---

Developers routinely search **"Serena vs Context7"** because both sit near the top of every coding [Model Context Protocol (MCP)](/glossary/model-context-protocol) shortlist and both promise sharper code with fewer wasted tokens. In reality, comparing them as mutually exclusive picks is a category mistake: **[Serena](/tools/serena) operates on your own codebase's symbol graph**, while **[Context7](/tools/context7) fetches version-pinned documentation for external libraries**.

Running Serena will never stop an agent from inventing a removed Next.js 16 or Stripe SDK parameter; running Context7 will never tell an agent every file in your monorepo that calls `calculateTax()`. Understanding that boundary makes the decision obvious — install **Context7** everywhere, and layer **Serena** on top once your repository outgrows text grep.

## Where each project stands entering 2027 (checked Dec 31, 2026)

| Dimension | [Serena](/tools/serena) | [Context7](/tools/context7) |
| --- | --- | --- |
| **Maker** | Oraios AI | Upstash |
| **Latest version** | `v2.1.0` (Oct 19, 2026; `v2.0.0` Oct 13) | `v4.8.0` (probed Nov 25, 2026) |
| **License** | **GPL-3.0-or-later** (`v2.0+`; SolidLSP MIT; CLA required) | **MIT** (MCP client, `ctx7` CLI, SDKs) over **private** crawl/API backend |
| **GitHub stars** | ~31,700 | ~66,000 |
| **Execution model** | 100% local stdio (`uv` + Python 3.11–3.14 + LSPs) or local Streamable HTTP | Hosted Streamable HTTP (`mcp.context7.com/mcp`) or local stdio proxy (`npx`) |
| **Pricing & auth** | Free open-source LSP backend (no account/key); optional paid JetBrains Plugin | Freemium: anonymous throttled; Free key = 1,000 calls/mo (public repos); Pro/Enterprise for private repos |

*Versions, star counts, and plan quotas verified from vendor docs and repos as of December 2026.*

## Opposite halves of the coding-context problem

Think of a coding agent's [context window](/glossary/context-window) as pulling from two completely separate worlds:

- **Internal context (Serena):** Classes, functions, references, declarations, diagnostics, and symbol edits *inside your own repository*. Serena wraps language servers (via SolidLSP) across 40+ languages so the model reads and rewrites exact symbols instead of grepping substrings and ingesting 800-line files.
- **External context (Context7):** Up-to-date, version-specific API references and examples *outside your repository* (frameworks, ORMs, cloud SDKs, UI libraries). Context7 pulls fresh snippets for the exact package version in your `package.json` or `pyproject.toml` so training-data cutoff drift stops breaking builds.

## Feature comparison

| Capability | [Serena](/tools/serena) | [Context7](/tools/context7) |
| --- | --- | --- |
| **Reads & edits your local repo** | Yes (`find_symbol`, `find_referencing_symbols`, `replace_symbol_body`, `rename_symbol`, `safe_delete_symbol`) | No — read-only documentation lookup |
| **Fetches third-party library docs** | No (free LSP `find_declaration` rarely reaches external packages) | Yes — thousands of version-pinned public libraries (+ private repos on Pro) |
| **Languages / ecosystems** | 40+ languages via LSP (Python, TS/JS, Go, Rust, Java, C/C++, C#, Swift, Kotlin, Terraform, etc.) | Language-agnostic (any indexed library, framework, or SDK docs) |
| **Data privacy** | 100% local — source code never leaves your machine | Sends library queries to Upstash's hosted API (private repos require Pro/Enterprise) |
| **Setup friction** | Medium — requires `uv`, Python 3.11–3.14, language toolchains, and pre-indexing on large repos | Minimal — single `claude mcp add` remote URL (or `npx ctx7 setup --claude`) |
| **Schema token cost (`o200k`)** | Not measured in our 16-server benchmark; reduce via `--context claude-code` or beta 1-tool `serena_repl` | **1,138 tokens** across 2 tools (`resolve-library-id` 572 + `query-docs` 564) |
| **Non-MCP alternatives from same vendor** | Paid JetBrains IDE Plugin backend (no Rider/CLion) | `ctx7` CLI and agent-skills mode |

## Serena: best for surgical navigation and edits in large codebases

[Serena](/tools/serena) gives terminal and IDE coding agents true semantic code intelligence via Language Server Protocol. Instead of asking [Claude Code](/tools/claude-code) to grep for `parseConfig` and read six unrelated matches, Serena resolves the exact symbol definition, finds every caller across 40+ languages, checks compiler diagnostics, and replaces only the target symbol body.

```bash
# Install via uv (Python 3.11–3.14) and connect in Claude Code context mode
uv tool install -p 3.13 serena-agent
serena init
claude mcp add --scope user serena -- \
  serena start-mcp-server --context claude-code --project-from-cwd
```

Key capabilities and trade-offs:
- **Host-aware `--context` flag & OpenCode 2 pairing:** Passing `--context claude-code` (or `ide`/`codex`) turns off Serena's redundant file-read and shell tools so they do not compete with your harness's native tools. Because **[OpenCode 2](/tools/opencode) (`v2.6.7`) dropped V1's built-in LSP tools**, Serena is now also the standard local LSP companion for OpenCode 2 on large repositories.
- **Two interfaces:** Classic multi-tool symbol mode, or v2's `serena_repl` (in beta as of December 2026), which collapses multi-step symbol queries into a single Python-execution MCP tool.
- **License & setup caveats:** Serena v2.0+ relicensed from MIT to **GPL-3.0-or-later** (fine for local developer use, needs legal review before bundling/redistributing; SolidLSP stays MIT). Large repositories benefit from `serena project index` ahead of time and `export MCP_TIMEOUT=60000`. Note also that `serena_repl` is steering rather than a security sandbox, optional `serena-hooks` remain alpha as of December 2026, and Serena warns against installing via third-party MCP marketplaces due to stale commands.

**Verdict:** Worth every minute of setup on medium-to-large multi-file repos where symbol-accurate references and refactors beat text search; unnecessary overhead on tiny scripts or single-service repos under ~20k lines.

## Context7: best default for killing hallucinated library APIs

[Context7](/tools/context7) focuses on one universal failure mode: LLMs writing last year's API syntax. Its two tools (`resolve-library-id` and `query-docs`) fetch version-pinned documentation snippets straight into context with zero local indexing or toolchain setup.

```bash
# Hosted Streamable HTTP with a free dashboard API key
claude mcp add --scope user --transport http context7 \
  https://mcp.context7.com/mcp \
  -H "Authorization: Bearer $CONTEXT7_API_KEY"
```

Key capabilities and trade-offs:
- **Zero-friction setup across every stack:** Works identically whether you write TypeScript, Python, Rust, Swift, or Terraform — and ships a `ctx7` CLI and skills mode if you want to skip MCP altogether.
- **Live token footprint:** In our November 25, 2026 [MCP Server Token Overhead Benchmark](/guides/mcp/mcp-server-token-overhead-benchmark), Context7 `v4.8.0` used **1,138 `o200k` tokens** (`0.57%` of a 200K window) — small in absolute terms, yet **569 tokens per tool** (the highest per-tool schema verbosity of all 16 servers tested, **6.6x heavier** than [Ref Context](/tools/ref-tools) at 172 tokens and **4.4x heavier** than [DeepWiki MCP](/tools/deepwiki-mcp) at 256 tokens).
- **Hosted & rate-limit caveats:** Upstash's crawl/API backend is private (cannot self-host). Anonymous use hits low limits fast; a free API key gives 1,000 calls/month on public libraries (plus 20 bonus calls/day when capped as of December 2026), while private repo docs require Pro or Enterprise.

**Verdict:** The single highest-leverage first MCP server for almost every developer — zero maintenance, immediate accuracy lift on fast-moving frameworks.

## Which one should you use?

| If you… | Use | Why |
| --- | --- | --- |
| Want one zero-setup MCP server that helps on every repo today | **Context7** | Fixes stale/hallucinated library APIs in 30 seconds with no Python or LSP toolchain |
| Work in a 50k+ line monorepo doing cross-file refactors or renames | **Both (Context7 + Serena)** | Context7 handles external library APIs; Serena handles internal LSP symbols and safe edits |
| Must keep 100% of code queries local with zero cloud API calls | **Serena** | Runs entirely locally over stdio with no account, API key, or external traffic |
| Work mostly on small repos (<20k lines) with fast-moving frameworks | **Context7 only** | Native ripgrep + file reads already cover small repos without Serena's LSP startup cost |
| Need external docs on a tight token budget or with uploaded PDFs | **Ref Context** (instead of Context7) | 172 `o200k` tokens (6.6x leaner than Context7), supports private repos + PDFs (credit-billed) |

## Pairing Serena and Context7 cleanly

Because their tools do not overlap, pairing them requires just two habits:

1. **Install Context7 at `--scope user`** (useful across every repository you open).
2. **Install Serena at `--scope project` with `--context claude-code`** only in repositories large enough to benefit from LSP symbol resolution, and run `serena project index` once so startup stays snappy.
3. **Keep procedures in skills and agents:** Let Serena supply exact symbols and Context7 supply current APIs while our [refactoring-specialist](/agents/developer-tools/refactoring-specialist) agent or [refactoring skills](/guides/skills/best-claude-skills-for-refactoring) enforce small, test-verified steps.

## Also consider

### Ref Context, DeepWiki MCP, and GitMCP (Context7 alternatives)
- **[Ref Context](/tools/ref-tools):** Lightest docs server in our benchmark (**172 `o200k` tokens**), returning trimmed ~5k-token slices across public docs, private GitHub repos, and PDFs (paid credits after 200 starter credits).
- **[DeepWiki MCP](/tools/deepwiki-mcp):** Keyless hosted architecture wikis for public GitHub repos in **256 `o200k` tokens**.
- **[GitMCP](/tools/gitmcp):** Keyless Apache-2.0 `llms.txt` and code search on any public GitHub repo (**612 `o200k` tokens**).

### Claude Context and Repomix (Serena alternatives for codebase search)
- **[Claude Context](/tools/claude-context):** Hybrid BM25 + vector semantic search when you want to search your codebase by concept rather than exact LSP symbol name (read-only; requires Milvus/Zilliz + embeddings).
- **[Repomix](/tools/repomix):** Packs local or remote repositories with Tree-sitter compression (**2,519 `o200k` tokens**) for whole-repo audits.

## How to choose

1. **Start with [Context7](/tools/context7)** at user scope with a free API key.
2. **Add [Serena](/tools/serena)** (`--context claude-code`) on any large repo where grep misses references or wastes context reading whole files.
3. **Audit combined prompt weight** with `/mcp` and our [MCP Server Token Overhead Benchmark](/guides/mcp/mcp-server-token-overhead-benchmark), and compare the full engineering stack in [Best MCP Servers for Coding](/guides/mcp/best-mcp-servers-for-coding), [Serena alternatives](/tools/serena/alternatives), and [Context7 alternatives](/tools/context7/alternatives).
