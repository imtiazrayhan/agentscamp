---
title: "Architecting Durable AI Agents: Replay Determinism, Tool Idempotency, Payload Limits, and Approval Waits"
seoTitle: "Durable AI Agents: Replay Determinism, Idempotency & HITL Waits"
description: "Engineer crash-safe AI agents on Temporal, Restate, DBOS, and Cloudflare Workflows: fix replay bugs, idempotent tools, 1–2 MB payload caps, and HITL stalls."
seoDescription: "Engineer crash-safe AI agents on Temporal, Restate, DBOS, and Cloudflare Workflows: fix replay bugs, idempotent tools, 1–2 MB payload caps, and HITL stalls."
author: "AgentsCamp"
date: 2026-12-26
reviewed: 2026-12-26
depth: "cornerstone"
color: "green"
topics: ["ai-agents-systems", "architecture", "devops-infra"]
audience: ["developers", "ai-engineers", "devops"]
tags: ["durable-execution", "temporal", "restate", "dbos", "cloudflare-workflows", "idempotency", "hitl", "replay"]
keywords: ["durable ai agents architecture", "temporal nondeterministicerror ai agent", "idempotent agent tool calls", "claim check pattern temporal s3", "cloudflare workflows 1 mib limit", "hitl approval queue starvation"]
summary: "Production durable agents fail at four runtime cliffs: thread-held HITL waits deadlock 16 workers in 32.5 minutes (stretching 500 jobs from 4.75h to 20.93h), inline transcripts break Cloudflare's 1 MiB cap at Turn 15 and Temporal's 2 MB cap at Turn 36, crashes before ack duplicate writes without deterministic keys, and unversioned deploys break replay."
keyTakeaways:
  - "If job 41 pauses 4 hours for human approval, check whether job 42 still runs: in a deterministic 500-job overnight simulation (16 workers, 90s active work, 15% HITL waits), thread-held waits deadlock all 16 workers at minute 32.5 and finish only 198/500 jobs in 8 hours (20.93h total), whereas suspended durable waits clear all 425 autonomous jobs in 45 minutes and all 500 jobs in 4.75 hours."
  - "Durable replay guarantees at-least-once step execution, never automatic exactly-once external mutations: close the crash-before-journal-ack window by deriving deterministic sha256(workflowId + ':' + stepSeq + ':' + tool) idempotency keys instead of calling uuid4() or Date.now()."
  - "Never pass growing coding transcripts or screenshots inline through workflow history: a 40-turn agent (+52 KB/turn + 250 KB screenshot every 3rd turn) hits Cloudflare Workflows' 1 MiB step cap at Turn 15, Temporal's 10 MB history warning at Turn 16, Temporal's 2 MB blob error at Turn 36, and Temporal's 50 MB history termination at Turn 40."
  - "Applying the S3/R2 claim-check pattern holds the exact same 40-turn agent at 16.8 KiB per step and 0.94 MiB cumulative history (54.6x smaller history and 125x smaller peak step payload), matching Temporal's External Storage pattern and Cloudflare R2 guidance."
  - "Deploying new agent prompts, tool loops, or branching logic while old workflows are paused for approval triggers NonDeterministicError on replay unless you wrap structural changes in patched/GetVersion guards or versioned worker deployments."
  - "Skip replay engines for short (<30s), stateless, read-only 1–3 step agents: replay determinism rules and external storage wiring add engineering overhead that only pays off once runs carry side effects, multi-minute loops, or human approval pauses."
faq:
  - q: "Why can a durable execution engine still charge a credit card or post a Jira ticket twice?"
    a: "Replay engines guarantee at-least-once execution of activities and steps. If a worker calls an external API, the API commits the write and returns 200 OK, and the worker pod OOMs milliseconds before writing the completion ack to the durable journal, the engine replays that step on a fresh worker. Without a deterministic idempotency key derived from workflowId and step sequence passed to the external API, Attempt 2 creates a duplicate side effect."
  - q: "Why did my overnight agent queue stall after 30 minutes even though 85% of jobs need no human approval?"
    a: "Your worker pool is holding active threads or concurrency slots during approval waits (common in plain job queues or pure MIT DBOS without Enterprise suspend=True). In our 500-job, 16-worker model where 15% of jobs pause 4 hours, all 16 worker slots fill with waiting approvals by minute 32.5, freezing throughput at zero for 13.03 cumulative hours until the first approval expires."
  - q: "How do I avoid Temporal's 2 MB payload limit and Cloudflare Workflows' 1 MiB step limit on long coding agents?"
    a: "Use the claim-check pattern: write large diffs, logs, transcripts, and screenshots to S3, GCS, or Cloudflare R2 inside the activity/step and return only a small JSON reference ({ uri, sha256, bytes, summary }) to the workflow journal. In our 40-turn simulation, claim-check keeps step payloads at 16.8 KiB and total history under 0.94 MiB versus 51.11 MiB inline."
  - q: "How do I deploy a new agent graph without breaking workflows that paused three days ago for approval?"
    a: "Never mutate the step sequence seen by in-flight workflows in place. On Temporal, gate added or reordered steps with workflow.GetVersion (Go) or patched (TypeScript/Python), or route new runs to a separate Worker Deployment version; on Restate and Cloudflare Workflows, keep existing handler versions pinned until paused invocations drain."
  - q: "When is a durable execution engine overkill for an AI agent?"
    a: "Skip Temporal, Restate, DBOS, or Cloudflare Workflows for synchronous, read-only 1–3 step agents finishing in under 30 seconds (such as search-and-summarize Q&A). Standard HTTP retries with request timeouts are simpler, faster to debug, and avoid replay determinism constraints when there are no long waits or costly state mutations to protect."
sources:
  - title: "Self-hosted Temporal Service Defaults"
    url: "https://docs.temporal.io/self-hosted-guide/defaults"
    publisher: "Temporal"
  - title: "External Storage (Claim Check Pattern)"
    url: "https://docs.temporal.io/external-storage"
    publisher: "Temporal"
  - title: "Workflow Definition and Determinism"
    url: "https://docs.temporal.io/workflow-definition"
    publisher: "Temporal"
  - title: "Workflow Versioning and Patching"
    url: "https://docs.temporal.io/develop/go/workflows/versioning"
    publisher: "Temporal"
  - title: "Restate Key Concepts: Durable Execution and Virtual Objects"
    url: "https://docs.restate.dev/foundations/key-concepts"
    publisher: "Restate"
  - title: "Restate Server Configuration Reference"
    url: "https://docs.restate.dev/references/server-config"
    publisher: "Restate"
  - title: "DBOS Production Checklist"
    url: "https://docs.dbos.dev/production/checklist"
    publisher: "DBOS"
  - title: "Migrating From Temporal to DBOS"
    url: "https://docs.dbos.dev/explanations/migrating-from-temporal"
    publisher: "DBOS"
  - title: "Cloudflare Workflows Limits"
    url: "https://developers.cloudflare.com/workflows/reference/limits/"
    publisher: "Cloudflare"
related: ["guide:best-durable-execution-engines-for-ai-agents-2026", "guide:human-in-the-loop-ai-workflows", "guide:building-multi-step-workflows", "guide:idempotency-keys-api-design", "guide:multi-agent-orchestration", "guide:browser-computer-use-agent-reliability", "glossary:human-in-the-loop"]
---

If you deploy an AI agent to clear a 500-job queue overnight, skip straight to the first job that needs human approval. Say job 41 pauses four hours for a finance lead to approve a refund. Does job 42 still run, or does your worker pool silently lock solid thirty minutes into the batch? **Choosing a durable execution engine (Temporal, Restate, DBOS, or Cloudflare Workflows) is only step one; surviving production depends on engineering four runtime boundaries: zero-slot HITL suspension, deterministic tool idempotency keys, object-store claim-check payloads, and replay-safe code versioning.**

This guide is for backend and agent-platform engineers moving multi-turn agents off plain job queues (Celery, BullMQ, SQS) onto durable execution runtimes. Rather than repeating vendor feature matrices (covered in [Best Durable Execution Engines for AI Agents in 2026](/guides/comparisons/best-durable-execution-engines-for-ai-agents-2026)), this piece models the exact failure cliffs you hit once agents run 20 to 40 turns, handle megabytes of browser or repository context, and pause for human sign-off. All queue timelines and payload growth figures below come from our deterministic simulation (`durable-agent-sim.mjs`) parameterized against verified December 2026 platform limits; they model exact protocol mechanics rather than a live cluster benchmark.

## HITL queue starvation: why job 41 blocks job 42

Plain background workers (and pure MIT open-source [DBOS](https://docs.dbos.dev/explanations/migrating-from-temporal) without proprietary Enterprise `suspend=True`) keep an OS thread or async concurrency slot occupied while an agent waits for a human response. That looks harmless during a five-job demo and catastrophic in an overnight batch.

### Comparing thread-held vs. suspended wait queues

Model an explicit overnight workload: **`500` queued jobs**, **`16` worker slots**, **`90` seconds** of active compute per job (`60s` pre-approval + `30s` post-approval on gated runs), and **`15%` (`75` evenly interleaved jobs)** pausing **`4 hours` (`14,400` seconds)** for human approval.

*Table 1: Deterministic 500-job overnight batch (`16` workers, `90s` active work, `15%` pausing `4h`) comparing thread-held waits against suspended durable waits (`durable-agent-sim.mjs`).*

| Metric | Thread-Held Waits | Suspended Durable | Delta |
| --- | ---: | ---: | --- |
| First full pool deadlock | 32.5 min | Never | Eliminated |
| Total deadlocked hours | 13.03 h | 0.00 h | −100% |
| Jobs done at 1 hour | 91 / 500 | 425 / 500 | 4.67× |
| Jobs done at 8h SLA | 198 / 500 | 500 / 500 | Meets SLA |
| Last autonomous job done | 16.93 h | 45.0 min | 22.6× faster |
| Full 500-job completion | 20.93 h | 4.75 h | 4.41× faster |

Under thread-held waits, every time a worker grabs one of the `75` HITL jobs, that slot vanishes for four hours. Within **`32.5` minutes**, all `16` worker slots are simultaneously pinned waiting on human approvals. For the next `3.5+` hours, throughput drops to **zero jobs per minute** even though `350+` autonomous jobs sitting behind them need no human input at all. Across the run, the cluster spends **`13.03` cumulative hours** completely deadlocked, clears only **`198` of `500` jobs (`39.6%`)** inside an 8-hour overnight window, and stretches the batch to **`20.93` hours**.

Under suspended durable waits (Temporal sticky-cache eviction with Signals/Updates, [Restate](https://docs.restate.dev/foundations/key-concepts) Awakeables/Promises suspending handlers to zero compute, or [Cloudflare Workflows](https://developers.cloudflare.com/workflows/reference/limits/) where waiting instances are explicitly excluded from the `50,000` concurrent-instance limit), a paused job releases its worker slot immediately. All **`425` autonomous jobs** finish in **`45.0` minutes**, and the entire `500`-job batch wraps in **`4.75` hours**.

![Two-panel simulation chart: Panel A plots cumulative completed jobs over 21 hours for 500 overnight jobs on 16 workers with 15% 4-hour approval waits, showing Suspended Durable Waits finishing 425 autonomous jobs in 45 minutes and all 500 in 4.75 hours versus Thread-Held Waits deadlocking all 16 workers at minute 32.5 (198/500 done at the 8-hour SLA, 20.93 hours total); Panel B plots per-step inline payload size across Turns 1 to 40 breaching Cloudflare's 1 MiB cap at Turn 15 and Temporal's 2 MB cap at Turn 36 (with cumulative history hitting 51.11 MiB above Temporal's 50 MB limit at Turn 40) versus Claim-Check staying flat at 16.8 KiB/step and 0.94 MiB total](/images/guides/durable-agent-queue-and-payload-chart.png)

*Figure 1: Left: Overnight HITL queue starvation (`500` jobs, `16` workers). Right: Inline step payload and cumulative history cliffs across Turns 1–40 vs. S3/R2 claim-check pointers (`durable-agent-sim.mjs`, December 2026).*

## Closing the crash-before-journal-ack duplicate-write window

A durable runtime does **not** magically make external API calls exactly-once. Every replay engine (Temporal Activities, Restate `ctx.run`, DBOS `@DBOS.step`, Cloudflare `step.do`) guarantees **at-least-once** step execution.

Trace the narrow window where duplicate charges, duplicate Slack messages, or duplicate pull requests happen:

1. Attempt 1 executes a mutating tool step (`POST /v1/refunds`) against Stripe or an internal ERP.
2. The external API commits the refund and returns `200 OK` with `receipt_42`.
3. Milliseconds before the worker persists `ActivityTaskCompleted` (or writes the journal entry to Postgres/RocksDB), the container OOMs or a spot node terminates.
4. On recovery, the durable journal sees no completion record for that step and schedules Attempt 2 on a healthy worker.

If Attempt 2 generates a fresh `uuid4()` or sends no idempotency header, your agent issues the refund **twice**. Fix this structurally by deriving a **replay-deterministic idempotency key** from workflow identity and step position, never from wall-clock time or un-journaled randomness:

```js
import crypto from "node:crypto";

export function stepIdempotencyKey(workflowId, stepSeq, toolName) {
  return crypto
    .createHash("sha256")
    .update(`${workflowId}:${stepSeq}:${toolName}`)
    .digest("hex")
    .slice(0, 32);
}

// Inside a Temporal Activity / Cloudflare step.do / Restate ctx.run:
const key = stepIdempotencyKey(ctx.workflowId, turnIndex, "refund");
await fetch("https://api.stripe.com/v1/refunds", {
  method: "POST",
  headers: { "Idempotency-Key": key },
  body: JSON.stringify(payload),
});
```

Attempt 2 computes the identical `key`, hits the external API's dedupe store, and receives the cached `receipt_42` without creating a second charge. For internal databases that lack an HTTP idempotency header, insert `(idempotency_key PRIMARY KEY, response_json)` inside the same SQL transaction as the domain write (see [Idempotency Keys in API Design](/guides/api/idempotency-keys-api-design)). Notice that [DBOS](https://docs.dbos.dev/production/checklist) lets you execute database writes inside `@DBOS.transaction` directly against the same Postgres instance as its step journal, provided connection poolers run in **session mode** (never transaction mode).

![Two-part engineering architecture diagram: Top band traces the crash-before-journal-ack sequence where Attempt 1 commits POST /charge with deterministic Idempotency-Key k_7a9f, OOMs before durable journal acknowledgement, and Attempt 2 replays with the identical sha256(workflowId:stepSeq:tool) key to hit the API dedupe cache with zero duplicate write; Bottom band contrasts inline transcript/screenshot blobs (breaking Cloudflare 1 MiB at Turn 15, Temporal 2 MB at Turn 36, and 51.1 MiB history at Turn 40) against S3/R2 claim-check references holding 16.8 KiB/step and 0.94 MiB total](/images/guides/durable-agent-replay-idempotency-claim-check.png)

*Figure 2: Top: Closing the at-least-once replay duplicate-write window with deterministic step keys. Bottom: Offloading large agent artifacts via S3/R2 claim-check pointers (December 2026).*

## Inline payloads vs. runtime limits: the claim-check cliff

Multi-turn coding and browser agents violate every assumption traditional workflow engines made about payload size. Passing the full serialized message array, test logs, or base64 screenshots directly as step inputs and return values hits hard runtime walls fast.

Verify the exact December 2026 limits documented by each engine:

- **Cloudflare Workflows** ([Limits](https://developers.cloudflare.com/workflows/reference/limits/), updated December 21, 2026): **`1 MiB` (`2^20` bytes)** hard cap on non-stream `step.do()` return values and event payloads; `100 MB` (Free) or `1 GB` (Paid) total persisted state per instance; `1,024` steps (Free) or `10,000` default / `25,000` max steps (Paid); `5 years` maximum `step.sleep` / `waitForEvent` duration. (JavaScript Workflows can return a `ReadableStream<Uint8Array>` for larger binary outputs, though Cloudflare explicitly recommends storing large artifacts in R2 and passing references.)
- **Temporal** ([Self-Hosted Service Defaults](https://docs.temporal.io/self-hosted-guide/defaults), verified December 2026): warns at `512 KB` and throws hard error `ErrBlobSizeExceedsLimit` at **`2 MB`** per payload (fixed at `2 MB` on Temporal Cloud); `4 MB` gRPC / transaction batch cap; Event History warns at `10 MB` / `10,240` events and **terminates the workflow** at **`50 MB`** / `51,200` events.
- **Restate & DBOS:** [Restate's server configuration](https://docs.restate.dev/references/server-config) tunes RocksDB memory budgets and HTTP/2 frame sizes (`16 KiB` default, `16 MiB` protocol cap), while [DBOS's production checklist](https://docs.dbos.dev/production/checklist) warns that every checkpoint writes full inputs and outputs to Postgres (`~1,000` workflows or steps/s per Postgres vCPU; `20K/s` on a 16-vCPU benchmark) and explicitly advises keeping large objects out of Postgres via external storage.

![Screenshot of the official Cloudflare Workflows Limits documentation page updated December 21, 2026, showing Compute time per step (10 ms Free / 30s to 5m Paid), Duration wall clock Unlimited, Maximum non-stream step result 1MiB (2^20 bytes), Maximum event payload size 1MiB, Maximum persisted state 100MB Free / 1GB Paid, and Maximum sleep/waitForEvent duration 5 years](/images/guides/durable-agent-cloudflare-limits-screenshot.png)

*Figure 3: Cloudflare Workflows official platform limits confirming the `1 MiB` non-stream step/event cap, `1 GB` Paid instance state cap, and `5 years` maximum wait duration (captured December 2026).*

### Modeled 40-turn inline vs. claim-check growth

Model a 40-turn coding + browser verification agent (`24 KB` initial system/tool context, `+52 KB/turn` cumulative transcript + diff + test output growth, plus a `250 KB` DOM/screenshot capture every 3rd turn):

*Table 2: Inline state vs. S3/R2 claim-check growth across Turns 1–40 (`durable-agent-sim.mjs`, verified against December 2026 platform caps).*

| Turn | Inline Step | Inline Hist | Claim Step | Claim Hist | Status (Inline) |
| ---: | ---: | ---: | ---: | ---: | --- |
| 1 | 76 KiB | 0.13 MiB | 3.2 KiB | 0.01 MiB | Safe |
| 10 | 544 KiB | 5.04 MiB | 6.3 KiB | 0.13 MiB | Temporal 512K warn |
| 15 | 1,054 KiB | 9.71 MiB | 8.1 KiB | 0.22 MiB | **CF 1 MiB fail** |
| 18 | 1,210 KiB | 13.02 MiB | 9.1 KiB | 0.29 MiB | **Temporal 10M warn** |
| 36 | 2,146 KiB | 42.49 MiB | 15.4 KiB | 0.79 MiB | **Temporal 2M fail** |
| 40 | 2,104 KiB | 51.11 MiB | 16.8 KiB | 0.94 MiB | **Temporal 50M fail** |

Passing inline payloads crashes Cloudflare Workflows at **Turn 15** (`1.029 MiB`), triggers Temporal's `10 MB` history warning at **Turn 16**, crashes Temporal with `ErrBlobSizeExceedsLimit` at **Turn 36** (`2.096 MiB`), and crosses Temporal's **`50 MB` termination cap** at **Turn 40** (`51.11 MiB`).

Switching to the **claim-check pattern** fixes every limit simultaneously: each tool or LLM step writes its full prompt, diff, or PNG to S3/R2 keyed by `sha256` and returns only `{ uri, sha256, bytes, summary }` (`~2.8 KB` base + `0.35 KB/turn` rolling pointer list). At Turn 40, per-step payload stays **`16.8 KiB`** (`125×` smaller) and cumulative history stays **`0.94 MiB`** (`54.6×` smaller). Temporal also ships first-party [External Storage](https://docs.temporal.io/external-storage) (in Public Preview as of December 2026) to automate claim-check offloading at the Payload Codec layer across all seven SDKs.

## Replay determinism bugs and safe workflow versioning

Replay engines rebuild in-memory state after a crash or approval pause by re-running your workflow function from line 1, feeding stored results back for completed steps. Per [Temporal's workflow definition specification](https://docs.temporal.io/workflow-definition), any instruction that alters the *sequence or type* of journaled commands during replay raises **`NonDeterministicError`** and stalls the workflow indefinitely.

Three habits break agent replay in production:

1. **Calling `Date.now()`, `Math.random()`, `uuid4()`, or iterating unordered maps inside workflow code:** Always use the runtime's deterministic clock and RNG (`workflow.now()`, `ctx.rand`, `step.do`) or generate IDs inside a journaled step.
2. **Changing agent loop structure while old approvals are paused:** Suppose 400 workflows are sleeping on a three-day human approval after step 3, and you deploy a release that inserts a new guardrail step before step 3. When those 400 approvals click "Approve," replay sees `step 3 = guardrail` while history says `step 3 = approval`, throwing `NonDeterministicError` across all 400 runs.
3. **Mutating non-deterministic LLM routing decisions outside a step:** Checking a live feature flag or calling an un-journaled token counter to decide whether to skip a summarization step changes the command sequence if the flag flips mid-run.

### Guarding live in-flight approvals during deploys

Guard structural changes with explicit version gates, such as [`workflow.GetVersion`](https://docs.temporal.io/develop/go/workflows/versioning) in Go or `patched("add-guardrail-v2")` in TypeScript/Python, or isolate breaking graph edits behind Worker Deployment versioning / new workflow type names (`AgentLoopV2`) until in-flight `V1` workflows drain:

```ts
// Safe replay-compatible rollout on Temporal TypeScript SDK
import { patched, proxyActivities } from "@temporalio/workflow";

const acts = proxyActivities({ startToCloseTimeout: "2m" });

export async function refundAgent(req: AgentInput) {
  const plan = await acts.draftPlan(req);
  if (patched("v2-policy-guardrail")) {
    // Runs ONLY for new workflows; replaying pre-deploy runs skip cleanly
    await acts.checkPolicyGuardrail(plan.claimRef);
  }
  const decision = await waitForHumanApproval(req.workflowId);
  if (decision.approved) {
    await acts.executeRefund(plan.claimRef, decision.approver);
  }
}
```

## Reproduce the queue starvation and payload simulation locally

Save this standalone Node.js script as `durable-agent-sim.mjs` to test your own worker pool size, HITL pause fraction, and turn payload sizes before sizing infrastructure:

```js
// Usage: node durable-agent-sim.mjs 500 16 0.15 4 52 250
const [jobsN, workers, hitlFrac, waitHrs, turnKB, imgKB] =
  process.argv.slice(2).map(Number);

const hitlCount = Math.round(jobsN * hitlFrac);
const jobs = Array.from({ length: jobsN }, (_, i) => ({
  id: i + 1,
  hitl: Math.floor(((i + 1) * hitlCount) / jobsN) >
        Math.floor((i * hitlCount) / jobsN),
}));

// 1. Thread-held worker pool
const slots = new Array(workers).fill(0);
const doneHeld = [];
for (const j of jobs) {
  const idx = slots.indexOf(Math.min(...slots));
  const finish = slots[idx] + (j.hitl ? 90 + waitHrs * 3600 : 90);
  slots[idx] = finish;
  doneHeld.push(finish);
}
const heldHrs = Math.max(...doneHeld) / 3600;
const held8h = doneHeld.filter((t) => t <= 8 * 3600).length;

// 2. Inline vs Claim-Check over 40 turns
let histMB = 0, cfTurn = null, temp2Turn = null, temp50Turn = null;
for (let t = 1; t <= 40; t++) {
  const img = t % 3 === 0 ? imgKB : 0;
  const stepKB = 24 + turnKB * t + img;
  histMB += (stepKB + 56 + img) / 1024;
  if (!cfTurn && stepKB > 1024) cfTurn = t;
  if (!temp2Turn && stepKB > 2048) temp2Turn = t;
  if (!temp50Turn && histMB >= 50) temp50Turn = t;
}
console.log({
  heldHrs: +heldHrs.toFixed(2), heldAt8h: held8h,
  cf1MiBBreakTurn: cfTurn, temporal2MBBreakTurn: temp2Turn,
  temporal50MBBreakTurn: temp50Turn,
  turn40InlineHistoryMB: +histMB.toFixed(2),
});
```

Verify the default overnight batch and 40-turn browser/coding agent locally:

```sh
node durable-agent-sim.mjs 500 16 0.15 4 52 250
# -> heldHrs: 20.93, heldAt8h: 198, cf1MiBBreakTurn: 15,
#    temporal2MBBreakTurn: 36, temporal50MBBreakTurn: 40,
#    turn40InlineHistoryMB: 51.11
```

Before promoting an agent workflow to production, run a two-step replay verification in CI: (1) kill a worker process (`SIGKILL`) mid-tool-call against a staging stub API that tracks received `Idempotency-Key` headers and assert exactly one mutation occurred; (2) export a completed production workflow history JSON and execute your new branch through Temporal's `Worker.runReplayHistory()` (or Restate/DBOS replay tests) to catch `NonDeterministicError` before any user hits it.

## When a durable execution engine is the wrong architecture

Do not drop Temporal or Restate in front of every LLM endpoint by default. Three clear boundaries reverse the recommendation:

- **Synchronous, read-only 1–3 step agents finishing under 30 seconds:** A customer-facing RAG query or document summarizer with zero external writes and no human waits gains nothing from event-sourced replay. Adding workflow determinism rules, serialization constraints, and a separate cluster only slows iteration; plain stateless HTTP handlers with bounded exponential backoff retries are simpler and faster.
- **High-throughput fire-and-forget batch inference with no cross-step state:** If `100,000` independent documents each need one single LLM extraction call written idempotently to Postgres, a provider Batch API or plain partitioned queue avoids journaling overhead entirely.
- **Single-developer local coding sessions:** A developer sitting at a terminal running an interactive coding loop does not need distributed cluster failover; checkpointing progress to git branches and a workspace plan file (covered in [Building Multi-Step Workflows](/guides/advanced/building-multi-step-workflows)) is strictly lighter.

Reach for durable execution the day your agent crosses one of three thresholds: multi-minute autonomous trajectories where losing progress wastes real token spend, irreversible external tool mutations that must never double-fire on retry, or [human-in-the-loop approval gates](/guides/workflow/human-in-the-loop-ai-workflows) that pause for hours or days without stalling the rest of your queue.
