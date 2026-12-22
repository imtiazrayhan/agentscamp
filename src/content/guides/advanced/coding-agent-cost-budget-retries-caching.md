---
title: "How to Budget a Coding Agent Task: Context Replays, Cache Writes, Retries, and Gateway Fees"
seoTitle: "Coding Agent Cost Budget: Cache Writes, Retries & Gateway Fees"
description: "Turn-by-turn coding-agent cost math on Claude Sonnet 5.6: why 0% cache hits cost 25% more than caching off, pinned breakpoints, 1h TTL break-even, and retries."
seoDescription: "Model coding-agent task cost turn by turn: cache-write penalties on TTL expiry, pinned-breakpoint bugs, 5m vs 1h TTL break-even, retries, and BYOK fees."
author: "AgentsCamp"
date: 2026-12-22
reviewed: 2026-12-22
depth: "cornerstone"
color: "green"
topics: ["ai-agents-systems", "mlops-ai-infra", "llm-app-dev"]
audience: ["developers", "ai-engineers", "devops"]
tags: ["coding-agents", "prompt-caching", "cost-optimization", "cline", "kilo-code", "retries"]
keywords: ["coding agent cost budget", "prompt cache write penalty", "cline prompt caching bug", "5m vs 1h cache ttl break even", "ai coding agent retry cost", "byok vs gateway fee"]
summary: "Model a coding-agent task turn by turn instead of multiplying raw token totals. On Claude Sonnet 5.6 at December 2026 list rates ($2/$10 per MTok), an illustrative 16-turn task costs $0.5036 with a warm 5-minute cache—but $2.4620 when cache_control stays on and every turn misses (25% more input spend than turning caching off at $2.0080). Two mid-task pauses flip the choice to a 1-hour TTL."
keyTakeaways:
  - "Keeping cache_control enabled while every turn misses the cache bills each full prompt at Anthropic's 1.25x five-minute write rate ($2.50/MTok on Claude Sonnet 5.6), not the $2.00/MTok base rate—costing 25.0% more on input than disabling caching outright."
  - "In an illustrative 16-turn coding-agent task (18,000-token prefix, 3,500 new input tokens and 1,200 output tokens per turn, 40 tasks/month), a warm 5-minute cache models to $0.5036/task ($20.14/mo), whereas caching off costs $2.0080/task ($80.32/mo) and full 5-minute write misses cost $2.4620/task ($98.48/mo)."
  - "A breakpoint stuck on the static prefix—the failure pattern reported in Cline issues #13738 and #15307—cuts the cache-read share from 89.9% down to 29.7% in the same 16-turn model and triples cost per task to $1.5040 ($60.16/mo)."
  - "On this 16-turn shape, a 5-minute TTL ($0.5036 warm) and a 1-hour TTL ($0.6416 warm) nearly tie after one mid-task expiry at turn 9 ($0.6342 vs $0.6416), and the 1-hour TTL wins by 14.8% once a task hits two pauses (turns 6 and 11: $0.7534 vs $0.6416)."
  - "Un-truncated tool output, always-on thinking, and retries amplify costs faster than token list prices: tripling output to 3,600 tokens/turn doubles the warm task bill to $1.0028, and dumping 12,000 raw log tokens per turn pushes a broken cache to $5.3520/task ($214.08/mo)."
  - "Direct BYOK incurs 0% gateway markup on both Cline and Kilo Code; as of December 2026, Kilo's documentation notes it is not currently charging its historical 5% payment-processing fee, though modeling a 5% fee shows how credit surcharges scale ($21.15/mo vs $20.14/mo at 40 baseline tasks)."
faq:
  - q: "Why does a 0% cache hit rate cost more than turning prompt caching off on Claude?"
    a: "When caching is truly off (no cache_control field sent), Anthropic bills every input token at the base rate ($2.00/MTok on Claude Sonnet 5.6 as of December 2026). When cache_control stays enabled but every turn misses—due to 5-minute TTL expiration, mid-session model switching, or a byte-0 prefix change—Anthropic writes the full prompt to the cache at 1.25x base input ($2.50/MTok for 5-minute TTL) or 2.0x ($4.00/MTok for 1-hour TTL). On a 908,000-input-token 16-turn task, that turns $1.8160 of input into $2.2700."
  - q: "Why can't I estimate coding-agent cost with a single flat cache-hit percentage?"
    a: "A single aggregate hit rate usually hides two billing distinctions: whether uncached tokens were charged at the base input rate (1.0x) or a cache-write multiplier (1.25x or 2.0x), and how quadratic prompt growth shifts the cost of a mid-task miss. Missing the cache on turn 2 wastes 21,500 prior tokens in our 16-turn model; missing on turn 13 wastes 73,200 prior tokens—3.4x as much on a single request."
  - q: "When should a coding agent switch from a 5-minute TTL to a 1-hour TTL on Claude?"
    a: "Switch when slow test suites, human-in-the-loop approvals, or review pauses routinely push elapsed time—measured from the start of the previous request, not when streaming ended—past 5 minutes. In our illustrative 16-turn Sonnet 5.6 task, one expiry at turn 9 puts 5m ($0.6342) and 1h ($0.6416) almost level; two expiries (turns 6 and 11) make 1h cheaper ($0.6416 vs $0.7534)."
  - q: "How do I tell whether a coding agent harness has a pinned cache breakpoint?"
    a: "Inspect the API usage object across consecutive tool turns. On Anthropic, total input equals input_tokens + cache_creation_input_tokens + cache_read_input_tokens. If cache_read_input_tokens stays flat around your initial system-prompt size while input_tokens climbs linearly with every file read and tool output, the rolling breakpoint is not advancing past message zero."
  - q: "Does Kilo Gateway currently add a 5% fee on top of Claude API token prices?"
    a: "No token markup applies, and as of December 2026 Kilo's billing documentation states it is not currently charging a payment-processing fee on credit purchases, automatic top-ups, or Kilo Pass—though a 5% processing fee applied historically. Bringing your own provider key (BYOK) always records $0 on Kilo's side and bills you directly from Anthropic, OpenAI, or your chosen provider."
sources:
  - title: "Prompt caching"
    url: "https://platform.claude.com/docs/en/build-with-claude/prompt-caching"
    publisher: "Anthropic"
  - title: "Claude API Pricing"
    url: "https://platform.claude.com/docs/en/about-claude/pricing"
    publisher: "Anthropic"
  - title: "Claude Pricing (Individual Plans)"
    url: "https://claude.com/pricing"
    publisher: "Anthropic"
  - title: "Cache diagnostics"
    url: "https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics"
    publisher: "Anthropic"
  - title: "Claude Sonnet 5.6 Migration Guide"
    url: "https://platform.claude.com/docs/en/models/sonnet-5-6/migration-guide"
    publisher: "Anthropic"
  - title: "Manage costs effectively"
    url: "https://code.claude.com/docs/en/costs"
    publisher: "Anthropic"
  - title: "Prompt caching"
    url: "https://developers.openai.com/api/docs/guides/prompt-caching"
    publisher: "OpenAI"
  - title: "Gemini API release notes"
    url: "https://ai.google.dev/gemini-api/docs/release-notes"
    publisher: "Google"
  - title: "Gemini API context caching"
    url: "https://ai.google.dev/gemini-api/docs/caching"
    publisher: "Google"
  - title: "Cline issue #13738: Malfunction of prompt caching"
    url: "https://github.com/cline/cline/issues/13738"
    publisher: "GitHub (cline/cline)"
  - title: "Cline issue #15307: Broken Anthropic prompt caching on tool calls in v4.1.25"
    url: "https://github.com/cline/cline/issues/15307"
    publisher: "GitHub (cline/cline)"
  - title: "Kilo pricing"
    url: "https://kilo.ai/pricing"
    publisher: "Kilo Code"
  - title: "Cline is joining Replit"
    url: "https://docs.cline.bot/joining-replit"
    publisher: "Cline"
  - title: "Replit Acquires Cline to Accelerate Enterprise AI Software Development"
    url: "https://replit.com/news/replit-acquires-cline"
    publisher: "Replit"
  - title: "Context Engineering for AI Agents: Lessons from Building Manus"
    url: "https://manus.im/blog/Context-Engineering-for-AI-Agents-Lessons-from-Building-Manus"
    publisher: "Manus AI"
related: ["guide:prompt-caching-kv-cache-agent-loops", "guide:cline-vs-kilo-code-vs-roo-code", "guide:llm-api-pricing-2026", "guide:llm-cost-latency-engineering", "guide:claude-subscription-vs-api-in-ci", "tool:cline", "tool:kilo-code", "glossary:prompt-caching"]
---

Headline per-token rates will underestimate a coding-agent invoice—and naive "0% cache hit" spreadsheets usually understate the worst failure mode too. **Model every coding-agent task turn by turn, separating base input tokens, cache-write tokens, cache-read tokens, output tokens, and retry attempts.** When a harness leaves Anthropic's `cache_control` enabled while every turn misses the cache, it does not fall back to the base input price: it pays a fresh cache-write surcharge on the entire accumulated prompt on every single turn.

This guide is built for engineers configuring [Cline](/tools/cline), [Kilo Code](/tools/kilo-code), or a custom agent loop on metered API keys and trying to answer a concrete budgeting question before turning a team loose: what will a typical multi-file task actually cost, which failure multiplies it fastest, and when does paying extra for a longer cache TTL or tighter retry cap save money?

In our illustrative turn-by-turn Claude Sonnet 5.6 model at December 2026 published list rates (16 turns, 18,000-token static prefix, 3,500 new input tokens and 1,200 output tokens per turn, 40 tasks per month, direct BYOK with zero markup), a healthy rolling five-minute cache calculates to $0.5036/task, $20.14/mo, 89.9% cache read (5m TTL warm). Leaving cache control enabled while every turn misses the cache—forcing a fresh 5-minute write each turn—jumps the exact same task to $2.4620/task, $98.48/mo, 0.0% cache read (5m write every turn), which is 22.6% more expensive overall (and 25.0% higher on input alone) than disabling caching completely.

These deterministic calculations model December 2026 Anthropic API list prices under stated turn, token, and cache-state assumptions and cannot establish live coding-agent success rates, harness-specific token overheads, or actual production invoices. For cross-provider KV-cache internals and byte-level invalidation rules, pair this budgeting guide with [Prompt Caching and KV-Cache Engineering in Multi-Turn Agent Loops](/guides/advanced/prompt-caching-kv-cache-agent-loops).

## What a 16-turn coding-agent task actually costs

Multi-turn coding agents spend far more tokens re-reading their own history than generating code. In production traces documented by [Manus AI](https://manus.im/blog/Context-Engineering-for-AI-Agents-Lessons-from-Building-Manus), autonomous tool-calling loops average roughly a 100:1 input-to-output ratio across dozens of steps because each request resends the system prompt, tool schemas, prior assistant messages, and tool results before emitting a short next action.

To turn that dynamic into an inspectable budget, suppose a developer runs a 16-turn multi-file repository task on **Claude Sonnet 5.6** (`claude-sonnet-5-6`) using December 2026 published rates from [Anthropic's pricing documentation](https://platform.claude.com/docs/en/about-claude/pricing):

- **Base input (no `cache_control`):** `$2.00 / MTok`
- **5-minute cache write (`1.25×` base input):** `$2.50 / MTok`
- **1-hour cache write (`2.0×` base input):** `$4.00 / MTok`
- **Cache read / hit (`0.05×` base input):** `$0.10 / MTok`
- **Output (includes always-on adaptive thinking):** `$10.00 / MTok`
- **Minimum cacheable prefix:** `512` tokens

Set the illustrative task shape so every input number is transparent:

- **Static prefix (`P`):** `18,000` tokens (system prompt, tool JSON schemas, and repo rules such as `AGENTS.md`). Note that [Anthropic's Sonnet 5.6 launch and migration guidance](https://platform.claude.com/docs/en/models/sonnet-5-6/migration-guide) highlights that Sonnet 5.6 pulls more tools into context and runs roughly 10% higher at default effort than Sonnet 5.5 despite identical list token prices; verify your actual prefix length in API usage logs rather than assuming it stays small.
- **New appended input per turn (`Δ`):** `3,500` tokens (file reads, git diffs, grep hits, or trimmed test output).
- **Assistant output per turn (`O`):** `1,200` tokens (always-on adaptive thinking blocks plus tool arguments and visible reply text).
- **Task cadence:** `40` tasks per month (roughly two multi-file tasks per working day for one engineer).

Because each turn re-sends the previous turn's entire prompt *plus* the previous assistant output *plus* the new tool payload, prompt length grows linearly at `Δ + O = 4,700` tokens per step: turn 1 sends `21,500` input tokens, turn 9 sends `59,100`, and turn 16 sends `92,000`. Cumulative input across the 16 requests hits **`908,000` tokens** (`16 × (21,500 + 92,000) / 2`), paired with only **`19,200` output tokens** (`$0.1920`). That is a 47:1 input-to-output ratio even before long raw build logs enter the picture.

*Table 1: Illustrative 16-turn Claude Sonnet 5.6 task across seven cache states (`908,000` cumulative input tokens, `19,200` output tokens, `40` tasks/month, `0%` gateway fee). Rates verified against [Claude API Pricing](https://platform.claude.com/docs/en/about-claude/pricing), December 2026.*

| Cache state | Read | Task | 40/mo | Ratio |
| --- | ---: | ---: | ---: | ---: |
| 5m warm | 89.9% | $0.5036 | $20.14 | 1.00× |
| 5m, 1 miss (t9) | 83.9% | $0.6342 | $25.37 | 1.26× |
| 1h warm | 89.9% | $0.6416 | $25.66 | 1.27× |
| 5m, 2 miss (t6,11) | 78.4% | $0.7534 | $30.14 | 1.50× |
| 5m pinned prefix | 29.7% | $1.5040 | $60.16 | 2.99× |
| Caching off | 0.0% | $2.0080 | $80.32 | 3.99× |
| 5m miss all turns | 0.0% | $2.4620 | $98.48 | 4.89× |

One detail in the warm `5m TTL` row surprises teams used to ignoring cache-write surcharges: on a growing 16-turn session where `92,000` cumulative tokens must be written at `$2.50/MTok` (`$0.2300`), `816,000` tokens are read at `$0.10/MTok` (`$0.0816`), and `19,200` output tokens bill at `$10.00/MTok` (`$0.1920`), **cache writes (`45.7%`) actually outweigh output tokens (`38.1%`)**, while cached reads are only `16.2%` of the bill. That flips the rule of thumb from [LLM API Pricing in 2026](/guides/advanced/llm-api-pricing-2026): on steady-state fixed-prefix workloads output dominates, whereas on short, rapidly expanding coding loops newly appended cache writes sit right beside output as a top line item.

## Why a 0% cache hit costs more than turning caching off

A widespread spreadsheet mistake collapses every `0%` cache-hit scenario onto the base input rate (`$2.00/MTok`), silently pretending the harness stopped sending `cache_control`. Anthropic's [prompt caching documentation](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) specifies a different mechanism:

1. **Caching genuinely disabled (no `cache_control` sent):** Every input token bills at the base rate (`$2.00/MTok`). On `908,000` input tokens plus `19,200` output tokens, the task costs `$1.8160 + $0.1920 = $2.0080` (`$80.32/mo`).
2. **Caching enabled, but every turn misses (`cache_control` still sent):** When a 5-minute TTL expires before the next turn starts, when a harness switches models mid-session, or when a timestamp mutates byte zero on every request, Anthropic still executes the cache write. All `908,000` input tokens bill as `cache_creation_input_tokens` at `1.25×` base input (`$2.50/MTok`), raising input spend to `$2.2700` and total cost to **`$2.4620/task` (`$98.48/mo`)**—an extra **`$0.4540/task` (`+$18.16/mo`, `+25.0%` on input)** over omitting `cache_control` altogether.

The same structural risk now affects newer OpenAI models too. As [OpenAI's prompt caching documentation](https://developers.openai.com/api/docs/guides/prompt-caching) notes, starting with GPT-5.6 OpenAI introduced paid cache writes (`1.25×` base input) alongside explicit breakpoints (`prompt_cache_breakpoint`), replacing the free implicit-only writes of older generations. Whenever a provider charges more than `1.0×` to write a cache entry, a `0%` hit rate caused by invalidation or TTL churn is strictly worse than turning caching off.

This math also fixes a blind spot in cost calculators that accept a single `hitRate = 0.0` parameter: the rate on the non-hit tokens depends on *why* they missed. If you removed `cache_control`, use `1.0×`. If your harness still writes breakpoints and misses because of TTL expiration, model switching, or prefix drift, use `1.25×` (for 5-minute TTL) or `2.0×` (for 1-hour TTL). If the prefix itself fell below the model's `512`-token minimum floor on Sonnet 5.6, Anthropic silently skips caching and bills `1.0×`.

## When a pinned breakpoint silently bills your entire tool loop

Total cache failure (`0%` hits) usually screams out on a billing dashboard. A quieter failure hides behind a reassuring-looking `25%–35%` cache-read rate while quietly tripling your bill: **a breakpoint pinned to the static prefix that never advances past message zero**.

Public bug reports on [Cline](https://github.com/cline/cline/issues/13738) document this exact failure shape. In issue `#13738` (Amazon Bedrock prompt caching) and the later issue [`#15307`](https://github.com/cline/cline/issues/15307) (Anthropic prompt caching on tool calls in Cline `v4.1.25`'s "Next" engine), reporters described a harness pattern where cache breakpoints attached to `user` messages instead of advancing across `tool` result blocks during multi-step agent loops. The static system prompt stays cached, so dashboards still show nonzero cache reads—yet every file read, grep result, and assistant turn accumulated *after* the pinned marker pays full uncached input rates on every subsequent step.

Look at what that does inside our exact 16-turn Claude Sonnet 5.6 task model:

- Turn 1 writes the `18,000`-token static prefix at `$2.50/MTok` (`$0.0450`) and bills the first `3,500`-token user turn at `$2.00/MTok` (`$0.0070`).
- Turns 2 through 16 read the same `18,000`-token static prefix (`270,000` tokens total, `$0.0270` at `$0.10/MTok`) and bill `616,500` uncached tail tokens (`$1.2330`). Combined with turn 1's `3,500` uncached tokens (`$0.0070`), total uncached input reaches `620,000` tokens (`$1.2400`).
- Output adds `$0.1920`.
- Total cost lands at **`$1.5040/task` (`$60.16/mo`)**, with a **`29.7%`** cache-read share—**`2.99×` the cost of a rolling breakpoint (`$0.5036/task`)**.

Notice the operational lesson: **do not treat a nonzero cache hit rate as proof that caching works.** On Anthropic's Messages API, [prompt caching usage fields](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) separate uncached tail (`input_tokens`), writes (`cache_creation_input_tokens`), and reads (`cache_read_input_tokens`). Always sum all three for the denominator:

```text
total_in = input_tokens
         + cache_creation_input_tokens
         + cache_read_input_tokens
hit_rate = cache_read_input_tokens / total_in
```

If `cache_read_input_tokens` stays pinned near a single constant number from turn 2 to turn 16 while `input_tokens` grows every step, your rolling breakpoint is broken—even when `hit_rate` reads `30%`. Anthropic's [Cache diagnostics](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) endpoint can also pinpoint `tools_changed`, `system_changed`, `messages_changed`, or `model_changed` between consecutive message IDs without exposing prompt contents.

## Choosing between 5-minute and 1-hour cache TTLs

Every mid-task expiry does not cost the same amount because the prompt grows quadratically. On turn `t`, a cache miss re-writes the *entire* prior prompt `I_{t-1}` at `$2.50/MTok` instead of reading it at `$0.10/MTok`—a net penalty of **`$2.40/MTok`**.

In our 16-turn model (`Δ + O = 4,700` tokens/turn):

- Missing on **turn 5** re-writes `I_4 = 35,600` tokens: net penalty **`$0.0854`**.
- A **turn 9** miss re-writes `I_8 = 54,400` tokens: net penalty **`$0.1306`**.
- Pausing past 5 minutes at **turn 13** re-writes `I_12 = 73,200` tokens: net penalty **`$0.1757`**.

Remember the timing rule in [Anthropic's prompt caching documentation](https://platform.claude.com/docs/en/build-with-claude/prompt-caching): **the 5-minute TTL clock begins at request start, not when streaming finishes.** If a reasoning-heavy turn takes 90 seconds to stream and your developer pauses 4 minutes to inspect a diff or wait on a test suite, 5.5 minutes have elapsed and the next turn misses.

That makes the `5m` vs. `1h` decision a clean break-even calculation. On Sonnet 5.6, upgrading every cache write from `1.25×` (`$2.50/MTok`) to `2.0×` (`$4.00/MTok`) adds `$1.50/MTok` across the `92,000` written tokens in a warm 16-turn task—an upfront premium of **`$0.1380/task`** (`$0.6416` vs. `$0.5036`).

*Table 2: Break-even between 5-minute TTL (with mid-task pauses) and 1-hour TTL on the same 16-turn Claude Sonnet 5.6 task (`40` tasks/month, `0%` gateway fee).*

| Scenario | Task | 40/mo | Better TTL |
| --- | ---: | ---: | --- |
| 5m, 0 misses | $0.5036 | $20.14 | 5m (-$0.1380) |
| 5m, 1 miss (t9) | $0.6342 | $25.37 | 5m (-$0.0074) |
| 1h, 0 misses | $0.6416 | $25.66 | 1h baseline |
| 5m, 2 miss (t6,11) | $0.7534 | $30.14 | 1h (-$0.1118) |
| 1h, 1 miss (t9) | $0.8538 | $34.15 | Fix prefix |
| 5m, 3 miss (5,9,13) | $0.8953 | $35.81 | 1h (-$0.2537) |

The crossover happens right around **one late pause or two normal pauses**. If your agent loops continuously in CI or inside a fast test harness where turns always stay under 5 minutes from request start, stick with `5m`. Once human-in-the-loop reviews, long builds, or flaky network delays cause two pauses per task, `1h` cuts spend by **`14.8%`** (`$4.47/mo` unrounded across 40 tasks) and by **`28.3%`** at three pauses.

Watch one counterexample: **`1h` only protects you from idle time, not from prefix mutations or mid-session model switches.** A single prefix invalidation on turn 9 while staying on Sonnet 5.6 inside a `1h` session forces a `$4.00/MTok` re-write on `54,400` tokens (`$0.8538/task`, `$34.15/mo`)—worse than the `5m` single-miss case (`$0.6342/task`). Actually switching from Sonnet 5.6 to Opus 5.6 at turn 9 costs even more, because turns 9–16 also move to Opus 5.6's `$4/$20` tier (`$8.00/MTok` 1h write, `$0.20/MTok` read, `$20.00/MTok` output), pushing the task to **`$1.3690/task` (`$54.76/mo`)** under a `1h` TTL (or **`$1.0114/task`**, `$40.46/mo`, under a `5m` TTL). Freeze the model ID inside a session, or isolate planning/research steps into separate subagent calls.

## How retries, thinking tokens, and raw logs compound the bill

A budget built around one clean pass with concise diffs breaks the moment real engineering friction enters the loop. Three multipliers routinely double or quintuple a task bill without changing a single line of the vendor price sheet:

*Table 3: Sensitivity checks against the `$0.5036/task` (`$20.14/mo`) warm 5-minute Claude Sonnet 5.6 baseline (`40` tasks/month).*

| Change | Task | 40/mo | Ratio |
| --- | ---: | ---: | ---: |
| Baseline (5m warm) | $0.5036 | $20.14 | 1.00× |
| 5% gateway fee | $0.5288 | $21.15 | 1.05× |
| 3× out (3,600/t) | $1.0028 | $40.11 | 1.99× |
| 2 tries (50% pass) | $1.0072 | $40.29 | 2.00× |
| Opus 5.6 ($4/$20) | $1.0072 | $40.29 | 2.00× |
| 12K logs (5m warm) | $0.9456 | $37.82 | 1.88× |
| Caching off, 12K | $4.3200 | $172.80 | 8.58× |
| Miss all, 12K logs | $5.3520 | $214.08 | 10.63× |
| 2 tries + 5m miss | $4.9240 | $196.96 | 9.78× |

Read those three multipliers closely before picking a model tier:

1. **Retries (`attemptsPerTask = 1 / p`).** If a task passes verification on the first attempt with probability `p = 0.50`, expected full attempts average `2.0` (`1 / 0.50`), doubling `$0.5036` to **`$1.0072/task` (`$40.29/mo`)**. (Independent retries are modeled conservatively as cold-starting turn 1; if attempt 2 reuses the exact same static prefix within 5 minutes, you save one `18,000`-token prefix write—about `$0.0432` per retry—so the full-attempt bound remains realistic.) Notice what happens if a retry loop also triggers cache misses: two full `5m_expired` attempts reach **`$4.9240/task` (`$196.96/mo`)**, nearly **double** [Claude Max](https://claude.com/pricing) (`$100/month`, 5× Pro usage plus `$100` in API credits) and nearly matching a full month of **Claude Ultra** (`$200/month`, formerly Max 20×, with `$200` in API credits) on a single developer's workload.
2. **Always-on thinking and output verbosity.** On [Claude Sonnet 5.6](https://platform.claude.com/docs/en/models/sonnet-5-6/migration-guide), adaptive thinking cannot be turned off—sending legacy `thinking.type` values `"disabled"` or `"between_tools"` returns an HTTP `400` error (`invalid_request_error`)—and thinking tokens count toward output billing and append into subsequent turns if preserved. Tripling output from `1,200` to `3,600` tokens per turn pushes the warm task from `$0.5036` to **`$1.0028/task` (`$40.11/mo`)**, because the extra `2,400` tokens per step bill at `$10.00/MTok` *and* inflate prompt size from `92,000` to `128,000` tokens by turn 16. Lowering `effort` to `low` for mechanical edits cuts that cost directly.
3. **Un-truncated tool output bloat.** Dumping `12,000` tokens of raw compiler errors, test traces, or lockfiles per turn sends `2,064,000` cumulative input tokens across 16 turns. Even with a healthy 5-minute cache (`89.0%` read share), the task nearly doubles to **`$0.9456/task` (`$37.82/mo`)**. If the cache simultaneously breaks and re-writes on every turn, cost explodes to **`$5.3520/task` (`$214.08/mo`)**—**`10.63×`** the clean baseline.

Compare those swings with list-price optimization: switching from Opus 5.6 (`$4/$20`, `$1.0072/task`) down to Sonnet 5.6 (`$2/$10`, `$0.5036/task`) saves `2×`. Fixing a broken cache (`$2.4620` → `$0.5036`) saves **`4.89×`**, and truncating raw tool logs before they enter history cuts a bad failure mode by another **`5.66×`**.

## Where Cline, Kilo Code, and gateway billing change the invoice

Token math runs identically underneath any harness hitting the same Anthropic model, so compare coding agents on two operational questions instead of marketing copy: **does the harness keep prompt caching healthy across tool calls, and does the billing wrapper add a surcharge?**

- **Direct BYOK (0% markup on both Cline and Kilo Code):** According to [Kilo Code's pricing page](https://kilo.ai/pricing), routing through your own provider API key costs `$0` on Kilo's side and bills you strictly by your upstream provider with zero token markup. Cline likewise lets you supply personal Anthropic, OpenAI, or Bedrock keys with zero markup.
- **Kilo Gateway credit fees (verify current terms before modeling):** Older comparison threads—including historical snapshots—reference a `5%` credit-purchase processing fee on Kilo Gateway top-ups and Kilo Pass checkouts. As of December 2026, Kilo's billing documentation states it is **not currently charging** a payment-processing fee on credit purchases, auto top-ups, or Kilo Pass (`$1` purchased funds `$1` of usage, with no markup on upstream token rates). Even so, `gatewayFeePct: 0.05` stays in our calculator as a sensitivity check for third-party gateways or future fee changes: `5%` adds `$0.0252/task` (`$1.01/mo` on our 40-task baseline, or `$10/mo` on `$200/mo` of spend).
- **ClinePass and Cline hosted credits (closing January 15, 2027):** [Replit acquired Cline on December 16, 2026](https://replit.com/news/replit-acquires-cline). Per Cline's [transition notice](https://docs.cline.bot/joining-replit), new account sign-ups, new ClinePass (`$9.99/month`) subscriptions, credit top-ups, and auto-renewals closed immediately on December 16, 2026; existing ClinePass subscriptions and hosted credits stop working on **January 15, 2027**, and hosted account data is scheduled for deletion by **February 12, 2027**. The core Cline VS Code extension, CLI, and desktop app remain open source under Apache 2.0, so new users must configure BYOK keys, local models (Ollama or LM Studio), or alternative providers such as OpenRouter or Kilo Gateway. For frontier Claude coding spend, compare BYOK API totals against Anthropic's own plans in [Claude Subscription vs API in CI](/guides/advanced/claude-subscription-vs-api-in-ci) or check [Anthropic's Claude Code cost guide](https://code.claude.com/docs/en/costs), which notes enterprise interactive developer usage averages roughly `$13` per active day.
- **Harness-level cache bugs matter more than a 5% gateway fee:** A `5%` credit fee adds `$1.01/mo` on our `$20.14/mo` baseline. A pinned-breakpoint bug like the one reported in [Cline `#13738`](https://github.com/cline/cline/issues/13738) / [`#15307`](https://github.com/cline/cline/issues/15307) adds **`$40.02/mo`** (`$60.16` vs. `$20.14`) on the exact same workload—**nearly 40× larger** than a 5% fee. Check your extension version's Anthropic `cache_control` trace on real tool calls before tuning subscriptions.

For the broader extension trade-offs (VS Code subagents, Agent Manager worktrees, and Roo Code migration), see [Cline vs Kilo Code vs Roo Code](/guides/comparisons/cline-vs-kilo-code-vs-roo-code).

## Reproduce the turn-by-turn calculation locally

Save the zero-dependency script below as `experiment.mjs` and run it in Node.js (verified offline on Node `v26.14.0`, zero packages, zero network calls). Pass any JSON workload as a single argument—adjusting `turns`, `prefixTokens`, `deltaTokensPerTurn`, `outputTokensPerTurn`, `cacheMode` (`off`, `5m_warm`, `5m_expired`, `5m_pinned`, `1h_warm`), `expiryTurns`, `attemptsPerTask`, or `gatewayFeePct`.

```js
const cfg = JSON.parse(process.argv[2]);
const {
  turns, prefixTokens: P, deltaTokensPerTurn: D,
  outputTokensPerTurn: O, cacheMode: mode = "5m_warm",
  inputRate = 2.0, outputRate = 10.0,
  write5mMult = 1.25, write1hMult = 2.0, readMult = 0.05,
  minCacheTokens = 512, tasksPerMonth = 40,
  attemptsPerTask = 1, gatewayFeePct = 0,
  expiryTurns = [], expiryEveryTurns = 0,
} = cfg;

const misses = new Set(expiryTurns.map(Number));
const wMult = mode === "1h_warm" ? write1hMult : write5mMult;
const wRate = inputRate * wMult;
const rRate = inputRate * readMult;

let uSum = 0, wSum = 0, rSum = 0, cost = 0, prev = 0;
let warm = false, warmPin = false;

for (let t = 1; t <= turns; t += 1) {
  const prompt = t === 1 ? P + D : prev + O + D;
  const pMiss = expiryEveryTurns > 0 && t > 1
    && (t - 1) % expiryEveryTurns === 0;
  const miss = misses.has(t) || pMiss;
  let u = 0, w = 0, r = 0;

  if (mode === "off" || prompt < minCacheTokens) {
    u = prompt; warm = false; warmPin = false;
  } else if (mode === "5m_expired") {
    w = prompt; warm = false;
  } else if (mode === "5m_pinned") {
    if (P < minCacheTokens) u = prompt;
    else if (!warmPin || miss) {
      w = P; u = prompt - P; warmPin = true;
    } else { r = P; u = prompt - P; }
  } else if (!warm || miss) {
    w = prompt; warm = true;
  } else { r = prev; w = prompt - prev; }

  cost += (u / 1e6) * inputRate + (w / 1e6) * wRate
    + (r / 1e6) * rRate + (O / 1e6) * outputRate;
  uSum += u; wSum += w; rSum += r; prev = prompt;
}

const totalIn = uSum + wSum + rSum;
const pct = totalIn ? (rSum / totalIn) * 100 : 0;
const perTask = cost * attemptsPerTask * (1 + gatewayFeePct);
const monthly = perTask * tasksPerMonth;
const label =
  mode === "off" ? "caching off"
  : mode === "5m_expired" ? "5m write every turn"
  : mode === "5m_pinned" ? "pinned prefix only"
  : mode === "1h_warm" ? "1h TTL warm"
  : misses.size || expiryEveryTurns > 0
    ? "5m TTL with expiry" : "5m TTL warm";

console.log(
  `$${perTask.toFixed(4)}/task, $${monthly.toFixed(2)}/mo, ` +
  `${pct.toFixed(1)}% cache read (${label})`,
);
```

Verify both the baseline and failure cases from your terminal:

```sh
# Baseline: warm 5m TTL
node experiment.mjs '{"turns":16,"prefixTokens":18000,
"deltaTokensPerTurn":3500,"outputTokensPerTurn":1200,
"cacheMode":"5m_warm","tasksPerMonth":40}'
# -> $0.5036/task, $20.14/mo, 89.9% cache read (5m TTL warm)

# Counterexample: cache_control on, miss every turn
node experiment.mjs '{"turns":16,"prefixTokens":18000,
"deltaTokensPerTurn":3500,"outputTokensPerTurn":1200,
"cacheMode":"5m_expired","tasksPerMonth":40}'
# -> $2.4620/task, $98.48/mo, 0.0% cache read
#    (5m write every turn)
```

*(Join the command lines into one line when pasting into your shell. The full script also accepts `inputRate`/`outputRate` overrides for Opus 5.6 at `$4.00/$20.00` or custom Haiku/Sonnet tiers.)*

What this automated check cannot tell you is how often your *own* repository tasks hit a 5-minute pause, how many turns a specific model takes to converge on a passing patch, or whether your IDE extension places `cache_control` properly across tool calls. Pull one week of API usage logs (`input_tokens`, `cache_creation_input_tokens`, `cache_read_input_tokens`, and `output_tokens`) per task to replace the illustrative inputs with your real distributions.

## Cost controls and recovery steps when a task blows its budget

Run these five checks in order whenever a coding-agent task exceeds roughly `2×` your modeled warm baseline:

1. **Check the three-field Anthropic denominator first.** Inspect a single task trace across turns 1–10. If `cache_read_input_tokens` equals `0` while `cache_creation_input_tokens` matches the full prompt length on every turn, stop immediately: you are paying `$2.50/MTok` on every step instead of `$0.10/MTok` (or even `$2.00/MTok`). Fix the prefix mutation, disable mid-session model switching, or temporarily remove `cache_control` until the harness bug is fixed so you stop paying the extra 25% write surcharge.
2. **Look for a flat `cache_read_input_tokens` ceiling.** If reads freeze around `15K–25K` tokens while `input_tokens` climbs linearly across tool outputs, your harness breakpoint is pinned behind tool results. Upgrade the extension or switch provider route (for example, test whether a gateway wrapper advances breakpoints correctly) and verify turn 4 reads turn 3's full prefix.
3. **Check inter-request start times, not idle pauses.** Log the gap between consecutive request start times (`start[t] - start[t-1]`). Whenever that gap regularly crosses 300 seconds because of slow thinking, builds, or human approval, switch eligible loops to `ttl: "1h"`—*or* batch autonomous steps without pausing for interactive confirmation mid-loop.
4. **Truncate tool outputs *before* first insertion.** Never trim old tool results retroactively out of message history; on Anthropic Sonnet 5.6, mutating earlier messages alongside preserved thinking blocks triggers a `400` validation error (`"Invalid signature in thinking block. The block is bound to a different conversation"`) and breaks prefix caching. Cap shell logs, stack traces, and large file reads on entry (for example, head/tail plus file path so the agent can inspect specific line ranges on demand).
5. **Enforce a hard retry and spend ceiling per task.** Cap autonomous retries at `1–2` attempts and set an explicit turn/USD stop condition (plus a workspace-level spend cap at the API provider). When a task fails twice with unchanged test output, pause and re-scope the task manually rather than letting a `12K`-delta loop compound quadratic replays.

## When these numbers stop deciding your tool choice

This cost model should change your **harness settings and cache policy**, not automatically force a cheaper model or tool. Four real conditions reverse its recommendations:

- **One-shot or 2-turn tasks with no repeated prefix:** On a single-request PR summary or 2-turn quick edit, the `1.25×` write surcharge barely pays back—and if a cached prefix is never re-read, writing it costs **25% more** than leaving `cache_control` off. Leave short stateless calls uncached (or below the floor).
- **Higher first-pass success rate on a pricier model:** A `$1.0072/task` Opus 5.6 run that solves the task on attempt 1 (`1.0×` = `$1.0072`) ties a `$0.5036/task` Sonnet 5.6 run that needs two full attempts (`2.0×` = `$1.0072`)—and **beats** a cheaper model that takes three attempts (`$1.5108`). Compare **cost per merged patch**, not cost per turn.
- **Local inference and alternative open-weight providers (not new ClinePass sign-ups):** If your repository tasks work reliably on local Ollama/LM Studio inference or alternative open-weight API providers, metered per-token Anthropic caching economics stop driving your bill; quota walls, hardware latency, and patch quality take over. Do not budget a new team on ClinePass (`$9.99/mo`): per Cline's [Replit acquisition notice](https://docs.cline.bot/joining-replit), new sign-ups, new subscriptions, top-ups, and auto-renewals closed December 16, 2026, and existing ClinePass and hosted credits end January 15, 2027.
- **Non-Anthropic cache billing models (note Gemini 4's January 12, 2027 shift):** Per Google's December 11, 2026 [Gemini API release notes](https://ai.google.dev/gemini-api/docs/release-notes) and [context caching docs](https://ai.google.dev/gemini-api/docs/caching), Gemini 4 cache writes remain `1.0×` base input only through **January 11, 2027**. Starting **January 12, 2027**, all Gemini 4 models (Carbon, Neon, Hydrogen) add a **`1.25×` cache-write surcharge** by default with a 5-minute minimum TTL (keeping the `0.05×` / 95% read discount), unless you opt out per request with `cache_control` mode `"off"` (`1.0×` base input, existing cache lookups still active). Only older Gemini 3 and earlier models—and pre-GPT-5.6 OpenAI models—still avoid write surcharges. Always substitute the target provider's exact `write5mMult`, `write1hMult`, `readMult`, and `minCacheTokens` before applying the break-even thresholds above.

Keep this guide's calculation alongside your repository's [LLM cost and latency playbook](/guides/advanced/llm-cost-latency-engineering) and re-run the script whenever a provider updates its cache multipliers, minimum token floor, or thinking defaults.
