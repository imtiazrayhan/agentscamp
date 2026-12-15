---
title: "MCP vs A2A: AI Agent Protocols Explained"
description: "What MCP and A2A standardize, how Agent Cards and stateful Tasks work, live Dec 2026 ecosystem adoption, AAIF governance, and when you actually need A2A."
author: "Imtiaz Rayhan"
date: 2026-06-11
updated: 2026-12-15
reviewed: 2026-12-15
color: "green"
topics: ["mcp", "architecture"]
audience: ["developers", "ai-engineers"]
tags: ["mcp", "a2a", "protocols", "agents", "interoperability"]
featured: false
summary: "MCP connects an agent to tools and data; A2A connects independently operated agents via signed Agent Cards, stateful Tasks, and Artifacts. Both now sit under the Linux Foundation's Agentic AI Foundation. Most teams should ship MCP today and skip A2A until an external team or vendor's agent needs to delegate work to yours."
keyTakeaways:
  - "They are orthogonal layers, not rivals: MCP is vertical (an agent calling tools/data), while A2A is horizontal (independently operated agents delegating multi-turn tasks to each other)."
  - "Architecturally they nest: an A2A server handling a delegated billing task uses MCP internally to query Postgres or Stripe."
  - "A2A v1.0 (spec v1.0.1, ~27.0k GitHub stars; Python a2a-sdk v1.4.1 as of Dec 2026) standardizes /.well-known/agent-card.json discovery, signed cards, stateful Task lifecycles with input-required/auth-required interrupts, and JSON-RPC, gRPC, and HTTP+JSON bindings."
  - "Watch the silent v1.0 header trap: A2A clients must send A2A-Version: 1.0—an omitted or empty header falls back to pre-1.0 (0.3) behavior."
  - "Governance converged inside the Linux Foundation's Agentic AI Foundation (AAIF): Anthropic donated MCP in Dec 2025, and A2A joined the same foundation in Aug 2026."
  - "Skip A2A for subagents inside one codebase—your framework's in-process orchestration plus MCP is dramatically simpler; adopt A2A only across organizational or vendor boundaries."
faq:
  - q: "Is A2A a replacement for MCP?"
    a: "No. MCP standardizes how an agent invokes tools and reads resources; A2A standardizes how two opaque, independently operated agents collaborate across stateful, multi-turn tasks. Real enterprise architectures nest them: an A2A agent exposes high-level skills externally and uses MCP internally to reach databases and APIs."
  - q: "What is the A2A protocol?"
    a: "Agent2Agent (A2A) is an open Linux Foundation / Agentic AI Foundation protocol (originated by Google) for cross-agent delegation. Servers publish a signed Agent Card at /.well-known/agent-card.json declaring skills, bindings (JSON-RPC, gRPC, HTTP+JSON), and auth; clients submit stateful Tasks that transition through submitted, working, input-required/auth-required interrupts, and terminal states while returning Artifacts."
  - q: "When do I actually need A2A?"
    a: "Only when agents cross an ownership boundary: another company's support agent delegating to your billing agent, separate internal platform teams shipping opaque microservices, or marketplace ecosystems. Inside a single application or monorepo, in-process subagents plus MCP avoid unnecessary HTTP/state-machine overhead."
  - q: "Who governs MCP and A2A?"
    a: "Both sit inside the Linux Foundation's Agentic AI Foundation (AAIF). Anthropic donated MCP in December 2025 (co-founding AAIF with Block and OpenAI), and Google's A2A project (donated to the Linux Foundation in June 2025) joined AAIF as a hosted project in August 2026."
  - q: "Where does an A2A agent publish its Agent Card?"
    a: "At the well-known URI https://{server_domain}/.well-known/agent-card.json. v1.0 moved protocolVersion inside each supportedInterfaces entry (replacing pre-1.0 preferredTransport/additionalInterfaces) and added card signatures so clients can verify origin."
sources:
  - title: "A2A Protocol Specification (v1.0)"
    url: "https://a2a-protocol.org/latest/specification/"
    publisher: "A2A Project, Linux Foundation"
  - title: "A2A and MCP"
    url: "https://a2a-protocol.org/latest/topics/a2a-and-mcp/"
    publisher: "A2A Project, Linux Foundation"
  - title: "A2A releases (v1.0.0, 2026-03-12)"
    url: "https://github.com/a2aproject/A2A/releases"
    publisher: "A2A Project"
  - title: "A2A joins AAIF's open agentic stack"
    url: "https://aaif.io/blog/a2a-joins-aaif"
    publisher: "Agentic AI Foundation"
  - title: "Linux Foundation Launches the Agent2Agent Protocol Project"
    url: "https://www.linuxfoundation.org/press/linux-foundation-launches-the-agent2agent-protocol-project-to-enable-secure-intelligent-communication-between-ai-agents"
    publisher: "Linux Foundation"
  - title: "Donating the Model Context Protocol and establishing the Agentic AI Foundation"
    url: "https://www.anthropic.com/news/donating-the-model-context-protocol-and-establishing-of-the-agentic-ai-foundation"
    publisher: "Anthropic"
  - title: "A2A SDKs"
    url: "https://a2a-protocol.org/latest/sdk/"
    publisher: "A2A Project, Linux Foundation"
related: ["guide:best-mcp-servers-2026", "guide:claude-code-mcp-setup", "guide:building-an-mcp-server", "guide:deploy-remote-mcp-server", "guide:agent-frameworks-2026", "guide:multi-agent-orchestration", "guide:production-tool-calling"]
---

Every architecture review in 2026 hits the same false choice: *"Should we build on MCP or A2A?"* Comparing them as rivals misses what each wire protocol actually solves. **MCP is vertical**—it connects an agent to deterministic tools, databases, and APIs. **[A2A](/glossary/a2a-protocol) is horizontal**—it lets two independently operated agents negotiate a multi-turn task without exposing each other's prompts, memory, or internal tools.

In production, they nest: your external-facing billing agent speaks A2A to a customer's assistant, and speaks MCP internally to query Postgres and issue a Stripe refund.

## MCP vs A2A at a glance (December 2026)

| Dimension | MCP | A2A |
| --- | --- | --- |
| Connects | Agent/app → tools, APIs, resources | Independently operated agent → peer agent |
| Core primitives | Tools, resources, prompts | Agent Card, stateful Task, Message/Part, Artifact |
| Execution model | Structured request/response tool call | Long-running task lifecycle with streaming & human/auth interrupts |
| Discovery | Client config + official MCP Registry | Signed Agent Card at `/.well-known/agent-card.json` |
| Transports | JSON-RPC over stdio or Streamable HTTP | JSON-RPC, gRPC, or HTTP+JSON |
| Spec & repo pulse (Dec 2026) | Revision `2026-07-28` (`~9.9k` spec repo stars) | Spec `v1.0.1` (`~27.0k` stars); Python `a2a-sdk v1.4.1` (Dec 8) |
| Governance | Agentic AI Foundation (Linux Foundation, Dec 2025) | Linux Foundation (June 2025) → AAIF (Aug 2026) |
| Official SDKs | 10 total (Tier 1: TS, Python, C#, Go, Rust, Ruby) | 6: Python, Go, Java, JavaScript, C#/.NET, Rust (+ CLI) |

## What breaks if you use the wrong layer

- **Using MCP for peer-agent delegation:** An MCP tool call has no durable task state machine and no clean cross-organization protocol for pausing halfway through a 10-minute workflow to ask the caller for OAuth consent or missing invoice approval.
- **Using A2A for ordinary tool calls:** Wrapping a simple SQL query or Slack post in A2A forces you to host a server, sign and serve an Agent Card, persist task lifecycles, and handle versioned bindings—massive boilerplate where a single stateless MCP tool takes twenty lines.

For MCP's adoption scale—over 10,000 public servers at donation and ~388M monthly npm downloads (`@modelcontextprotocol/sdk`) plus ~341M PyPI downloads (`mcp`)—see [MCP ecosystem statistics](/guides/mcp/mcp-ecosystem-statistics), our [MCP setup guide](/guides/mcp/claude-code-mcp-setup), and the [best MCP servers shortlist](/guides/mcp/best-mcp-servers-2026).

## How A2A v1.0 works on the wire (and two v1.0 migration traps)

A2A standardizes four primitives built for opaque peers that do not share codebases:
- **Agent Card (`/.well-known/agent-card.json`):** Declares identity, skills, supported protocol bindings, OAuth/OIDC `securitySchemes`, and optional cryptographic `signatures`.
- **Stateful Task:** Moves across `TASK_STATE_SUBMITTED` → `TASK_STATE_WORKING` → terminal states (`COMPLETED`, `FAILED`, `CANCELED`, `REJECTED`), plus two explicit pause states—`TASK_STATE_INPUT_REQUIRED` and `TASK_STATE_AUTH_REQUIRED`—for clarifying questions and credential handoffs.
- **Message / Parts:** Structured conversation turns carrying text, files, or JSON.
- **Artifact:** Durable task outputs (receipts, PDFs, structured records).

Sample v1.0 Agent Card for an external billing-settlement agent:

```json
{
  "name": "Billing Settlement Agent",
  "description": "Verifies duplicate charges and issues policy-checked invoice refunds.",
  "supportedInterfaces": [
    {"url": "https://billing.example.com/a2a/v1", "protocolBinding": "JSONRPC", "protocolVersion": "1.0"},
    {"url": "https://billing.example.com/a2a/json", "protocolBinding": "HTTP+JSON", "protocolVersion": "1.0"}
  ],
  "version": "1.2.0",
  "capabilities": {"streaming": true, "pushNotifications": false},
  "defaultInputModes": ["text/plain", "application/json"],
  "defaultOutputModes": ["application/json"],
  "skills": [
    {
      "id": "issue-refund",
      "name": "Issue refund",
      "description": "Refunds a verified duplicate invoice charge under org refund rules.",
      "tags": ["billing", "refunds"],
      "examples": ["Refund the duplicate charge on invoice INV-1042."]
    }
  ]
}
```

Delegating a task over the HTTP+JSON binding (`SendMessage` in JSON-RPC, alongside `SendStreamingMessage`, `GetTask`, `ListTasks`, `CancelTask`, and `SubscribeToTask`):

```http
POST /message:send HTTP/1.1
Host: billing.example.com
Content-Type: application/a2a+json
Authorization: Bearer token
A2A-Version: 1.0

{
  "message": {
    "role": "ROLE_USER",
    "parts": [{"text": "Refund the duplicate charge on invoice INV-1042."}],
    "messageId": "msg-uuid"
  }
}
```

```json
{
  "task": {
    "id": "task-uuid",
    "contextId": "context-uuid",
    "status": {"state": "TASK_STATE_COMPLETED"},
    "artifacts": [{
      "artifactId": "artifact-uuid",
      "name": "Refund confirmation",
      "parts": [{"text": "Refunded the duplicate charge on INV-1042."}]
    }]
  }
}
```

Watch **two v1.0 wire traps** when migrating off pre-1.0 drafts:
1. **Never omit `A2A-Version: 1.0`:** Per the v1.0 spec, an empty or missing header falls back to `0.3` semantics, silently breaking v1.0 clients.
2. **Card fields moved in v1.0:** `protocolVersion` now lives inside each `supportedInterfaces` item (replacing legacy `preferredTransport` and `additionalInterfaces`), and the discovery URI is `/.well-known/agent-card.json`.

## How they nest in real architecture

Take a two-company support flow: a customer's procurement assistant (**A2A client**) opens a refund task with your company's Billing Settlement Agent (**A2A server**), pausing on `TASK_STATE_INPUT_REQUIRED` if an invoice ID is ambiguous. Inside your VPC, that Billing Settlement Agent uses **MCP** to call `stripe.list_charges` and `postgres.get_invoice`, keeping your database schema and Stripe API keys completely invisible to the outside caller.

**A2A across organizational or team boundaries; MCP inside every agent.**

## Should you adopt A2A in December 2026?

Adoption is real—AAIF counts 150+ partner organizations, with native support across Google Cloud, AWS Bedrock AgentCore Runtime, Microsoft Azure AI Foundry, LangGraph, CrewAI, Pydantic AI, and AG2, and Python `a2a-sdk` (`v1.4.1`) pulling ~14M monthly PyPI downloads. Yet that volume is still roughly **4% of the MCP Python SDK**, which tells you the practical engineering call:

- **Pick MCP now** for every agent connecting to APIs, databases, repos, or SaaS tools. Governance sits cleanly inside the Linux Foundation's Agentic AI Foundation alongside Goose and `AGENTS.md`, removing single-vendor lock-in risk.
- **Skip A2A** when all your "agents" are subagents inside one repository or one team's runtime—use your [agent framework's orchestration](/guides/concepts/agent-frameworks-2026) and [multi-agent orchestration patterns](/guides/advanced/multi-agent-orchestration) plus MCP instead of serializing JSON over HTTP to yourself.
- **Pick A2A** the moment an agent operated by *another team or external vendor* needs to discover your agent's skills, authenticate over OIDC, track multi-minute tasks, and receive structured Artifacts without sharing internal tool schemas.

Design your internal agents with clean task boundaries and [well-scoped MCP tools](/guides/concepts/production-tool-calling) today; adding an A2A wrapper later becomes an adapter layer rather than a rewrite. To see how MCP and A2A compose with editor control (ACP), frontend streaming (AG-UI), declarative UIs (A2UI), and MCP Apps, read [the 2026 AI agent protocol stack](/guides/mcp/agent-protocol-stack-mcp-acp-a2a-ag-ui-a2ui).
