---
name: "AWS MCP"
title: "AWS MCP"
description: "AWS's official MCP ecosystem: open-source awslabs/mcp servers and the managed AWS MCP Server successor in Agent Toolkit for AWS."
date: 2026-12-16
reviewed: 2026-12-16
url: "https://awslabs.github.io/mcp/"
pricing: "free"
category: "mcp"
repo: "https://github.com/awslabs/mcp"
license: "Apache-2.0"
os: ["Web", "macOS", "Windows", "Linux"]
color: "orange"
topics: ["mcp", "devops-infra"]
audience: ["developers"]
tags: ["mcp", "aws", "cloud", "devops", "infrastructure"]
featured: false
sameAs:
  - "https://github.com/awslabs/mcp"
  - "https://github.com/aws/agent-toolkit-for-aws"
  - "https://docs.aws.amazon.com/agent-toolkit/latest/userguide/"
related: ["tool:cloudflare-mcp", "tool:azure-mcp", "tool:gcp-mcp", "guide:best-mcp-servers-for-devops", "guide:claude-code-mcp-setup", "agent:cloud-architect"]
alternativeTo: ["cloudflare-mcp", "azure-mcp", "gcp-mcp", "vercel-mcp", "netlify-mcp"]
summary: "AWS MCP spans two official tracks: the Apache-2.0 awslabs/mcp suite (~10,000 GitHub stars as of December 2026) of specialized service servers, and Agent Toolkit for AWS (launched May 2026) plus the managed remote AWS MCP Server for production workloads. Connecting is free; standard AWS resource and API charges apply."
faq:
  - q: "Should I use awslabs/mcp or Agent Toolkit for AWS?"
    a: "For production teams, AWS recommends Agent Toolkit for AWS (launched May 2026), which adds IAM condition keys separating agent actions from human ones alongside CloudWatch and CloudTrail visibility. Use awslabs/mcp when you want a specific standalone Apache-2.0 server locally via uvx."
  - q: "How does AWS MCP handle authentication?"
    a: "Local servers inherit standard AWS credentials (environment variables, AWS profiles, or SSO). The managed remote AWS MCP Server uses SigV4 via mcp-proxy-for-aws so requests stay signed with IAM identities and logged in CloudTrail."
  - q: "How much does AWS MCP cost?"
    a: "The MCP servers and Agent Toolkit for AWS are Apache-2.0 and free to install. You pay only for the underlying AWS services and API calls your agent invokes."
---

**AWS MCP** is Amazon Web Services' official Model Context Protocol lineup for letting coding agents inspect docs, query infrastructure, and operate AWS accounts. Rather than one monolithic local binary, it splits into two active layers as of December 2026: the open-source `awslabs/mcp` monorepo of specialized servers (about 10,000 GitHub stars) and the GA **Agent Toolkit for AWS** (`aws/agent-toolkit-for-aws`, about 3,800 stars), which AWS positions as the production successor.

## Highlights

- **Specialized service servers (`awslabs/mcp`).** Separate Apache-2.0 servers cover AWS documentation, CDK/IaC, serverless, containers, databases, observability, messaging, and cost operations, so you mount only the slice a repo touches instead of loading every AWS service schema.
- **Managed remote endpoint.** AWS also exposes a hosted AWS MCP Server (`https://aws-mcp.us-east-1.api.aws/mcp`) reached through `mcp-proxy-for-aws` over `uvx`, combining API access and documentation without maintaining local service packages.
- **Production guardrails in Agent Toolkit for AWS.** Shipped in May 2026, it introduces IAM condition keys that distinguish agent actions from human actions, pairs with CloudTrail and CloudWatch auditing, and installs directly as a Claude Code plugin (`/plugin install aws-core@claude-plugins-official`) or via `aws configure agent-toolkit`.
- **No SSE transport.** Like the rest of the 2026 MCP ecosystem, `awslabs/mcp` dropped legacy Server-Sent Events support in favor of stdio (local) and Streamable HTTP (remote).

## In an AI-assisted workflow

For a quick remote connection backed by your existing AWS profile and region, point your MCP client at the managed endpoint via `mcp-proxy-for-aws`:

```json
{
  "mcpServers": {
    "aws-mcp-remote": {
      "command": "uvx",
      "args": [
        "mcp-proxy-for-aws@latest",
        "https://aws-mcp.us-east-1.api.aws/mcp",
        "--metadata",
        "AWS_REGION=us-east-1"
      ]
    }
  }
}
```

If you work in Claude Code and want AWS's evaluated skills alongside MCP guardrails, install `aws-core@claude-plugins-official` from the Agent Toolkit for AWS instead of wiring individual `awslabs` packages by hand.

## Trade-offs and when to skip

- **Fragmented transition.** Because AWS still maintains `awslabs/mcp` while migrating flagship workflows into Agent Toolkit for AWS, older blog tutorials still reference standalone `awslabs.aws-api-mcp-server` configs that are now in maintenance mode. Check the active README before standardizing team-wide.
- **IAM blast radius.** Broad local profiles (`AdministratorAccess`) turn any prompt injection or bad plan into a real account mutation. Bind MCP sessions to a dedicated read-only or least-privilege role.
- **Skip it** if your infrastructure lives on Cloudflare, Azure, GCP, or Vercel — cloud MCP servers front their own vendor's control plane. Compare [Cloudflare MCP](/tools/cloudflare-mcp), [Azure MCP Server](/tools/azure-mcp), [Google Cloud MCP](/tools/gcp-mcp), [Vercel MCP](/tools/vercel-mcp), and [Netlify MCP](/tools/netlify-mcp), or check [Cloudflare MCP alternatives](/tools/cloudflare-mcp/alternatives) for a full breakdown.
