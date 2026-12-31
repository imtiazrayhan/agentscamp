---
title: "Frontier-to-Small-Model Distillation and Synthetic-Data Flywheel"
seoTitle: "LLM Distillation & Synthetic-Data Flywheel in Production"
description: "Build a compliant frontier-to-small-model distillation flywheel: ToS & license gates, rejection sampling, model-collapse guards, on-policy KL, and cascades."
author: "Imtiaz Rayhan"
date: "2026-12-06"
updated: "2026-12-31"
reviewed: "2026-12-31"
color: "green"
depth: cornerstone
topics: ["mlops-ai-infra", "data-ml", "llm-app-dev"]
audience: ["ai-engineers", "developers"]
tags: ["distillation", "synthetic-data", "small-language-models", "lora", "model-collapse", "cascades"]
keywords: ["llm distillation workflow", "synthetic data flywheel", "open weight teacher license", "on-policy distillation trl", "prevent model collapse", "confidence gated llm cascade"]
summary: "Updated Dec 31, 2026: Replacing a frontier LLM pipeline with a fine-tuned 4B–32B student takes more than LoRA on logged completions. With OpenAI ending self-serve fine-tuning job creation (Dec 15, 2026), teams pair permissive open-weight teachers with verifier-filtered rejection sampling, collapse guards, on-policy KL distillation, and confidence-gated cascades."
keyTakeaways:
  - "Proprietary on-platform distillation closed while ToS enforcement tightened: OpenAI ended new self-serve fine-tuning job creation on December 15, 2026 (gpt-4.1 fine-tunes shut down Jan 14, 2027), Anthropic's October 2026 defenses showed summarized vs. full Opus 4.8 traces drop student SWE-bench Verified by 8.6 pp (80.4% to 71.8%), and Opus 5.6 (Dec 21, 2026) redirects LLM pretraining queries."
  - "License compliance is an ingestion-time gate, not a post-training audit: DeepSeek-R1/V3/V4.1-Flash (MIT), Ant Ling-3.3-flash (MIT), Qwen3 (Apache 2.0), Meta Muse Glimmer 1.5 (Apache 2.0), and NVIDIA Nemotron allow commercial distillation cleanly—whereas late-Dec 2026 MaaS-gated releases (Mistral 5 Flash >$1B, Z.ai GLM-5.4 >$1B, Tencent Hy4.1-flash >$50M/100M MAU), Qwen2.5-3B, Mistral Large 2411 (MRL-0.1), and Llama 3.1/4 naming clauses carry real restrictions."
  - "Distilling from a stronger teacher decisively beats running direct RL on small base models: DeepSeek-R1 SFT distillation lifted Qwen2.5-32B AIME 2024 pass@1 by +25.6 pp over 10K+ RL steps (72.6% vs. 47.0%), and Qwen3 on-policy KL distillation beat direct RL on 8B across every benchmark at ~1/10th the GPU hours (1,800 vs. 17,920)."
  - "Synthetic data does not inevitably cause model collapse: Shumailov et al. proved recursive data replacement diverges linearly, whereas Gerstgrasser et al. proved retaining real seed data via data accumulation caps test error at a finite bound (~1.645x single-step error)."
  - "Filter synthetic rollouts with deterministic executable verifiers (schemas, SQL, unit tests) before narrow binary judges (or single-pass decision models like Gemini Decision 2 / Nemotron 3.5 Decision 8B / Clef 2), and deduplicate lexically and semantically so head queries do not starve rare tail intents."
  - "Never cut over 100% cold: validate the student in async shadow mode with paired confidence intervals, then deploy as the fast front tier of a verifier- and token-quantile-gated cascade (avoiding length-biased sequence logprobs) whose escalations feed the next training cycle."
howtoSteps:
  - name: "Enforce teacher license provenance and PII redaction at trace ingestion"
    text: "Tag every logged trace with teacher_model, license_id, and distillable status; scrub PII before persistence; and replay production prompts through permissive MIT or Apache 2.0 open-weight teachers rather than ToS-restricted proprietary outputs."
  - name: "Run verifier-guided best-of-N rejection sampling on real production prompts"
    text: "Sample diverse completions with full teacher reasoning traces at non-zero temperature, orchestrating stratified coverage with declarative synthetic-data pipelines such as NeMo Data Designer."
  - name: "Apply deterministic verifiers, deduplication, and data-accumulation collapse guards"
    text: "Gate candidates on executable schemas, SQL, and unit tests before calibrated binary judges; run exact, MinHash, and embedding deduplication; and accumulate new verified data alongside an immutable real seed vault."
  - name: "Train with SFT/LoRA, then on-policy KL distillation and optional targeted GRPO"
    text: "Fine-tune all linear projections via LoRA first, add on-policy logit distillation when teacher and student share a tokenizer family, and apply lightweight GRPO only for verifiable formatting or tool invariants."
  - name: "Validate in async shadow mode and deploy as a confidence-gated cascade"
    text: "Run paired non-inferiority checks on live mirrored traffic, then serve the student front tier behind deterministic verifiers and token-level quantile uncertainty (Chow-Quantile), feeding escalations back into the reservoir."
faq:
  - q: "Can I legally distill Claude, GPT, or Gemini API outputs into a self-hosted open-weight model?"
    a: "No for competing generative models unless you hold explicit written permission. Anthropic's Commercial Terms (§D.4), OpenAI's Services Agreement (§3.3(e), except a narrow Permitted Exception for non-distributed internal classifiers/embeddings or OpenAI's own fine-tuning), and Google's Gemini API Additional Terms all prohibit using API outputs to train competing models. Instead, log your own sanitized user prompts and replay them through legally permissive open-weight teachers such as DeepSeek-R1/V3 (MIT), Qwen3 (Apache 2.0), or NVIDIA Nemotron."
  - q: "Is OpenAI's on-platform Model Distillation still a viable default?"
    a: "No for new production pipelines. Per OpenAI's official deprecations schedule, self-serve fine-tuning closed to new organizations on May 7, 2026, hosted Evals shut down on November 30, 2026, all new self-serve fine-tuning job creation ended on December 15, 2026, and gpt-4.1 / gpt-4.1-mini fine-tunes shut down on January 14, 2027. Teams building durable distillation flywheels standardize on open-weight teachers and self-hosted or serverless student endpoints."
  - q: "Which open-weight teacher licenses have hidden commercial distillation traps?"
    a: "Watch three common traps. First, Qwen3 is uniformly Apache 2.0, but Qwen2.5 splits across three licenses: 3B is non-commercial research-only and 72B caps commercial use at 100M MAU with attribution. Second, Mistral Large 2411 uses MRL-0.1, whose research-only restriction explicitly extends to model Outputs (§4.2). Third, Meta Llama 3.1/4 allows distillation into other models under 700M MAU, but if you distribute or make the resulting student available, you must display 'Built with Llama' and prefix the student's name with 'Llama'."
  - q: "Should I run GRPO reinforcement learning directly on a 7B–32B base model instead of distilling?"
    a: "No—distill from a stronger teacher first. In DeepSeek-R1 Table 16, SFT distillation on 800k teacher traces beat 10K+ steps of direct RL on Qwen2.5-32B by +25.6 percentage points on AIME 2024 (72.6% vs. 47.0%) and +17.0 pp on LiveCodeBench (57.2% vs. 40.2%). Qwen3 Table 21 further showed on-policy KL distillation on 8B beat direct RL on every benchmark at roughly 1/10th the GPU hours (1,800 vs. 17,920). Save lightweight GRPO for post-distillation format and tool alignment."
  - q: "How do I prevent model collapse across repeated synthetic-data flywheel cycles?"
    a: "Model collapse occurs when you iteratively replace real training data with recursive synthetic generations (Shumailov et al., Nature 2024). Gerstgrasser et al. (COLM 2024) proved that accumulating verified synthetic data alongside an immutable real seed corpus bounds test error forever (~1.645x single-step error). Never overwrite real seed data, never train generation t+1 on unverified student t outputs, and monitor rare tail-slice recall on a frozen real holdout set."
  - q: "Why shouldn't I use average sequence log-probability to trigger frontier escalation in a cascade?"
    a: "Google Research (Gupta et al., 2024) proved that sequence-level log-probability metrics (Chow-Sum and Chow-Average) suffer from severe length bias: long correct reasoning chains look artificially uncertain under summed logprobs, while short fluent hallucinations score deceptively high under averaged logprobs. Combine deterministic executable verifiers with token-level quantile uncertainty (Chow-Quantile) or a lightweight deferral classifier trained on shadow traces."
sources:
  - title: "Commercial Terms of Service (§D.4 Use Restrictions)"
    url: "https://www.anthropic.com/legal/commercial-terms"
    publisher: "Anthropic"
  - title: "Strengthening our defenses against distillation attacks"
    url: "https://www.anthropic.com/news/distillation-defenses"
    publisher: "Anthropic Safeguards"
  - title: "OpenAI Services Agreement (§3.3(e), Permitted Exception)"
    url: "https://openai.com/policies/services-agreement/"
    publisher: "OpenAI"
  - title: "Deprecations — Update to OpenAI's self-serve fine-tuning"
    url: "https://developers.openai.com/api/docs/deprecations"
    publisher: "OpenAI Developer Documentation"
  - title: "Gemini API Additional Terms of Service"
    url: "https://ai.google.dev/gemini-api/terms"
    publisher: "Google"
  - title: "DeepSeek-R1: Incentivizing Reasoning Capability in LLMs via Reinforcement Learning (arXiv:2501.12948)"
    url: "https://arxiv.org/abs/2501.12948"
    publisher: "arXiv (DeepSeek-AI)"
  - title: "Qwen3 Technical Report (arXiv:2505.09388)"
    url: "https://arxiv.org/abs/2505.09388"
    publisher: "arXiv (Qwen Team)"
  - title: "AI models collapse when trained on recursively generated data"
    url: "https://www.nature.com/articles/s41586-024-07566-y"
    publisher: "Nature (Shumailov et al.)"
  - title: "Is Model Collapse Inevitable? Breaking the Curse of Recursion by Accumulating Real and Synthetic Data (arXiv:2404.01413)"
    url: "https://arxiv.org/abs/2404.01413"
    publisher: "arXiv (COLM 2024, Gerstgrasser et al.)"
  - title: "NeMo Data Designer: An Extensible Framework for Multimodal Synthetic Data Generation (arXiv:2609.17699)"
    url: "https://arxiv.org/abs/2609.17699"
    publisher: "arXiv (NVIDIA)"
  - title: "RouteLLM: Learning to Route LLMs with Preference Data (arXiv:2406.18665)"
    url: "https://arxiv.org/abs/2406.18665"
    publisher: "arXiv (UC Berkeley & Anyscale)"
  - title: "Language Model Cascades: Token-level uncertainty and beyond (arXiv:2404.10136)"
    url: "https://arxiv.org/abs/2404.10136"
    publisher: "arXiv (Google Research)"
related: ["guide:finetune-dataset-prep", "guide:finetune-vs-rag-vs-prompt", "guide:production-model-routing", "guide:self-host-vs-api-llm", "glossary:distillation", "glossary:synthetic-data", "glossary:lora", "glossary:small-language-model", "tool:unsloth", "tool:vllm", "tool:sglang", "tool:modal", "tool:openrouter"]
---

Most teams reach the same inflection point a few months after shipping an AI feature on a frontier model: the workflow finally works reliably, traffic scales, and recurring inference spend plus tail latency start dominating unit economics. Reaching for naive [fine-tuning](/guides/mlops/finetune-vs-rag-vs-prompt) rarely fixes it. Tutorials show how to run a [LoRA](/glossary/lora) script on a clean toy JSONL file, while skipping the six engineering gates that decide whether a [distillation](/glossary/distillation) pipeline survives production: **teacher license compliance**, **rejection-sampled trace quality**, **model-collapse prevention**, **on-policy logit alignment**, **shadow parity testing**, and **calibrated cascade escalation**.

Entering 2027 (verified December 31, 2026), the legal and platform landscape has locked in. OpenAI closed self-serve fine-tuning job creation on December 15, 2026, and proprietary labs enforce strict contractual and technical blocks against harvesting their reasoning traces. At the same time, permissive open-weight teachers (DeepSeek-R1/V3/V4.1-Flash, Qwen3, Ant Ling-3.3-flash, NVIDIA Nemotron, and Apache-2.0 Meta Muse Glimmer 1.5 for compact 29.6B students) and modern training/serving stacks ([Unsloth](/tools/unsloth), Hugging Face TRL, [vLLM](/tools/vllm) `v0.36.0`, [SGLang](/tools/sglang), [Modal](/tools/modal)) make distilling a frontier workflow into a fast 4B–32B [small language model](/glossary/small-language-model) practical for small engineering teams.

## Stage 0: Teacher ToS and license compliance (the ingestion gate)

Treat teacher licensing as an **ingestion-time architectural gate**, not a pre-launch legal review. Mixing a single batch of prohibited proprietary outputs into your training lake contaminates the dataset lineage.

The old playbook of distilling GPT-4o into `gpt-4o-mini` inside OpenAI's hosted dashboard is retired: per [OpenAI's official deprecations schedule](https://developers.openai.com/api/docs/deprecations), new organizations lost self-serve fine-tuning access on May 7, 2026, hosted Evals shut down on November 30, 2026, **all new self-serve fine-tuning job creation ended on December 15, 2026**, `gpt-4.1-nano` fine-tunes shut down on October 23, 2026, and `gpt-4.1` / `gpt-4.1-mini` fine-tunes shut down on January 14, 2027.

Meanwhile, proprietary labs pair contractual restrictions with active technical countermeasures. On October 12, 2026, [Anthropic Safeguards](https://www.anthropic.com/news/distillation-defenses) reported that layered defenses—summarized thinking transcripts, two-stage extraction classifiers, and preserved thinking on API accounts created on or after August 31, 2026—cut harvested distillation data by **90% to 99%** (and on December 21, 2026, Claude Opus 5.6 added default safety redirects on LLM-pretraining research queries). Anthropic also published a revealing ablation: training a student on **full reasoning transcripts** from Claude Opus 4.8 scored **`80.4%`** on SWE-bench Verified, whereas training on **summarized reasoning transcripts** dropped the student by **`8.6` percentage points to `71.8%`**. Summarized proprietary outputs are both contractually off-limits and technically inferior to unrestricted open-weight reasoning teachers.

| Teacher family / provider | License or agreement (verified Dec 2026) | Self-hosted generative distillation allowed? | Exact restrictions & operational traps |
| --- | --- | --- | --- |
| **Anthropic Claude** | [Commercial Terms of Service](https://www.anthropic.com/legal/commercial-terms) (§D.4, eff. Jun 17, 2025) | **No** *(without express approval)* | Prohibits building competing products or training competing AI models; technical anti-distillation countermeasures actively degrade harvested traces. |
| **OpenAI API** | [OpenAI Services Agreement](https://openai.com/policies/services-agreement/) (§3.3(e), eff. Jan 1, 2026) | **No** for generative LLMs; **Yes** only for internal non-distributed classifiers/embeddings | `Permitted Exception` covers only non-distributed internal classifiers/embeddings or OpenAI's own fine-tuning services (self-serve job creation ended Dec 15, 2026). |
| **Google Gemini API** | [Gemini API Additional Terms](https://ai.google.dev/gemini-api/terms) (rev. Mar 23, 2026) | **No** | Prohibits developing models that compete with Gemini API or Google AI Studio, or extracting/replicating underlying models. |
| **DeepSeek-R1 / V3 / V4.1-Flash** | **MIT License** | **Yes** *(unrestricted commercial)* | README §7 explicitly confirms commercial use and *"distillation for training other LLMs."* Includes Dec 15, 2026's 1M-context `DeepSeek-V4.1-Flash-1214` (552B MoE); retain MIT copyright notice (note DeepSeek's distilled Llama/Qwen checkpoints inherit base licenses). |
| **Alibaba Qwen3** (`0.6B`–`235B`) | **Apache License 2.0** | **Yes** *(unrestricted commercial)* | Uniform Apache 2.0 across all open-weight sizes with native thinking/non-thinking traces and zero MAU cap or naming prefix. |
| **Meta Muse Glimmer 1.5 / Ant Ling-3.3-flash** | **Apache 2.0** / **MIT** (Dec 2026) | **Yes** *(unrestricted commercial)* | Clean permissive late-Dec 2026 additions: Meta's `29.6B` dense `Muse Glimmer 1.5` (Apache 2.0, QAD 4-bit weights) as a strong student, and Ant InclusionAI's `564B` `Ling-3.3-flash` (MIT) as a 1M-context teacher. |
| **Late-2026 MaaS-gated MoEs** *(Mistral 5 Flash, Z.ai GLM-5.4, Tencent Hy4.1-flash)* | Custom commercial gates (Dec 2026) | **Verify commercial threshold first** | Mistral 5 Flash and GLM-5.4 carry >`$1B` revenue / MaaS review gates, and Tencent `Hy4.1-flash` caps free commercial use at `>$50M` revenue / `100M` MAU — audit before putting in a commercial flywheel. |
| **Alibaba Qwen2.5** *(split trap)* | **3 distinct licenses** by size | **Depends on size** | `0.5B/1.5B/7B/14B/32B` are Apache 2.0; **`Qwen2.5-72B`** caps commercial use at `100M` MAU with `"Built with Qwen"` / `"Improved using Qwen"` attribution; **`Qwen2.5-3B`** is **non-commercial research-only**. |
| **Meta Llama 3.1 / 4** | Llama 4 Community License (eff. Apr 5, 2025) | **Yes** *(with naming & MAU conditions)* | Permitted under `700M` MAU (§2), but if you distribute or make the distilled student available (§1.b.i), you must display `"Built with Llama"` **and prefix the student's name with `"Llama"`** (even if the student architecture is Qwen or Mistral). |
| **NVIDIA Nemotron** | NVIDIA Open Model License | **Yes** *(commercial)* | Explicitly states NVIDIA claims no ownership of outputs and *"An output is not a Derivative Model"* (subject to preserving equivalent safety guardrails). |
| **Mistral AI** *(split trap)* | Apache 2.0 vs. **`MRL-0.1`** | **Depends on model** | `Mistral Small 3.1 24B` and `Mixtral` are Apache 2.0; **`Mistral Large 2411`** uses `MRL-0.1`, whose §3.2 and §4.2 restrict **Outputs** to research use only. |

If your live production tier currently runs a proprietary frontier model, you still have a clean legal migration path: **your sanitized user prompts and human-verified ground-truth outcomes belong to you, not the model vendor.** Harvest those prompts, scrub PII, and replay them through a permissive MIT or Apache 2.0 open-weight teacher (enforcing fail-closed routing via [OpenRouter](/tools/openrouter)'s `provider: { enforce_distillable_text: true }` when using hosted inference endpoints).

## The six-stage distillation and synthetic-data flywheel

```text
[Stage 1: Production Trace Harvesting + PII Scrubbing + Provenance Gate]
       │  (immutable real seed vault + frozen holdout split; block ToS teachers)
       ▼
[Stage 2: Permissive Teacher Rollouts + Best-of-N Rejection Sampling]
       │  (MIT/Apache teacher; N candidates @ T=0.6–0.7; full reasoning traces)
       ▼
[Stage 3: Deterministic Verifiers -> Dedup -> Accumulation Collapse Guard]
       │  (schema/SQL/unit tests first; MinHash + embedding dedup; never replace real seeds)
       ▼
[Stage 4: Student Training (SFT/LoRA -> On-Policy KL Distillation -> Optional GRPO)]
       │  (4B–32B dense or 30B-A3B MoE via TRL + Unsloth)
       ▼
[Stage 5: Async Shadow-Mode Parity Evaluation on Live Production Traffic]
       │  (paired bootstrap/McNemar CI vs. teacher + latency + calibration curve)
       ▼
[Stage 6: Verifier + Token-Quantile Confidence Cascade -> Escalations Feed Stage 1]
          (student handles 75%–90%; low-confidence/verifier fails escalate to frontier
           -> verified escalations accumulate into the next distillation round)
```

### Stage 1: Harvest full decision boundaries and tag provenance

Do not log only `(user_message, assistant_reply)`. Persist the entire decision boundary: exact system prompt hash, user prompt, retrieved RAG chunks, tool schemas, tool-call arguments, tool outputs, token logprobs, latency, and downstream outcome signals (user edits, retries, API success/failure).

Attach explicit metadata (`teacher_model`, `license_id`, `distillable: bool`) before writing to your training lake, run deterministic PII and secret redaction (API keys, emails, SSNs, tenant identifiers) so student weights never memorize sensitive customer data, and partition raw traces strictly by **user, tenant, or time** into `train_pool` and an untouched `holdout_eval` split (see [preparing a fine-tuning dataset](/guides/mlops/finetune-dataset-prep) for leakage prevention).

### Stage 2: Best-of-N rejection sampling with full teacher traces

Generating a single greedy completion per prompt leaves substantial student quality on the table. Both STaR (Zelikman et al., 2022) and Rejection Sampling Fine-Tuning (Yuan et al., 2023) established that sampling **`N` diverse completions per prompt at non-zero temperature** (typically `T = 0.6–0.7`) and keeping only distinct verified solutions drives much steeper small-model gains than repeating a single greedy trace.

In [`DeepSeek-R1` (`arXiv:2501.12948`)](https://arxiv.org/abs/2501.12948) (§B.3.3), DeepSeek's 800k curated SFT set combined **~600k rejection-sampled reasoning traces** (filtered by rule-based verifiers, a generative judge for open-ended reasoning, and readability checks rejecting mixed-language or malformed traces) with **~200k non-reasoning traces** that deliberately **omitted chain-of-thought on trivial queries** so distilled students would not overthink simple inputs.

To cover rare domain personas, edge-case schemas, and underrepresented languages without fragile ad-hoc Python scripts, orchestrate [synthetic data](/glossary/synthetic-data) with declarative DAG frameworks such as [NVIDIA NeMo Data Designer (`arXiv:2609.17699`, Apache 2.0)](https://arxiv.org/abs/2609.17699), which combines statistical sampler columns, LLM generation columns, programmatic validators, and judge columns with a preview-before-scale loop. Always keep **full** teacher reasoning traces for complex tasks rather than summarized reasoning, avoiding the `-8.6 pp` fidelity drop Anthropic observed.

### Stage 3: Deterministic verifiers, deduplication, and model-collapse guards

Filter candidates in strict order of fidelity:

1. **Deterministic executable verifiers first (mandatory):** JSON Schema / Pydantic validation, SQL parsing and execution against a read-only sandbox, AST/typechecker/unit tests, and tool-argument business invariants. DeepSeek-R1 (§B.5) documented concrete **reward hacking** when neural helpfulness reward models ran unchecked (reward climbed while CodeForces accuracy fell).
2. **Narrow binary judges second:** Reserve LLM judges strictly for subjective criteria that cannot be expressed in code, validated separately for TPR and TNR against a human-labeled test split.
3. **Lexical + semantic deduplication:** Run exact hashing, MinHash/LSH, and embedding-cluster deduplication so best-of-`N` rollouts do not drown rare tail intents in 50 paraphrases of easy head queries.

#### Preventing model collapse mathematically: accumulation over replacement

A widespread myth says synthetic data inevitably triggers model collapse. Read the two canonical papers together:

- [**Shumailov et al. (*Nature*, July 2024)**](https://www.nature.com/articles/s41586-024-07566-y) proved that iteratively **replacing** real training data with recursive synthetic generations erases distribution tails and drives models to degenerate low-variance modes.
- [**Gerstgrasser et al. (COLM 2024, `arXiv:2404.01413`)**](https://arxiv.org/abs/2404.01413) (Theorem 2, proved analytically for ridgeless linear regression with label noise variance `sigma^2`, feature dimension `d`, and `T >= d + 2` samples per generation, and empirically validated on LLMs, VAEs, and GMMs) showed that while **data replacement** makes test error diverge linearly with generation `n` (`E_replace = (sigma^2 * d / (T - d - 1)) * n`), **data accumulation**—keeping the original real seed corpus alongside newly verified synthetic generations—caps test error at a **finite ceiling independent of `n`**:

```text
E_accum(n) = (sigma^2 * d / (T - d - 1)) * sum_{i=1..n}(1 / i^2)
          <= (sigma^2 * d / (T - d - 1)) * (pi^2 / 6)   # ~1.645x single-step error
```

Enforce three collapse-prevention invariants on every flywheel cycle: (1) **never drop or overwrite your immutable real seed reservoir**, (2) **never train generation `t + 1` on unverified outputs from student `t`** (labels must come from the stronger teacher or pass a deterministic ground-truth verifier), and (3) **track tail-slice recall** (rare tool calls, edge classes, long-tail languages) on the frozen real holdout set every round.

### Stage 4: SFT/LoRA, on-policy logit distillation, and optional GRPO

Do **not** skip distillation and try to run pure GRPO reinforcement learning directly on a 7B–32B base model. Two landmark benchmark tables prove how decisively frontier-teacher distillation outperforms cold small-model RL:

#### DeepSeek-R1 distillation vs. direct RL on `Qwen2.5-32B-Base` (`arXiv:2501.12948`, Table 16)

| Model (same `Qwen2.5-32B-Base` starting weights) | Method | AIME 2024 `pass@1` | AIME 2024 `cons@64` | MATH-500 `pass@1` | GPQA Diamond `pass@1` | LiveCodeBench `pass@1` |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| `Qwen2.5-32B-Zero` | Direct large-scale RL (`>10K` steps) | `47.0%` | `60.0%` | `91.6%` | `55.0%` | `40.2%` |
| **`DeepSeek-R1-Distill-Qwen-32B`** | **SFT distillation (800k teacher traces)** | **`72.6%` (+25.6 pp)** | **`83.3%` (+23.3 pp)** | **`94.3%` (+2.7 pp)** | **`62.1%` (+7.1 pp)** | **`57.2%` (+17.0 pp)** |

Even smaller students capture massive fractions of a 671B teacher's performance: `DeepSeek-R1-Distill-Qwen-7B` reached `55.5%` AIME 2024 `pass@1` (`92.8%` MATH-500) and `Distill-Qwen-14B` hit `69.7%` AIME 2024 (`53.1%` LiveCodeBench) via just 2–3 epochs of SFT.

#### Qwen3 on-policy KL distillation vs. direct RL on `Qwen3-8B` (Table 21)

When teacher and student share a tokenizer family (for example, `Qwen3-32B` or `Qwen3-235B-A22B` distilling into `Qwen3-4B` or `Qwen3-8B`), the [Qwen3 Technical Report (`arXiv:2505.09388`)](https://arxiv.org/abs/2505.09388) shows **on-policy logit distillation**—sampling completions from the student itself and aligning token logits via KL divergence against the teacher—fixes train-vs-inference exposure bias at a fraction of RL compute:

| Stage on identical off-policy distilled `Qwen3-8B` | GPU hours | AIME'24 (`pass@64`) | AIME'25 (`pass@64`) | MATH-500 | LiveCodeBench v5 | GPQA-Diamond |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Off-policy SFT distillation baseline | — | `55.0` (`90.0`) | `42.8` (`83.3`) | `92.4` | `42.0` | `55.6` |
| + Direct Reinforcement Learning | `17,920` | `67.6` (`90.0`) | `55.5` (`83.3`) | `94.8` | `52.9` | `61.3` |
| **+ On-policy distillation (teacher KL)** | **`1,800` (~10x less)** | **`74.4` (`93.3`)** | **`65.5` (`86.7`)** | **`97.0`** | **`60.3`** | **`63.3`** |

Notice the `pass@64` ceiling in parentheses: direct RL sharpened existing modes while leaving `pass@64` completely flat (`90.0 / 83.3`), whereas on-policy distillation expanded the student's exploration ceiling (`93.3 / 86.7`) using **1/10th the GPU hours**.

The practical three-step training sequence entering 2027:

1. **Off-policy SFT / LoRA distillation:** Target **all linear projections** (`q_proj`, `k_proj`, `v_proj`, `o_proj`, `gate_proj`, `up_proj`, `down_proj`) using [Unsloth](/tools/unsloth) or Hugging Face TRL `SFTTrainer` for `1–3` epochs (well-tuned LoRA matches full fine-tuning while cutting VRAM roughly 4x).
2. **On-policy logit distillation (same tokenizer family):** Run Hugging Face TRL's `DistillationTrainer` (implementing Generalized Knowledge Distillation) to align student rollouts against teacher logits.
3. **Optional targeted GRPO / DPO post-distillation:** Apply lightweight GRPO (`trl.GRPOTrainer` or Unsloth memory-efficient GRPO, which cuts VRAM 80%–90% over standard HF + FA2) strictly for verifiable deterministic rewards such as strict JSON adherence, tool-call argument syntax, or refusal policy compliance.

### Stage 5: Async shadow-mode parity testing (zero cold cutovers)

Never flip 100% of live traffic onto a newly trained 4B–14B student directly from offline test scores. Serve the student on [vLLM](/tools/vllm) (`v0.36.0` shipped Dec 25, 2026 with Hopper FA4 FP8-KV and hybrid NVFP4/FP8 KV caches — note `EPLB+LoRA` combinations and `--linear-backend exllama` broke in `0.36.0`, and brand-new late-Dec 1M MoEs still require nightly builds), [SGLang](/tools/sglang), or serverless [Modal](/tools/modal) GPUs in **async shadow mode** behind your gateway (mirroring production requests while still returning the teacher's answer to users; see [self-host vs. API LLM](/guides/mlops/self-host-vs-api-llm) for hosting break-even analysis).

Score `(teacher_output, student_output)` on the **exact same live prompts** using your Stage 3 deterministic verifiers and calibrated judges, and gate cutover on four simultaneous thresholds:

1. **Paired accuracy non-inferiority:** The lower bound of the 95% paired bootstrap or McNemar CI falls inside your acceptable margin (for example, within `-1.0` to `-2.0` pp on the served traffic slice).
2. **Zero hard-invariant regression:** Schema validity, tool-argument safety, PII redaction, and refusal compliance must be greater than or equal to the teacher baseline.
3. **Throughput and tail-latency lift:** Verify `3x–10x` throughput and p95 latency gains under realistic concurrent load (not single-request benchmarks).
4. **Calibrated selective risk-coverage curve:** Fit calibration on shadow traffic to verify that student uncertainty cleanly separates passes from failures before enabling cascade routing.

### Stage 6: Verifier + token-quantile confidence cascade and closed-loop flywheel

Instead of demanding 100% student parity on the hardest 10% of queries, deploy the distilled student as the **fast front tier of a confidence-gated cascade** (extending [production model routing](/guides/concepts/production-model-routing)):

- **FrugalGPT (`arXiv:2305.05176`)** showed sequential cascades matched GPT-4 accuracy with **up to 98% cost reduction** (or `+4%` accuracy at matched cost).
- [**RouteLLM (`arXiv:2406.18665`)**](https://arxiv.org/abs/2406.18665) (Tables 1 and 6) achieved a **`3.66x` cost reduction** on MT-Bench at **`95%` GPT-4 quality** by sending only **`13.40%`** of queries to the strong model (with a matrix-factorization pre-router sustaining `155.16 req/s` on a single L4 GPU).

When building post-generation deferral rules on the student's output, avoid raw sequence log-probabilities. In [**Language Model Cascades (`arXiv:2404.10136`, Google Research)**](https://arxiv.org/abs/2404.10136), Gupta et al. proved that summing (`Chow-Sum`) or averaging (`Chow-Average`) token logprobs suffers from severe **length bias**: long correct reasoning chains look artificially uncertain under summed logprobs, while short confident hallucinations slip past averaged logprobs. Combine deterministic executable verifiers with **token-level quantile uncertainty (`Chow-Quantile`)** (for example, checking the 5th–10th percentile token probability across answer or tool-argument spans) — or put a dedicated **single-pass decision model** (**NVIDIA Nemotron 3.5 Decision 8B** at ~18 ms on RTX PRO 6000, **Google Gemini Decision 2** at `$0.10/1M` input / `$0` output, or Apache-2.0 **Cloudflare Clef 2**) in front of escalation when you want learned routing without paying for a generative judge:

```python
import math
from collections.abc import Callable, Sequence

def should_escalate_to_frontier(
    output_text: str,
    token_logprobs: Sequence[float],
    deterministic_verifiers: Sequence[Callable[[str], bool]],
    quantile: float = 0.05,
    min_prob_threshold: float = 0.35,
) -> tuple[bool, str]:
    """Fail-closed cascade gate combining deterministic checks and Chow-Quantile."""
    for idx, verify in enumerate(deterministic_verifiers):
        try:
            passed = verify(output_text)
        except Exception:
            return (True, f"deterministic_verifier_{idx}_error")
        if not passed:
            return (True, f"deterministic_verifier_{idx}_failed")

    if not token_logprobs or any(
        not math.isfinite(lp) or lp > 0.0 for lp in token_logprobs
    ):
        return (True, "invalid_or_missing_token_logprobs")

    sorted_lps = sorted(token_logprobs)
    q_index = max(0, min(len(sorted_lps) - 1, int(quantile * (len(sorted_lps) - 1))))
    q_prob = math.exp(sorted_lps[q_index])
    if q_prob < min_prob_threshold:
        return (True, f"low_quantile_confidence_{q_prob:.3f}")

    return (False, "student_accepted")
```

Finally, **close the flywheel**: every request that fails a verifier or falls below your quantile threshold escalates automatically to the frontier model so user quality stays protected. Log those hard prompts into your accumulated training reservoir (recording teacher traces directly if your escalation tier is a permissive open-weight model, or replaying the hard prompts asynchronously through your MIT/Apache teacher if your live escalation tier is proprietary). Retrain on a steady cadence (or whenever the escalation rate drifts upward), re-clear the shadow parity gate, and promote—steadily absorbing production edge cases without ever overwriting real seed data.

## Continue exploring

- [Preparing a Fine-Tuning Dataset: Cleaning, Dedup, Splits, and Leakage](/guides/mlops/finetune-dataset-prep) — Step-by-step dataset hygiene, group splitting, and deduplication before launching LoRA or SFT runs.
- [Fine-Tuning vs RAG vs Prompting: How to Choose](/guides/mlops/finetune-vs-rag-vs-prompt) — Deciding when distillation is warranted versus fixing retrieval or prompts first.
- [Production Model Routing: Cut Cost Without Hiding Regressions](/guides/concepts/production-model-routing) — Building pre-inference routers, cascades, fallback chains, and shadow evaluation gates.
- [Self-Host vs API LLM: Total Cost, Latency, and Ops Tradeoffs](/guides/mlops/self-host-vs-api-llm) — Evaluating when hosting distilled open-weight students on vLLM, SGLang, or Modal beats API inference.
