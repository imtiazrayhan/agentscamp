---
title: "9 Best Claude Skills for Release Management"
description: "Audit all 9 Claude Code release skills by real Bash permissions, workflow gaps, a runnable pre-tag SemVer and lockfile gate, and Release Please alternatives."
author: "Imtiaz Rayhan"
date: 2026-08-04
updated: 2026-12-28
reviewed: 2026-12-28
depth: "cornerstone"
color: "green"
topics: ["devops-infra", "workflow-prompting"]
audience: ["developers", "devops"]
tags: ["claude-skills", "release-management", "deployment", "rollback", "versioning", "changelog"]
featured: true
seoTitle: "9 Best Claude Skills for Release Management: Pre-Tag Gates"
seoDescription: "Audit 9 Claude Code release skills by Bash tool grants, a runnable Node.js pre-tag SemVer and lockfile gate, PreToolUse tag blocks, and Release Please fit."
keywords: ["best claude skills for release management", "claude code release management", "claude code semver skill", "claude changelog skill", "claude code pre-tag hook", "release readiness claude skill"]
summary: "Nine Claude Code skills span schema migrations, API deprecation, SemVer, readiness, canaries, rollbacks, version bumps, changelogs, and release notes—but five of nine pre-approve unscoped Bash. Block tags and publishes with settings.json deny rules and a PreToolUse hook, then validate manifests, SemVer, SQL, and changelogs with a deterministic pre-tag gate."
keyTakeaways:
  - "Auditing all nine release SKILL.md files on disk shows five—not three—pre-approve unscoped Bash (api-deprecation-planner, semver-advisor, release-readiness-reviewer, version-bumper, and release-notes-writer), and none declare disallowed-tools or disable-model-invocation."
  - "Because version-bumper pre-approves both Edit and unscoped Bash, its Markdown promise not to run git tag or git push is advisory until enforced by permissions.deny rules and a PreToolUse Bash hook that exits with code 2."
  - "Three skills carry real tool-declaration mismatches: migration-writer omits Write despite splitting expand-contract phases into separate files, version-bumper omits Grep and Glob while instructing a repo-wide grep, and changelog-from-prs omits allowed-tools completely while running git and gh commands."
  - "Sequence compatibility before versioning: migration-writer and api-deprecation-planner decide whether a canary is even safe, because shipping DROP COLUMN, RENAME COLUMN, or non-concurrent indexes alongside a rolling deploy breaks live traffic."
  - "Verify every release candidate deterministically before tagging: check SemVer 2.0.0 rules (including 0.y.z pre-1.0 conventions and zero-resets), lockstep manifest and lockfile versions, Keep a Changelog 1.1.0 rollover, CI commit SHA equality, rollback rehearsal status, and RFC 9745/8594 deprecation header ordering."
  - "Skip Claude skills for mechanical bumping and changelog assembly when a repository already enforces strict Conventional Commits or per-PR changeset files via Release Please, Changesets, or semantic-release—keep Claude for judgment-heavy expand-contract, consumer-audit, and readiness reviews."
howtoSteps:
  - name: "Lock down tag and publish commands first"
    text: "Add permissions.deny patterns for git tag, git push, npm publish, and gh release in .claude/settings.json, backed by a PreToolUse Bash hook exiting with code 2 to catch flag-reordered commands."
  - name: "Clear schema and API compatibility before versioning"
    text: "Run migration-writer to split breaking DDL into expand-contract phases and api-deprecation-planner to inventory slow-cycle consumers before deciding what ships in this release."
  - name: "Choose the version and run the readiness gate on one commit"
    text: "Run semver-advisor against the public API surface since the last tag, then run release-readiness-reviewer, canary-release-planner, and rollback-plan-writer against the pinned release SHA."
  - name: "Apply lockstep version bumps and draft human-facing notes"
    text: "Run version-bumper with the agreed version, regenerate the lockfile via npm install --package-lock-only --ignore-scripts, and draft changelog-from-prs plus release-notes-writer with breaking changes first."
  - name: "Run the deterministic pre-tag release gate before tagging"
    text: "Execute release-gate.mjs against the release candidate metadata so SemVer errors, manifest drift, unrolled changelogs, stale CI commits, unsafe SQL, unverified rollbacks, or inverted Sunset headers hard-block tagging."
faq:
  - q: "Do Claude Code release management skills prevent accidental git tag or npm publish calls?"
    a: "Not on their own. Five of the nine release skills—including version-bumper and release-notes-writer—pre-approve unscoped Bash in allowed-tools, and none set disable-model-invocation: true. Treat the prose instruction not to tag or publish as guidance only, and enforce the boundary with permissions.deny rules plus a PreToolUse Bash hook exiting with code 2."
  - q: "Which release skills should I install for a library versus a production service?"
    a: "For a versioned library or CLI with no live database or rolling fleet, install the four-skill package core: semver-advisor, version-bumper, changelog-from-prs, and release-notes-writer (plus api-deprecation-planner when retiring exports). For a production service with shared storage and traffic splits, add migration-writer, release-readiness-reviewer, canary-release-planner, and rollback-plan-writer."
  - q: "When should I skip Claude release skills and use Release Please, Changesets, or semantic-release?"
    a: "Skip Claude for routine version calculation and changelog generation whenever your repository enforces Conventional Commits (Release Please or semantic-release) or per-PR changeset files in a JS/TS monorepo (Changesets). Deterministic CI bots produce zero LLM drift on mechanical bumps; keep Claude skills for judgment work those bots cannot do, such as expand-contract migration phasing, API consumer blind-spot audits, and canary/rollback design."
  - q: "Why does the pre-tag gate block a canary release that includes DROP COLUMN or CREATE INDEX?"
    a: "During a canary or rolling deploy, the previous and new application versions query the same database simultaneously. Dropping or renaming a column breaks running stable pods immediately, and a plain CREATE INDEX locks out writes during the build. Ship additive expand DDL and CREATE INDEX CONCURRENTLY (outside a transaction block) first, promote the canary, and drop legacy columns in a later contract release."
  - q: "What is the difference between RFC 9745 Deprecation and RFC 8594 Sunset headers during API retirement?"
    a: "RFC 9745 (March 2025) defines the Deprecation response header as an HTTP Structured Fields Date prefixed with @ followed by Unix epoch seconds (for example, Deprecation: @1798416000) plus rel=deprecation links. RFC 8594 defines Sunset as a GMT HTTP-date indicating when the endpoint is expected to stop responding. Sunset must never precede Deprecation, and neither header disables traffic automatically—your server still has to enforce brownouts and 410 Gone."
related: ["guide:best-claude-skills-for-devops-sre", "guide:best-claude-skills-2026", "guide:zero-downtime-postgres-migrations", "guide:claude-code-hooks", "guide:claude-code-settings-permissions", "guide:skill-md-reference", "guide:are-claude-skills-safe", "guide:software-supply-chain-security", "skill:release-readiness-reviewer", "skill:canary-release-planner", "skill:rollback-plan-writer", "skill:api-deprecation-planner", "skill:migration-writer", "skill:semver-advisor", "skill:version-bumper", "skill:changelog-from-prs", "skill:release-notes-writer", "skill:conventional-commits", "skill:contract-test-designer", "skill:feature-flag-retirer", "skill:runbook-writer"]
sources:
  - title: "Extend Claude with skills"
    url: "https://code.claude.com/docs/en/skills"
    publisher: "Anthropic"
  - title: "Claude Code permissions"
    url: "https://code.claude.com/docs/en/permissions"
    publisher: "Anthropic"
  - title: "Claude Code hooks"
    url: "https://code.claude.com/docs/en/hooks"
    publisher: "Anthropic"
  - title: "Agent Skills Specification"
    url: "https://agentskills.io/specification"
    publisher: "Agent Skills"
  - title: "anthropics/skills (official skills repository)"
    url: "https://github.com/anthropics/skills"
    publisher: "Anthropic"
  - title: "Semantic Versioning 2.0.0"
    url: "https://semver.org/"
    publisher: "SemVer"
  - title: "Keep a Changelog 1.1.0"
    url: "https://keepachangelog.com/en/1.1.0/"
    publisher: "Keep a Changelog"
  - title: "Conventional Commits 1.0.0"
    url: "https://www.conventionalcommits.org/en/v1.0.0/"
    publisher: "Conventional Commits"
  - title: "RFC 9745: The Deprecation HTTP Response Header Field"
    url: "https://www.rfc-editor.org/rfc/rfc9745.html"
    publisher: "IETF"
  - title: "RFC 8594: The Sunset HTTP Header Field"
    url: "https://www.rfc-editor.org/rfc/rfc8594.html"
    publisher: "IETF"
  - title: "PostgreSQL 18 ALTER TABLE (NOT VALID and VALIDATE CONSTRAINT)"
    url: "https://www.postgresql.org/docs/18/sql-altertable.html"
    publisher: "PostgreSQL"
  - title: "PostgreSQL 18 CREATE INDEX (Building Indexes Concurrently)"
    url: "https://www.postgresql.org/docs/18/sql-createindex.html"
    publisher: "PostgreSQL"
  - title: "Security hardening for GitHub Actions"
    url: "https://docs.github.com/en/actions/reference/security/secure-use"
    publisher: "GitHub"
  - title: "npm CLI npm-install documentation (package-lock-only and ignore-scripts)"
    url: "https://github.com/npm/cli/blob/latest/docs/lib/content/commands/npm-install.md"
    publisher: "npm"
  - title: "Google Release Please"
    url: "https://github.com/googleapis/release-please"
    publisher: "Google"
  - title: "Changesets"
    url: "https://github.com/changesets/changesets"
    publisher: "Changesets"
  - title: "semantic-release"
    url: "https://github.com/semantic-release/semantic-release"
    publisher: "semantic-release"
  - title: "OrchestKit (yonatangross/orchestkit)"
    url: "https://github.com/yonatangross/orchestkit"
    publisher: "OrchestKit"
---

Releases fail in a predictable sequence: a destructive migration breaks stable pods mid-rollout, a breaking API change ships under a minor bump, a nested CLI manifest or `package-lock.json` stays on the previous version, CI passed on yesterday's commit instead of `HEAD`, and an unguarded agent runs `git tag` before anyone reviews the diff. Nine release-management skills cover every decision along that chain—**but five of the nine pre-approve unscoped `Bash`, and none can enforce SemVer, lockfile sync, or migration safety deterministically through Markdown prose alone.**

**Run the compatibility, versioning, readiness, and documentation skills in strict dependency order, block `git tag`, `git push`, `npm publish`, and `gh release` outside the prompt with `.claude/settings.json` deny rules plus a `PreToolUse` hook, and validate every release candidate with a deterministic pre-tag script before cutting a tag.** Where a repository already enforces strict Conventional Commits or per-PR changeset files, hand mechanical bumping and changelog assembly to Release Please, Changesets, or semantic-release instead of an LLM.

On an illustrative additive release fixture syncing four manifests from 2.7.3 to 2.8.0 with a pinned CI commit, rolled Keep a Changelog entry, expand-phase PostgreSQL SQL, verified rollback, and valid deprecation headers, the offline gate prints GO (2.7.3 -> 2.8.0): 4/4 manifests synced, 0 blockers, 0 warnings. On the failing counterexample fixture where a breaking change is under-bumped as 2.8.0, two manifests stay at 2.7.3, the changelog stays unrolled without breaking notices, CI ran on an older commit, destructive SQL ships in a canary, rollback is only claimed, and Sunset precedes Deprecation, the same script prints NO-GO (2.7.3 -> 2.8.0): 11 blockers [semver:1, drift:2, changelog:3, stale-ci:1, unsafe-ddl:2, rollback:1, headers:1].

These deterministic offline release-candidate fixtures verify static SemVer, manifest, changelog, SQL DDL, rollback-state, and header rules on Node v26.14.0 and cannot establish live Claude Code auto-trigger accuracy, actual GitHub Actions run status, database lock behavior under production traffic, or whether local settings.json deny rules block shell execution in a developer session.

Scope note: the nine installables audited below come from AgentsCamp's open-source library (`npx agentscamp add`), authored for [Anthropic's Claude Code skills format](https://code.claude.com/docs/en/skills) and the portable [Agent Skills specification](https://agentskills.io/specification) alongside Anthropic's starter catalog at [anthropics/skills](https://github.com/anthropics/skills). Later sections compare them directly against deterministic release bots (Release Please, Changesets, semantic-release) and community GitHub release skills so you know where skills earn their keep and where to skip them.

## Real tool grants and workflow gaps across all nine skills

Earlier release-skill summaries—including a prior revision of this page—counted only the three `Bash`-enabled read-only skills and missed that `version-bumper` and `release-notes-writer` also pre-approve unscoped `Bash`. Inspecting all nine `SKILL.md` files directly on disk on December 28, 2026 shows a sharper picture: **five of the nine pre-approve unscoped `Bash`**, zero declare `disallowed-tools`, and zero set `disable-model-invocation: true`.

Every file stays compact (`49` to `120` lines), well below Anthropic's 500-line `SKILL.md` guideline, so progressive disclosure keeps startup overhead small per the [Agent Skills specification](https://agentskills.io/specification). The operational hazard is not token count—it is which tools each skill pre-approves and which required tools it omits:

| Skill | Tools | Gap (lines) |
| --- | --- | --- |
| [migration-writer](/skills/database/migration-writer) | Read, Grep, Glob, Edit | No Write for phase files (55) |
| [api-deprecation-planner](/skills/api/api-deprecation-planner) | Read, Grep, Glob, Bash | Bare Bash on read plan (97) |
| [semver-advisor](/skills/release/semver-advisor) | Read, Grep, Glob, Bash | Bare Bash; prose 0.x rule (90) |
| [release-readiness-reviewer](/skills/release/release-readiness-reviewer) | Read, Grep, Glob, Bash | Bare Bash; needs gh auth (120) |
| [canary-release-planner](/skills/release/canary-release-planner) | Read, Grep, Glob | Only zero-Bash read skill (49) |
| [rollback-plan-writer](/skills/release/rollback-plan-writer) | Read, Grep, Glob, Write | Write overwrites plans (50) |
| [version-bumper](/skills/release/version-bumper) | Read, Edit, Bash | Edit + Bash; no Grep (105) |
| [changelog-from-prs](/skills/release/changelog-from-prs) | None declared | Prompts; 200-PR main cap (87) |
| [release-notes-writer](/skills/release/release-notes-writer) | Read, Grep, Glob, Bash, Write | Write + bare Bash (87) |

Reading the YAML frontmatter beside each skill's instructions exposes four specific traps you need to handle before cutting a real release:

1. **`version-bumper` and `release-notes-writer` hold unscoped `Bash` alongside file mutation.** `version-bumper` promises in Step 8 to print `git commit` and `git tag -a` without executing them, yet its frontmatter pre-approves both `Edit` and bare `Bash`. Under [Claude Code's skills documentation](https://code.claude.com/docs/en/skills), `allowed-tools` pre-approves listed tools without prompting for that turn and never sandboxes unlisted actions. Without a settings deny rule or hook, an overeager turn can run `git tag` or `git push` without pausing for confirmation.
2. **`migration-writer` omits `Write` while telling Claude to create per-phase migration files.** Because `Edit` modifies existing files rather than creating new ones, Claude must either prompt you to allow `Write` for every generated migration file or dump multiple phases into one file—which breaks the isolation `CREATE INDEX CONCURRENTLY` requires.
3. **`version-bumper` omits `Grep` and `Glob` even though Step 2 greps the entire repository.** In practice, that pushes Claude straight into pre-approved `Bash` (`grep -rnF`) for discovery instead of Claude Code's built-in read-only search tools.
4. **`changelog-from-prs` omits `allowed-tools` altogether.** Rather than making it a zero-tool drafter, omitting `allowed-tools` leaves Steps 1 and 2 (`git describe` and `gh pr list`) subject to your normal session permission prompts—which is safer on credentialed laptops, though slower if you haven't allow-listed read-only `git` and `gh pr list` prefixes.

Seven skills come from the release category, while `migration-writer` and `api-deprecation-planner` come from database and API categories because schema and wire compatibility decide whether a release can be rolled back at all. Intentionally out of scope here: consumer contract test creation ([contract-test-designer](/skills/testing/contract-test-designer)), post-rollout flag removal ([feature-flag-retirer](/skills/refactor/feature-flag-retirer)), and ongoing incident procedures ([runbook-writer](/skills/docs/runbook-writer)).

## Block accidental tags and publishes before running a release skill

Never rely on a sentence inside `SKILL.md` to stop irreversible release actions. Tags pushed to a public remote, packages published to npm or PyPI, and GitHub Releases sent to subscribers cannot be cleanly undone once downstream mirrors and lockfiles resolve them.

Put two deterministic guardrails in your repository's `.claude/settings.json` before invoking `version-bumper`, `release-readiness-reviewer`, or `release-notes-writer`.

### Layer 1: Explicit publish and tag denies in `.claude/settings.json`

Per [Claude Code's permissions documentation](https://code.claude.com/docs/en/permissions), permission rules evaluate strictly in `deny` → `ask` → `allow` order, and a space before `*` enforces a word boundary (`Bash(git push *)` matches `git push origin main` without blocking unrelated commands, while `:*` is equivalent trailing shorthand). Lock down irreversible release mutations in your checked-in project settings:

```json
{
  "permissions": {
    "deny": [
      "Bash(git tag *)",
      "Bash(git push *)",
      "Bash(npm publish *)",
      "Bash(pnpm publish *)",
      "Bash(yarn npm publish *)",
      "Bash(gh release create *)",
      "Bash(gh release delete *)",
      "Bash(gh release edit *)",
      "Bash(twine upload *)",
      "Bash(cargo publish *)"
    ]
  }
}
```

### Layer 2: A `PreToolUse` Bash hook to catch flag-reordered bypasses

[Claude Code's permissions guidance](https://code.claude.com/docs/en/permissions) highlights a critical caveat: `Bash(...)` deny rules match literal command strings, not semantic intent. Commands such as `git -C cli tag v2.8.0`, `git --no-pager push`, `env npm publish`, or `bash -c "git tag v2.8.0"` (as well as single-quoted shells like `sh -c 'npm publish'` or subshells like `$(git tag v2.8.0)`) can slip past simple prefix strings.

Pair Layer 1 with a `PreToolUse` hook on `Bash`. Per [Claude Code's hooks reference](https://code.claude.com/docs/en/hooks), a `PreToolUse` command exiting with code `2` hard-blocks the tool call before execution and feeds `stderr` straight back into context; exit code `1` fails open as a non-blocking warning. Evaluate the pattern inside a single `node -e` call with a portable JavaScript `RegExp` (avoiding non-portable GNU `\b` in `grep -Eq` and matching quotes, subshells, and full binary paths before the command), and fail closed on malformed hook JSON. Save `.claude/hooks/no-tag.sh` (`chmod +x`):

```bash
#!/usr/bin/env bash
# .claude/hooks/no-tag.sh
set -euo pipefail
node -e '
  const fs = require("node:fs");
  let cmd = "";
  try {
    const data = JSON.parse(fs.readFileSync(0, "utf8"));
    cmd = String(data.tool_input?.command || "");
  } catch {
    process.stderr.write("Blocked: invalid hook JSON.\n");
    process.exit(2);
  }
  const sep = "(?:^|[;&|\\s\\x22\\x27(`/])";
  const arg =
    "(?:\\x22[^\\x22]*\\x22|\\x27[^\\x27]*\\x27|" +
    "[^-\\s;&|][^\\s;&|]*)";
  const opt = (stop) =>
    `(?:-[^\\s;&|]+\\s+(?:(?!${stop}\\b)${arg}\\s+)?)*`;
  const pkgOpt =
    `(?:(?:[-+][^\\s;&|]+|npm)\\s+` +
    `(?:(?!publish\\b)${arg}\\s+)?)*`;
  const body = [
    `git\\s+${opt("(?:tag|push)")}(?:tag|push)`,
    `(?:npm|pnpm|yarn|cargo)\\s+${pkgOpt}publish`,
    `gh\\s+${opt("release")}release\\s+(?:create|delete|edit)`,
    `twine\\s+${opt("upload")}upload`,
  ].join("|");
  if (new RegExp(`${sep}(?:${body})\\b`).test(cmd)) {
    process.stderr.write(
      "Blocked: tagging and publishing stay human-run.\n",
    );
    process.exit(2);
  }
'
```

Register the hook in `.claude/settings.json` alongside your deny rules (for complete hook event semantics, see [Claude Code Hooks](/guides/configuration/claude-code-hooks) and [Claude Code Settings & Permissions](/guides/configuration/claude-code-settings-permissions)):

```json
{
  "hooks": {
    "PreToolUse": [{
      "matcher": "Bash",
      "hooks": [{
        "type": "command",
        "command":
          "\"$CLAUDE_PROJECT_DIR/.claude/hooks/no-tag.sh\"",
        "timeout": 10
      }]
    }]
  }
}
```

If you edit local copies of `version-bumper` or `release-notes-writer` inside `.claude/skills/`, also add `disable-model-invocation: true` to their YAML frontmatter per [Anthropic's skills docs](https://code.claude.com/docs/en/skills) so Claude only activates those mutating release workflows when you explicitly type `/version-bumper` or `/release-notes-writer`.

## Catch version drift and unsafe DDL with a pre-tag release gate

Even when tagging is blocked, Markdown skills leave seven structural invariants unverified:

1. **SemVer 2.0.0 arithmetic and pre-1.0 rules:** [SemVer 2.0.0](https://semver.org/) mandates major bumps for breaking changes on `>=1.0.0` (Rule 8), minor bumps for additive changes with patch reset to `0` (Rule 7), major zero-resets of minor and patch (Rule 8), pre-release syntax and precedence ordering (Rules 9 and 11), and initial-development `0.y.z` instability (Rule 4, under which `semver-advisor` follows the pre-1.0 convention of bumping minor for breaking changes rather than prematurely jumping to `1.0.0`).
2. **Cross-manifest and lockfile drift:** Updating `package.json` while leaving `package-lock.json` (`packages[""].version`) or a nested CLI manifest (`cli/package.json`) at the old version breaks reproducible builds and registry checks.
3. **Keep a Changelog rollover and breaking-change parity:** [Keep a Changelog 1.1.0](https://keepachangelog.com/en/1.1.0/) requires moving `## [Unreleased]` items into a dated `## [X.Y.Z] - YYYY-MM-DD` section, and `release-notes-writer` warns that a breaking or major release with zero breaking-change notices is a stop condition.
4. **Stale CI commit SHAs:** A green workflow run on an earlier commit proves nothing about the release candidate commit `HEAD`.
5. **Canary-hostile and lock-heavy SQL:** Shipping `DROP COLUMN`, `RENAME COLUMN`, or `ALTER COLUMN ... TYPE` inside a rolling or canary rollout breaks running stable instances; omitting `CONCURRENTLY` on `CREATE INDEX`, wrapping `CONCURRENTLY` inside `BEGIN ... COMMIT`, adding `CHECK`/`FOREIGN KEY` without `NOT VALID`, or running bare `SET NOT NULL` without a prior `VALIDATE CONSTRAINT` blocks production writes.
6. **Unrehearsed rollbacks on high-risk releases:** `release-readiness-reviewer` treats `claimed` or `missing` rollback evidence as a blocker on high-risk releases and a conditional warning on medium-risk ones.
7. **Malformed or inverted API deprecation headers:** [RFC 9745](https://www.rfc-editor.org/rfc/rfc9745.html) requires `Deprecation` to be an HTTP Structured Field Date (`@<unix-seconds>`), and [RFC 8594](https://www.rfc-editor.org/rfc/rfc8594.html) requires `Sunset` to be a valid GMT HTTP-date that never precedes `Deprecation`.

Save the zero-dependency script below as `.claude/hooks/release-gate.mjs` (its `evaluateRelease` rules were verified offline on Node.js `v26.14.0` with zero packages, zero network calls, and zero child processes). Pass a release-candidate JSON payload via `--file candidate.json`, a single JSON argument, or `stdin` (`changelog` and `releaseNotes` accept either a raw Markdown string or an array of lines); every input mode writes the summary and per-rule notes to `stderr` and exits with code `2` on any blocker so CI or a `PreToolUse` wrapper fails closed (and prints the verdict to `stdout` with exit `0` on `GO` or `CONDITIONAL-GO`).

```js
import fs from "node:fs";

const SEMVER_RE = new RegExp(
  "^(0|[1-9]\\d*)\\.(0|[1-9]\\d*)\\.(0|[1-9]\\d*)" +
    "(?:-((?:0|[1-9]\\d*|\\d*[A-Za-z-][0-9A-Za-z-]*)" +
    "(?:\\.(?:0|[1-9]\\d*|\\d*[A-Za-z-][0-9A-Za-z-]*))*))?" +
    "(?:\\+([0-9A-Za-z-]+(?:\\.[0-9A-Za-z-]+)*))?$",
);

const SF_DATE_RE = /^@(-?\d+)$/;
const HTTP_DATE_RE = new RegExp(
  "^(?:Mon|Tue|Wed|Thu|Fri|Sat|Sun), \\d{2} [A-Z][a-z]{2} " +
    "\\d{4} \\d{2}:\\d{2}:\\d{2} GMT$",
);
const DESTRUCTIVE_DDL_RE = new RegExp(
  "\\bDROP\\s+(?:COLUMN|TABLE)\\b|" +
    "\\bRENAME\\s+(?:COLUMN|TO)\\b|" +
    "\\bALTER\\s+COLUMN\\b[\\s\\S]*?\\bTYPE\\b",
  "i",
);
const CONSTR_RE = new RegExp(
  "\\bADD\\s+CONSTRAINT\\b[\\s\\S]*?" +
    "\\b(?:CHECK|FOREIGN\\s+KEY)\\b",
  "i",
);
const CONC_IDX_RE =
  /\bCREATE\s+(?:UNIQUE\s+)?INDEX\s+CONCURRENTLY\b/i;

function parseSemver(raw) {
  const m = String(raw || "").trim().match(SEMVER_RE);
  if (!m) return null;
  return {
    raw: m[0],
    major: Number(m[1]),
    minor: Number(m[2]),
    patch: Number(m[3]),
    prerelease: m[4] ? m[4].split(".") : [],
    build: m[5] || "",
  };
}

function compareSemver(a, b) {
  if (a.major !== b.major) return a.major - b.major;
  if (a.minor !== b.minor) return a.minor - b.minor;
  if (a.patch !== b.patch) return a.patch - b.patch;
  const ap = a.prerelease;
  const bp = b.prerelease;
  if (ap.length === 0 && bp.length === 0) return 0;
  if (ap.length === 0) return 1;
  if (bp.length === 0) return -1;
  const len = Math.max(ap.length, bp.length);
  for (let i = 0; i < len; i += 1) {
    if (i >= ap.length) return -1;
    if (i >= bp.length) return 1;
    const ai = ap[i];
    const bi = bp[i];
    if (ai === bi) continue;
    const aNum = /^\d+$/.test(ai);
    const bNum = /^\d+$/.test(bi);
    if (aNum && bNum) return Number(ai) - Number(bi);
    if (aNum) return -1;
    if (bNum) return 1;
    return ai < bi ? -1 : 1;
  }
  return 0;
}

function stripSqlComments(sql) {
  return String(sql || "")
    .replace(/\/\*[\s\S]*?\*\//g, " ")
    .replace(/--[^\n]*/g, " ");
}

function checkSemver(cur, tgt, changes, opts, blockers, notes) {
  if (!cur || !tgt) {
    blockers.semver += 1;
    notes.push("semver: invalid SemVer 2.0.0 string");
    return { isBreakingRelease: false };
  }
  if (compareSemver(tgt, cur) <= 0) {
    blockers.semver += 1;
    notes.push(`semver: ${tgt.raw} is not > ${cur.raw}`);
  }
  if (
    tgt.major > cur.major &&
    (tgt.minor !== 0 || tgt.patch !== 0)
  ) {
    blockers.semver += 1;
    notes.push("semver: major bump must reset minor/patch");
  } else if (
    tgt.major === cur.major &&
    tgt.minor > cur.minor &&
    tgt.patch !== 0
  ) {
    blockers.semver += 1;
    notes.push("semver: minor bump must reset patch to 0");
  }

  const breaking = Number(changes.breaking || 0);
  const additive = Number(changes.additive || 0);
  const isPreOne = cur.major === 0;

  if (isPreOne) {
    if (breaking > 0) {
      if (tgt.major >= 1 && !opts.explicitStablePromotion) {
        blockers.semver += 1;
        notes.push("semver: 0.x breaking jumped to >=1.0.0");
      } else if (tgt.major === 0 && tgt.minor <= cur.minor) {
        blockers.semver += 1;
        notes.push("semver: 0.x breaking needs minor bump");
      }
    }
  } else if (breaking > 0 && tgt.major <= cur.major) {
    blockers.semver += 1;
    notes.push("semver: breaking change requires major bump");
  } else if (
    breaking === 0 &&
    additive > 0 &&
    tgt.major === cur.major &&
    tgt.minor <= cur.minor
  ) {
    blockers.semver += 1;
    notes.push("semver: additive change requires minor bump");
  }

  return {
    isBreakingRelease:
      breaking > 0 || (!isPreOne && tgt.major > cur.major),
  };
}

function checkManifests(manifests, targetVer, blockers, notes) {
  const entries = Object.entries(manifests || {});
  if (entries.length === 0) {
    blockers.drift += 1;
    notes.push("drift: no manifests supplied");
    return 0;
  }
  let synced = 0;
  for (const [file, ver] of entries) {
    if (String(ver).trim() !== targetVer) {
      blockers.drift += 1;
      notes.push(`drift: ${file} is ${ver}, want ${targetVer}`);
    } else {
      synced += 1;
    }
  }
  return synced;
}

function asText(val) {
  return Array.isArray(val)
    ? val.join("\n")
    : String(val || "");
}

function checkChangelog(
  changelog,
  releaseNotes,
  targetVer,
  isBreaking,
  blockers,
  notes,
) {
  const text = asText(changelog);
  const esc = targetVer.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const headingRe = new RegExp(
    `^##[ \\t]+\\[${esc}\\][ \\t]+-[ \\t]+` +
      `\\d{4}-\\d{2}-\\d{2}\\b`,
    "m",
  );
  if (!headingRe.test(text)) {
    blockers.changelog += 1;
    notes.push(
      `changelog: missing [${targetVer}] - YYYY-MM-DD`,
    );
  }
  const unrelRe = new RegExp(
    "(?:^|\\n)##[ \\t]+\\[Unreleased\\][ \\t]*" +
      "(?=\\r?\\n|$)([\\s\\S]*?)(?=\\r?\\n##[ \\t]+\\[|$)",
  );
  const unrelMatch = text.match(unrelRe);
  if (unrelMatch) {
    const items = unrelMatch[1]
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter((l) => l.startsWith("-") || l.startsWith("*"));
    if (items.length > 0) {
      blockers.changelog += 1;
      notes.push("changelog: [Unreleased] still has items");
    }
  }
  if (isBreaking) {
    const doc = releaseNotes ? asText(releaseNotes) : text;
    const hasBreak =
      /^#{2,3}\s+.*(?:breaking|action required)/im.test(doc);
    if (!hasBreak) {
      blockers.changelog += 1;
      notes.push("notes: breaking release lacks notice");
    }
  }
}

function checkMigrations(migrations, rollout, blockers, notes) {
  const isRolling =
    rollout === "canary" || rollout === "rolling";
  for (const rawSql of migrations || []) {
    const sql = stripSqlComments(rawSql);
    if (isRolling && DESTRUCTIVE_DDL_RE.test(sql)) {
      blockers.ddl += 1;
      notes.push("ddl: destructive contract DDL during canary");
    }
    if (
      /\bCREATE\s+(?:UNIQUE\s+)?INDEX\b/i.test(sql) &&
      !/\bCONCURRENTLY\b/i.test(sql)
    ) {
      blockers.ddl += 1;
      notes.push("ddl: CREATE INDEX missing CONCURRENTLY");
    }
    if (/\bBEGIN\b/i.test(sql) && CONC_IDX_RE.test(sql)) {
      blockers.ddl += 1;
      notes.push("ddl: CONCURRENTLY inside transaction block");
    }
    if (CONSTR_RE.test(sql) && !/\bNOT\s+VALID\b/i.test(sql)) {
      blockers.ddl += 1;
      notes.push("ddl: constraint missing NOT VALID");
    }
    if (
      /\bSET\s+NOT\s+NULL\b/i.test(sql) &&
      !/\bVALIDATE\s+CONSTRAINT\b/i.test(sql)
    ) {
      blockers.ddl += 1;
      notes.push("ddl: bare SET NOT NULL without prior check");
    }
  }
}

function checkHeaders(headers, blockers, notes) {
  if (!headers) return;
  let depSec = null;
  if (headers.deprecation !== undefined) {
    const dep = String(headers.deprecation).trim();
    const m = dep.match(SF_DATE_RE);
    if (!m) {
      blockers.headers += 1;
      notes.push("headers: Deprecation needs @<unix-seconds>");
    } else {
      depSec = Number(m[1]);
    }
  }
  if (headers.sunset !== undefined) {
    const raw = String(headers.sunset).trim();
    const parsedMs = HTTP_DATE_RE.test(raw)
      ? Date.parse(raw)
      : Number.NaN;
    const exactDate =
      Number.isFinite(parsedMs) &&
      new Date(parsedMs).toUTCString() === raw;
    if (!exactDate) {
      blockers.headers += 1;
      notes.push("headers: Sunset must be valid GMT HTTP-date");
    } else if (depSec !== null && parsedMs / 1000 < depSec) {
      blockers.headers += 1;
      notes.push("headers: Sunset precedes Deprecation");
    }
  }
}

function evaluateRelease(cfg) {
  const cur = parseSemver(cfg.currentVersion);
  const tgt = parseSemver(cfg.targetVersion);
  const blockers = {
    semver: 0,
    drift: 0,
    changelog: 0,
    ci: 0,
    ddl: 0,
    rollback: 0,
    headers: 0,
  };
  const warnings = [];
  const notes = [];

  const { isBreakingRelease } = checkSemver(
    cur,
    tgt,
    cfg.changes || {},
    cfg,
    blockers,
    notes,
  );
  const targetStr = String(cfg.targetVersion || "").trim();
  const synced = checkManifests(
    cfg.manifests,
    targetStr,
    blockers,
    notes,
  );
  checkChangelog(
    cfg.changelog,
    cfg.releaseNotes,
    targetStr,
    isBreakingRelease,
    blockers,
    notes,
  );

  const relSha = String(cfg.releaseCommit || "").trim();
  const ciSha = String(cfg.ciCommit || "").trim();
  if (!cfg.ciPassed || !relSha || relSha !== ciSha) {
    blockers.ci += 1;
    notes.push(
      `ci: need green run on ${relSha || "HEAD"} ` +
        `(got ${ciSha || "none"})`,
    );
  }

  checkMigrations(
    cfg.migrations,
    String(cfg.rollout || "rolling"),
    blockers,
    notes,
  );

  const risk = String(cfg.riskClass || "low").toLowerCase();
  const rb = String(
    cfg.rollbackState || "missing",
  ).toLowerCase();
  const rbOk = rb === "verified" || rb === "n/a";
  if (risk === "high" && !rbOk) {
    blockers.rollback += 1;
    notes.push(`rollback: ${rb} blocks high-risk release`);
  } else if (risk === "medium" && !rbOk) {
    warnings.push(`rollback:${rb}`);
  }

  checkHeaders(cfg.deprecationHeaders, blockers, notes);

  const totalBlockers = Object.values(blockers).reduce(
    (sum, n) => sum + n,
    0,
  );
  const totalManifests = Object.keys(
    cfg.manifests || {},
  ).length;
  return {
    cur: cur ? cur.raw : String(cfg.currentVersion || "?"),
    tgt: tgt ? tgt.raw : String(cfg.targetVersion || "?"),
    synced,
    totalManifests,
    blockers,
    totalBlockers,
    warnings,
    notes,
  };
}

function formatResult(r) {
  const pair = `${r.cur} -> ${r.tgt}`;
  const ratio = `${r.synced}/${r.totalManifests}`;
  if (r.totalBlockers === 0 && r.warnings.length === 0) {
    return (
      `GO (${pair}): ${ratio} manifests ` +
      `synced, 0 blockers, 0 warnings`
    );
  }
  if (r.totalBlockers === 0) {
    return (
      `CONDITIONAL-GO (${pair}): ${ratio} ` +
      `manifests synced, 0 blockers [${r.warnings.join(", ")}]`
    );
  }
  const b = r.blockers;
  const tags = [];
  if (b.semver) tags.push(`semver:${b.semver}`);
  if (b.drift) tags.push(`drift:${b.drift}`);
  if (b.changelog) tags.push(`changelog:${b.changelog}`);
  if (b.ci) tags.push(`stale-ci:${b.ci}`);
  if (b.ddl) tags.push(`unsafe-ddl:${b.ddl}`);
  if (b.rollback) tags.push(`rollback:${b.rollback}`);
  if (b.headers) tags.push(`headers:${b.headers}`);
  return (
    `NO-GO (${pair}): ${r.totalBlockers} blockers ` +
    `[${tags.join(", ")}]`
  );
}

function readInput(args) {
  const fileIdx = args.indexOf("--file");
  if (fileIdx !== -1) {
    const filePath = args[fileIdx + 1];
    if (!filePath) {
      throw new Error("Missing path after --file");
    }
    return fs.readFileSync(filePath, "utf8");
  }
  if (args.length === 1 && args[0].trim().startsWith("{")) {
    return args[0];
  }
  if (args.length > 0) {
    throw new Error(`Unsupported args: ${args.join(" ")}`);
  }
  return fs.readFileSync(0, "utf8");
}

function main() {
  const cfg = JSON.parse(readInput(process.argv.slice(2)));
  const report = evaluateRelease(cfg);
  const summary = formatResult(report);
  if (report.totalBlockers > 0) {
    const detail = report.notes.join("\n");
    process.stderr.write(`${summary}\n${detail}\n`);
    process.exitCode = 2;
    return;
  }
  process.stdout.write(`${summary}\n`);
}

main();
```

## Replay a passing candidate and a failing release counterexample

To see every check fire locally, take a realistic dual-package repository layout—a root web app (`package.json` plus `package-lock.json` and its internal `packages[""].version` entry) paired with a bundled CLI package (`cli/package.json`), the exact dual-manifest architecture AgentsCamp uses for its site and npm CLI—releasing an update to a deployment-status service from `2.7.3` to `2.8.0`. Both fixtures below are explicitly labeled offline test inputs, not live production runs.

### Failing counterexample: eleven pre-tag blockers

Save `bad-release.json` with a release candidate where an unguarded pass missed every safety rail: it includes a breaking column/field removal while targeting `2.8.0`, leaves `package-lock.json#root` and `cli/package.json` at `2.7.3`, leaves `## [Unreleased]` unrolled with no breaking-change notice in release notes, cites a green CI run from older commit `9a0d1ef` instead of `4f1c2ab`, puts `DROP COLUMN` and a blocking `CREATE INDEX` into a `canary` deploy, marks rollback only `claimed` on a high-risk change, and sets `Sunset` 271 days earlier (April 1, 2026) than `Deprecation` (December 28, 2026):

```json
{
  "currentVersion": "2.7.3",
  "targetVersion": "2.8.0",
  "changes": { "breaking": 1, "additive": 1, "fix": 0 },
  "manifests": {
    "package.json": "2.8.0",
    "package-lock.json": "2.8.0",
    "package-lock.json#root": "2.7.3",
    "cli/package.json": "2.7.3"
  },
  "changelog": "## [Unreleased]\n- Drop deploy_ref.\n",
  "releaseNotes": "# v2.8.0\n## Improved\n- Schema cleanup.\n",
  "releaseCommit": "4f1c2ab",
  "ciCommit": "9a0d1ef",
  "ciPassed": true,
  "rollout": "canary",
  "riskClass": "high",
  "rollbackState": "claimed",
  "migrations": [
    "ALTER TABLE deploys DROP COLUMN deploy_ref;",
    "CREATE INDEX idx_a ON deploys (artifact_sha);"
  ],
  "deprecationHeaders": {
    "deprecation": "@1798416000",
    "sunset": "Wed, 01 Apr 2026 00:00:00 GMT"
  }
}
```

Run the gate in CLI mode:

```bash
node .claude/hooks/release-gate.mjs --file bad-release.json
```

It exits with code `2` and prints all eleven blockers to `stderr`: `semver:1` (breaking change under-bumped on `>=1.0.0`), `drift:2` (lockfile root entry and `cli/package.json` left at `2.7.3`), `changelog:3` (missing `[2.8.0]` heading, unrolled `[Unreleased]` bullet, missing breaking section in notes), `stale-ci:1` (`9a0d1ef` vs `4f1c2ab`), `unsafe-ddl:2` (`DROP COLUMN` inside canary and non-concurrent `CREATE INDEX`), `rollback:1` (`claimed` on high-risk release), and `headers:1` (`Sunset` precedes `Deprecation`).

### Exact recovery sequence to reach `GO`

Fix each defect in dependency order before re-running the gate:

1. **Defer the breaking removal to a later contract release** so `2.8.0` stays purely additive (`breaking: 0, additive: 1, fix: 1`), keeping the legacy column and response field alive behind deprecation headers.
2. **Swap destructive and locking SQL for expand-phase DDL:** add `artifact_sha` nullable with a short `lock_timeout`, and build the index with `CREATE INDEX CONCURRENTLY` in its own non-transactional migration.
3. **Fix the deprecation timeline:** pair `Deprecation: @1798416000` (2026-12-28 UTC) with a future `Sunset: Wed, 31 Mar 2027 00:00:00 GMT`.
4. **Re-sync manifests and lockfile:** update `cli/package.json` to `2.8.0` and run `npm install --package-lock-only --ignore-scripts` so `package-lock.json` and `packages[""].version` match `2.8.0`.
5. **Roll `CHANGELOG.md` cleanly and lower risk:** move items out of `## [Unreleased]` into `## [2.8.0] - 2026-12-28`, update release notes for the additive scope, reclassify `riskClass` from `high` to `medium` once destructive DDL is deferred, re-run CI on commit `4f1c2ab`, and rehearse rollback in staging (`rollbackState: "verified"`).

Save that recovered candidate as `good-release.json`:

```json
{
  "currentVersion": "2.7.3",
  "targetVersion": "2.8.0",
  "changes": { "breaking": 0, "additive": 1, "fix": 1 },
  "manifests": {
    "package.json": "2.8.0",
    "package-lock.json": "2.8.0",
    "package-lock.json#root": "2.8.0",
    "cli/package.json": "2.8.0"
  },
  "changelog": [
    "## [Unreleased]",
    "## [2.8.0] - 2026-12-28",
    "### Added",
    "- Add artifactSha."
  ],
  "releaseNotes": "# v2.8.0\n## New\n- Add artifactSha.\n",
  "releaseCommit": "4f1c2ab",
  "ciCommit": "4f1c2ab",
  "ciPassed": true,
  "rollout": "canary",
  "riskClass": "medium",
  "rollbackState": "verified",
  "migrations": [
    "SET lock_timeout = '5s';",
    "ALTER TABLE deploys ADD COLUMN artifact_sha TEXT;",
    "CREATE INDEX CONCURRENTLY idx_a ON deploys (artifact_sha);"
  ],
  "deprecationHeaders": {
    "deprecation": "@1798416000",
    "sunset": "Wed, 31 Mar 2027 00:00:00 GMT"
  }
}
```

Re-running `node .claude/hooks/release-gate.mjs --file good-release.json` exits `0` and prints `GO (2.7.3 -> 2.8.0): 4/4 manifests synced, 0 blockers, 0 warnings`. Keep the boundary clear: passing this static check proves structural consistency across the supplied inputs, never that staging migrations finished cleanly or that live canary metrics stay healthy after traffic shifts.

## Phase 1: Schema and API compatibility before picking a version

Run compatibility skills before choosing a version number or drafting release notes, because discovering an unmigrated consumer or a table-rewriting migration changes what belongs in this release.

### 1. `migration-writer`: expand-contract phases and Postgres lock hygiene

[migration-writer](/skills/database/migration-writer) (`55` lines; `Read, Grep, Glob, Edit`) decomposes live schema changes into six independently deployable phases—add nullable column, dual-write in app code, backfill in committed batches, switch reads, stop legacy writes, and drop the old column in a *later* release. Expand phases roll out sequentially across deploys (never switching reads before the batched backfill completes), while phase 6 (`DROP COLUMN`) waits for a later contract release after all old pods are gone.

Its PostgreSQL guidance aligns with [PostgreSQL 18's `ALTER TABLE` documentation](https://www.postgresql.org/docs/18/sql-altertable.html) and [concurrent index reference](https://www.postgresql.org/docs/18/sql-createindex.html): add `CHECK` and foreign-key constraints as `NOT VALID` to skip a blocking full-table scan, then run `VALIDATE CONSTRAINT` under a `SHARE UPDATE EXCLUSIVE` lock so normal `INSERT`, `UPDATE`, and `DELETE` traffic keeps flowing. Place `CREATE INDEX CONCURRENTLY` in its own migration file because PostgreSQL rejects concurrent index builds inside an explicit transaction block, and set a short `lock_timeout` (for example `5s`) so a stalled lock fails fast instead of queueing writes behind it. For the full Postgres DDL playbook, see [Zero-Downtime Postgres Migrations](/guides/database/zero-downtime-postgres-migrations). Remember the tool gap: `migration-writer` omits `Write`, so approve file creation prompts when splitting phases across files.

### 2. `api-deprecation-planner`: consumer blind spots and RFC 9745/8594 headers

[api-deprecation-planner](/skills/api/api-deprecation-planner) (`97` lines; `Read, Grep, Glob, Bash`) prevents teams from deleting an endpoint or field after "one quiet week in the logs." It triangulates internal repo search, gateway access logs, SDK telemetry, and partner contracts, explicitly calls out blind spots (quarterly jobs, unlogged EU regions, unattributed traffic), and builds a behavior parity matrix before setting dates.

For in-band signaling, emit machine-readable headers matching [RFC 9745](https://www.rfc-editor.org/rfc/rfc9745.html) (March 2025) and [RFC 8594](https://www.rfc-editor.org/rfc/rfc8594.html):

```http
Deprecation: @1798416000
Sunset: Wed, 31 Mar 2027 00:00:00 GMT
Link: <https://api.example.com/docs/v2>; rel="deprecation"
```

Note the format split that trips engineers up: `Deprecation` uses an HTTP Structured Field Date (`@` plus Unix epoch seconds), whereas `Sunset` uses a GMT HTTP-date. Neither header blocks callers on its own—run short scheduled brownouts first, disable behind a feature flag returning `410 Gone`, and keep legacy code until one full slowest usage cycle passes cleanly.

## Phase 2: SemVer classification, readiness sign-off, and exposure planning

Once scope is locked to backward-compatible work (or an intentional major cut), pin the release commit and evaluate version, readiness, exposure, and recovery together.

### 3. `semver-advisor`: public surface diffs and hidden behavior breaks

[semver-advisor](/skills/release/semver-advisor) (`90` lines; `Read, Grep, Glob, Bash`) enumerates every public contract—package `exports`/`main`, CLI flags and exit codes, config keys and defaults, HTTP/GraphQL/event payloads, and on-disk file formats—diffs `<last-tag>..HEAD` against that surface, and classifies each change as breaking, additive, or fix under [Semantic Versioning 2.0.0](https://semver.org/).

Two checks save downstream consumers repeatedly. First, Step 5 re-audits changes with **unchanged signatures**: flipping a default option, tightening schema validation, or altering sort order breaks callers even when TypeScript compiles cleanly. Second, Step 4 enforces the **pre-1.0 exception** (SemVer 2.0.0 Rule 4): on `0.y.z` packages, breaking changes conventionally bump the minor slot (`0.4.2 -> 0.5.0`) rather than jumping straight to `1.0.0` before stability is intended. Confirm the current major version before accepting a `major` recommendation.

### 4. `release-readiness-reviewer`: immutable SHA and four evidence states

[release-readiness-reviewer](/skills/release/release-readiness-reviewer) (`120` lines; `Read, Grep, Glob, Bash`) refuses to evaluate a moving branch—it resolves an exact commit SHA, classifies diff risk (`high`, `medium`, `low`), checks `gh run list --commit <sha>` on that exact commit, scans the diff for newly skipped tests, checks mixed-version compatibility, lists newly read environment variables without printing secrets, and grades every row as `verified`, `claimed`, `missing`, or `n/a`.

Only `verified` and `n/a` count toward a `GO`. Any missing required env var, failing check on the release SHA, unmigrated breaking consumer, or unrehearsed recovery on a destructive migration forces `NO-GO`; `CONDITIONAL GO` requires a named owner, deadline before the protected stage, and closing artifact for every remaining `claimed` or `missing` row.

### 5. `canary-release-planner` and 6. `rollback-plan-writer`: pair exposure with recovery

[canary-release-planner](/skills/release/canary-release-planner) (`49` lines; `Read, Grep, Glob`—the sole strictly read-only zero-`Bash` skill in this set) designs staged exposure (`1% -> 10% -> 50% -> 100%`) with bake times long enough for slow leaks or cron cycles to surface, session affinity so users never bounce between versions mid-flow, and gates comparing the canary against the **concurrently running stable fleet** rather than yesterday's off-peak averages. If the release contains a breaking migration, it calls the canary unsafe outright.

[rollback-plan-writer](/skills/release/rollback-plan-writer) (`50` lines; `Read, Grep, Glob, Write`) solves the failure mode a canary alone cannot: regressions that appear after 100% promotion or touch stateful stores. It inventories every moving piece (binary, migrations, flags, caches, queues, external contracts), extracts exact revert commands from deployment manifests, marks any unconfirmed command `unverified`, and identifies the exact **rollback cutoff point** after which forward recovery replaces revert. Remember that `rollback-plan-writer` pre-approves `Write`, so confirm the output path before running it so it doesn't overwrite an existing runbook silently.

## Phase 3: Lockstep version bumps, PR changelogs, and user release notes

Only after the readiness verdict is clear should you mutate version strings and draft human-facing notes.

### 7. `version-bumper`: lockstep manifests without lockfile drift

[version-bumper](/skills/release/version-bumper) (`105` lines; `Read, Edit, Bash`) never chooses the version number—you hand it the output from `semver-advisor`. It searches for every version declaration (root `package.json`, nested `cli/package.json`, workspace dependency ranges, source `VERSION` constants, README badges, and install snippets), skips historical changelog entries, preserves pre-release identifiers (`-rc.1`), rolls `## [Unreleased]` into a dated [Keep a Changelog 1.1.0](https://keepachangelog.com/en/1.1.0/) heading (note one formatting catch: `version-bumper`'s Step 6 template uses an em-dash `—`, so normalize to an ASCII hyphen `-` for strict Keep a Changelog parsers and `release-gate.mjs`), and regenerates the lockfile cleanly via [npm's `--package-lock-only --ignore-scripts`](https://github.com/npm/cli/blob/latest/docs/lib/content/commands/npm-install.md) flags so `package-lock.json` and its `packages[""].version` entry stay in sync without downloading dependencies or executing install scripts.

Keep the Step 8 warning front of mind: commit the version bump **before** creating the annotated tag (`git tag -a v2.8.0 -m "v2.8.0"`), or the tag points to the pre-bump commit. And keep Layer 1 and Layer 2 publish blocks active because `version-bumper` holds unscoped `Bash`.

### 8. `changelog-from-prs` and 9. `release-notes-writer`: maintainers vs upgraders

[changelog-from-prs](/skills/release/changelog-from-prs) (`87` lines; no `allowed-tools` declared) drafts a maintainer-oriented Keep a Changelog entry using `git describe --tags --abbrev=0` and `gh pr list --state merged --base main --limit 200`, classifying items from PR labels and [Conventional Commits 1.0.0](https://www.conventionalcommits.org/en/v1.0.0/) title prefixes (`feat`, `fix`, and `!` for breaking titles) and routing ambiguous PRs under `"Uncategorized — needs review"`. Watch three hard command limits before trusting its output on busy repos: `--json number,title,author,labels,mergedAt` omits PR bodies (so `BREAKING CHANGE:` footers never appear unless you inspect the diff or run `release-notes-writer`), `--limit 200` silently truncates releases with more than 200 merged PRs, and `--base main` misses cherry-picked backports on `release/2.x` maintenance branches.

[release-notes-writer](/skills/release/release-notes-writer) (`87` lines; `Read, Grep, Glob, Bash, Write`) translates either the changelog or git range (also capping `gh pr list` at `--limit 200`, though it does request PR `body` to catch `BREAKING` footers) for end users and API integrators. It strips internal refactors, test churn, and invisible dependency bumps, regroups user-observable changes into **New**, **Improved**, and **Fixed**, puts **Breaking changes — action required** at the very top with exact migration commands, and enforces one hard self-check: if the SemVer bump is major and the draft lists zero breaking items, stop and re-scan.

## Skip Claude skills when deterministic release bots fit better

Do not ask an LLM to do pure mechanical bookkeeping when deterministic CI software already owns that contract. Compare these nine skills against the three standard open-source release automation tools and community Claude skill packs before deciding what belongs in `.claude/skills/`:

| Approach | Fit and gate | Trade-off |
| --- | --- | --- |
| [Release Please](https://github.com/googleapis/release-please) | Polyglot SemVer; PR gate | Zero drift; needs commit spec |
| [Changesets](https://github.com/changesets/changesets) | JS/TS monorepo; PR gate | Tracks graph; manual changesets |
| [semantic-release](https://github.com/semantic-release/semantic-release) | Auto CD; no manual gate | Zero toil; hard to pause |
| Community skill packs | GitHub release; varies | OrchestKit wraps gh; audit first |
| AgentsCamp 9 skills | Judgment prep; per step | SQL, deprecation, rollback checks |

Use this decision boundary:

- **Skip `semver-advisor`, `version-bumper`, and `changelog-from-prs`** on repositories that already run **Release Please** (Google's Conventional Commits Release PR bot), **Changesets** (explicit per-PR `.changeset/*.md` intent files for npm/pnpm/Yarn monorepos), or **semantic-release** (fully automated CI publishing). Deterministic parsers never hallucinate a PR number, drop a workspace range, or forget a lockfile field.
- **Keep `migration-writer`, `api-deprecation-planner`, `release-readiness-reviewer`, `canary-release-planner`, `rollback-plan-writer`, and `release-notes-writer`** even on bot-automated repos. Neither Release Please nor Changesets inspects PostgreSQL lock modes, finds quarterly API consumers missing from 30-day logs, flags a `claimed` rollback rehearsal, or rewrites cryptic commit subjects into user-facing upgrade instructions.
- **Audit community release packs before installing.** Community plugin repositories such as [OrchestKit](https://github.com/yonatangross/orchestkit) bundle `release-management` workflows directly around GitHub CLI (`gh`) release creation; always inspect `allowed-tools`, hooks, and bundled helper scripts before copying external skills into a repo with deploy tokens (see [Are Claude Skills Safe?](/guides/ai-safety/are-claude-skills-safe)).

## Install profiles by repository shape and where the set stops

Install only the subset your repository actually exercises so overlapping triggers do not crowd Claude Code's skill selection:

```bash
# Library or CLI package (no live DB or rolling fleet)
npx agentscamp add skills/semver-advisor
npx agentscamp add skills/version-bumper
npx agentscamp add skills/changelog-from-prs
npx agentscamp add skills/release-notes-writer

# Add for production services and live APIs
npx agentscamp add skills/migration-writer
npx agentscamp add skills/api-deprecation-planner
npx agentscamp add skills/release-readiness-reviewer
npx agentscamp add skills/canary-release-planner
npx agentscamp add skills/rollback-plan-writer
```

Each command installs into `.claude/skills/` for the current project (append `-g` for `~/.claude/skills/`).

Keep five operational limits explicit when rolling this set out to a team:

- **Skills prepare artifacts; CI/CD operates production.** No skill watches live canary dashboards, shifts load-balancer weights, or runs production rollbacks. Keep release workflows hardened per [GitHub Actions security best practices](https://docs.github.com/en/actions/reference/security/secure-use): pin third-party actions to full 40-character commit SHAs and scope `GITHUB_TOKEN` permissions to the minimum required per job (see [Software Supply Chain Security](/guides/ai-safety/software-supply-chain-security)).
- **Readiness and deprecation quality track your telemetry.** Without gateway logs grouped by client ID or linked staging rehearsal runs, `api-deprecation-planner` and `release-readiness-reviewer` will surface blind spots rather than certainties.
- **`migration-writer` lock specifics target PostgreSQL.** Expand-contract phasing applies across relational databases, but `CONCURRENTLY` and `NOT VALID` / `VALIDATE CONSTRAINT` syntax does not transfer unchanged to MySQL or SQLite.
- **`changelog-from-prs` requires GitHub CLI and bounded scope.** Releases exceeding 200 PRs or targeting non-`main` release branches need paginated `gh` queries or `git log` fallback.
- **Re-run the gate on every late commit.** Any cherry-pick or last-minute hotfix invalidates the readiness SHA and manifest checks—re-run `release-gate.mjs` against the new `HEAD` before tagging.

## Continue exploring

- [10 Best Claude Skills for DevOps and SRE](/guides/skills/best-claude-skills-for-devops-sre) — Audit SRE observability, postmortem, Dockerfile, and GitHub Actions skills by permission class and startup token budget.
- [Zero-Downtime Postgres Migrations](/guides/database/zero-downtime-postgres-migrations) — Full PostgreSQL expand-contract DDL patterns, lock modes, and batched backfill mechanics.
- [Claude Code Hooks](/guides/configuration/claude-code-hooks) and [Settings & Permissions](/guides/configuration/claude-code-settings-permissions) — Configure `PreToolUse` blocks and `permissions.deny` rules cleanly across user and project scopes.
- [Are Claude Skills Safe?](/guides/ai-safety/are-claude-skills-safe) — Vetting checklist for third-party `SKILL.md` frontmatter, tool grants, and bundled scripts.
