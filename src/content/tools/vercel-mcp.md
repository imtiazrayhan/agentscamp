---
name: "Vercel MCP"
title: "Vercel MCP"
description: "Vercel's official hosted remote MCP server (mcp.vercel.com) with OAuth 2.1, project-scoped URLs, build logs, and docs search."
date: 2026-12-16
reviewed: 2026-12-16
url: "https://vercel.com/docs/agent-resources/vercel-mcp"
pricing: "free"
category: "mcp"
os: ["Web"]
color: "purple"
topics: ["mcp", "devops-infra"]
audience: ["developers"]
tags: ["mcp", "vercel", "hosting", "frontend", "deployment"]
featured: false
sameAs:
  - "https://vercel.com/docs/agent-resources/vercel-mcp"
related: ["tool:cloudflare-mcp", "tool:netlify-mcp", "tool:vercel-sandbox", "guide:best-mcp-servers-for-devops", "guide:deploy-remote-mcp-server"]
alternativeTo: ["cloudflare-mcp", "netlify-mcp", "aws-mcp", "azure-mcp", "gcp-mcp"]
summary: "Vercel MCP is Vercel's official hosted remote MCP server at mcp.vercel.com. It authenticates over OAuth 2.1 (with optional project-scoped URLs via vercel mcp --project) and lets agents search Vercel docs, inspect deployments and failing build logs, manage environment variables, and query Web Analytics. Free with a Vercel account."
faq:
  - q: "What is the Vercel MCP endpoint URL?"
    a: "The hosted endpoint is https://mcp.vercel.com. To restrict an agent to a single repository and team, use https://mcp.vercel.com/<team>/<project> or run vercel mcp --project from the Vercel CLI."
  - q: "How does Vercel MCP authenticate?"
    a: "It uses OAuth 2.1 with a browser sign-in flow and supports Client ID Metadata Documents (CIMD). Access strictly follows your existing Vercel user, team RBAC, and enterprise SSO permissions."
  - q: "Can I host my own custom MCP server on Vercel?"
    a: "Yes. Separate from mcp.vercel.com, Vercel supports hosting custom Streamable HTTP MCP servers on Vercel Functions and Next.js using the mcp-handler package."
---

**Vercel MCP** is Vercel's official hosted remote Model Context Protocol server at `https://mcp.vercel.com`. It connects coding agents such as Claude Code, Claude Desktop, Cursor, and VS Code directly to your Vercel projects, deployments, build logs, environment variables, Web Analytics, and official docs — with nothing to install or run locally.

## Highlights

- **Zero-install remote HTTP endpoint.** Point any MCP client at `https://mcp.vercel.com` and complete browser-based OAuth 2.1 sign-in. Enterprise SSO and team RBAC carry over automatically.
- **Project-scoped URLs.** Connecting to `https://mcp.vercel.com/<team>/<project>` (or running `vercel mcp --project`) narrows the server's scope to one project, reducing accidental cross-project edits when working in multi-app teams.
- **Interactive CLI setup.** Running `vercel mcp` via the Vercel CLI discovers supported local clients (Claude Code, Cursor, VS Code) and writes the MCP configuration automatically.
- **Debugging and deploy workflows.** Agents can list deployments, fetch failing build logs directly without copy-pasting from the dashboard, inspect or manage environment variables, trigger or cancel builds, search Vercel docs, and read Web Analytics metrics.
- **Custom MCP hosting path.** If you are building your own remote MCP server rather than operating Vercel itself, Vercel pairs `mcp-handler` with Vercel Functions/Next.js for Streamable HTTP hosting (and [Vercel Sandbox](/tools/vercel-sandbox) for isolated code execution).

## In an AI-assisted workflow

Register the hosted server with the Vercel CLI, or add the URL directly to an MCP client config:

```json
{
  "mcpServers": {
    "vercel": {
      "type": "http",
      "url": "https://mcp.vercel.com"
    }
  }
}
```

Use a project-scoped URL (`https://mcp.vercel.com/<team>/<project>`) inside a repository's `.mcp.json` whenever an agent only needs to inspect that single app's preview builds and logs.

## Trade-offs and when to skip

- **Proprietary and Vercel-only.** Unlike [Cloudflare MCP](/tools/cloudflare-mcp), [AWS MCP](/tools/aws-mcp), or [Azure MCP Server](/tools/azure-mcp), `mcp.vercel.com` is a closed-source hosted endpoint scoped strictly to Vercel resources — no self-hosted server and no Code Mode meta-API.
- **No broad edge-cloud primitives.** It is built for frontend/Next.js hosting, Functions, and deploy triage rather than raw DNS/Zero Trust/object-storage/queue control planes.
- **Skip it** if your site deploys on Cloudflare Workers, Netlify, AWS, or GCP. Compare [Netlify MCP](/tools/netlify-mcp), [Cloudflare MCP](/tools/cloudflare-mcp), [AWS MCP](/tools/aws-mcp), and [Cloudflare MCP alternatives](/tools/cloudflare-mcp/alternatives).
