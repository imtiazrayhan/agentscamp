---
name: "Netlify MCP"
title: "Netlify MCP"
description: "Netlify's official @netlify/mcp server letting coding agents create sites, manage deploys, env vars, extensions, and Agent Runner runs."
date: 2026-12-16
reviewed: 2026-12-16
url: "https://docs.netlify.com/build/build-with-ai/agent-setup-guides/agent-setup-overview/#mcp-server-support"
pricing: "free"
category: "mcp"
repo: "https://github.com/netlify/netlify-mcp"
license: "ISC"
os: ["macOS", "Windows", "Linux"]
color: "cyan"
topics: ["mcp", "devops-infra"]
audience: ["developers"]
tags: ["mcp", "netlify", "hosting", "jamstack", "deployment"]
featured: false
sameAs:
  - "https://github.com/netlify/netlify-mcp"
  - "https://www.npmjs.com/package/@netlify/mcp"
related: ["tool:cloudflare-mcp", "tool:vercel-mcp", "guide:best-mcp-servers-for-devops", "guide:claude-code-mcp-setup"]
alternativeTo: ["cloudflare-mcp", "vercel-mcp", "aws-mcp", "azure-mcp", "gcp-mcp"]
summary: "Netlify MCP (@netlify/mcp v1.24.0, ISC license, ~77 GitHub stars as of December 2026) is Netlify's official MCP server bridging the Netlify API and CLI. Run via npx with Node.js 22+, it creates and deploys projects, manages env vars, access controls, forms, and extensions, and launches Netlify Agent Runner deploy previews."
faq:
  - q: "What Node.js version does Netlify MCP require?"
    a: "The netlify/netlify-mcp README requires Node.js 22 or higher to run @netlify/mcp locally via npx."
  - q: "How is Netlify MCP licensed and priced?"
    a: "The @netlify/mcp npm package is open source under the ISC license and free to use. Underlying site hosting, build minutes, and extensions follow your Netlify plan."
  - q: "How does Netlify MCP compare to Vercel MCP and Cloudflare MCP?"
    a: "All three are first-party platform MCP servers for their respective hosting stacks. Netlify MCP runs locally via npx (@netlify/mcp) wrapping the Netlify API/CLI, whereas Vercel MCP and Cloudflare MCP connect primarily to hosted Streamable HTTP endpoints over OAuth."
---

**Netlify MCP** (`@netlify/mcp`, v1.24.0 as of December 2026, ISC license) is Netlify's official Model Context Protocol server connecting AI coding agents to the Netlify API and CLI. It gives clients such as Claude Code, Cursor, Windsurf, VS Code, Cline, and Warp direct access to create projects, ship deploys, configure secrets, and kick off Netlify Agent Runner runs.

## Highlights

- **One-line `npx` launch.** Runs locally over stdio without a global install, reusing your Netlify CLI authentication or Personal Access Token.
- **Full site lifecycle tools.** Create and deploy Netlify projects, inspect build failures, update environment variables and secrets, modify access controls, install or remove Netlify extensions, and toggle form submissions.
- **Netlify Agent Runner integration.** Includes tools (such as `netlify-open-agent-run`) to start cloud agent tasks against a project, modify or build a site, and follow execution to a live deploy preview.
- **Permissive ISC license.** Small, inspectable TypeScript repository at `netlify/netlify-mcp` so teams can audit exactly which Netlify API endpoints and CLI commands are exposed.

## In an AI-assisted workflow

Add `@netlify/mcp` to your MCP client configuration (requires Node.js 22 or newer):

```json
{
  "mcpServers": {
    "netlify": {
      "command": "npx",
      "args": ["-y", "@netlify/mcp"]
    }
  }
}
```

Authenticate with the Netlify CLI beforehand (or pass a scoped Personal Access Token) and keep it scoped to the specific repo in `.mcp.json` rather than globally across unrelated projects.

## Trade-offs and when to skip

- **Requires Node.js 22+.** Older LTS machines still pinned to Node 18 or 20 fail until upgraded.
- **Local process + Netlify-only scope.** Unlike [Vercel MCP](/tools/vercel-mcp) (`mcp.vercel.com`) and [Cloudflare MCP](/tools/cloudflare-mcp) (`mcp.cloudflare.com/mcp`), which expose hosted HTTPS endpoints, `@netlify/mcp` runs as a local stdio process wrapping Netlify's platform alone.
- **Skip it** if you host on Vercel, Cloudflare, AWS, Azure, or GCP. Compare [Vercel MCP](/tools/vercel-mcp), [Cloudflare MCP](/tools/cloudflare-mcp), and [Cloudflare MCP alternatives](/tools/cloudflare-mcp/alternatives).
