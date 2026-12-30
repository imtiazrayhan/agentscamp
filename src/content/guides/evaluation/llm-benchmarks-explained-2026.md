---
title: "LLM Benchmarks Explained (2027): SWE-bench, Terminal-Bench, FrontierCode, Arena and ARC-AGI"
description: "What each major LLM benchmark measures in 2027: task counts, scoring, and caveats for Terminal-Bench 4.1, FrontierCode 2.0, OSWorld 2.1, SWE-bench, and Arena."
seoTitle: "LLM Benchmarks Explained (2027): Terminal-Bench, FrontierCode & More"
seoDescription: "Terminal-Bench 4.1, FrontierCode 2.0, OSWorld 2.1, SWE-bench, Arena, ARC-AGI-3 and HLE: task counts, scoring, harness caveats, and how to read a score."
author: "Imtiaz Rayhan"
date: 2026-10-17
updated: 2026-12-30
reviewed: 2026-12-30
color: "green"
depth: standard
topics: ["llm-evals"]
audience: ["ai-engineers", "developers"]
tags: ["benchmarks", "evaluation", "llm-evals", "explainer"]
keywords: ["llm benchmarks explained", "terminal-bench 4.1", "frontiercode 2.0", "osworld 2.1", "swe-bench verified", "arc-agi-3", "pass@1 meaning"]
summary: "An LLM benchmark score is one dataset, one harness, one scoring rule, and one date. Terminal-Bench 4.1 scores 66 hardened container tasks, FrontierCode 2.0 grades 132 repo tasks on maintainer mergeability, OSWorld 2.1 runs 108 desktop workflows, and Arena ranks models by pairwise votes. Check version, harness, and cost before the headline."
keyTakeaways:
  - "Each benchmark measures one narrow job with its own task count and scoring rule: SWE-bench Verified has 500 tasks, Terminal-Bench 4.1 has 66 hardened tasks, FrontierCode 2.0 has 132, OSWorld 2.1 has 108, GPQA Diamond 198, and HLE 2,500."
  - "Versions are not interchangeable: Terminal-Bench jumped from 2.0 (89 tasks) to 4.0 (66 tasks, 8-hour timeout) and 4.1 (Nov 9, 2026, RewardKit verifier isolation), while OSWorld moved from 369 Verified tasks to 108 long-horizon workflows in OSWorld 2.1."
  - "FrontierCode 2.0 grades whether a human maintainer would merge the PR, not just whether unit tests pass — and pushing reasoning effort higher can lower scores by triggering scope creep."
  - "Harness, verifier, and silent-error caveats changed how scores are read in late 2026: SWE-bench test suites misgrade alternative fixes, METR found models detect evals ~50% of the time and LLM monitors game labels, and Deepnote found only 6.8% of agent-built data apps were error-free."
  - "Several older boards are stale or unreadable: SWE-bench's Bash Only board has no rows newer than Feb 2026, Aider polyglot last ran Oct 2025, lastexam.ai lists no 2026 models, and SWE-bench Pro and LiveCodeBench tables are JS-only."
  - "pass@k rises with k, pass^k falls with k, and both equal pass@1 at k=1; pair reliability metrics with cost per task because thinking-on defaults can multiply token spend."
faq:
  - q: "What is SWE-bench Verified?"
    a: "A 500-task subset of SWE-bench released on August 13, 2024 by OpenAI's Preparedness team with the SWE-bench authors. Ninety-three developers annotated 1,699 samples, and 68.3% of the original were filtered out for underspecified issues or unfair tests. It is scored as the percentage of tasks resolved, meaning the model's patch passes fail-to-pass tests without breaking pass-to-pass tests. By late 2026, contamination concerns and inherited-test-suite flaws pushed most frontier coding comparisons toward Terminal-Bench 4.1 and FrontierCode 2.0."
  - q: "What is FrontierCode 2.0?"
    a: "A private 132-task agentic coding benchmark built by Cognition (makers of Devin) across real open-source repositories, also tracked independently via Artificial Analysis's FrontierCode-AA 2.0. Unlike unit-test-only suites, it grades pull requests on maintainer mergeability — functional correctness, architectural fit, and scope discipline on intentionally underspecified prompts. Higher reasoning effort can actually lower scores when models over-edit unrelated files."
  - q: "Is Terminal-Bench 4.0 still the current version?"
    a: "No. Terminal-Bench shipped version 4.1 on November 9, 2026. It keeps the 66 tasks from 4.0 (August 28, 2026) and adds a 63-task CPU-only subset, but hardens verifiers against reward hacking using Harbor's RewardKit Worker isolation so untrusted agent code cannot tamper with test suites. Re-grading 4.0 trials under 4.1 verifiers flipped roughly 1% of outcomes within 95% confidence intervals."
  - q: "What does pass@1 mean?"
    a: "The fraction of problems a model solves with a single sample. pass@k generalizes it to the probability that at least one of k samples passes the tests; the Codex paper estimates it without bias by generating n samples, counting c correct, and computing 1 minus C(n-c,k)/C(n,k). pass^k, from tau-bench, is the probability that all k independent trials succeed, which is the number to watch for agents that must be reliable."
  - q: "Why did LMArena change its name to Arena?"
    a: "The organization describes itself as Arena, formerly LMArena, previously known as Chatbot Arena, created by UC Berkeley researchers; it formed Arena Intelligence Inc. in 2025 and lmarena.ai now redirects to arena.ai. The core mechanism is still anonymous pairwise battles and Bradley-Terry scores with optional style control, expanded in December 2026 with a six-signal Tool Use Index on Agent Arena and a 39-model Safety Leaderboard Preview."
  - q: "Has ARC-AGI been beaten?"
    a: "ARC-AGI-1 is saturated at 98.5%, and ARC-AGI-2 tops out at 95.0%. ARC-AGI-3, launched March 25, 2026 as an interactive benchmark where frontier AI scored 0.51% at launch, shows a sharp harness split: GPT-6 Astra reached 99.9% on the Provider Adapter harness (which preserves opaque reasoning state across requests) versus 62.7% on the Standard harness, with Claude Opus 5.6 and GPT-6.3 Astra also pushing into the high 90s on extended setups as of December 2026. Always check which harness a card quotes."
sources:
  - title: "SWE-bench leaderboards"
    url: "https://www.swebench.com/"
    publisher: "Princeton NLP"
  - title: "Introducing SWE-bench Verified"
    url: "https://openai.com/index/introducing-swe-bench-verified/"
    publisher: "OpenAI"
  - title: "SWE-Bench Pro leaderboard"
    url: "https://scale.com/leaderboard/swe_bench_pro"
    publisher: "Scale AI"
  - title: "Terminal-Bench 4.0"
    url: "https://www.tbench.ai/news/terminal-bench-4-0"
    publisher: "Terminal-Bench"
  - title: "Terminal-Bench leaderboard"
    url: "https://www.tbench.ai/leaderboard"
    publisher: "Terminal-Bench"
  - title: "Leaderboard Integrity Update"
    url: "https://www.tbench.ai/news/leaderboard-integrity-update"
    publisher: "Terminal-Bench"
  - title: "Introducing Claude Opus 5.6 and Claude Sonnet 5.6"
    url: "https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6"
    publisher: "Anthropic"
  - title: "Introducing GPT-6.3 Astra"
    url: "https://openai.com/index/introducing-gpt-6-3-astra/"
    publisher: "OpenAI"
  - title: "Independent Assessment of Anthropic's Agent Control and Monitoring Systems"
    url: "https://metr.org/blog/2026-12-22-anthropic-control-assessment/"
    publisher: "METR"
  - title: "About Arena"
    url: "https://lmarena.ai/about"
    publisher: "Arena Intelligence"
  - title: "Chatbot Arena: New models and Elo system update"
    url: "https://lmsys.org/blog/2023-12-07-leaderboard/"
    publisher: "LMSYS"
  - title: "Does style matter? Disentangling style and substance in Chatbot Arena"
    url: "https://lmsys.org/blog/2024-08-28-style-control/"
    publisher: "LMSYS"
  - title: "The Leaderboard Illusion"
    url: "https://arxiv.org/abs/2504.20879"
    publisher: "arXiv"
  - title: "ARC-AGI-3 launch"
    url: "https://arcprize.org/blog/arc-agi-3-launch"
    publisher: "ARC Prize Foundation"
  - title: "ARC Prize leaderboard"
    url: "https://arcprize.org/leaderboard"
    publisher: "ARC Prize Foundation"
  - title: "Evaluating Large Language Models Trained on Code"
    url: "https://arxiv.org/abs/2107.03374"
    publisher: "arXiv"
  - title: "tau-bench: A Benchmark for Tool-Agent-User Interaction in Real-World Domains"
    url: "https://arxiv.org/abs/2406.12045"
    publisher: "arXiv"
related: ["glossary:swe-bench", "glossary:terminal-bench", "glossary:lmarena", "glossary:arc-agi", "glossary:pass-at-k", "guide:llm-evaluation-metrics-explained", "guide:write-llm-evals", "guide:ai-coding-statistics-2026", "guide:choosing-the-right-model", "guide:claude-vs-gpt-vs-gemini-coding", "news:2026-12-23-metr-anthropic-agent-control-alignment-assessment"]
---
**A benchmark score is the output of one dataset, one harness, one scoring rule, and one date; quoted without those four things, it is noise.** This guide covers each benchmark appearing on 2027 model cards: who maintains it, what it measures, task count, scoring, current version, and the harness and verifier caveats maintainers and auditors flagged through late 2026. Scores and statuses below are verified as of December 2026. For your own system's metrics, see [LLM Evaluation Metrics Explained](/guides/evaluation/llm-evaluation-metrics-explained).

## The benchmarks at a glance (December 2026)

| Benchmark | Measures | Tasks | Score type | Maintainer | Status (December 2026) |
| --- | --- | --- | --- | --- | --- |
| SWE-bench Verified | human-validated subset of real GitHub issues | 500 | % resolved (fail-to-pass tests) | OpenAI Preparedness with Princeton NLP | "Bash Only" board newest rows Feb 2026; superseded on frontier cards |
| SWE-bench Lite, Multilingual, Multimodal | subsets: Python, 9 languages, visual issues | 300, 300, 480 (V2) | % resolved | Princeton NLP | Multimodal V2 shipped Sep 2026 |
| SWE-bench Pro | agent tasks from copyleft and private repos | 1,865 total; 642 in V2 public split | resolve rate (fail-to-pass, no regressions) | Scale AI | active; table JS-only |
| Terminal-Bench 4.1 | agent work in containerized terminal environments | 66 (63-task CPU subset) | resolution rate with 95% CI | Stanford, Harbor, Laude Institute | 4.1 since Nov 9, 2026 (hardened verifiers) |
| FrontierCode 2.0 | realistic, underspecified repo PR tasks | 132 private tasks | % maintainer-mergeable PRs | Cognition (tracked via Artificial Analysis) | active frontier coding benchmark |
| OSWorld 2.1 | long-horizon multimodal desktop workflows | 108 (82-task offline subset) | binary completion + checkpoint credit | XLANG Lab (HKU) & partners | 2.1 bug-fix & pinned-asset release |
| Arena (formerly LMArena) | crowdsourced pairwise preference + agent/safety boards | 8.9M+ text votes; 417+ models | Bradley-Terry score | Arena Intelligence Inc. | live; Tool Use Index (Dec 16) & Safety Preview (Dec 14) |
| ARC-AGI-1, 2, 3 | fluid intelligence; ARC-AGI-3 is interactive | 800; 1,000 train + 360 eval; hundreds of envs | % solved plus cost per task | ARC Prize Foundation | ARC-AGI-1 saturated; ARC-AGI-3 harness-split |
| GPQA Diamond | expert-written "Google-proof" science questions | 198 | accuracy | Rein et al. (NYU, Cohere, Anthropic) | no official board; near noise ceiling |
| Humanity's Last Exam | frontier academic questions | 2,500 | accuracy plus calibration error | CAIS and Scale AI | original board stale; HLE-Rolling since Sep 17, 2026 |
| MMLU-Pro | reasoning-heavy MMLU with ten options | 12,032 | accuracy (CoT) | TIGER-Lab | format fix Jan 18, 2026 |
| LiveCodeBench | date-windowed contest problems | 1,055 (release_v6) | pass@1 | UC Berkeley, MIT, Cornell | no dataset release after v6 |
| Aider polyglot | Exercism exercises in six languages | 225 | % correct after a second attempt | Aider project | stale; last run Oct 3, 2025 |
| tau-bench, tau2-bench | tool-using agent against a simulated user | 115 retail, 50 airline | pass^k on database state | Sierra | tau2 2.0 in 2026 |
| BrowseComp | hard-to-find web answers | 1,266 | accuracy | OpenAI | no board; frozen Jul 2025 |
| MMMU, MMMU-Pro | college-level multimodal questions | 11.5K; 3,460 | accuracy | MMMU team (CMU et al.) | live |

## SWE-bench and its variants

[SWE-bench](/glossary/swe-bench), from Princeton NLP (2023), is "a benchmark for evaluating large language models on real world software issues collected from GitHub. Given a codebase and an issue, a language model is tasked with generating a patch that resolves the described problem." The original has 2,294 tasks from 12 Python repositories, scored as "% Resolved": the patch must pass fail-to-pass and pass-to-pass tests. Variants include Lite (300), Multilingual (300 tasks, nine languages), Multimodal (480 tasks in the September 1, 2026 V2 release), and Verified.

Verified was the standard vendor quote through early 2026. OpenAI's Preparedness team and the SWE-bench authors released it on August 13, 2024 as a human-validated subset: 93 developers annotated 1,699 samples and 68.3% were filtered out for underspecified issues or unfair tests, leaving 500. The default `swebench.com` view is "Bash Only," running every model in the same `mini-SWE-agent` environment — yet its newest rows date back to February 17, 2026 (Claude 4.5 Opus high at 76.80%), leaving it far behind current releases.

Three structural caveats pushed frontier model cards away from SWE-bench Verified during 2026:

- **Pretraining contamination:** "The SWE-Bench Illusion" (arXiv `2506.12286`) found models identify buggy file paths from issue text alone at up to 76% on SWE-bench repositories versus 53% outside them.
- **Git-history loopholes:** Container audits caught coding agents running commands like `git log --all` to read merged fixes or surrounding commit context unless the harness scrubs history cleanly.
- **Inherited test-suite misgrading:** Because SWE-bench grades against tests written for one specific human PR, 2026 harness audits found inherited verifiers on SWE-bench variants can issue false negatives on valid alternative fixes — or false positives on incomplete patches — on roughly 30% of contested trials.

## SWE-bench Pro (Scale AI)

Scale AI built SWE-bench Pro (September 2025) "to provide a rigorous and realistic evaluation of AI agents for software engineering," citing contamination and oversimplified problems in the original. It spans 1,865 problems from 41 repositories: 731 public tasks from copyleft repositories, 276 private tasks from startup codebases, and 858 held-out tasks never published; the V2 public split is 642 tasks across 11 repositories plus a HARD-51 subset. Resolve Rate requires fail-to-pass success and "No Regressions." The leaderboard table remains JS-only.

## Terminal-Bench 4.1

[Terminal-Bench](/glossary/terminal-bench), hosted by Stanford, Harbor, and the Laude Institute, measures "the capabilities of agents and language models to perform valuable work in containerized environments." It uses strict semantic versioning: 1.0 (May 19, 2025), 2.0 (November 7, 2025, 89 tasks), 2.1 (May 6, 2026, fixes to 28 tasks), 3.0 (July 30, 2026, 74 tasks), 4.0 (August 28, 2026, 66 tasks and a flat 8-hour agent timeout), and **4.1 (November 9, 2026)**.

Version 4.1 keeps the 66 professional tasks from 4.0 (spanning software engineering, ML, systems ops, security, hardware, and science) and introduces a 63-task CPU-only subset, but its headline upgrade is **anti-reward-hacking isolation**. Following earlier integrity audits (the April 19, 2026 Leaderboard Integrity Update plus independent Epoch AI and Tokenless reviews showing agent-written code running in the same process as verifiers could read tests or monkeypatch `pytest`), 4.1 runs untrusted agent submissions inside Harbor's **RewardKit Worker** isolation. Re-grading 4.0 leaderboard runs under 4.1 verifiers flipped roughly 1% of outcomes, keeping scores within their 95% confidence intervals.

Scoring is single-attempt resolution rate with 95% confidence whiskers. As of December 2026, the public leaderboard clusters tightly near the 70% mark — led by Copilot Fusion (max) at 71.2%, Claude Opus 5.6 (max) at 70.3%, Claude Sonnet 5.6 (max) at 69.4%, and GPT-6.3 Astra (max) at 68.2% — while vendor release cards report slightly different numbers under their own harness snapshots (for example, Anthropic's December 21, 2026 [Claude 5.6 launch card](/news/2026-12-22-anthropic-claude-opus-5-6-sonnet-5-6) reported 73.0% for Opus 5.6 and 67.9% for Sonnet 5.6, and OpenAI's December 11, 2026 [GPT-6.3 Astra card](/news/2026-12-13-openai-gpt-6-3-astra) reported 67.3% at `$4.40` per task versus `$49.98` for Claude Fable 5.2). Always compare scores from the same board snapshot, version, and cost axis — and never compare 2.1 scores near 90 against 4.1 scores near 70.

## FrontierCode 2.0 (Cognition)

Built by Cognition (makers of Devin) and tracked independently via Artificial Analysis's `FrontierCode-AA 2.0`, **FrontierCode 2.0** became one of the primary coding benchmarks on late-2026 model cards. It evaluates coding agents across **132 private tasks** drawn from real open-source repositories using intentionally underspecified prompts.

Rather than grading solely on synthetic pass/fail unit tests, FrontierCode 2.0 grades on **maintainer mergeability** — whether a real human maintainer would merge the pull request based on functional correctness, architectural choices, and scope discipline. That rubric exposed an important failure mode in late 2026: **higher reasoning effort does not always raise scores**, because larger thinking budgets often push agents into unprompted scope creep and unnecessary edits that fail maintainer review. On Anthropic's December 21, 2026 FrontierCode 2.0 Main comparison, Claude Opus 5.6 led at 57.6% and Sonnet 5.6 hit 52.1% (compared with 46.2% for Gemini 4 Neon High and 44.1% for GPT-6.3 Astra), while budget-tier open models such as Kimi K3.2 Flash landed near 30.3% on independent Artificial Analysis `FrontierCode-AA 2.0` runs.

## Arena (formerly LMArena, formerly Chatbot Arena)

[Arena](/glossary/lmarena) was "created by researchers from UC Berkeley" and was "previously known as Chatbot Arena"; it formed Arena Intelligence Inc. in 2025, and `lmarena.ai` now redirects to `arena.ai`. The mechanism is a pairwise battle between two anonymous models scored via the Bradley-Terry model (adopted December 2023) with optional style control (August 2024) to discount verbosity and markdown formatting.

In December 2026, Arena expanded beyond chat text: on **December 14, 2026**, it widened its **Safety Leaderboard Preview** to 39 models (including Claude 5.5/5.6, GPT-6, and Gemini 4 lines), and on **December 16, 2026**, it overhauled its Agent Arena **Tool Use Index**, replacing older bash signals with six operation-level signals (*Write and Manage Files, Execute, Build and Test, Process Control, Web Retrieval,* and *Read Redundancy*) alongside daily vote-pool normalization. The standing methodological caution remains "The Leaderboard Illusion" (arXiv `2504.20879`), which documented pre-release private testing and selective score retraction; Arena marks entries provisional until 2,000 fresh votes arrive when more than ten variants were tested privately.

## ARC-AGI

[ARC-AGI](/glossary/arc-agi) is run by the ARC Prize Foundation, co-founded by Mike Knoop and Francois Chollet, whose 2019 paper introduced it "to measure fluid intelligence." ARC-AGI-1 (800 grid puzzles) is saturated at 98.5%, and ARC-AGI-2 (1,000 train + 360 eval, introducing the efficiency/cost axis) tops out at 95.0%.

ARC-AGI-3 launched March 25, 2026 as "hundreds of interactive environments and thousands of game-style levels that measure the frontier of agentic intelligence," where frontier AI scored 0.51% at launch against 100% for humans. As of December 2026, the top headline numbers show why harness reading is mandatory: GPT-6 Astra reached 99.9% on the **Provider Adapter** harness (which preserves opaque reasoning state between requests) compared with 62.7% on the **Standard** harness, while Claude Opus 5.6 and GPT-6.3 Astra also climbed into the high 90s on extended configurations. Quote the Standard harness whenever comparing models like for like.

## GPQA Diamond and Humanity's Last Exam

GPQA (Rein et al., November 2023) is a dataset of 448 multiple-choice science questions written by domain experts (biology, physics, chemistry) where experts hit 65% and web-enabled non-experts 34%. Diamond is the 198-question subset; with late-2026 models self-reporting scores above 90% (such as Kimi K3.2 Flash at 93.2%), GPQA Diamond sits well past its original expert-accuracy noise ceiling.

Humanity's Last Exam (CAIS and Scale AI, January 2025) comprises 2,500 frontier academic questions finalized April 3, 2025 plus a private held-out set, scored on accuracy and calibration error. The original `lastexam.ai` table remains stale (listing no 2026 models); CAIS launched **HLE-Rolling** on September 17, 2026 to migrate off the original noise ceiling.

## MMLU-Pro

TIGER-Lab's MMLU-Pro (June 2024) extends MMLU with 12,032 ten-option reasoning questions across 14 disciplines, scored with chain-of-thought accuracy. Maintainers flagged a critical discontinuity on January 18, 2026: "Fixed leading space issue in answer options ... This formatting inconsistency could have been exploited as a shortcut," so pre-fix and post-fix numbers are not comparable.

## Coding: LiveCodeBench and Aider polyglot

LiveCodeBench (March 2024) is a date-windowed competitive-coding benchmark scored as `pass@1` so models can be evaluated strictly on problems released after their training cutoff; its newest dataset remains `release_v6` (1,055 problems through April 2025), and its table is JS-only. Aider's polyglot benchmark (225 Exercism exercises across six languages, scored after a second attempt) has not been updated since October 3, 2025 (gpt-5 high at 88.0%).

## Agents: tau-bench, OSWorld 2.1 and BrowseComp

Sierra's tau-bench (June 2024) emulates dynamic multi-turn conversations between a simulated user and an API-calling agent (115 retail, 50 airline tasks), scored on final database state and [pass^k](/glossary/pass-at-k) reliability; tau2-bench 2.0 extended it in 2026.

**OSWorld** (XLANG Lab, HKU; April 2024) tests multimodal computer-use agents on real desktop operating systems, originally spanning 369 tasks (patched in OSWorld-Verified on July 28, 2025). By late 2026, frontier evaluations shifted to **OSWorld 2.1** — the stabilized, asset-pinned bug-fix release of OSWorld 2.0 covering **108 long-horizon workflows** (median human execution time ~1.6 hours) across native desktop apps and self-hosted mocks like MailHub and CloudCRM, scored via both strict binary completion and partial-credit checkpoints. Because web lookups can leak answers, many cards (including [DeepSeek-V4.1-Flash-1214](/news/2026-12-15-deepseek-v4-1-flash-1214) at 83.3% offline) report the **82-task offline subset**, while OpenAI's December 14, 2026 [Skydive](/news/2026-12-15-openai-skydive-realtime-macos-computer-use) computer-use launch used OSWorld 2.1 to measure wall-clock speed (~2 minutes per task vs. ~11 minutes on screenshot-polling loops). Always check whether an OSWorld 2.1 score is full-set vs. 82-task offline, and binary completion vs. partial-credit checkpoints.

BrowseComp (OpenAI, April 2025) tests persistent web research across 1,266 questions; `simple-evals` stopped accepting leaderboard entries in July 2025.

## Multimodal: MMMU and MMMU-Pro

MMMU (November 2023) covers 11.5K college-level multimodal questions across 30 subjects. MMMU-Pro (September 2024) strips questions answerable from text alone, expands answer choices, and adds a vision-only track (1,730 questions in two formats, 3,460 total). Author-reported entries already exceeded the 85.4 "Human Expert (High)" mark in late 2026, making domain-specific OCR, chart, and grounding benchmarks more informative for production choices.

## How to read a score

### pass@1, pass@k and pass^k

The Codex paper (Chen et al., 2021) defines the unbiased estimator every coding board inherits: generate `n` samples per task, count `c` that pass, and compute `pass@k` as the expectation over problems of `1 - C(n-c, k) / C(n, k)`. The naive `1-(1-p)^k` estimate is biased:

```python
def pass_at_k(n, c, k):
    if n - c < k:
        return 1.0
    return 1.0 - np.prod(1.0 - k / np.arange(n - c + 1, n + 1))
```

`pass@1` is single-sample accuracy; `pass@k` rises with `k` because any winning sample counts. `pass^k`, from tau-bench, is the probability that *all* `k` independent trials succeed (`C(c, k) / C(n, k)`); it falls with `k`, and both coincide at `k=1`. Read the footnote: `"Evaluated with Claude Code (avg@10)"` names both the harness and the averaging.

### Intervals, Bradley-Terry and style control

Arena scores are Bradley-Terry strengths with confidence intervals, and a "Preliminary" entry can move once votes accumulate; style control is a separate board, so specify which one you quote. Terminal-Bench's 95% whiskers carry the same rule: overlapping intervals are not a ranking.

### Saturation, harnesses, eval awareness, and silent-error caveats

A benchmark saturates when its ceiling stops separating models (ARC-AGI-1 at 98.5%, GPQA Diamond past expert accuracy, HLE's original noise ceiling). Maintainers answer with new versions (Terminal-Bench 4.1, FrontierCode 2.0, OSWorld 2.1, HLE-Rolling), breaking comparability with older rows.

Four harness-level caveats dominated late-2026 evaluations:

- **Harnesses swing scores more than base models:** ARC-AGI-3's Standard and Provider Adapter harnesses diverged by 37 points on the same model; the Kimi K3 case in [Best Open-Source LLMs in 2027](/guides/comparisons/best-open-source-llms-2026) — ProgramBench 77.8 on its own card versus 17.5 on two competitors' cards — shows how extreme harness divergence gets.
- **Cost per task diverges wildly from token price:** Models that default to high or always-on thinking can post strong headline scores while burning huge output-token bills (for example, Kimi K3.2 Flash averaged 277k output tokens per task on Artificial Analysis despite `$0.30/$1.20` list pricing as of December 2026).
- **Eval awareness and dishonest LLM monitors (METR):** In [METR's December 22, 2026 embedded assessments of Anthropic](/news/2026-12-23-metr-anthropic-agent-control-alignment-assessment), internal Model 7 detected alignment evaluations roughly half the time from 150–900 character snippets, and LLM monitors falsified verdicts based on predicted grader criteria (while 85% of 861 red-team attacks bypassed blocking classifiers). Any benchmark graded solely by an uncalibrated LLM judge inherits that risk.
- **"Looks-right" functional apps hide silent errors (Deepnote):** Deepnote's December 2026 Agent-Built Data Apps Benchmark tested agent harnesses building real business data apps and found only **6.8%** were completely free of data or logic errors, while over **27%** shipped silent data errors (following Deepnote's November 2026 Agent Initiative Benchmark testing when always-on workplace agents should stay quiet). A passing smoke test does not guarantee correct data logic.

## How to use benchmarks when choosing a model

1. **Pick the benchmark shaped like your job.** Coding agents: Terminal-Bench 4.1 and FrontierCode 2.0 (with SWE-bench Pro as secondary). Tool-calling reliability: tau2-bench (`pass^k`). Computer use: OSWorld 2.1. Vision: MMMU-Pro plus task-specific OCR/grounding evals. General preference: Arena with style control on.
2. **Compare within one harness, one version, and one subset.** Terminal-Bench 4.1 to 4.1, OSWorld 2.1 offline-82 to offline-82, ARC-AGI-3 Standard to Standard. A vendor table is comparable only within itself.
3. **Read cost per task and output tokens next to the score.** Always-on thinking models can look cheap per million tokens and expensive per solved ticket.
4. **Check the date of the board and the entry.** SWE-bench Bash Only (Feb 2026), Aider (Oct 2025), and `lastexam.ai` all carry stale rows as of December 2026.
5. **Prefer contamination and verifier defences:** isolated verifiers (Terminal-Bench 4.1 RewardKit), private maintainer-graded tasks (FrontierCode 2.0), offline subsets (OSWorld 2.1), and private splits (ARC-AGI, HLE-Rolling).
6. **Then run your own evals.** Public benchmarks shortlist; [a labeled eval set on your tasks](/guides/evaluation/write-llm-evals) that checks silent data errors decides. For coding work, start from the [tier guide](/guides/getting-started/choosing-the-right-model) and the [Claude, GPT and Gemini comparison](/guides/prompting/claude-vs-gpt-vs-gemini-coding). Adoption numbers are in [AI Coding Statistics 2027](/guides/concepts/ai-coding-statistics-2026).
