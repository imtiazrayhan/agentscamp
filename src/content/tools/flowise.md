---
name: "Flowise"
title: "Flowise"
description: "Open-source, low-code visual builder for LLM apps and AI agents — drag-and-drop to assemble chains, agents, and RAG; self-host or use Flowise Cloud."
url: "https://flowiseai.com"
date: 2026-06-24
updated: "2026-12-07"
reviewed: "2026-12-07"
pricing: "open-source"
category: "platform"
repo: "https://github.com/FlowiseAI/Flowise"
license: "Apache-2.0 (Community Edition; /enterprise dir is commercial)"
deprecated: true
os: ["Web"]
color: "green"
topics: ["ai-agents-systems", "llm-app-dev"]
audience: ["ai-engineers"]
tags: ["low-code", "visual", "agents", "rag", "workflow"]
featured: false
alternativeTo: ["dify", "n8n", "langchain", "langgraph"]
sameAs:
  - "https://github.com/FlowiseAI/Flowise"
  - "https://docs.flowiseai.com"
  - "https://flowiseai.com"
related: ["guide:n8n-vs-dify", "guide:agent-frameworks-2026", "guide:best-ai-app-builders-2026", "guide:building-multi-step-workflows"]
summary: "Flowise is an open-source, low-code platform for building LLM apps and AI agents on a drag-and-drop canvas. You wire nodes into chains, agents, and RAG flows, then self-host the Apache-2.0 core or run Flowise Cloud. Built flows expose an API and embed widget, so prototypes ship as real product surfaces."
faq:
  - q: "What is Flowise?"
    a: "Flowise is an open-source, low-code visual builder for LLM apps and AI agents. You assemble chains, agentic systems, and RAG pipelines by dragging and connecting nodes on a canvas instead of writing orchestration code, then run the result locally, self-hosted, or on Flowise Cloud. Every flow exposes an API and an embeddable chat widget."
  - q: "Is Flowise free, and what's the license?"
    a: "The Community Edition is free and open source under Apache-2.0 — you can self-host, modify, and use it commercially. A separate Enterprise Edition lives in the repo's /enterprise directory and is governed by a commercial license, staying inactive without a license key. Note that FlowiseAI archived the GitHub repository on August 13, 2026 and wound the project down, with core-team support ending August 31, 2026; the Apache-2.0 code stays public and forkable but is no longer maintained upstream. Flowise Cloud still sells: as of September 2026, flowiseai.com lists a Free tier at $0/month, Starter at $35/month, and Pro at $65/month."
  - q: "How does Flowise compare to Dify?"
    a: "Both are visual LLM-app platforms. Flowise's core is cleanly Apache-2.0 (only the enterprise add-ons are commercial), which makes single-tenant and SaaS self-hosting straightforward. Dify ships a broader product surface (built-in RAG pipeline, prompt IDE, LLMOps) under a modified Apache-2.0 that restricts multi-tenant operation. Pick Flowise for a permissively licensed agent/flow builder; pick Dify for a heavier all-in-one app platform."
---

> [!WARNING]
> **Upstream archived (August 2026).** FlowiseAI [archived the GitHub repository](https://github.com/FlowiseAI/Flowise) on August 13, 2026 and ended core-team support on August 31, 2026, stating that capable coding agents had outrun rigid low-code graph builders. The Apache-2.0 codebase remains public and forkable, and [Flowise Cloud](https://flowiseai.com) continues to sell hosted tiers, but there is no official upstream maintainer — do not start greenfield production projects on Flowise unless you explicitly plan to own a fork.

Flowise is a **low-code, visual builder for LLM apps and AI agents** (documented at [docs.flowiseai.com](https://docs.flowiseai.com)). Instead of hand-writing orchestration code, builders drag model, memory, vector-store, and tool nodes onto a canvas and connect them into chains, RAG pipelines, and multi-agent flows. Every published flow exposes a REST endpoint and an embeddable chat widget, which made Flowise popular for rapid prototyping and internal assistant demos.

While still widely deployed in legacy prototypes and self-hosted internal tools, the August 2026 archive changes how teams should evaluate it: Flowise is now primarily a **maintenance or migration decision** rather than a default choice for new agent architectures.

## Highlights

- **Drag-and-drop flow canvas** — wire prompts, models, retrievers, and tools visually, inspect node inputs and outputs inline, and iterate without writing TypeScript or Python boilerplate.
- **Agents, RAG, and chains as composable nodes** — assemble retrieval pipelines, tool-using agents, and branching flows from pre-built LangChain-style blocks.
- **REST API and embed widget per flow** — expose any canvas as an HTTP endpoint or drop-in chat UI so prototypes plug directly into existing web apps.
- **Broad connector library** — built-in connectors for major LLM providers, vector databases, document loaders, and webhook tools.

## In an AI-assisted workflow

Existing teams still inspecting or migrating a Flowise canvas can run the last published npm package locally to export JSON flow definitions and audit prompt/tool configurations:

```bash
npx flowise start
# open http://localhost:3000
```

Once a flow is running, every canvas exposes a prediction endpoint (`POST /api/v1/prediction/<chatflow-id>`) so application code only consumes JSON responses rather than coupling directly to Flowise internals — which also makes swapping the backend behind that HTTP contract straightforward during a migration.

> [!TIP]
> If you are migrating off Flowise, export every flow's JSON definition first, extract the actual system prompts, tool schemas, and chunking parameters, and recreate the logic behind the same API contract before switching traffic. Most visual graphs collapse into 80–150 lines of readable, testable TypeScript or Python once expressed in code.

## Where to migrate (active alternatives)

Because Flowise no longer receives upstream security patches or new model-provider integrations, teams starting fresh or planning an exit generally move along one of three paths:

- **Active visual LLM app platform → [Dify](/tools/dify):** covers prompt management, visual workflows, built-in RAG ingestion, and basic LLMOps in one actively maintained platform (note Dify's modified Apache-2.0 multi-tenant restriction if you plan to resell it as a SaaS).
- **Workflow automation with AI steps → [n8n](/tools/n8n):** strongest fit when the real job is connecting SaaS webhooks, CRMs, Slack, and scheduled automations with LLM nodes along the way. See [n8n vs. Dify](/guides/comparisons/n8n-vs-dify) for the visual-builder trade-off.
- **Code-first agent orchestration → [LangGraph](/tools/langgraph) or native SDKs:** best choice for engineering teams that want Git diff review, unit tests, deterministic state machines, and zero dependency on a visual node editor. Compare the code-first field in [Agent Frameworks (2026)](/guides/concepts/agent-frameworks-2026).

## Good to know

License details still matter if you run an existing fork. Flowise's Community Edition is **Apache-2.0** — permissive for self-hosting, internal forks, and commercial use. A separate Enterprise Edition inside the repository's `/enterprise` directory is commercially licensed and stays inactive without a license key. For managed hosting, [flowiseai.com](https://flowiseai.com) listed Flowise Cloud tiers as of September 2026 at Free ($0/month), Starter ($35/month), and Pro ($65/month for 5 users, then $15/user/month).

For the broader landscape of maintained visual and code-first builders, see [Best AI App Builders (2026)](/guides/comparisons/best-ai-app-builders-2026) and [Building Multi-Step Workflows](/guides/advanced/building-multi-step-workflows).
