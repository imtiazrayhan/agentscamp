---
title: "The Best Claude Skills to Install in 2027"
description: "A 2027 skills-only tour of the AgentsCamp library — the Claude Code skills that earn a slot, plus MCP server Skills GA and Agent Plugins 1.1 portability."
author: "Imtiaz Rayhan"
date: 2026-07-18
updated: 2026-12-30
reviewed: 2026-12-30
color: "green"
topics: ["workflow-prompting"]
tags: ["skills", "claude-code", "best-of", "starter-kit", "workflow"]
featured: false
seoTitle: "Best Claude Skills in 2027: The Ones Worth Installing"
seoDescription: "The best Claude Code skills in 2027 by job: git, testing, databases, security, LLM work — plus Jan 2027 MCP server Skills rollout and Agent Plugins 1.1."
summary: "The skills that earn a permanent slot encode one recurring procedure: conventional-commits and pr-description for git, migration-writer for databases, secret-scanner and mcp-config-auditor for security, memory-leak-hunter for performance, and hook-writer for Claude Code itself. Install for friction you have — each is one SKILL.md away."
keyTakeaways:
  - "A skill earns its slot through repetition: if you keep re-typing the same multi-step instructions, that procedure belongs in a SKILL.md that loads itself when the task matches."
  - "Daily-driver tier: conventional-commits, pr-description, and branch-rebaser automate the git loop; test-scaffolder and coverage-gap-finder do the same for testing."
  - "Specialist tier pays off in the moment of need: deadlock-diagnoser, memory-leak-hunter, and flamegraph-analyzer are rarely invoked but save hours when they are."
  - "Skills that extend and audit Claude Code itself — hook-writer, claude-settings-auditor, mcp-config-auditor, plugin-scaffolder — are mandatory ahead of January 21, 2027, when MCP server Skills turn on by default for Claude Team and Enterprise."
  - "Agent Plugins 1.1 (December 16, 2026) added portable hooks.json across five non-Claude clients (Codex, Copilot, Antigravity, Grok Build, Kiro) alongside SKILL.md across 14 clients — Claude Code still uses its own plugin and hooks manifest."
  - "Skills sit dormant until triggered, so twenty installed skills cost a few dozen tokens each at session start — curation matters less for context than for trigger clarity."
faq:
  - q: "What is the best way to install these skills in 2027?"
    a: "Each library page has the full SKILL.md with a copy button and install path — personal skills go in ~/.claude/skills/<name>/SKILL.md, project skills in .claude/skills/. Or install from the terminal: npx agentscamp add skills/<slug> drops the file in place, and npx agentscamp picks interactively."
  - q: "How many Claude skills should I install?"
    a: "More than you'd think is fine — unlike subagents, skills are cheap at rest. Only each skill's name and description load at session start; the body loads when a task matches. The real limit is trigger clarity: two skills with overlapping descriptions will misfire, so prefer distinct jobs over near-duplicates."
  - q: "Do these skills work outside Claude Code?"
    a: "The SKILL.md format is portable: the same folder-plus-frontmatter shape works in Claude Code, on claude.ai as a ZIP upload under Customize > Skills, on the Claude API via /v1/skills, through MCP servers (promoted to GA in December 2026 and default-on for Claude Team/Enterprise on January 21, 2027), and across all 14 compatible Agent Plugins 1.1 clients. Note that Agent Plugins 1.1 portable hooks.json (launched December 16, 2026) covers five non-Claude clients (Codex, Copilot, Antigravity, Grok Build, Kiro) while Claude Code keeps its own plugin and hooks layout — and skills that run shell commands still need editing for claude.ai or API-only sandboxes."
  - q: "What's the difference between a skill and a subagent?"
    a: "A skill is a procedure loaded into the current conversation — same context, same permissions, just added instructions. A subagent is a separate context window with its own system prompt and tool policy. Encode how-to knowledge as skills; delegate isolated jobs to agents."
related: ["guide:what-are-claude-skills", "guide:how-to-install-claude-skills", "guide:best-claude-code-agents-skills", "guide:writing-your-first-skill", "skill:conventional-commits", "skill:hook-writer", "skill:secret-scanner", "skill:migration-writer", "news:2026-12-17-agent-plugins-1-1-portable-hooks"]
audience: ["developers"]
sources:
  - title: "Extend Claude with skills"
    url: "https://code.claude.com/docs/en/skills"
    publisher: "Anthropic"
  - title: "Skills from MCP servers are generally available"
    url: "https://claude.com/changelog/skills-from-mcp-servers-are-generally-available"
    publisher: "Anthropic"
  - title: "anthropics/skills (official skills repository)"
    url: "https://github.com/anthropics/skills"
    publisher: "Anthropic"
  - title: "Agent Skills Specification"
    url: "https://agentskills.io/specification"
    publisher: "Agent Skills"
  - title: "Agent Plugins Specification"
    url: "https://agent-plugins.org/specification"
    publisher: "Agent Plugins"
  - title: "Agent Skills best practices"
    url: "https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices"
    publisher: "Anthropic"
  - title: "Claude Code hooks reference"
    url: "https://code.claude.com/docs/en/hooks"
    publisher: "Anthropic"
---

This is the 2027 skills-only companion to our mixed [starter kit of agents, skills, and commands](/guides/getting-started/best-claude-code-agents-skills). Everything here is a `SKILL.md` from the AgentsCamp library: a procedure that sits dormant until your task matches its description, then loads and runs like a checklist Claude actually follows. New to the format? Start with [What Are Claude Skills?](/guides/skills/what-are-claude-skills)

What earns a slot on this list: the skill encodes a *procedure* (not trivia the model already knows), the job recurs, and getting it wrong by hand is expensive. Here's the list, by the job each one does — plus the December 2026 and January 2027 distribution changes (MCP server Skills GA and Agent Plugins 1.1) that affect how teams ship and audit them.

Disclosure: every skill named here comes from AgentsCamp's open-source `SKILL.md` library (`npx agentscamp add`), authored for [Anthropic's Claude Code skills format](https://code.claude.com/docs/en/skills) and the portable [Agent Skills specification](https://agentskills.io/specification). If you also want first-party templates maintained by Anthropic, start with the official [anthropics/skills repository](https://github.com/anthropics/skills).

## The git loop (install these first)

The highest-frequency wins, because you commit more often than you do anything else:

- **[conventional-commits](/skills/git/conventional-commits)** — reads staged changes and writes a correct Conventional Commits message. The gateway skill: one job, fires on "commit this," never needs babysitting.
- **[pr-description](/skills/git/pr-description)** — turns a branch diff into a PR description reviewers actually read.
- **[branch-rebaser](/skills/git/branch-rebaser)** — rebases onto main and walks each conflict by understanding both sides instead of clobbering one.
- **[commit-splitter](/skills/git/commit-splitter)** — splits a mixed working tree into atomic commits that each build and pass tests.
- **[git-blame-investigator](/skills/git/git-blame-investigator)** — reconstructs *why* a line exists from history before you delete it. Cheap insurance against re-introducing the bug the line was fixing.

The [full Git list](/guides/skills/best-claude-skills-for-git) adds the undo, conflict-resolution, branch-cleanup, and changelog picks.

## Testing and review

- **[test-scaffolder](/skills/testing/test-scaffolder)** — scaffolds test files that match your project's framework and conventions instead of a generic template.
- **[coverage-gap-finder](/skills/testing/coverage-gap-finder)** — runs your coverage tool and names the highest-value untested paths, not just the percentage.
- **[mutation-test-runner](/skills/testing/mutation-test-runner)** — answers the question coverage can't: would the suite actually *catch* a bug?
- **[integration-test-designer](/skills/testing/integration-test-designer)** — designs tests against real collaborators at a deliberate seam, for the bugs that slip past mocked-everything unit suites.

When a test is already failing, the [debugging list](/guides/skills/best-claude-skills-for-debugging) picks up where these leave off; to restructure the code under test safely, see the [refactoring list](/guides/skills/best-claude-skills-for-refactoring).

## Databases and SQL

The specialist tier: rarely triggered, disproportionately valuable when they are.

- **[migration-writer](/skills/database/migration-writer)** — expand-contract migrations that stay reversible and never lock a live table. The single most "I should not free-hand this" job in the list.
- **[query-plan-analyzer](/skills/database/query-plan-analyzer)** — reads `EXPLAIN` output and turns it into a concrete fix.
- **[postgres-index-strategist](/skills/database/postgres-index-strategist)** — picks the right index type for the query shape instead of defaulting to btree-everything.
- **[deadlock-diagnoser](/skills/database/deadlock-diagnoser)** — reconstructs the lock cycle from the engine's own deadlock report and fixes the ordering.

## Performance

- **[memory-leak-hunter](/skills/performance/memory-leak-hunter)** — heap-snapshot diffing to name the growing object and cut its retention path.
- **[flamegraph-analyzer](/skills/performance/flamegraph-analyzer)** — reads a CPU profile correctly (width is time, depth isn't) and fixes the widest leaf.
- **[web-vitals-optimizer](/skills/performance/web-vitals-optimizer)** — treats field data at p75 as truth and applies one targeted fix per metric.
- **[bundle-analyzer](/skills/performance/bundle-analyzer)** — ranks the JS bundle's biggest size wins instead of guessing.

## Security

- **[secret-scanner](/skills/security/secret-scanner)** — scans for committed keys and tokens before they reach a public remote. Pair it with a pre-push [hook](/guides/configuration/claude-code-hooks).
- **[dependency-audit](/skills/security/dependency-audit)** — turns noisy scanner output into a triaged, prioritized upgrade plan.
- **[threat-model-builder](/skills/security/threat-model-builder)** — builds a STRIDE model from the actual architecture, not a template.
- **[mcp-config-auditor](/skills/security/mcp-config-auditor)** — reads every MCP config a machine loads and flags unpinned packages, inline secrets, wide filesystem roots, and tool descriptions (or server-served skills) that instruct the model.

## LLM and RAG work

If you build AI features, these encode the eval-first discipline that separates working pipelines from demos:

- **[prompt-optimizer](/skills/workflow/prompt-optimizer)** — diagnoses *why* a prompt underperforms before rewriting it, and tells you what to measure.
- **[llm-eval-suite-scaffolder](/skills/data/llm-eval-suite-scaffolder)** — stands up a real eval suite (dataset, metrics, baseline, CI gate) for a feature that has none.
- **[chunking-strategy-optimizer](/skills/data/chunking-strategy-optimizer)** — sweeps chunk configurations against a fixed eval set instead of guessing at 512-with-overlap.
- **[hallucination-evaluator](/skills/data/hallucination-evaluator)** — decomposes answers into atomic claims and checks each for grounding.

The eval-specific picks, including the regression harness and the calibrated judge, are compared in [8 Best Claude Skills for LLM Evals](/guides/skills/best-claude-skills-for-llm-evals), and the prompt-side tooling in [9 Best Claude Skills for Prompt Engineering](/guides/skills/best-claude-skills-for-prompt-engineering).

Building retrieval specifically? The [RAG list](/guides/skills/best-claude-skills-for-rag) covers the pipeline end to end, from scaffolding and chunking to embeddings, reranking, and grounding checks.

## Skills that extend Claude Code itself

The compounding tier — each one makes every future session better:

- **[hook-writer](/skills/workflow/hook-writer)** — turns "always format after edits" into an enforced hook with the right event, matcher, and exit-code plumbing.
- **[claude-settings-auditor](/skills/workflow/claude-settings-auditor)** — audits every settings layer before you trust a new repo's checked-in config.
- **[plugin-scaffolder](/skills/workflow/plugin-scaffolder)** — packages your accumulated skills, agents, and commands into one installable plugin for the team.
- **[agent-memory-designer](/skills/workflow/agent-memory-designer)** — writes a CLAUDE.md from the repo's real commands and gotchas, sized to stay in context.
- **[instruction-file-migrator](/skills/workflow/instruction-file-migrator)** — converts CLAUDE.md, AGENTS.md, Cursor rules, and Copilot instructions into each other without losing path scoping.

> [!TIP]
> Install in one command: `npx agentscamp add skills/conventional-commits` (project scope) or add `-g` for `~/.claude/`. Running bare `npx agentscamp` opens an interactive picker across the whole library.

## Skills distribution entering 2027: MCP server Skills and Agent Plugins 1.1

Two December 2026 changes reshape how skills reach developer machines in 2027:

- **MCP server Skills GA (Team/Enterprise default-on January 21, 2027):** Anthropic promoted [Skills from MCP servers to GA](https://claude.com/changelog/skills-from-mcp-servers-are-generally-available) in December 2026, and announced that Team and Enterprise workspaces will switch MCP server Skills **on by default on January 21, 2027** (alongside provisional `mcp[skills]` server/client support with SHA-256 verification in [MCP Python SDK 2.4.0](/news/2026-12-19-mcp-python-sdk-2-4-oauth-client-skills)). That lowers friction for sharing internal team workflows, but it also widens your prompt-injection surface: audit every connected MCP server with [mcp-config-auditor](/skills/security/mcp-config-auditor) and [claude-settings-auditor](/skills/workflow/claude-settings-auditor) before January 21.
- **Agent Plugins 1.1 portable hooks (December 16, 2026):** The vendor-neutral [Agent Plugins 1.1](/news/2026-12-17-agent-plugins-1-1-portable-hooks) specification expanded to **14 compatible clients** loading `skills/*/SKILL.md` and `mcp.json`, and added a portable root `hooks.json` (`SessionStart`, `UserPromptSubmit`, `PreToolUse`, `PostToolUse`, `Stop`) across **five clients** — ChatGPT and Codex, GitHub Copilot, Google Antigravity, Grok Build (Cursor), and Kiro — as Google DeepMind joined the Technical Steering Committee. Because Anthropic is not on the steering committee and Claude Code is not in the 14-client list, `SKILL.md` files port cleanly across tools, while executable hooks and plugin manifests still have to be maintained separately for Claude Code.

## How to choose from the other 138

This page names 30 skills. The full library is in the [Claude skills catalog](/skills): **168 skills across 17 categories** as of December 2026, including analytics, design, marketing, product, and sales categories this developer-focused list does not cover. The selection rule that holds up: install for friction you've felt twice, and check the new skill's description doesn't overlap one you already have. Overlapping descriptions are the main failure mode — Claude routes by description, and two skills claiming the same job means the wrong one fires half the time. When you outgrow the library versions, [edit them](/guides/skills/claude-code-skills-best-practices) — they're plain Markdown, and the frontmatter `description` is the tuning knob.

## Official Anthropic skills and format references

AgentsCamp's library is one source of `SKILL.md` files alongside Anthropic's own catalog. Before writing or modifying your own skills, check [Anthropic's Claude Code skills documentation](https://code.claude.com/docs/en/skills), the [Agent Skills authoring best practices](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices), the portable [Agent Skills specification](https://agentskills.io/specification), the [Agent Plugins 1.1 specification](https://agent-plugins.org/specification), and Anthropic's reference examples in [github.com/anthropics/skills](https://github.com/anthropics/skills).

## Continue exploring

- [Dev Container Designer](/skills/workflow/devcontainer-designer) — Design a reproducible Dev Container or Docker environment pinned to the repo's real stack, services, and dependency caching.
- [8 Best Claude Skills for Database Work](/guides/skills/best-claude-skills-for-database-work) — Compare Claude skills for safe migrations, data backfills, indexes, query plans, pooling, deadlocks, vector search, and SQL tuning.
- [7 Best Claude Skills for Documentation](/guides/skills/best-claude-skills-for-documentation) — Use Claude skills to verify code examples and create accurate READMEs, API docs, runbooks, onboarding guides, ADRs, and diagrams.
- [9 Best Claude Skills for Software Testing](/guides/skills/best-claude-skills-for-testing) — Compare Claude skills for regression, unit, integration, contract, property, mutation, prompt, and test-data workflows.
- [9 Best Claude Skills for Product Managers](/guides/skills/best-claude-skills-for-product-managers) — Compare Claude skills for PRDs, MVP scope cuts, competitor teardowns, interview synthesis, feedback codebooks, survey tests, scorecards, and investor updates.
- [9 Best Claude Skills for SEO (and AI Search)](/guides/skills/best-claude-skills-for-seo) — Compare Claude skills for technical audits, JSON-LD, answer-engine readiness, llms.txt, briefs, and Core Web Vitals.
