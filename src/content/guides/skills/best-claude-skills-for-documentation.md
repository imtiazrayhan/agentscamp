---
title: "7 Best Claude Skills for Documentation"
description: "Use Claude skills to verify code examples and write accurate READMEs, OpenAPI specs, runbooks, onboarding guides, ADRs, and Mermaid diagrams."
author: "Imtiaz Rayhan"
date: 2026-08-04
updated: 2026-12-15
reviewed: 2026-12-15
color: "yellow"
topics: ["workflow-prompting", "architecture"]
audience: ["developers"]
tags: ["claude-skills", "documentation", "readme", "openapi", "runbooks", "adr"]
featured: true
seoTitle: "7 Best Claude Skills for Documentation"
seoDescription: "Compare 7 Claude documentation skills by tool scope, token footprint, and verification depth: code examples, READMEs, OpenAPI, runbooks, ADRs, and diagrams."
summary: "Asking Claude to write complete docs in one prompt produces plausible flags, stale routes, and broken snippets. Pair a scoped writer with code-example-verifier: all seven documentation skills add only ~600 tokens to startup context, four intentionally withhold Bash, and each targets a distinct truth source."
keyTakeaways:
  - "All seven documentation skills combined add only ~600 tokens of startup metadata (~2,144 bytes of descriptions)—less context than a single hosted MCP server—while full skill bodies (624–1,902 tokens) load only when triggered."
  - "Four pure documentation writers (runbook-writer, onboarding-guide-writer, adr-writer, architecture-diagram-generator) intentionally omit Bash from allowed-tools so drafting a procedure cannot execute destructive commands."
  - "openapi-doc-writer currently omits an allowed-tools cap in its frontmatter to run OpenAPI linters and doc renderers; pin its tool scope in SKILL.md if your workspace enforces strict least privilege."
  - "Pair every writer with code-example-verifier so CLI flags, imports, and curl payloads are executed in a minimal harness rather than accepted on visual plausibility."
  - "Mark examples that need live credentials, paid APIs, or production state as statically checked or blocked instead of letting Claude invent passing output."
faq:
  - q: "What is the best Claude skill for writing documentation?"
    a: "Match the skill to the artifact and truth source. Use readme-generator for repo entry points, openapi-doc-writer for HTTP contracts, runbook-writer for on-call procedures, onboarding-guide-writer for new contributors, adr-writer for architectural trade-offs, and architecture-diagram-generator for system maps—then run code-example-verifier across every copyable snippet."
  - q: "How much context window do Claude documentation skills consume?"
    a: "Measured across the seven AgentsCamp documentation skills as of December 2026, Claude Code loads only their names and descriptions at session start (~600 tokens total across all seven). Individual skill bodies range from ~624 tokens (code-example-verifier) to ~1,902 tokens (runbook-writer) and enter context only when invoked."
  - q: "How can I stop Claude from inventing CLI flags or endpoints in docs?"
    a: "Use artifact-specific skills that force file-and-schema reads before drafting, ban unverified claims, and finish with code-example-verifier. Any flag, route, or env var that is not backed by code or an executed command should become an explicit TODO or open question."
  - q: "Can code-example-verifier execute every documentation snippet?"
    a: "No. Snippets requiring production access, paid third-party keys, destructive operations, or unavailable OS runtimes are intentionally blocked from execution. The skill classifies them separately, runs safe static syntax/schema checks where possible, and reports the exact unverified boundary."
related: ["guide:best-claude-skills-2026", "skill:code-example-verifier", "skill:readme-generator", "skill:openapi-doc-writer", "skill:runbook-writer", "skill:adr-writer"]
sources:
  - title: "Extend Claude with skills"
    url: "https://code.claude.com/docs/en/skills"
    publisher: "Anthropic"
  - title: "anthropics/skills (official skills repository)"
    url: "https://github.com/anthropics/skills"
    publisher: "Anthropic"
  - title: "OpenAPI Specification"
    url: "https://spec.openapis.org/oas/latest.html"
    publisher: "OpenAPI Initiative"
  - title: "Documenting Architecture Decisions"
    url: "https://www.cognitect.com/blog/2011/11/15/documenting-architecture-decisions"
    publisher: "Cognitect"
  - title: "About Mermaid"
    url: "https://mermaid.js.org/intro/"
    publisher: "Mermaid"
---

Ask a coding agent to "write thorough documentation for this repo" in one unguided prompt and you reliably get the same failure pattern: polished prose citing an environment variable you renamed three months ago, a `curl` payload missing a required header, an OpenAPI 3.0 `nullable: true` field pasted into a 3.1 spec, and a README that reads like a marketing landing page instead of telling a developer how to run the tests.

Documentation breaks in Claude Code when the model treats writing as text generation rather than repository auditing. The seven installable skills below fix that by pinning each document type to its actual source of truth—routes, lockfiles, configs, alerts, or live command execution—and restricting which tools Claude is allowed to invoke while writing.

Scope note: all seven picks below come from AgentsCamp's open-source library (`npx agentscamp add`), built on [Anthropic's Claude Code skills format](https://code.claude.com/docs/en/skills). If you need Office or PDF document manipulation rather than software engineering docs, look at Anthropic's own [anthropics/skills](https://github.com/anthropics/skills) repository instead.

## Footprint, tool scope, and blast radius

One real reason to prefer skills over wiring extra documentation MCP servers into Claude Code is startup context cost. Measured directly against AgentsCamp's skill files as of December 2026 (at ~4 bytes per token), installing **all seven** documentation skills adds roughly **~600 tokens** of name-and-description metadata at session start—less than a single lightweight hosted MCP server. Each skill's full instructions (`~624` to `~1,902` tokens) load only when triggered.

Just as important is each skill's `allowed-tools` boundary:

| Skill | Best for | Primary truth source | `allowed-tools` scope | Body size (on trigger) |
| --- | --- | --- | --- | --- |
| [code-example-verifier](/skills/docs/code-example-verifier) | Testing copyable snippets | Runtime, build, CLI output | `Read, Grep, Glob, Edit, Bash` | ~624 tok (2.5 KB) |
| [readme-generator](/skills/docs/readme-generator) | Repository front door | `package.json`, scripts, config | `Read, Grep, Glob, Write, Bash` | ~1,286 tok (5.1 KB) |
| [openapi-doc-writer](/skills/docs/openapi-doc-writer) | HTTP API contracts | Routes, validators, error handlers | **Unrestricted** (no cap set) | ~999 tok (4.0 KB) |
| [runbook-writer](/skills/docs/runbook-writer) | On-call incident response | Alert queries, rollback steps | `Read, Grep, Glob, Write` | ~1,902 tok (7.6 KB) |
| [onboarding-guide-writer](/skills/docs/onboarding-guide-writer) | New-hire golden path | Setup scripts, CI, repo layout | `Read, Grep, Glob, Write` | ~1,893 tok (7.6 KB) |
| [adr-writer](/skills/docs/adr-writer) | Architecture decisions | Code constraints, git history | `Read, Grep, Glob, Write` | ~1,571 tok (6.3 KB) |
| [architecture-diagram-generator](/skills/docs/architecture-diagram-generator) | System maps (Mermaid) | Entry points, services, schemas | `Read, Grep, Glob, Write` | ~1,571 tok (6.3 KB) |

Notice the security split in that table:
- **Four pure writers intentionally withhold `Bash`.** `runbook-writer`, `onboarding-guide-writer`, `adr-writer`, and `architecture-diagram-generator` can read the repo and write Markdown, nothing else. That prevents a runbook drafting session from accidentally executing the production drain or database failover command it is documenting.
- **Two skills explicitly request `Bash`.** `code-example-verifier` needs shell execution to prove snippets run; `readme-generator` uses it to inspect real scripts and verify quick-start commands.
- **One skill ships unrestricted.** `openapi-doc-writer` omits `allowed-tools` in its frontmatter so it can run `npx @redocly/cli lint` or `spectral lint` and optionally render HTML or client stubs. If your team enforces strict least privilege, add `allowed-tools: "Read, Grep, Glob, Edit, Write, Bash"` to `.claude/skills/openapi-doc-writer/SKILL.md` after installing.

## 1. code-example-verifier: catch broken snippets before readers do

Most developer docs rot silently in fenced code blocks: an import path moves, a CLI flag drops its double-dash alias, or a JSON response adds a wrapper object while the prose around it stays untouched. [code-example-verifier](/skills/docs/code-example-verifier) sweeps Markdown files for fenced blocks and inline commands, classifies each by runtime and side-effect risk, runs the smallest safe harness, and compares real stdout/exit codes against the surrounding claims.

The behavior that makes it trustworthy in production repos is refusal by default. Any example touching live credentials, paid APIs, production databases, destructive flags, or unavailable OS targets is **never** labeled "verified"—it is classified as statically checked or blocked, with the exact unverified boundary listed in the report.

**Pick it** on every public repo, SDK, or internal platform doc that includes shell commands or copy-paste code. **Skip it** on purely conceptual essays or design memos with no executable blocks.

## 2. readme-generator: replace marketing filler with a verified entry point

A useful README answers four questions in under two minutes: what this project actually is, what prerequisites it requires, which exact commands install/build/test it, and where the entry points live. [readme-generator](/skills/docs/readme-generator) reads manifests, lockfiles, config files, and CI workflows before drafting, refusing to document scripts or environment variables that do not exist in the repo.

Because its `allowed-tools` list includes `Bash`, it can verify that the documented install and test commands match what the repository actually runs rather than copying stale scripts from an older branch.

**Pick it** when standing up a new repository or replacing a drifted README that contradicts `package.json` or CI. **Skip it** if you need a deep contributor guide with local database seeding, IDE setup, and debugging traps—that belongs in `onboarding-guide-writer`, not stuffed into the top-level README.

## 3. openapi-doc-writer: keep HTTP contracts in sync with route handlers

Hand-written `openapi.yaml` files drift the week after launch: a handler starts returning `422` instead of `400`, a field becomes nullable, or an engineer copies an OpenAPI 3.0 `nullable: true` snippet that fails OpenAPI 3.1 JSON Schema validation (`type: ["string", "null"]`). [openapi-doc-writer](/skills/docs/openapi-doc-writer) treats route definitions, validation schemas, and error handlers as the source of truth, models shared payloads under `components/schemas` with `$ref`, writes realistic schema-valid examples, and finishes with `redocly lint` or `spectral lint`.

Because it omits an `allowed-tools` cap, review its shell actions when running on repositories with live database or deployment scripts nearby.

**Pick it** for REST and HTTP JSON services that drive generated SDKs, contract tests, or developer portals. **Skip it** for GraphQL APIs, internal gRPC/tRPC services, or message-queue contracts—OpenAPI models those poorly and produces a spec nobody maintains.

## 4. runbook-writer: write for a half-asleep engineer at 3 a.m.

Most incident runbooks fail under pressure because they read like architecture essays—three paragraphs of background before the first diagnostic query—or bundle four loosely related alerts into one sprawling doc. [runbook-writer](/skills/docs/runbook-writer) scopes each document to **one alert** and forces an operational order: confirm the symptom first, run the copy-pasteable mitigation that stops user pain, then diagnose root cause, escalate, roll back, and verify recovery.

Commands carry explicit environment tags, secret placeholders instead of real tokens, and visible approval boundaries before irreversible steps. Because it omits `Bash` from `allowed-tools`, drafting the runbook cannot accidentally trigger a restart or failover command.

**Pick it** immediately after an incident exposed an undocumented recovery path or when onboarding a service into on-call rotation. **Skip it** for routine dev tasks like local setup or release checklists; runbooks lose urgency when mixed with daytime how-tos.

## 5. onboarding-guide-writer: optimize for first merged PR, not `npm install`

Installing dependencies is rarely what stalls a new engineer's first week; undocumented VPN rules, missing `.env.local` keys, local port collisions, and unwritten PR conventions are. [onboarding-guide-writer](/skills/docs/onboarding-guide-writer) maps prerequisites, access requests, local setup, a brief architecture map, day-one commands, debugging entry points, and repo-specific traps—measuring completeness by whether a newcomer can ship a small verified change.

For the reverse workflow—understanding an unfamiliar repo yourself before editing—pair it with the [codebase onboarding skills roundup](/guides/skills/best-claude-skills-for-codebase-onboarding).

**Pick it** when senior engineers keep answering the same Slack setup questions for every hire. **Skip it** on solo repositories or tiny single-file packages where a crisp README already covers everything.

## 6. adr-writer: capture the constraints before everyone forgets them

Six months after choosing Postgres over ClickHouse or SSG over SSR, nobody remembers the latency budget, staffing limit, or license restriction that forced the call—so a new teammate proposes reversing it and re-learns the hard way. [adr-writer](/skills/docs/adr-writer) produces a numbered Michael Nygard Architecture Decision Record (Status, Context, Decision, Consequences split into positives and negatives) plus a Considered Alternatives section, reading the repo first to anchor constraints in real files and dependencies rather than retroactive rationalization.

See the [system design skills roundup](/guides/skills/best-claude-skills-for-system-design) for how ADRs slot alongside RFCs, diagrams, and threat models.

**Pick it** whenever a choice is expensive to reverse—data stores, auth models, wire formats, monorepo tooling, or deployment topology. **Skip it** for routine implementation choices you can refactor in an afternoon; flooding `docs/adr/` with minor decisions makes engineers stop reading the folder.

## 7. architecture-diagram-generator: draw the real system, not a whiteboard wish

Unverified AI diagrams invent clean three-tier boxes that omit the cron job writing straight to the primary table or the webhook proxy sitting in front of auth. [architecture-diagram-generator](/skills/docs/architecture-diagram-generator) starts by picking the single Mermaid diagram type that answers the question (container/component flowchart, sequence, ER, or state), then reads actual entry points, module boundaries, service calls, and schemas so every node and edge traces back to code.

It keeps diagrams in versioned Mermaid source right beside the code so diffs show up in pull requests instead of rotting as PNG exports in a wiki.

**Pick it** when onboarding engineers to a multi-service flow, documenting a tricky webhook/auth sequence, or auditing where data crosses trust boundaries. **Skip it** if you try to cram the entire company architecture into one diagram—split it into one diagram per question instead.

## A documentation workflow that stays honest

Do not install all seven and run them blindly on a Friday afternoon. Pick the **one** writer that matches your reader, then run `code-example-verifier` over what it produced:

- **New repo or open-source package:** `readme-generator` → `code-example-verifier`.
- **Production HTTP service:** `openapi-doc-writer` (linted with Redocly/Spectral) + `runbook-writer` for top paging alerts.
- **Major architectural shift:** `adr-writer` + one targeted `architecture-diagram-generator` view.

```bash
npx agentscamp add skills/readme-generator
npx agentscamp add skills/code-example-verifier
npx agentscamp add skills/openapi-doc-writer
```

Before accepting any generated doc diff, require a short audit trail from Claude: which files it read, which commands actually executed (with exit codes), which snippets passed, and which commands were skipped or blocked. That turns doc review from line-by-line skepticism into checking a concrete list of gaps.

## Primary standards and Anthropic's first-party skills

Anthropic maintains its own document-processing skills (PDF, DOCX, PPTX, XLSX workflows) in [anthropics/skills](https://github.com/anthropics/skills), which complement—rather than overlap with—the software-engineering docs covered here. For the underlying specifications these skills enforce, refer directly to the [OpenAPI Specification](https://spec.openapis.org/oas/latest.html), Michael Nygard's [Documenting Architecture Decisions](https://www.cognitect.com/blog/2011/11/15/documenting-architecture-decisions), and [Mermaid's syntax documentation](https://mermaid.js.org/intro/).

## Continue exploring

- [Add Docstrings](/commands/docs/add-docstrings) — Lightweight slash command (`Read, Grep, Glob, Edit`, ~1,175 tokens on invoke) to add or tighten docstrings for a single file or public symbol without rewriting surrounding prose.
- [The Best Claude Skills to Install in 2026](/guides/skills/best-claude-skills-2026) — Full catalog tour organized by engineering job.
- [How to Install Claude Skills](/guides/skills/how-to-install-claude-skills) — Project vs global install scopes, CLI vs manual copy, and team distribution.
