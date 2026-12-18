---
title: "MCP TypeScript SDK 2.6.0 Adds Experimental Events and Tasks"
description: "MCP TypeScript SDK 2.6.0 adds experimental server events, pollable tool tasks, and a new Skills setup, plus wire changes to check before upgrading."
kind: "update"
category: "apis"
date: "2026-12-18"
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
  - "typescript-sdk"
  - "events"
  - "async-tasks"
  - "agent-skills"
summary: "The MCP TypeScript SDK 2.6.0, released December 17, 2026, adds experimental Events (SEP-3415) over poll, push, or webhook, plus pollable tool Tasks. Upgrade clients before servers if you handle these methods yourself."
keyTakeaways:
  - "Events let clients subscribe to server events by polling, push, or webhook, and are served only on protocol 2026-07-28."
  - "Tools can return a task that the client polls, through new ext/tasks subpaths on server, client, and core."
  - "Both the Events API and the Tasks subpaths are experimental and may change in a minor release."
  - "Skills now load through the extensions option on McpServer, and attach() is deprecated."
  - "On protocol 2026-07-28, createMcpHandler rejects events requests without the Mcp-Name header, which clients up to 2.5.0 do not send on these methods."
sources:
  - title: "MCP TypeScript SDK 2.6.0 release notes"
    url: "https://github.com/modelcontextprotocol/typescript-sdk/releases/tag/v2.6.0"
    publisher: "Model Context Protocol"
  - title: "@modelcontextprotocol/server changelog (v2.6.0)"
    url: "https://raw.githubusercontent.com/modelcontextprotocol/typescript-sdk/v2.6.0/packages/server/CHANGELOG.md"
    publisher: "Model Context Protocol"
  - title: "@modelcontextprotocol/client changelog (v2.6.0)"
    url: "https://raw.githubusercontent.com/modelcontextprotocol/typescript-sdk/v2.6.0/packages/client/CHANGELOG.md"
    publisher: "Model Context Protocol"
  - title: "MCP TypeScript SDK 1.32.3 release notes"
    url: "https://github.com/modelcontextprotocol/typescript-sdk/releases/tag/1.32.3"
    publisher: "Model Context Protocol"
related:
  - "glossary:model-context-protocol"
faq:
  - q: "Are MCP Events stable enough for production?"
    a: "The SDK says the whole Events API is experimental and may change in a minor release. Pin an exact version if you build on it."
  - q: "Do I need to upgrade clients or servers first?"
    a: "Clients first, if you serve events or task methods with your own handlers. Version 2.6.0 clients send the Mcp-Name header that the newer handler expects."
  - q: "Do existing Skills setups break?"
    a: "attach(server) still works but is deprecated. If you move to the extensions option, check for overlapping ResourceTemplate registrations, because the skills template is registered first by default."
---

The [Model Context Protocol](/glossary/model-context-protocol) TypeScript SDK released version 2.6.0 on December 17, 2026. It adds two experimental extensions, Events and Tasks, changes how Skills are registered, and alters some behavior on the wire.

## What changed

- **Events (SEP-3415):** Clients can subscribe to server events. A subscription prefers webhook when configured, then push, then poll. The APIs live under `ext/events` subpaths, including a Node.js webhook sender at `@modelcontextprotocol/server/ext/events/node`.
- **Tasks:** A tool can return a task that the client polls. Servers get `TasksExtension` and a `TaskStore` with an in-memory reference implementation. Clients get `TasksClientExtension`.
- **Skills:** Pass the extension through `new McpServer(info, { extensions: [skills] })`. The older `attach()` call is deprecated.

Both the Events API and the `ext/tasks` subpaths are marked experimental and may change in a minor release.

## Upgrade notes

- **Protocol version:** Events are served only on protocol `2026-07-28`.
- **Required header:** On that protocol, `createMcpHandler` requires `Mcp-Name` on `events/*` requests. Clients up to 2.5.0 do not send it on events or task methods.
- **Error codes:** Spec-method requests with schema-invalid parameters now return `-32602` instead of `-32603`. A tool that throws `MissingRequiredClientCapabilityError` on `2026-07-28` returns JSON-RPC `-32021` instead of an `isError` result.
- **Output validation:** `McpServer` no longer validates non-final results, such as task handles, against `outputSchema`.
- **Event stores:** Stream IDs are now per-session UUIDs instead of `_GET_stream`. A custom store may need updating, or stream resumption can fail with a 400.

Teams on the 1.x line should read the [1.32.3 release notes](https://github.com/modelcontextprotocol/typescript-sdk/releases/tag/1.32.3) too. It changes event stream IDs as well, and `createMcpExpressApp` JSON routes and OAuth handlers now return 415 for compressed request bodies.

## Webhook and replica limits

Webhook delivery turns on only when `webhookTtlMs`, `webhookSender`, and `getPrincipal` are all set. The bundled `nodeWebhookSender()` requires HTTPS, resolves the host on every send, refuses special-purpose IP addresses, follows no redirects, and gives up after 5 seconds. The `trustedOrigins` option relaxes the HTTPS and private-address rules and is meant for development.

With several replicas sharing a store, `emit()` reaches push streams and the poll buffer only on the process that emitted. Limits such as `maxSubscriptions` are counted per process.

## Why it matters for builders

Events and Tasks address two things agents otherwise handle with custom glue: hearing that something changed, and waiting on slow tools. They are worth prototyping now, but not yet worth a public contract.

The replica behavior is the sharpest constraint. Behind a load balancer, a subscriber connected to one instance will not receive a pushed event emitted on another, even with a shared store. Test with at least two replicas, and either route each event to every instance or keep the event server single-process until your design covers this.

If you write a custom webhook sender, you take on the address checks the bundled one performs. A subscriber-supplied callback URL without them is a server-side request forgery risk.
