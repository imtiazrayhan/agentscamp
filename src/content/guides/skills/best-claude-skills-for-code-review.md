---
title: "9 Best Claude Skills for Code Review"
description: "Compare 9 Claude code-review skills and commands by tool permissions, token footprint, and diff triggers: PR review, security, auth, IAM, deps, and tests."
author: "Imtiaz Rayhan"
date: 2026-08-04
updated: 2026-12-15
reviewed: 2026-12-15
color: "purple"
topics: ["workflow-prompting", "review-qa"]
audience: ["developers"]
tags: ["claude-skills", "code-review", "security", "pull-requests", "quality"]
featured: true
seoTitle: "9 Best Claude Skills for Code Review"
seoDescription: "Compare 9 Claude code-review skills and commands on read-only tool scopes, token cost, and diff triggers: PRs, auth flows, lockfiles, secrets, and tests."
summary: "Vague 'review this PR' prompts miss IDOR bugs, over-scoped CI tokens, and useless assertions. Pair review-pr with path-triggered specialists: all nine add only ~639 startup tokens, three are strictly read-only (no Bash/Edit), and every pick ends in a file:line report rather than mutating code."
keyTakeaways:
  - "All nine review commands and skills combined add only ~639 tokens of startup metadata; full bodies (~813–1,919 tokens) load only when triggered."
  - "Check tool scopes before running on untrusted PR branches: auth-flow-reviewer, least-privilege-auditor, and review-tests are strictly read-only (Read, Grep, Glob), five run read + Bash scanners, and review-pr currently omits an allowed-tools cap (pin Read, Grep, Glob, Bash if you want hard write prevention)."
  - "Trigger specialists from changed file paths—never run all nine on every PR: lockfiles trigger dependency-audit, routes taking object IDs trigger auth-flow-reviewer, and .github/workflows/ triggers least-privilege-auditor."
  - "dependency-audit separates real production exposure from scanner noise by grepping actual imports, so a medium CVE on a live request path outranks a high transitive dev-only advisory."
  - "coverage-gap-finder tells you which error branches lack tests; review-tests exposes tests that pass without asserting real behavior."
faq:
  - q: "What is the best Claude skill for code review?"
    a: "Run the review-pr command as your baseline diff pass (correctness, security, style labeled Blocker, Should-fix, or Nit), then invoke specialists strictly from the changed files: auth-flow-reviewer for routes taking object IDs, dependency-audit for lockfiles, least-privilege-auditor for CI/IAM policies, and review-tests for new test files."
  - q: "How much context window do all nine code-review skills consume?"
    a: "Measured across AgentsCamp's nine review files as of December 2026, all nine combined add only ~639 tokens of startup metadata (~4 bytes/token). Individual skill bodies (~813 to ~1,919 tokens) load only when triggered."
  - q: "Can these review skills accidentally edit code or merge a PR?"
    a: "All nine are designed to end in a structured report—not auto-fix code or merge PRs. auth-flow-reviewer, least-privilege-auditor, and review-tests are hard-restricted to Read, Grep, and Glob. Five scanner skills add Bash without Edit/Write. Note that review-pr currently omits an allowed-tools cap in frontmatter, so pin Read, Grep, Glob, Bash in .claude/commands/review-pr.md if your repo requires strict enforcement."
  - q: "How do I install a Claude code-review skill?"
    a: "Run npx agentscamp add skills/<slug> for skills or npx agentscamp add commands/<slug> for slash commands (project scope by default; add -g for global ~/.claude/). Every linked page also provides the full Markdown file for manual copy."
related: ["guide:best-claude-skills-2026", "guide:best-claude-skills-for-testing", "skill:least-privilege-auditor", "skill:dependency-audit", "skill:coverage-gap-finder", "skill:auth-flow-reviewer"]
sources:
  - title: "Extend Claude with skills"
    url: "https://code.claude.com/docs/en/skills"
    publisher: "Anthropic"
  - title: "anthropics/skills (official skills repository)"
    url: "https://github.com/anthropics/skills"
    publisher: "Anthropic"
  - title: "Best practices for Claude Code"
    url: "https://code.claude.com/docs/en/best-practices"
    publisher: "Anthropic"
  - title: "OWASP Top Ten"
    url: "https://owasp.org/www-project-top-ten/"
    publisher: "OWASP"
  - title: "Gitleaks"
    url: "https://github.com/gitleaks/gitleaks"
    publisher: "GitHub"
  - title: "Knip documentation"
    url: "https://knip.dev/"
    publisher: "Knip"
---

Asking Claude to "review this pull request" gives you ten style nits while quietly missing an IDOR bug on a new route, a wildcard `permissions: write-all` line in `.github/workflows/deploy.yml`, and three new unit tests that only assert `expect(result).toBeDefined()`.

Code review breaks when one generic prompt tries to act as security engineer, dependency auditor, IAM reviewer, and test critic simultaneously. The nine installable commands and skills below split those jobs cleanly so **changed file paths decide which specialist runs**—and every single pick ends in a cited `file:line` report instead of mixing edits into your review.

Scope note: all nine items below come from AgentsCamp's open-source catalog built on [Anthropic's Claude Code skills format](https://code.claude.com/docs/en/skills), and pair cleanly with starter workflows in [anthropics/skills](https://github.com/anthropics/skills) or custom team review rules.

## Context footprint and `allowed-tools` safety boundaries

Measured directly against AgentsCamp's nine review files as of December 2026 (~4 bytes per token), installing **all nine** adds only **~639 tokens** of startup metadata across every session. Full instructions (`~813` to `~1,919` tokens) load only on invocation.

More important on security-sensitive repos is each pick's exact `allowed-tools` boundary:

| Pick | Diff trigger | `allowed-tools` scope | Body size | Finding severity labels |
| --- | --- | --- | --- | --- |
| [review-pr](/commands/review/review-pr) (cmd) | Any PR | **Unrestricted** (no cap set) | ~813 tok | Blocker / Should-fix / Nit |
| [security-scan](/commands/review/security-scan) (cmd) | Handlers, SQL, URLs, uploads | `Read, Grep, Glob, Bash` | ~1,826 tok | Critical → Low (Confirmed vs double-check) |
| [dependency-audit](/skills/security/dependency-audit) | `package-lock.json`, lockfiles | `Read, Grep, Glob, Bash` | ~1,352 tok | Act now / Monitor / Suppressed |
| [secret-scanner](/skills/security/secret-scanner) | Config, CI, `.env*`, infra | `Read, Grep, Glob, Bash` | ~1,338 tok | True positive / false positive / review |
| [auth-flow-reviewer](/skills/security/auth-flow-reviewer) | Auth, sessions, `:id` routes | **`Read, Grep, Glob`** (read-only) | ~1,919 tok | Critical / High / Medium |
| [least-privilege-auditor](/skills/security/least-privilege-auditor) | IAM, CI tokens, MCP tools | **`Read, Grep, Glob`** (read-only) | ~1,333 tok | Required / unused / excess scope / unverified |
| [review-tests](/commands/review/review-tests) (cmd) | New or modified test files | **`Read, Grep, Glob`** (read-only) | ~1,903 tok | High / Medium / Missing tests |
| [coverage-gap-finder](/skills/testing/coverage-gap-finder) | Branching logic, retries | `Read, Grep, Glob, Bash` | ~1,296 tok | High / Medium value / Skip |
| [license-compliance-checker](/skills/security/license-compliance-checker) | New packages pre-release | `Read, Grep, Glob, Bash` | ~1,090 tok | High / Medium / Low |

Check that tool-scope split before reviewing an untrusted branch:
- **3 strictly read-only picks (`Read, Grep, Glob`):** `auth-flow-reviewer`, `least-privilege-auditor`, and `review-tests` cannot execute shell commands or modify files.
- **5 read + `Bash` scanner picks:** Run deterministic ecosystem tools (`npm audit --json`, `gitleaks`, `vitest --coverage`, `license-checker`) without `Edit`/`Write` in their frontmatter.
- **1 unrestricted command:** `review-pr` currently omits an `allowed-tools` cap so it can call `gh` and your repo's test runner cleanly. If you want hard write prevention during PR reviews, add `allowed-tools: "Read, Grep, Glob, Bash"` to `.claude/commands/review-pr.md`.

## Routing specialists from one PR's changed paths

Suppose a pull request touches three sensitive surfaces: adds `GET /api/invoices/:id/export`, bumps `axios` in `package-lock.json`, and updates `.github/workflows/deploy.yml` alongside `src/routes/invoices.test.ts`. Instead of running everything blindly, the file list maps straight to five targeted checks:

| Step | Invocation | Triggered by |
| --- | --- | --- |
| 1 | `/review-pr 482` | Whole diff + CI checks baseline |
| 2 | *"Review auth on the new invoice export route."* | Route accepts `:id` → `auth-flow-reviewer` |
| 3 | *"Audit dependency changes on this branch."* | `package-lock.json` diff → `dependency-audit` |
| 4 | *"Audit permissions in deploy.yml."* | Workflow token/IAM edit → `least-privilege-auditor` |
| 5 | `/review-tests src/routes/invoices.test.ts` | New test file → `review-tests` |

Illustrative report formats from those skills show why specialists outperform a generic pass:

```text
# auth-flow-reviewer — enumerates every endpoint, catches missing ownership check
CRITICAL
- IDOR on invoice export — src/routes/invoices.ts:41
  Impact: any authenticated user reads any invoice via GET /api/invoices/123
  Fix:    scope query with ownerId: req.session.userId; return 404 on miss.

# dependency-audit — re-ranks advisories by live runtime reachability
[ACT NOW]  axios 0.27.2 → 1.6.0     (medium CVE, HIGH in context — live request path in src/api/client.ts)
[MONITOR]  minimatch 3.0.4 → 3.0.5  (high CVE, LOW in context — dev-only via eslint, never bundled)

# review-tests — catches passing tests that verify nothing
HIGH: invoices.test.ts:42 [Weak assertion] asserts only toBeDefined(); assert exact exported CSV rows and 404 on cross-tenant ID.
```

## 1. review-pr: the baseline PR pass

[review-pr](/commands/review/review-pr) fetches the PR via `gh pr view`, `gh pr diff`, and `gh pr checks`, reads linked issues for intent, checks out the branch to run tests/lint, and outputs **Approve / Request changes / Comment** grouped under **Blocker**, **Should-fix**, and **Nit** with exact `file:line` citations. It never approves or merges on GitHub.

**Pick it** as step 1 on every GitHub pull request when you have an authenticated `gh` CLI. **Skip it** for local uncommitted branches with no PR yet—use the [code-reviewer agent](/agents/quality-security/code-reviewer) on `git diff` instead.

## 2. security-scan: trace untrusted inputs to dangerous sinks

[security-scan](/commands/review/security-scan) maps untrusted entry points (bodies, params, headers, webhooks, uploads, CLI args) across your diff and traces values into SQL/command/template sinks, missing object-level auth, SSRF, path traversal, unsafe deserialization, and mass assignment—strictly separating **Confirmed** traces from **To double-check** items and never printing secret values.

**Pick it** on any PR touching API handlers, file parsers, webhooks, or external URL fetches. **Skip it** on pure CSS/copy PRs—and never treat it as a replacement for CI SAST scanners.

## 3. dependency-audit: cut through `npm audit` noise

Raw `npm audit` screams `HIGH` on a dev-only linter dependency while burying a `MEDIUM` advisory on your production HTTP client. [dependency-audit](/skills/security/dependency-audit) runs native scanners (`npm audit --json`, `pip-audit`, `cargo audit --json`, `govulncheck ./...`, `bundle audit`), greps whether your code actually imports the vulnerable API, re-ranks advisories by reachability, trial-tests the minimal safe bump without ever running `--force`, and documents non-applicable advisories with dated justifications.

**Pick it** whenever a lockfile changes or a CVE alert lands in Slack. **Skip it** on diffs that don't touch manifests or lockfiles.

## 4. secret-scanner: catch leaks before they hit `main`

[secret-scanner](/skills/security/secret-scanner) runs configured scanners (`gitleaks`, `trufflehog`, `detect-secrets`) if present, or scans diffs/history for key prefixes, private keys, JWTs, embedded connection strings, and `.env` files—triaging real leaks from `*.example` fixtures. Crucially, it enforces the right remediation order: **rotate the credential first, then scrub history (`git filter-repo`/BFG)**, because deleting a line in a new commit leaves the key live in git history.

**Pick it** on config, CI, Terraform, or pre-push diffs when no pre-commit secret scanner is enforced. **Skip it** if Gitleaks already runs on every pre-commit hook and CI job.

## 5. auth-flow-reviewer: catch broken authorization before ship

Strictly read-only (`Read, Grep, Glob`), [auth-flow-reviewer](/skills/security/auth-flow-reviewer) enumerates every route (public vs. authenticated vs. authorized), checks cookie flags (`HttpOnly`, `Secure`, `SameSite`), CSRF protection, JWT algorithm pinning, refresh-token rotation, reset-token hygiene, and OAuth `state`/PKCE—spending most of its depth checking whether **every `:id` endpoint verifies object ownership**.

**Pick it** on any PR adding or touching login, sessions, sharing-by-URL, or multi-tenant object endpoints. **Skip it** for runtime cloud WAF/TLS configuration checks—it reads source code only.

## 6. least-privilege-auditor: trim wildcard IAM and CI tokens

Also strictly read-only (`Read, Grep, Glob`), [least-privilege-auditor](/skills/security/least-privilege-auditor) inventories IAM roles, service accounts, `GITHUB_TOKEN` permissions, and agent/MCP tool grants, flags wildcard writes and cross-environment scope first, and proposes a canary rollout so tightening permissions doesn't break emergency failover scripts.

**Pick it** whenever a PR modifies `.github/workflows/`, Terraform/IAM policies, service accounts, or MCP server permissions. **Skip it** on ordinary application feature PRs.

## 7. review-tests: find tests with no teeth

Green CI hides useless tests. Strictly read-only (`Read, Grep, Glob`), [review-tests](/commands/review/review-tests) reads tests alongside production code and flags six anti-patterns: implementation-coupled change-detectors, happy-path-only specs, weak assertions (`toBeDefined`), flaky shared state, over-mocking, and coverage theatre—then lists the highest-blast-radius missing test cases.

**Pick it** whenever an AI agent (or hurried PR) adds a large new test file. **Skip it** if you want to measure which branches aren't executed at all—that's `coverage-gap-finder`.

## 8. coverage-gap-finder: rank untested risk, not raw line counts

[coverage-gap-finder](/skills/testing/coverage-gap-finder) executes your repo's real coverage reporter—such as `npx vitest run --coverage --coverage.reporter=json`—and ranks uncovered `catch` blocks, retry paths, validation guards, and payment/auth branches ahead of trivial getters, producing specific test cases ready for [test-scaffolder](/skills/testing/test-scaffolder) while explicitly naming low-value gaps to ignore.

**Pick it** before shipping critical refactors or raising meaningful test coverage on a legacy module. **Skip it** if your repo has no working test runner yet.

## 9. license-compliance-checker: avoid surprise copyleft obligations

[license-compliance-checker](/skills/security/license-compliance-checker) establishes your distribution model first (closed-source SaaS vs. shipped binary vs. OSS library), runs ecosystem enumerators (`license-checker`, `pip-licenses`, `go-licenses`, `cargo deny`), and surfaces genuine conflicts—such as AGPL inside a proprietary SaaS or unlicensed packages—flagging material conflicts for legal counsel rather than pretending to offer legal advice.

**Pick it** before cutting a commercial release or merging unfamiliar third-party dependencies. **Skip it** for internal one-off scripts never shipped or exposed to external users.

## Adjacent skills that belong outside a review pass

Three useful tools belong in separate follow-up tasks rather than inside a read-only PR review:
- [bundle-analyzer](/skills/performance/bundle-analyzer) — Run when a PR adds a heavy frontend dependency.
- [dead-code-finder](/skills/refactor/dead-code-finder) — Mutates code one deletion at a time; run on its own cleanup branch.
- [skill-auditor](/skills/workflow/skill-auditor) — Run whenever a PR adds or edits `.claude/skills/` to catch overlapping triggers or over-broad `allowed-tools`.

## Starter installation stack

```bash
npx agentscamp add commands/review-pr
npx agentscamp add commands/security-scan
npx agentscamp add skills/dependency-audit
npx agentscamp add skills/auth-flow-reviewer
npx agentscamp add skills/coverage-gap-finder
```

Add `least-privilege-auditor` if the repo carries CI/IAM configs, `secret-scanner` if pre-commit lacks Gitleaks, and `license-compliance-checker` before commercial releases.

## Primary tools and references

These review skills rely on deterministic scanners and standards: [Anthropic's Claude Code best practices](https://code.claude.com/docs/en/best-practices), the [OWASP Top Ten](https://owasp.org/www-project-top-ten/), [Gitleaks](https://github.com/gitleaks/gitleaks), and [Knip](https://knip.dev/).

## Continue exploring

- [9 Best Claude Skills for Software Testing](/guides/skills/best-claude-skills-for-testing) — Scaffolding, coverage, mutation, contract, and end-to-end testing skills.
- [10 Best Claude Skills for Security Work](/guides/skills/best-claude-skills-for-security) — Full security workflow including threat modeling and HTTP headers.
- [10 Best Claude Skills for Refactoring](/guides/skills/best-claude-skills-for-refactoring) — What to run after review findings require structural cleanup.
