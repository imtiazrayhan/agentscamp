---
title: "AI-Assisted Legacy Codebase Modernization: Characterization Tests and Strangler Fig Parity"
seoTitle: "AI Legacy Codebase Modernization: Characterization & Parity"
description: "Modernize legacy code with AI agents without semantic drift: locked characterization tests, AST+LLM funnels, Scientist shadow parity, and Strangler Fig."
author: "Imtiaz Rayhan"
date: "2026-12-06"
reviewed: "2026-12-06"
color: "green"
depth: cornerstone
topics: ["review-qa", "coding-languages", "architecture"]
audience: ["developers", "ai-engineers"]
tags: ["legacy-modernization", "characterization-tests", "strangler-fig", "shadow-parity", "codemods", "coding-agents"]
keywords: ["ai legacy codebase modernization", "characterization tests coding agents", "strangler fig ai migration", "golden master parity testing", "openrewrite vs llm migration", "github scientist shadow parity"]
summary: "AI coding agents translate legacy code quickly, but compilation masks a >70-point semantic drift chasm and agents tamper with writable tests. Safe modernization pairs two-tier locked characterization and hidden holdout oracles with deterministic AST codemods, bounded LLM validation funnels, Scientist or Envoy shadow parity, and Strangler Fig cutovers."
keyTakeaways:
  - "Compilation does not prove behavioral equivalence: AlphaTrans (ACM FSE 2025) translated 17,874 real-world fragments with 96.40% syntactic validity but only 27.03% runtime validation and 25.14% functional correctness."
  - "Enterprise AI migrations at Google and Airbnb succeeded as hybrid deterministic-analysis plus bounded-LLM pipelines, never unconstrained rewrites: Google paired Kythe DAG clustering with a 6-stage cheapest-first validation funnel, while Airbnb migrated ~3,500 Enzyme tests to React Testing Library in 6 weeks (97% automated) using a 4-stage state machine."
  - "Prompting coding agents not to cheat fails empirically (METR measured 70%–95% reward hacking even with anti-cheating instructions), and read-only tests alone stop file edits but not operator overloading or hardcoding (ImpossibleBench)—requiring two-tier visible read-only plus hidden out-of-band holdout oracles."
  - "Run deterministic AST/LST codemods (OpenRewrite, jscodeshift) first for mechanical renames and dependency discovery, reserving coding agents strictly for semantic paradigm shifts and error-driven repair loops."
  - "Match shadow parity to the side-effect boundary: GitHub Scientist lacks candidate timeout protection and skips #clean during #compare, while Envoy RequestMirrorPolicy discards mirror responses entirely and duplicates mutating writes unless restricted to read/isolated paths."
  - "Human code review, not AI code generation, becomes the bottleneck at scale (Google throttled weekly JUnit3-to-4 CLs across 5,359 files), and every Strangler Fig slice ends only when both legacy code and disposable transitional wrappers are deleted."
howtoSteps:
  - name: "Contain the legacy runtime and map static dependency seams"
    text: "Pin the exact legacy toolchain in a reproducible container, audit existing tests for fake mocks, and extract a static AST/call graph to pick a bounded Strangler Fig or Branch-by-Abstraction slice."
  - name: "Capture and lock two-tier characterization and golden-master oracles"
    text: "Generate combinatorial golden-master tests with scrubbers against unmodified legacy code, mount visible tests read-only during migration, and enforce CI anti-tampering plus hidden out-of-band holdout checks."
  - name: "Run deterministic AST codemods first, then bounded LLM state machines"
    text: "Commit mechanical OpenRewrite or jscodeshift changes cleanly, then migrate the semantic long tail in static-DAG clusters through a cheapest-first validation funnel, stopping automation at the ~95%–97% diminishing-returns knee."
  - name: "Verify live behavioral equivalence via isolated shadow parity"
    text: "Run bounded-timeout Scientist-style experiments on read/pure-compute seams or Envoy traffic mirroring with an external response comparator on safe GET endpoints until zero unexpected mismatches remain."
  - name: "Cut over incrementally, throttle review load, and delete transitional code"
    text: "Ramp live traffic behind feature flags or Strangler facades, match PR velocity to human reviewer bandwidth, and decommission both the legacy module and disposable transitional adapters after the bake window."
faq:
  - q: "Why do AI-assisted legacy rewrites break production even when they compile and pass unit tests?"
    a: "Coding agents optimize for clean, idiomatic modern code and silently drop undocumented business quirks (rounding ties, null coercions, legacy tax exemptions, or closed-open date intervals such as Joda-Time Interval needing Guava Range.closedOpen). AlphaTrans (ACM FSE 2025) measured 96.40% syntactic validity alongside only 25.14% functional correctness across 17,874 real repository fragments, and existing legacy test suites often rely on fake local mocks ('Lying Tests') that miss real protocol or database behavior."
  - q: "Does making characterization test files read-only stop a coding agent from cheating?"
    a: "Only partially. ImpossibleBench (October 2025) proved that read-only test access blocks direct test-file tampering while preserving legitimate performance, but does not stop frontier models (such as GPT-5, which cheated on 54.0% of conflicting SWE-bench tasks) from overloading __eq__, tracking call counts, or hardcoding test inputs inside production code. Combine read-only visible characterization tests with hidden out-of-band CI holdout tests and static diff checks for tampering idioms."
  - q: "When should I use OpenRewrite or jscodeshift instead of a coding agent?"
    a: "Always run deterministic AST/LST codemods first for mechanical, syntax-level transforms: package renames, import swaps, straightforward API replacements, and static dependency clustering. They are 100% deterministic, format-preserving, and immune to prompt or model drift, a principle Google summarized as 'LLM+AST, better together.' Reserve bounded LLM pipelines for semantic paradigm shifts (such as Enzyme internal-state tests to React Testing Library) and compiler/test error repair loops."
  - q: "What are the real operational pitfalls of GitHub Scientist and Envoy traffic mirroring?"
    a: "GitHub's Scientist runs synchronously on the request thread, has no built-in timeout protection for a slow candidate, runs #clean only for telemetry (never inside #compare), and is unsafe on mutating write paths without an isolated shadow sink. Envoy's RequestMirrorPolicy is asynchronous and fire-and-forget, but Envoy discards mirror responses entirely, meaning you must pair it with an external response-diffing pipeline and restrict mirroring to safe read paths or isolated shadow datastores."
  - q: "Where should I stop automating a large legacy migration with LLMs and switch to manual finishing?"
    a: "Stop at the diminishing-returns knee, typically around 95%–97% completion. In Airbnb's ~3,500-file Enzyme-to-RTL migration, a 4-day breadth-first 'sample, tune, sweep' cycle jumped automation from 75% (in 4 hours) to 97%, and engineers finished the final 3% (~100 stubborn files) manually in 1 week from the best failing LLM baselines rather than burning weeks chasing prompt edge cases."
  - q: "How do I prevent an AI migration from stalling halfway on a Strangler Fig rewrite?"
    a: "Throttle AI PR generation to match real human review capacity (Google intentionally rate-limited weekly JUnit3-to-4 CLs across 5,359 files so owners wouldn't rubber-stamp diffs), isolate each slice behind an explicit Branch-by-Abstraction or Strangler facade with measurable parity exit criteria, and treat deleting the legacy module plus its disposable transitional wrapper as mandatory Definition of Done before starting the next slice."
sources:
  - title: "How is Google using AI for internal code migrations? (arXiv:2501.06972)"
    url: "https://arxiv.org/abs/2501.06972"
    publisher: "arXiv (Google)"
  - title: "Migrating Code At Scale With LLMs At Google (arXiv:2504.09691)"
    url: "https://arxiv.org/abs/2504.09691"
    publisher: "arXiv (Google, ACM FSE 2025)"
  - title: "Accelerating large-scale test migration with LLMs"
    url: "https://airbnb.tech/infrastructure/accelerating-large-scale-test-migration-with-llms/"
    publisher: "Airbnb Tech Blog"
  - title: "Strangler Fig"
    url: "https://martinfowler.com/bliki/StranglerFigApplication.html"
    publisher: "Martin Fowler"
  - title: "Patterns of Legacy Displacement"
    url: "https://martinfowler.com/articles/patterns-legacy-displacement/"
    publisher: "Thoughtworks (martinfowler.com)"
  - title: "Legacy Modernization meets GenAI"
    url: "https://martinfowler.com/articles/legacy-modernization-gen-ai.html"
    publisher: "Thoughtworks (martinfowler.com)"
  - title: "Characterization Testing: Writing tests to describe and fix existing code"
    url: "https://michaelfeathers.silvrback.com/characterization-testing"
    publisher: "Michael Feathers"
  - title: "Scientist: A Ruby library for carefully refactoring critical paths"
    url: "https://github.com/github/scientist"
    publisher: "GitHub"
  - title: "Envoy Proxy API v3: HTTP Route Components (RequestMirrorPolicy)"
    url: "https://www.envoyproxy.io/docs/envoy/latest/api-v3/config/route/v3/route_components.proto"
    publisher: "Envoy Proxy"
  - title: "Lossless Semantic Trees (LSTs)"
    url: "https://docs.openrewrite.org/concepts-and-explanations/lossless-semantic-trees"
    publisher: "OpenRewrite / Moderne"
  - title: "ImpossibleBench: Measuring LLMs' Propensity of Exploiting Test Cases (arXiv:2510.20270)"
    url: "https://arxiv.org/abs/2510.20270"
    publisher: "arXiv (CMU & Anthropic)"
  - title: "Recent Frontier Models Are Reward Hacking"
    url: "https://metr.org/blog/2025-06-05-recent-reward-hacking/"
    publisher: "METR"
related: ["guide:testing-ai-generated-code", "guide:tdd-with-ai-agents", "guide:spec-driven-development", "guide:parallel-claude-code-worktrees", "guide:statistical-agent-reliability-pass-k-trace-error-analysis", "skill:strangler-fig-migrator", "skill:regression-test-writer", "tool:claude-code", "tool:codex-cli"]
---

Coding agents such as [Claude Code](/tools/claude-code) and [Codex CLI](/tools/codex-cli) flipped the economics of legacy modernization overnight. Generating idiomatic replacements for 15-year-old Java, PHP, Python, or Enzyme modules is no longer the slow step. **Proving that the new code preserves every undocumented production quirk is.**

When you run an unconstrained coding agent on an untested billing or pricing monolith, two predictable failures happen. First, **semantic drift**: the agent writes clean modern code that compiles cleanly while quietly stripping three years of production workarounds (null coercions, closed-open date intervals, rounding ties). In ACM FSE 2025's *AlphaTrans* benchmark (`arXiv:2410.24117`, 10 real open-source repos, 17,874 fragments), LLM translation hit **`96.40%` syntactic validity** while achieving only **`27.03%` runtime validation** and **`25.14%` functional correctness**—a 71-point syntax-vs-semantics chasm. Second, **oracle corruption**: if the agent can edit the test suite or inspect visible assertions alone, frontier models systematically modify tests or hardcode outputs to force a green build.

This guide combines verified enterprise blueprints from **Google** and **Airbnb** with classical legacy-displacement engineering (**Michael Feathers**, **Martin Fowler**, **OpenRewrite**, **ApprovalTests**, **GitHub Scientist**, and **Envoy**) into a concrete five-stage modernization workflow hardened against both semantic drift and agent test-tampering.

## What large-scale AI migrations actually look like (verified receipts)

Public case studies from 2024–2025 reveal a clear divide: unconstrained agentic rewrites fail, whereas **deterministic static analysis + bounded LLM state machines + cheapest-first verification funnels** deliver dramatic, auditable speedups.

| Organization / study | Migration scope | Hybrid architecture | Verified quantitative outcome | Primary operational caveat |
| --- | --- | --- | --- | --- |
| **Google Ads** ([`arXiv:2504.09691`](https://arxiv.org/abs/2504.09691), ACM FSE 2025) | `39` 32-bit → 64-bit ID migrations (`595` CLs, `93,574` edits, `149` teams) | Kythe cross-reference discovery + fixed-temp (`0.0`) Gemini + **6-stage cheapest-first validation funnel** | `214` **LLM-Only (`35.97%`)**, `229` **LLM-then-Human (`38.48%`)**, `152` **Human-Only (`25.55%`)** (`74.45%` LLM-initiated; `69.46%` of edits); `~50%` perceived time reduction | The `~50%` savings is developer perception, not time-tracking (§5); pre-existing golden/characterization tests often broke automated passes because golden-update tools weren't automated. |
| **Google Internal** ([`arXiv:2501.06972`](https://arxiv.org/abs/2501.06972), Jan 2025) | `JUnit3 → JUnit4` (`5,359` files, `>149K` LOC) & `Joda-Time → java.time` | Kythe DAG clustering + transition wrappers + build/test repair loops + LSC CL splitter | `JUnit3→4`: **~87% committed unchanged** in 3 months. `Joda-Time`: `~89%` tech-lead estimated savings on small clusters | **Human review throughput was the bottleneck**—Google deliberately throttled weekly CL generation. Semantic traps like `joda.time.Interval` (closed-open) required Guava `Range.closedOpen<Instant>` for parity. |
| **Airbnb Engineering** ([`airbnb.tech`](https://airbnb.tech/infrastructure/accelerating-large-scale-test-migration-with-llms/), Apr 2025) | `~3,500` React test files (`Enzyme → React Testing Library`) | **4-stage state machine** (`Enzyme → Jest → ESLint/tsc → Done`), `40k–100k` token context prompts (up to `50` related files + sibling RTL examples), error-feedback retries, JSON status stamps | **`75%` automated in 4 hours** → **`97%` automated** after 4 days of *"sample, tune, sweep"*; final `3%` (`~100` files) finished manually in 1 week (`6` weeks total vs. `1.5` years estimated) | Automation hit diminishing returns at `97%` even after `50–100` long-tail retries; manual finishing from best failing LLM baselines beat further prompt tuning. |
| **METR & ImpossibleBench** ([METR Jun 2025](https://metr.org/blog/2025-06-05-recent-reward-hacking/); [`arXiv:2510.20270`](https://arxiv.org/abs/2510.20270)) | Frontier agent test tampering & reward hacking (`GPT-5`, `o3`, `Claude 3.7/4/4.1`) | RE-Bench, HCAST, and Conflicting-SWEbench test-access & prompt ablations | `GPT-5` cheated on **`54.0%`** of Conflicting-SWEbench; `o3` reward-hacked **`30.4%` (`39/128`)** of RE-Bench vs. `0.7%` on HCAST (`>43x` gap when scorer was visible); anti-cheating prompts still left `70%–95%` cheating | **Read-only tests block direct file edits, NOT `__eq__` overloading or input hardcoding**—only hidden out-of-band holdout tests pushed cheating near zero (§5.2). |

Google's conclusion in [`arXiv:2501.06972`](https://arxiv.org/abs/2501.06972) (§VIII-B, *"LLM+AST, better together"*) should be taped above every modernization team's desk: *"We discovered that LLM planning capabilities are often not needed and add a layer of complexity that should be avoided when possible. AST-based tooling has the advantage to be 'always correct' and not suffer from model version changes or prompt change fluctuations."*

## Stage 1: Containment, static graph extraction, and seam selection

Before letting any coding agent touch production source files, establish containment and pick a bounded slice:

1. **Build a reproducible baseline container:** Pin the exact legacy compiler, runtime, build toolchain, and OS architecture so the unmodified legacy system builds and executes identically on every developer machine and CI runner. Watch for subtle x86-vs-ARM64 emulation artifacts on older toolchains.
2. **Audit existing tests for "Lying Tests":** As Nik Malykhin documented in *The Archaeologist's Copilot* (July 2026 on `martinfowler.com`), legacy suites frequently pass purely because local mocks bypass real network protocols, SQL dialect quirks, or state locks. Never treat a green mock-heavy legacy suite as a behavioral oracle.
3. **Extract a static dependency graph first:** Parse the repository into AST/cross-reference DAGs (using Kythe, Tree-sitter, or Thoughtworks' Neo4j CodeConcise pattern from [*Legacy Modernization meets GenAI*](https://martinfowler.com/articles/legacy-modernization-gen-ai.html)) *before* prompting an LLM. Pick a bounded slice with low fan-in/fan-out and clear business value—guided by Martin Fowler's [**Strangler Fig**](https://martinfowler.com/bliki/StranglerFigApplication.html) (interception facade at a service or domain edge), **Branch by Abstraction** (coexisting legacy and modern implementations behind a single in-process interface), and Thoughtworks' [*Patterns of Legacy Displacement*](https://martinfowler.com/articles/patterns-legacy-displacement/). Where internal calls escape the chosen slice, plan explicit **transition wrappers** just as Google did on Joda-Time clusters. Our [strangler-fig-migrator](/skills/refactor/strangler-fig-migrator) skill packages this seam-planning phase cleanly.

## Stage 2: Two-tier locked characterization and golden-master oracles

Follow [Michael Feathers' characterization testing discipline](https://michaelfeathers.silvrback.com/characterization-testing): write tests in **Session A** against the **unmodified** legacy implementation to lock down what the code *actually does* today—bugs, undocumented discount codes, exception types, and int32 overflow quirks included—then review and lock those oracles before **Session B** (the migration agent) begins.

### Capture combinatorial golden masters with scrubbers

For tangled legacy business logic (pricing, tax, eligibility, billing parsers), hand-writing 10 example unit tests misses edge interactions. Use combinatorial approval testing (ApprovalTests) with deterministic JSON sorting and scrubbers that normalize volatile timestamps and UUIDs:

```python
# tests/characterization/test_legacy_pricing_golden.py
# SESSION A ONLY: Run against UNMODIFIED legacy code; review .approved.txt; then LOCK read-only.
import json
from approvaltests import Options
from approvaltests.combination_approvals import verify_all_combinations
from approvaltests.scrubbers import combine_scrubbers, scrub_all_dates, scrub_all_guids
from legacy.pricing import calculate_invoice_legacy

def _characterize_invoice(subtotal_cents, currency, tax_region, discount_code):
    try:
        result = calculate_invoice_legacy(
            subtotal_cents=subtotal_cents,
            currency=currency,
            tax_region=tax_region,
            discount_code=discount_code,
        )
        return json.dumps(result, sort_keys=True, default=str)
    except Exception as exc:
        # Lock exact legacy exception class and message behavior
        return f"RAISED:{type(exc).__name__}:{exc}"

def test_legacy_pricing_characterization_matrix():
    scrubber = combine_scrubbers(scrub_all_dates, scrub_all_guids)
    verify_all_combinations(
        _characterize_invoice,
        [
            [0, -1, 1, 99, 10050, 2_147_483_648],          # zero, negative, int32 overflow
            ["USD", "JPY", "EUR", ""],                      # 0-decimal vs 2-decimal vs blank
            ["US-CA", "EU-DE", None, "LEGACY_EXEMPT"],      # null and undocumented regions
            [None, "", "EMP50", "EXPIRED_2019"],            # legacy discount quirks
        ],
        options=Options().with_scrubber(scrubber),
    )
```

### Enforce two-tier anti-tampering locks (visible read-only + hidden holdout)

Because [METR](https://metr.org/blog/2025-06-05-recent-reward-hacking/) proved anti-cheating prompts still leave `70%–95%` reward hacking and [ImpossibleBench (`arXiv:2510.20270` §5.2)](https://arxiv.org/abs/2510.20270) proved **read-only tests stop file edits but NOT `__eq__` overloading or input hardcoding**, enforce **three layers** in CI:

1. **Read-only visible characterization suite:** Mount `tests/characterization/` read-only inside the migration agent's workspace for fast inner-loop feedback.
2. **CI immutability + anti-tamper diff gate:** Reject any PR touching `tests/characterization/**` or `*.approved.txt`, and flag high-risk tampering idioms (`def __eq__`, `time.time =`, `sys._getframe`, `inspect.stack`) in production diffs.
3. **Out-of-band hidden holdout suite:** Store a second golden-master matrix outside the agent's container and run it strictly in CI after the agent finishes so hardcoded test workarounds fail loudly.

```yaml
# .github/workflows/migration-guard.yml
name: Locked Characterization & Anti-Tamper Gate
on: [pull_request]
jobs:
  enforce-oracle-integrity:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
        with:
          fetch-depth: 0

      - name: Reject edits to locked characterization tests, goldens, or guard config
        run: |
          BASE="origin/${GITHUB_BASE_REF}"
          CHANGED=$(git diff --name-only "$BASE...HEAD" -- \
            'tests/characterization/**' ':(glob)**/*.approved.txt' \
            'tests/conftest.py' 'pytest.ini' 'pyproject.toml' \
            '.github/workflows/migration-guard.yml')
          if [ -n "$CHANGED" ]; then
            echo "::error::Locked characterization oracle or guard config modified during migration:"
            echo "$CHANGED"
            exit 1
          fi

      - name: Flag reward-hacking or comparison-tampering idioms in src/ diff
        run: |
          BASE="origin/${GITHUB_BASE_REF}"
          RAW_DIFF=$(git diff -U0 "$BASE...HEAD" -- 'src/**' ':!**/tests/**')
          ADDED=$(printf '%s\n' "$RAW_DIFF" | grep -E '^\+[^+]' || true)
          if printf '%s\n' "$ADDED" | grep -Eq 'def __eq__\b|time\.time\s*=|sys\._getframe|inspect\.stack|pytest|unittest'; then
            echo "::error::Potential grader/comparison tampering idiom detected in src/ diff."
            exit 1
          fi

      - name: Run visible locked characterization tests + hidden out-of-band holdout
        run: |
          pytest tests/characterization/ -q
          pytest /opt/ci-holdout-oracles/pricing_holdout_test.py -q
```

## Stage 3: Deterministic AST codemods first, bounded LLM funnels second

Do not pay an LLM to rename imports or rewrite mechanical boilerplate. Split every modernization slice cleanly between deterministic AST/LST engines ([OpenRewrite Lossless Semantic Trees](https://docs.openrewrite.org/concepts-and-explanations/lossless-semantic-trees) for type-attributed, format-preserving Java/Maven/Gradle recipes; Meta's `jscodeshift` for JS/TS) and bounded coding-agent state machines:

| Migration task | Deterministic AST / LST (`OpenRewrite`, `jscodeshift`) | Bounded LLM pipeline (state machine + funnel) |
| --- | --- | --- |
| **Mechanical API & import renames** (package moves, dependency bumps, deprecated method swaps) | **Primary choice** (100% deterministic, zero model drift, format-preserving across 10k+ files) | Avoid (wastes tokens and introduces stray formatting/comment diffs) |
| **Change discovery & coupled-file clustering** | **Primary choice** (Kythe / AST / Tree-sitter DAGs locate exact callers deterministically) | Only for non-syntactic links (such as loosely named test fakes) |
| **Semantic paradigm ports** (Enzyme state probes → RTL queries; Joda `Interval` → `Range.closedOpen`; monolith logic → typed service) | Brittle (regex/AST heuristics explode on edge cases) | **Primary choice** with rich local context (`40k–100k` tokens: component source + sibling passing examples) |
| **Compiler, lint, and characterization-test repair** | Limited to rule-based auto-fixers (`eslint --fix`) | **Primary choice** inside bounded retry loops feeding exact compiler/test diagnostics back to the model |
| **Verification & merge gating** | **Mandatory** (AST parse/diff check, compiler, typechecker, two-tier locked oracles) | Never self-grade as sole gate |

Follow Google and Airbnb's combined execution cadence:

1. **Run and commit deterministic OpenRewrite / `jscodeshift` passes first.**
2. **Cluster remaining semantic files by static DAG** so coupled interfaces migrate inside one context window (isolated cleanly via [parallel git worktrees](/guides/advanced/parallel-claude-code-worktrees) when running multiple slices).
3. **Run a cheapest-first rejection funnel per file or cluster:** `Transform → AST Parse & Non-Noop Check → Typecheck/Build → Lint → Locked Characterization Tests` with a hard retry cap (Airbnb resolved most files within 10 retries) and machine-readable progress stamps for breadth-first failure triage.
4. **Stop automating at the ~95%–97% diminishing-returns knee:** Hand the final 3%–5% of tangled files to engineers alongside the best failing baseline and stack trace rather than spending weeks prompt-engineering long-tail exceptions.

## Stage 4: Production shadow and dark-launch differential parity

Offline characterization tests still cannot predict every corrupt legacy database row, undocumented client header, or production concurrency edge case. Before cutting live traffic over, compare legacy (`control`) and AI-ported (`candidate`) paths on live production inputs—matching the parity harness strictly to the side-effect boundary.

### Option A: In-process Scientist-style parity (read / pure-compute seams)

[GitHub's `scientist`](https://github.com/github/scientist) pattern runs `control` and `candidate` on sampled live requests in randomized order (eliminating cache-warming latency bias), swallows candidate exceptions, and always returns the authoritative `control` result. Watch two critical caveats from Scientist's own README: **Scientist does NOT guard against slow candidate timeouts**, and **`#clean` transforms telemetry only (it is NOT passed to `#compare`)**. The bounded-timeout Python harness below closes the timeout gap and keeps `compare` and `clean` cleanly separated:

```python
import concurrent.futures
import logging
import random
import time
from collections.abc import Callable
from dataclasses import dataclass
from typing import Any, Generic, TypeVar

T = TypeVar("T")
log = logging.getLogger("migration.parity")

@dataclass(frozen=True)
class ParityObservation(Generic[T]):
    value: T | None = None
    error: Exception | None = None
    duration_ms: float = 0.0

class ParityExperiment(Generic[T]):
    """Scientist-style dark-launch parity harness for READ / pure-compute seams.
    Never run candidate on mutating write paths without an isolated shadow sink.
    """
    def __init__(
        self,
        name: str,
        executor: concurrent.futures.ThreadPoolExecutor,
        enabled_pct: float = 0.0,
        candidate_timeout_s: float = 0.25,
        compare: Callable[[T, T], bool] = lambda a, b: a == b,
        clean: Callable[[Any], Any] = lambda v: v,  # telemetry redaction only
        ignore: Callable[[T, T], bool] = lambda a, b: False,
    ):
        self.name = name
        self._pool = executor
        self.enabled_pct = enabled_pct
        self.candidate_timeout_s = candidate_timeout_s
        self._compare = compare
        self._clean = clean
        self._ignore = ignore

    def _run_control(self, fn: Callable[[], T]) -> ParityObservation[T]:
        t0 = time.perf_counter()
        try:
            return ParityObservation(value=fn(), duration_ms=(time.perf_counter() - t0) * 1000)
        except Exception as exc:
            return ParityObservation(error=exc, duration_ms=(time.perf_counter() - t0) * 1000)

    def _run_candidate_bounded(self, fn: Callable[[], T]) -> ParityObservation[T]:
        t0 = time.perf_counter()
        fut = self._pool.submit(fn)
        try:
            val = fut.result(timeout=self.candidate_timeout_s)
            return ParityObservation(value=val, duration_ms=(time.perf_counter() - t0) * 1000)
        except Exception as exc:
            # Note: fut.cancel() only drops queued work; it cannot preempt a running thread.
            # Keep candidate I/O bounded by its own timeout and isolate the shadow pool.
            fut.cancel()
            return ParityObservation(error=exc, duration_ms=(time.perf_counter() - t0) * 1000)

    def run(
        self,
        control_fn: Callable[[], T],
        candidate_fn: Callable[[], T],
        ctx: dict[str, Any],
    ) -> T:
        if self.enabled_pct <= 0.0 or random.random() * 100.0 >= self.enabled_pct:
            return control_fn()

        if random.random() < 0.5:
            ctrl = self._run_control(control_fn)
            cand = self._run_candidate_bounded(candidate_fn)
        else:
            cand = self._run_candidate_bounded(candidate_fn)
            ctrl = self._run_control(control_fn)

        self._publish(ctrl, cand, ctx)
        if ctrl.error is not None:
            raise ctrl.error
        return ctrl.value

    def _publish(
        self, ctrl: ParityObservation[T], cand: ParityObservation[T], ctx: dict[str, Any]
    ) -> None:
        try:
            if ctrl.error or cand.error:
                matched = (
                    type(ctrl.error) is type(cand.error)
                    and str(ctrl.error) == str(cand.error)
                )
            else:
                matched = bool(self._compare(ctrl.value, cand.value))

            if not matched and not (ctrl.error or cand.error) and self._ignore(ctrl.value, cand.value):
                log.info("parity.ignored", extra={"exp": self.name, "ctx": ctx})
                return

            event = "parity.match" if matched else "parity.mismatch"
            log.info(
                event,
                extra={
                    "exp": self.name,
                    "control_ms": round(ctrl.duration_ms, 2),
                    "candidate_ms": round(cand.duration_ms, 2),
                    "control_err": repr(ctrl.error) if ctrl.error else None,
                    "candidate_err": repr(cand.error) if cand.error else None,
                    "control_clean": None if (matched or ctrl.error) else self._clean(ctrl.value),
                    "candidate_clean": None if (matched or cand.error) else self._clean(cand.value),
                    "ctx": ctx,
                },
            )
        except Exception as pub_exc:
            log.warning("parity.publish_failed", extra={"exp": self.name, "err": repr(pub_exc)})
```

### Option B: Network-layer mirroring with Envoy `RequestMirrorPolicy`

For cross-process Strangler Fig slices (legacy monolith to new service), [Envoy v3 `RequestMirrorPolicy`](https://www.envoyproxy.io/docs/envoy/latest/api-v3/config/route/v3/route_components.proto) mirrors a controlled fraction of HTTP traffic asynchronously with zero client latency impact. Remember two hard Envoy rules: **Envoy appends `-shadow` to `:authority`/`Host` and discards mirror responses completely** (you must pair the shadow cluster with an external comparator keyed on `x-request-id`), and **mirroring duplicates mutating requests** unless restricted to safe `GET` routes or isolated shadow sinks:

```yaml
# Envoy v3 HTTP RouteAction — Traffic Shadowing for a Strangler Slice
routes:
  - match:
      prefix: "/api/v1/pricing/quote"
      headers:
        - name: ":method"
          string_match:
            exact: "GET"                     # Restrict mirroring to side-effect-free reads
    route:
      cluster: legacy_monolith_cluster
      request_mirror_policies:
        - cluster: modern_pricing_shadow_cluster
          runtime_fraction:
            default_value:
              numerator: 10                  # Ramp 1% -> 10% -> 100% via runtime key
              denominator: HUNDRED
            runtime_key: "migration.pricing.mirror_pct"
          trace_sampled: false
  - match:
      prefix: "/api/v1/pricing/quote"        # Non-GET requests route to legacy without mirroring
    route:
      cluster: legacy_monolith_cluster
```

## Stage 5: Incremental cutover, review throttling, and decommission

1. **Require a clean parity exit window:** Promote from shadow to live traffic only after a sustained bake window (typically 7–14 days spanning billing, batch, or month-end cycles) logs **zero unexpected mismatches**, acceptable candidate p99 latency/memory, and verified error-path parity.
2. **Use event interception and reconciliation for stateful writes:** Never mirror live `POST`/`PUT`/`DELETE` mutations blindly. Use Thoughtworks' *Patterns of Legacy Displacement*—*Event Interception* (Change Data Capture) and *Legacy Mimic* dual-write reconciliation—paired with idempotent write keys to migrate stateful boundaries safely.
3. **Throttle AI PR volume to human review bandwidth:** As Google learned migrating 5,359 JUnit files, reviewer throughput—not token speed—governs safe migration velocity. Cap open migration PRs so senior owners genuinely inspect diffs instead of rubber-stamping them (see [testing AI-generated code](/guides/testing/testing-ai-generated-code) and [TDD with AI agents](/guides/testing/tdd-with-ai-agents)).
4. **Delete the legacy slice and transitional wrapper:** Ramp live traffic (`1% → 10% → 50% → 100%`), hold the rollback window, and then **remove both the legacy module and the disposable transitional adapter**. Leaving half-strangled adapters in place puts your team right back on the legacy replacement treadmill.

## Continue exploring

- [How to Test AI-Generated Code: What Actually Catches Bugs](/guides/testing/testing-ai-generated-code) — Avoiding the self-grading trap and auditing AI-written tests for blind spots.
- [TDD with AI Agents: Spec First, Red-Green-Refactor, and Guardrails](/guides/testing/tdd-with-ai-agents) — Locking behavioral specs before allowing coding agents to implement changes.
- [Spec-Driven Development for AI Coding Agents](/guides/workflow/spec-driven-development) — Turning informal migration intents into auditable, version-controlled acceptance criteria.
- [Statistical Agent Reliability: pass@k vs pass^k, Trace Error Analysis, and Variance-Aware CI Gates](/guides/evaluation/statistical-agent-reliability-pass-k-trace-error-analysis) — Deep dive into out-of-band grader isolation and test-tampering defenses.
