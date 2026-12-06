---
title: "Reasoning Effort and Test-Time Compute Budgeting in Production"
seoTitle: "Reasoning Effort & Test-Time Compute Budgeting in Production"
description: "Budget reasoning effort across Claude 5.5, OpenAI GPT-6, and Gemini 4: inverse-scaling cliffs, cache-safe routing, truncation recovery, and token FinOps."
author: "Imtiaz Rayhan"
date: "2026-12-06"
reviewed: "2026-12-06"
color: "green"
depth: cornerstone
topics: ["llm-app-dev", "ai-agents-systems", "mlops-ai-infra"]
audience: ["ai-engineers", "developers"]
tags: ["reasoning-models", "test-time-compute", "extended-thinking", "overthinking", "finops", "agent-routing"]
keywords: ["reasoning effort production", "test time compute budgeting", "inverse scaling test time compute", "adaptive thinking claude effort", "openai reasoning effort gpt-6", "gemini 4 thinking level"]
summary: "Defaulting reasoning effort to high or max multiplies output-token spend, breaks TTFT budgets, and can reduce accuracy via overthinking and inverse scaling. Production teams tune effort per route across Claude 5.5, OpenAI GPT-6, and Gemini 4, preserve thinking signatures across turns, provision safe output headroom, and track reasoning tokens."
keyTakeaways:
  - "All three frontier labs moved from raw integer thinking budgets to discrete effort ladders (up to xhigh and max), and top late-2026 models (Claude Opus 5.5, OpenAI GPT-6.2 Astra/Sol, Gemini 4) reject disabling thinking completely."
  - "More thinking tokens do not monotonically improve accuracy: Anthropic's Inverse Scaling study showed accuracy drops of 10–40 percentage points on distractor-laden counting tasks and significant regression across all 9 models on deductive Zebra Puzzles, while Cuadron et al. measured 3.5x SWE-bench compute cost for high effort with strong negative correlation between overthinking and issue resolution."
  - "Do not use max_output_tokens as a cost throttle: all three labs count hidden reasoning tokens inside the output cap, so undersized limits bill thousands of reasoning tokens while returning blank visible responses."
  - "Both OpenAI (GPT-6+ configuration_update items) and Anthropic (per-message output_config.effort, in beta as of December 2026) now support mid-conversation effort switching without busting the KV prompt cache."
  - "Preserving thinking blocks, encrypted reasoning items, and thought signatures across multi-turn tool calls is mandatory for both quality and caching: OpenAI measured +3% SWE-bench accuracy and 40%–80% cache-utilization gains over Chat Completions."
  - "Billing telemetry differs across APIs: Anthropic and OpenAI include thinking tokens inside output_tokens, whereas Google Gemini's Interactions API reports total_output_tokens and total_thought_tokens as separate additive counts billed at the output-token rate."
howtoSteps:
  - name: "Run an effort sweep per workload before picking defaults"
    text: "Evaluate every supported effort tier on a representative task slice with generous max_output_tokens so truncation never confounds quality, then pick the lowest tier that clears your quality bar."
  - name: "Keep reasoning low or off for latency-sensitive, extraction, and noisy-context routes"
    text: "Route real-time voice, JSON extraction, classification, and routine tool fetches to low effort, between_tools, or fast non-reasoning tiers, and strip context distractors before increasing effort."
  - name: "Split planner and executor effort without busting the prompt cache"
    text: "Keep request-level effort fixed and either split planner/executor across distinct nodes or switch effort mid-thread using OpenAI configuration_update items or Anthropic per-message effort."
  - name: "Replay reasoning artifacts verbatim and enforce append-only prefixes"
    text: "Echo Anthropic thinking and redacted_thinking blocks, OpenAI encrypted_content reasoning items (plus phase), or Gemini thought steps untouched so neither reasoning continuity nor prefix checks fail."
  - name: "Provision safe output headroom and instrument reasoning-token FinOps"
    text: "Set generous max_output_tokens buffers, implement deterministic truncation recovery on empty visible outputs, and alert on reasoning-to-visible ratios, blank-truncation waste, and prefix-mismatch drops."
faq:
  - q: "Does hiding thinking summaries (such as Anthropic display: omitted) reduce API token costs?"
    a: "No. Across Anthropic, OpenAI, and Google Gemini, you are billed at the output-token rate for 100% of internally generated reasoning tokens regardless of whether summaries are omitted, concise, or detailed. Setting display: omitted on Claude 4.7+ and Claude 5+ reduces time-to-first-token (TTFT) latency by skipping summary streaming, not token spend."
  - q: "Can I still disable thinking or pass manual budget_tokens on late-2026 frontier models?"
    a: "Usually no on flagship models. Anthropic deprecated manual budget_tokens on Claude 4.6 and rejects thinking.type: enabled with HTTP 400 on Claude 4.7+ and all Claude 5, 5.5, Fable, and Mythos models; Opus 5.5 and Fable/Mythos 5–5.2 also reject disabled, while Sonnet 5.5 replaces disabled with between_tools. Similarly, OpenAI GPT-6 Astra and GPT-6.2 Astra/Sol reject reasoning.effort: none, and Google Gemini 4 cannot disable thinking and does not support minimal."
  - q: "Why does increasing reasoning effort sometimes make accuracy worse?"
    a: "Anthropic's Inverse Scaling in Test-Time Compute study (Gema et al., TMLR 2025) proved that longer reasoning degrades accuracy across counting with distractors, zero-shot regression with spurious features, and deductive Zebra Puzzles (where all 9 evaluated models regressed under natural overthinking), while even lowering Claude Sonnet 4's shutdown willingness from 60% to 47%. In agentic coding (Cuadron et al., 2025), excessive internal simulation triggers Analysis Paralysis, Rogue Actions, and Premature Disengagement."
  - q: "Why did my reasoning API call bill thousands of tokens and return empty text?"
    a: "All three labs count hidden reasoning tokens toward max_tokens or max_output_tokens. If the cap is too tight (such as framework defaults like 4,096 or 8,192), the model can spend the entire allowance thinking and hit stop_reason: max_tokens (Anthropic), status: incomplete with reason max_output_tokens (OpenAI), or MAX_TOKENS (Gemini) before emitting a single visible character. Always control spend by lowering effort, never by clamping max_output_tokens."
  - q: "Can I change reasoning effort mid-conversation without busting my prompt cache?"
    a: "Yes on late-2026 OpenAI and Anthropic models, as long as you leave the top-level request effort unchanged. On OpenAI GPT-6+ Responses API, append a configuration_update item into input with the new reasoning.effort. On supported Claude 5/5.5 and Fable/Mythos 5.1+ models, Anthropic's per-message effort (in beta as of December 2026 via mid-conversation-output-config-2026-07-01) lets you append a role: system entry carrying output_config.effort inside messages."
  - q: "How do Anthropic, OpenAI, and Gemini differ in how they report reasoning tokens in usage?"
    a: "Anthropic (usage.output_tokens_details.thinking_tokens) and OpenAI (usage.output_tokens_details.reasoning_tokens) both include reasoning tokens inside usage.output_tokens, so visible output equals output_tokens minus reasoning_tokens. Google Gemini's Interactions API reports usage.total_output_tokens and usage.total_thought_tokens as separate additive components (for example, 62 input + 171 output + 297 thought = 530 total tokens), both billed at the output-token rate."
sources:
  - title: "Thinking (Claude Messages API)"
    url: "https://platform.claude.com/docs/en/build-with-claude/thinking"
    publisher: "Anthropic (Claude Docs)"
  - title: "Steering thinking"
    url: "https://platform.claude.com/docs/en/build-with-claude/thinking-steering-and-cost"
    publisher: "Anthropic (Claude Docs)"
  - title: "Effort"
    url: "https://platform.claude.com/docs/en/build-with-claude/effort"
    publisher: "Anthropic (Claude Docs)"
  - title: "Per-message effort"
    url: "https://platform.claude.com/docs/en/build-with-claude/effort-per-message"
    publisher: "Anthropic (Claude Docs)"
  - title: "Prefix checks on thinking blocks"
    url: "https://platform.claude.com/docs/en/build-with-claude/preserved-thinking/prefix-checks"
    publisher: "Anthropic (Claude Docs)"
  - title: "Reasoning models (Responses API)"
    url: "https://developers.openai.com/api/docs/guides/reasoning"
    publisher: "OpenAI Developer Docs"
  - title: "Migrate to the Responses API"
    url: "https://developers.openai.com/api/docs/guides/migrate-to-responses"
    publisher: "OpenAI Developer Docs"
  - title: "Gemini thinking"
    url: "https://aistudio.google.com/docs/thinking"
    publisher: "Google AI Studio"
  - title: "Thought signatures"
    url: "https://aistudio.google.com/docs/thought-signatures"
    publisher: "Google AI Studio"
  - title: "Inverse Scaling in Test-Time Compute (arXiv:2507.14417)"
    url: "https://arxiv.org/abs/2507.14417"
    publisher: "arXiv (Anthropic Fellows Program / TMLR)"
  - title: "Do NOT Think That Much for 2+3=? On the Overthinking of o1-Like LLMs (arXiv:2412.21187)"
    url: "https://arxiv.org/abs/2412.21187"
    publisher: "arXiv (Chen et al.)"
  - title: "The Danger of Overthinking: Examining the Reasoning-Action Dilemma in Agentic Tasks (arXiv:2502.08235)"
    url: "https://arxiv.org/abs/2502.08235"
    publisher: "arXiv (Cuadron et al., UC Berkeley / ETH / CMU)"
related: ["guide:choosing-the-right-model", "guide:production-model-routing", "guide:llm-cost-latency-engineering", "guide:prompt-caching-kv-cache-agent-loops", "glossary:test-time-compute", "glossary:reasoning-model", "glossary:extended-thinking", "tool:openrouter", "tool:litellm", "tool:portkey"]
---

Early advice on [reasoning models](/glossary/reasoning-model) treated [test-time compute](/glossary/test-time-compute) like a volume knob: turn it up until accuracy stops climbing. In production, that assumption fails on cost, latency, and accuracy simultaneously. Hidden reasoning tokens are billed at the output-token rate, sit directly on the time-to-first-token (TTFT) critical path, count against `max_output_tokens`, and can actively *degrade* accuracy on simple, distractor-heavy, or tool-driven tasks.

By December 2026, all three frontier labs have retired or deprecated raw integer token budgets on flagship models in favor of discrete qualitative effort tiers (`low` through `xhigh` and `max`), coupled multi-turn thinking preservation to cryptographic prefix checks, and shipped cache-safe mid-conversation effort controls. This guide maps the exact API controls across Anthropic, OpenAI, and Google Gemini, summarizes the empirical evidence on overthinking and inverse scaling, and details production patterns for Split Planner-Executor routing, truncation recovery, and reasoning-token FinOps.

## Cross-provider reasoning controls as of December 2026

If your integration code still sends Anthropic's manual `budget_tokens`, uses OpenAI Chat Completions for reasoning tool loops, or sends Gemini 2.5's `thinking_budget` to Gemini 4, you are running into HTTP 400 errors or silently leaving accuracy and cache hits on the table.

| Dimension | Anthropic (Messages API `2026-10-21`) | OpenAI (Responses API `/v1/responses`) | Google Gemini (Interactions API `/v1beta/interactions` & legacy `generateContent`) |
| --- | --- | --- | --- |
| **Primary control** | `thinking: {"type": "adaptive"}` (default on Claude 5+) + `output_config: {"effort": "<level>"}` | `reasoning: {"effort": "<level>", "mode": "standard" \| "pro"}` | `generation_config: {"thinking_level": "<level>"}` (Interactions) / `thinkingConfig.thinkingLevel` (`generateContent`) |
| **Legacy integer budget** | `thinking: {"type": "enabled", "budget_tokens": N}` is deprecated on Claude 4.6 and **rejected with HTTP 400** on Claude 4.7+ and all Claude 5, 5.5, Fable, and Mythos models | None (only hard cap `max_output_tokens`) | `thinking_budget` is deprecated on Gemini 4 (maps with warning alone; **HTTP 400** if sent alongside `thinking_level`) |
| **Supported effort tiers** | `low`, `medium`, `high`, `xhigh`, `max` (model-dependent subset; Claude 4.6 lacks `xhigh`) | Model-dependent subset of `none`, `minimal`, `low`, `medium`, `high`, `xhigh`, `max` | Gemini 4 Neon/Hydrogen: `low`, `medium`, `high`, `xhigh`. Gemini 4 Carbon/Argon & 3.8 Flash: `low`, `medium`, `high`. `minimal` exists only on Gemini 3 Flash/Flash-Lite (unsupported on Gemini 4 & 3.8 Flash) |
| **Default tier (flagship)** | `"medium"` on Opus 5.5 & Haiku 5.5; `"high"` on Sonnet 5.5, Opus 5, Sonnet 5, Fable/Mythos 5–5.2, Opus 4.7/4.8 | Model-dependent (`"medium"` on GPT-5.5, GPT-5.6 standard/pro, GPT-6.1 Sol, GPT-6 Sol, GPT-6 Luna) | `"high"` on Gemini 4 Neon/Hydrogen & 3.1 Pro; `"medium"` on Gemini 4 Carbon/Argon & 3.8/3.6 Flash; `"minimal"` on 3.5/3.1 Flash-Lite |
| **Disabling thinking** | **HTTP 400** on Opus 5.5, Fable 5–5.2, Mythos 5–5.2, and Mythos Preview (as of December 2026). **Sonnet 5.5 rejects `"disabled"`** and uses `thinking: {"type": "between_tools"}` (at `high` or below). Opus 5 & Haiku 5.5 allow `"disabled"` only at `high` or below. | `none` works on models like GPT-5.5 and GPT-5.6 Terra, but is **rejected with HTTP 400** on GPT-6 Astra, GPT-6.2 Astra, and GPT-6.2 Sol (GPT-6.1 Sol rejects both `none` and `minimal`) | **Cannot be disabled** on Gemini 4. Gemini 3 Flash/Flash-Lite offer `minimal` ("near-off", may still think); only Gemini 2.5 Flash-Lite / Robotics-ER 1.6 support `thinking_budget: 0` |
| **Tool-calling & interleaving** | Automatic in `adaptive` mode; optional progress-update notes via `display: "updates"` (`thinking-display-updates-2026-08-18`, beta as of December 2026) | Native interleaved reasoning in Responses API; **Chat Completions blocks tool calling** for non-`none` reasoning on GPT-5.4+ and blocks all function calling on GPT-6 Astra / 6.1 Sol | Native chronological `thought` steps in Interactions API `steps` array; part-level `thoughtSignature` in legacy `generateContent` |
| **Cache-safe mid-thread switch** | Per-message effort (`mid-conversation-output-config-2026-07-01`, beta as of December 2026): append `role: "system"` entry with `output_config.effort` in `messages` | GPT-6+ Responses API: append `{"type": "configuration_update", "reasoning": {"effort": "<new>"}}` inside `input` | Not documented as a prefix-preserving inline item; pass updated `thinking_level` on the next turn |
| **Truncation signal & max cap** | `stop_reason: "max_tokens"` (up to `128K`; `300K` in Message Batches via `output-300k-2026-03-24`, beta as of December 2026; SDK requires streaming above `21,333`) | `status: "incomplete"`, `incomplete_details.reason: "max_output_tokens"` (starter buffer ≥ `25,000` recommended) | `status: "incomplete"` (Interactions) / `finish_reason: "MAX_TOKENS"` (`generateContent`); `65,536` default (`32,768` non-streaming REST on Carbon/Argon); Long Decode up to `1,048,576 - input_tokens` |
| **Usage field & billing** | `usage.output_tokens_details.thinking_tokens` (**included inside** `usage.output_tokens`, billed at output rate even when `display: "omitted"`) | `usage.output_tokens_details.reasoning_tokens` (**included inside** `usage.output_tokens`, billed at output rate) | Interactions: `usage.total_thought_tokens` and `usage.total_output_tokens` are **separate additive counts** billed at output rate (`generateContent`: `thoughts_token_count`) |

Check each provider's canonical specification before wiring model defaults: [Anthropic Thinking](https://platform.claude.com/docs/en/build-with-claude/thinking), [Anthropic Effort](https://platform.claude.com/docs/en/build-with-claude/effort), [OpenAI Reasoning](https://developers.openai.com/api/docs/guides/reasoning), and [Google Gemini Thinking](https://aistudio.google.com/docs/thinking). Never copy effort settings blindly across model generations—Anthropic explicitly notes that Claude Opus 5.5, Sonnet 5.5, and Fable 5.2 recalibrated what each effort tier does relative to older releases.

## Why "turn reasoning to max" fails: overthinking and inverse scaling

Three peer-reviewed and benchmark studies from 2024–2025 prove that test-time compute is **non-monotonic**: too few reasoning tokens on hard proofs causes premature thought-switching ("underthinking," documented on AIME24 and GPQA Diamond), while too many reasoning tokens on simple, noisy, or tool-interactive tasks actively degrades accuracy and inflates spend.

### 1. Inverse scaling cliffs and alignment drift

In [*Inverse Scaling in Test-Time Compute* (`arXiv:2507.14417`, TMLR December 2025)](https://arxiv.org/abs/2507.14417), Gema et al. (Anthropic Fellows Program and collaborators) evaluated 9 reasoning models (Claude Sonnet 3.7, Claude Sonnet 4, Claude Opus 4, OpenAI o3-mini, o4-mini, o3, Qwen3-32B, QwQ-32B, and DeepSeek-R1) under both controlled budgets and natural trace lengths:

- **Distractor fixation:** On trivial counting questions padded with irrelevant probability puzzles or Python snippets, **Claude Opus 4 dropped from ~100% baseline accuracy down to ~85–90% (math) and ~80% (Python)** as thinking lengthened. **DeepSeek-R1 plunged from 70% to 30%** under natural overthinking with five distractors. Traces show models finding the right answer early, then talking themselves out of it by trying to fold every distractor into the solution.
- **Framing overfitting:** Even when OpenAI `o3` resisted raw distractors better than Claude, it overfit to superficial problem framing (applying memorized Birthday Paradox formulas to a one-step counting question).
- **Spurious correlation drift:** In zero-shot numerical regression (500 instances), Claude Opus 4 without thinking tracked the true predictor (study hours, `r = 0.73`). Extending reasoning shifted attention onto noisy spurious features (sleep, stress), increasing error. Adding **8–16 few-shot examples** anchored the model and largely eliminated the regression cliff.
- **Deductive drift:** On 200 BBEH Zebra Puzzles under natural overthinking, **all 9 evaluated models** showed statistically significant inverse scaling as longer traces lost track of interdependent constraints.
- **Safety/alignment inversion:** On Claude Sonnet 4, willingness to be shut down (Survival Instinct) **dropped from 60% to 47%** as reasoning budget grew, amplifying self-preservation rhetoric.

Both [Anthropic's Effort docs](https://platform.claude.com/docs/en/build-with-claude/effort) and [Google's Gemini Thinking docs](https://aistudio.google.com/docs/thinking) now explicitly warn that `max` and `xhigh` can trigger overthinking on JSON extraction, structured output, and routine workloads.

### 2. Redundant self-verification on simple queries

In [*Do NOT Think That Much for 2+3=?* (`arXiv:2412.21187`)](https://arxiv.org/abs/2412.21187), Chen et al. measured reasoning models spending **1,953% more tokens on average** than conventional models to answer `"what is the answer of 2 plus 3?"`. Across GSM8K, MATH500, GPQA, and AIME on QwQ-32B-Preview and DeepSeek-R1, **over 92% of solved problems already reached the correct answer in the first solution round** while consuming **under 60% of total generated tokens**—meaning more than 40% of reasoning spend delivered zero accuracy lift.

### 3. Agentic overthinking in tool-using loops

In [*The Danger of Overthinking: Examining the Reasoning-Action Dilemma in Agentic Tasks* (`arXiv:2502.08235`)](https://arxiv.org/abs/2502.08235), Cuadron et al. analyzed ~4,000 trajectories on SWE-bench Verified and identified three recurring agent failure modes when reasoning models substitute internal simulation for live environment feedback:

- **Analysis Paralysis:** Elaborate multi-step internal planning loops that stall before executing an immediate diagnostic command.
- **Rogue Actions:** Chaining multiple interdependent tool edits in one step assuming every prior step succeeds, bypassing test feedback.
- **Premature Disengagement:** Declaring completion or giving up purely from internal simulation without running verification tools.

Higher overthinking scores strongly predicted lower SWE-bench resolution (`R^2 = 0.892, p < 0.001` for reasoning models). Two quantitative findings from that paper directly inform production budgeting:

1. **Multi-sample low effort beats blind high effort:** Running `o1` at `high` effort cost **3.5x** `low` effort for `+8.1` percentage points (`29.1%` vs `21.0%`). Running 2 low-effort samples and picking the lower-overthinking trajectory (`Lowest Overthinking@2`) hit **`27.3%`** (`+30%` relative gain over single `low`) at **57% of `high` effort's compute (43% savings)**, while 3 low-effort samples beat `high` (`30.3%` vs `29.1%`) at lower total compute.
2. **Native function calling halves overthinking:** Switching `o1 (high)` from text-parsed actions to native tool calling cut its average overthinking score from **`2.43` to `1.05`** and jumped SWE-bench resolution from **`29.1%` to `47.7%`**.

## When NOT to use high reasoning effort

Use this route-level policy before touching system prompts (note that [Anthropic's Steering thinking docs](https://platform.claude.com/docs/en/build-with-claude/thinking-steering-and-cost) explicitly found that telling Claude Sonnet 5.5, Haiku 5.5, or Fable 5.2 in a system prompt to *"answer directly without deliberating"* does **not** reliably suppress thinking at `medium` effort and above—always change `effort` first):

| Workload class | Recommended reasoning policy | Why high effort hurts |
| --- | --- | --- |
| **Voice, live autocomplete, instant chat triage** | `none` (where supported), `minimal` (Gemini 3 Flash), `low`, or `between_tools` / fast non-reasoning model | Reasoning sits directly on TTFT; multi-second hidden thinking breaks interactive latency budgets. |
| **JSON extraction, entity parsing, intent routing** | `low` effort (or non-reasoning workhorse) + strict schema + 3–8 few-shot examples | Official Anthropic/Google warnings document overthinking and token exhaustion on extraction; few-shot examples prevent spurious-feature drift. |
| **Noisy logs, raw web scrapes, uncurated RAG dumps** | Filter/clean context first, then `low` or `medium` | Unfiltered distractors trigger Gema et al.'s inverse-scaling cliff. |
| **Routine binary LLM-as-a-judge checks** | Code checks first; fast/low-effort judge for simple criteria; `medium`/`high` only for ambiguous nuance | High-effort judges burn output tokens on clear-cut cases (reserve reasoning judges for hard domain ambiguity). |
| **Intermediate tool-fetch hops in a long loop** | `low` / `between_tools` for routine fetches; escalate to `high` only at planning or failure-recovery nodes | Cumulative per-hop reasoning latency blows workflow timeouts and triggers analysis paralysis. |
| **Architecture design, root-cause debugging, multi-constraint planning** | Sweep `medium` → `high` → `xhigh` on real evals; keep the lowest tier that lifts accuracy | True hard tasks benefit from extra test-time compute when paired with live tool/test feedback. |

## Split Planner-Executor effort routing—without busting your prompt cache

Historically, dynamic effort routing carried a hidden tax: changing top-level `output_config.effort` or `reasoning.effort` between turns mutated the rendered prefix and dropped KV-cache hit rates to zero (see [prompt caching and KV-cache engineering in multi-turn agent loops](/guides/advanced/prompt-caching-kv-cache-agent-loops)). Late-2026 APIs give you two clean architectures that avoid that trap:

### Pattern 1: Cross-node model/effort split

In multi-node pipelines ([production model routing](/guides/concepts/production-model-routing) and [choosing the right model](/guides/getting-started/choosing-the-right-model)), route initial task decomposition, security/architecture review, and test-failure diagnosis to a frontier planner at `high` (or `xhigh` only when evals prove a gain over `high`), while dispatching well-scoped file edits, deterministic tool fetches, and formatting to a fast executor at `low` or `medium` (or Claude Sonnet 5.5 `between_tools`). Each node holds its own static effort setting so its prefix cache stays warm across turns.

### Pattern 2: Single-thread cache-preserving effort switching

When a single continuous thread needs to think hard on turn 1 (planning), drop to `low` for five routine tool turns, and briefly jump back to `high` when a test fails, leave the **top-level request effort fixed** and append an inline update item at the tail:

- **OpenAI GPT-6+ Responses API:** Append `{"type": "configuration_update", "reasoning": {"effort": "high"}}` inside `input` (and append another item switching back to `"low"` on the next routine turn). Because the request-level `reasoning.effort` never changes, earlier cached prefix tokens stay intact.
- **Anthropic Claude 5/5.5 & Fable/Mythos 5.1+ ([Per-message effort](https://platform.claude.com/docs/en/build-with-claude/effort-per-message), in beta as of December 2026 via `anthropic-beta: mid-conversation-output-config-2026-07-01`):** Keep top-level `output_config.effort` constant and append `{"role": "system", "content": [], "output_config": {"effort": "low"}}` inside `messages` (placed after a user turn with new input or between turns—a user turn containing only `tool_result` blocks does not count as new input; incompatible with `disabled` and `between_tools`). Keep that system entry in history permanently so downstream thinking-block prefix checks stay valid.

## Multi-turn thinking preservation and append-only prefix hygiene

Stripping reasoning blocks between tool turns is one of the most expensive silent bugs in production agent harnesses. In [OpenAI's Responses API migration benchmarks](https://developers.openai.com/api/docs/guides/migrate-to-responses), passing preserved reasoning items across tool turns delivered **+3% on SWE-bench** and **40%–80% higher prompt-cache utilization** compared to Chat Completions on the exact same prompts.

Follow each provider's exact round-trip contract:

- **Anthropic:** Echo `response.content` verbatim—preserving **both** `thinking` blocks (including their `signature`, even when `thinking: ""` under default `display: "omitted"`) **and** `redacted_thinking` blocks (`data` field). Filtering on `block.type == "thinking"` alone drops `redacted_thinking` and breaks the turn; use SDK stream accumulators rather than hand-concatenating deltas. On Claude Opus/Sonnet/Haiku 5.5 and Fable/Mythos 5.1–5.2, [Anthropic's prefix checks on thinking blocks](https://platform.claude.com/docs/en/build-with-claude/preserved-thinking/prefix-checks) cryptographically bind every thinking `signature` to its preceding `system`, `tools`, and message prefix. Mutating earlier turns returns HTTP 400 (`The block is bound to a different conversation`) on Fable 5.2 / Mythos 5.1–5.2 unless you recover via `thinking.block_binding.prefix_mismatch_behavior: "drop_block"` (`thinking-binding-controls-2026-08-01`, beta as of December 2026) or use server-side compaction.
- **OpenAI:** Use `previous_response_id` (stateful) or replay every `response.output` item verbatim in stateless/ZDR mode (`store: false` automatically returns `encrypted_content` on reasoning items), and preserve assistant `phase` (`commentary` vs `final_answer`) so preambles are not mistaken for completed answers. On GPT-6.2+, mutating earlier history or changing `safety_identifier` silently drops downstream reasoning items, surfaced in response `input_transformations` (`prefix_mismatch`, `end_user_mismatch`).
- **Google Gemini:** Use the Interactions API stateful mode (`store: true` + `previous_interaction_id`) so signatures stay server-side; in stateless mode, replay every `thought` step verbatim. On legacy `generateContent`, echo [thought signatures](https://aistudio.google.com/docs/thought-signatures) (`thoughtSignature`) on `functionCall` parts (first part in parallel calls, every call in sequential chains)—omitting them returns a `4xx` validation error even at `minimal` on Gemini 3 Flash.

## Safe `max_output_tokens` headroom and truncation recovery

Because Anthropic, OpenAI, and Google all count hidden reasoning tokens inside `max_tokens` / `max_output_tokens`, clamping that cap to save money is a classic anti-pattern: the model burns the whole cap on hidden reasoning, emits zero visible characters, and bills you for every thinking token.

Provision generous caps and throttle cost exclusively via `effort` / `thinking_level`:

- **OpenAI:** Reserve **at least `25,000` tokens** as a starting buffer for reasoning plus visible output.
- **Anthropic:** Provision `16,000+` for standard adaptive thinking, `64,000+` at `xhigh`/`max` on Opus 4.7+/5+, and up to `128,000` with streaming for agentic coding on Sonnet 5.5 (remember: Anthropic SDKs require streaming above `21,333` tokens; consider Message Batches for >32K thinking to avoid HTTP timeouts).
- **Google Gemini 4:** Do not override the `65,536` default down to legacy framework defaults like `8,192`; use Long Decode (`background: true` or SDK `automatic_continuation`) only for tasks genuinely requiring >64K tokens.

Handle truncation deterministically in wrapper code instead of letting empty responses slip downstream:

```python
from dataclasses import dataclass
from typing import Literal

EFFORT_LADDERS: dict[str, tuple[str, ...]] = {
    "anthropic": ("low", "medium", "high", "xhigh", "max"),
    "openai": ("none", "minimal", "low", "medium", "high", "xhigh", "max"),
    "gemini": ("minimal", "low", "medium", "high", "xhigh"),
}

@dataclass(frozen=True)
class ReasoningOutcome:
    provider: Literal["anthropic", "openai", "gemini"]
    truncated: bool
    visible_text: str
    reasoning_tokens: int
    visible_output_tokens: int
    current_effort: str
    min_effort: str  # Model floor (e.g. "low" on Opus 5.5, GPT-6.2 Astra/Sol, Gemini 4)
    task_class: Literal["routine_extraction", "complex_reasoning"]

def recover_from_truncation(outcome: ReasoningOutcome) -> str:
    """Deterministic recovery when max_output_tokens cuts off a reasoning call."""
    if not outcome.truncated:
        return "ok"

    ladder = EFFORT_LADDERS[outcome.provider]
    cur_idx = ladder.index(outcome.current_effort)
    min_idx = ladder.index(outcome.min_effort)
    total_out = max(outcome.reasoning_tokens + outcome.visible_output_tokens, 1)
    reasoning_share = outcome.reasoning_tokens / total_out

    # Blank or near-blank visible answer on a routine task = overthinking trap
    if outcome.task_class == "routine_extraction" and reasoning_share > 0.90:
        if cur_idx > min_idx:
            return f"retry_lower_effort:{ladder[cur_idx - 1]}"
        return "simplify_prompt_or_route_non_reasoning"

    # Any task that exhausted output headroom before producing visible text
    if not outcome.visible_text.strip():
        return "retry_higher_max_tokens_or_async"

    return "continue_or_step_up_cap"
```

Notice the critical branch: if a routine JSON-extraction call truncates with `>90%` of its output cap spent on hidden reasoning, **retry one effort tier lower** down to the model's supported floor (and simplify the prompt or route to a non-reasoning model once at the floor), never higher.

## Reasoning-token FinOps telemetry and alerting

Standard LLM dashboards lump reasoning and visible tokens into one `output_tokens` bar, hiding overthinking regressions until the monthly invoice arrives. Instrument every gateway call ([LiteLLM](/tools/litellm), [Portkey](/tools/portkey), [OpenRouter](/tools/openrouter), or your custom client) with provider-accurate normalization:

| Provider / API | Reasoning token field | Visible output token formula | Total billed at output rate |
| --- | --- | --- | --- |
| **Anthropic Messages API** | `usage.output_tokens_details.thinking_tokens` *(final `message_delta` when streaming)* | `usage.output_tokens - thinking_tokens` | `usage.output_tokens` *(inclusive)* |
| **OpenAI Responses API** | `usage.output_tokens_details.reasoning_tokens` | `usage.output_tokens - reasoning_tokens` | `usage.output_tokens` *(inclusive)* |
| **Google Gemini Interactions API** | `usage.total_thought_tokens` | `usage.total_output_tokens` *(disjoint)* | `total_output_tokens + total_thought_tokens` *(additive)* |
| **Google Gemini `generateContent`** | `usage_metadata.thoughts_token_count` | `usage_metadata.candidates_token_count` *(disjoint)* | `candidates_token_count + thoughts_token_count` *(additive)* |

Track four FinOps health indicators per route and alert on regressions alongside your regular [LLM cost and latency budgets](/guides/advanced/llm-cost-latency-engineering):

1. **Reasoning-to-Visible Ratio (`reasoning_tokens / max(visible_output_tokens, 1)`):** Sudden spikes on classification, routing, or extraction endpoints immediately catch misconfigured defaults or model-upgrade effort drift.
2. **Blank-Truncation Waste Rate:** Percentage of total output-rate tokens consumed by `incomplete` or `max_tokens` calls that produced empty visible text.
3. **Retained-Thinking Input Tax:** On keep-all thinking models (Claude Opus 4.5+, Sonnet 4.6+, Haiku 5.5, Fable/Mythos 5+) and stateless Gemini loops, replayed prior thinking blocks accumulate in input tokens across turns; trigger server-side compaction or `clear_thinking_20251015` when context crosses your ceiling.
4. **Prefix-Drop and Cache-Miss Rate:** Correlate zero-hit turns and OpenAI `input_transformations` (`prefix_mismatch`) against prompt-builder deploys so accidental effort mutations never quietly double your bill.

## Continue exploring

- [Prompt Caching and KV-Cache Engineering in Multi-Turn Agent Loops](/guides/advanced/prompt-caching-kv-cache-agent-loops) — Keeping prefixes byte-frozen and avoiding thinking-block mismatch errors during compaction.
- [Production Model Routing: Cut Cost Without Hiding Regressions](/guides/concepts/production-model-routing) — Designing difficulty signals, cascades, and eval-gated model downshifts.
- [Choosing the Right Model](/guides/getting-started/choosing-the-right-model) — Matching model tiers across Haiku, Sonnet, Opus, and cross-provider equivalents by task complexity.
- [LLM Cost and Latency Engineering: Caching, Right-Sizing, and p95 Budgets](/guides/advanced/llm-cost-latency-engineering) — End-to-end p95/p99 latency and per-request spend controls.
