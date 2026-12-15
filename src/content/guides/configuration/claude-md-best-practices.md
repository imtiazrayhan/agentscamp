---
title: "CLAUDE.md Best Practices"
description: "Write a high-signal CLAUDE.md under 200 lines: exact commands, unwritten conventions, scope pitfalls, silent AGENTS.md shadowing, and a real repo skeleton."
author: "Imtiaz Rayhan"
date: 2026-06-03
updated: 2026-12-15
reviewed: 2026-12-15
color: "green"
topics: ["workflow-prompting"]
audience: ["developers"]
featured: false
related: ["guide:what-is-claude-code", "guide:context-engineering"]
summary: "CLAUDE.md loads into every Claude Code turn, so bloated files quietly degrade adherence and burn context. Keep root files well under 200 lines (~100 lines / ~2.4K tokens works cleanly in production), document only non-obvious commands, conventions, architecture, and gotchas, and watch the silent CLAUDE.local.md shadowing trap on AGENTS.md repos."
keyTakeaways:
  - "Apply one ruthless filter to every line: would a sharp engineer break something on day one despite reading the code? If ESLint, TypeScript, or the README already covers it, delete the line."
  - "Keep root files tight—Anthropic recommends under 200 lines, and real production repos stay crisp around ~90–120 lines (~2,400 tokens), well under cross-tool truncation caps (Devin 16 KiB, Codex 32 KiB)."
  - "Watch the silent shadowing trap: adding a personal CLAUDE.local.md inside an AGENTS.md-only repo stops Claude Code from loading AGENTS.md unless you add @AGENTS.md or switch Project instructions to claude-md-and-agents-md."
  - "CLAUDE.local.md does not follow you across git worktrees—import a home-directory note (@~/.claude/repo-notes.md) when working in parallel worktrees."
  - "Update CLAUDE.md in the same PR that changes a command or constraint, and run /doctor prompt-audit periodically to catch broken file references and contradictory rules."
faq:
  - q: "What is CLAUDE.md?"
    a: "A Markdown instruction file Claude Code loads automatically into context at session start. It acts as persistent project memory for facts the model cannot quickly infer from source files alone: exact build/test commands, unwritten conventions, a terse architecture map, and production landmines."
  - q: "What should I put in CLAUDE.md?"
    a: "Four high-leverage items: exact build/test/lint/validate commands with non-obvious flags; conventions your linter does not enforce; a 5–10 line architecture map showing module boundaries and data flow; and gotchas that have actually burned engineers before."
  - q: "How long should CLAUDE.md be?"
    a: "Under 200 lines—and ideally closer to 80–120 lines (~2,000–3,000 tokens). Because CLAUDE.md loads on every turn, a 600-line manual competes with your actual bug report for attention, and cross-agent instruction files silently truncate at 16 KiB (Devin) or 32 KiB (Codex)."
  - q: "Why did my AGENTS.md stop loading after I added CLAUDE.local.md?"
    a: "Claude Code v2.1.277+ reads AGENTS.md automatically only when no CLAUDE.md, .claude/CLAUDE.md, or CLAUDE.local.md exists in the directory or above it. Adding a personal CLAUDE.local.md satisfies that check and silently suppresses AGENTS.md—fix it by putting @AGENTS.md at the top or setting Project instructions to claude-md-and-agents-md in /config."
  - q: "Can I put secrets or internal tokens in CLAUDE.md?"
    a: "Never. It is committed to git and injected verbatim into model context on every turn. Document which environment variables or secrets manager paths the app expects, never real credentials."
---

`CLAUDE.md` is the highest-leverage file in a Claude Code repository—and the easiest one to ruin through good intentions. After six weeks of pasting every architecture note, style preference, and one-off bug workaround into the root file, teams end up with a 600-line handbook that Claude ignores half the time while paying a permanent token tax on every turn.

Treat `CLAUDE.md` like a one-page runbook for a strong senior engineer who just cloned the repo five minutes ago. They already know TypeScript, Git, and React. What they *don't* know is that `npm run build` runs content validation before Next.js compiles, that client components must never import `src/lib/content/index.ts` because it touches `fs`, or that `staging` auto-deploys on push. Everything that passes that test stays; everything else gets cut.

## Four things that earn their tokens

If you just joined an unfamiliar repository, the [codebase onboarding skills roundup](/guides/skills/best-claude-skills-for-codebase-onboarding) includes `agent-memory-designer`, which mines CI workflows and manifests to draft these four sections from evidence rather than guesses:

1. **Exact commands and non-obvious flags.** Claude runs build, typecheck, and test commands constantly; making it guess between `npm`, `pnpm`, watch mode, and single-run mode wastes turns on every task.
2. **Conventions no linter enforces.** Delete anything ESLint, Biome, or Prettier already catches—the tool config is the source of truth. Keep only semantic rules: "all dates stored in UTC ISO format," "client components import `registry.ts`, never `index.ts`," or "paid external links must carry `rel=\"sponsored\"`."
3. **A terse architecture map (5–10 lines).** Name the entry points and strict import boundaries so Claude opens two files instead of grepping forty.
4. **Landmines that already burned someone.** Frozen legacy folders, irreversible migration commands, auto-deploy branches, and files consumed by out-of-band cron jobs.

> [!NOTE]
> `CLAUDE.md` is not a one-time onboarding read—it enters context on **every turn** of the session. Every redundant paragraph competes with your actual diff for attention. See [Context Engineering](/guides/prompting/context-engineering) for why bloated instructions weaken rule following.

## How bloated files fail (and why ~100 lines is the sweet spot)

Anthropic recommends keeping each `CLAUDE.md` under **200 lines**. On AgentsCamp's own production Next.js repository (1,114 content files, Zod loaders, SSG build scripts, and a separate npm CLI package), our root instruction file sits at **94 lines (~9.5 KB / ~2,392 tokens)**—small enough to cover every command, directory boundary, and editorial guardrail without cluttering attention, and well under the hard silent truncation limits enforced if teammates also run Codex (`32 KiB`) or Devin (`16 KiB`).

| Failure symptom | What is actually going wrong | Concrete fix |
| --- | --- | --- |
| Root file passes 200 lines | You are writing wiki docs, not session orientation | Move path-specific rules into `.claude/rules/` or subdirectory `CLAUDE.md` files |
| Claude ignores a critical rule buried on line 380 | Attention dilution + cross-tool truncation | Cut generic advice ("write clean code"); move hard bans to the top in terse bullets |
| `AGENTS.md` suddenly stopped working for one dev | Adding `CLAUDE.local.md` silently shadowed `AGENTS.md` | Add `@AGENTS.md` at the top or set `/config` → **Project instructions** → `claude-md-and-agents-md` |
| Personal notes vanish in parallel worktrees | `CLAUDE.local.md` stays bound to one working tree | Move personal repo notes to `~/.claude/<repo>-notes.md` and import with `@~/.claude/...` |
| Claude keeps running old `jest` commands | File drifted from `package.json` | Update `CLAUDE.md` in the same PR and run `/doctor prompt-audit` |

## Choosing the right scope (and avoiding `AGENTS.md` shadowing)

Putting a rule in the wrong file either leaks machine-specific paths into git or breaks teammates' setups:

| Location | Scope | Belongs here |
| --- | --- | --- |
| `./CLAUDE.md` or `./.claude/CLAUDE.md` | Project, **committed & shared** | Repo commands, module boundaries, team conventions, production landmines |
| `./CLAUDE.local.md` | Project, **personal (gitignored)** | Local ports, machine-specific debug paths, scratch workflow notes |
| `~/.claude/CLAUDE.md` | **Every** repo on your machine | Your personal habits (concise diffs, preferred git checks) |
| `./packages/api/CLAUDE.md` | **Subdirectory on-demand** | Package-specific commands in a monorepo—loads only when Claude touches that tree |
| `./.claude/rules/*.md` | **Path-scoped rules** | File-type or folder-specific constraints (e.g., migrations, SQL, UI components) |

If your team also runs Cursor, Codex, or GitHub Copilot, read [AGENTS.md vs CLAUDE.md vs Cursor rules](/guides/configuration/agents-md-vs-claude-md-vs-cursor-rules) and the [CLAUDE.md glossary entry](/glossary/claude-md). Watch one non-obvious Claude Code (`v2.1.277+`) behavior: Claude Code loads `AGENTS.md` automatically **only when no `CLAUDE.md`, `.claude/CLAUDE.md`, or `CLAUDE.local.md` exists** in the working directory or any parent folder. Creating a personal `CLAUDE.local.md` inside an `AGENTS.md`-only repo silently turns off `AGENTS.md` for your machine unless you explicitly add `@AGENTS.md` or switch `/config` to `claude-md-and-agents-md`.

Also note that `CLAUDE.local.md` is not copied when you spin up parallel worktrees (`git worktree add`). If you live in worktrees, keep personal notes in `@~/.claude/my-project-notes.md` instead. When syncing rules across Claude Code, Codex, and Cursor, keep one source of truth and convert with [instruction-file-migrator](/skills/workflow/instruction-file-migrator) or [/convert-rules](/commands/workflow/convert-rules).

## Cut these five things on sight

- **Framework tutorials and generic virtues.** Claude already knows React hooks, REST semantics, and "write maintainable code." Generic filler dilutes the rules that actually matter.
- **Credentials and private URLs.** Anything in `CLAUDE.md` sits in git and travels verbatim in every prompt. Name the env-var loader (`.env.local`, Vault), never the token.
- **Linter rules.** If ESLint or `tsc` already rejects unused imports or implicit `any`, don't duplicate it in Markdown where it will drift.
- **Full schemas and type dumps.** Point Claude at `src/lib/content/schemas.ts` instead of pasting 200 lines of Zod definitions into startup context.
- **Sprint-level churn.** Open ticket lists, temporary flags, and "this week's priority" rot within days.

## Keeping `CLAUDE.md` honest over time

A wrong command in `CLAUDE.md` is actively worse than no file at all—Claude will obey the stale instruction faithfully until you interrupt it. Three lightweight habits prevent rot:
1. **Treat it like code in PR review:** Any pull request that renames a script, changes a data boundary, or introduces a new deploy rule updates `CLAUDE.md` in the same diff.
2. **Bootstrap with `/init`, then prune immediately:** `/init` scans the repo for a solid draft, but always trim generic boilerplate before committing.
3. **Run `/doctor prompt-audit` monthly:** It flags dead file paths, removed commands, and contradictory instructions across your `CLAUDE.md`, `.claude/rules/`, and skills—proposing surgical edits without mutating files automatically.

## A real production-grade skeleton (~45 lines)

Notice how much operational safety fits in under 50 lines—no generic advice, no pasted schemas, every line directly actionable:

```markdown
# Web Content & Docs Platform

Next.js 16 App Router (pure SSG — PPR/Cache Components intentionally off), TypeScript, Tailwind CSS v4, Zod-validated Markdown content.

## Commands
- `npm run dev` — local dev server on :3001
- `npm run validate` — Zod frontmatter + internal link checks (must exit 0 with 0 warnings)
- `npm run build` — runs `prebuild` (validate + search index), `next build`, and external-link check
- `npm run lint` — ESLint flat config (root tsconfig/eslint exclude `cli/`)

## Architecture & Import Boundaries
- `src/lib/content/schemas.ts` — Zod frontmatter schemas (single source of truth; TS types derive via `z.infer`)
- `src/lib/content/index.ts` — **server-only** (`fs` access); NEVER import from Client Components
- `src/lib/content/registry.ts` + `paths.ts` — client-safe metadata and URL constructors
- `cli/` — standalone npm package with its own `tsconfig.json` and esbuild pipeline

## Non-Linter Conventions
- Never include years (e.g., `-2026`) in new evergreen URL slugs; years belong in titles/metadata only
- All paid outbound placement links must carry `rel="sponsored"` with no visible badge
- Stage git commits by explicit path; never run `git add .`

## Gotchas
- `public/search-index.json` regenerates during `npm run build`; commit it alongside content diffs
- `docs/` and local refresh scripts are gitignored internal files — never force-add them
- `cli/content/` is bundled at publish time via `prepublishOnly`; never commit generated bundles
```

That skeleton gives Claude every command, import boundary, convention, and landmine it cannot safely guess in thirty seconds—at under 400 tokens per turn. If your `CLAUDE.md` stays that sharp, every session starts faster; if it bloats past 200 lines into prose documentation, split it into `.claude/rules/` or cut it back to the load-bearing facts.
