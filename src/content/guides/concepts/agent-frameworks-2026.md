---
title: "Which Agent Framework in 2027? LangGraph vs CrewAI vs AutoGen vs OpenAI Agents SDK vs Claude Agent SDK vs Pydantic AI"
seoTitle: "Agent Frameworks 2027: LangGraph, CrewAI, Pydantic AI & More"
description: "A 2027 decision guide to AI agent frameworks — LangGraph, CrewAI, AG2, OpenAI Agents SDK, Pydantic AI, Claude Agent SDK, and Google ADK compared."
author: "Imtiaz Rayhan"
date: 2026-06-03
updated: "2026-12-30"
reviewed: "2026-12-30"
color: "green"
topics: ["ai-agents-systems"]
audience: ["ai-engineers"]
tags: ["agents", "frameworks", "comparison", "langgraph", "crewai", "pydantic-ai"]
featured: true
summary: "Pick an agent framework in 2027 by how much control you need. LangGraph gives explicit, durable state graphs; CrewAI (v1.15.55) and AG2 offer high-level multi-agent abstractions; OpenAI Agents SDK (v0.30.0) is a minimal loop; Pydantic AI is the type-safe Python loop; Google ADK spans five languages; and Claude Agent SDK packages Claude Code as a library."
keyTakeaways:
  - "The core trade-off is control vs. abstraction: LangGraph (explicit graphs, v1.3.6 as of Dec 22, 2026) at one end, CrewAI and AG2 (high-level multi-agent) at the other."
  - "CrewAI v1.15.55 (late Dec 2026) replaced heavy MCP/OpenTelemetry dependencies with a custom MCP client and lightweight OTLP encoder, added outline compression for older tool outputs, and hardened scraper SSRF and trace credential hiding."
  - "OpenAI Agents SDK reached Python v0.30.0 (Dec 24, 2026; JS/TS v0.25.0), adding an optional A2A Agent Executor, cooperative cancellation, and safer session compaction—while AWS previewed Bedrock Managed Agents for OpenAI (Dec 28) with IAM SigV4 auth but no per-user isolation."
  - "Pydantic AI (v2.85.0 in late Dec 2026) brings Pydantic's type safety to agents: validated outputs, typed tools and dependencies, provider switching by changing one string, and durable execution on Temporal, DBOS, Prefect, and Restate."
  - "Google ADK (ADK 2.0, Apache-2.0) pairs code-first agents with a graph Workflow runtime across Python, Java, Go, Kotlin, and TypeScript—shipping mid-Dec 2026 YAML/deserialization security hardening in Python and A2A EventActions updates in adk-js v2.7.0."
  - "The Claude Agent SDK runs Claude Code's agent loop as a library (now paired with Claude 5.6 1M context, Dec 18 self-hosted Agent Proxy beta, and Dec 22 Resumable Messages beta). It is Claude-only."
  - "Frameworks are not exclusive—prototype high-level, then move hot paths to LangGraph or a typed Pydantic AI loop for production durability."
faq:
  - q: "What is the best AI agent framework in 2027?"
    a: "There is no single best—match your control and durability needs. LangGraph is the strongest choice for production agents needing explicit state graphs, checkpointing, and resumable human-in-the-loop. CrewAI (v1.15.55) and AG2 (AutoGen's community continuation) prototype multi-agent workflows fastest. OpenAI Agents SDK (v0.30.0) is a clean minimal loop, Pydantic AI (v2.85.0) is the type-safe Python option across providers, Google ADK fits multi-language (Java/Go/Kotlin/Python/TS) and Google Cloud teams, and Claude Agent SDK is the batteries-included path on Claude."
  - q: "LangGraph or CrewAI?"
    a: "Choose CrewAI to stand up a role-based multi-agent prototype fast with minimal wiring (v1.15.55 also trimmed dependency bloat and added tool-output outline compression). Choose LangGraph when you need explicit control over the agent's state machine—branching, loops, persistence/checkpointing, and resumable human-in-the-loop. A common path is prototyping in CrewAI and moving production-critical paths to LangGraph."
  - q: "Pydantic AI or LangGraph?"
    a: "Choose Pydantic AI when you want validated, typed outputs and a plain-Python agent loop that switches models by changing one string. It grows into multi-agent work through delegation and hand-off, with pydantic-graph and durable execution engines such as Temporal and DBOS for longer workflows. Choose LangGraph when the graph is the design itself: explicit state, checkpointing, and resumable human-in-the-loop as first-class features."
  - q: "Where does Google ADK fit compared to LangGraph and OpenAI Agents SDK?"
    a: "Google ADK (ADK 2.0, Apache-2.0) combines an Agent class with a graph-based Workflow runtime, a built-in dev UI (adk web) and evaluator (adk eval), native A2A protocol support, and official SDKs in Python, Java, Go, Kotlin, and TypeScript. Pick it over LangGraph or OpenAI Agents SDK when your backend runs Java/Go/Kotlin or deploys straight to Cloud Run, GKE, or Google Cloud's Agent Runtime."
  - q: "Do I even need an agent framework?"
    a: "Not always. If your agent is a single model with a few tools in a simple loop, write it directly against a model SDK and skip the abstraction. Reach for a framework when you need multi-agent coordination, durable/resumable state, human-in-the-loop approvals, or built-in tracing—the pieces that are tedious and error-prone to hand-roll."
  - q: "How is the Claude Agent SDK different from these frameworks?"
    a: "The Claude Agent SDK is Anthropic's first-party toolkit, running the Claude Code agent as a library in your Python or TypeScript process with its built-in tools, permissions, hooks, MCP, subagents, and sessions. The others are model-agnostic frameworks you assemble an agent from. If you are committed to Claude and want the smoothest path, the Claude Agent SDK fits naturally; if you need provider flexibility or a custom state graph, pick accordingly."
related: ["guide:agent-memory-architecture", "guide:production-tool-calling", "tool:langgraph", "tool:crewai", "tool:openai-agents-sdk", "tool:autogen", "tool:claude-agent-sdk", "tool:pydantic-ai", "tool:google-adk", "agent:agent-reliability-reviewer"]
---

Heading into **2027**, there are more agent frameworks than there are good reasons to choose between them on vibes. The useful way to decide is still one axis: **how much control do you need over the agent's control flow?** Everything else—multi-agent model, language ecosystem, durability, ergonomics—follows from that.

## The control ↔ abstraction spectrum

At one end, you specify the agent's behavior explicitly as a state machine; at the other, you describe roles or a conversation and let the framework coordinate. More abstraction means faster to start and less to maintain; more control means you can guarantee behavior, persist state, and debug production failures.

- **High control / explicit** → LangGraph
- **High-level / multi-agent abstraction** → CrewAI (roles), AutoGen/AG2 (conversation)
- **Minimal, standard loop** → OpenAI Agents SDK
- **Typed, model-agnostic loop in Python** → Pydantic AI
- **Multi-language code-first + workflow runtime** → Google ADK
- **Batteries-included on Claude** → Claude Agent SDK

## The seven at a glance (2027)

Facts from each project's repository and docs, verified December 2026.

| | LangGraph | CrewAI | AG2 | OpenAI Agents SDK | Pydantic AI | Google ADK | Claude Agent SDK |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Maintainer | LangChain | CrewAI Inc. | Volunteer maintainers (ag2ai) | OpenAI | Pydantic | Google | Anthropic |
| Licence | MIT | MIT | Apache-2.0 | MIT | MIT | Apache-2.0 | MIT |
| Languages | Python, JS/TS | Python | Python | Python, JS/TS | Python | Python, Java, Go, Kotlin, TS | Python, TypeScript |
| Install | `pip install -U langgraph` | `uv tool install crewai` | `pip install 'ag2[openai]'` | `pip install openai-agents` | `uv add pydantic-ai` | `pip install google-adk` | `pip install claude-agent-sdk` |
| Live pulse (Dec 2026) | `v1.3.6` (Dec 22) | `v1.15.55` (late Dec) | `v1.0+` (`ag2-classic` split) | `v0.30.0` Py / `v0.25.0` JS | `v2.85.0` (late Dec) | ADK 2.0 (`adk-js v2.7.0`) | Bundled Claude Code loop |
| Control model | Graph of nodes and edges over shared state | Role-based Crews, event-driven Flows | Agents on a Network: hub + typed channels | One agent loop with handoffs | One typed agent loop; graphs optional | `Agent` class + graph `Workflow` runtime | Claude Code's agent loop as a library |
| Multi-agent | Subgraphs and explicit edges | Crew of agents with tasks | Typed channels (conversation, consulting, discussion, workflow) | Handoffs, agents-as-tools, optional A2A executor | Delegation through tools, hand-off in code | Task API, hierarchies, native A2A | Subagents |
| State and resume | Checkpointers (in-memory, SQLite, Postgres) keyed by `thread_id` | Typed Flow state + checkpoints | Hub write-ahead log and audit trail | Sessions + durable engine adapters | Durable execution on Temporal, DBOS, Prefect, Restate | Workflow state + Cloud Run/GKE/Agent Runtime | Sessions you can resume or fork |
| Models | Any (LangChain integrations or custom) | Native SDKs + optional LiteLLM | Provider extras (`openai`, `anthropic`, `gemini`, `ollama`) | OpenAI APIs + 100+ LLMs via adapters | Most major providers and local models | Gemini native + Claude/OpenAI/local connectors | Claude only |

## The frameworks

### LangGraph — control and durability

[LangGraph](/tools/langgraph) (`v1.3.6` released December 22, 2026) has you model the agent as an explicit graph of nodes and edges over shared state. Its README calls it "a low-level orchestration framework for building, managing, and deploying long-running, stateful agents," and the docs are direct about the trade: it "does not abstract prompts or force a fixed agent architecture." You write the nodes as plain functions, wire the edges, and compile:

```python
from langgraph.graph import StateGraph, MessagesState, START, END
from langgraph.checkpoint.memory import InMemorySaver

def mock_llm(state: MessagesState):
    return {"messages": [{"role": "ai", "content": "hello world"}]}

graph = StateGraph(MessagesState)
graph.add_node(mock_llm)
graph.add_edge(START, "mock_llm")
graph.add_edge("mock_llm", END)
graph = graph.compile(checkpointer=InMemorySaver())

graph.invoke(
    {"messages": [{"role": "user", "content": "hi!"}]},
    {"configurable": {"thread_id": "thread-1"}},
)
```

The checkpointer is what you are paying the wiring cost for. Every step's state is saved under a `thread_id`, so a run can stop for a human (**interrupts** let you inspect or edit state and continue), survive a crash, and resume where it left off—and late-December's `v1.3.6` further hardened `TranscriptChannel` with per-entry search text and full thread message-history retention when channels switch dynamically. `InMemorySaver` loses everything on restart; `SqliteSaver` is for local development and `PostgresSaver` for production. Where it loses: the first demo takes longer than in any other framework here, and tracing and managed deployment live in LangSmith, a separate commercial product. Best when reliability and debuggability matter more than time-to-first-demo.

### CrewAI — role-based crews

In [CrewAI](/tools/crewai) you describe agents by role, goal and backstory, give them tasks, and let the crew work through them. It is an open-source Python framework (Python 3.10 to 3.13) with two layers that its README describes as "autonomous agent collaboration through Crews and precise, event-driven control through Flows." A Flow is an ordinary class whose methods fire on events and share typed state; a Crew can run inside one step. Trimmed from the README's example:

```python
from crewai.flow.flow import Flow, listen, start
from crewai import Crew, Agent, Task, Process
from pydantic import BaseModel

class MarketState(BaseModel):
    sentiment: str = "neutral"

class AnalysisFlow(Flow[MarketState]):
    @start()
    def fetch_market_data(self):
        self.state.sentiment = "analyzing"
        return {"sector": "tech", "timeframe": "1W"}

    @listen(fetch_market_data)
    def analyze_with_crew(self, market_data):
        analyst = Agent(
            role="Senior Market Analyst",
            goal="Conduct deep market analysis with expert insight",
            backstory="You're a veteran analyst known for identifying subtle market patterns",
        )
        task = Task(
            description="Analyze {sector} sector data for the past {timeframe}",
            expected_output="Detailed market analysis with confidence score",
            agent=analyst,
        )
        crew = Crew(agents=[analyst], tasks=[task], process=Process.sequential)
        return crew.kickoff(inputs=market_data)
```

Late-December 2026's **`v1.15.55`** release directly addressed three common production complaints: CrewAI **replaced the official MCP SDK and heavy OpenTelemetry packages** with its own custom MCP client and lightweight OTLP encoder to cut default dependency bloat, added **outline compression for older tool results** so long runs reread history without blowing context windows (alongside `XLSXSearchTool` and GPT-6 Luna `reasoning_effort` config), and patched URL-scraper SSRF protections plus trace credential hiding. The CLI (`crewai create crew <project_name>`) scaffolds a JSON-first layout (`agents/*.jsonc`, `crew.jsonc`; `--classic` restores `crew.py` + YAML). Where it loses: a Crew decides its own delegation, so you still reach for Flows as soon as you need guaranteed execution order, and managed hosting/governance live in commercial CrewAI AMP. Best for collaborative, role-shaped work you want running quickly.

### AutoGen / AG2 — agents as conversation

The name covers three things now, and picking the wrong one costs a rewrite. Microsoft's [AutoGen](/tools/autogen) repository is archived: its README says Microsoft "is not providing bug fixes, security fixes, new features, or support for this project" and sends new users to Microsoft Agent Framework. The community fork, AG2, shipped a v1.0 that is not the AutoGen you remember: `pip install ag2` "no longer ships the `autogen` import name or the classic agent classes." `ConversableAgent`, `GroupChat` and `import autogen` now live in a separate package, `ag2-classic`, which is still maintained.

New AG2 (Python 3.11 or newer) is async and smaller at the single-agent level:

```python
import asyncio
from ag2 import Agent
from ag2.config import OpenAICompletionsConfig

agent = Agent(
    "assistant",
    prompt="You are a helpful assistant.",
    config=OpenAICompletionsConfig(model="gpt-4o-mini"),
)

async def main() -> None:
    reply = await agent.ask("Summarize the main differences between Python lists and tuples.")
    print(reply.body)

asyncio.run(main())
```

Multi-agent work runs on the **Network**: a hub that owns the registry, a write-ahead log and the audit trail, with agents talking over typed channels (`conversation`, `consulting`, `discussion`, and `workflow`, a declarative transition graph that is the closest thing to a classic group chat). Where it loses: AG2 v1.0 "is **not** a drop-in upgrade from Classic," most tutorials online still show the old API, and the project is run by volunteer maintainers. Best for conversational and research-style multi-agent systems, if you start on the v1 API.

### OpenAI Agents SDK — a minimal standard loop

The [OpenAI Agents SDK](/tools/openai-agents-sdk) is a small framework with few primitives: an `Agent` (a model with instructions, tools, guardrails and handoffs), a `Runner`, sessions for conversation history, and built-in tracing. Its README calls it "provider-agnostic, supporting the OpenAI Responses and Chat Completions APIs, as well as 100+ other LLMs." The whole hello-world is three lines:

```python
from agents import Agent, Runner

agent = Agent(name="Assistant", instructions="You are a helpful assistant")
result = Runner.run_sync(agent, "Write a haiku about recursion in programming.")
print(result.final_output)
```

Multi-agent work is delegation: one agent hands the conversation to another, or calls another agent as a tool. Late-December 2026 releases—**Python `v0.30.0`** (December 24, 2026) and **JS/TS `v0.25.0`**—added an optional **A2A Agent Executor** (`#6670`), cooperative cancellation for non-streaming `Runner` tasks, explicit initial-guardrail input formatting, safer session compaction and pre-handoff `RunState.add_input` on resume, and per-processor trace removal in JS/TS, alongside existing HITL approvals, `SandboxAgent`, and realtime voice agents. (AWS also opened a preview of [Amazon Bedrock Managed Agents for OpenAI](/news/2026-12-29-aws-bedrock-managed-agents-openai-preview) on December 28, 2026 for running the Codex loop under IAM SigV4—useful for single-tenant AWS jobs, though preview docs flag no per-user isolation, four Regions, and 16 omitted Agents API features.) Where the SDK loses: there is no graph and no built-in arbitrary-state checkpointer (you pair with Temporal, DBOS, Restate, or Dapr for crash durability), and tracing/hosted tools are sharpest on OpenAI's platform. Best when you want a clean standard loop without heavy abstraction.

### Pydantic AI — type-safe agents in plain Python

[Pydantic AI](https://pydantic.dev/pydantic-ai), from the team behind Pydantic, is a typed, model-agnostic agent loop for Python. Agent outputs are validated against your Pydantic models, tool arguments are checked before your code runs, and dependencies and outputs are typed, so your IDE and type checker flag mismatches before you run anything. Pydantic says this moves "whole classes of errors from runtime to write-time." Switching between OpenAI, Anthropic, Gemini, Amazon Bedrock and local models means changing one string.

Multi-agent work starts simple: one agent delegates to another through a tool, or your code hands off between agents, and `pydantic-graph` adds typed state machines when control flow outgrows that. The production pieces are built in: durable execution on engines such as Temporal, DBOS, Prefect and Restate, tools that pause for human approval, MCP client support, AG-UI and Vercel AI SDK adapters for front ends, and Pydantic Evals for offline and online evaluation. Instrumentation is OpenTelemetry, so traces go to Pydantic's Logfire or any other OTel backend. V2, the stable line shipped June 23, 2026 under the MIT license, stayed fast-moving through December 2026 (`v2.85.0`), expanding Capabilities, the Pydantic AI Harness, and realtime audio integrations. Best when you want FastAPI-style type safety and validated outputs without a heavy abstraction.

### Google ADK — multi-language workflows and A2A

[Google ADK](/tools/google-adk) (Agent Development Kit, **ADK 2.0**, Apache-2.0, docs at `adk.dev`) has matured into a genuine production contender alongside the big six—especially outside Python-only shops. ADK 2.0 pairs a code-first `Agent` class with a graph-based **Workflow** runtime (routing, fan-out/fan-in, loops, retries, and tool-confirmation HITL), ships a built-in CLI (`adk run`), local dev UI (`adk web`), and evaluator (`adk eval`), speaks the **Agent2Agent (A2A)** protocol natively, and maintains official SDKs across **Python, Java, Go, Kotlin, and TypeScript**.

Mid-December 2026 releases brought notable hardening and cross-language polish: `adk-python` shipped security patches blocking YAML/ruamel deserialization entry points and internal execution gadget vectors, while **`adk-js v2.7.0`** added custom request/event converters, in-progress thought tracking, and A2A `EventActions` support. Although ADK is model-agnostic (calling Gemini natively, Claude via `AnthropicLlm`, and OpenAI/Ollama/vLLM via `LiteLlm`) and runs in any container, its deployment paved road targets Cloud Run, GKE, and Google Cloud's managed Agent Runtime. Where it loses: feature parity still varies across language SDKs, so confirm your target language supports every Workflow primitive before committing. Best for multi-language engineering orgs (Java/Go/Kotlin/Python/TS) and Google Cloud teams.

### Claude Agent SDK — batteries included on Claude

The [Claude Agent SDK](/tools/claude-agent-sdk) is Anthropic's first-party toolkit, and it is a different kind of thing from the other six: a library that runs the Claude Code agent inside your own Python or TypeScript process. Anthropic's docs say it gives you "the same tools, agent loop, and context management that power Claude Code." The Python package bundles the Claude Code CLI, so there is nothing else to install:

```python
import anyio
from claude_agent_sdk import query, ClaudeAgentOptions

async def main():
    options = ClaudeAgentOptions(
        allowed_tools=["Read", "Write", "Bash"],  # auto-approve these tools
        permission_mode="acceptEdits",            # auto-accept file edits
    )
    async for message in query(prompt="Add a test for the parser module", options=options):
        print(message)

anyio.run(main)
```

Out of the box the agent has Claude Code's toolset (Read, Write, Edit, Bash and others), a permission system, hooks that run your code at points in the agent lifecycle, subagents, MCP servers (including in-process ones defined as Python functions), sessions you can resume or fork, and the skills, commands and memory in your project's `.claude/` folder—paired in late December 2026 with Claude 5.6's 1M-token context window, the Linux [self-hosted Agent Proxy beta](/news/2026-12-20-anthropic-claude-code-self-hosted-agent-proxy) (December 18, 2026), and Anthropic's [Resumable Messages beta](/news/2026-12-23-anthropic-resumable-messages-beta) (December 22, 2026) for long single-turn generations. Where it loses: it runs Claude models only, and you get Claude Code's loop as designed, not a graph you can rewire. If you want Anthropic to host the agent, that is Managed Agents, a separate product. The most complete path if you're committed to Claude.

## How to choose

- **Production agent needing state, checkpoints, HITL** → **LangGraph** (head-to-head with the minimal loop: [OpenAI Agents SDK vs LangGraph](/guides/comparisons/openai-agents-sdk-vs-langgraph)).
- **Fast role-based multi-agent prototype** → **CrewAI** (`v1.15.55`).
- **Conversational / research multi-agent systems** → **AG2** (AutoGen's community continuation; start on the v1 `ag2` API, not `ag2-classic`).
- **Already on Microsoft AutoGen** → plan a migration: the repository is archived, and Microsoft points to Microsoft Agent Framework.
- **A clean, minimal, provider-agnostic loop** → **OpenAI Agents SDK** (`v0.30.0`).
- **Validated, typed outputs across providers, in Python** → **[Pydantic AI](/tools/pydantic-ai)** (`v2.85.0`).
- **Java, Go, Kotlin, or Google Cloud + native A2A workflows** → **[Google ADK](/tools/google-adk)**.
- **Building on Claude, want the smoothest path** → **Claude Agent SDK**.
- **A TypeScript team that wants one language end to end** → **Mastra** or LangGraph.js; see [Mastra vs LangChain](/guides/comparisons/mastra-vs-langchain).
- **A single model with a few tools** → maybe **no framework**—write the loop directly.

These aren't mutually exclusive. A common trajectory is to prototype high-level (CrewAI or AG2), then move the production-critical path to LangGraph or Pydantic AI once you need control and durability. Whatever you pick, the next two problems are the same everywhere: giving the agent [agent memory architecture](/guides/concepts/agent-memory-architecture) and making its [tool calling](/guides/concepts/production-tool-calling) robust—and then [making it production-ready](/agents/meta-orchestration/agent-reliability-reviewer).

## Continue exploring

- [eval-driven-developer](/agents/meta-orchestration/eval-driven-developer) — Drive AI feature development with evals the way TDD drives code: define success criteria and a representative eval set before iterating on prompts or agents.
- [Google ADK](/tools/google-adk) — Full tool profile covering ADK 2.0 Workflow runtime, `adk eval`, and deployment targets.
- [OpenHands](/tools/openhands) — Open-source autonomous AI software-development agent (formerly OpenDevin) — writes code, runs commands, and browses the web in a sandbox.
