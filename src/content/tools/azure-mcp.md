---
name: "Azure MCP Server"
title: "Azure MCP Server"
description: "Microsoft's official MIT-licensed MCP server consolidating Azure services into one server with namespace scoping and read-only mode."
date: 2026-12-16
reviewed: 2026-12-16
url: "https://learn.microsoft.com/en-us/azure/developer/azure-mcp-server/overview"
pricing: "free"
category: "mcp"
repo: "https://github.com/microsoft/mcp"
license: "MIT"
os: ["macOS", "Windows", "Linux"]
color: "blue"
topics: ["mcp", "devops-infra"]
audience: ["developers"]
tags: ["mcp", "azure", "microsoft", "cloud", "devops"]
featured: false
sameAs:
  - "https://github.com/microsoft/mcp"
  - "https://www.npmjs.com/package/@azure/mcp"
related: ["tool:cloudflare-mcp", "tool:aws-mcp", "tool:gcp-mcp", "guide:best-mcp-servers-for-devops", "guide:claude-code-mcp-setup", "agent:cloud-architect"]
alternativeTo: ["cloudflare-mcp", "aws-mcp", "gcp-mcp", "vercel-mcp", "netlify-mcp"]
summary: "Azure MCP Server is Microsoft's official MIT-licensed MCP server (in microsoft/mcp, ~3,900 GitHub stars; @azure/mcp v3.0.3 as of December 2026) that exposes Azure services through a single configurable server. Three server modes (single, namespace, all), service allowlists, and a built-in read-only flag keep context bloat and write risk down."
faq:
  - q: "Where is the official Azure MCP Server repository?"
    a: "It lives inside Microsoft's consolidated microsoft/mcp monorepo under servers/Azure.Mcp.Server. The older standalone Azure/azure-mcp repository was archived in mid-2025."
  - q: "How does Azure MCP Server avoid flooding the context window with tools?"
    a: "It exposes three server modes: namespace (default, collapsing tools per Azure service), single (one dispatcher tool), and all (every tool individually). You can also restrict exposed surfaces with enabledServices allowlists."
  - q: "Does Azure MCP Server support read-only operation?"
    a: "Yes. Enable read-only mode (azureMcp.readOnly in VS Code or the matching server flag) and pair it with least-privilege Azure RBAC assignments so the agent cannot mutate resources."
---

**Azure MCP Server** is Microsoft's official, MIT-licensed Model Context Protocol server for Azure. Unlike fragmented per-product repos, Microsoft consolidated Azure's MCP tooling into a single server under `microsoft/mcp` (`servers/Azure.Mcp.Server`, roughly 3,900 GitHub stars as of December 2026) and ships it as `@azure/mcp` on npm (v3.0.3 as of December 2026), on NuGet/PyPI, and as a VS Code extension. The older standalone `Azure/azure-mcp` repository is archived.

## Highlights

- **Three tool-exposure modes.** Set `serverMode` to `namespace` (default, one collapsed group per Azure service), `single` (one routing tool to minimize upfront schema tokens), or `all` (register every individual tool). That directly addresses the same MCP context-bloat problem Cloudflare solves with Code Mode, without requiring the model to write JavaScript.
- **Explicit service allowlists.** Restrict a session to specific namespaces — such as `["storage", "keyvault"]` — so an agent debugging a blob store never sees unrelated networking or compute tools.
- **Built-in read-only toggle and SSRF guards.** Setting `readOnly` blocks write operations at the server layer before they reach Azure, and SSRF protections are enabled by default (only disabled via an explicit `--dangerously-disable-ssrf-protections-by-namespace` flag).
- **Native Azure auth.** Inherits Azure RBAC and Entra ID credentials from your local developer environment, so server permissions mirror existing enterprise policies and sovereign cloud configs.

## In an AI-assisted workflow

In VS Code (paired with the Azure MCP Server extension or GitHub Copilot for Azure), lock down both context footprint and blast radius in settings:

```json
{
  "azureMcp.serverMode": "namespace",
  "azureMcp.enabledServices": ["storage", "keyvault"],
  "azureMcp.readOnly": true
}
```

Outside VS Code, clients can invoke the `@azure/mcp` npm package locally over stdio (see the [Microsoft Learn documentation](https://learn.microsoft.com/en-us/azure/developer/azure-mcp-server/overview) for exact CLI flags across Claude Code, Cursor, and Windsurf).

## Trade-offs and when to skip

- **Local-first default.** Compared to [Cloudflare MCP](/tools/cloudflare-mcp) or [Vercel MCP](/tools/vercel-mcp), which give you a single hosted HTTPS URL with browser OAuth, standard Azure MCP Server setups run a local package or VS Code extension against your Azure CLI/Entra credentials.
- **Leave `all` mode off unless needed.** Expanding every Azure service into individual tools burns thousands of tokens before the first prompt; keep `namespace` or `single` plus `enabledServices`.
- **Skip it** if you deploy outside Azure. Compare [AWS MCP](/tools/aws-mcp), [Google Cloud MCP](/tools/gcp-mcp), [Cloudflare MCP](/tools/cloudflare-mcp), [Vercel MCP](/tools/vercel-mcp), and [Netlify MCP](/tools/netlify-mcp), or see [Cloudflare MCP alternatives](/tools/cloudflare-mcp/alternatives).
