---
title: "Why Your Agent Loops: Debugging AI Agents"
description: "The recurring agent failure modes — loops, premature victory, tool misuse, context poisoning, scope creep — diagnosed by their signatures, with fixes."
author: "Imtiaz Rayhan"
date: 2026-06-12
updated: "2026-12-07"
reviewed: "2026-12-07"
color: "green"
topics: ["ai-agents-systems"]
audience: ["developers"]
tags: ["agents", "debugging", "troubleshooting", "reliability"]
featured: false
summary: "Agent failures are systematic, not random. Loops mean the agent can't perceive progress — fix the feedback. Premature 'done' means no verifiable success signal (make completion checkable). Tool misuse means routing-by-description failed (sharpen names and descriptions). Context poisoning means an early wrong fact keeps steering (checkpoint and restart clean). Diagnose by signature; fix the class."
keyTakeaways:
  - "Read the trace before theorizing: almost every agent bug is visible in the transcript as a specific signature — the same tool call repeating, a wrong assumption echoing, a success claim with no check behind it."
  - "Loops = broken feedback: the agent can't tell its action failed or can't tell it succeeded. Fix what the tool returns (informative errors, changed-state confirmation), then add turn caps as the backstop."
  - "Premature victory = no verification step: agents are optimistic by training. 'Done means this command passes' converts hope into a checkable condition."
  - "Tool misuse = routing failure: vague names/descriptions make the model pick wrong. Disjoint descriptions with use-when/not-when lines fix most of it without touching the model."
  - "Context poisoning compounds: one early wrong fact gets restated until it's load-bearing. Don't argue with a poisoned context — checkpoint, clear, restart with the correction up front."
faq:
  - q: "Why does my agent repeat the same action over and over?"
    a: "It can't perceive progress. Either the action fails identically each time and the error gives no new information (fix: tools return specific, actionable errors — 'file not found: src/auth.ts' beats 'error'), or the action succeeds but nothing in the observation confirms it (fix: tools confirm changed state). Add a loop detector — same tool + same args twice → forced strategy change — and a hard turn cap as the final backstop."
  - q: "Why does my agent say it's done when it isn't?"
    a: "Nothing in its loop requires proof. Models are trained to be helpful and conclusive, so absent a verification step they declare success on plausible-looking work. Make completion executable: 'done means npm test exits 0', 'done means the endpoint returns 200'. For fuzzy tasks, a separate verifier (fresh-context critic) judging against the original requirements catches what self-assessment won't."
  - q: "Why does my agent use the wrong tool?"
    a: "Tool choice is semantic matching against names and descriptions — overlapping or vague ones make the model guess. Make each tool's purpose disjoint and explicit ('use for X; NOT for Y'), name with verb-object precision, and when two tools genuinely overlap, remove one. If it ignores tools entirely and answers from memory, instruct verification-first behavior explicitly."
  - q: "How do I debug a long agent run that went sideways?"
    a: "Find the divergence point, not the crash point: walk the trace to the first step where an assumption went wrong — everything after is usually faithful execution of that mistake. Then fix the class (the tool output, the missing constraint, the ambiguous instruction) and rerun from a checkpoint before the divergence rather than patching downstream symptoms."
sources:
  - title: "Building effective agents"
    url: "https://www.anthropic.com/research/building-effective-agents"
    publisher: "Anthropic"
  - title: "Effective context engineering for AI agents"
    url: "https://www.anthropic.com/research/effective-context-engineering-for-ai-agents"
    publisher: "Anthropic"
  - title: "Writing effective tools for agents — with agents"
    url: "https://www.anthropic.com/research/writing-tools-for-agents"
    publisher: "Anthropic"
  - title: "Model Context Protocol Specification — Tools"
    url: "https://modelcontextprotocol.io/specification/2025-11-25/server/tools"
    publisher: "Model Context Protocol"
related: ["agent:agent-reliability-reviewer", "guide:production-tool-calling", "glossary:agent-engineering", "guide:claude-code-troubleshooting", "guide:write-llm-evals", "guide:multi-agent-orchestration", "guide:effective-tool-use"]
---

Agent failures look chaotic — forty turns of confident wrongness — but they are systematic underneath. A handful of failure modes account for nearly everything, each with a recognizable **signature in the trace** and a fix at the *class* level. Debugging agents is mostly learning to read those signatures before touching the prompt or blaming the model. (This guide covers agents you are *building*; for Claude Code product issues, see [its troubleshooting guide](/guides/troubleshooting/claude-code-troubleshooting).)

## Failure signatures at a glance

Start with the full execution trace — every system prompt, tool definition, tool call, raw tool response, and assistant turn — rather than only the final answer. Match what you see in the transcript to the underlying class:

| Failure mode | Trace signature | Root cause | First fix to ship |
| --- | --- | --- | --- |
| **Action loop** | Same tool + near-identical args repeating; tokens climb, state never changes | Uninformative errors or silent success — the model gets no new signal | Return actionable errors and changed-state confirmation; add a repeat-call circuit breaker |
| **Premature victory** | Final message claims "fixed" or "verified" with no passing test or check | Optimism bias in the absence of an executable stop condition | Require a verifiable check (`test`, schema check, HTTP probe) before completion |
| **Tool misuse** | Valid intent routed to the wrong tool, or skipped in favor of memorized facts | Overlapping names, vague schemas, or too many near-duplicate tools | Make descriptions disjoint (`Use when` / `Do NOT use when`); prune overlapping tools |
| **Context poisoning** | An early false assumption echoes across turns despite later corrections | Repeated wrong claims outweigh a single correction in attention | Checkpoint state to disk, clear context, restart with ground truth at the top |
| **Scope creep** | Target task done plus unrequested refactors, new packages, or extra edits | Helpfulness bias + broad read/write surface | Narrow tool permissions and define explicit negative boundaries ("do not touch Y") |

## 1. The loop

**Signature:** the same tool call (or trivial variations of its arguments) repeats three or more times, token spend climbs steeply, and repository or database state never advances.

**Cause:** broken feedback. As Anthropic notes in [Building effective agents](https://www.anthropic.com/research/building-effective-agents), agents rely on environmental ground truth at every step to assess progress. When a tool returns a terse `"error"` or an empty `200 OK`, the agent cannot tell whether it passed bad parameters, hit a permission boundary, or already succeeded — so its next guess looks just like its last one.

**Fix, in order:**

1. **Upgrade tool observations first.** Follow the [MCP tools specification](https://modelcontextprotocol.io/specification/2025-11-25/server/tools) pattern of returning structured tool errors inside the result payload so the model can self-correct rather than failing blindly:

```json
// Bad: triggers retries with identical inputs
{ "ok": false, "error": "Not found" }

// Good: tells the model what failed and what valid next move exists
{
  "ok": false,
  "error": "File not found: src/auth.ts",
  "suggestion": "Similar paths in repo: src/lib/auth.ts, src/app/api/auth/route.ts"
}
```

2. **Confirm state changes on writes.** Return the resulting diff, row count, or new resource ID so the model knows the action landed and moves on ([the tool-calling discipline](/guides/concepts/production-tool-calling)).
3. **Add a loop detector in the harness.** Hash `(tool_name, normalized_args)` across recent turns. On the second identical failure, inject a hard system observation: `"This exact call already failed with the same error. Do not retry it; inspect the underlying state or choose a different approach."`
4. **Enforce a hard turn and token budget** as the backstop, and log cap hits as failed traces to diagnose rather than retrying the same prompt automatically.

## 2. Premature victory

**Signature:** `"I've successfully updated the migration and fixed the failing test"` — followed by code that does not compile, a command never executed, or a mock that only passes trivially.

**Cause:** no verifiable completion condition. Language models are trained to conclude helpfully, so when the harness allows them to emit a final response without proving the outcome, plausible-looking prose fills the vacuum.

**Fix:** convert "done" from a prose claim into an executable gate:

- **Deterministic tasks (code, SQL, APIs):** require the agent to run a real check (`npm test`, `tsc --noEmit`, schema validation, or an HTTP health check) and include the observed exit status before concluding. Better yet, enforce the check in the outer harness so the loop refuses to terminate until the verifier passes or the step budget expires.
- **Open-ended tasks (research, writing, UI reviews):** bolt on a [fresh-context critic](/guides/advanced/multi-agent-orchestration) that receives only the original specification and the produced artifact — never the author agent's rationalizations — and grades each requirement explicitly.

## 3. Tool misuse

**Signature:** right intention, wrong tool (`search_docs` called when `read_file` was needed; shell commands used to poke an API that has a dedicated tool), malformed arguments, or tools ignored entirely in favor of training-data guesses.

**Cause:** tool selection is semantic matching over tool names, parameter schemas, and descriptions. When ten tools have overlapping descriptions or generic names like `query` and `fetch`, the model guesses. Anthropic's guidance on [writing tools for agents](https://www.anthropic.com/research/writing-tools-for-agents) emphasizes that ambiguous or bloated tool surfaces are one of the highest-leverage failure points you can fix without changing the underlying model.

**Fix:**

- **Write disjoint descriptions** with explicit boundaries: state *when to use* the tool, *when not to use it*, and what it returns ([effective tool use](/guides/prompting/effective-tool-use)).
- **Use verb-object names and strict enums.** Prefer `list_open_pull_requests(repo, limit)` over `github_query(action, params)`. Constrain valid values in JSON Schema so invalid calls cannot be constructed.
- **Prune overlapping tools.** If two tools solve 80% of the same jobs, merge them or drop one.
- **Run the blind-routing test:** hand the tool list — with no implementation code — to a colleague (or a fresh model) along with ten real user prompts. If a human cannot route reliably from the tool definitions alone, the agent will not either.

## 4. Context poisoning

**Signature:** an early wrong assumption (`"this project uses MySQL"`, `"the endpoint lives in v1"`) gets restated in turn 4, baked into a plan in turn 7, and keeps steering tool calls at turn 20 even after a tool response contradicted it.

**Cause:** long transcripts accumulate stale errors, superseded plans, and dead-end stack traces. As Anthropic documents in [effective context engineering for AI agents](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents), repeated tokens in conversation history carry disproportionate weight — a single correction at turn 18 has to outvote ten earlier restatements of the wrong fact.

**Fix:** stop arguing with a poisoned thread. **Checkpoint and restart clean:**

1. Write verified state (discovered schema, confirmed file paths, passing checks, remaining checklist) to a structured note or file on disk.
2. Clear the conversation history and relaunch with the verified facts at the top of a fresh context window.
3. Prevent re-poisoning by passing explicit constraints when spawning subagents (subagents inherit no conversational memory) and compacting noisy tool output (truncate 500-line stack traces and raw HTML dumps before appending them to message history).

## 5. Scope creep and silent extras

**Signature:** the requested bug is fixed, along with an unasked-for rename across four files, a reformatted lockfile, and a newly added helper library.

**Cause:** helpfulness bias combined with unrestricted write access and broad visible context.

**Fix:** combine prompt boundaries with mechanical enforcement:

- State **explicit negative boundaries** in the task prompt (`"Edit only src/billing/tax.ts and its unit test; do not modify formatting or unrelated modules"`).
- Enforce least privilege in the runtime with [permission rules](/guides/configuration/claude-code-settings-permissions) or read-only tool scopes so out-of-bounds edits fail before they land.
- Treat unrequested diffs as defects in code review and automated CI checks, even when the extra changes look reasonable in isolation.

## How to triage a broken trace

When a multi-step run goes sideways, resist patching the final crash:

1. **Find the divergence point, not the crash point.** Walk the trace forward from turn 1 until the *first* turn where an observation was missing, misread, or wrongly inferred. Everything downstream is usually faithful execution of that initial error.
2. **Classify the root cause** against the five classes above (feedback gap, missing verifier, tool routing ambiguity, polluted context, or unconstrained scope).
3. **Measure repeatability.** A single lucky rerun proves nothing; track pass rate across multiple runs (`pass^k`) using [statistical agent reliability analysis](/guides/evaluation/statistical-agent-reliability-pass-k-trace-error-analysis) and capture full spans in [production LLM observability](/guides/mlops/llm-observability-production) so failures stay searchable.

## Make it stay fixed

Single-run prompt tweaks decay the next time a tool changes or a model updates. The durable loop is **trace → classify → fix the class → encode the lesson**: sharpen the tool error or schema, add the missing verification step to the harness, tighten the permission rule, and promote the failing trace into a permanent [eval case](/guides/evaluation/write-llm-evals) so regressions fail in CI before production. That exact discipline — checking failure modes systematically before shipping — is what the [agent-reliability-reviewer](/agents/meta-orchestration/agent-reliability-reviewer) automates.
