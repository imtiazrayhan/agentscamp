---
title: "Building an MCP Server"
description: "An accurate introduction to the Model Context Protocol: server anatomy, transports, and connecting a tool to Claude Code."
author: "Imtiaz Rayhan"
date: 2026-06-03
updated: 2026-11-27
reviewed: 2026-11-27
color: "green"
topics: ["mcp", "architecture"]
audience: ["developers", "ai-engineers"]
related: ["guide:building-multi-step-workflows", "tool:claude-agent-sdk", "guide:claude-code-mcp-setup", "guide:deploy-remote-mcp-server", "tool:fastmcp", "tool:mcp-inspector"]
featured: false
summary: "An MCP server exposes three primitives — tools (model-called functions), resources (read-only data by URI), and prompts (user-invoked templates) — over JSON-RPC via two transports: stdio for local child processes, Streamable HTTP for remote services. Define each tool as name + typed schema + handler, register it with claude mcp add, and verify with /mcp."
howtoSteps:
  - name: "Pick the right primitive"
    text: "Tools are model-controlled functions (the workhorse — default here), resources are application-controlled read-only data behind a URI, prompts are user-invoked templates. The deciding question is who's in control of triggering it."
  - name: "Choose the transport"
    text: "stdio for anything local and single-user — the client launches your server as a child process, no ports or auth. Streamable HTTP for remote or shared servers — and then authentication, validation, and scoping are yours to own."
  - name: "Define the tool: name, schema, handler"
    text: "A verb-object name (search_issues, not query_jira_api_v2), a typed input schema with a one-line description per field, and a handler that returns concise, model-ready results — filtered fields, not a 5,000-line JSON dump."
  - name: "Register it with Claude Code"
    text: "claude mcp add weather -- node /path/to/server.js for stdio (Claude Code's own options such as --env and --scope go before the -- separator), or claude mcp add --transport http <name> <url> for remote. --scope project commits it to a shared .mcp.json."
  - name: "Verify the connection"
    text: "claude mcp list shows configured servers with status; /mcp inside a session shows live connections, each server's tools, and OAuth prompts. A server that's added but not connected has shipped nothing yet."
  - name: "Tune descriptions as routing signals"
    text: "The model picks tools by reading names and descriptions. Test yours by reading only the tool list cold — if you couldn't pick the right tool for a task from that alone, neither can the model."
faq:
  - q: "What is an MCP server?"
    a: "A separate process that exposes capabilities — tools, resources, and prompts — to any Model Context Protocol client over JSON-RPC. Write the integration once and it works in Claude Code, Claude Desktop, and every other compliant client: MCP replaces N×M bespoke glue with one interface on each side."
  - q: "What's the difference between tools, resources, and prompts in MCP?"
    a: "Who controls them. Tools are model-controlled — the model decides when to call them, and they may have side effects. Resources are application-controlled — read-only data the host attaches to context by URI. Prompts are user-controlled — parameterized templates surfaced as commands. When in doubt, build a tool; it's the primitive clients support best."
  - q: "Should my MCP server use stdio or Streamable HTTP?"
    a: "stdio if it runs on the user's machine for one user — simplest setup, lifecycle tied to the client, no network surface. Streamable HTTP once the server is remote, shared, or deployed centrally — at which point it's a public API and you own auth (OAuth), input validation, and per-token scoping."
  - q: "How do I connect a custom MCP server to Claude Code?"
    a: "Register it with claude mcp add: for stdio, claude mcp add my-server -- <command to launch it> (env vars via --env, placed before the -- separator); for remote, claude mcp add --transport http my-server <url>. Then confirm it actually connected with /mcp — its tools appear to the model namespaced as mcp__<server>__<tool>."
---

A model is only as capable as the things it can reach. Out of the box it can reason about your prompt, but it can't query your database, hit your internal API, or read the ticket you're describing. The **Model Context Protocol (MCP)** is the open standard that closes that gap: instead of hard-wiring every integration into every client, you write one server that exposes capabilities, and any MCP-compatible client — Claude Code, the Claude desktop app, IDE plugins — can use it. Write the integration once, plug it in everywhere.

This guide covers what MCP actually is, the three things a server exposes, the two transports you'll choose between, a conceptual walkthrough of exposing a single tool, and how to wire it into Claude Code. It stays framework-neutral — the official SDKs (TypeScript, Python, and others) differ in syntax, but the shape is identical.

## What MCP is

MCP is a client–server protocol. An **MCP client** lives inside the model's host application (Claude Code is a client). An **MCP server** is a separate process you write that advertises a set of capabilities. The two speak JSON-RPC 2.0 over a transport, and the client learns exactly what the server offers by asking it. In the current spec revision (`2026-07-28`) that is the `server/discover` call plus the list methods (`tools/list`, `resources/list`, `prompts/list`), and every request carries its own protocol version and client capabilities. Earlier revisions did the same job with a one-time `initialize` handshake per connection, which the newer revision removed to make the protocol stateless.

The design goal is decoupling. Before MCP, every tool integration was bespoke glue between one model app and one service. MCP replaces that N×M problem with a single interface: your server doesn't know or care which client connects, and the client doesn't know how your server is implemented. That's what makes a server you build for yourself trivially shareable with anyone else running an MCP client.

> [!NOTE]
> MCP is an open specification, not an Anthropic-only feature. Servers you write work with any compliant client. The spec is versioned by date — each release is a date stamp, the latest being `2026-07-28` — and the SDK handles version negotiation for you. The spec also defines how newer and older implementations detect each other and fall back to the handshake. SDKs adopt new revisions on their own schedules, so check which revisions yours supports.

## Server anatomy: tools, resources, prompts

A server exposes capabilities in three distinct flavors. Knowing which one fits a given capability is the main design decision you'll make.

| Primitive | What it is | Who triggers it | Example |
|-----------|------------|-----------------|---------|
| **Tool** | A function the model can call, with typed inputs and a result | The model, autonomously | `search_issues(query)`, `run_query(sql)` |
| **Resource** | Read-only data identified by a URI | The client/app (loaded into context) | `file:///logs/today.txt`, `db://schema` |
| **Prompt** | A reusable, parameterized prompt template | The user, explicitly | A `/summarize-pr` template surfaced as a command |

The distinction is about **who is in control**:

- **Tools are model-controlled.** The model decides when to call them based on the task. This is the workhorse primitive and where you'll spend most of your effort. Tools can have side effects — creating a record, sending a request.
- **Resources are application-controlled.** They expose data for the host to pull into context, like attaching a file. A resource is addressed by a URI and should be read-only — no side effects.
- **Prompts are user-controlled.** They're templates the user invokes deliberately, often surfaced as slash commands in the client.

> [!TIP]
> When in doubt, reach for a **tool** — it's the primitive every client supports best and the one the model can use without help. Use resources when the host needs to *attach* data to context, and prompts when *you* want to hand users a canned, parameterized workflow.

## Transports: stdio vs. HTTP

A server has to talk to the client over some channel. MCP defines two standard transports, and the choice is mostly about where the server runs.

**stdio** — The client launches your server as a child process and exchanges JSON-RPC messages over stdin/stdout. This is the default for local servers: there are no ports, no auth, and no network. The server's lifecycle is tied to the client. Reach for stdio for anything that runs on the same machine as the user — a wrapper around local files, git, or a CLI.

**Streamable HTTP** — The server runs as an independent HTTP service the client connects to over the network. Each message is an HTTP POST to a single MCP endpoint, and the reply comes back as a JSON object or as an SSE stream scoped to that request. (The older HTTP+SSE transport is deprecated; do not build new servers on it.) Use it for remote servers, anything shared by multiple users, or a capability you deploy centrally. Because it's network-exposed, **you own authentication and authorization** — MCP supports OAuth-based auth for this case.

| Pick | When |
|------|------|
| **stdio** | Local-only, single user, accesses the user's machine, simplest setup |
| **Streamable HTTP** | Remote/hosted, shared across users, needs auth, deployed once and reused |

> [!WARNING]
> An HTTP MCP server is a network service exposing tools that may have side effects. Treat it like any public API: require authentication, validate every input, scope what each token can do, and never trust the model to stay inside the lines on its own. The transport gives you no security for free.

## Exposing a tool: the conceptual shape

Every tool you register has the same three parts, regardless of SDK: a **name**, a **schema** describing its inputs, and a **handler** that runs when the model calls it. The SDK serializes your schema into the JSON Schema the client advertises to the model, and routes incoming calls to your handler.

Here's the shape in pseudo-code — read it for structure, not exact API:

```text
server.tool(
  name:        "get_weather",
  description: "Get the current weather for a city. Returns
                temperature in Celsius and a short conditions summary.",
  input_schema: {
    city:  string  (required) — "City name, e.g. 'Lisbon'",
    units: enum["c", "f"] (optional, default "c"),
  },
  handler: async ({ city, units }) => {
    const data = await fetchWeather(city, units);
    return text(`${data.temp}° — ${data.conditions}`);
  },
)
```

The pieces that matter:

- **`name`** is the identifier the model uses to call the tool. Make it a clear verb-object: `create_issue`, `search_docs`, `run_query`.
- **`description`** is read by the model to decide *whether and when* to call the tool. This is your routing signal — vague descriptions mean the tool sits unused or gets misused.
- **`input_schema`** is a typed contract. Describe each field; the model fills it from the schema, so good field descriptions reduce malformed calls.
- **`handler`** does the work and returns a result. Keep results concise and in a form the model can act on — usually a short text block, sometimes structured content.

A real server registers several such tools, plus any resources and prompts, then starts listening on its transport. That's the whole job.

### The same shape in a real SDK

Here is that structure in the official Python SDK (`mcp` 2.x on PyPI, Python 3.10+), where the type hints are the input schema and the docstring is the description. Install it with `uv add "mcp[cli]"` or `pip install "mcp[cli]"`, then create `server.py`:

```python
from mcp.server import MCPServer

mcp = MCPServer("Demo")


@mcp.tool()
def add(a: int, b: int) -> int:
    """Add two numbers."""
    return a + b


@mcp.resource("greeting://{name}")
def greeting(name: str) -> str:
    """Greet someone by name."""
    return f"Hello, {name}!"
```

That is the SDK's own quickstart: one tool and one templated resource, with no hand-written JSON Schema. Try it before you connect a client:

```bash
uv run mcp dev server.py                              # open it in the MCP Inspector
uv run mcp run server.py --transport streamable-http  # serve it at http://localhost:8000/mcp
```

Older tutorials use a `FastMCP` class; that is the 1.x API, so check which major version you have installed before copying one. The other official SDKs (TypeScript, C#, Go, Rust, Ruby, Java and more) follow the same name, schema and handler pattern in their own idioms.

## Connecting it to Claude Code

Once your server runs, register it with the `claude mcp add` command. The exact form depends on transport.

For a **local stdio** server, give the command Claude Code should launch:

```bash
claude mcp add weather -- node /path/to/weather-server/index.js
```

Everything after `--` is the command and its arguments. Claude Code spawns that process and speaks MCP over its stdio. Pass environment variables the server needs with `--env`, after the server name and before `--`:

```bash
claude mcp add github --env GITHUB_TOKEN=ghp_xxx -- node ./github-server.js
```

`--env` accepts several `KEY=value` pairs, so a server name placed directly after it is read as another pair and rejected. If you prefer options first, put a different option between them, as in `claude mcp add --env GITHUB_TOKEN=ghp_xxx --transport stdio github -- node ./github-server.js`.

For a **remote HTTP** server, give the URL and transport:

```bash
claude mcp add --transport http linear https://mcp.linear.app/mcp
```

The Python server from the previous section, started with `--transport streamable-http`, registers the same way: `claude mcp add --transport http demo http://localhost:8000/mcp`.

By default a server is added at the local scope: private to you and loaded only in the project where you added it. Use `--scope user` to make it available across all your projects, or `--scope project` to commit it to a shared `.mcp.json` your team checks in. The first time a teammate uses a project-scoped server from `.mcp.json`, Claude Code prompts them to approve it before its tools become available; running `claude mcp reset-project-choices` clears those approval choices. Useful management commands:

```bash
claude mcp list              # show configured servers and connection status
claude mcp get weather       # inspect one server's config
claude mcp remove weather    # unregister it
```

> [!NOTE]
> Inside a Claude Code session, type `/mcp` to see live connection status, the tools each server exposes, and authentication prompts for servers that need OAuth. It's the fastest way to confirm a new server actually connected and to see what the model can now call. The [MCP development skills roundup](/guides/skills/best-claude-skills-for-mcp-development) lists the skills and commands that scaffold, test, register, and audit a server.

Once connected, the server's tools appear to the model namespaced as `mcp__<server>__<tool>` — for example `mcp__weather__get_weather`. You generally don't type those; the model calls them, and you can reference a server's capabilities in plain language.

## Design tips that make a server worth using

A working server and a *good* server are different things. The difference is almost entirely in how you name and shape what you expose.

- **Name tools for what they do, not how they're built.** `search_issues` beats `query_jira_api_v2`. The model matches intent against the name; leak no implementation detail.
- **Write descriptions as routing signals.** State what the tool does, what it returns, and when to use it. If two tools overlap, say how they differ — that's what stops the model from picking the wrong one.
- **Return concise, model-ready results.** Don't dump a 5,000-line JSON blob; the model has to read every token and it eats context. Filter to the fields that matter, summarize, and paginate large result sets behind a `limit` parameter.
- **Make inputs strict and well-described.** Required vs. optional, enums over free strings where you can, a one-line description per field. A tight schema means fewer malformed calls to handle.
- **Keep tools focused.** One tool, one job — same discipline as a good subagent. A do-everything `manage_resource(action, ...)` tool is harder for the model to call correctly than three clear ones.
- **Fail with useful errors.** When a call can't succeed, return a short message the model can act on ("issue not found — check the ID") rather than a raw stack trace.

> [!TIP]
> Test your descriptions by reading only your tool list — names and one-liners, nothing else — and asking whether *you* could pick the right tool for a task. If you can't, the model can't either. That single read-through catches most routing problems before they reach a user.

## Putting it together

[Model Context Protocol](/glossary/model-context-protocol) turns "give the model a new capability" into a repeatable act: write a server, expose tools (and resources and prompts where they fit), pick stdio for local or Streamable HTTP for remote, and register it with `claude mcp add` (see [Claude Code MCP setup](/guides/mcp/claude-code-mcp-setup) for client config and scopes). The protocol handles discovery and transport; your job is to expose a small set of sharply named, well-described, concise-returning capabilities — because bloated tool schemas silently inflate prompt overhead, as measured in our [MCP server token overhead benchmark](/guides/mcp/mcp-server-token-overhead-benchmark). Start with one tool that solves one real annoyance, confirm it with `/mcp`, compare patterns against the [best MCP servers](/guides/mcp/best-mcp-servers-2026), and explore more under the [MCP topic hub](/topics/mcp) or the [developers hub](/for/developers).
