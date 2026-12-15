---
title: "10 Best Claude Skills for Refactoring"
description: "Compare Claude skills and commands for clean-code passes, renames, module splits, dead code, upgrades, import cycles, flags, strict types, and migrations."
author: "Imtiaz Rayhan"
date: "2026-09-11"
updated: "2026-12-15"
reviewed: "2026-12-15"
color: "green"
topics: ["coding-languages", "architecture"]
audience: ["developers"]
tags: ["claude-skills", "refactoring", "clean-code", "technical-debt", "code-quality", "best-of"]
seoTitle: "10 Best Claude Skills for Refactoring"
seoDescription: "Compare 10 Claude refactoring skills and commands by tool permissions, failure modes, and static-analysis loops: renames, splits, dead code, and types."
summary: "Vague cleanup prompts cause silent behavior drift, false-positive deletions, and giant unreviewable diffs. Match the smell to the right scoped skill or command: all ten add only ~837 tokens to startup context and separate full test-loop runners from edit-only and read-only planners."
keyTakeaways:
  - "All ten refactoring commands and skills combined add only ~837 tokens of startup metadata; full bodies (~1,155–1,944 tokens) load only when triggered."
  - "Check tool permissions before delegating: four items include both Edit and Bash to run the build/test loop themselves, three are Edit-only (so you or a hook must run verification), and three omit Edit/Write entirely to act as safe analyzers or planners first."
  - "Never accept a refactoring diff where a test assertion changed alongside the code—both refactor and rename-symbol treat a modified test assertion as proof that behavior shifted."
  - "Static dead-code scanners miss dynamic template imports, Next.js file-system routes, reflection, and published exports; remove one candidate per commit and re-run build and tests after each."
  - "Break import cycles by mapping them with madge or dpdm and extracting a leaf module—not by dumping files into a shared/ folder or silencing errors with lazy require()."
faq:
  - q: "Is there a clean code skill for Claude?"
    a: "Start with the refactor slash command. It establishes a green test baseline first, targets named smells (deep nesting, duplication, vague identifiers, mixed abstraction levels) one transformation at a time, and reverts if tests fail. Add extract-module for overgrown files, or invoke the refactoring-specialist subagent when you want an isolated multi-step cleanup."
  - q: "What is the best Claude refactoring skill?"
    a: "Match the specific failure mode rather than asking for a general cleanup. Use extract-module for god files, circular-dependency-breaker for load-order undefined crashes, dead-code-finder for unused exports and dependencies, feature-flag-retirer for settled rollouts, and type-coverage-improver to reach TypeScript strict mode without a 400-error diff."
  - q: "Why do some refactoring skills omit Bash or Edit from allowed-tools?"
    a: "To match blast radius to the job. Planners and auditors (dependency-upgrade-planner, monorepo-boundary-auditor) intentionally omit Edit and Write so an audit cannot mutate your tree. Edit-only skills (extract-module, feature-flag-retirer, strangler-fig-migrator) omit Bash so Claude cannot run arbitrary shell commands without explicit approval—pair them with a manual test step or a PostToolUse hook."
  - q: "Why not use find-and-replace to rename a symbol?"
    a: "Project-wide string replace mangles substrings (user inside username), same-name locals in other scopes, and wire contracts like JSON keys or DI tokens. The rename-symbol command inspects definition scope, prefers language-server rename when available, leaves serialized wire names intact unless instructed, and verifies with typecheck, build, and tests."
related: ["guide:best-claude-skills-for-code-review", "guide:best-claude-skills-2026", "command:refactor", "skill:extract-module", "skill:dead-code-finder", "skill:circular-dependency-breaker"]
sources:
  - title: "Extend Claude with skills"
    url: "https://code.claude.com/docs/en/skills"
    publisher: "Anthropic"
  - title: "anthropics/skills (official skills repository)"
    url: "https://github.com/anthropics/skills"
    publisher: "Anthropic"
  - title: "Knip documentation"
    url: "https://knip.dev/"
    publisher: "Knip"
  - title: "Madge"
    url: "https://github.com/pahen/madge"
    publisher: "GitHub"
  - title: "TypeScript TSConfig strict"
    url: "https://www.typescriptlang.org/tsconfig/#strict"
    publisher: "TypeScript"
  - title: "Strangler Fig Application"
    url: "https://martinfowler.com/bliki/StranglerFigApplication.html"
    publisher: "martinfowler.com"
---

Telling a coding agent to "clean up this module" produces four predictable bugs in real codebases: it quietly rewrites a failing unit test to match a broken refactor; it deletes a file-system route or dynamic `import(\`./handlers/\${name}\`)` that static search couldn't trace; it breaks an import cycle by stuffing unrelated code into a `shared/` junk drawer; or it flips TypeScript `--strict` on all at once and papers over 200 compiler errors with `as any`.

The ten installable slash commands and skills below prevent those failure modes by pairing each smell with a deterministic tool (`knip`, `madge`, `tsc --noEmit`, `gopls rename`, lockfile audits) and strict guardrails on what Claude is allowed to mutate. Two are slash commands for weekly inner-loop edits; eight are specialized skills for heavier structural debt.

Scope note: all ten items below come from AgentsCamp's open-source catalog built for [Anthropic's Claude Code skills format](https://code.claude.com/docs/en/skills), alongside Anthropic's reference examples in [anthropics/skills](https://github.com/anthropics/skills).

## Tool permissions and context cost at a glance

Measured directly across AgentsCamp's ten refactoring files as of December 2026 (~4 bytes per token), installing the entire stack adds only **~837 tokens** of startup metadata (`~782` tokens across the eight skills plus `~55` tokens for the two slash commands). Full bodies (`~1,155` to `~1,944` tokens each) load only when triggered.

More operationally useful is checking each item's `allowed-tools` boundary before running it on a sensitive repo:

| Item | Best for | `allowed-tools` scope | Permission class | Body size |
| --- | --- | --- | --- | --- |
| [refactor](/commands/refactor/refactor) (cmd) | Clean-code pass on one target | `Read, Grep, Glob, Edit, Write, Bash` | Edit + self-verifying test loop | ~1,267 tok |
| [rename-symbol](/commands/refactor/rename-symbol) (cmd) | Scoped cross-repo renames | `Read, Grep, Glob, Edit, Bash` | Edit + self-verifying test loop | ~1,905 tok |
| [extract-module](/skills/refactor/extract-module) | Splitting an overgrown file | `Read, Grep, Glob, Edit` | Edit-only (no `Bash`) | ~1,417 tok |
| [dead-code-finder](/skills/refactor/dead-code-finder) | Unused exports, files, deps | `Read, Grep, Glob, Bash` | Analyzer + shell-gated cleanup | ~1,155 tok |
| [dependency-upgrade-planner](/skills/refactor/dependency-upgrade-planner) | Majors-behind upgrades | `Read, Grep, Glob, Bash` | Read-only planner (no `Edit`) | ~1,452 tok |
| [circular-dependency-breaker](/skills/refactor/circular-dependency-breaker) | Breaking import cycles | `Read, Grep, Glob, Edit, Bash` | Edit + self-verifying cycle check | ~1,618 tok |
| [feature-flag-retirer](/skills/refactor/feature-flag-retirer) | Removing settled flags | `Read, Grep, Glob, Edit` | Edit-only (no `Bash`) | ~1,290 tok |
| [type-coverage-improver](/skills/refactor/type-coverage-improver) | Incremental TS `--strict` | `Read, Grep, Glob, Edit, Bash` | Edit + self-verifying `tsc` loop | ~1,678 tok |
| [strangler-fig-migrator](/skills/refactor/strangler-fig-migrator) | Incremental legacy replacement | `Read, Grep, Glob, Edit` | Architecture plan + seam edits | ~1,944 tok |
| [monorepo-boundary-auditor](/skills/workflow/monorepo-boundary-auditor) | Package graph & layer rules | `Read, Grep, Glob, Bash` | Read-only auditor (no `Edit`) | ~1,843 tok |

Watch that middle column when running in a locked-down Claude Code session:
- **Edit + Bash (4 items):** `refactor`, `rename-symbol`, `circular-dependency-breaker`, and `type-coverage-improver` can edit code and re-run `tsc`, `madge`, or your test suite autonomously in one loop.
- **Edit-only, no Bash (3 items):** `extract-module`, `feature-flag-retirer`, and `strangler-fig-migrator` intentionally omit `Bash` from `allowed-tools` to keep blast radius narrow. Claude will ask your approval before running builds/tests unless you wire a test command or `PostToolUse` verification hook.
- **Bash-only, no Edit/Write (3 items):** `dependency-upgrade-planner` and `monorepo-boundary-auditor` are strictly read-only planners that use `Bash` to inspect lockfiles and package graphs without touching source files. `dead-code-finder` uses `Bash` to run `knip`/`vulture`/`staticcheck` and build checks, gating removals behind explicit verification rather than bulk edits.

## 1. refactor: behavior-preserving cleanup without silent fixes

[refactor](/commands/refactor/refactor) is the weekly workhorse when a module works in production but has turned unreadable—deeply nested conditionals, duplicated parsing blocks, or mixed HTTP and domain logic. Its first move is running the relevant tests to record a passing baseline. If nothing covers the target, it stops and either writes a minimal characterization test or asks how you want to proceed instead of editing blind.

Two rules separate it from a freeform prompt: it reports genuine bugs it discovers rather than quietly "fixing" them mid-refactor, and it treats any test assertion that had to change as proof that behavior shifted.

**Pick it** for focused cleanups on code that already has fast unit or integration tests. **Skip it** when you also want to change behavior or fix a bug—do the refactor in one commit and the behavior change in a second commit so code review stays sane.

## 2. rename-symbol: rename across scopes without breaking wire contracts

Global search-and-replace fails in two expensive ways: it corrupts substrings and shadowed locals (`user` inside `username`, or a same-named prop in an unrelated component), and it blindly renames serialized JSON keys, database column names, or dependency-injection string tokens that external callers depend on.

[rename-symbol](/commands/refactor/rename-symbol) reads the symbol's definition first to determine kind, scope, and export surface, prefers a language-server rename (`gopls rename`, TypeScript language service) where available, leaves wire-compatible strings untouched unless asked, renames files only when filenames encode the symbol, and finishes with typecheck, build, and tests.

**Pick it** for exported types, services, hooks, or domain models referenced across dozens of files. **Skip it** for a private local variable inside one 20-line function—your editor's `F2` rename is faster and costs zero tokens.

## 3. extract-module: split god files without creating import cycles

Splitting a 1,200-line file by line count ("make three 400-line files") almost always introduces circular imports between the new siblings. [extract-module](/skills/refactor/extract-module) maps every top-level symbol to the state it mutates and looks for narrow call-graph seams first. It designs each target module's public interface before moving code, extracts shared types and pure helpers into a dependency-free leaf module first, and keeps the original file as a temporary re-export barrel so callers do not break mid-move.

Remember that its `allowed-tools` omits `Bash`, so confirm your build and test suite after each extracted cluster (and delete the temporary barrel in a final, isolated commit).

**Pick it** when a single file causes constant merge conflicts because unrelated features keep editing it. **Skip it** on a long but cohesive file (such as a single protocol parser or state machine) where splitting scatters tightly coupled invariants across five tabs.

## 4. dead-code-finder: delete provably unused code without breaking dynamic routes

Static dead-code scanners have a notorious blind spot: framework entry points (Next.js App Router `page.tsx`/`route.ts`, CLI subcommands, migrations), template-literal dynamic imports (`await import(\`./handlers/\${name}\`)`), reflection/DI containers, and published package exports. Deleting everything `knip` lists in one batch breaks production in ways typecheck will not always catch.

[dead-code-finder](/skills/refactor/dead-code-finder) starts from real entry points, runs ecosystem scanners (`knip`, `ts-prune`, `depcheck`, `vulture`, `deptry`, `staticcheck`), and then greps the entire repository—including configs, CI scripts, and string literals—before trusting any candidate. It removes **one item at a time**, running build and tests after each deletion and immediately reverting false positives. The [code review skills guide](/guides/skills/best-claude-skills-for-code-review) uses it to challenge diffs; here it performs the cleanup.

**Pick it** after deprecating a major feature or auditing bloated `package.json` dependencies on a dedicated branch. **Skip it** on published libraries without first checking your public `exports` map—an export unused inside your own repo may still be imported by downstream consumers.

## 5. dependency-upgrade-planner: map multi-major upgrades before touching `package.json`

Bumping a core framework or ORM three majors at once turns one upgrade into an un-bisectable wall of breaking changes. [dependency-upgrade-planner](/skills/refactor/dependency-upgrade-planner) is strictly read-only (`Read, Grep, Glob, Bash`): it reads the **installed** version from your lockfile rather than the caret range in `package.json`, enumerates every intermediate major hop, checks peer-dependency and Node/Python runtime floors, and greps your actual imports so only breaking changes affecting live call sites make the plan.

Its output sequences official codemods first, isolates one major version per commit behind build/test gates, and documents the exact rollback path (manifest + lockfile revert + frozen reinstall) before any dependency changes.

**Pick it** whenever a critical package is two or more majors behind or a CVE forces an unplanned major jump. **Skip it** for routine minor/patch updates covered by Dependabot or Renovate.

## 6. circular-dependency-breaker: cut the cycle instead of masking it

An `undefined` import at runtime or a `"Cannot access 'X' before initialization"` error that disappears when you reorder two import lines is almost always a cycle. Guessing from the stack trace wastes hours because bundlers and ESM evaluate cycles non-obviously.

[circular-dependency-breaker](/skills/refactor/circular-dependency-breaker) runs a real graph tool first (`madge --circular`, `dpdm`, `import-linter`, `pydeps`, or `go list`), identifies the edge carrying the fewest extractable symbols, and breaks it structurally: extracting shared code into a leaf module, inverting a layering dependency, or merging two over-split files. Lazy or deferred imports are flagged explicitly as a last resort because they hide the crash without fixing the dependency graph. Done means re-running the cycle tool and getting zero cycles.

**Pick it** as soon as a linter flags a cycle or bundler output behaves differently between dev and prod builds. **Skip it** if you only have an unused import warning—run `optimize-imports` instead.

## 7. feature-flag-retirer: clear dead branches without deleting kill switches

Stale feature flags double test combinations and keep dead code paths alive for years, yet ripping out the wrong flag takes down a live kill switch or an active A/B test. [feature-flag-retirer](/skills/refactor/feature-flag-retirer) refuses to edit until the flag's decided final state (100% rolled out or abandoned) is confirmed with a human owner and checked against the flag system.

It then greps both the string key and its wrapper identifier across handlers, tests, analytics events, routes, and docs, collapses conditionals to the winning branch, deletes code reachable only from the losing path, and removes one flag per commit. Like `extract-module`, it omits `Bash`, so run your test suite after each retired flag.

**Pick it** during quarterly flag-debt sweeps once a rollout has held at 100% past its rollback window. **Skip it** for operational circuit breakers or compliance kill switches that are meant to stay permanent.

## 8. type-coverage-improver: reach TypeScript `--strict` without a big-bang branch

Turning on `"strict": true` in a legacy TypeScript codebase dumps hundreds of errors into one PR that immediately goes stale against `main`—and tempts developers into silencing errors with `as any` or `@ts-ignore`, leaving type safety worse than before.

[type-coverage-improver](/skills/refactor/type-coverage-improver) measures the baseline first (explicit `any` count, suppression comments, `--strict` error count, and `type-coverage` percentage), then enables strict sub-flags **one at a time** (typically `noImplicitAny`, then `strictNullChecks`, then the rest). It types external boundaries as `unknown` with proper narrowing, bans `any` casts or `@ts-ignore` escape hatches, keeps `tsc --noEmit` green at every commit, and isolates any real runtime bug uncovered by stricter null checks into a separate commit with a regression test.

**Pick it** when a TypeScript repo has accumulated `any` creep and production null-dereference bugs. **Skip it** on throwaway prototypes or repos migrating away from JavaScript before basic `.ts` compilation even passes.

## 9. strangler-fig-migrator: replace load-bearing legacy code without a freeze

Big-bang rewrites fail because the legacy module keeps receiving bug fixes while the rewrite drags on for months. [strangler-fig-migrator](/skills/refactor/strangler-fig-migrator) forces an incremental replacement: its first deliverable is an interception seam (a facade, router, or feature-flagged adapter) that can route traffic to old or new code and flip back at runtime.

From there it sequences capability slices from lowest risk upward, defines concrete equivalence checks for shadow runs, ramps traffic gradually, and blocks deleting legacy code until production telemetry shows zero traffic over a full billing or usage cycle.

**Pick it** for revenue-critical billing, auth, or pricing engines you cannot freeze or break. **Skip it** for small internal utilities that take two hours to rewrite and verify with existing unit tests.

## 10. monorepo-boundary-auditor: map workspace coupling before moving folders

Monorepos slow down when one utility package quietly imports from an app layer, invalidating Turborepo/Nx caches across every target on every commit. [monorepo-boundary-auditor](/skills/workflow/monorepo-boundary-auditor) is strictly read-only (`Read, Grep, Glob, Bash`): it graphs actual package manifests and source imports, flags deep imports reaching into private `src/` paths, surfaces cycles and cache-busting hotspots, and outputs a staged repair plan complete with lint or `dependency-cruiser` enforcement rules.

Its sharpest rule is negative: **never dump tangled modules into a catch-all `packages/shared` folder just to break a cycle**—that turns one cycle into a permanent build bottleneck.

**Pick it** before restructuring workspaces or debugging why tiny PRs trigger full monorepo rebuilds. **Skip it** on single-package repositories where `circular-dependency-breaker` is enough.

## Narrow commands and a dedicated subagent

When a full skill is overkill, two compact slash commands handle mechanical inner-loop edits:
- [extract-function](/commands/refactor/extract-function) (`Read, Grep, Glob, Edit`, ~1,290 tok) pulls a selected block into a named function after checking inputs, mutations, early returns, and closure captures.
- [optimize-imports](/commands/refactor/optimize-imports) (`Read, Grep, Glob, Edit, Bash`, ~820 tok) strips unused imports and sorts the rest using your repo's configured formatter while preserving side-effect, type-only, and dynamically referenced imports.

For a multi-step cleanup you want isolated from your main conversation context—such as breaking apart a god object—delegate to the [refactoring-specialist](/agents/developer-tools/refactoring-specialist) subagent (~1,187 tok). It follows the same green-baseline-first discipline and stops if it cannot establish a test safety net.

## Practical installation stacks

Avoid installing every structural-debt skill on day one. Start with the four everyday tools:

```bash
npx agentscamp add commands/refactor
npx agentscamp add commands/rename-symbol
npx agentscamp add skills/extract-module
npx agentscamp add skills/dead-code-finder
```

Add the heavier debt-reduction trio only when you are actively scheduling a cleanup sprint on an older codebase:

```bash
npx agentscamp add skills/dependency-upgrade-planner
npx agentscamp add skills/circular-dependency-breaker
npx agentscamp add skills/type-coverage-improver
```

Keep refactoring branches strictly separate from feature work, commit one named transformation at a time, and require Claude to report the baseline test command, each change, and the final passing run. The moment a test assertion changes, stop treating the diff as a refactor and review it as a behavior change.

## Underlying static-analysis tools and references

These skills avoid LLM guesswork by shelling out to deterministic analyzers: [Knip](https://knip.dev/) for unused exports, files, and dependencies; [Madge](https://github.com/pahen/madge) for import-cycle graphs; [TypeScript's `--strict` compiler reference](https://www.typescriptlang.org/tsconfig/#strict) for staged type hardening; and Martin Fowler's [Strangler Fig Application](https://martinfowler.com/bliki/StranglerFigApplication.html) pattern for incremental legacy replacement.

## Continue exploring

- [The Best Claude Skills to Install in 2026](/guides/skills/best-claude-skills-2026) — A skills-only tour of the AgentsCamp library, organized by the job each skill does.
- [How to Install Claude Skills](/guides/skills/how-to-install-claude-skills) — Every install path: manual copy, the agentscamp CLI, GitHub repos, plugins, and team distribution.
- [Skills vs Agents vs Commands](/guides/skills/skills-vs-agents-vs-commands) — How subagents and skills differ across invocation patterns, with a decision table.
