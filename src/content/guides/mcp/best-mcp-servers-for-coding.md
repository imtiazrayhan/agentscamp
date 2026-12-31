---
title: "Best MCP Servers for Coding with Claude Code or Cursor (2027)"
description: "GitHub MCP, Context7, Serena, Linear, Atlassian, DeepWiki, GitMCP, Ref Context, Repomix, and Desktop Commander compared for 2027 software engineering."
seoTitle: "Best MCP Servers for Coding with Claude Code & Cursor (2027)"
seoDescription: "Best MCP servers for coding in 2027: GitHub, Context7, Serena, Linear, Atlassian, DeepWiki, Ref & Repomix—plus Dec 2026 supply-chain & token checks."
author: "Imtiaz Rayhan"
date: "2026-12-14"
updated: "2026-12-31"
reviewed: "2026-12-31"
color: "green"
depth: standard
topics: ["mcp", "coding-languages", "architecture"]
audience: ["developers", "ai-engineers"]
tags: ["mcp", "coding", "claude-code", "cursor", "comparison", "best-of"]
featured: false
keywords: ["best mcp servers for coding", "best mcp servers for coding 2027", "best mcp servers for claude code", "best mcp servers for cursor", "github mcp vs linear mcp", "context7 vs ref context", "serena mcp"]
summary: "Updated Dec 31, 2026 for 2027: Start your coding MCP stack with three layers—GitHub MCP (with list_code_quality_findings) for PRs/issues, Context7 (or Ref Context at 172 tokens) for version-pinned docs, and Serena for 40+ language LSP edits. Add Linear/Atlassian for tickets, pin exact package versions after Dec 2026's 33 npm typosquats, and cap projects at 3–5 scoped servers."
keyTakeaways:
  - "Coding MCP servers split into four distinct jobs: repository & PR loops (GitHub MCP), current library & repo docs (Context7, Ref Context, DeepWiki, GitMCP), symbol/semantic codebase navigation (Serena, Repomix, Claude Context), and issue trackers (Linear, Atlassian)."
  - "Schema token cost varies by more than 20x: Ref Context costs 172 o200k tokens and DeepWiki 256 tokens, while Context7 uses 1,138 tokens for two tools, Repomix 2,519 tokens, and unscoped GitHub toolsets quickly exceed 3,500+ tokens — trim toolsets aggressively."
  - "Enforce supply-chain hygiene entering 2027: npm removed 33 MCP typosquat malware packages on Dec 22, 2026 (25 squatting @modelcontextprotcol/*), and mcp-server-git v2.10.0 (GHSA-wmqp-mjqx-wrvr) requires Python 3.11+—so pip upgrade on Python 3.10 silently keeps vulnerable builds."
  - "Always scope GitHub MCP and Linear MCP before connecting them to shared repos: use GitHub's /readonly endpoint, X-MCP-Toolsets header, and --lockdown-mode on public repos, and Linear's /mcp/readonly when triaging."
  - "Watch Anthropic's Jan 21, 2027 org default-on flip for GA MCP Server Skills (Team/Enterprise) and skip Desktop Commander inside Claude Code, Cursor, or Codex CLI—they already ship native shell and file tools."
faq:
  - q: "Which MCP servers should every developer install first?"
    a: "Start with two or three: GitHub MCP Server (scoped with X-MCP-Toolsets or /readonly) for PRs, issues, and CI; Context7 (or Ref Context if you want the lightest 172-token footprint plus private repos) for version-accurate library docs; and Serena if you work in a large multi-file repository where LSP symbol navigation beats text grep."
  - q: "Context7 vs Ref Context vs DeepWiki vs GitMCP — which docs MCP is best?"
    a: "Use Context7 for broad, version-specific public framework and SDK documentation (Pro adds private repos). Use Ref Context when you need private GitHub repos, uploaded PDFs, and the smallest schema footprint (172 tokens, credit-billed). Use DeepWiki MCP (256 tokens) for synthesized architecture wikis on public GitHub repos, or GitMCP (612 tokens) for zero-auth llms.txt and code search on any public repo."
  - q: "Should I install Desktop Commander in Claude Code or Cursor?"
    a: "No. Claude Code, Cursor, and Codex CLI already ship native filesystem, ripgrep, edit, and shell tools — adding Desktop Commander duplicates those tools and burns context tokens. Desktop Commander is built for chat-only hosts such as Claude Desktop that lack local terminal and file access."
  - q: "How do I keep GitHub MCP and Taskmaster from bloating my context window?"
    a: "Pass GitHub's X-MCP-Toolsets header (or mount a single toolset URL such as /mcp/x/issues) instead of loading all 25 toolsets, and add /readonly when write actions aren't needed. For Taskmaster, set TASK_MASTER_TOOLS=core to shrink its 36-tool (~21k-token) default surface down to 7 core tools (~5k tokens)."
  - q: "When do I need Serena or Claude Context instead of built-in grep?"
    a: "In repositories under ~20k lines, built-in ripgrep and file reads are usually faster and cheaper. Once a codebase spans hundreds of files or multiple services, Serena's LSP symbol tools (find_referencing_symbols, rename_symbol, replace_symbol_body) prevent missed call sites, and Claude Context adds hybrid semantic search when you do not know exact identifier names."
sources:
  - title: "GitHub MCP Server Repository"
    url: "https://github.com/github/github-mcp-server"
    publisher: "GitHub"
  - title: "Context7 MCP Documentation"
    url: "https://github.com/upstash/context7"
    publisher: "Upstash"
  - title: "Serena Documentation"
    url: "https://oraios.github.io/serena"
    publisher: "Oraios"
  - title: "Linear MCP Documentation"
    url: "https://linear.app/docs/mcp"
    publisher: "Linear"
  - title: "Atlassian MCP Server"
    url: "https://www.atlassian.com/platform/mcp"
    publisher: "Atlassian"
  - title: "DeepWiki MCP Documentation"
    url: "https://docs.devin.ai/work-with-devin/deepwiki-mcp"
    publisher: "Cognition"
  - title: "GitMCP"
    url: "https://gitmcp.io"
    publisher: "GitMCP"
  - title: "Ref Context Documentation"
    url: "https://docs.ref.tools/context/getting-started/intro"
    publisher: "Ref"
  - title: "Repomix Documentation"
    url: "https://repomix.com"
    publisher: "Repomix"
related: ["guide:best-mcp-servers-2026", "guide:claude-code-mcp-setup", "guide:codex-mcp-setup", "guide:mcp-server-token-overhead-benchmark", "guide:govern-mcp-servers", "guide:skills-vs-mcp-servers", "guide:best-claude-skills-for-refactoring", "guide:best-claude-skills-for-documentation", "guide:best-claude-skills-for-code-review", "glossary:model-context-protocol", "tool:github-mcp-server", "tool:context7", "tool:serena", "tool:linear-mcp", "tool:atlassian-mcp", "tool:deepwiki-mcp", "tool:gitmcp", "tool:ref-tools", "tool:repomix", "tool:claude-context", "tool:desktop-commander"]
---

Wiring the right [Model Context Protocol (MCP)](/glossary/model-context-protocol) servers into [Claude Code](/tools/claude-code), [Cursor](/tools/cursor), or [Codex CLI](/tools/codex-cli) turns an isolated repo assistant into a full engineering loop: live library docs so the model stops inventing deprecated APIs, LSP symbol lookups across massive codebases, pull requests and CI logs straight from GitHub, and sprint context straight from Linear or Jira.

The mistake most developers make is installing ten overlapping servers at once and paying thousands of invisible schema tokens on every turn. Coding MCP servers divide cleanly into **four layers** — repository & PR loops, current library/repo documentation, codebase intelligence, and issue trackers — and most repositories perform best with **three to five scoped servers** chosen across those layers. Every schema token count below comes from our live [MCP Server Token Overhead Benchmark](/guides/mcp/mcp-server-token-overhead-benchmark).

## Quick comparison

Plan prices and feature statuses below are verified through December 31, 2026 for 2027.

| Server | Layer / Job | Status & license | Transport & auth | Core tools / measured token cost | Pricing |
| --- | --- | --- | --- | --- | --- |
| [GitHub MCP Server](/tools/github-mcp-server) | Repos, PRs, issues, CI, security | Official GA, MIT (`v2.3.0`) | Hosted HTTP (OAuth 2.1 / PAT) or Docker | 25 selectable toolsets, `/readonly`, Lockdown Mode (ref pkg 3,548 tokens; scope down) | Free / Open source |
| [Context7](/tools/context7) | Version-pinned library & SDK docs | Active, MIT client / hosted backend | Hosted HTTP (API key) or local stdio | 2 tools (`resolve-library-id`, `query-docs`); 1,138 `o200k` tokens | Freemium (Pro for private repos) |
| [Serena](/tools/serena) | LSP symbol search & surgical editing | Active, GPL-3.0-or-later (`v2.0+`; SolidLSP MIT) | Local stdio (`uv`) | 40+ languages (`find_symbol`, `replace_symbol_body`, beta `serena_repl`) | Open source |
| [Linear MCP](/tools/linear-mcp) | Issues, projects, cycles & specs | Official GA, proprietary hosted | Hosted HTTP (OAuth 2.1 / Bearer) | Team-scoped reads/writes + strict `/mcp/readonly` | Free with Linear |
| [Atlassian MCP Server](/tools/atlassian-mcp) | Jira, Confluence, Bitbucket, JSM, Loom | Official v2 GA, proprietary hosted | Hosted HTTP (OAuth 2.1 PKCE) | 220+ tools with on-demand discovery; deletes off by default | Freemium (uses Rovo credits) |
| [DeepWiki MCP](/tools/deepwiki-mcp) | Architecture wiki & Q&A on public repos | Official hosted, proprietary | Hosted HTTP (keyless) | 3 tools (`read_wiki_structure`, `read_wiki_contents`, `ask_question`); 256 tokens | Free (public repos) |
| [GitMCP](/tools/gitmcp) | Keyless `llms.txt` & code search on GitHub | Community, Apache-2.0 | Hosted HTTP (keyless) | Per-repo (`gitmcp.io/{owner}/{repo}`) or catch-all `/docs`; 612 tokens | Free / Open source |
| [Ref Context](/tools/ref-tools) | Low-token docs, private repos & PDFs | Active hosted (legacy stdio MIT) | Hosted HTTP (API key) | 2 session-aware tools (~5k-token slices); **172 tokens** (lightest measured) | Paid (200 free starter credits, Pro $50/mo) |
| [Repomix](/tools/repomix) | Pack local/remote repos with Tree-sitter | Active, MIT | Local stdio (`npx`) | 6 tools, Tree-sitter compression, Secretlint, `--sandbox`; 2,519 tokens | Open source |
| [Claude Context](/tools/claude-context) | Hybrid BM25 + vector semantic code search | Active, MIT (Zilliz) | Local stdio (`npx`) | 4 tools, Merkle-tree incremental index, 14 languages | Open source (+ Milvus/embeddings) |
| [Desktop Commander](/tools/desktop-commander) | Local shell & FS for chat-only clients | Active, MIT | Local stdio (`npx`) | Filesystem search, diff edits, terminal control for Claude Desktop | Open source |

## Pick by workflow

- **Everyday full-stack repo:** [GitHub MCP Server](/tools/github-mcp-server) (`/readonly` or scoped toolsets) + [Context7](/tools/context7) + [Linear MCP](/tools/linear-mcp) (or [Atlassian MCP Server](/tools/atlassian-mcp)).
- **Large monorepo or legacy refactoring:** Add [Serena](/tools/serena) (`--context claude-code`) for LSP symbol precision, paired with our [refactoring skills](/guides/skills/best-claude-skills-for-refactoring).
- **Tight context budget or private internal SDK docs:** Swap Context7 for [Ref Context](/tools/ref-tools) (172 tokens) and add [DeepWiki MCP](/tools/deepwiki-mcp) (256 tokens) for keyless public dependency exploration.
- **Evaluating an unfamiliar open-source library before installing it:** [DeepWiki MCP](/tools/deepwiki-mcp) or [GitMCP](/tools/gitmcp) (zero auth) — or [Repomix](/tools/repomix) when you want a compressed structural snapshot.
- **Coding from Claude Desktop (no native terminal):** [Desktop Commander](/tools/desktop-commander) + [Context7](/tools/context7).

---

## Repository, PR, and issue loops

### GitHub MCP Server: best for code, PRs, Actions, and security context

GitHub's official [GitHub MCP Server](/tools/github-mcp-server) (`v2.3.0`, MIT) brings repositories, pull request diffs, issues, Actions runs, Dependabot, code scanning, and December 2026's new `list_code_quality_findings` tool straight into the agent loop. Its hosted Streamable HTTP endpoint (`https://api.githubcopilot.com/mcp`) supports OAuth 2.1 + PKCE and PATs, while Docker runs locally with zero-PAT browser OAuth.

```bash
# Scoped read-only remote for issues, PRs, and CI debugging
claude mcp add --transport http github \
  https://api.githubcopilot.com/mcp/readonly \
  -H "Authorization: Bearer $GITHUB_PAT" \
  -H "X-MCP-Toolsets: repos,pull_requests,issues,actions"
```

**Trade-offs and caveats:** Mounting all 25 toolsets inflates schema tokens quickly (even the smaller 26-tool npm reference package measured **3,548 `o200k` tokens**). Always restrict `X-MCP-Toolsets` to the 3–4 domains you actually use, append `/readonly` when browsing, and enable `--lockdown-mode` (`X-MCP-Lockdown: true`) on public repos so untrusted issue comments from non-collaborators cannot inject instructions. On Windows, use `--transport http` rather than `claude mcp add-json`. Compare peers on [GitHub MCP Server alternatives](/tools/github-mcp-server/alternatives).

### Linear MCP: best for lightweight engineering sprint context

[Linear MCP](/tools/linear-mcp) turns Linear tickets, projects, and comments into live specs with one command and team-scoped OAuth 2.1 sign-in.

```bash
# Read-only mode for safe ticket discovery and spec lookup
claude mcp add --transport http linear https://mcp.linear.app/mcp/readonly

# Full read/write mode when updating ticket states or posting comments
claude mcp add --transport http linear https://mcp.linear.app/mcp
```

**Trade-offs and caveats:** The default `/mcp` URL grants write permissions, so commit `/mcp/readonly` to shared project configs unless agents are explicitly allowed to transition tickets. Hosted-only (no self-host option), bound to one workspace per auth token; the legacy `/sse` endpoint is deprecated. See [Linear MCP alternatives](/tools/linear-mcp/alternatives).

### Atlassian MCP Server: best for Jira, Confluence, and Bitbucket Cloud

Rebuilt in October 2026 (replacing Rovo MCP), the hosted [Atlassian MCP Server](/tools/atlassian-mcp) exposes Jira, Confluence, JSM, Bitbucket, Compass, and Loom behind a single OAuth 2.1 PKCE endpoint with on-demand tool discovery across 220+ tools so it avoids dumping all schemas into context upfront.

```bash
claude mcp add --transport http atlassian https://mcp.atlassian.com/v2/mcp
```

**Trade-offs and caveats:** Closed source and Atlassian Cloud only; data and Teamwork Graph calls meter against Rovo credits under unpublished rate limits. Destructive tools (`delete_jira`, `manage_jira`) stay off by default, and JSM tools require admin-enabled API tokens. Compare options on [Atlassian MCP Server alternatives](/tools/atlassian-mcp/alternatives).

---

## Live library and repository documentation

### Context7: best default for version-specific library docs

[Context7](/tools/context7) solves the single biggest source of coding-agent bugs: hallucinated or year-old library signatures. Its two tools (`resolve-library-id` and `query-docs`) fetch version-pinned documentation snippets on demand across major frameworks and SDKs, with Pro indexing private repositories.

```bash
claude mcp add --scope user --transport http context7 \
  https://mcp.context7.com/mcp \
  -H "Authorization: Bearer $CONTEXT7_API_KEY"
```

**Trade-offs and caveats:** Despite exposing only two tools, Context7 v4.8.0 measured **1,138 `o200k` tokens** (569 tokens/tool — the most verbose per-tool schema in our benchmark, 6.6x heavier than Ref Context). Anonymous use hits low rate limits quickly, so create a free API key. Compare docs servers on [Context7 alternatives](/tools/context7/alternatives).

### Ref Context, DeepWiki MCP, and GitMCP: lightweight and keyless specialists

- **[Ref Context](/tools/ref-tools)** (`https://api.ref.tools/mcp`): Lightest server in our benchmark at **172 `o200k` tokens** (2 session-aware tools returning ~5k-token slices that avoid re-sending already-read docs), covering public docs, private GitHub repos, and uploaded PDFs. *Caveat:* no anonymous mode, Free gives 200 one-time credits (no monthly reset), and Pro starts at $50/mo as of December 2026. See [Ref Context alternatives](/tools/ref-tools/alternatives).
- **[DeepWiki MCP](/tools/deepwiki-mcp)** (`https://mcp.deepwiki.com/mcp`): Keyless, 3 tools, **256 `o200k` tokens**, returning synthesized architecture wikis and Q&A for any public GitHub repo (`claude mcp add -s user -t http deepwiki https://mcp.deepwiki.com/mcp`). *Caveat:* public repos only (private repos require paid Devin MCP).
- **[GitMCP](/tools/gitmcp)** (`https://gitmcp.io/{owner}/{repo}` or `https://gitmcp.io/docs`): Apache-2.0, keyless, **612 `o200k` tokens**, reading `llms.txt` first, then docs and GitHub code search. *Caveat:* public repos only, no version pinning, and repo commits have been quiet since May 2026. See [GitMCP alternatives](/tools/gitmcp/alternatives).

---

## Codebase intelligence and semantic search

### Serena: best for LSP symbol navigation and safe large-repo edits

[Serena](/tools/serena) gives coding agents the same Language Server Protocol precision an IDE uses across 40+ languages: `find_symbol`, `find_referencing_symbols`, `replace_symbol_body`, and `rename_symbol`, plus v2.0's `serena_repl` Python execution tool (in beta as of December 2026).

```bash
uv tool install -p 3.13 serena-agent
claude mcp add --scope user serena -- \
  serena start-mcp-server --context claude-code --project-from-cwd
```

**Trade-offs and caveats:** Always pass `--context claude-code` inside Claude Code (otherwise Serena registers duplicate file and shell tools). Note Serena shifted from MIT to **GPL-3.0-or-later** in v2.0 (SolidLSP stays MIT), requires Python 3.11–3.14, benefits from pre-indexing (`serena project index`) and `MCP_TIMEOUT=60000` on large repos, and `serena_repl` is not a security sandbox. Compare options on [Serena alternatives](/tools/serena/alternatives).

### Repomix and Claude Context: packing and semantic search

- **[Repomix](/tools/repomix)** (`claude mcp add repomix -- npx -y repomix --mcp`): MIT, 6 tools (**2,519 `o200k` tokens**), packs local or remote repos with Tree-sitter compression (~70% token reduction claimed), Secretlint filtering, and `--sandbox [path]`. *Caveat:* requires Node 22+, and high schema cost makes it better as a project-scoped tool for audits/onboarding than an always-on user server.
- **[Claude Context](/tools/claude-context)** (`npx @zilliz/claude-context-mcp@latest`): MIT, 4 tools adding hybrid BM25 + dense vector semantic search with Merkle-tree incremental indexing across 14 languages. *Caveat:* requires Milvus/Zilliz Cloud and an embedding provider (source code leaves your machine unless you run local Ollama embeddings).

---

## Skip these (or use them only in the right host)

- **[Desktop Commander](/tools/desktop-commander) inside Claude Code, Cursor, or Codex CLI:** Redundant in terminal/IDE coding agents that already have native file, grep, and shell tools — and it runs with your full user-shell privileges. Keep Desktop Commander strictly for chat-only hosts like Claude Desktop, and pin versions instead of `@latest`.
- **Unscoped [Taskmaster](/tools/taskmaster):** Its default 36-tool MCP surface consumes ~21,000 tokens before your first prompt; if you use it for PRD task breakdowns, set `TASK_MASTER_TOOLS=core` (7 tools, ~5k tokens) or use native Plan Mode / [Spec Kit](/tools/spec-kit).
- **Standalone PR-review bots as always-on coding MCPs:** Tools like [Greptile](/tools/greptile) (`/plugin marketplace add greptileai/claude-plugin`) shine when pulling full-repo PR review findings into a fix session, but keep them on-demand because calls draw usage credits.
- **Procedures that belong in skills, not MCP:** MCP fetches live external state; repeatable workflows like refactoring, writing docs, or reviewing PRs belong in zero-runtime-overhead skills (see [skills vs MCP servers](/guides/skills/skills-vs-mcp-servers), [best Claude skills for documentation](/guides/skills/best-claude-skills-for-documentation), and [best Claude skills for code review](/guides/skills/best-claude-skills-for-code-review)).

## Recommended 2–3 server stacks and context hygiene

| Team / workflow | Recommended MCP pairing | Why it works |
| --- | --- | --- |
| Solo / startup product repo | GitHub MCP (`repos,pull_requests,issues`) + Context7 + Linear MCP (`/readonly`) | Covers PRs, current library docs, and ticket specs under ~3,500 schema tokens |
| Large enterprise monorepo | Serena (`--context claude-code`) + Atlassian MCP v2 + Ref Context | LSP symbol safety + on-demand Jira/Confluence discovery + 172-token private docs |
| Open-source library research | DeepWiki MCP + GitMCP + Sequential Thinking (optional) | Zero API keys, <1,400 total schema tokens, instant architectural Q&A |
| Claude Desktop (no CLI) | Desktop Commander + Context7 + GitHub MCP (`/readonly`) | Gives chat-only desktop clients local repo access plus live docs and PR reads |

Four rules keep a coding MCP stack fast and safe entering 2027:

1. **Audit your schema budget with `/mcp` and `/context`.** Every server's JSON tool schema loads on every turn in harnesses without deferred tool loading — cross-check your picks in our [MCP Server Token Overhead Benchmark](/guides/mcp/mcp-server-token-overhead-benchmark).
2. **Pin exact package names, versions, and Python `3.11+` runtimes.** On December 22, 2026, npm removed **33 MCP typosquat malware packages** (`25` squatting `@modelcontextprotcol/*`, plus transposed `mcp-remote`/`mcp-handler` packages), and `modelcontextprotocol/servers v2.10.0` (`mcp-server-git 2026.12.25`, patching `GHSA-wmqp-mjqx-wrvr` git credential leaks, plus `server-filesystem 2.6.0`'s 4 MiB text read cap) raised its floor to **Python `3.11+`**—meaning `pip install --upgrade` on Python `3.10` exits `0` while silently retaining vulnerable builds. Prefer official hosted Streamable HTTP (`2026-07-28`) endpoints wherever available, and verify resolved versions in CI.
3. **Default to read-only remotes, scoped toolsets, and per-parameter rules.** Start with GitHub `/readonly` + `X-MCP-Toolsets` and Linear `/mcp/readonly`, put `ask` or per-parameter MCP rules on any PR merge, branch delete, or issue mutation ([Claude Code permissions](/guides/configuration/claude-code-settings-permissions), [MCP server governance](/guides/mcp/govern-mcp-servers)), and review org allowlists ahead of Anthropic's **January 21, 2027** default-on flip for GA MCP Server Skills.
4. **Commit project-specific servers to `.mcp.json` (never secrets).** Keep personal utilities (`context7`, `deepwiki`) at `--scope user` and repo-specific trackers (`linear`, `atlassian`, `serena`) at project scope ([Claude Code MCP setup](/guides/mcp/claude-code-mcp-setup), [Codex MCP setup](/guides/mcp/codex-mcp-setup)).

## Continue exploring

- [The Best MCP Servers in 2027](/guides/mcp/best-mcp-servers-2026) — Cross-stack shortlist across coding, browsers, databases, DevOps, and design.
- [Best MCP Servers for Databases](/guides/mcp/best-mcp-servers-for-databases) and [Best MCP Servers for DevOps & Observability](/guides/mcp/best-mcp-servers-for-devops) — The next two layers of the engineering stack.
- [MCP Server Token Overhead Benchmark](/guides/mcp/mcp-server-token-overhead-benchmark) — Live `o200k` token measurements across 16 MCP servers.
