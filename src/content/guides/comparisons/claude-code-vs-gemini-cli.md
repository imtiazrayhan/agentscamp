---
title: "Claude Code vs Gemini CLI: Which Terminal Agent (2027)"
description: "Claude Code (Claude 5.6) vs Gemini CLI (v0.74.0) vs Antigravity CLI (Gemini Helium) for 2027: who can use each, install commands, MCP config, and free tiers."
author: "Imtiaz Rayhan"
date: 2026-06-17
updated: "2026-12-31"
reviewed: "2026-12-31"
color: "green"
topics: ["ai-agents-systems"]
tags: ["comparison", "versus", "claude-code", "gemini-cli", "antigravity-cli", "cli-agents"]
featured: false
seoTitle: "Claude Code vs Gemini CLI vs Antigravity CLI (2027)"
summary: "Updated Dec 31, 2026 for 2027: for individuals the real choice is Claude Code (v2.1.354, Opus/Sonnet 5.6) or Google's Antigravity CLI (now with Gemini Helium and Agent Plugins 1.1 hooks). Gemini CLI (v0.74.0, Apache-2.0) dropped consumer tiers June 18, 2026 and serves enterprise Code Assist and paid API/Vertex keys."
keyTakeaways:
  - "Gemini CLI (v0.74.0, Apache-2.0, ~110k stars) is still open source and actively maintained, but Google's README scopes it to Gemini Code Assist Standard/Enterprise licences plus legacy paid API and Vertex keys."
  - "Antigravity CLI (agy) is where Google routes free, Google AI Pro, and Ultra users—adding stable Gemini Helium (Dec 18, 2026; 20–30% lower coding costs) and Agent Plugins 1.1 portable hooks.json (Dec 17), while staying closed source with no BYOK."
  - "Claude Code (v2.1.354) has no free tier (Pro/Max/Ultra/Team/Enterprise, Console, or Bedrock/Vertex/Foundry) and upgraded December 21, 2026 to Claude Opus 5.6 and Sonnet 5.6 (1M context, always-on thinking) alongside Haiku 5.5 and Fable 5.2."
  - "All three speak MCP, with distinct config paths: .mcp.json for Claude Code, settings.json for Gemini CLI, and mcp_config.json for Antigravity CLI."
  - "Google notes Gemini CLI is not tuned for Gemini 4 or Gemini Helium—making Antigravity (or Google's 30-day AI Ultra third-party coding-agents pilot through January 9, 2027, under Unpaid Services Terms) the path for Google's latest models."
faq:
  - q: "Is Gemini CLI being shut down in 2027?"
    a: "Not shut down, but narrowed. Google announced the transition on May 19, 2026, and on June 18, 2026 Gemini CLI stopped serving free users and Google AI Pro/Ultra subscribers. The repository remains active under Apache-2.0 (v0.74.0 as of December 2026) for Gemini Code Assist Standard/Enterprise licences and paid Gemini API or Vertex keys."
  - q: "Is Antigravity CLI open source like Gemini CLI?"
    a: "No. The public google-antigravity/antigravity-cli repository holds a README, changelog, and examples with no open-source code tree (though Antigravity's Python SDK is Apache-2.0). Gemini CLI remains Apache-2.0. If forking or auditing the CLI harness matters to you, that is the main trade-off."
  - q: "Can I use Claude models inside Antigravity CLI?"
    a: "On paid plans. Antigravity lists Claude models for paid Google AI Pro and Ultra subscribers and for opted-in Google Cloud customers. You get the model without Claude Code's harness—no CLAUDE.md, no Claude Code hooks, no MCP Server Skills, and no Claude Code subagents."
  - q: "Do my Gemini CLI extensions and GEMINI.md files carry over to Antigravity CLI?"
    a: "Mostly. Antigravity CLI reads GEMINI.md and AGENTS.md unchanged, supports Agent Plugins 1.1 portable hooks.json (shipped December 17, 2026), and agy plugin import gemini converts extensions into plugins. Workspace skills move from .gemini/skills/ to .agents/skills/, and MCP servers move from settings.json into mcp_config.json using serverUrl for remote servers."
related: ["tool:claude-code", "tool:gemini-cli", "guide:claude-code-vs-codex-cli", "guide:claude-code-vs-opencode", "guide:ai-coding-agents-cli-2026", "guide:claude-code-mcp-setup", "tool:antigravity"]
audience: ["developers"]
sources:
  - title: "An important update: Transitioning Gemini CLI to Antigravity CLI"
    url: "https://developers.googleblog.com/an-important-update-transitioning-gemini-cli-to-antigravity-cli/"
    publisher: "Google"
  - title: "Gemini CLI README"
    url: "https://github.com/google-gemini/gemini-cli"
    publisher: "Google"
  - title: "Google Antigravity pricing"
    url: "https://antigravity.google/pricing"
    publisher: "Google"
  - title: "Migrating from Gemini CLI"
    url: "https://antigravity.google/docs/cli/gcli-migration"
    publisher: "Google"
  - title: "Antigravity CLI README"
    url: "https://github.com/google-antigravity/antigravity-cli"
    publisher: "Google"
  - title: "Claude Code setup"
    url: "https://code.claude.com/docs/en/setup"
    publisher: "Anthropic"
  - title: "Claude Code model configuration"
    url: "https://code.claude.com/docs/en/model-config"
    publisher: "Anthropic"
  - title: "Connect Claude Code to tools via MCP"
    url: "https://code.claude.com/docs/en/mcp"
    publisher: "Anthropic"
---

"Claude Code vs Gemini CLI" used to be a two-way choice. Since June 18, 2026 it is a three-way one, because Google moved every individual user of [Gemini CLI](/tools/gemini-cli) to a different product, [Antigravity](/tools/antigravity) CLI, and kept Gemini CLI for enterprise licences. Which comparison applies to you depends on how you would sign in.

## The short answer

- **You pay for a Claude plan, or want the agent your team standardizes on**: [Claude Code](/tools/claude-code).
- **You want Google's models on a personal account, including a free tier**: Antigravity CLI. Gemini CLI will not serve you.
- **Your company holds Gemini Code Assist Standard or Enterprise licences**: Gemini CLI still works unchanged, and it is the only one of the three you can fork.
- **You need to bring your own key to a Google terminal agent**: Gemini CLI accepts a paid Gemini API key or Vertex key. Antigravity's plans page says bring-your-own-key is not supported.

## Who can use what

| Sign-in | [Claude Code](/tools/claude-code) | [Gemini CLI](/tools/gemini-cli) | [Antigravity CLI](/tools/antigravity) |
| --- | --- | --- | --- |
| Free personal account | No | No (ended June 18, 2026) | Yes, weekly quota |
| Consumer subscription | Pro, Max, Ultra | No (Google AI Pro/Ultra moved to Antigravity) | Google AI Pro, Ultra |
| Pay-per-token API key | Console account | Paid Gemini API key, Vertex | Not supported |
| Team or enterprise | Team, Enterprise, Bedrock, Google Cloud, Foundry | Gemini Code Assist Standard/Enterprise | Gemini Enterprise via Google Cloud |

Anthropic's setup page is blunt about the first row: "The free claude.ai plan does not include Claude Code access." Google's own README for Gemini CLI now opens with a status box that says "No free tier or Google AI plans."

## The three tools as they stand

**Claude Code** (`v2.1.354`) is Anthropic's terminal agent, also available in VS Code, JetBrains, Remote SSH GA, a desktop app, and the browser/cloud. It is proprietary: the public GitHub repository carries an "All rights reserved" notice, not an open-source licence. On December 21, 2026, Anthropic upgraded the flagship aliases to **[Claude Opus 5.6 and Sonnet 5.6](/news/2026-12-22-anthropic-claude-opus-5-6-sonnet-5-6)** (both 1M context in Claude Code with always-on thinking) alongside Haiku 5.5 and `/model fable` (Fable 5.2). The extension surface is the widest of the three: `CLAUDE.md` memory, [MCP servers](/guides/mcp/claude-code-mcp-setup) and MCP Server Skills, [subagents](/glossary/subagent), hooks, skills, plugins, and the beta [Self-Hosted Agent Proxy](/news/2026-12-20-anthropic-claude-code-self-hosted-agent-proxy).

**Gemini CLI** is Apache-2.0 TypeScript with about 110,000 GitHub stars (checked December 31, 2026), and it is not abandoned: **`v0.74.0`** shipped in December 2026. What changed is its audience. The README calls it "an open-source terminal agent maintained for enterprise Gemini Code Assist workflows on Google Cloud" and warns that it is "not tuned for the Gemini 4 series." It keeps `GEMINI.md` context files, [MCP](/glossary/model-context-protocol), checkpointing, and an extension gallery.

**Antigravity CLI** (`agy`) is the terminal front end to Google's Antigravity agent platform and shares its agent engine and settings with the Antigravity desktop app. Built in Go, it keeps Agent Skills, subagents, plugins, and December 17's portable [Agent Plugins 1.1](/news/2026-12-17-agent-plugins-1-1-portable-hooks) `hooks.json`. The free plan includes **Gemini 4 Hydrogen** with a weekly quota plus December 18's stable **[Gemini Helium](/news/2026-12-18-google-gemini-helium)** (20–30% lower coding costs in Google's tests); paid Google AI Pro and Ultra plans get quotas refreshed every five hours plus **Gemini 4 Neon** and **Carbon** (note Google deprecated Gemini 4 Argon on December 15, routing it to Carbon). Separate from `agy`, Google's 30-day [AI Ultra coding-agents pilot](/news/2026-12-11-google-ai-ultra-coding-agents-pilot) (through January 9, 2027) opens Gemini 4 inside seven third-party agents like OpenCode and Amp—under Unpaid Services Terms unsuitable for confidential repos. By default Google collects interaction data from the CLI to improve the product, with an opt-out in settings.

## Install and first run

```bash
# Claude Code (macOS, Linux, WSL)
curl -fsSL https://claude.ai/install.sh | bash
claude

# Gemini CLI (Node.js), with a paid API key
npm install -g @google/gemini-cli
export GEMINI_API_KEY="YOUR_API_KEY"
gemini

# Antigravity CLI (macOS, Linux)
curl -fsSL https://antigravity.google/cli/install.sh | bash
agy
```

All three have a one-shot mode for scripts: `claude -p "..."` and `agy -p "..."` each print a response and exit, and the Gemini CLI README lists non-interactive runs for workflow automation.

## The same MCP server in each

Adding one stdio MCP server shows how the config models differ.

Claude Code, in a project-level `.mcp.json` (or with `claude mcp add`):

```json
{
  "mcpServers": {
    "example": {
      "command": "npx",
      "args": ["-y", "@example/mcp-server"]
    }
  }
}
```

Gemini CLI nests the same block inside `~/.gemini/settings.json` and adds per-server options such as `timeout` and `trust`:

```json
{
  "mcpServers": {
    "example": {
      "command": "npx",
      "args": ["-y", "@example/mcp-server"],
      "timeout": 30000,
      "trust": false
    }
  }
}
```

Antigravity CLI moves servers into their own file, `~/.gemini/config/mcp_config.json` globally or `.agents/mcp_config.json` per workspace. Remote servers use `serverUrl` where Gemini CLI used `url` or `httpUrl`:

```json
{
  "mcpServers": {
    "remote-example": {
      "serverUrl": "https://mcp.example.com/sse"
    }
  }
}
```

Remote servers in Claude Code are one command: `claude mcp add --transport http notion https://mcp.notion.com/mcp`.

## Dimension by dimension

| | Claude Code (`v2.1.354`) | Gemini CLI (`v0.74.0`) | Antigravity CLI (`agy`) |
| --- | --- | --- | --- |
| Maker | Anthropic | Google | Google |
| Licence | Proprietary | Apache-2.0 | Proprietary, no CLI source published |
| Built in | Native binary (npm package optional) | TypeScript on Node.js | Go |
| Models | Claude only: **Opus 5.6**, **Sonnet 5.6**, Haiku 5.5, Fable 5.2 | Gemini via API key, Vertex or Code Assist; not tuned for Gemini 4 | **Gemini Helium** & Gemini 4 (Hydrogen/Neon/Carbon); Claude on paid plans |
| Free tier | None | None | Yes, weekly quota |
| Bring your own key | Console key, Bedrock, Google Cloud, Foundry | Yes | No |
| Project instructions | `CLAUDE.md` | `GEMINI.md` | `GEMINI.md` and `AGENTS.md` |
| Packaged extensions | Plugins, skills, MCP Skills | Extensions (`gemini extensions install <repo-url>`) | Plugins (`agy plugin import gemini`), Agent Plugins 1.1 hooks |
| Workspace skills path | `.claude/skills/` | `.gemini/skills/` | `.agents/skills/` |
| MCP config | `.mcp.json`, `claude mcp add` | `settings.json` | `mcp_config.json` |

## Where each one loses

**Claude Code** costs money from the first prompt and runs only Claude models. If you want to switch providers per task, compare [Claude Code vs OpenCode](/guides/comparisons/claude-code-vs-opencode) instead.

**Gemini CLI** is a narrowing target. Google points individuals elsewhere, says the harness is not tuned for its newest model generation, and tells people not to benchmark Gemini models with it. Choosing it today is a decision to stay on an enterprise licence or a paid key, in exchange for an Apache-2.0 codebase you can read and fork.

**Antigravity CLI** is closed and tied to your Google account's quota. There is no bring-your-own-key path for extra capacity, the migration guide still routes some configuration through `~/.gemini/` paths, and Google itself says parity with Gemini CLI is incomplete. Free and Google AI Plus accounts get Gemini 4 Hydrogen, not Neon or Carbon.

## How to choose

Start from the account you already have. A Claude subscription or Console key makes Claude Code the obvious pick, and its hooks, permission rules and subagents are what you want when a team has to encode policy rather than rely on prompts. A personal Google account with no budget points to Antigravity CLI, the only one of the three with a free agent loop. A Google Cloud organization with Code Assist licences can stay on Gemini CLI and keep an open-source agent, or trial Antigravity through a Cloud project.

If you are migrating off Gemini CLI as an individual, run `agy` once in a directory that has your old configuration: first launch offers to convert extensions and settings, and your `GEMINI.md` files keep working as they are. Budget an hour to move MCP servers and re-test any custom commands, which become skills.

For the wider field, including agents that are not tied to one model vendor, see [the CLI agents roundup](/guides/prompting/ai-coding-agents-cli-2026). If your alternative is OpenAI's terminal agent, read [Claude Code vs Codex CLI](/guides/comparisons/claude-code-vs-codex-cli).
