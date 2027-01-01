---
title: "SpaceXSI Launches Grok 5 Beta: 1.8T Looped Transformer, 576K API"
description: "Grok 5 Beta opens to select enterprise teams at 50% off ($1/$3 per 1M tokens) with a 576K Responses API window, 256K 2x price cliff, and no batch discount."
kind: "update"
category: "models"
date: "2027-01-01"
author: "Imtiaz Rayhan"
topics:
  - "ai-agents-systems"
  - "coding-languages"
  - "llm-evals"
  - "mlops-ai-infra"
audience:
  - "ai-engineers"
  - "developers"
  - "founders"
tags:
  - "spacexsi"
  - "grok-5"
  - "looped-transformer"
  - "frontier-models"
  - "responses-api"
  - "pricing"
summary: "SpaceX Super Intelligence opened Grok 5 Beta (grok-5-beta) to selected enterprise teams on December 31, 2026 at 50% off ($1/$3 per 1M tokens under 256K). The 1.8T looped transformer hits 60 on Artificial Analysis Intelligence Index v5.1.1 (+25 over Grok 4.7), but ships on a 576K global Responses API with a 2x price cliff and no model card yet."
keyTakeaways:
  - "SpaceXSI disclosed Grok 5 is a 1.8T-parameter looped transformer trained on 100T tokens across 220,000 NVIDIA GPUs in 11 days on an in-house C++ stack, served by a pure CUDA/PTX engine delivering 5x more tokens per GPU than Grok 4.7."
  - "Independent Artificial Analysis testing puts Grok 5 at 60 on Intelligence Index v5.1.1 (+25 over Grok 4.7, matching Gemini 4 Neon xhigh at 59 and behind GPT-6.3 Astra at 61 and Claude Opus 5.6 at 65) and #1 on AA-Briefcase (1822 Elo)."
  - "Setting reasoning_effort to 'high' matches 'max' on Artificial Analysis Intelligence Index (both score 60) while cutting average cost per task 57% ($2.98 vs. $6.97); 'medium' is the default and 'none' returns HTTP 400."
  - "Official API docs list a 576,000-token context window (128,000 default output cap including reasoning and tool calls) with a retroactive 2x price jump starting at 256K prompt tokens; a 1M-token tier arrives post-beta at 3x list rates."
  - "Enterprise teams face strict beta limits: invite-only access on the global endpoint (no US regional endpoint, no 20% Batch API discount, no n > 1 sampling, and Dec 14 ramp limits that return 429 slow_down on abrupt traffic spikes)."
sources:
  - title: "Introducing Grok 5"
    url: "https://spacexsi.com/news/grok-5"
    publisher: "SpaceX Super Intelligence"
  - title: "Grok 5 Beta Developer Guide"
    url: "https://docs.grok.com/developers/grok-5-beta"
    publisher: "SpaceX Super Intelligence"
  - title: "Grok 5 Beta Model Specification"
    url: "https://docs.grok.com/developers/models/grok-5-beta"
    publisher: "SpaceX Super Intelligence"
  - title: "Grok API Pricing"
    url: "https://docs.grok.com/developers/pricing"
    publisher: "SpaceX Super Intelligence"
  - title: "Grok 5 Evaluation: Artificial Analysis Intelligence Index"
    url: "https://artificialanalysis.ai/articles/grok-5"
    publisher: "Artificial Analysis"
related:
  - "tool:grok"
  - "guide:llm-api-pricing-2026"
  - "guide:llm-context-windows-compared"
  - "guide:reasoning-effort-test-time-compute-budgeting"
  - "news:2026-12-24-zai-glm-5-4-open-weights-loop-transformer"
faq:
  - q: "Who can access grok-5-beta via API right now?"
    a: "According to SpaceXSI's December 31 developer docs, grok-5-beta API access is restricted to selected enterprise teams during the beta, while teams without access do not see the model in Console. Developers can apply through the grok.com beta form; Ultra consumer plan access is marked coming soon."
  - q: "Should teams run Grok 5 Beta at reasoning_effort 'high' or 'max'?"
    a: "Independent Artificial Analysis runs show both 'high' and 'max' score 60 on Intelligence Index v5.1.1, while 'high' reduces average cost per task by 57% ($2.98 vs. $6.97). Reserve 'max' for benchmarks or tasks where evaluation explicitly shows a lift over 'high', and note 'none' returns a 400 error."
  - q: "How does Grok 5 Beta long-context pricing work above 256K tokens?"
    a: "Once a request prompt reaches 256,000 tokens within the 576,000-token beta window, long-context rates apply to every token in the request—doubling list prices from $2/$0.20/$6 to $4/$0.40/$12 per 1M tokens ($2/$0.20/$6 during the 50%-off beta). SpaceXSI says 1M-token context will follow after beta at 3x standard pricing."
---

SpaceX Super Intelligence—maker of [Grok](/tools/grok)—opened **Grok 5 Beta** (`grok-5-beta`) to selected enterprise API teams on December 31, 2026, with a public beta waitlist and Ultra consumer access marked "coming soon." The release moves Grok onto a **1.8-trillion-parameter looped transformer** trained on **100 trillion tokens** across 220,000 NVIDIA GPUs in 11 days, closing a 25-point gap to frontier peers while pairing half-price beta rates with tight API exclusions.

## Looped transformer scale and where benchmarks actually land

Like [Z.ai's open-weight GLM-5.4](/news/2026-12-24-zai-glm-5-4-open-weights-loop-transformer), Grok 5 adds effective depth by looping layers rather than only adding unique weights. SpaceXSI trained it on a new C++ stack tuned for GB300 NVL72 racks (median rack at 86% of its 136 kW power rating) and serves it via a pure CUDA/inline-PTX inference engine on disaggregated RDMA prefill/decode pools—claiming **5× more tokens per GPU** than Grok 4.7.

Independent testing by [Artificial Analysis](https://artificialanalysis.ai/articles/grok-5) confirms a major capability jump alongside clear ceilings:

| Evaluation | Grok 5 (`max`) | Grok 4.7 (`xhigh`) | Opus 5.6 (`max`) | GPT-6.3 Astra (`max`) | Gemini 4 Neon (`xhigh`) |
| --- | ---: | ---: | ---: | ---: | ---: |
| AA Intelligence Index v5.1.1 | **60** | 34 | 65 | 61 | 59 |
| AA-Briefcase v1.1 (Elo) | **1822** | 1628 | 1756 | 1747 | 1691 |
| CodeBench 4.1 | **67.5%** | 48.6% | 63.9% | 67.7% | 65.4% |
| Terminal-Bench 4.1 | **67.7%** | 25.3% | 73.7% | 66.2% | 65.2% |
| Terminal-Bench-Science | **78.6%** | 13.3% | 80.0% | 82.9% | 71.9% |
| HLE-Diamond | **60.2%** | 23.2% | 75.9% | 73.9% | 71.3% |

Grok 5 leads on AA-Briefcase, TeslaBench (`85.3%`), SWE-Marathon v1.2 (`85.0%`), FrontierRSI v1.2 (`83.44`), and LatchBio Suite (`45.1%`), with a `6%` hallucination rate on AA-Omniscience. It still trails Opus 5.6 on Terminal-Bench 4.1 (`-6.0` points), DeepFinance (`63.1%` vs. `77.6%`), and HLE-Diamond (`-15.7` points). Safety documentation is also incomplete: SpaceXSI shared summary refusal metrics (`90.6%` BioSecBench Redteam Refusal, `0.00%` long-horizon jailbreak compliance), but the **Grok 5 model card is not yet published**.

## Pricing cliff, effort tiers, and the 576K vs. 1M context gap

List pricing matches Grok 4.7's `$2.00` input / `$6.00` output per 1M tokens while lifting the cache discount from `75%` to `90%` (`$0.20` cached) and raising the long-context cutoff from `200K` to `256K` tokens. During beta, every tier is **50% off**:

| Prompt Tier (`grok-5-beta`) | Input / 1M | Cached / 1M | Output / 1M |
| --- | ---: | ---: | ---: |
| `< 256K` tokens (beta / list) | `$1.00` / `$2.00` | `$0.10` / `$0.20` | `$3.00` / `$6.00` |
| `≥ 256K` tokens (beta / list) | `$2.00` / `$4.00` | `$0.20` / `$0.40` | `$6.00` / `$12.00` |

Three billing mechanics matter when comparing against rivals in our [LLM API pricing breakdown](/guides/advanced/llm-api-pricing-2026) and [context-window comparison](/guides/advanced/llm-context-windows-compared):

- **Retroactive 2× cliff:** Reaching `256,000` prompt tokens doubles billing across *all* tokens in that request, not only tokens past `256K`.
- **576K beta ceiling:** SpaceXSI's [Grok 5 Beta docs](https://docs.grok.com/developers/grok-5-beta) set context at **576,000 tokens** (`128,000` default output limit; Artificial Analysis summarizes it as `500K`). Full **1M context** arrives post-beta at **3× standard rates** (`$6`/`$18` list).
- **Use `high`, not `max`:** `grok-5-beta` defaults to `reasoning_effort: "medium"` (down from `"high"` on Grok 4.7) and rejects `"none"` with HTTP `400`. Artificial Analysis measured **identical Intelligence Index scores (`60`)** for `high` and `max` while `high` cut task cost **57%** (`$2.98` vs. `$6.97`).

## Responses API constraints missing from the announcement

- **Global Responses API only:** Calls route to `POST /v1/responses` on `https://api.grok.com/v1`; the **US regional endpoint** (`us.api.grok.com`) remains limited to `grok-4.7` and `grok-4.6`.
- **No Batch discount or `n > 1`:** `grok-5-beta` is omitted from SpaceXSI's `20%` Batch API discount table, rejects `n > 1` with HTTP `400`, and silently ignores `logprobs`, `top_logprobs`, `presence_penalty`, `frequency_penalty`, and `stop`.
- **Encrypted reasoning & ramp limits:** Multi-turn calls return `reasoning.encrypted_content` by default; replaying ciphertext across different team keys is silently ignored with `200`, while altered ciphertext returns `400`. `max_output_tokens` includes reasoning and tool calls (exempt on server-side tools or attachments), beta RPS/TPM caps are Console-only, and SpaceXSI's December 14 ramp limits return `429 slow_down` on sudden traffic spikes.

## When Grok 5 Beta justifies a migration slot

Enterprise teams granted beta access can test Grok 5 at `reasoning_effort: "high"` for knowledge-work pipelines and coding loops where Opus 5.6's per-task cost is prohibitive—provided prompts stay under `256K`, compliance permits the global endpoint, and teams enforce [reasoning-effort token budgets](/guides/advanced/reasoning-effort-test-time-compute-budgeting). Workloads requiring US residency, batch discounts, logprobs, or a published model card should wait for GA.
