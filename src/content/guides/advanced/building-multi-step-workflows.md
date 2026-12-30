---
title: "Building Multi-Step Agent Workflows"
description: "Patterns for building multi-step agent workflows in Claude Code: decompose tasks, fan-out to parallel subagents, verify every step, and orchestrate."
author: "Imtiaz Rayhan"
date: 2026-05-16
updated: 2026-11-22
color: "green"
topics: ["workflow-prompting"]
audience: ["developers", "ai-engineers"]
related: ["agent:workflow-orchestrator", "guide:multi-agent-orchestration", "command:breakdown-task", "command:plan-feature", "guide:parallel-claude-code-worktrees"]
summary: "Big tasks become reliable through four habits: decompose into independently verifiable steps (plan first), fan out genuinely independent work to parallel subagents and do the fan-in deliberately, verify with mechanical checks plus a fresh-eyes reviewer, and persist critical state to a file because summaries drop detail. Add an orchestrator only when the coordination pattern repeats."
keyTakeaways:
  - "Decompose until each step is independently verifiable, then stop — a step whose output is 'I thought about it' isn't a step, and over-splitting drowns the work in handoffs."
  - "Plan in plain text before touching files: reviewing a 6-line plan is cheaper than reviewing the wrong 600-line implementation."
  - "Fan-out works because subagents share no memory — which also means fan-in is real work: the parent must merge, dedupe, and resolve conflicts itself."
  - "Agents are optimistic and will report success on code that doesn't compile — make verification an explicit step: build/lint/test, plus a fresh subagent reviewing the diff with no stake in it."
  - "A non-fork subagent sees none of the parent's chat history (it does load CLAUDE.md); restate conversation-only constraints, and persist must-not-lose facts to a PLAN.md every step re-reads."
faq:
  - q: "How do I break a big task into steps for an agent?"
    a: "Ask for the plan first, as plain text, before any code — each numbered step should name the files touched, the change, and how to verify it in isolation. The heuristic: every step produces an artifact you could review on its own (a diff, a file, a test result). Then each item becomes a unit you can run, check, and roll back independently."
  - q: "When should agent work run in parallel?"
    a: "Only when slices are genuinely independent — no slice needs another's output, and no two touch the same files. Read-heavy research fans out beautifully (three scanners over different concerns); writes that share state should serialize. If two steps always run together, they're one step."
  - q: "Why use a separate subagent to review the work?"
    a: "The agent that wrote the code is primed to believe it's correct — it rationalized every decision on the way. A reviewer with a clean context window, given only the diff and the requirements, has no stake in the implementation and catches what the author talked itself past. Pair it with mechanical checks for the objectively broken."
  - q: "Why does the agent lose details halfway through a long workflow?"
    a: "Two mechanics: subagents return only summaries, and long main threads compact — so specifics like exact filenames or a constraint mentioned once evaporate between steps. The defense is durable state in a file (PLAN.md, scratch notes) that every step re-reads, instead of trusting the conversation to remember."
---

Most non-trivial work — migrating a codebase, shipping a feature with tests, auditing a security surface — is too big to one-shot. The reliable path is to break the work into smaller pieces, run them with the right amount of parallelism, and verify the result before declaring victory. This guide covers the core patterns for multi-step agent workflows in Claude Code: decomposition, fan-out/fan-in, verification passes, when to reach for an orchestrator subagent, and the pitfalls that quietly wreck long runs.

## Decomposition: split before you build

Decomposition is the act of turning one vague request ("modernize the auth layer") into an ordered list of concrete, independently checkable steps. A good decomposition has steps that are small enough to verify, but large enough to carry real meaning on their own.

A practical heuristic: each step should produce an artifact you could review in isolation — a diff, a file, a test result, a written finding. If a step's output is "I thought about it," it isn't a step.

> [!TIP]
> Ask Claude to produce the plan *first*, as plain text, before touching any files. Reviewing a 6-line plan is far cheaper than reviewing the wrong 600-line implementation. Plan mode is built for exactly this.

A typical decomposition prompt looks like:

```text
Before writing any code, produce a numbered plan to add rate limiting
to our API. For each step, list: the files touched, what changes, and
how I can verify that step in isolation. Stop after the plan — wait
for my approval.
```

Once the plan exists, each numbered item becomes a unit of execution you can run, check, and roll back independently.

## Fan-out / fan-in: parallel work, single merge

Some steps are independent of each other — they don't share state and can run at the same time. **Fan-out** means dispatching those independent steps in parallel; **fan-in** means collecting their results and merging them into a single coherent outcome.

In Claude Code, fan-out happens when you launch multiple subagents (via the Agent tool, called Task before v2.1.63) in one turn. Each subagent runs in its **own isolated context window**, does its slice of work, and returns a summary. The main agent then performs the fan-in: reading each summary and reconciling them.

Fan-out shines for read-heavy, embarrassingly-parallel research:

```text
Spawn three parallel subagents:
  1. Map every place we read process.env and list undocumented vars.
  2. Find all SQL queries built with string concatenation.
  3. List API routes that lack input validation.
Each returns a bulleted list with file:line references.
Then merge all three into one prioritized findings table.
```

The key property: subagents share **no** memory with each other. That isolation is what makes parallelism safe, but it also means fan-in is real work — the orchestrating agent must actively combine outputs, dedupe overlaps, and resolve conflicts. Don't assume three independent reports stitch themselves together.

> [!NOTE]
> Subagents are defined as markdown files in `.claude/agents/` with frontmatter (`name`, `description`, `model`, `color`) and a system-prompt body. A focused subagent with a tight system prompt and a narrow tool set returns cleaner fan-in material than a general-purpose one.

A minimal subagent definition:

```markdown
---
name: security-scanner
description: Read-only scanner for common web vulnerabilities. Use proactively before merges.
model: sonnet
color: red
---

You are a security reviewer. Inspect only the files you are given.
Report findings as `severity | file:line | issue | fix`. Never edit code.
```

## Verification passes: trust nothing unchecked

A verification pass is a step whose only job is to confirm earlier steps actually worked. This is the single highest-leverage habit in multi-step workflows, because agents are optimistic — they will report success on code that doesn't compile.

Make verification an explicit step, not an afterthought:

- **Mechanical checks** — run the build, the linter, the test suite. These are objective and cheap.
- **Adversarial review** — a *separate* subagent re-reads the diff with a critical eye, knowing nothing about the implementer's intent.

Using a fresh subagent for review matters: the agent that wrote the code is primed to believe it is correct. A reviewer with a clean context window and no stake in the implementation catches issues the author rationalized away.

```text
Run `npm run build && npm run lint && npm test`. Paste the raw output.
If anything fails, stop and report — do not attempt fixes yet.
```

For higher-stakes changes, chain a second opinion:

```text
Launch a code-review subagent. Give it only the diff and the original
requirements. Ask: does this fully meet the requirements, and what could
break? Return a verdict plus a list of concerns.
```

## Orchestrator agent vs. sequential steps

Not every workflow needs an orchestrator. Choose based on shape:

### Stick with sequential steps when

- Steps are **dependent** — step 3 needs step 2's output.
- The task fits comfortably in one context window.
- You want to inspect and approve each step as it happens.

This is the default and usually the right call. Linear work in a single context keeps everything visible and easy to course-correct.

### Use an orchestrator subagent when

- You have **repeated** fan-out/fan-in cycles (research many modules, then synthesize).
- The total work would blow past the context window if done in one thread.
- You want a reusable, named pattern your team invokes the same way each time.

An orchestrator is itself a subagent (`.claude/agents/workflow-orchestrator.md`) whose system prompt encodes the *process*: how to plan, when to fan out, how to merge, and what verification to run. You can also wrap a fixed sequence as a slash command in `.claude/commands/` (e.g. `.claude/commands/ship-feature.md`) so the whole workflow runs from a single invocation. Reach for an orchestrator when the coordination logic itself is worth saving — not just for one big task.

## Pitfalls to watch for

### Context loss

Subagents return only a *summary*, and the main thread can compact or drop detail over a long run. Critical specifics — exact filenames, version numbers, an edge case the user mentioned once — evaporate between steps. Defend against it by writing durable state to a file (a `PLAN.md` or a scratch notes file) that every step re-reads, rather than relying on the conversation to remember.

> [!WARNING]
> Never assume a subagent inherited your conversation. A non-fork subagent starts fresh, with only CLAUDE.md, a git status snapshot and its task. If a subagent needs a constraint ("our DB is Postgres, not MySQL"), pass it explicitly in the task prompt — it cannot see the rest of your conversation.

### Over-decomposition

The opposite failure: splitting work so finely that coordination overhead dwarfs the actual task. Twelve subagents each editing one line will spend more tokens negotiating handoffs than a single agent would spend doing the whole thing — and the fan-in becomes a tangle of near-identical reports.

A good rule: decompose until each step is independently verifiable, then **stop**. If two steps always run together and share state, they are one step. Parallelism is a tool for genuinely independent work, not a goal in itself.

## Putting it together

The throughline is simple: plan in plain text, run independent work in parallel and dependent work in sequence, verify every step with mechanical checks plus a fresh-eyes review, and persist anything you can't afford to lose to a file. Start sequential, add an orchestrator only when the coordination pattern repeats, and resist the urge to slice the work finer than you can check.

## Continue exploring

- [Deterministic-First Hybrid Agent Architecture and Agent-Ergonomic Tool Design (ACI)](/guides/concepts/deterministic-first-agent-architecture-aci) — Keep control flow, state transitions, pre-registered Saga compensations, and idempotency keys in deterministic code while bounding LLM nodes and Poka-Yoke tools.
- [Best durable execution engines for AI agents (2027)](/guides/comparisons/best-durable-execution-engines-for-ai-agents-2026) — Compare Temporal, Restate, DBOS, Inngest, Trigger.dev, Cloudflare Workflows, and Hatchet when moving multi-step agents from local sessions into crash-proof backend runtimes.
- [Architecting Durable AI Agents](/guides/advanced/durable-agent-execution-idempotency-replay-hitl) — Solve replay determinism bugs, deterministic tool idempotency keys, 1–2 MB payload claim-check limits, and HITL queue starvation in production durable workflows.
- [context-engineer](/agents/meta-orchestration/context-engineer) — Use this agent to engineer what an LLM agent carries in its context window — deciding what to include vs exclude vs retrieve on demand, designing project/agent memory…
- [workflow-orchestrator](/agents/meta-orchestration/workflow-orchestrator) — Use this agent to break large tasks into coordinated multi-step plans and delegate to other agents.
- [Scaffold GitHub Action](/commands/scaffold/scaffold-github-action) — Scaffold a hardened GitHub Actions workflow for a stated goal, wired to the project's real test/lint/build commands.
