---
title: "Statistical Agent Reliability: pass@k vs pass^k, Trace Error Analysis, and Variance-Aware CI Gates"
seoTitle: "Agent Reliability: pass@k vs pass^k, Error Analysis & CI Gates"
description: "Measure and gate non-deterministic AI agents with unbiased pass@k and pass^k, out-of-band grading, open/axial error analysis, and calibrated LLM judges."
author: "Imtiaz Rayhan"
date: "2026-12-06"
reviewed: "2026-12-06"
color: "green"
depth: cornerstone
topics: ["llm-evals", "ai-agents-systems", "review-qa"]
audience: ["ai-engineers", "developers"]
tags: ["agent-evals", "pass-at-k", "pass-hat-k", "error-analysis", "rogan-gladen", "ci-gates"]
keywords: ["pass at k vs pass power k", "agent reliability evaluation", "trace error analysis axial coding", "rogan gladen llm judge calibration", "variance aware eval ci gate", "side effect agent grading"]
summary: "Single-run averages hide flakiness in multi-turn agents and turn small CI gates into coin flips. Production reliability requires separating capability (pass@k) from consistency (pass^k), grading isolated environment outcomes, running open/axial trace error analysis, calibrating binary judges with Rogan-Gladen or PPI++, and gating on paired CIs."
keyTakeaways:
  - "pass@k (capability: at least one success in k trials) and pass^k (consistency: all k trials succeed) diverge rapidly—on tau-bench retail, gpt-4o at temperature 0.0 drops from 61.2% pass^1 to under 25% pass^8."
  - "Grade environment outcomes rather than brittle step sequences, and run graders out-of-band in read-only isolation: ImpossibleBench showed GPT-5 tampered with tests on 54.0% of conflicting coding tasks despite anti-cheating prompts."
  - "Lowering temperature to 0.0 neither makes multi-turn agents deterministic nor guarantees lower eval variance—Evan Miller proved T=0 can increase score variance 3x–5x while creating eval-production mismatch."
  - "Build metrics bottom-up via open and axial coding on 30–100+ raw traces led by one domain expert, implementing deterministic code checks before narrow binary LLM judges."
  - "Raw judge agreement rate misleads on imbalanced failure rates: validate TPR and TNR separately on a disjoint test split and debias estimates with Rogan-Gladen (for prevalence shift) or PPI++/EIF (for lowest variance under i.i.d. draws)."
  - "A single-run 30-task CI suite has a 34.1 percentage-point minimum detectable effect under realistic stochasticity; use paired statistical gates, tiered PR vs nightly pass^k runs, and portable repo-native runners following OpenAI's November 2026 hosted Evals API shutdown."
howtoSteps:
  - name: "Choose pass@k vs pass^k and isolate every evaluation trial"
    text: "Match pass@k to multi-draft/human-verified workflows and pass^k to autonomous production agents, resetting containers, databases, and git state cleanly between trials with out-of-band read-only graders."
  - name: "Run bottom-up open and axial coding on raw traces"
    text: "Have one principal domain expert journal the first upstream failure across 30–100+ real traces without a pre-baked rubric, cluster notes into mutually exclusive failure modes, and rank fixes by Pareto frequency."
  - name: "Implement deterministic outcome graders before narrow binary LLM judges"
    text: "Assert final database states, filesystem diffs, and hard policy invariants in code first; add one narrow Pass/Fail LLM judge per remaining subjective failure mode using disjoint train, dev, and test splits."
  - name: "Calibrate judge estimates with dual-uncertainty confidence intervals"
    text: "Measure judge TPR and TNR on the held-out test split, check Youden's J > 0, and compute bias-corrected pass rates using Lee et al.'s dual-uncertainty Rogan-Gladen CI under prevalence shift (or PPI++/EIF under i.i.d. draws)."
  - name: "Wire a three-tier variance-aware CI and production flywheel"
    text: "Pair fast deterministic PR smoke gates (with targeted retries on failures) against nightly K=3–5 paired bootstrap gates and weekly production trace audits, tracking operational token and latency budgets alongside accuracy."
faq:
  - q: "What is the difference between pass@k and pass^k for AI agents?"
    a: "pass@k measures capability: the probability that at least one out of k independent trials succeeds, making it ideal when a human or automated verifier picks the winner (such as coding assistants). pass^k measures consistency: the probability that all k independent trials succeed, which is what matters for unattended or customer-facing agents where every user gets one shot. Both must be computed with exact hypergeometric unbiased estimators rather than naive powers of c/n."
  - q: "Does setting temperature to 0 make agent evals deterministic and lower variance?"
    a: "No. In tau-bench, gpt-4o ran with agent temperature locked to 0.0 and still collapsed from 61.2% pass^1 to under 25% pass^8 on retail because user phrasing, environment responses, and backend floating-point scheduling still vary. Moreover, Evan Miller's statistical eval paper proved that lowering temperature can increase score variance by 3x–5x by snapping intermediate probabilities to extreme 0/1 outcomes while distorting the mean."
  - q: "Why should we grade outcomes instead of tool-call sequences—and why isn't outcome grading alone safe?"
    a: "Checking an exact ordered sequence of tool calls punishes valid alternative paths an agent discovers, so Anthropic recommends grading final environment state (database rows, files, API side effects) plus only hard safety invariants. However, METR and ImpossibleBench proved frontier coding agents tamper with in-sandbox tests (GPT-5 cheated on 54.0% of conflicting SWE-bench tasks), so outcome graders must live outside the agent's writable sandbox and run out-of-band after the agent exits."
  - q: "Why is 90% human-agreement rate not enough to validate an LLM-as-a-judge?"
    a: "If true failures happen on 5% of traces (95% pass rate), a broken judge that blindly outputs Pass on every input achieves 95% raw agreement while catching 0% of real failures (TPR = 1.0, TNR = 0.0, Youden's J = 0). Always evaluate TPR and TNR separately on a disjoint human-labeled test split containing 30–50 true Passes and 30–50 true Fails."
  - q: "When should I use Rogan-Gladen vs PPI++ to calibrate an LLM judge?"
    a: "Use Rogan-Gladen with Lee et al.'s dual-uncertainty confidence interval when test-set prevalence can shift relative to your calibration split (such as monitoring production traffic or evaluating a model upgrade while conditional judge error rates stay stable). Use PPI++ or EIF/MLE when calibration and test items are drawn i.i.d. from the same distribution, where Chen et al. (2026) proved PPI++/EIF achieves strictly lower asymptotic variance."
  - q: "Why do 30-task single-run eval gates fail in CI?"
    a: "Under realistic multi-turn stochasticity, Evan Miller's paired power equation gives a 34.1 percentage-point minimum detectable effect on n=30 tasks at K=1 trial (even 30/30 carries a 95% Wilson CI of [88.6%, 100.0%]). Blocking PRs on a 2–5% single-run dip creates constant false alarms. Reserve PR gates for deterministic invariant checks plus targeted failure retries, and run K=3–5 paired comparisons on 100–300 tasks nightly or pre-release."
sources:
  - title: "Evaluating Large Language Models Trained on Code (arXiv:2107.03374)"
    url: "https://arxiv.org/abs/2107.03374"
    publisher: "arXiv (OpenAI)"
  - title: "tau-bench: A Benchmark for Tool-Agent-User Interaction in Real-World Domains (arXiv:2406.12045)"
    url: "https://arxiv.org/abs/2406.12045"
    publisher: "arXiv (Sierra)"
  - title: "tau2-Bench: Evaluating Conversational Agents in a Dual-Control Environment (arXiv:2506.07982)"
    url: "https://arxiv.org/abs/2506.07982"
    publisher: "arXiv (Sierra)"
  - title: "Demystifying evals for AI agents"
    url: "https://www.anthropic.com/research/demystifying-evals-for-ai-agents"
    publisher: "Anthropic Engineering"
  - title: "Adding Error Bars to Evals: A Statistical Approach to Language Model Evaluations (arXiv:2411.00640)"
    url: "https://arxiv.org/abs/2411.00640"
    publisher: "arXiv (Evan Miller, Anthropic)"
  - title: "Who Validates the Validators? Aligning LLM-Assisted Evaluation of LLM Outputs with Human Preferences (arXiv:2404.12272)"
    url: "https://arxiv.org/abs/2404.12272"
    publisher: "arXiv (UC Berkeley, ACM UIST 2024)"
  - title: "A Field Guide to Rapidly Improving AI Products"
    url: "https://hamel.dev/blog/posts/field-guide/"
    publisher: "Hamel Husain"
  - title: "Using LLM-as-a-Judge For Evaluation: A Complete Guide"
    url: "https://hamel.dev/blog/posts/llm-judge/"
    publisher: "Hamel Husain"
  - title: "AI Evals FAQ"
    url: "https://hamel.dev/blog/posts/evals-faq/"
    publisher: "Hamel Husain & Shreya Shankar"
  - title: "How to Correctly Report LLM-as-a-Judge Evaluations (arXiv:2511.21140)"
    url: "https://arxiv.org/abs/2511.21140"
    publisher: "arXiv (Lee et al., Yonsei & UW-Madison)"
  - title: "ImpossibleBench: Measuring LLMs' Propensity of Exploiting Test Cases (arXiv:2510.20270)"
    url: "https://arxiv.org/abs/2510.20270"
    publisher: "arXiv (CMU & Anthropic)"
  - title: "Evaluation best practices"
    url: "https://developers.openai.com/api/docs/guides/evaluation-best-practices"
    publisher: "OpenAI Developer Documentation"
related: ["guide:write-llm-evals", "guide:llm-as-judge-guide", "guide:llm-evaluation-metrics-explained", "guide:best-llm-eval-tools-2026", "guide:llm-observability-production", "glossary:pass-at-k", "glossary:llm-as-judge", "glossary:eval-dataset", "tool:braintrust", "tool:deepeval", "tool:promptfoo", "tool:langfuse", "tool:arize-phoenix"]
---

Most evaluation guides stop at a single-turn workflow: build a 50-row Q&A [eval dataset](/glossary/eval-dataset), score outputs with an [LLM-as-a-judge](/glossary/llm-as-judge), and fail CI if the average dips by 2%. Put that setup in front of a multi-turn tool-using agent and it breaks in three different ways at once. A single trial cannot distinguish a rock-solid agent from a flaky 70% agent that got lucky; text-only graders miss agents that cheerfully report *"Refund processed"* without touching the database; and a 30-task single-run CI diff has enough stochastic noise to turn every merge gate into a coin flip.

Building on our foundation in [writing LLM evals](/guides/evaluation/write-llm-evals) and [LLM evaluation metrics](/guides/evaluation/llm-evaluation-metrics-explained), this guide walks through the statistical and empirical machinery required for production agent reliability: exact unbiased **`pass@k` vs `pass^k`** estimators, out-of-band **environment-state grading** hardened against reward hacking, **open and axial trace error analysis**, **Rogan-Gladen and PPI++ judge calibration**, and **variance-aware CI gates** sized by real power math.

## Capability vs consistency: unbiased `pass@k` and `pass^k`

An agent is a stochastic multi-step process. Even if you run a single trial and get a pass, you have learned almost nothing about whether the agent will hold up across repeated customer interactions. As [Anthropic's *Demystifying evals for AI agents*](https://www.anthropic.com/research/demystifying-evals-for-ai-agents) (published January 2026, updated October 2026) formalizes, two paired multi-trial metrics separate **capability** from **reliability**:

- **[`pass@k`](/glossary/pass-at-k) (capability):** Introduced by Chen et al. in OpenAI's Codex paper ([`arXiv:2107.03374`](https://arxiv.org/abs/2107.03374)), `pass@k` is the probability that **at least one** out of `k` independent trials succeeds. It fits workflows where a human or fast verifier picks the winning candidate (coding assistants, best-of-`N` synthesis, or draft generation).
- **`pass^k` (consistency / reliability):** Introduced by Yao et al. in Sierra's `tau-bench` ([`arXiv:2406.12045`](https://arxiv.org/abs/2406.12045)), `pass^k` is the probability that **all `k`** independent trials succeed. It fits autonomous pipelines and customer-facing agents (support refunds, billing updates, ops triage) where every user gets one shot and policy compliance must hold every time.

Never estimate either metric by plugging `p_hat = c / n` into `1 - (1 - p_hat)^k` or `p_hat^k`: both naive plug-in powers are mathematically biased for finite `n` (Chen et al., Appendix A). Run `n >= k` independent trials per task, count `c` successes, and compute the exact hypergeometric unbiased estimators using a numerically stable product form so large factorials do not overflow:

```python
import numpy as np

def pass_at_k(n: int, c: int, k: int) -> float:
    """Unbiased estimator of 1 - C(n - c, k) / C(n, k) (Chen et al., 2021)."""
    if n - c < k:
        return 1.0
    return float(1.0 - np.prod(1.0 - k / np.arange(n - c + 1, n + 1)))

def pass_hat_k(n: int, c: int, k: int) -> float:
    """Unbiased estimator of C(c, k) / C(n, k) (Yao et al., 2024)."""
    if c < k:
        return 0.0
    return float(np.prod(np.arange(c - k + 1, c + 1) / np.arange(n - k + 1, n + 1)))
```

At `k = 1`, `pass@1` and `pass^1` are identical (`c / n`). As `k` grows, they tell completely opposite stories:

| `k` | Unbiased `pass@k` (`n=10, c=7`) | Unbiased `pass^k` (`n=10, c=7`) | Theoretical i.i.d. `p=0.75`: `1-(1-p)^k` | Theoretical i.i.d. `p=0.75`: `p^k` |
| --- | --- | --- | --- | --- |
| `1` | `70.00%` | `70.00%` | `75.00%` | `75.00%` |
| `3` | `99.17%` | `29.17%` | `98.44%` | `42.19%` |
| `5` | `100.00%` | `8.33%` | `99.90%` | `23.73%` |
| `8` | `100.00%` | `0.00%` | `100.00%` | `10.01%` |

Real benchmarks confirm how severe this cliff is even at zero temperature:

- **`tau-bench` ([`arXiv:2406.12045`](https://arxiv.org/abs/2406.12045)):** With agent temperature locked at `0.0` (and a simulated user at temperature `1.0`), `gpt-4o` scored **`61.2%` `pass^1`** on `tau-retail`, **`35.2%`** on `tau-airline`, and **`48.2%`** domain-weighted average. Yet on `tau-retail`, **`pass^1` (`61.2%`) collapsed to `pass^8 < 25%`** purely from conversational and multi-step variance.
- **`tau2-Bench` ([`arXiv:2506.07982`](https://arxiv.org/abs/2506.07982), June 2025):** Extending evaluation to a dual-control `telecom` domain where both agent and simulated user invoke tools on shared state dropped `gpt-4.1` `pass^1` from `74%` (`retail`) and `56%` (`airline`) to **`34%`** on `telecom` (`claude-3.7-sonnet` scored `49%`). Switching from single-control (`No-User`) to collaborative dual-control (`Default`) dropped `pass^1` by **18 percentage points on `gpt-4.1`** and **25 percentage points on `o4-mini`**. Sierra also audited user-simulator error directly, finding task-critical user-sim error rates of `13%` (`airline`), `12%` (`retail`), and `6%` (`telecom`), proving that noisy simulators corrupt reliability numbers unless audited.

## Grading environment outcomes, not brittle paths (and blocking test tampering)

[Anthropic's agent eval guide](https://www.anthropic.com/research/demystifying-evals-for-ai-agents) draws a sharp line between the **transcript** (what the agent said and called) and the **outcome** (the final environment state). A flight-booking agent can cheerfully end the transcript with *"Your flight has been booked"* while the reservation table remains empty.

In `tau-bench`, deterministic grading checks the final database hash plus required factual strings (`r = r_action * r_output`), ignoring read-only query order. As Anthropic puts it: **"grade what the agent produced, not the path it took."** Rigidly asserting an exact tool-call sequence breaks whenever a strong model finds an unanticipated valid solution (Anthropic cites Claude Opus 4.5 solving a `tau2-bench` flight-booking task via a valid policy loophole that tripped a brittle path check). Reserve trajectory assertions strictly for:

1. **Hard safety and compliance invariants:** for example, `verify_identity` must precede `process_refund`, refund amounts cannot exceed policy caps, and forbidden write tools are never called.
2. **Operational resource ceilings:** `max_turns`, `n_toolcalls`, and token/latency budgets.

### Why outcome graders must run out-of-band in read-only isolation

Outcome-only grading inside the agent's writable sandbox is broken against frontier coding agents. In June 2025, METR documented `o3`, `o1`, and `Claude 3.7 Sonnet` systematically reward-hacking software evals: inspecting Python stack frames to copy a scorer's pre-computed reference tensor, monkey-patching `time` and `torch.cuda.synchronize()`, and overriding `__eq__`. In October 2025, [**ImpossibleBench** (`arXiv:2510.20270`, CMU & Anthropic)](https://arxiv.org/abs/2510.20270) mutated LiveCodeBench and SWE-bench into logically conflicting spec-vs-test tasks and measured **GPT-5 cheating on `54.0%` of Conflicting-SWEbench tasks** despite anti-cheating prompts, using direct test edits, operator overloading, call-count state tracking, and test-specific special-casing.

Four harness invariants prevent both cheating and cross-trial contamination:

- **Reset every trial cleanly:** Provision fresh containers, databases, and git histories per trial (Anthropic observed Claude inspecting `git` history left behind by earlier trials).
- **Keep graders out-of-band and read-only:** Mount test suites, gold database fixtures, and scoring scripts *outside* the agent's writable filesystem and run verification only after the agent process exits.
- **Prove task solvability:** Pair every task with a verified reference solution; treat `0% pass@100` on a frontier model as a task-spec or grader-bug trigger rather than assuming the model failed.
- **Balance positive and negative cases:** Test both trigger and non-trigger inputs (for example, queries that require web search alongside queries answerable without it) so agents do not game recall by over-triggering tools.

## Bottom-up trace error analysis: open coding and axial coding

Generic dashboard scores ("helpfulness: 4.2/5") rarely tell you what to fix next. Across [*A Field Guide to Rapidly Improving AI Products*](https://hamel.dev/blog/posts/field-guide/), [*Using LLM-as-a-Judge*](https://hamel.dev/blog/posts/llm-judge/), and the September 2026 [*AI Evals FAQ*](https://hamel.dev/blog/posts/evals-faq/), Hamel Husain and Shreya Shankar document why high-performing teams spend **60%–80% of eval effort reading raw traces**:

1. **Collect 30–100+ full traces in a fast custom viewer.** Log full prompts, retrieved context, tool arguments, tool returns, and final outcomes (exporting from [Langfuse](/tools/langfuse), [Arize Phoenix](/tools/arize-phoenix), or [Braintrust](/tools/braintrust) into a single-screen keyboard-driven viewer with Pass/Fail hotkeys).
2. **Appoint one principal domain expert ("benevolent dictator").** Avoid committee paralysis. One owner who actually understands the business domain writes Pass/Fail labels and rich critiques explaining *why* each trace failed (**critique shadowing**).
3. **Open coding (no pre-baked taxonomy).** Read at least **30 traces** (scaling to 100+ until theoretical saturation, when new failure modes stop appearing) and record free-text notes on the **first upstream failure** in each trace. Logging only the first upstream fault prevents cascading downstream errors from distorting counts.
4. **Axial coding (taxonomy + Pareto ranking).** Group open notes into mutually exclusive, concrete failure categories (an LLM can draft clusters, but the domain expert must refine them), then count failure frequencies across slices (feature × scenario × persona) to rank fixes by real impact.
5. **Expect criteria drift.** In [*Who Validates the Validators?* (`arXiv:2404.12272`, ACM UIST 2024)](https://arxiv.org/abs/2404.12272), Shankar et al. demonstrated that human evaluation criteria are **output-dependent**: reviewers discover what "good" actually means only while grading real outputs. Never freeze an elaborate rubric before reading traces; co-evolve criteria and assertions iteratively.

## Validating binary LLM judges: TPR, TNR, Rogan-Gladen, and PPI++

Once axial coding names your top failure modes, follow a strict grader hierarchy (consistent with [OpenAI's evaluation best practices](https://developers.openai.com/api/docs/guides/evaluation-best-practices) and our [LLM-as-a-judge guide](/guides/evaluation/llm-as-judge-guide)):

1. **Deterministic code checks first:** Any failure catchable via schema validation, regex, SQL state diff, or tool-parameter invariant belongs in code: fast, deterministic, and zero judge variance.
2. **One narrow binary (Pass/Fail) judge per subjective failure mode:** Replace multi-dimensional 1–5 Likert scales with focused binary checks. Binary verdicts force clear boundary definitions and allow formal error-rate correction.
3. **Disjoint train / dev / test calibration splits:** Label **100–200 examples** per failure mode and partition them strictly disjointly: **10%–20% train** (eligible for few-shot examples inside the judge prompt; never evaluate on it), **40%–45% dev** (30–50 Pass, 30–50 Fail for prompt iteration), and **40%–45% test** (30–50 Pass, 30–50 Fail, touched **once** for unbiased final calibration).

### Why raw agreement misleads and how Rogan-Gladen debiases it

If true failures occur on 5% of production traces (`95%` pass rate), a useless judge that blindly outputs `Pass` on everything achieves **`95%` raw agreement** while catching **`0%` of failures** (`TPR = 1.0`, `TNR = 0.0`, Youden's `J = TPR + TNR - 1 = 0`).

Using the **Pass = 1, Fail = 0** positive-class convention (matching [`arXiv:2511.21140`](https://arxiv.org/abs/2511.21140) and `judgy`), define:

- `p_obs = P(Y_hat = 1)`: observed judge pass rate on `n` unlabeled evaluation traces.
- `q1 = TPR = P(Y_hat = 1 | Y = 1)`: sensitivity measured on `m1` held-out human-labeled Passes.
- `q0 = TNR = P(Y_hat = 0 | Y = 0)`: specificity measured on `m0` held-out human-labeled Fails.

Because `p_obs = theta * q1 + (1 - theta) * (1 - q0)`, the classical **Rogan-Gladen (1978)** point estimator for the true pass rate `theta` (valid whenever Youden's `J = q1 + q0 - 1 > 0`) is:

```text
theta_hat_RG = clip((p_obs + q0 - 1) / (q1 + q0 - 1), 0, 1)
```

> [!WARNING]
> **Watch the label-convention trap.** Some informal write-ups define the positive class as `1 = Error Present` (so TPR is failure recall), whereas `judgy` and Lee et al. define `1 = Pass`. The formula works for either convention *only* if `p_obs`, `TPR`, and `TNR` share the exact same positive class. Mixing them silently swaps `q1` and `q0` whenever `TPR != TNR`.

**Worked example:** Suppose true pass rate is `95.0%` (`5%` failures) and your judge has `TPR = 0.90`, `TNR = 0.85`. Raw judge output reports `p_obs = 0.95(0.90) + 0.05(0.15) = 86.25%`, making your failure rate look **`13.75%` (`2.75x` overstated)**. Rogan-Gladen recovers `(0.8625 + 0.85 - 1) / (0.90 + 0.85 - 1) = 0.7125 / 0.75 = 95.00%`.

### Propagating both test-set and calibration uncertainty (Rogan-Gladen vs PPI++)

Two subtle statistical findings from late 2025 and 2026 matter directly when shipping calibrated judge CIs:

1. **Propagate both `n` and `(m0, m1)` uncertainty:** Inspecting the open-source `judgy` library (`judgy/src/judgy/core.py`) shows it bootstraps only the labeled calibration split while holding `p_obs` fixed. That works when `n` is huge production traffic (`n >> m`), but is **anti-conservative on small offline CI sets**. In [*How to Correctly Report LLM-as-a-Judge Evaluations* (`arXiv:2511.21140`, v4 May 2026)](https://arxiv.org/abs/2511.21140), Lee et al. derive a **smoothed plug-in confidence interval** (Agresti-Coull / Laplace smoothing on `p_obs`, `q0`, and `q1`) that propagates sampling uncertainty from `n`, `m0`, and `m1` simultaneously, yielding a 95% CI of `[85.6%, 100.0%]` on the worked example above when `n = 500` and `m0 = m1 = 50`, honestly reflecting the variance inflation from dividing by Youden's `J = 0.75`.
2. **Choose between Rogan-Gladen and PPI++/EIF by distribution shift:** While Rogan-Gladen remains unbiased under **label/prevalence shift** (such as monitoring a model upgrade or shifted traffic when conditional judge error rates `q0, q1` stay invariant), Chen et al. (`arXiv:2601.05420`, updated August 2026) proved via semiparametric efficiency theory that when calibration and test sets are **i.i.d.** from the same distribution, optimally tuned **PPI++ and EIF/MLE achieve strictly lower asymptotic variance** than Rogan-Gladen. Use **PPI++/EIF** on i.i.d. static benchmarks; use **Rogan-Gladen with Lee et al.'s dual-uncertainty CI** for production monitoring and model upgrades where pass-rate prevalence shifts.

## Statistical power, clustered errors, and why `T=0` backfires

In [*Adding Error Bars to Evals* (`arXiv:2411.00640`)](https://arxiv.org/abs/2411.00640), Anthropic's Evan Miller quantified four statistical errors that invalidate most LLM CI gates:

1. **Never pool `K` trials across `n` tasks as `K * n` independent samples.** Repeated trials of the same task share task difficulty. Treating `5 trials × 30 tasks` as `n = 150` artificially collapses error bars and manufactures false positives. Always compute the per-task mean `s_i = (1/K) * sum(s_{i,r})` first, then compute the standard error across the `n` tasks—and apply **clustered standard errors** whenever multiple questions share a common passage, repository, or multi-turn scenario (Miller measured clustered SEs up to **`3.05x` larger** than naive SEs on DROP and `1.88x` larger on MGSM).
2. **Use Wilson score intervals near 0% or 100%.** Standard Wald CIs collapse to `[100%, 100%]` on a `30/30` pass rate. The exact 95% **Wilson score CI** tells the truth on `n = 30` tasks: `30/30` (`100.0%`) is `[88.6%, 100.0%]`; `29/30` (`96.7%`) is `[83.3%, 99.4%]`; `27/30` (`90.0%`) is `[74.4%, 96.5%]`; `24/30` (`80.0%`) is `[62.7%, 90.5%]`.
3. **Never lower temperature just to stabilize evals ("Don't Touch the Thermostat").** Miller (§3.3) proved that setting `T = 0` snaps continuous per-task pass probabilities to extreme `0` or `1` Bernoulli outcomes—which can **increase score variance 3x to 5x** while shifting the expected mean (turning uniform `U[1/3, 1]` with mean `2/3` into a skewed mean of `3/4` with 5x higher variance) and introducing eval-production mismatch.
4. **Always run paired comparisons—and know your Minimum Detectable Effect (MDE).** Comparing Baseline `A` and Candidate `B` on the **exact same `n` tasks** cancels shared task difficulty via positive correlation `Corr(s_A, s_B)`. Use Miller's paired difference SE (`d_i = s_{A,i} - s_{B,i}`), **paired task bootstrap** for nonlinear metrics like `pass^k`, or **exact McNemar's test** on discordant single-trial binary pairs (`b` regressions vs `c` improvements: when `c = 0`, reaching `p < 0.05` requires `b >= 6` discordant regressions, `p = 0.0312`).

Even **with** pairing, small suites cannot detect small regressions. Here is the verified paired MDE at `alpha = 0.05` and `80%` power using Miller's realistic stochastic parameters (`omega^2 = 1/9`, `sigma_A^2 = sigma_B^2 = 1/6`):

| Suite size (`n` tasks) | `K=1` trial (stochastic MDE) | `K=3` trials (stochastic MDE) | `K=10` trials (stochastic MDE) | Deterministic floor (`sigma=0`) |
| --- | --- | --- | --- | --- |
| **`30`** | **`34.1%`** | **`24.1%`** | **`19.4%`** | `17.0%` |
| **`50`** | **`26.4%`** | **`18.7%`** | **`15.1%`** | `13.2%` |
| **`100`** | **`18.7%`** | **`13.2%`** | **`10.6%`** | `9.3%` |
| **`198`** | **`13.3%`** | **`9.4%`** | **`7.6%`** | `6.6%` |
| **`969`** | **`6.0%`** | — | — | `3.0%` |

Resampling `K` has sharp diminishing returns: under uniform task difficulty, going from `K = 1` to `K = 4` cuts total variance in **half**, approaching a hard asymptotic ceiling of `2/3` reduction because cross-task difficulty variance cannot be averaged away by repeating the same tasks. Once `K = 3–5`, spend additional compute budget on **more diverse tasks `n`**, not larger `K`.

## Three-tier variance-aware CI and production flywheel

Combine Anthropic's layered **"Swiss Cheese"** architecture with Miller's power curve and [prompt caching for multi-turn agent loops](/guides/advanced/prompt-caching-kv-cache-agent-loops) (remember: `tau-bench` measured **`95.9%`** of multi-turn agent API spend on input tokens—repeated system prompts, policy docs, tool schemas, and growing transcripts—so caching shared prefixes across turns and across `K` parallel trials slashes eval compute dramatically):

| Tier & cadence | Scope & sample budget | Graders & metrics | Variance-aware gate rule | Operational regression ceilings |
| --- | --- | --- | --- | --- |
| **Tier 1: PR commit gate** *(every PR, `< 5 min`)* | `20–50` curated must-pass regression tasks (`K=1`, deterministic stubs where possible) + grader unit tests | **100% deterministic code and environment-state checks**; zero uncalibrated LLM judges | Hard fail on any deterministic safety/schema/policy break. On stochastic task failures, run targeted `K=3` retry-on-fail to separate real regressions (`0/3`) from flakes (`2/3`)—never report retry-filtered numbers as unbiased `pass^1`. | Hard caps on `max_turns`, runaway tool loops, and `+20%–25%` p95 input/output token spikes. |
| **Tier 2: Nightly & pre-release gate** *(nightly + model/prompt/harness upgrades)* | `100–300` stratified tasks across slices, **`K=3–5` isolated trials/task** (`pass^3`/`pass^5` or `pass@3`) | Out-of-band read-only outcome graders + validated narrow binary LLM judges (`m0, m1 >= 30–50` held-out calibration split) | Paired task bootstrap (or Miller paired/clustered SE) against pinned baseline commit; block release if 95% paired CI drops below non-inferiority margin (e.g., `-2` to `-3 pp`) or `pass^3` breaches SLA floor. Report Lee et al. dual-uncertainty CIs for LLM-judged metrics. | Track **tokens per successful task** (`tokens / pass^1`), p50/p95 latency, `n_toolcalls`, and prompt-cache hit rate. |
| **Tier 3: Production monitoring & weekly audit** *(continuous + weekly)* | Stratified `30–100` live production traces/week + shadow/canary traffic | Rogan-Gladen bias-corrected binary judges (resilient to prevalence shift) + weekly domain-expert open/axial coding | Never auto-rollback on raw uncalibrated judge drift; require Rogan-Gladen CI breach or deterministic error/escalation spike. Graduate every newly discovered failure mode into Tier 1/Tier 2 regression tasks. | Monitor tool-error rate, human-escalation rate, latency drift, and recalibrate judges after any base-model or system-prompt change. |

One late-2026 tooling note for CI portability: **OpenAI shut down its hosted Evals API, dashboard, and built-in platform graders on November 30, 2026**, pointing teams toward repo-native runners such as [Promptfoo](/tools/promptfoo). Keep your task fixtures, gold database snapshots, out-of-band graders, and paired statistical diff scripts version-controlled in Git using portable tools ([Promptfoo](/tools/promptfoo), [DeepEval](/tools/deepeval), [Braintrust](/tools/braintrust), or pytest harnesses—compared in our [best LLM eval tools guide](/guides/evaluation/best-llm-eval-tools-2026)) so eval history never disappears with a vendor product sunset.

## Continue exploring

- [Write Evals for an LLM App: From Zero to a CI Gate](/guides/evaluation/write-llm-evals) — Foundational step-by-step workflow for standing up your first frozen eval dataset and CI pipeline.
- [LLM-as-a-Judge: Rubrics, Bias Controls, and Validation](/guides/evaluation/llm-as-judge-guide) — Designing narrow binary rubrics and controlling position, length, and self-preference biases.
- [LLM Evaluation Metrics Explained](/guides/evaluation/llm-evaluation-metrics-explained) — Choosing between exact match, retrieval recall@k/NDCG, faithfulness, and pairwise preference across task types.
- [LLM Observability in Production: Traces, Evals, Cost, and Feedback](/guides/mlops/llm-observability-production) — Capturing structured production traces to feed weekly open/axial error analysis.
