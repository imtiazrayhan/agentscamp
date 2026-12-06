---
title: "Deterministic-First Hybrid Agent Architecture and Agent-Ergonomic Tool Design (ACI)"
seoTitle: "Deterministic-First Agent Architecture & Tool Design (ACI)"
description: "Keep control flow in code and LLMs in bounded boxes: SWE-agent ACI ablations, Poka-Yoke tools, dynamic tool search, PTC, strict schemas, and durable Sagas."
author: "Imtiaz Rayhan"
date: "2026-12-06"
reviewed: "2026-12-06"
color: "green"
depth: cornerstone
topics: ["architecture", "ai-agents-systems", "llm-app-dev"]
audience: ["ai-engineers", "developers"]
tags: ["agent-architecture", "tool-design", "aci", "durable-execution", "saga-pattern", "structured-outputs"]
keywords: ["deterministic first agent architecture", "agent computer interface aci", "poka yoke tool design", "dynamic tool search defer loading", "programmatic tool calling code mode", "durable execution saga ai agents"]
summary: "Unconstrained autonomous loops burn tokens, skip state checks, and duplicate external writes on crash. Production teams pair deterministic workflow state machines with Poka-Yoke Agent-Computer Interfaces (ACI), dynamic tool search or programmatic tool calling, constrained schemas, pre-registered Saga compensations, and code-owned idempotency keys."
keyTakeaways:
  - "Code should own control flow, retries, state transitions, and authorization; LLMs should own narrow, ambiguous judgment steps inside bounded boxes. Stripe's Minions blueprints merge 1,300+ PRs/week by interleaving deterministic code nodes (context pre-hydration, local linters, git pushes) with bounded agent loops capped at 2 CI rounds."
  - "Agent-Computer Interface (ACI) ergonomics move accuracy more than model swaps: SWE-agent's Table 3 ablations showed replacing a linted edit tool with raw shell commands dropped SWE-bench Lite resolution by -7.7 pp (18.0% to 10.3%), while human-style Vim/VSCode iterative next/prev search dropped it by -6.0 pp (worse than no search)."
  - "Poka-Yoke your tools so invalid states are unrepresentable: consolidate multi-step REST wrappers into single high-level intent tools, require absolute paths, offload known IDs to host code, expose concise vs detailed response formats (72 vs 206 tokens in Anthropic's Slack benchmark), and cap outputs (such as Claude Code's 25,000-token limit)."
  - "Large tool catalogs bloat context and degrade selection accuracy: 58 MCP tools burn ~55K tokens, and Cloudflare's 2,500+ API endpoints consume 1.17M tokens natively. As of December 2026, GA dynamic tool search (Anthropic defer_loading, OpenAI Responses tool_search) cuts tokens up to 85%, while Programmatic Tool Calling and Code Mode collapse multi-call pipelines (though simple 1–2 call turns perform worse under PTC, adding +8% overhead on tau2-bench)."
  - "Constrained decoding (strict: true) guarantees syntax, not sequencing or business safety: enforce illegal-transition guards in an application-layer finite-state machine, use OpenAI allowed_tools or separate blueprint nodes for cache-safe tool scoping (since Claude 5.5/Fable/Mythos reject forced tool_choice with HTTP 400), and never embed PHI/secrets in cached schemas."
  - "Durable execution (Temporal, Restate, DBOS, Inngest) guarantees at-least-once step execution, not exactly-once external delivery. Pre-register idempotent Saga compensations BEFORE running mutating forward steps, execute LIFO rollbacks inside non-cancellable scopes, and derive Idempotency-Key headers deterministically in orchestration code."
howtoSteps:
  - name: "Draw the deterministic-first workflow boundary before adding an agent loop"
    text: "Keep deterministic routing, context pre-hydration, validation, linters, and side-effect sequencing in code; invoke an LLM only where unstructured input or nuanced judgment genuinely defeats rule-based logic."
  - name: "Refactor raw REST wrappers into consolidated, Poka-Yoke ACI tools"
    text: "Merge always-sequential endpoints into intent-level tools, eliminate arguments the host already knows, require absolute paths and enums, add 1–5 input_examples for complex non-reasoning calls, and return bounded, cursor-paginated outputs with actionable steering errors."
  - name: "Prevent tool-schema bloat with dynamic tool search or programmatic calling"
    text: "Keep <10–20 non-overlapping tools directly loaded; once catalogs pass ~30–50 tools or >10K schema tokens, adopt GA defer_loading tool search, or use Programmatic Tool Calling / Code Mode for multi-call filtering and fan-out workloads."
  - name: "Enforce strict output schemas alongside an application-layer FSM"
    text: "Apply strict: true schemas (respecting OpenAI vs Anthropic grammar limits), separate state phases into blueprint nodes or allowed_tools subsets without mutating the cached prefix, and intercept illegal out-of-order tool calls deterministically before execution."
  - name: "Wrap mutating agents in durable execution, pre-registered Sagas, and idempotency keys"
    text: "Journal every LLM and tool step in Temporal, Restate, DBOS, or Inngest, register idempotent compensating actions before forward writes, gate irreversible pivot actions behind durable human approvals, and pass code-derived Idempotency-Key headers on every external write."
faq:
  - q: "When should I build a deterministic workflow instead of an autonomous agent?"
    a: "Follow Anthropic's Building Effective Agents and OpenAI's Practical Guide to Building Agents: default to deterministic code and compositional workflows (prompt chaining with programmatic gates, routing, parallelization) unless the task genuinely requires complex nuanced judgment, unmaintainable branching rules, or heavy unstructured interpretation with unpredictable step counts. Even then, keep orchestration in a code-defined state machine like Stripe's Minions blueprints."
  - q: "Why does raw bash or 1:1 REST API wrapping hurt coding and enterprise agents so badly?"
    a: "Raw terminals and granular REST APIs were built for human GUIs and abundant client memory, not scarce LLM attention windows. In SWE-agent's Table 3 ablations on SWE-bench Lite, dropping the linted edit tool for raw shell commands slashed resolution from 18.0% to 10.3% (-7.7 pp), dumping full files dropped it to 12.7% (-5.3 pp), and Vim-style iterative next/prev search dropped it to 12.0% (-6.0 pp) as the agent burned its turn budget stepping through matches."
  - q: "At how many tools does LLM tool selection start degrading?"
    a: "There is no single magic number because semantic overlap matters as much as raw count. OpenAI notes <20 tools as a soft guideline and warns that <10 overlapping tools can fail while >15 distinct tools succeed; Anthropic's docs cite degradation past 30–50 tools; RAG-MCP measured sharp collapse above ~100 tools; and Meta's 2026 BFCL study showed lexical distractors cut Claude Sonnet 4.6 choice accuracy by -6.0 pp even between an adaptive 2.2-tool shortlist and a fixed 5-tool shortlist."
  - q: "Does Programmatic Tool Calling (PTC) or Cloudflare Code Mode always save tokens?"
    a: "No. PTC excels on multi-step fan-outs and large intermediate payload filtering: Anthropic measured -24% input tokens (+11% accuracy) on BrowseComp/DeepSearchQA and -38% tokens on a 75-tool benchmark, while Cloudflare Code Mode collapsed >2,500 API endpoints from 1.17M tokens to ~1,000 tokens (-99.9%). However, on Anthropic's tau2-bench (1–2 sequential calls per turn), PTC left accuracy unchanged while adding ~8% overhead, and PTC is incompatible with strict: true tools."
  - q: "Why isn't durable execution alone enough to prevent double-charging users on a crash?"
    a: "Durable engines (Temporal, Restate, DBOS, Inngest) guarantee at-least-once step execution and never re-run a step whose completion was journaled. However, if a worker crashes in the narrow window after Stripe charges a card but before the workflow records the step result, recovery will retry that step. Closing that gap requires deriving a deterministic Idempotency-Key in orchestration code (never generated by the LLM) and pre-registering idempotent Saga compensations before the forward call."
  - q: "Can I enforce tool-calling order using forced tool_choice alone?"
    a: "No. First, changing tool_choice breaks message-level caching on Anthropic, and as of December 2026 Claude Opus 5.5, Sonnet 5.5, Fable 5.1/5.2, and Mythos 5.1/5.2 reject forced tool_choice (any or tool) with HTTP 400. Second, prompt or parameter hints are not security boundaries. Keep an application-layer finite-state machine that validates (state, tool, args) deterministically before invoking any backend, and scope tools per phase via separate blueprint nodes or OpenAI's cache-safe allowed_tools."
sources:
  - title: "Building effective agents"
    url: "https://www.anthropic.com/research/building-effective-agents"
    publisher: "Anthropic"
  - title: "A practical guide to building agents (PDF)"
    url: "https://cdn.openai.com/business-guides-and-resources/a-practical-guide-to-building-agents.pdf"
    publisher: "OpenAI"
  - title: "Minions: Stripe's one-shot, end-to-end coding agents — Part 2"
    url: "https://stripe.dev/blog/minions-stripes-one-shot-end-to-end-coding-agents-part-2"
    publisher: "Stripe Engineering"
  - title: "SWE-agent: Agent-Computer Interfaces Enable Automated Software Engineering (arXiv:2405.15793)"
    url: "https://arxiv.org/abs/2405.15793"
    publisher: "arXiv (Princeton University)"
  - title: "Writing effective tools for agents — with agents"
    url: "https://www.anthropic.com/research/writing-tools-for-agents"
    publisher: "Anthropic"
  - title: "Introducing advanced tool use on the Claude Developer Platform"
    url: "https://www.anthropic.com/research/advanced-tool-use"
    publisher: "Anthropic"
  - title: "Tool search tool (Claude API Docs)"
    url: "https://platform.claude.com/docs/en/agents-and-tools/tool-use/tool-search-tool"
    publisher: "Anthropic (Claude Docs)"
  - title: "Programmatic tool calling (Claude API Docs)"
    url: "https://platform.claude.com/docs/en/agents-and-tools/tool-use/programmatic-tool-calling"
    publisher: "Anthropic (Claude Docs)"
  - title: "Structured outputs (Claude API Docs)"
    url: "https://platform.claude.com/docs/en/build-with-claude/structured-outputs"
    publisher: "Anthropic (Claude Docs)"
  - title: "Code Mode: give agents an entire API in 1,000 tokens"
    url: "https://blog.cloudflare.com/code-mode-mcp/"
    publisher: "Cloudflare"
  - title: "Tool search (OpenAI Responses API Docs)"
    url: "https://developers.openai.com/api/docs/guides/tools-tool-search"
    publisher: "OpenAI Developer Docs"
  - title: "Function calling (OpenAI API Docs)"
    url: "https://developers.openai.com/api/docs/guides/function-calling"
    publisher: "OpenAI Developer Docs"
  - title: "How Many Tools Should an LLM Agent See? A Chance-Corrected Answer (arXiv:2605.24660)"
    url: "https://arxiv.org/abs/2605.24660"
    publisher: "arXiv (Meta Platforms)"
  - title: "Saga Pattern (Temporal Design Patterns)"
    url: "https://docs.temporal.io/design-patterns/saga-pattern"
    publisher: "Temporal"
  - title: "Approvals with Pause & Resume (Restate AI Patterns)"
    url: "https://docs.restate.dev/ai/patterns/human-in-the-loop"
    publisher: "Restate"
  - title: "Idempotent requests (Stripe API Docs)"
    url: "https://docs.stripe.com/api/idempotent_requests"
    publisher: "Stripe"
related: ["guide:production-tool-calling", "guide:building-multi-step-workflows", "guide:structured-output-2026", "guide:idempotency-keys-api-design", "guide:prompt-caching-kv-cache-agent-loops", "glossary:agent-engineering", "glossary:agent-harness", "glossary:structured-output", "skill:tool-definition-generator", "skill:idempotency-designer", "skill:human-in-the-loop-gate"]
---

Most fragile production AI systems share one architectural mistake: handing an open-ended `while` loop raw internal REST endpoints, stuffing 60 tool schemas into the system prompt, and hoping prompt instructions keep execution ordered, bounded, and crash-safe.

The engineering teams shipping unattended agents at scale do the opposite. They build **deterministic-first hybrid systems**—where conventional code owns control flow, state transitions, retries, authorization, and idempotency, while LLMs execute narrow judgment steps inside bounded boxes—and invest heavily in the **Agent-Computer Interface (ACI)** so every tool makes valid calls effortless and invalid states unrepresentable.

## Drawing the deterministic-first workflow boundary

Both [Anthropic's *Building Effective Agents*](https://www.anthropic.com/research/building-effective-agents) and [OpenAI's *A Practical Guide to Building Agents*](https://cdn.openai.com/business-guides-and-resources/a-practical-guide-to-building-agents.pdf) converge on the same architectural rule: **workflows beat autonomous agents whenever control flow can be expressed in code.**

- **Anthropic's distinction:** *"Workflows are systems where LLMs and tools are orchestrated through predefined code paths. Agents, on the other hand, are systems where LLMs dynamically direct their own processes and tool usage, maintaining control over how they accomplish tasks."* Start with an augmented single call or one of five compositional workflows (**prompt chaining with programmatic gates**, **routing**, **sectioning/voting parallelization**, **orchestrator-workers**, **evaluator-optimizer**). Reserve open-ended agent loops strictly for unpredictable step counts where the agent gets ground-truth environmental feedback at every turn inside hard iteration caps.
- **OpenAI's three-gate test:** Commit to an agent only when deterministic code fails on at least one of **(1) complex nuanced judgment**, **(2) brittle, unmaintainable rule trees**, or **(3) heavy unstructured-data interpretation**. Before splitting into multi-agent topologies, exhaust a single parameterized agent—splitting only on tangled prompt branches or overlapping tools.

### Production blueprint: Stripe's *Minions* (1,300+ merged PRs/week)

The cleanest public proof of deterministic-first design is [Stripe Engineering's *Minions* architecture (February 2026)](https://stripe.dev/blog/minions-stripes-one-shot-end-to-end-coding-agents-part-2), which ships **over 1,300 fully unattended, human-reviewed PRs per week** across hundreds of millions of lines of Ruby. Rather than letting a coding agent drive the entire lifecycle, Stripe orchestrates runs through code-defined state machines called **Blueprints**:

> *"Blueprints are workflows defined in code that direct a minion run. Blueprints combine the determinism of workflows with agents' flexibility in dealing with the unknown: a given node can run either deterministic code or an agent loop focused on a task... 'putting LLMs into contained boxes' compounds into system-wide reliability upside."*

Look at what Stripe keeps **out** of the LLM loop:

| Blueprint stage | Owner | Concrete implementation at Stripe |
| --- | --- | --- |
| **Context pre-hydration** | **Deterministic code** | Deterministically runs relevant MCP tools on links extracted from the initiating Slack thread before the agent's first turn. |
| **Implementation & CI repair** | **Bounded agent node** | Scoped LLM loop with a small curated tool subset pulled from Stripe's ~500-tool central MCP *"Toolshed"* (never all ~500 tools at once) and directory-scoped rule files. |
| **Formatting, linting, git push** | **Deterministic code** | Heuristic local linters (`<5s`, `<1s` cached daemon), deterministic CI autofixes, and git branch/push operations run in code with zero LLM tokens. |
| **Blast radius & retry cap** | **Deterministic code** | Isolated AWS devboxes ready in `10s` (no prod data or arbitrary egress) and a hard ceiling of **at most 2 CI rounds** across Stripe's 3M+ tests before escalating to a human. |

## Agent-Computer Interface (ACI) and Poka-Yoke tool design

In [*SWE-agent* (`arXiv:2405.15793`, Princeton University)](https://arxiv.org/abs/2405.15793), Yang et al. proved that changing the **Agent-Computer Interface (ACI)**—the commands, feedback format, and history view exposed to the model—produces dramatic pass-rate swings on the *exact same frozen model weights*. On SWE-bench Lite (300 tasks, GPT-4 Turbo), SWE-agent's custom ACI hit **`18.00%`** versus **`11.00%`** for an interactive shell-only agent (`+64%` relative lift) and **`2.67%`** for RAG.

SWE-agent's Table 3 ablation study exposes how severely human-oriented interfaces sabotage LLM agents:

| ACI dimension | Interface variant | SWE-bench Lite resolved | Delta vs. full ACI | Why it happened |
| --- | --- | ---: | ---: | --- |
| **Editing** | Linted `edit` tool (baseline) | **`18.0%`** | — | Rejects syntax-breaking edits before writing and returns exact error + snippet. |
| **Editing** | `edit` without linter | `15.0%` | `-3.0 pp` | Broken syntax persists to disk, triggering cascading failed edits (even with linting across all 2,294 full SWE-bench runs, edit success falls from `90.5%` overall to `57.2%` after one failed edit). |
| **Editing** | No `edit` (raw bash `sed` / redirection) | **`10.3%`** | **`-7.7 pp`** | Largest single drop; silent multi-line quoting/escaping breaks constantly. |
| **Search** | Summarized search (`<=50` matches) | **`18.0%`** | — | Refuses match floods and prompts narrower queries. |
| **Search** | Raw bash `grep`/`find` | `15.7%` | `-2.3 pp` | Unbounded output floods context. |
| **Search** | Vim/VSCode iterative `next`/`prev` search | **`12.0%`** | **`-6.0 pp`** | **Worse than raw bash!** Human stepping UIs trap agents in exhaustive `next` loops until step budget runs out. |
| **File viewer** | 100-line numbered window | **`18.0%`** | — | Shows full path, total lines, and omitted counts above/below. |
| **File viewer** | 30-line window / Full file dump | `14.3%` / `12.7%` | `-3.7` / `-5.3 pp` | Too narrow wastes turns scrolling; full dumps dilute attention. |
| **History** | Keep last 5 observations (collapse older to 1 line) | **`18.0%`** | — | Retains action trace while evicting stale file dumps (`15.0%` uncollapsed, `-3.0 pp`). |

### Five Poka-Yoke tool design rules for production teams

Combining [Anthropic's *Writing effective tools for agents*](https://www.anthropic.com/research/writing-tools-for-agents), Anthropic's Appendix 2 (*"Poka-yoke your tools"*), and [OpenAI's Function Calling guidelines](https://developers.openai.com/api/docs/guides/function-calling) yields five concrete engineering rules (which you can scaffold directly with our [tool-definition-generator](/skills/api/tool-definition-generator) skill):

1. **Consolidate workflows instead of wrapping REST 1:1:** Replace `list_users` + `list_events` + `create_event` with one `schedule_event` tool, or `get_customer` + `list_transactions` + `list_notes` with `get_customer_context`. Never expose `list_contacts` for brute-force context scanning when `search_contacts` fits the job.
2. **Make invalid parameters unrepresentable (Poka-Yoke):** In Anthropic's SWE-bench agent, switching from relative to **mandatory absolute file paths** eliminated path errors immediately. Use strict enums instead of mutually exclusive booleans (never `toggle_light(on: bool, off: bool)`).
3. **Offload already-known state to host code:** As OpenAI's docs state directly: if your app already knows `order_id` or `tenant_id` from session state, **remove that parameter from the tool schema** and inject it in host code—preventing both hallucinated IDs and cross-tenant prompt injection.
4. **Return high-signal, bounded, format-selectable outputs:** Strip raw UUIDs and low-level metadata into readable semantic fields; offer a `response_format: "concise" | "detailed"` enum (in Anthropic's Slack thread benchmark, `"concise"` used **72 tokens** vs. **206 tokens** for `"detailed"`—nearly 3× smaller); enforce hard ceilings (such as Claude Code's **25,000-token** default cap) paired with opaque cursor pagination (`nextCursor` per MCP pagination conventions, rejecting invalid cursors with `-32602`) and actionable steering errors instead of stack traces.
5. **Test descriptions and add `input_examples` empirically:** Write descriptions for the *"intern test"* (unambiguous conventions like `user_id`, not `user`). On Anthropic's Messages API, GA **`input_examples`** (1–5 concrete call payloads) lifted complex parameter accuracy from **`72%` to `90%`** ([*Advanced Tool Use*](https://www.anthropic.com/research/advanced-tool-use))—note, however, that OpenAI explicitly cautions few-shot tool examples can *hurt* reasoning models, so always gate changes on a held-out transcript eval.

## Solving tool-schema bloat: dynamic tool search vs. programmatic calling

Dumping dozens of enterprise MCP servers into every request fails on both token economics and selection accuracy:

- **Context overhead:** [Anthropic's production telemetry](https://www.anthropic.com/research/advanced-tool-use) measured **58 tools** across 5 common MCP servers consuming **~55,000 tokens** before the user's first message (and observed up to **134,000 tokens** in real setups). [Cloudflare](https://blog.cloudflare.com/code-mode-mcp/) measured exposing its full **>2,500-endpoint** API as native MCP tool schemas at **1.17 million tokens**.
- **Selection degradation:** There is no single magic cliff—semantic overlap hurts as fast as raw count. OpenAI suggests `<20` tools as a soft guideline (`<10` overlapping tools can fail while `>15` distinct tools work); [Anthropic's Tool Search docs](https://platform.claude.com/docs/en/agents-and-tools/tool-use/tool-search-tool) cite degradation past **`30–50` tools**; `RAG-MCP` (`arXiv:2505.03275`) observed sharp accuracy collapse past `~100` candidates (`13.62%` blank vs. `43.13%` semantic retrieval); and [Meta's May 2026 chance-corrected study (`arXiv:2605.24660`)](https://arxiv.org/abs/2605.24660) on a 370-tool BFCL pool showed that even when the gold tool *is* in the shortlist, showing 5 tools instead of an adaptive ~2.2-tool shortlist dropped Claude Sonnet 4.6 choice accuracy by **`-6.0 pp`** (`93.1%` → `87.1%`, widening to **`-30.1 pp`** on medium-difficulty queries with an embedding retriever, `MiniLM-L6-v2`).

As of December 2026, two GA architectural patterns solve large catalogs cleanly:

### Pattern 1: Dynamic Tool Search (`defer_loading: true`)
Keep 3–5 core tools loaded and defer the remaining catalog (up to 10,000 deferred tools on Anthropic) until the model queries for matches:

- **Anthropic Tool Search Tool (GA, no beta header):** Add `tool_search_tool_regex_20251119` or `tool_search_tool_bm25_20251119` and mark secondary tools (or `mcp_toolset.default_config`) with `defer_loading: true`. Anthropic measured **85% token reduction** (`~77K` → `~8.7K` tokens) and accuracy jumps from **`49%` → `74%`** (Opus 4) and **`79.5%` → `88.1%`** (Opus 4.5). **Prompt-cache rule:** Never attach `cache_control` to a `defer_loading: true` tool (returns HTTP `400`); place the breakpoint on a non-deferred tool.
- **OpenAI Responses API Tool Search (GA on `gpt-5.4+`; Agents API auto-deferral in beta as of December 2026):** Enable `{"type": "tool_search"}` (`execution: "server"` or `"client"`) and organize deferred functions into `"type": "namespace"` blocks (`<10` functions per namespace recommended per [OpenAI Tool Search docs](https://developers.openai.com/api/docs/guides/tools-tool-search)). Discovered tools append at the **end of context**, preserving the cached prefix as long as you do not later remove them from history.

### Pattern 2: Programmatic Tool Calling (PTC) and Code Mode
When an agent must loop over paginated results, join multiple APIs, or filter kilobytes of raw records, calling one tool per LLM turn bloats context with intermediate noise. Instead, let the model write short orchestration code inside a sandbox:

- **Anthropic Programmatic Tool Calling (GA, no beta header):** Pair `code_execution_20260120` (or later) with `"allowed_callers": ["code_execution_20260120"]` on opted-in tools ([Anthropic PTC docs](https://platform.claude.com/docs/en/agents-and-tools/tool-use/programmatic-tool-calling)). On multi-step agentic search (`BrowseComp` & `DeepSearchQA`), PTC lifted accuracy **`+11%`** while cutting input tokens **`-24%`**; on a 75-tool project-management benchmark it cut billed input tokens **`~38%`** (and `20%–40%` on typical 10–49 tool production traffic). **Important counter-evidence:** on **`τ²-bench`** (1–2 sequential tool calls per turn), PTC left accuracy unchanged while adding **`~8%` overhead**. Also note hard API limits: PTC is **incompatible with `strict: true` tools**, forced `tool_choice`, MCP connector tools, and recursive `$ref` schemas; pending tool replies time out after `4.5 minutes (270s)`; and container artifacts retain up to 30 days (not ZDR/HIPAA eligible).
- **Cloudflare Code Mode ([`blog.cloudflare.com/code-mode-mcp/`](https://blog.cloudflare.com/code-mode-mcp/); `@cloudflare/codemode` SDK is experimental as of December 2026):** Collapses Cloudflare's entire `>2,500`-endpoint API into just **2 MCP tools** (`search({ code })` over the OpenAPI spec + `execute({ code })`) inside disposable **V8 Dynamic Worker isolates** with `globalOutbound: null` (zero ambient internet access; credentials live exclusively in host RPC bindings)—shrinking fixed schema overhead from **1.17M tokens to ~1,000 tokens (`-99.9%`)**.

## Strict schemas and application-layer finite-state machine guards

Constrained decoding (`strict: true`) guarantees syntactically valid arguments—OpenAI measured `100%` schema compliance on `gpt-4o-2024-08-06` with Structured Outputs vs. `<40%` on `gpt-4-0613`—but **OpenAI and Anthropic enforce sharply different grammar rules** as of December 2026:

| Contract rule | OpenAI (`strict: true` / `text.format`) | Anthropic (`strict: true` / `output_config.format`) |
| --- | --- | --- |
| **Required fields** | **Every property MUST be in `required`** (emulate optionals via `["string", "null"]`); `additionalProperties: false`. | Optional properties may be omitted from `required` (capped at **24** total optional params across the request); `additionalProperties: false`. |
| **Hard complexity caps** | `5,000` properties, `10` nesting levels, `120K` schema chars, `1,000` enum values. Supports recursive `$ref` & `minimum`/`maximum`. | Max **20** `strict: true` tools, **16** union params, `180s` compile timeout. No recursive schemas, `oneOf`, or `minimum`/`maximum` ([Structured outputs docs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs)). |
| **Gotchas to code around** | Still handle refusals, `max_tokens`, and domain rules. Custom tools also support arbitrary Context-Free Grammars (CFGs). | Legacy top-level `output_format` is **deprecated** (use `output_config.format`). Compare string `enum`/`const` values **case-insensitively** after spaces. **Never place PHI/PII/secrets in schema keys, `enum`, or `pattern`** (grammars cache separately for 24h). |

Crucially, **valid JSON does not guarantee valid sequencing**. Berkeley's `BFCL V3` multi-turn study documented agents repeatedly executing writes without prerequisite reads or re-running already-completed mutations. Never rely on system prompts—or on forced `tool_choice` (which breaks message caching on Anthropic and returns HTTP **`400`** on Claude Opus 5.5, Sonnet 5.5, Fable 5.1/5.2, and Mythos 5.1/5.2)—to guard state transitions.

Enforce a **three-layer finite-state machine (FSM)**:
1. Keep the FSM state in deterministic application code (advanced only by verified tool results or human approvals).
2. Scope callable tools without thrashing your prompt cache: use OpenAI's **`tool_choice: {"type": "allowed_tools", "mode": "auto", "tools": [...]}`** (leaving the top-level `tools[]` array static), or split phases into separate blueprint nodes (each holding its own small static toolset).
3. Intercept every proposed tool call against the FSM transition table **before** executing any side effect, returning an actionable Poka-Yoke steering message on illegal transitions:

```python
import hashlib
from dataclasses import dataclass, field
from enum import Enum
from typing import Any

class RefundState(str, Enum):
    INIT = "INIT"
    ORDER_VERIFIED = "ORDER_VERIFIED"
    ELIGIBLE = "ELIGIBLE"
    AWAITING_APPROVAL = "AWAITING_APPROVAL"
    APPROVED = "APPROVED"
    REFUNDED = "REFUNDED"

# Allowed tools per deterministic state (host code owns transitions, never LLM prose)
ALLOWED_TOOLS: dict[RefundState, frozenset[str]] = {
    RefundState.INIT: frozenset({"verify_order"}),
    RefundState.ORDER_VERIFIED: frozenset({"check_refund_policy"}),
    RefundState.ELIGIBLE: frozenset({"request_human_approval"}),
    RefundState.AWAITING_APPROVAL: frozenset(),  # Paused in durable HITL wait
    RefundState.APPROVED: frozenset({"issue_refund"}),
    RefundState.REFUNDED: frozenset({"get_refund_receipt"}),
}

VALID_NEXT_STATES: dict[RefundState, frozenset[RefundState]] = {
    RefundState.INIT: frozenset({RefundState.ORDER_VERIFIED}),
    RefundState.ORDER_VERIFIED: frozenset({RefundState.ELIGIBLE}),
    RefundState.ELIGIBLE: frozenset({RefundState.AWAITING_APPROVAL}),
    RefundState.AWAITING_APPROVAL: frozenset({RefundState.APPROVED}),
    RefundState.APPROVED: frozenset({RefundState.REFUNDED}),
    RefundState.REFUNDED: frozenset(),
}

@dataclass
class GuardedRefundDispatcher:
    workflow_id: str
    order_id: str  # Offloaded to host code—never accepted as an LLM argument
    state: RefundState = RefundState.INIT
    executed_keys: dict[str, dict[str, Any]] = field(default_factory=dict)

    def check_transition(self, tool_name: str) -> tuple[bool, str]:
        allowed = ALLOWED_TOOLS[self.state]
        if tool_name not in allowed:
            next_hint = ", ".join(sorted(allowed)) or "none (awaiting human signal)"
            return (
                False,
                f"Transition denied: state is {self.state.value}; allowed next tool(s): {next_hint}.",
            )
        return True, "ok"

    def idempotency_key_for_step(self, tool_name: str) -> str:
        """Stable, retry-safe Idempotency-Key (<=255 chars, zero PII, identical on retries)."""
        raw = f"{self.workflow_id}:{self.state.value}:{tool_name}:{self.order_id}".encode("utf-8")
        return f"idem-{hashlib.sha256(raw).hexdigest()[:40]}"

    def get_or_record(self, tool_name: str, result: dict[str, Any] | None = None) -> dict[str, Any] | None:
        key = self.idempotency_key_for_step(tool_name)
        if key in self.executed_keys:
            return self.executed_keys[key]
        if result is not None:
            self.executed_keys[key] = result
        return result

    def advance(self, next_state: RefundState) -> None:
        if next_state not in VALID_NEXT_STATES[self.state]:
            raise ValueError(f"Illegal state transition: {self.state.value} -> {next_state.value}")
        self.state = next_state
```

## Durable execution, pre-registered Sagas, and idempotency keys

In-memory `while` loops lose state on deploys, OOM kills, rate limits, and multi-day human approvals—or silently duplicate side effects when retried. Production mutating agents wrap deterministic orchestration code and non-deterministic leaves (LLM calls + external tools) inside a **durable execution engine** so completed step outputs replay from a persistent journal without re-running finished LLM or API calls:

| Engine | Durable workflow / leaf primitives | Durable HITL / sleep primitive | Key operational limits & nuances (Dec 2026) |
| --- | --- | --- | --- |
| **Temporal** | `@workflow.defn` (deterministic replay) + Activities ([Saga docs](https://docs.temporal.io/design-patterns/saga-pattern)) | `@workflow.signal` + `workflow.wait_condition(timeout=...)` (zero idle compute) | `2 MB` payload limit (pass storage IDs, not full blobs). Never set short `ScheduleToCloseTimeout` on rollback compensations. |
| **Restate** | Journaled handlers + single-writer Virtual Objects + `ctx.run()` ([HITL docs](https://docs.restate.dev/ai/patterns/human-in-the-loop)) | `ctx.awakeable()` durable promises resolved via HTTP callback | Native `idempotency-key` dedup; roll back Sagas specifically on `TerminalError` while transient errors auto-retry. |
| **DBOS** | `@DBOS.workflow()` + `@DBOS.step()` checkpointed in Postgres/SQLite | `DBOS.sleep()` + `DBOS.recv(topic, timeout)` | `SetWorkflowID` provides workflow idempotency; zero-memory `suspend=True` requires DBOS Enterprise Extensions. |
| **Inngest** | `inngest.createFunction()` + memoized `step.run()` | `step.waitForEvent()` + `step.sleep()` (zero idle compute) | `4 MiB` per step / `32 MiB` run state cap; `step.sandbox` is in beta as of December 2026. |

### The two non-negotiable safety invariants for mutating agents

1. **Pre-register idempotent Saga compensations *before* every forward write:** Both [Temporal's Saga pattern](https://docs.temporal.io/design-patterns/saga-pattern) and Restate's Saga docs enforce registering the compensating undo action **before** executing the forward mutation (not after). If a payment or inventory reservation commits remotely and crashes *before* returning its receipt to the workflow, post-registration leaks permanent partial state. Execute compensations in **LIFO (reverse) order** inside a **non-cancellable / detached scope**, log failures and continue rolling back remaining steps, re-throw the original root error, and place non-compensatable **"pivot" actions** (sending external emails, irreversible wires, permanent deletes) **last and behind a durable [human-in-the-loop gate](/skills/workflow/human-in-the-loop-gate)**.
2. **Close the at-least-once gap with code-derived `Idempotency-Key` headers:** Durable execution guarantees **at-least-once** step delivery, not exactly-once remote commits. Pair every mutating tool with an application-derived `Idempotency-Key` (see our [idempotency keys API design guide](/guides/api/idempotency-keys-api-design) and [idempotency-designer](/skills/api/idempotency-designer) skill). Per [Stripe's idempotent requests specification](https://docs.stripe.com/api/idempotent_requests), pass a code-owned key (`<=255` chars, UUID v4 or deterministic `workflow_id:step_id` with zero PII; API v1 replays status/body for 24h and rejects parameter mismatches, while API v2 resumes partially completed sub-operations). For your own internal APIs, follow the IETF HTTPAPI working group's `Idempotency-Key` Internet-Draft (`draft-ietf-httpapi-idempotency-key-header-09`, work in progress as of December 2026): return `400` when missing, `422 Unprocessable Content` on payload-fingerprint mismatch, and retryable `409 Conflict` on concurrent in-flight duplicates.

```python
import asyncio
import logging
from collections.abc import Awaitable, Callable
from dataclasses import dataclass, field
from typing import TypeVar

log = logging.getLogger("agent.saga")
T = TypeVar("T")

class TerminalWorkflowError(Exception):
    """Non-retryable business failure that triggers LIFO Saga compensation."""

@dataclass
class SagaCoordinator:
    """Pre-register idempotent compensations BEFORE forward writes; unwind LIFO."""
    _compensations: list[tuple[str, Callable[[], Awaitable[None]]]] = field(default_factory=list)

    def register_before(self, label: str, compensate: Callable[[], Awaitable[None]]) -> None:
        self._compensations.append((label, compensate))

    async def unwind_lifo(self) -> list[str]:
        """Pop and unwind LIFO; run inside a detached/non-cancellable scope in Temporal or Restate."""
        failed: list[str] = []
        cancelled = False
        while self._compensations:
            label, compensate = self._compensations.pop()
            try:
                await asyncio.shield(compensate())  # Must safely no-op if forward step never committed
            except asyncio.CancelledError:
                cancelled = True
                log.warning("SAGA_CANCELLED_MID_UNWIND step=%s; finishing remaining rollbacks", label)
            except Exception as exc:
                log.error("SAGA_COMPENSATION_FAILED step=%s err=%r", label, exc)
                failed.append(label)
        if cancelled:
            raise asyncio.CancelledError()
        return failed

    async def run_with_rollback(self, workflow_fn: Callable[[], Awaitable[T]]) -> T:
        try:
            return await workflow_fn()
        except (TerminalWorkflowError, asyncio.CancelledError):
            await self.unwind_lifo()
            raise
```

## Continue exploring

- [Production Tool Calling: Schemas, Retries, Parallel Execution, and Error Recovery](/guides/concepts/production-tool-calling) — Deep dive into schema validation, parallel tool execution, and retry mechanics.
- [Building Multi-Step AI Workflows: Chains, Routers, and Evaluators](/guides/advanced/building-multi-step-workflows) — Compositional workflow building blocks and step-level observability.
- [Structured Output in 2026: Constrained Decoding, JSON Schema, and Extraction](/guides/concepts/structured-output-2026) — Cross-provider grammar constraints and typed extraction patterns.
- [Idempotency Keys in API Design: Preventing Duplicate Charges and Writes](/guides/api/idempotency-keys-api-design) — Implementing atomic idempotency stores, payload hashing, and retention policies.
