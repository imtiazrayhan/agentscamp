---
title: "MCP Python SDK 2.4.0 Adds OAuth Client and Skills, Drops 3.10"
description: "MCP Python SDK 2.4.0 ships a built-in OAuth client, provisional Agent Skills and extension APIs, drops Python 3.10, and changes server error behavior."
kind: "update"
category: "apis"
date: "2026-12-19"
author: "Imtiaz Rayhan"
topics:
  - "mcp"
  - "ai-agents-systems"
audience:
  - "developers"
  - "ai-engineers"
  - "devops"
tags:
  - "mcp"
  - "python-sdk"
  - "oauth"
  - "agent-skills"
summary: "The MCP Python SDK 2.4.0 adds a batteries-included OAuth client, provisional Agent Skills, custom extension methods, and middleware. It requires Python 3.11 or later and changes several client and server behaviors."
keyTakeaways:
  - "The new mcp.client.oauth module provides BrowserAuth, OAuthApp, ClientCredentialsAuth, and BearerAuth, and OAuthClientProvider is deprecated."
  - "Agent Skills, the extensions API, and middleware are all marked provisional."
  - "Python 3.10 is dropped; pip and uv on 3.10 keep installing 2.3.0. Python 3.15 is now supported."
  - "Unexpected handler exceptions now return a generic internal error on legacy sessions; raise MCPError to send a message."
  - "Custom TokenStorage implementations should persist the new bound_issuer and bound_client_id fields."
sources:
  - title: "MCP Python SDK v2.4.0 release notes"
    url: "https://github.com/modelcontextprotocol/python-sdk/releases/tag/v2.4.0"
    publisher: "Model Context Protocol"
related:
  - "glossary:model-context-protocol"
  - "glossary:agent-skills"
faq:
  - q: "What happens if I am still on Python 3.10?"
    a: "pip and uv will keep installing mcp 2.3.0, so an unpinned upgrade will not fail loudly but will not give you the new features."
  - q: "Do I have to move to the new OAuth client now?"
    a: "OAuthClientProvider is deprecated rather than removed in this release. New code should use the classes in mcp.client.oauth."
  - q: "How do I enable Agent Skills?"
    a: "Install the mcp[skills] extra. Servers can serve skills from disk or from SkillDefinition objects, and clients consume them with SkillsClientExtension."
---

The [Model Context Protocol](/glossary/model-context-protocol) Python SDK released version 2.4.0 on December 19, 2026. Install it with `pip install --upgrade mcp==2.4.0`.

## What changed

- **OAuth client:** `mcp.client.oauth` adds `BrowserAuth` for CLIs and desktop apps, `OAuthApp` for multi-user web apps, `ClientCredentialsAuth` for services, and `BearerAuth` for existing tokens. Pass one as `auth=` to `Client`. Token storage is built in, and `OAuthClientProvider` in `mcp.client.auth` is deprecated.
- **Agent Skills (provisional):** The `mcp[skills]` extra lets servers serve [skills](/glossary/agent-skills) from disk or from `SkillDefinition`. `SkillsClientExtension` verifies downloaded file sizes and SHA-256 digests.
- **Extensions (provisional):** Define custom JSON-RPC methods once with `Method` for client and server, and attach middleware and lifespan hooks through `Extension`.
- **Middleware (provisional):** Clients take `middleware=[...]` to inspect, modify, or reject outbound calls. Servers get typed per-method hooks such as `on_call_tool`.

## Upgrade notes

- **Python:** 3.11 or later is required.
- **Errors:** Unexpected handler exceptions return `-32603` "Internal server error" on legacy sessions too. Handler errors on protocol `2026-07-28` return HTTP 200 instead of 400.
- **Host and Origin checks:** Wildcard `:*` entries now require a numeric port, comparisons ignore case, and duplicate `Host` or `Origin` headers are rejected.
- **Stateless servers:** GET requests now get a 405.
- **Cancellation:** Cancelling a Streamable HTTP client's `async with` block now terminates the session unless `terminate_on_close=False` is set.
- **Output:** Non-string tool, resource, and prompt text is serialized as compact JSON, and generated schema titles are omitted.
- **Tracing:** OpenTelemetry spans mark tool results with `isError` as `ERROR`.

## Why it matters for builders

The OAuth client is the part worth adopting first: it replaces authentication glue that each client had to assemble. If you wrote your own `TokenStorage`, update it to persist `bound_issuer` and `bound_client_id` before you roll out.

Treat this minor version as a migration, not a routine bump. Snapshot tests that compare tool output or generated schemas are likely to change. Error-rate dashboards may jump once `isError` results count as failed spans, and clients that relied on exception text from your server will now see a generic message.

Keep the provisional APIs behind your own thin wrapper and pin the exact version, since their shape can still move. If you also run the JavaScript side, see what changed in [TypeScript SDK 2.6.0](/news/2026-12-18-mcp-typescript-sdk-2-6-events-tasks).
