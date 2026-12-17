---
name: "Context7"
description: "Upstash's MCP server that pulls up-to-date, version-specific library documentation into your agent's context — the cure for hallucinated APIs."
date: 2026-06-11
updated: "2026-12-16"
reviewed: "2026-12-16"
url: "https://context7.com"
pricing: "freemium"
category: "mcp"
repo: "https://github.com/upstash/context7"
license: "MIT"
os: ["Web", "macOS", "Windows", "Linux"]
color: "purple"
topics: ["mcp"]
audience: ["developers"]
tags: ["mcp", "documentation", "context", "rag", "upstash"]
featured: true
sameAs:
  - "https://github.com/upstash/context7"
  - "https://context7.com/docs"
  - "https://www.npmjs.com/package/@upstash/context7-mcp"
related: ["guide:best-mcp-servers-2026", "guide:serena-vs-context7", "guide:best-mcp-servers-for-coding", "guide:claude-code-mcp-setup", "command:add-mcp-server", "tool:smithery", "agent:documentation-engineer", "guide:govern-mcp-servers"]
alternativeTo: ["ref-tools", "gitmcp", "deepwiki-mcp", "firecrawl", "jina-reader", "exa", "tavily"]
summary: "Context7 (~62k GitHub stars as of September 2026) resolves a library name to its indexed docs and injects current, version-specific documentation and code examples into the model's context at query time. Two tools — resolve-library-id and query-docs — kill the 'trained on last year's API' failure mode. Hosted at mcp.context7.com or local via npx."
faq:
  - q: "What does Context7 actually do?"
    a: "When your agent needs to use a library, Context7 fetches that library's current, version-specific documentation and code examples and injects them into context. Instead of the model guessing an API from training data, it reads the real docs for the version you're on — which is why it became the default first MCP server for coding agents."
  - q: "Is Context7 free?"
    a: "The MCP server is MIT-licensed; the docs backend it queries is proprietary. Anonymous use gets low rate limits. A free API key puts you on the Free plan: 1,000 API calls a month for public repos, after which you're blocked except for 20 bonus calls a day until the month resets (as of September 2026). Paid Pro and Enterprise plans add private-repo indexing and higher quotas."
  - q: "How do I add Context7 to Claude Code?"
    a: "Fastest: npx ctx7 setup --claude, which handles login, key, and install. Manual remote: claude mcp add --scope user --header 'Authorization: Bearer YOUR_API_KEY' --transport http context7 https://mcp.context7.com/mcp. A local stdio variant: claude mcp add --scope user context7 -- npx -y @upstash/context7-mcp --api-key YOUR_API_KEY."
---

Context7 is Upstash's documentation MCP server, with the clearest job description in the ecosystem: **stop the model from hallucinating APIs.** Models are trained on snapshots; libraries move. Context7 closes the gap by fetching current, version-specific documentation and code examples for thousands of libraries and injecting exactly the relevant slice into your agent's context at query time.

## Highlights

- **Two tools, one job** — `resolve-library-id` maps "next.js" to its indexed ID, `query-docs` pulls the documentation relevant to your query for that exact library and version.
- **Version-specific** — the docs fetched match the version you're working against, which is the whole point: v14 answers for a v14 codebase.
- **Hosted or local** — a remote Streamable HTTP endpoint at `mcp.context7.com/mcp`, or a local stdio server via `npx -y @upstash/context7-mcp`.
- **Beyond MCP** — the `ctx7` CLI and an agent-skills mode cover the same ground for setups where you'd rather not run an MCP server at all.
- **Private repos on paid plans** — Pro indexes your internal libraries so agents stop hallucinating *your* APIs too.

## In an AI-assisted workflow

The one-command setup wires Claude Code up end to end:

```bash
npx ctx7 setup --claude
# or, manually (remote server + API key header):
claude mcp add --scope user --header "Authorization: Bearer YOUR_API_KEY" \
  --transport http context7 https://mcp.context7.com/mcp
```

From then on, "use the current Drizzle syntax for this migration — check Context7" grounds the agent in today's docs instead of training-data memory.

> [!TIP]
> Context7 pairs naturally with a rule in CLAUDE.md: "when using an unfamiliar or fast-moving library, query Context7 before writing code." It turns the server from a tool the model *might* use into a habit it always has.

## Good to know

The MCP server, the `ctx7` CLI, and the SDKs in the repo are open source (MIT); Upstash's README says the API backend, parsing engine, and crawling engine behind them are private. The hosted service is freemium — anonymous use gets low rate limits, a free API key (from the dashboard) raises them to the Free plan's 1,000 API calls a month, and the free tier covers public libraries only (as of September 2026). It's also a good first server for learning [how MCP setup works in Claude Code](/guides/mcp/claude-code-mcp-setup): no OAuth dance, instant value, obvious failure modes. See how its schema size measures up in our [MCP server token overhead benchmark](/guides/mcp/mcp-server-token-overhead-benchmark), how it pairs with local LSP tools in [Serena vs Context7](/guides/comparisons/serena-vs-context7), how it ranks among the [best MCP servers](/guides/mcp/best-mcp-servers-2026), or browse [Context7 alternatives](/tools/context7/alternatives) and the [MCP topic hub](/topics/mcp).
