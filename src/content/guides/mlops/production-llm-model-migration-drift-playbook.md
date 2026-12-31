---
title: "Production LLM Model Migration and Silent Behavioral Drift Playbook"
seoTitle: "Production LLM Model Migration & Silent Drift Playbook"
description: "Migrate production LLMs without silent regressions: snapshot pinning, Q1 2027 deprecations & Claude 5.6/GPT-6.3 shifts, Raw Swap evals, and shadow canaries."
author: "Imtiaz Rayhan"
date: "2026-12-06"
updated: "2026-12-31"
reviewed: "2026-12-31"
color: "green"
depth: cornerstone
topics: ["mlops-ai-infra", "llm-evals", "devops-infra"]
audience: ["ai-engineers", "developers", "devops"]
tags: ["model-migration", "model-drift", "deprecations", "canary-rollout", "shadow-testing", "llmops"]
keywords: ["llm model migration playbook", "silent llm behavioral drift", "llm deprecation pinning", "shadow traffic llm diffing", "llm canary rollback gates", "cross model prompt transfer"]
summary: "Updated Dec 31, 2026: Model retirements and serving-layer shifts break production LLM apps even when code never changes. Covers Q1 2027 lifecycle traps (Claude 5.6 safety redirects, GPT-6.3 Astra parameter breaks, AI Studio HTTP-200 auto-routing, Gemini Flash Jan 1 price doubling, Bedrock 15-day lockouts), Raw Swap evals, write-isolated shadow diffing, and sticky 3-horizon canaries."
keyTakeaways:
  - "Deprecated models do not fail uniformly: Anthropic (404), OpenAI, and AWS Bedrock fail loudly, whereas Google AI Studio silently auto-routes retired endpoints with HTTP 200 to different model families (such as gemini-2.5-pro to gemini-3.8-flash on Dec 1, 2026 and gemini-4-argon to gemini-4-carbon on Dec 15, 2026)."
  - "Pinning a snapshot prevents intentional weight swaps, not behavioral drift: Anthropic documents mutable routers and safety classifiers around fixed weights—expanded on Dec 21, 2026 when Claude Opus 5.6 and Sonnet 5.6 added three automated fallback redirects (biology, crypto/math, Opus 5.6 pretraining)—while Thinking Machines Lab proved dynamic batching breaks determinism even at temperature 0 (80 unique completions in 1,000 greedy Qwen3-235B runs)."
  - "Track immediate Q1 2027 cutoffs and contract breaks: Gemini 3.8/3.6 Flash doubles to $1.50/$7.50 on Jan 1, 2027 (move to gemini-helium); Mistral codestral-25-08 & Moonshot K2 retire Dec 31, 2026; Enterprise Claude 5.6 auto-updates Jan 5; Bedrock Opus 4.1 retires Jan 8; OpenAI gpt-4o/4.1 shut down Jan 14; Vertex 3.6/3.7-flash retire Jan 28; and GPT-6.3 Astra drops Pro/Ultrafast modes while Opus 5.6 requires 30-day self-serve retention without ZDR."
  - "Always decouple a Raw Swap Eval (unmodified prompt plus minimum API-schema translation) from prompt recalibration: Verint's migration of a 5.3M monthly-interaction RAG service showed unmodified prompts transferred cleanly while DSPy MIPROv2 tripled IDK refusals, whereas PromptBridge proved calibrated transfer recovers +27.39% to +39.44% relative gains on complex coding harnesses."
  - "Run async shadow traffic before exposing users, and enforce write-tool isolation via decision-point dry-run stubs so shadow calls never duplicate database writes, charges, or outbound emails."
  - "Enable sticky conversation routing during multi-turn canary rollouts to preserve prompt caches and thinking-block model bindings, and wire 3-horizon automated circuit breakers across contract errors, calibrated quality/token drift, and business outcomes."
howtoSteps:
  - name: "Centralize pinned model registries and automate lifecycle polling"
    text: "Move all model IDs into a version-controlled role registry, poll OpenAI shutdown_date and Bedrock lifecycle events automatically, and audit every response's served model ID to catch silent auto-routing."
  - name: "Mine stratified golden regression slices from live production traces"
    text: "Curate 150–400 real production cases across happy paths, long-context edges, strict tool/schema contracts, refusal boundaries, and past incidents, calibrating any automated judge against human labels."
  - name: "Run a decoupled Raw Swap Eval before editing a single prompt line"
    text: "Apply only hard API compatibility changes (removing deprecated sampling params or moving to Responses API), evaluate across at least 3 runs per task, and only recalibrate effort or prompts where raw swap exposes real gaps."
  - name: "Mirror live traffic asynchronously with strict write-tool isolation"
    text: "Shadow 5%–20% of production traffic for 24–72 hours using dry-run tool stubs or read-only sandboxes so candidate diffs capture real distribution shift without causing duplicate side effects."
  - name: "Canary with conversation stickiness and 3-horizon rollback gates"
    text: "Ramp 1% to 5% to 25% to 100% with sticky conversation_id hashing and automated rollbacks across immediate contract errors, short-term token/cache/judge drift, and multi-day cohort task completion."
faq:
  - q: "Are Anthropic dateless model IDs like claude-opus-5-5 rolling aliases?"
    a: "No. Starting with the Claude 4.6 generation (including claude-sonnet-4-6 and claude-opus-5-5), Anthropic explicitly documents that dateless IDs are pinned immutable snapshots, not floating aliases. Only pre-4.6 undated names such as claude-opus-4-5 and claude-sonnet-4-5 were convenience aliases pointing to dated snapshots."
  - q: "Why does a pinned LLM snapshot still drift over time?"
    a: "Three verified mechanisms cause drift around frozen weights. First, providers update serving infrastructure—Anthropic explicitly notes that request routers, safety classifiers, and sampling logic change independently of model weights. Second, Thinking Machines Lab proved dynamic batching across non-batch-invariant GPU kernels causes nondeterminism even at temperature 0. Third, Google AI Studio silently auto-routes certain deprecated IDs to new model families with HTTP 200."
  - q: "Why shouldn't I rely on temperature 0, seed, or system_fingerprint to detect drift?"
    a: "Atil et al. (2025) and Thinking Machines Lab (September 2025) proved temperature 0 still produces wide run-to-run variance under dynamic batching. Worse, as of December 2026, Anthropic removed temperature, top_p, and top_k in API version 2026-10-21, OpenAI GPT-6.2 rejects them, Gemini 4 Carbon silently ignores them, and OpenAI's Responses API does not implement seed or system_fingerprint at all (those exist only on legacy Chat Completions, where seed remains beta as of December 2026)."
  - q: "Why must I run a Raw Swap Eval before rewriting my prompts for a new model?"
    a: "Changing the model and the prompt at the same time makes it impossible to tell whether a regression came from the model or your edit. In Verint's 2026 migration of a 5.3M monthly-interaction RAG service, unmodified baseline prompts transferred cleanly while automated DSPy MIPROv2 rewrites failed to generalize and tripled 'I don't know' refusals. Running a Raw Swap first tells you whether you need minimal effort tuning or full cross-model prompt transfer."
  - q: "How do I run shadow traffic for an AI agent without double-charging users or mutating databases?"
    a: "Never execute mutating tools inside a shadow invocation. Either replay recorded live turn histories at single decision points with dry-run tool stubs that verify proposed tool names and arguments without invoking handlers, or enforce a hard dispatcher guard that executes only read-only replicas and intercepts any write-tagged tool during shadow runs."
  - q: "Why is sticky session routing mandatory during a multi-turn canary rollout?"
    a: "Splitting consecutive turns of the same conversation across old and new models invalidates the prompt cache on every turn and triggers reasoning-integrity safeguards: Anthropic Opus 5.5/5.6 thinking blocks are bound to model and prefix, and OpenAI GPT-6.2/6.3 drops reasoning items on mid-turn model downgrades or prefix changes. Always hash canary routing by conversation_id or user_id."
sources:
  - title: "Model deprecations"
    url: "https://platform.claude.com/docs/en/about-claude/model-deprecations"
    publisher: "Anthropic (Claude Platform Docs)"
  - title: "Model IDs and versioning"
    url: "https://platform.claude.com/docs/en/about-claude/models/model-ids-and-versions"
    publisher: "Anthropic (Claude Platform Docs)"
  - title: "What's new in Claude Opus 5.5"
    url: "https://platform.claude.com/docs/en/models/opus-5-5/whats-new-opus-5-5"
    publisher: "Anthropic (Claude Platform Docs)"
  - title: "Deprecations"
    url: "https://developers.openai.com/api/docs/deprecations"
    publisher: "OpenAI Developer Documentation"
  - title: "Using GPT-6.2"
    url: "https://developers.openai.com/api/docs/guides/latest-model"
    publisher: "OpenAI Developer Documentation"
  - title: "Gemini deprecations"
    url: "https://aistudio.google.com/docs/deprecations"
    publisher: "Google AI Studio"
  - title: "Model versions and lifecycle (Gemini Enterprise Agent Platform)"
    url: "https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/model-versions"
    publisher: "Google Cloud Documentation"
  - title: "Model lifecycle - Amazon Bedrock"
    url: "https://docs.aws.amazon.com/bedrock/latest/userguide/model-lifecycle.html"
    publisher: "AWS Documentation"
  - title: "How is ChatGPT's behavior changing over time? (arXiv:2307.09009)"
    url: "https://arxiv.org/abs/2307.09009"
    publisher: "arXiv (Chen, Zaharia, & Zou)"
  - title: "Non-Determinism of 'Deterministic' LLM Settings (arXiv:2408.04667)"
    url: "https://arxiv.org/abs/2408.04667"
    publisher: "arXiv (Atil et al., Penn State & Comcast AI)"
  - title: "Defeating Nondeterminism in LLM Inference"
    url: "https://thinkingmachines.ai/blog/defeating-nondeterminism-in-llm-inference/"
    publisher: "Thinking Machines Lab"
  - title: "When Your LLM Reaches End-of-Life: A Framework for Confident Model Migration in Production Systems (arXiv:2604.27082)"
    url: "https://arxiv.org/abs/2604.27082"
    publisher: "arXiv (Verint Systems)"
related: ["guide:deploying-llms-to-production", "guide:llm-observability-production", "guide:write-llm-evals", "guide:statistical-agent-reliability-pass-k-trace-error-analysis", "guide:production-model-routing", "tool:portkey", "tool:litellm", "tool:promptfoo", "tool:braintrust", "tool:langfuse"]
---

Production LLM migrations rarely fail with a neat stack trace on line 42. They fail quietly: a deprecated Gemini endpoint starts auto-routing to a new model family with HTTP 200, a new Claude tokenizer shifts chunk boundaries across long documents, an OpenAI upgrade moves top-level `instructions` after `input` and silently kills your prompt cache, or an automated prompt optimizer fixes offline accuracy by tripling `"I don't know"` refusals in production.

Traditional software dependency upgrades assume deterministic APIs and explicit semver breaks. Model migrations do not. This playbook maps the exact provider deprecation and snapshot rules across Anthropic, OpenAI, Google AI Studio, Google Cloud Vertex AI, and Amazon Bedrock (verified **December 31, 2026** for early 2027 cutoffs), explains why even pinned snapshots drift underneath your app, and lays out a five-phase operator workflow: **registry pinning and runtime auditing**, **golden trace mining**, **decoupled Raw Swap evaluation**, **write-isolated shadow diffing**, and **sticky-session 3-horizon canary rollbacks**.

## Provider snapshot, deprecation, and breaking-change map (Q1 2027)

Every major cloud and lab follows a different retirement contract—and the same model ID often carries completely different shutdown dates depending on whether you call it directly or through Bedrock or Vertex AI.

| Dimension | Anthropic (Claude API) | OpenAI API | Google AI Studio (Gemini API) | Google Cloud Vertex AI | Amazon Bedrock |
| --- | --- | --- | --- | --- | --- |
| **Snapshot vs. alias rules** | From Claude 4.6 onward (`claude-sonnet-4-6`, `claude-opus-5-5`, `claude-opus-5-6`, `claude-sonnet-5-6`), dateless IDs **are pinned immutable snapshots**, not rolling aliases ([model versioning docs](https://platform.claude.com/docs/en/about-claude/models/model-ids-and-versions)). Pre-4.6 undated names were aliases. | Dated snapshots (`gpt-5-2025-08-07`, `gpt-4.1-2025-04-14`) freeze weights; undated aliases track snapshots or retire alongside them. | Stable IDs (`gemini-4-carbon`, `gemini-helium`, `gemini-3.8-flash`), preview IDs (`*-preview-*`), and `-latest` aliases that hot-swap on releases. | Named GA IDs split across **12-month GA** vs. **45-day short-term** tiers ([Vertex model versions](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/model-versions)). | Base IDs plus cross-region inference profiles (`global.`, `us.`, `eu.`, `au.`) and application profiles. |
| **Minimum notice window** | ≥ `60` days on Anthropic-operated platforms ([Anthropic deprecations](https://platform.claude.com/docs/en/about-claude/model-deprecations)). | GA: ≥ `6` months; specialized/image: ≥ `3` months; preview models: as short as `2` weeks ([OpenAI deprecations](https://developers.openai.com/api/docs/deprecations)). | Preview models & `-latest` swaps: `2` weeks; stable models tracked on [Gemini deprecations](https://aistudio.google.com/docs/deprecations). | Standard GA: ≥ `12` months; short-term tier (`gemini-4-carbon`/`neon`/`hydrogen`, `3.6`/`3.7-flash`): ≥ `45` days notice. | Post-September 7, 2026 policy: **6 months** OR **45 days** Legacy window (`GPT-6.1 Sol` follows OpenAI's first-party lifecycle directly) ([Bedrock lifecycle](https://docs.aws.amazon.com/bedrock/latest/userguide/model-lifecycle.html)). |
| **Behavior at retirement** | Hard fail (`404 not_found_error`). | Hard fail; fine-tuned models die with their base model. | **Silent HTTP-200 auto-routing** on key models (`gemini-2.5-pro` → `gemini-3.8-flash` Dec 1, 2026; `gemini-4-argon` → `gemini-4-carbon` Dec 15, 2026) at new rates. | Hard fail on retirement date (diverges from AI Studio: `gemini-4-argon` stays GA until Oct 13, 2027+ on Vertex). | Hard fail (`ValidationException`, no auto-migration)—**plus 15 days of inactivity during Legacy can revoke existing customer access early**. |
| **Programmatic polling** | `GET /v1/models` exposes `capabilities` (`thinking.types.*`, `server_tools`); Console CSV audits calls by key + model. | `GET /v1/models` exposes optional `shutdown_date`. | Inspect response `modelVersion` / `model` at runtime to catch silent auto-routing. | Release notes & Model Versions table. | `GetFoundationModel` / `ListFoundationModels` (`modelLifecycle.status`), `GetInferenceProfile`, EventBridge `AWS_BEDROCK_PLANNED_LIFECYCLE_EVENT`. |
| **Critical late-2026 / Q1 2027 contract breaks** | API `2026-10-21` removed `temperature`/`top_p`/`top_k` (`400`). **Opus 5.6 & Sonnet 5.6** (Dec 21) lock thinking always on (`400` if disabled), add **3 automated safety fallback redirects** (biology, crypto/math, Opus 5.6 pretraining), enforce **30-day self-serve Opus 5.6 retention** without ZDR, and auto-update Enterprise **Jan 5, 2027**. Opus 4.7+ tokenizer shrank 1M tokens (~750k → ~555k words); refusals return HTTP 200 (`stop_reason: "refusal"`). | GPT-5/o3 shut down Dec 11, 2026; self-serve fine-tuning ended Dec 15; `gpt-daybreak` retired mid-Dec; `gpt-4o`/`4.1` shut down **Jan 14, 2027**. **GPT-6.3 Astra** (Dec 11) drops `reasoning.mode: "pro"` and `service_tier: "ultrafast"`; GPT-6 requires Responses API for tools, rejects sampling/logprobs, and appends top-level `instructions` **after `input` (uncached)**. | `gemini-3.8`/`3.6-flash` **double on Jan 1, 2027** (`$0.75/$3.75` → `$1.50/$7.50`; migrate to **`gemini-helium`**). Explicit `cachedContents` unsupported on Gemini 4 Carbon; `temperature`/`top_p`/`top_k` ignored; `thinking_level` replaces `thinking_budget`; `max_output_tokens` caps thinking + output combined. | Same Gemini 4 / Helium thinking & output semantics; `gemini-2.5` retired Oct 20, 2026; `gemini-3.6`/`3.7-flash` retire **Jan 28, 2027**. | Bedrock Opus 4.1 retires **Jan 8, 2027**; Claude 5.6 lacks non-US Bedrock EU/JP/AU profiles (unless `global` prefix) and Resumable Messages omits Bedrock 5.6. Global profiles can add Regions dynamically. |

*(Also watch year-end & Q1 vendor cutoffs outside the big three: Mistral `codestral-25-08` and Moonshot legacy K2 API models retire **December 31, 2026**, and Cohere `parse-v5.0` deprecates **February 15, 2027**.)*

Notice three cross-platform hazards teams routinely miss:

1. **Google AI Studio's HTTP-200 silent reroute (and Anthropic 5.6's classifier redirects):** Unlike hard `404` retirements, Google AI Studio silently redirects calls to retired IDs (`gemini-2.5-pro`, `gemini-2.5-flash`, `gemini-4-argon`) to different model families with zero error code—and Anthropic's December 21, 2026 **Claude 5.6** launch introduced automated classifiers that redirect biology, cryptography/math, and Opus 5.6 LLM-pretraining requests back to `5.5`/`5` checkpoints. Unless your runtime audits the served model string, your first alert is a broken parser, eval drift, or a latency spike.
2. **Independent partner calendars:** Anthropic's `claude-sonnet-4-5-20250929` retired November 30, 2026 on Anthropic-operated platforms while remaining deprecated on Bedrock `bedrock-runtime`; `gemini-4-argon` auto-routed December 15, 2026 on AI Studio while staying guaranteed through October 13, 2027+ on Vertex AI. Always pin dates by **(provider surface, model ID)**, never by model name alone.
3. **Bedrock's 15-day Legacy inactivity lockout:** Under Bedrock's post-September 7, 2026 lifecycle policy, low-frequency monthly batch jobs, staging environments, or disaster-recovery fallbacks sitting on a `LEGACY` model can lose access prematurely after 15 idle days unless you run a periodic heartbeat while migrating.

## Why pinned snapshots still drift underneath your application

Even when your pinned snapshot ID and weights never change, four verified mechanisms create observable drift:

1. **Mutable serving infrastructure around fixed weights:** [Anthropic's model versioning documentation](https://platform.claude.com/docs/en/about-claude/models/model-ids-and-versions) explicitly states that the **request router, safety classifiers, and sampling logic** evolve independently of model checkpoints—so refusal rates (`stop_reason: "refusal"` on HTTP 200) or boundary behavior can shift overnight on an unchanged ID.
2. **Dynamic batching and non-batch-invariant GPU kernels:** In [*Defeating Nondeterminism in LLM Inference* (September 2025)](https://thinkingmachines.ai/blog/defeating-nondeterminism-in-llm-inference/), Horace He and the Thinking Machines Lab team refuted the common myth that GPU thread concurrency and atomic adds cause LLM nondeterminism. Standard forward passes use zero atomic adds and are deterministic for identical inputs; nondeterminism enters because production servers pack concurrent requests into variable batch sizes, and **RMSNorm, Matmul (Split-K tile switching), and Attention (chunked prefill, Split-KV)** are not batch-invariant under floating-point non-associativity. Running `Qwen3-235B` 1,000 times at `temperature=0` produced **80 unique completions** (first diverging at token 103); batch-invariant kernels produced **1,000/1,000 bitwise-identical outputs** at ~`1.6x` wall time on `Qwen-3-8B` (explaining why hosted APIs leave batch invariance off).
3. **Non-normal run-to-run variance:** In [*Non-Determinism of "Deterministic" LLM Settings* (`arXiv:2408.04667`, v5 April 2025)](https://arxiv.org/abs/2408.04667), Atil et al. ran 5 hosted LLMs across 8 benchmarks at `temperature=0` with fixed seeds and found accuracy swings up to **15%** across 10 runs (worst-to-best gaps up to **70%**), non-normal accuracy distributions across 20 runs rejecting normality at `p < 10^-9`, and `gpt-4o` 5-run few-shot raw-string agreement (`TARr@5`) dropping to **3%** even when parsed-answer agreement (`TARa@5`) stayed at 94%.
4. **Longitudinal instruction and format drift:** Earlier longitudinal audits ([Chen, Zaharia, & Zou, `arXiv:2307.09009`](https://arxiv.org/abs/2307.09009)) showed identical prompts dropping GPT-4 prime identification from **84% to 51%** between March and June 2023 due to chain-of-thought adherence shifts, while Sclar et al. (ICLR 2024) demonstrated meaning-preserving prompt-format tweaks shifting accuracy by up to **76 percentage points** with weak cross-model transfer.

Finally, stop building drift detectors around `seed` and `system_fingerprint`: OpenAI's Responses API does not implement either field (they exist only on legacy Chat Completions, where `seed` remains beta as of December 2026), and sampling parameters are now rejected or ignored on flagship models across all three labs.

## Phase 1: Call-site inventory, pinning, and runtime response auditing

Move every model binding out of scattered application code into a single version-controlled role registry (`models.yaml`) keyed by logical capability (`extractor.strict`, `agent.coding`, `rag.qa`) storing exact pinned ID, provider surface, API version header (`anthropic-version: 2026-10-21`), and EOL date. Wire daily CI polling against OpenAI's `GET /v1/models` (`shutdown_date`), Bedrock's `GetFoundationModel` + EventBridge lifecycle events, and Anthropic's `GET /v1/models` capability flags.

In production middleware, audit **every response** for silent auto-routing, HTTP-200 refusals, and thinking-token truncation:

```python
import logging
import re
from dataclasses import dataclass
from typing import Any

logger = logging.getLogger("llm.drift_guard")

@dataclass(frozen=True)
class ModelAuditResult:
    requested_model: str
    served_model: str
    model_mismatch: bool
    silent_truncation: bool
    http200_refusal: bool
    thought_ratio: float

def _is_same_model_or_snapshot(requested: str, served: str) -> bool:
    """Match exact ID or dated snapshot only—reject prefix collisions like gpt-5-mini."""
    norm_req = requested.removeprefix("models/")
    norm_served = served.removeprefix("models/")
    if norm_served == norm_req:
        return True
    return bool(re.fullmatch(rf"{re.escape(norm_req)}-(\d{{4}}-\d{{2}}-\d{{2}}|\d{{8}})", norm_served))

def audit_llm_response(
    provider: str,
    requested_model: str,
    response: dict[str, Any],
) -> ModelAuditResult:
    """Detect silent auto-routing, HTTP-200 refusals, and thinking-token starvation."""
    if provider == "anthropic":
        served = response.get("model") or ""
        stop_reason = response.get("stop_reason") or ""
        http200_refusal = stop_reason == "refusal"
        silent_truncation = stop_reason in ("max_tokens", "model_context_window_exceeded")
        usage = response.get("usage") or {}
        out_tok = usage.get("output_tokens") or 0
        details = usage.get("output_tokens_details") or {}
        think_tok = details.get("thinking_tokens") or 0
        thought_ratio = think_tok / max(1, out_tok)
    elif provider == "openai_responses":
        served = response.get("model") or ""
        incomplete = response.get("incomplete_details") or {}
        silent_truncation = incomplete.get("reason") == "max_output_tokens"
        http200_refusal = incomplete.get("reason") == "content_filter" or any(
            (c or {}).get("type") == "refusal"
            for item in (response.get("output") or [])
            for c in ((item or {}).get("content") or [])
        )
        usage = response.get("usage") or {}
        out_tok = usage.get("output_tokens") or 0
        details = usage.get("output_tokens_details") or {}
        reason_tok = details.get("reasoning_tokens") or 0
        thought_ratio = reason_tok / max(1, out_tok)
    elif provider == "gemini":
        served = response.get("modelVersion") or response.get("model") or ""
        if "candidates" in response or "usageMetadata" in response or "promptFeedback" in response:
            # Legacy generateContent payload
            candidates = response.get("candidates") or []
            finish = (candidates[0].get("finishReason") or "") if candidates else ""
            block = (response.get("promptFeedback") or {}).get("blockReason")
            silent_truncation = finish == "MAX_TOKENS"
            http200_refusal = bool(block) or finish in ("SAFETY", "PROHIBITED_CONTENT", "SPII")
            usage = response.get("usageMetadata") or {}
            thought_tok = usage.get("thoughtsTokenCount") or 0
            raw_out_tok = usage.get("candidatesTokenCount") or 0
        else:
            # Gemini Interactions API (/v1beta/interactions)
            status = response.get("status") or ""
            silent_truncation = status == "incomplete"
            http200_refusal = status == "failed"
            usage = response.get("usage") or {}
            thought_tok = usage.get("total_thought_tokens") or 0
            raw_out_tok = usage.get("total_output_tokens") or 0
        thought_ratio = thought_tok / max(1, thought_tok + raw_out_tok)
    else:
        raise ValueError(f"Unsupported provider: {provider}")

    model_mismatch = bool(served) and not _is_same_model_or_snapshot(requested_model, served)
    if model_mismatch:
        logger.error(
            "SILENT_MODEL_REROUTE requested=%s served=%s provider=%s",
            requested_model,
            served,
            provider,
        )
    return ModelAuditResult(
        requested_model=requested_model,
        served_model=served,
        model_mismatch=model_mismatch,
        silent_truncation=silent_truncation,
        http200_refusal=http200_refusal,
        thought_ratio=round(thought_ratio, 4),
    )
```

## Phase 2: Mine stratified golden slices from production traces

Public leaderboards fail to predict enterprise migration regressions. Export real production logs (using [Langfuse](/tools/langfuse) or [Braintrust](/tools/braintrust) datasets) into **150–400 stratified test cases** across five slices:

1. **Happy-path representative traffic (35%–40%):** Frequency-weighted prompts across languages, regions, and user tiers.
2. **Edge and long-context payloads (15%–20%):** Top-95th-percentile inputs, messy tables, and multi-turn transcripts (exposing tokenizer shifts like Opus 4.7+ and silent context truncation).
3. **Structured-output and tool-calling contracts (20%):** Nested schemas, multi-tool turns, and zero-tool queries (checking for over-calling when replacing deprecated forced `tool_choice`).
4. **Refusal, IDK, and safety-boundary probes (15%):** Benign domain queries containing security, medical, or bio terminology (catching false-positive `stop_reason: "refusal"` spikes), paired with true out-of-scope inputs that *must* abstain.
5. **Historical production regressions (10%–15%):** Past parser crashes, leaked meta-phrases, and customer-reported incidents permanently frozen as regression cases.

Before comparing models with an automated LLM judge, calibrate its true-positive and false-positive rates against 50–100 human-labeled outputs drawn across candidate models (following our [statistical agent reliability guide](/guides/evaluation/statistical-agent-reliability-pass-k-trace-error-analysis)). In [Verint Systems' 2026 EOL migration framework (`arXiv:2604.27082`)](https://arxiv.org/abs/2604.27082) across **5.3 million monthly contact-center RAG interactions**, off-the-shelf RAGAS `faithfulness` exhibited a `0.750` false-positive rate and `ragas_correctness` hit `0.688`, whereas a source-grounded judge cut FPR to `0.375` on internal QA (`0.100` on HotpotQA) and enabled Bayesian posterior confidence intervals over paired model deltas.

## Phase 3: Decoupled two-step evaluation (Raw Swap first, recalibrate second)

**Never change the model and the prompt in the same first experiment.** Split offline evaluation cleanly into two runs (automated in CI with [Promptfoo](/tools/promptfoo) or your repo harness):

### Step 3A: Raw Swap Eval (unmodified prompt)

Apply **only** the minimal API-schema translation required to avoid HTTP `400` errors (dropping removed sampling params, converting `budget_tokens` to `effort`/`thinking_level`, moving GPT-6.2 tools to Responses API, removing assistant prefills). Keep system instructions and few-shot examples byte-for-byte identical, run at least **3 trials per task** to absorb non-normal variance, and evaluate:

- **Hard contract gates (~100% pass required):** JSON/XML schema validity (Verint eliminated both OpenAI GPT-OSS candidates immediately at this gate), valid tool arguments, zero `400` errors.
- **Behavioral drift metrics:** Refusal/IDK flips, `p50`/`p95` completion and thinking-token inflation, `p50`/`p95` TTFT and latency (Verint disqualified `Claude 3.5 Sonnet` on median latency `1.73s–1.89s` vs. `1.06s–1.19s` baseline), style-rule compliance, and multi-run stability (`TARa@3`).
- **Calibrated paired accuracy CI:** Paired differences against the current pinned model on every stratum.

### Step 3B: Targeted effort and prompt recalibration (only where Step 3A shows gaps)

Two 2025–2026 empirical studies prove why you should treat prompt rewrites as a targeted scalpel rather than an automatic step:

- **When unmodified prompts win:** On Verint's 5.3M monthly-interaction RAG QA service ([`arXiv:2604.27082`](https://arxiv.org/abs/2604.27082)), the unmodified baseline prompt transferred cleanly to `Qwen3-32B` (reasoning off) and `Nova 2 Lite`. Turning reasoning *on* for `Qwen3-32B` increased style violations from **`2.1%` to `7.5%`**, and automated **DSPy MIPROv2 optimization failed to generalize**—boosting basic-set scores only by tripling `"I don't know"` refusals (`2.1%` → `6.4%–7.5%`) while slightly hurting HotpotQA.
- **When calibrated prompt transfer is essential:** On complex coding and agentic harnesses, Wang et al. (*PromptBridge*, `arXiv:2512.01420`) measured sharp cross-model drift even when *upgrading* models (`GPT-4o → o3` lost `-6.10 pp` on HumanEval; `GPT-5 → Llama-3.1-70B-Instruct` lost `-10.77 pp`), and showed calibrated transfer recovered **`+27.39%` relative** on SWE-Bench Verified (`o4-mini → o3`) and **`+39.44%` relative** on Terminal-Bench (`GPT-4o → o3`) over direct transfer—while an uncalibrated `GPT-5 Optimizer` actually underperformed direct transfer on `GPT-4o`.

Sweep reasoning effort first (see [reasoning effort and test-time compute budgeting](/guides/advanced/reasoning-effort-test-time-compute-budgeting)), then apply only concrete provider fixes (such as moving reusable GPT-6.2 instructions out of top-level `instructions` into the first `developer` message in `input` to restore prompt caching, or setting Anthropic `thinking.display: "updates"` if your UI expects inter-tool progress text), always re-testing on a held-out split.

## Phase 4: Async shadow traffic with write-tool side-effect isolation

Before shifting live users, shadow **5%–20% of live traffic** asynchronously for 24–72 hours (or ≥5,000 requests) so real user phrasing, payload sizes, and peak-load batching hit the candidate without affecting user latency or responses.

**Hard safety invariant:** Never allow a shadow invocation to execute mutating tools (database writes, Stripe charges, outbound emails, ticket mutations). Use **decision-point shadowing**—replay recorded turn histories to the candidate with dry-run stubs verifying proposed tool names and arguments—or enforce a dispatcher hard block whenever `is_shadow=True` and `tool.mutates_state`:

```python
import asyncio
import json
from collections.abc import Awaitable, Callable
from dataclasses import dataclass
from typing import Any

@dataclass(frozen=True)
class ShadowDiffRecord:
    trace_id: str
    prod_model: str
    cand_model: str
    schema_valid_prod: bool
    schema_valid_cand: bool
    tool_match: bool
    refusal_flip: bool
    latency_ratio: float | None
    output_token_ratio: float | None
    error: str | None = None

def _canonical_tools(result: dict[str, Any]) -> list[tuple[str, str]]:
    """Compare both tool names and canonicalized arguments."""
    return sorted(
        (t.get("name", ""), json.dumps(t.get("arguments"), sort_keys=True))
        for t in (result.get("tool_calls") or [])
    )

async def run_shadow_comparison(
    trace_id: str,
    request_payload: dict[str, Any],
    cand_model: str,
    prod_result: dict[str, Any],
    call_candidate_dry_run: Callable[[dict[str, Any], bool], Awaitable[dict[str, Any]]],
    validate_schema: Callable[[dict[str, Any]], bool],
    emit_diff: Callable[[ShadowDiffRecord], Awaitable[None]],
    timeout_s: float = 30.0,
) -> None:
    """Async shadow runner; passes is_shadow=True out-of-band to keep payload clean."""
    try:
        cand_result = await asyncio.wait_for(
            call_candidate_dry_run(request_payload, True),
            timeout=timeout_s,
        )
    except Exception as exc:
        await emit_diff(
            ShadowDiffRecord(
                trace_id=trace_id,
                prod_model=prod_result["model"],
                cand_model=cand_model,
                schema_valid_prod=validate_schema(prod_result),
                schema_valid_cand=False,
                tool_match=False,
                refusal_flip=False,
                latency_ratio=None,
                output_token_ratio=None,
                error=f"{type(exc).__name__}: {exc}",
            )
        )
        return

    await emit_diff(
        ShadowDiffRecord(
            trace_id=trace_id,
            prod_model=prod_result["model"],
            cand_model=cand_result.get("model") or cand_model,
            schema_valid_prod=validate_schema(prod_result),
            schema_valid_cand=validate_schema(cand_result),
            tool_match=(_canonical_tools(prod_result) == _canonical_tools(cand_result)),
            refusal_flip=(
                bool(prod_result.get("is_refusal", False))
                != bool(cand_result.get("is_refusal", False))
            ),
            latency_ratio=cand_result["latency_ms"] / max(1.0, prod_result["latency_ms"]),
            output_token_ratio=cand_result["output_tokens"] / max(1, prod_result["output_tokens"]),
        )
    )
```

## Phase 5: Sticky-session canary rollout and 3-horizon rollback gates

Promote live traffic progressively—**`1%` (2–4h) → `5%` (12–24h) → `25%` (24–48h) → `100%`**—keeping the previous pinned model warm for 7 days (or until EOL) as an instant fallback.

**Always enable sticky routing by `conversation_id` or `user_id` during multi-turn canaries.** Flipping models mid-conversation breaks KV prompt caches and triggers thinking-block drops on both Claude Opus 5.5/5.6 and OpenAI GPT-6.2/6.3. Gateways such as [Portkey](/tools/portkey) support weighted sticky load balancing natively (`"sticky": {"enabled": true, "hash_fields": ["metadata.conversation_id"]}`), while [LiteLLM](/tools/litellm) provides weighted routing paired with automatic deployment cooldown (`allowed_fails`, `cooldown_time`) and fallback lists (if self-hosting either proxy, confirm you have applied December 2026's security patches: LiteLLM `1.108.33+` / `1.115.1+`, and Portkey OSS past `v1.15.2` for `CVE-2026-156320`).

Automate promotion and rollback across three distinct observation horizons:

| Horizon | Window | Signals compared vs. concurrent stable baseline | Automated gate action |
| --- | --- | --- | --- |
| **Horizon 1: Immediate contract & safety** | Rolling `1–5 min` (`n >= 30`) | `4xx`/`5xx`/timeouts, JSON/tool-schema failures, `model_mismatch`, `silent_truncation`, HTTP-200 refusals, `p95` latency | **Instant auto-rollback to 0%** on any `model_mismatch` (`>0`), `>+1.0 pp` error delta (or `>2.0%` absolute), `>+0.5 pp` schema failure, `>2x` (with `>=+0.5 pp` noise floor) or `>+1.5 pp` refusal/truncation spike, or `>1.5x` p95 latency breach. |
| **Horizon 2: Short-term quality, cache & tokens** | Rolling `15 min – 6 hours` (`n >= 200` sampled) | Calibrated online judge pass rate (`5%–10%` sample), mean output/thinking tokens, prompt-cache hit rate, multi-turn retry loops | **Auto-halt & rollback** if calibrated judge drops `<-2.0 pp` (below 90% CI), mean completion tokens inflate `>+35%` unapproved, or prompt-cache hit rate drops `>-20 pp`. |
| **Horizon 3: Long-term product outcomes** | Rolling `24 hours – 7 days` (sticky cohorts) | End-to-end task completion, human escalations, user regenerates / thumbs-down, downstream support defects | **Freeze weight & trigger incident review / rollback** on sustained `>-1.5 pp` task completion drop (`p < 0.05`) or `>+1.0 pp` escalation climb. |

```python
from dataclasses import dataclass

@dataclass(frozen=True)
class WindowMetrics:
    n: int
    error_rate: float
    schema_fail_rate: float
    refusal_rate: float
    truncation_rate: float
    p95_latency_ms: float
    mean_output_tokens: float
    cache_hit_rate: float
    model_mismatch_count: int = 0

def _rate_spiked(base: float, cand: float) -> bool:
    """Trigger on >+1.5 pp absolute OR (>2x relative with >=+0.5 pp noise floor)."""
    delta = cand - base
    return delta > 0.015 or (delta >= 0.005 and cand > base * 2.0)

def evaluate_canary_gate(
    baseline: WindowMetrics,
    canary: WindowMetrics,
    min_h1_samples: int = 30,
    min_h2_samples: int = 200,
) -> tuple[str, list[str]]:
    """Return ('PROMOTE' | 'HOLD' | 'ROLLBACK', reasons) for Horizon 1+2 gating."""
    if canary.model_mismatch_count > 0:
        return "ROLLBACK", [f"silent_model_reroute ({canary.model_mismatch_count} responses)"]

    if canary.n < min_h1_samples or baseline.n < min_h1_samples:
        return "HOLD", [
            f"insufficient_h1_samples (canary={canary.n}, baseline={baseline.n} < {min_h1_samples})"
        ]

    reasons: list[str] = []
    if canary.error_rate - baseline.error_rate > 0.01 or canary.error_rate > 0.02:
        reasons.append(f"error_rate_spike ({canary.error_rate:.3f} vs {baseline.error_rate:.3f})")
    if canary.schema_fail_rate - baseline.schema_fail_rate > 0.005:
        reasons.append(
            f"schema_fail_spike ({canary.schema_fail_rate:.3f} vs {baseline.schema_fail_rate:.3f})"
        )
    if _rate_spiked(baseline.refusal_rate, canary.refusal_rate):
        reasons.append(f"refusal_spike ({canary.refusal_rate:.3f} vs {baseline.refusal_rate:.3f})")
    if _rate_spiked(baseline.truncation_rate, canary.truncation_rate):
        reasons.append(
            f"truncation_spike ({canary.truncation_rate:.3f} vs {baseline.truncation_rate:.3f})"
        )
    if baseline.p95_latency_ms > 0 and canary.p95_latency_ms > baseline.p95_latency_ms * 1.5:
        reasons.append(
            f"p95_latency_regression ({canary.p95_latency_ms:.0f}ms vs {baseline.p95_latency_ms:.0f}ms)"
        )

    # Horizon 2 checks run only once both arms clear the n >= 200 sample floor
    if canary.n >= min_h2_samples and baseline.n >= min_h2_samples:
        if baseline.mean_output_tokens > 0 and canary.mean_output_tokens > baseline.mean_output_tokens * 1.35:
            reasons.append(
                f"token_inflation ({canary.mean_output_tokens:.0f} vs {baseline.mean_output_tokens:.0f})"
            )
        if baseline.cache_hit_rate - canary.cache_hit_rate > 0.20:
            reasons.append(
                f"cache_hit_collapse ({canary.cache_hit_rate:.2f} vs {baseline.cache_hit_rate:.2f})"
            )

    return ("ROLLBACK", reasons) if reasons else ("PROMOTE", [])
```

Integrate this workflow into your broader [production LLM deployment checklist](/guides/mlops/deploying-llms-to-production) and [LLM observability pipeline](/guides/mlops/llm-observability-production) so every quarterly provider retirement becomes a boring, reversible configuration rollout instead of an emergency rewrite.

## Continue exploring

- [Deploying LLMs to Production: Architecture, Reliability, and Rollout](/guides/mlops/deploying-llms-to-production) — End-to-end production readiness covering timeouts, fallbacks, rate-limit queues, and secrets.
- [LLM Observability in Production: Traces, Evals, Cost, and Feedback](/guides/mlops/llm-observability-production) — Capturing spans, model versions, and live failure traces that seed golden migration datasets.
- [Statistical Agent Reliability: pass@k vs pass^k, Trace Error Analysis, and Variance-Aware CI Gates](/guides/evaluation/statistical-agent-reliability-pass-k-trace-error-analysis) — Calibrating binary LLM judges and computing paired statistical CIs for model swaps.
- [Production Model Routing: Cut Cost Without Hiding Regressions](/guides/concepts/production-model-routing) — Shadow-mode routing, gateway weights, and safe fallback hierarchies.
