---
title: "Best MCP Servers for Databases: Postgres, Supabase, Neon & More (2027)"
description: "Supabase MCP (v0.23), Postgres MCP Pro, Neon MCP, Dolt/Doltgres, Turso/AgentFS, PlanetScale, and Tiger MCP compared for 2027 on safety, branching & tokens."
seoTitle: "Best MCP Servers for Databases: Postgres, Supabase & Neon (2027)"
seoDescription: "Best database MCP servers in 2027: Supabase v0.23, Postgres MCP Pro, Neon, Dolt/Doltgres, Turso, PlanetScale & Tiger MCP—plus late-Dec 2026 CVE patches."
author: "Imtiaz Rayhan"
date: "2026-12-14"
updated: "2026-12-31"
reviewed: "2026-12-31"
color: "green"
depth: standard
topics: ["mcp", "data-ml", "devops-infra"]
audience: ["developers", "devops", "analysts", "ai-engineers"]
tags: ["mcp", "databases", "postgres", "supabase", "comparison", "best-of"]
featured: false
keywords: ["best mcp servers for databases", "database mcp servers 2027", "postgres mcp server", "supabase mcp vs neon mcp", "database mcp servers 2026", "read only database mcp"]
summary: "Updated Dec 31, 2026 for 2027: Never give an AI agent unrestricted production SQL writes. Postgres MCP Pro replaces the archived reference server; Supabase MCP v0.23.0 fixed a subquery UPDATE bypass and rejects ignored --http flags (trim 7,143 tokens via ?features=); MongoDB MCP HTTP users need 3.6.0 (CVE-2026-159017); Neon, Dolt/Doltgres, Turso, PlanetScale & Tiger add branch safety."
keyTakeaways:
  - "Stop installing @modelcontextprotocol/server-postgres — Anthropic archived the reference Postgres MCP server. Use Postgres MCP Pro (crystaldba/postgres-mcp) for any standard PostgreSQL instance."
  - "Patch late-December 2026 database MCP advisories before 2027 deploys: upgrade @supabase/mcp-server-supabase to v0.23.0 (fixes subquery UPDATE confirmation bypass and exits 1 if --http scripts pass CLI flags instead of URL params), and upgrade multi-user HTTP mongodb-mcp-server to 3.6.0 for CVE-2026-159017 cross-session export leaks."
  - "Enforce read-only boundaries at the server URL, flag, and database-role level simultaneously: Supabase ?read_only=true, Neon ?readonly=true, Postgres MCP Pro --access-mode=restricted, and Tiger MCP read_only=prod — always backed by a least-privilege SQL role."
  - "Database MCP servers can blow your context window if mounted unscoped: Supabase MCP (v0.19.0 in our Dec 2026 benchmark) measured 7,143 o200k tokens (36 tools), and Neon exposes 143 tools unless filtered with ?category=."
  - "Use branching database MCPs (Neon two-step migrations, Dolt/Doltgres 3-way merges, Turso/AgentFS, Tiger forks) so agents test DDL and backfills on isolated clones rather than shared staging or production."
  - "When your backend loop also touches serverless data or billing, pair database MCPs with Cloudflare MCP (D1/KV/R2 in ~1,000 tokens via Code Mode) and Stripe MCP (migrate off non-agent API keys before Jan 11, 2027)."
faq:
  - q: "What replaced the official @modelcontextprotocol/server-postgres package?"
    a: "The original reference Postgres server was archived in 2025. Postgres MCP Pro (crystaldba/postgres-mcp, MIT) is the active community successor, adding restricted read-only mode, EXPLAIN plans with hypopg hypothetical indexes, pg_stat_statements top-query analysis, workload index advisors, and PgHero-style health checks."
  - q: "Is it safe to connect an MCP server to a production database?"
    a: "Only in strict read-only mode backed by a least-privilege database user (no write privileges, no access to raw PII/secret tables, and statement timeouts). Even then, prefer connecting coding agents to a copy-on-write branch (Neon, TigerData) or local dev replica rather than production."
  - q: "Why does Supabase MCP consume so many context tokens, and how do I fix it?"
    a: "An unscoped Supabase MCP connection loads 36 tools totaling 7,143 o200k tokens in our live benchmark (create_notebook alone takes 1,263 tokens). Append ?project_ref=<ref>&read_only=true&features=database,debugging,docs to the hosted URL so only the tool groups you need are loaded."
  - q: "Which database MCP server supports safe agent-driven schema migrations?"
    a: "Neon MCP provides two-step prepare_database_migration and complete_database_migration tools that test DDL on an isolated copy-on-write branch first. Supabase MCP exposes tracked apply_migration with elicitation confirmations, Dolt/Doltgres MCP supports Git-style commits and three-way SQL merges, and pgroll handles zero-downtime live Postgres rollouts."
  - q: "Do Supabase, Neon, or Postgres MCP servers enforce row-level security?"
    a: "Database-side permissions determine what the server can see. Restricted mode on Postgres MCP Pro blocks writes, not sensitive reads — so always issue a dedicated read-only SQL role limited to specific schemas/tables rather than passing a superuser connection string."
sources:
  - title: "Supabase MCP Documentation"
    url: "https://supabase.com/mcp"
    publisher: "Supabase"
  - title: "Postgres MCP Pro Repository"
    url: "https://github.com/crystaldba/postgres-mcp"
    publisher: "Crystal DBA"
  - title: "Neon MCP Server Documentation"
    url: "https://neon.com/docs/ai/neon-mcp-server"
    publisher: "Neon"
  - title: "Dolt & Doltgres 1.0 Release"
    url: "https://www.dolthub.com/blog/2026-08-06-doltgres-1-0/"
    publisher: "DoltHub"
  - title: "Turso Branching & MCP Documentation"
    url: "https://docs.turso.tech/features/branching"
    publisher: "Turso"
  - title: "PlanetScale Postgres vs Vitess"
    url: "https://planetscale.com/docs/postgres-vs-vitess"
    publisher: "PlanetScale"
  - title: "TigerData Service Forking & Tiger MCP"
    url: "https://www.tigerdata.com/docs/deploy/tiger-cloud/tiger-cloud-aws/service-management/fork-services"
    publisher: "TigerData"
  - title: "Stripe MCP Documentation"
    url: "https://docs.stripe.com/mcp"
    publisher: "Stripe"
related: ["guide:best-mcp-servers-2026", "guide:best-branching-databases-for-ai-agents-2026", "guide:zero-downtime-postgres-migrations", "guide:postgres-indexing-at-scale", "guide:text-to-sql-with-claude", "guide:best-claude-skills-for-database-work", "guide:mcp-server-token-overhead-benchmark", "guide:claude-code-mcp-setup", "guide:govern-mcp-servers", "glossary:model-context-protocol", "tool:supabase-mcp", "tool:postgres-mcp", "tool:stripe-mcp", "tool:cloudflare-mcp", "tool:pgroll", "tool:zep"]
---

Connecting a database to [Claude Code](/tools/claude-code) or [Cursor](/tools/cursor) over [Model Context Protocol (MCP)](/glossary/model-context-protocol) eliminates the slowest copy-paste loop in backend engineering: inspecting real schemas, running `EXPLAIN ANALYZE`, diagnosing slow queries, generating typed models, and verifying migrations against real tables.

It is also the **highest-blast-radius** MCP category. One unscoped connection string turns a hallucinated `DROP`, unindexed backfill, or PII dump into an incident — and unscoped database MCPs are among the heaviest schema-token hogs in the entire ecosystem. The picks below are evaluated on **safety gates first** (URL/flag read-only modes, branch isolation, human confirmations), then **query/DBA depth** and **token footprint**.

## Quick comparison

| Server | Engine / Stack | Status & license | Transport & safety scoping | Standout capabilities | Caveats / token cost |
| --- | --- | --- | --- | --- | --- |
| [Postgres MCP Pro](/tools/postgres-mcp) | Any PostgreSQL | Active, MIT (`crystaldba/postgres-mcp`) | Local stdio (`uvx`) or Docker; `--access-mode=restricted` | 9 DBA tools: `explain_query` + `hypopg`, `get_top_queries`, index advisors, health checks | Restricted mode blocks writes, not reads — still use a least-privilege SQL role |
| [Supabase MCP](/tools/supabase-mcp) | Supabase (Postgres + Auth + Edge) | Official GA, Apache-2.0 (`v0.23.0`) | Hosted HTTP + OAuth; `?project_ref=&read_only=true&features=` | SQL, `apply_migration`, `query_logs`, `get_advisors`, TS types, subquery `UPDATE` confirmation | **7,143 `o200k` tokens unscoped** (`v0.19.0` benchmark) — always pass `&features=` |
| Neon MCP | Neon Serverless Postgres | Official GA, MIT (`neondatabase/mcp-server-neon`) | Hosted HTTP (`mcp.neon.tech/mcp`); `?readonly=true&projectId=&roleName=&category=&secrets=none` | Instant CoW branches, two-step `prepare_database_migration` / `complete_database_migration` | 143 tools unfiltered; Neon recommends dev/test use only |
| Dolt / Doltgres MCP | MySQL (Dolt 2.0) & Postgres (Doltgres 1.0) | Official GA, Apache-2.0 (`dolthub/dolt-mcp`) | Local stdio (`--dolt`, `--doltgres`, `--doltlite`) | 40+ tools, commit hashes, **true 3-way schema + cell-level data merges** | Doltgres 1.0 ~2.7x slower than vanilla PG and lacks RLS/materialized views |
| Turso & AgentFS MCP | libSQL / SQLite | Official hosted + beta local (`agentfs`) | Hosted HTTP (`mcp.turso.ai/mcp`, OAuth 2.1) + `agentfs serve mcp` | Per-agent DB clones, separated read/write/delete/DDL tools, POSIX CoW file overlay | No auto-TTL on cloud branches; AgentFS (`v0.6.4`) remains beta |
| PlanetScale MCP | Vitess (MySQL) & PlanetScale Postgres | Official hosted | Hosted HTTP (`mcp.pscale.dev/mcp/planetscale`) + insights-only endpoint | 38 tools, org query caps, short-lived creds, Vitess Deploy Requests | Intentionally blocks branch create/delete; PG branches lack Deploy Requests |
| Tiger MCP (TigerData) | PostgreSQL + TimescaleDB + `pgvectorscale` | Official CLI + MCP | Local `tiger-cli` + Tiger MCP (`read_only=prod`) | Fork prod to dev while blocking prod writes; fail-closed destructive gates | CoW forks apply to Free services; Standard uses backup+WAL replay |
| [Cloudflare MCP](/tools/cloudflare-mcp) *(backend)* | Cloudflare D1 (SQLite), KV, R2, Workers | Official GA, Apache-2.0 | Hosted HTTP + OAuth (`mcp.cloudflare.com/mcp`) | **Code Mode:** 2,500+ Cloudflare API endpoints in **~1,000 tokens** | Narrow OAuth scopes — `execute` can mutate/delete live resources |
| [Stripe MCP](/tools/stripe-mcp) *(billing)* | Stripe payments & analytics | Official public preview, MIT companion | Hosted HTTP (`mcp.stripe.com`, OAuth / Agent keys) | 4 dynamic tools over 150+ methods + `stripe_analytics` SQL + Human Confirmation | Non-agent API keys stop working Jan 11, 2027; local `@stripe/mcp` deprecated |

## Pick by workflow

- **Self-hosted Postgres, RDS, Cloud SQL, or Neon query tuning:** [Postgres MCP Pro](/tools/postgres-mcp) with `--access-mode=restricted` and a read-only SQL role.
- **Full-stack Supabase app (Postgres + RLS + Edge Functions + logs):** [Supabase MCP](/tools/supabase-mcp) scoped tightly with `?project_ref=`, `&read_only=true`, and `&features=database,debugging,docs`.
- **Autonomous coding agents testing migrations on real data:** **Neon MCP** (sub-second copy-on-write Postgres branches + two-step migrations) or **Tiger MCP** (`read_only=prod` fail-closed forks).
- **Multi-agent data curation that must merge row changes back into main:** **Dolt / Doltgres MCP** (the only SQL engines with true three-way row and schema merges).
- **Per-agent lightweight SQLite state:** **Turso MCP** / **AgentFS**.
- **Edge data (D1/KV/R2) or billing/revenue SQL alongside your DB:** Pair with [Cloudflare MCP](/tools/cloudflare-mcp) and [Stripe MCP](/tools/stripe-mcp).

---

## Core PostgreSQL and full-stack database servers

### Postgres MCP Pro: best for standard PostgreSQL and query tuning

[Postgres MCP Pro](/tools/postgres-mcp) (`crystaldba/postgres-mcp`, MIT) is the real replacement for Anthropic's archived reference Postgres server. Rather than stopping at bare `SELECT` queries, its 9 deterministic DBA tools expose `explain_query` with **`hypopg` hypothetical indexes** (test whether an index fixes a slow plan without building it), `get_top_queries` via `pg_stat_statements`, workload-level index advisors, and PgHero-adapted `analyze_db_health`.

```bash
claude mcp add postgres \
  -e DATABASE_URI="postgresql://readonly_agent:$PG_RO_PASS@host:5432/appdb" \
  -- uvx postgres-mcp --access-mode=restricted
```

**Trade-offs and caveats:** `--access-mode=restricted` blocks SQL writes, **not sensitive reads** — always connect with a dedicated Postgres role granted `SELECT` only on safe schemas (pair with our [Postgres indexing guide](/guides/database/postgres-indexing-at-scale)). The last tagged PyPI release (`0.3.0`) dates to May 2025 though commits continue; shared HTTP mode still uses legacy SSE rather than Streamable HTTP.

### Supabase MCP: best for full-stack Supabase projects

[Supabase MCP](/tools/supabase-mcp) (Apache-2.0, **`v0.23.0`** as of December 23, 2026) gives coding agents full visibility into SQL, tracked migrations (`apply_migration`), Postgres/Edge logs (`query_logs`), security and performance advisors (`get_advisors`), and TypeScript type generation (`generate_typescript_types`), with MCP elicitation confirmations before destructive SQL or billing actions.

```bash
# Scoped project connection: read-only + minimal feature groups
claude mcp add --scope project --transport http supabase \
  "https://mcp.supabase.com/mcp?project_ref=YOUR_PROJECT_REF&read_only=true&features=database,debugging,docs"
```

**Trade-offs and caveats:** Upgrade self-hosted/local `@supabase/mcp-server-supabase` installs to **`v0.23.0+`** — it patches a subquery `UPDATE` confirmation bypass (`#747`) and now **exits with code `1`** if `--http` scripts pass `--read-only` or `--project-ref` CLI flags instead of URL parameters (`#772`). In our December 2026 [token overhead benchmark](/guides/mcp/mcp-server-token-overhead-benchmark), an unscoped Supabase MCP connection (`v0.19.0`) was the **heaviest server tested at 7,143 `o200k` tokens** across 36 tools (`create_notebook` alone consumed 1,263 tokens). Always pass `&features=` and `&project_ref=` to cut schema bloat and prevent cross-project mistakes. Local CLI endpoints (`localhost:54321/mcp`) expose fewer tools and skip OAuth 2.1. Compare peers on [Supabase MCP alternatives](/tools/supabase-mcp/alternatives).

---

## Branching and agent-safe database servers

For deeper architectural trade-offs across copy-on-write storage, TTLs, and data merges, see [Best Branching Databases for AI Agents in 2027](/guides/comparisons/best-branching-databases-for-ai-agents-2026).

### Neon MCP: best for branch-first Postgres migration agents

[Neon's hosted MCP server](https://neon.com/docs/ai/neon-mcp-server) (`https://mcp.neon.tech/mcp`, MIT `neondatabase/mcp-server-neon`) sets the bar for URL-enforced scoping: pass `?readonly=true`, `?projectId=`, `?roleName=`, `?category=`, and `?secrets=none` directly on the endpoint. Its two-step `prepare_database_migration` / `complete_database_migration` workflow runs DDL on a throwaway copy-on-write branch before touching the target branch.

```bash
claude mcp add --scope project --transport http neon \
  "https://mcp.neon.tech/mcp?projectId=YOUR_PROJECT_ID&readonly=true&secrets=none"
```

**Trade-offs and caveats:** Unfiltered, Neon exposes 143 tools — always narrow with `?category=` and `?projectId=`. Neon does not merge branch *rows* back to main (schema migrations only), and Neon itself advises running MCP against dev/test rather than production.

### Dolt / Doltgres, Turso / AgentFS, PlanetScale, and Tiger MCP

- **Dolt & Doltgres MCP** ([`dolthub/dolt-mcp`](https://www.dolthub.com/blog/2026-08-06-doltgres-1-0/), Apache-2.0, 40+ tools): Runs locally against `--dolt` (MySQL), `--doltgres` (Postgres 1.0 GA), or embedded `--doltlite`, giving agents Git-style commit hashes and the **only true three-way schema + cell-level data merges** in SQL (`dolt_conflicts_*`). *Caveat:* Doltgres 1.0 runs ~2.7x slower than vanilla Postgres and lacks RLS and materialized views.
- **Turso & AgentFS MCP** ([Turso docs](https://docs.turso.tech/features/branching)): Hosted `https://mcp.turso.ai/mcp` (OAuth 2.1, separated read/write/delete/DDL tools) for serverless libSQL clones, plus local `agentfs serve mcp` for single-file SQLite + POSIX copy-on-write agent workspaces. *Caveat:* no built-in auto-TTL on Turso Cloud branches; AgentFS remains beta.
- **PlanetScale MCP** ([PlanetScale docs](https://planetscale.com/docs/postgres-vs-vitess)): Hosted `https://mcp.pscale.dev/mcp/planetscale` (38 tools + an insights-only endpoint) with org query caps; intentionally **forbids branch creation and deletion** via MCP. *Caveat:* non-blocking Deploy Requests are Vitess-only, not PlanetScale for Postgres.
- **Tiger MCP** ([TigerData docs](https://www.tigerdata.com/docs/deploy/tiger-cloud/tiger-cloud-aws/service-management/fork-services)): Pairs `tiger-cli` with `read_only=prod` so agents can fork production Postgres/TimescaleDB into a dev branch while **failing closed** on destructive production calls if elicitation is unavailable.

---

## Adjacent backend data MCP servers (Edge, Billing, Agent Memory)

- **[Cloudflare MCP](/tools/cloudflare-mcp)** (`https://mcp.cloudflare.com/mcp`): Uses **Code Mode** (4 tools running inside an isolated Dynamic Worker sandbox) to reach **2,500+ Cloudflare API endpoints** — including D1 SQLite, KV, R2, and Queues — in **~1,000 tokens**. Narrow OAuth scopes strictly because `execute` can mutate live storage.
- **[Stripe MCP](/tools/stripe-mcp)** (`https://mcp.stripe.com`): Four dynamic meta-tools covering 150+ Stripe API methods without schema bloat, plus preview `stripe_analytics` SQL queries and Dashboard Human Confirmation links for refunds or transfers.
- **[Zep / Graphiti](/tools/zep)**: Exposes a temporal knowledge-graph memory store over MCP (`Graphiti MCP Server 2.0`, December 28, 2026, adding explicit groups and removing `orjson`) when an agent needs structured entity/fact memory rather than relational application tables.
- **MongoDB MCP Server security note (`CVE-2026-159017`, Dec 23, 2026):** If your stack uses MongoDB's official `mongodb-mcp-server` over HTTP transport across multiple users, upgrade immediately from `v3.0.0`–`v3.5.x` to **`v3.6.0+`** (or disable the export tool) — earlier HTTP releases leaked exported collections across client sessions (`GHSA-8rgp-3933-3hp2`), and note `connectionScope: global` still shares exports by design.

---

## Skip these (deprecated packages and non-MCP tools)

- **`@modelcontextprotocol/server-postgres` (archived):** The 2025 reference Postgres package is unmaintained read-only history. Use [Postgres MCP Pro](/tools/postgres-mcp) instead.
- **`@supabase/mcp-server-postgrest` (deprecated):** Replaced by the unified hosted [Supabase MCP](/tools/supabase-mcp).
- **`@stripe/mcp` local npm package (deprecated Nov 4, 2026):** Migrate to hosted `https://mcp.stripe.com` with OAuth or Agent API keys (non-agent Stripe keys stop working on MCP **January 11, 2027**).
- **Cloudflare's 10 legacy per-product servers (deprecated):** Use the unified Code Mode server at `https://mcp.cloudflare.com/mcp` (`/sse` returns `410 Gone`).
- **Live zero-downtime migration execution via raw MCP SQL:** Let agents *draft and test* migrations on a branch via MCP, then roll out breaking schema changes onto live Postgres using expand-contract automation such as [pgroll](/tools/pgroll) (see [zero-downtime Postgres migrations](/guides/database/zero-downtime-postgres-migrations)).

## Recommended 2–3 server stacks and context hygiene

| Team / workflow | Recommended MCP pairing | Why it works |
| --- | --- | --- |
| Standard Postgres app (RDS/Fly/Render) | Postgres MCP Pro (`--access-mode=restricted`) + GitHub MCP (`/readonly`) | Safe query tuning & `hypopg` index checks without production write risk |
| Supabase SaaS startup | Supabase MCP (`?read_only=true&features=database,debugging,docs`) + Stripe MCP | Trims Supabase's 7k-token bloat while linking schema/logs to billing checks |
| Autonomous migration agent | Neon MCP (`?projectId=&secrets=none`) + Postgres MCP Pro (on branch URI) | Instant copy-on-write clones for testing + deep `EXPLAIN`/index diagnostics |
| Edge-first Cloudflare app | Cloudflare MCP (scoped OAuth) + Sentry MCP (`/org/project`) | D1/KV/R2 + Workers control in ~1k tokens paired with live error traces |

Three non-negotiable guardrails for database MCPs:

1. **Enforce read-only in Postgres, not just in prompts.** Always combine server flags (`?read_only=true`, `--access-mode=restricted`) with a database user that physically lacks `INSERT`/`UPDATE`/`DELETE`/`DROP` grants and carries a short `statement_timeout`.
2. **Scope feature groups before committing `.mcp.json`.** Unscoped Supabase (7,143 tokens) and Neon (143 tools) silently tax every turn — verify exact cost in our [MCP Server Token Overhead Benchmark](/guides/mcp/mcp-server-token-overhead-benchmark).
3. **Require explicit approval for any DDL, migration, or billing write.** Configure `ask` rules in [Claude Code permissions](/guides/configuration/claude-code-settings-permissions), govern shared servers via [MCP governance](/guides/mcp/govern-mcp-servers), and pair MCP with [database skills](/guides/skills/best-claude-skills-for-database-work) for safe SQL checklists.

## Continue exploring

- [Best Branching Databases for AI Agents in 2027](/guides/comparisons/best-branching-databases-for-ai-agents-2026) — Deep dive into Neon, Dolt/Doltgres, Turso, PlanetScale, Supabase, Lakebase, and TigerData.
- [Text-to-SQL with Claude](/guides/analytics/text-to-sql-with-claude) — Analyst setup for safe read-only SQL questioning.
- [Best MCP Servers for Coding](/guides/mcp/best-mcp-servers-for-coding) and [Best MCP Servers for DevOps & Observability](/guides/mcp/best-mcp-servers-for-devops) — Pair your database server with repos, traces, and CI.
