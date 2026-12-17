---
name: "FastMCP"
title: "FastMCP"
description: "A Pythonic framework for building Model Context Protocol servers and clients — decorator-based tools, resources, and prompts, with auth and deployment built in."
url: "https://gofastmcp.com"
date: 2026-06-04
updated: "2026-12-07"
reviewed: "2026-12-07"
pricing: "open-source"
category: "sdk"
repo: "https://github.com/PrefectHQ/fastmcp"
license: "Apache-2.0"
sameAs: ["https://github.com/PrefectHQ/fastmcp", "https://gofastmcp.com"]
os: ["Linux", "macOS", "Windows"]
color: "green"
topics: ["mcp", "architecture"]
audience: ["ai-engineers"]
tags: ["mcp", "python", "sdk", "open-source"]
featured: false
related: ["guide:building-an-mcp-server", "agent:mcp-server-engineer", "tool:mcp-inspector", "guide:deploy-remote-mcp-server", "skill:mcp-server-scaffolder"]
alternativeTo: ["cloudflare-mcp", "modal", "e2b", "vercel-sandbox"]
summary: "FastMCP is a Pythonic framework for Model Context Protocol servers and clients: decorate functions with @mcp.tool, @mcp.resource, or @mcp.prompt to generate schemas from type hints and docstrings. v1.0 was folded into the official MCP Python SDK (now MCPServer in SDK v2); standalone FastMCP 4.x adds sessionless protocol support, auth, MCP Apps, and Skills."
faq:
  - q: "What is FastMCP?"
    a: "FastMCP is a high-level, Pythonic framework for building Model Context Protocol servers and clients. Instead of hand-wiring JSON-RPC and transports, you decorate plain Python functions with @mcp.tool, @mcp.resource, or @mcp.prompt, and FastMCP turns them into a compliant server — generating the schemas the client advertises to the model from your type hints and docstrings."
  - q: "Is FastMCP free?"
    a: "Yes — FastMCP is free and open source under Apache-2.0. Its original 1.0 version was folded into the official MCP Python SDK (which renamed its embedded class to MCPServer in SDK v2); the actively developed standalone framework is FastMCP 4.x (v4.2.6 as of November 2026), adding sessionless 2026-07-28 MCP protocol support, auth, MCP Apps, server-hosted Skills, composition, and OpenAPI/FastAPI generation."
  - q: "How do I build an MCP server with FastMCP?"
    a: "Create a FastMCP instance, decorate a typed function with @mcp.tool, and call mcp.run() — stdio by default, or Streamable HTTP for remote use. The function's name, type hints, and docstring become the tool's name, schema, and description, so write the docstring for the model: what the tool does, what it returns, and when to use it."
---

FastMCP is a high-level, **Pythonic** framework for building Model Context Protocol (MCP) servers and clients, documented at [gofastmcp.com](https://gofastmcp.com) and maintained on [GitHub](https://github.com/PrefectHQ/fastmcp). Instead of hand-wiring JSON-RPC framing, schema serialization, and transport lifecycles, you decorate plain Python functions — `@mcp.tool`, `@mcp.resource`, `@mcp.prompt` — and FastMCP turns them into a compliant MCP server whose input schemas and descriptions come directly from your type hints and docstrings.

It is aimed at Python developers who want to expose an internal API, database, or workflow as an MCP server with minimal boilerplate, then graduate that same codebase to authenticated, horizontally scaled remote deployments. FastMCP's original 1.0 version was folded into the official MCP Python SDK (which renamed its embedded `FastMCP` class to `MCPServer` in SDK v2); the actively developed standalone framework — now **FastMCP 4.x** (`4.0.0` shipped August 31, 2026; `4.2.6` as of November 2026) — builds on MCP Python SDK v2 and the sessionless `2026-07-28` MCP protocol revision, adding authentication, deployment helpers, interactive MCP Apps, server-hosted Skills, composition, proxying, and server generation from existing OpenAPI specs or FastAPI applications.

## Highlights

- **Decorator-first ergonomics** — `@mcp.tool`, `@mcp.resource`, and `@mcp.prompt` on ordinary sync or async Python functions; Pydantic/type annotations generate strict JSON Schema inputs automatically.
- **Sessionless protocol & dual-era negotiation** — FastMCP 4 runs stateful workflows (follow-up input requests, auth state, background tasks) over the sessionless `2026-07-28` MCP revision behind standard stateless load balancers, negotiating legacy and current protocol eras per connection across stdio and Streamable HTTP.
- **Auth, MCP Apps & server-hosted Skills** — built-in authentication primitives, deployment helpers, interactive apps (`FastMCPApp`), server-hosted `SKILL.md` Skills, and an experimental `CodeModeClient`.
- **Composition & proxying** — mount modular sub-servers under prefixes or proxy remote MCP servers behind a single gateway surface without rewriting tool handlers.
- **OpenAPI and FastAPI bridge** — generate an MCP server directly from an existing OpenAPI specification or FastAPI app, letting teams expose vetted HTTP endpoints to agents quickly before hand-tuning tool surfaces.

## In an AI-assisted workflow

Install the standalone package (`pip install fastmcp` or `uv add fastmcp`), define typed tools and read-only resources, and start on stdio for local clients or Streamable HTTP for remote deployments:

```python
from fastmcp import FastMCP

mcp = FastMCP("weather")

@mcp.tool
def get_weather(city: str, units: str = "c") -> str:
    """Get current weather for a city. Use for live conditions, not multi-day forecasts."""
    data = fetch_weather(city, units)
    return f"{data.temp}° — {data.conditions}"

@mcp.resource("weather://supported-cities")
def supported_cities() -> str:
    """List cities supported by the weather provider."""
    return "London, New York, Tokyo, Dhaka"

if __name__ == "__main__":
    # Local Claude Code / Cursor via stdio:
    mcp.run()
    # Remote deployment via Streamable HTTP:
    # mcp.run(transport="http", host="0.0.0.0", port=8000)
```

Before wiring a server into a coding agent, inspect its generated schemas and exercise edge-case inputs with the [MCP Inspector](/tools/mcp-inspector). FastMCP also ships an in-process client (`fastmcp.Client`) so pytest suites can call tools directly against your `FastMCP` instance without spawning subprocesses or opening sockets.

> [!TIP]
> The function's name, type hints, and docstring become the tool's name, JSON Schema, and model-facing description — the routing signal the LLM uses to decide when to call it. Keep docstrings concrete (what the tool does, what it returns, and when *not* to use it), and keep auto-generated OpenAPI surfaces pruned to the handful of endpoints an agent actually needs.

## Standalone FastMCP vs. official MCP Python SDK

Because FastMCP 1.0 was absorbed into the official `mcp` package, Python teams routinely ask which one to install:

- **Pick standalone `fastmcp` (4.x)** when you are building production or remote MCP servers and want built-in authentication, stateless Streamable HTTP scaling, server mounting/proxying, FastAPI/OpenAPI conversion, MCP Apps, or in-process testing utilities without assembling them yourself.
- **Pick the official `mcp` Python SDK (`MCPServer`)** when you want minimal dependencies for a small local stdio server, or when an enterprise dependency policy restricts you to the core protocol reference SDK.

## Good to know

FastMCP is free and open source under Apache-2.0 (~29k GitHub stars, `v4.2.6` as of November 2026), with a TypeScript sibling (`@prefecthq/fastmcp-ts`) for Node teams. Generating an MCP server automatically from a large OpenAPI spec is fast for prototyping, but dumping 60 REST endpoints straight into an agent's context hurts tool-selection accuracy and burns prompt tokens — curate and consolidate endpoints into intent-shaped tools before shipping.

For production auth and governance patterns, see [MCP OAuth 2.1 and Vetting MCP Servers](/guides/ai-safety/mcp-oauth-2-1-and-vetting-mcp-servers) and [Best MCP Gateways (2026)](/guides/comparisons/best-mcp-gateways-2026). For the full build-to-deploy path, start with [Building an MCP Server](/guides/advanced/building-an-mcp-server) and [Deploying a Remote MCP Server](/guides/mcp/deploy-remote-mcp-server).
