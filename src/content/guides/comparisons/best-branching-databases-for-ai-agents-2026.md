---
title: "Best Branching Databases for AI Agents in 2027: Neon vs Dolt vs Turso vs PlanetScale"
seoTitle: "Best Branching Databases for AI Agents (2027): Neon vs Dolt"
description: "Neon, Dolt/Doltgres, Turso/AgentFS, PlanetScale, Supabase Branching, pgroll, Lakebase, and TigerData compared on data copy, merging, TTLs, and MCP safety."
author: "Imtiaz Rayhan"
date: "2026-12-04"
updated: "2026-12-30"
reviewed: "2026-12-30"
color: "green"
depth: standard
topics: ["data-ml", "devops-infra", "ai-agents-systems"]
audience: ["developers", "devops", "ai-engineers"]
tags: ["comparison", "best-of", "databases", "postgres", "branching"]
keywords: ["branching databases for ai agents", "neon vs dolt", "neon vs supabase branching", "planetscale postgres branching", "turso agentfs", "database branching 2027"]
summary: "Give each coding or data agent an isolated database branch instead of production credentials. Neon and Databricks Lakebase lead on instant copy-on-write Postgres clones, Dolt and Doltgres are the only engines that merge both data and schema, Turso (acquired by Supabase) and AgentFS lead per-agent SQLite state, PlanetScale Vitess leads MySQL deploys, and Supabase branches full stacks."
keyTakeaways:
  - "Database branching is five different mechanisms under one buzzword: storage copy-on-write clones (Neon, Lakebase), Git-like Merkle-tree SQL with real data merges (Dolt, Doltgres), file/database-per-agent SQLite (Turso, AgentFS), Vitess schema Deploy Requests (PlanetScale MySQL), and full-stack migration previews (Supabase)."
  - "Only Dolt and Doltgres perform true three-way merges of both schema and cell-level data with SQL conflict tables; Neon, Lakebase, Turso, and Supabase do not merge branch data back to production."
  - "Ownership consolidated around AI-agent databases in 2026: Supabase announced its acquisition of Turso on October 2, 2026 (keeping libSQL/Turso open source as a lightweight SQLite on-ramp to Postgres), ClickHouse acquired Xata (pgroll) in November 2026, and Databricks runs Neon's engine inside Lakebase."
  - "Watch PlanetScale Postgres vs. PlanetScale Vitess: Deploy Requests and non-blocking schema merges are Vitess-only, and creating a PlanetScale Postgres branch from the Branches page copies neither schema nor data unless you restore from a backup."
  - "Check budget caps, auto-expiration, and scale-to-zero before letting agents spawn branches in a loop: Neon added automatic org spending-limit service suspension in December 2026 alongside 30-day branch TTLs and scale-to-zero (≤16 CU), whereas Supabase preview branches and PlanetScale Postgres branches still bill active compute until deleted."
  - "TigerData's zero-copy service forks (~30–90 seconds) apply only to Free services as of December 2026—Standard services fall back to backup restore plus WAL replay—though Tiger MCP sets a strong safety bar by failing closed on destructive production calls."
  - "pgroll (under ClickHouse after its November 2026 acquisition of Xata) is not a branching database, but complements branching by running expand-contract migrations on live Postgres without downtime."
faq:
  - q: "Which branching database can actually merge agent data changes back into main?"
    a: "Only Dolt (MySQL-compatible, Dolt 2.0) and Doltgres (PostgreSQL-compatible, 1.0 GA since August 2026) perform true three-way merges of both schema and cell-level row/JSON data with SQL conflict inspection tables. Neon, Databricks Lakebase, Turso, Supabase Branching, and TigerData isolate agent experiments on branches or forks, but promoting changes back to main happens through schema diffs and migrations rather than automatic data merges."
  - q: "Does PlanetScale for Postgres support the same branching and Deploy Requests as PlanetScale Vitess?"
    a: "No. As of December 2026, Deploy Requests and non-blocking schema reverts remain Vitess-only and are unavailable on PlanetScale for Postgres and Neki (Platform Preview as of December 2026). Creating a PlanetScale Postgres branch from the Branches page spins up an isolated cluster that copies neither schema nor data unless you restore from a backup."
  - q: "How do Neon and Databricks Lakebase differ after the acquisition?"
    a: "Databricks announced its acquisition of Neon in May 2025, and both Neon and Databricks Lakebase now run the same Lakebase Postgres engine. Neon serves developers and AI agents with a 143-tool hosted MCP server, branchable Auth/Storage/Functions (adding Python 3.14 Functions, unified Logs, and spending-limit auto-suspension in December 2026), and scale-to-zero up to 16 CU on AWS (Azure is being deprecated on Neon). Databricks Lakebase integrates natively with Databricks governance, achieved PCI-DSS and HITRUST compliance in December 2026, scales up to 64 CU (scale-to-zero up to 32 CU), caps projects at 500 branches, and adds managed agent memory/sessions (beta as of December 2026)."
  - q: "What changed for Turso after Supabase acquired it?"
    a: "Supabase announced its acquisition of Turso on October 2, 2026 alongside a $150M funding round, bringing Turso's founders in to lead Agentic Services. Turso Cloud and the MIT-licensed Rust SQLite rewrite (Turso Database / libSQL) remain open source and active for spinning up millions of lightweight per-agent databases, with a long-term graduation path into Supabase Postgres."
  - q: "Which branching database has the safest MCP lifecycle controls for AI agents?"
    a: "Neon's hosted MCP server supports server-enforced query parameters (?readonly=true, ?projectId=, ?roleName=, ?secrets=none) and two-step prepare_database_migration / complete_database_migration flows (though Neon recommends MCP for dev/test only). TigerData's Tiger MCP supports read_only=prod—allowing agents to fork production into a dev branch while blocking production writes and failing closed on destructive operations if elicitation is unsupported. PlanetScale's hosted MCP blocks branch creation and deletion entirely."
  - q: "How does pgroll fit alongside a branching database?"
    a: "Branching isolates an agent while it writes and tests a migration against a copy of production. pgroll solves the next step: deploying that tested migration onto live PostgreSQL with zero downtime by exposing side-by-side versioned schema views during expand-contract rollouts."
sources:
  - title: "Neon Database Branching & Architecture"
    url: "https://neon.com/docs/introduction/branching"
    publisher: "Neon"
  - title: "Neon Changelog"
    url: "https://neon.com/docs/changelog"
    publisher: "Neon"
  - title: "Neon MCP Server Documentation"
    url: "https://neon.com/docs/ai/neon-mcp-server"
    publisher: "Neon"
  - title: "Dolt & Doltgres 1.0 Release"
    url: "https://www.dolthub.com/blog/2026-08-06-doltgres-1-0/"
    publisher: "DoltHub"
  - title: "Dolt Merge & Conflict Resolution"
    url: "https://www.dolthub.com/docs/concepts/dolt/git/merge/"
    publisher: "DoltHub"
  - title: "Turso Branching & Feature Status"
    url: "https://docs.turso.tech/features/branching"
    publisher: "Turso"
  - title: "AgentFS Introduction"
    url: "https://docs.turso.tech/agentfs/introduction"
    publisher: "Turso"
  - title: "PlanetScale Postgres vs Vitess"
    url: "https://planetscale.com/docs/postgres-vs-vitess"
    publisher: "PlanetScale"
  - title: "PlanetScale Postgres Branching"
    url: "https://planetscale.com/docs/postgres/branching"
    publisher: "PlanetScale"
  - title: "Supabase Branching Documentation"
    url: "https://supabase.com/docs/guides/deployment/branching"
    publisher: "Supabase"
  - title: "ClickHouse Managed Postgres GA & Xata Acquisition"
    url: "https://clickhouse.com/blog/managed-postgres-ga-xata-acquisition"
    publisher: "ClickHouse"
  - title: "Databricks Lakebase Projects & Branches"
    url: "https://docs.databricks.com/aws/en/oltp/projects/branches"
    publisher: "Databricks"
  - title: "TigerData Service Forking & Tiger MCP"
    url: "https://www.tigerdata.com/docs/deploy/tiger-cloud/tiger-cloud-aws/service-management/fork-services"
    publisher: "TigerData"
related: ["tool:supabase-mcp", "tool:pgroll", "guide:zero-downtime-postgres-migrations", "guide:best-ai-agent-sandboxes-2026", "guide:best-durable-execution-engines-for-ai-agents-2026"]
---

Handing an autonomous coding or analytics agent write credentials to a shared staging database—let alone production—turns one bad `ALTER TABLE` or runaway backfill into an outage. Heading into 2027, database branching is the standard way to give each agent session an isolated copy, test schema migrations or destructive queries safely, and throw the branch away when done.

The catch is that vendors use "branching" to describe **five completely different mechanisms**. Some clone terabytes of Postgres data in under a second via copy-on-write storage, some replay empty migration scripts, and only one family can actually merge row-level data changes back to main. Prices change often; check vendor pricing pages for current rates. This 2027 guide compares the major options—including late-2026 ownership shifts (Supabase's acquisition of Turso and ClickHouse's acquisition of Xata), December 2026 operational updates to Neon and Databricks Lakebase, TigerData's guarded forking, and how [pgroll](/tools/pgroll) fits the rollout step.

## The summary table (2027)

| Platform | Engine | Branching mechanism | Copies data + schema? | Merges back to main? | Auto-TTL & scale-to-zero | Official MCP server |
| --- | --- | --- | --- | --- | --- | --- |
| Neon | PostgreSQL (Lakebase engine) | Storage copy-on-write clones (+ Auth/Storage/Functions) | Yes (current/PITR); schema-only beta as of Dec 2026 | Schema diff + migrations only (no data merge) | TTL up to 30d (CLI/API opt-in); scale-to-zero ≤16 CU; org spend-limit suspend | Hosted `mcp.neon.tech/mcp` (143 tools, `?readonly=true`, two-step migrations) |
| Dolt / Doltgres | MySQL (Dolt 2.0) & Postgres (Doltgres 1.0 GA) | Git-like Prolly-tree content-addressed SQL | Yes (instant zero-copy commit pointers) | **Yes: true 3-way schema + cell/JSON data merge** | Self-hosted/embedded; manual cleanup | `dolthub/dolt-mcp` (Apache-2.0, 40+ tools, `--dolt`/`--doltgres`/`--doltlite`) |
| Turso & AgentFS *(Supabase)* | libSQL / Turso DB (Rust SQLite) + SQLite file overlay | DB-per-agent clone (`--from-db`) or POSIX CoW SQLite file | Yes (Cloud `--from-db` + PITR; AgentFS local file) | No automatic merge (independent DBs / `agentfs diff`) | Cloud: no auto-TTL (5d deleted-DB recovery); serverless scaling | Hosted `mcp.turso.ai/mcp` (OAuth 2.1) + local `agentfs serve mcp` |
| PlanetScale | Vitess (MySQL) & PlanetScale Postgres | Vitess: schema branches + OnlineDDL. Postgres: isolated clusters | Vitess: schema-only (or backup). **Postgres: empty by default** | Vitess: schema-only Deploy Requests. **Postgres: none** | No auto-TTL or scale-to-zero on Postgres (`PS-DEV` always on) | Hosted `mcp.pscale.dev/mcp/planetscale` (38 tools; cannot create/delete branches) |
| [Supabase](/tools/supabase-mcp) Branching | PostgreSQL + full Supabase stack | Separate full project per branch; replays migrations + `seed.sql` | Schema + seed only by default (`--with-data` needs PITR) | Schema, config & Edge Functions via Git/DAG (no data merge) | Auto-deletes on PR close; **no custom TTL or scale-to-zero** | Hosted `mcp.supabase.com/mcp` (branching tool group experimental as of Dec 2026) |
| Databricks Lakebase | PostgreSQL (shared Neon engine) | Storage copy-on-write clones inside Databricks projects | Yes (current/PITR) | Schema diff + migrations only (no data merge) | Expiring TTL branches bill delta-only; scale-to-zero ≤32 CU | Databricks / Postgres tooling + managed agent memory (beta as of Dec 2026) |
| TigerData | PostgreSQL + TimescaleDB + `pgvectorscale` | Service forking (CoW on Free; backup+WAL on Standard) | Yes | No automatic merge | Manual cleanup; no scale-to-zero on Standard | Local `tiger-cli` + Tiger MCP (`read_only=prod`, fail-closed destructive gates) |

## Five things to check before giving agents branch creation

Before wiring database branching into an agent loop or MCP client, audit five practical failure modes:

- **Schema-only vs. data-and-schema copies.** Testing a migration against empty tables misses data-dependent locks, nullability violations, and skewed query plans. Copy-on-write Postgres (Neon, Lakebase) and Dolt/Doltgres copy real data instantaneously; Supabase Branching defaults to empty migrations plus `seed.sql`; PlanetScale Postgres starts empty unless you run a full backup restore.
- **Whether you need data merges back.** Most coding agents write **migration files** that you review in a PR and run against production—meaning copy-on-write throwaway branches are ideal. Data-curation, enrichment, or multi-agent state workflows that actually need to merge **rows and cells** back into main need Dolt or Doltgres.
- **Branch sprawl, TTLs, and idle compute bills.** If an agent spawns a branch per pull request or retry loop and crashes before deleting it, branches without automatic TTLs, spend-cap suspension, or scale-to-zero keep billing hourly compute until a human notices.
- **MCP permission boundaries.** Never hand an agent unrestricted production admin tools. Favor servers with URL- or flag-enforced read-only modes (`?readonly=true` on Neon, `&read_only=true` on Supabase, `read_only=prod` on Tiger MCP) and human confirmation for destructive DDL or branch deletion.
- **Moving tested migrations into live production.** Branching validates a migration *before* merge; rolling it out onto live traffic without locking queries still requires an expand-contract strategy—covered in [zero-downtime Postgres migrations](/guides/database/zero-downtime-postgres-migrations) and automated by [pgroll](/tools/pgroll).

## The databases, one at a time

### Neon: instant copy-on-write Postgres and agent-first MCP

[Neon](https://neon.com/docs/introduction/branching) (acquired by Databricks in 2025, now sharing the underlying Lakebase Postgres storage/compute engine) decouples unmodified PostgreSQL compute from a custom Pageserver/Safekeeper storage layer. Creating a branch—from current state or any point-in-time recovery timestamp—is a metadata operation over shared object storage that finishes in sub-second to a few seconds, copying both schema and data without duplicating unchanged pages (with schema-only branching in beta as of December 2026 and anonymized-data branching supported). Neon also branches its bundled Auth, Object Storage, Functions, AI Gateway, and Data API alongside Postgres.

For AI agents, [Neon's hosted MCP server](https://neon.com/docs/ai/neon-mcp-server) (`https://mcp.neon.tech/mcp`, MIT repo `neondatabase/mcp-server-neon`, 143 live tools) is unusually mature: server-enforced query parameters scope sessions via `?readonly=true`, `?projectId=`, `?roleName=`, `?category=`, and `?secrets=none`, while `prepare_database_migration` tests DDL on a temporary branch before `complete_database_migration` applies it. Branch expiration (`expires_at`, up to 30 days; opt-in on CLI/API) and automatic **scale-to-zero** (5 minutes idle default, up to 16 CU) prevent forgotten agent branches from burning compute. Late-December 2026 updates in the [Neon changelog](https://neon.com/docs/changelog) further tightened agent operations: **organization spending limits** can now automatically suspend Postgres compute, Neon Functions, and Object Storage when monthly budgets trip (December 18, 2026—a strong backstop for dev/test agent fleets), the Tables editor lets teams test edits on a disposable branch before applying them to a protected branch (December 18), unified Logs (`neon logs query`) and **Python 3.14 support in Neon Functions** landed December 24, and `@neon/durable-streams` (December 4) gives agent output streams durable URLs across disconnects.

Catches to know: Neon does **not** merge branch data back (you promote schema diffs/migrations only); TTL cannot be set on protected, default, or parent branches; idle branches hold onto old page history past your history window; sequence/identity values diverge independently across parent and branch; scale-to-zero caps at 16 CU; Azure regions are being deprecated on Neon in favor of AWS; and Neon itself advises using MCP for development and testing rather than production.

**Verdict:** the default choice for coding and migration agents on PostgreSQL when you want instant data-and-schema branches, scale-to-zero, branch TTLs, hard spend-limit suspension, and a well-scoped hosted MCP server.

### Dolt and Doltgres: true Git-for-data SQL with three-way merges

[Dolt](https://www.dolthub.com/docs/concepts/dolt/git/merge/) (MySQL-compatible, Dolt 2.0 shipped May 2026) and [Doltgres](https://www.dolthub.com/blog/2026-08-06-doltgres-1-0/) (PostgreSQL-compatible, 1.0 GA since August 6, 2026) are built on content-addressed Prolly trees rather than storage snapshots—making them the **only** databases in this comparison that perform true **three-way merges of both schema and cell-level data** (including JSON key-level merges) via `CALL DOLT_MERGE(...)` in Dolt or `SELECT * FROM DOLT_MERGE(...)` in Doltgres, exposing merge conflicts in inspectable SQL tables (`dolt_conflicts_<table_name>`). Branch creation is an instant zero-copy pointer move, every agent action gets a commit hash you can diff or `dolt_reset` in one SQL statement, and the official Apache-2.0 **`dolthub/dolt-mcp`** server (40+ tools) works across `--dolt`, `--doltgres`, and embedded single-file `--doltlite`, with steady December 2026 Postgres-compatibility tooling updates (including `dolt-workbench v0.3.78`).

Know the engineering trade-off on the Postgres side. While Dolt 2.0 now matches or beats MySQL on DoltHub's own sysbench tests, DoltHub's August 2026 launch benchmark explicitly reports **Doltgres 1.0 running roughly 2.7x slower than vanilla PostgreSQL**. Doltgres also ships as a SQL server only (no standalone `doltgres` CLI) and lacks several core Postgres features as of December 2026: **Row-Level Security (`CREATE POLICY`)**, materialized views, logical replication (`CREATE PUBLICATION`), foreign data wrappers, and true table partitioning.

**Verdict:** the only right answer when multi-agent workflows must concurrently modify rows, inspect cell-level diffs, and merge *data* back into a canonical SQL table—use Dolt (MySQL) for peak performance or Doltgres when Postgres wire compatibility outweighs its missing PG features and throughput gap.

### Turso and AgentFS: lightweight SQLite-per-agent and CoW file overlays

[Turso](https://docs.turso.tech/features/branching) approaches agent isolation through lightweight SQLite-family databases rather than heavy Postgres clusters—a bet that led **Supabase to announce its acquisition of Turso on October 2, 2026** alongside a $150M funding round, bringing Turso's founders in to lead Agentic Services while keeping Turso Cloud and the open-source Rust SQLite rewrite active as an on-ramp to Supabase Postgres. On **Turso Cloud**, `turso db create --from-db` (with optional PITR `--timestamp`) forks an entire libSQL database (schema plus data) into an independent serverless database with no idle VM per database, paired with a hosted OAuth 2.1 MCP server (`https://mcp.turso.ai/mcp`) separating read, write, delete, and DDL tools and offering 5-day deleted-database recovery on paid plans. Underneath, Turso's MIT Rust rewrite of SQLite (**Turso Database**, pre-1.0 as of December 2026) is production-ready for embedded use (with concurrent MVCC), opt-in beta on Turso Cloud as of December 2026, and experimental for Postgres wire compatibility (`tursopg`) as of December 2026.

Turso's agent-specific wildcard is [AgentFS](https://docs.turso.tech/agentfs/introduction) (explicitly **beta** as of December 2026): a single-file SQLite workspace combining a POSIX FUSE/NFS **copy-on-write filesystem overlay** over a host directory, a key-value store, and a structured tool-call audit log, plus local `agentfs serve mcp`. Snapshotting an entire agent's filesystem plus state is literally copying one `.db` file (`cp agent.db snap.db`), and `agentfs diff` shows changes over the base directory.

Catches: neither Turso Cloud nor AgentFS merges database changes automatically; Turso Cloud branches have **no built-in auto-TTL** (requiring manual cleanup and counting against database quotas); Multi-DB Schemas and Attach DB are deprecated; and both Turso Cloud's Rust engine and AgentFS remain beta as of December 2026.

**Verdict:** ideal for giving thousands of isolated agents cheap, ephemeral SQLite databases or single-file auditable workspaces where Postgres compatibility isn't required—now backed by Supabase's balance sheet and Postgres graduation path.

### PlanetScale: strong Vitess MySQL Deploy Requests, limited Postgres branching

[PlanetScale](https://planetscale.com/docs/postgres-vs-vitess) now runs three products: **Vitess** (sharded MySQL-compatible), **PlanetScale for Postgres** (GA since September 2025), and **Neki** (sharded Postgres, in Platform Preview as of December 2026). Do not conflate their branching stories.

On **Vitess**, PlanetScale's branching workflow is mature: schema-copy development branches (or Data Branching® restoring the latest backup) feed **Deploy Requests** with automated `schemadiff`, schema linting, non-blocking OnlineDDL, and zero-data-loss reverts. On [PlanetScale for Postgres](https://planetscale.com/docs/postgres/branching), however, **Deploy Requests are unavailable** (and unavailable on Neki), and creating a branch from the Branches page spins up an isolated `PS-DEV` cluster that copies **neither schema nor data** unless you explicitly restore from a backup (which copies full storage and inherits the parent cluster size). Postgres branches have **no auto-TTL and no scale-to-zero**. PlanetScale's hosted MCP server (`https://mcp.pscale.dev/mcp/planetscale`, 38 tools plus an insights-only endpoint) enforces org query caps and short-lived credentials, and intentionally **cannot create or delete branches** (requiring the `pscale` CLI).

**Verdict:** still the gold standard for non-blocking MySQL/Vitess schema migrations via Deploy Requests; for Postgres agent branching, Neon or Lakebase is a much closer fit heading into 2027.

### Supabase Branching: full-stack app previews, not ephemeral agent scratchpads

[Supabase Branching](https://supabase.com/docs/guides/deployment/branching) ([MCP profile](/tools/supabase-mcp)) creates a complete, isolated Supabase project per branch—Postgres plus Auth, Storage, Edge Functions, and project config—replaying your SQL migrations and one-time `seed.sql` cleanly on each pull request (Git-integrated preview branches auto-delete when the PR closes). Passing `--with-data` copies production data, but requires the PITR add-on and inherits production compute and disk sizing.

Two billing and maturity caveats matter for autonomous agents: Supabase branches have **no custom TTL timer and no scale-to-zero** (billing hourly active compute starting at Micro size, and **excluded from Spend Cap and Compute Credits**), Dashboard branching is in public alpha / opt-in beta as of December 2026, and the hosted Supabase MCP server (`https://mcp.supabase.com/mcp`) still marks its **Branching** tool group (`create_branch`, `merge_branch`, etc.) as **experimental** as of December 2026 (with cost-confirmation elicitation). For ephemeral per-agent scratchpads under the Supabase umbrella, watch how the October 2026 Turso acquisition integrates SQLite-per-agent workloads alongside full-stack Postgres branches.

**Verdict:** great for PR-level full-stack preview environments when your app runs on Supabase; avoid letting autonomous agent loops spawn unbounded branches because of always-on hourly compute billing.

### pgroll (Xata / ClickHouse): zero-downtime rollout companion

[pgroll](/tools/pgroll) (`v0.16.3`, Apache-2.0) is **not** a branching database—it is the expand-contract schema migration tool that runs *after* your agent's branch passes CI. It creates side-by-side versioned Postgres schema views so old and new application code run concurrently against live PostgreSQL 14–18+ without downtime, then cleans up old columns on completion. On November 9, 2026, [ClickHouse acquired Xata](https://clickhouse.com/blog/managed-postgres-ga-xata-acquisition) alongside ClickHouse Managed Postgres GA (integrating Xata's ZFS/NVMe-oF Xatastor copy-on-write branching on its roadmap), while `pgroll` remains Apache-2.0. Two catches: client apps must explicitly set Postgres `search_path` per schema version, and Postgres 14 RLS is not respected by `pgroll` views (requiring Postgres 15+ `security_invoker = true`).

### Also on the shortlist: Databricks Lakebase and TigerData

- **[Databricks Lakebase](https://docs.databricks.com/aws/en/oltp/projects/branches):** Runs the same Lakebase Postgres engine as Neon inside Databricks (GA on AWS as of December 2026, with Azure/GCP availability), raising autoscaling to 64 CU and scale-to-zero to 32 CU, capping projects at 500 branches and 20 active computes, billing expiring branches delta-only vs. permanent branches at full size, and adding managed agent memory/sessions (beta as of December 2026). On **December 8, 2026**, Lakebase achieved **PCI-DSS and HITRUST compliance** across available regions (and shifted Lakebase Insights inference billing directly to Lakebase on December 17), making it the natural regulated-enterprise choice if your agents already run on Databricks.
- **[TigerData](https://www.tigerdata.com/docs/deploy/tiger-cloud/tiger-cloud-aws/service-management/fork-services) (formerly Timescale):** Combines PostgreSQL, TimescaleDB, and `pgvectorscale` / BM25 hybrid search with `tiger-cli` (Apache-2.0) and **Tiger MCP**. Tiger MCP's guardrails stand out—`read_only=prod` lets an agent fork `PROD` into `DEV` while blocking `PROD` writes, and destructive `PROD` operations **fail closed** if the MCP client lacks elicitation. The big caveat as of December 2026: fast zero-copy CoW forks (~30–90 seconds) exist on **Free services only**, while Standard services fall back to backup restore plus WAL replay (5–20+ minutes) and full storage billing.

## How to choose

- **Instant Postgres data-and-schema branches with TTLs, scale-to-zero, spend-cap suspension, and scoped hosted MCP:** Neon (or Databricks Lakebase if your data platform is Databricks or needs PCI-DSS/HITRUST inside the lakehouse).
- **Multi-agent workflows that must diff and merge row/JSON data back to main:** Dolt (MySQL) or Doltgres (Postgres, accepting its 1.0 throughput and feature caveats).
- **Per-agent ephemeral SQLite databases or single-file CoW filesystem overlays:** Turso Cloud (production-ready on libSQL; Rust engine opt-in beta as of December 2026; now part of Supabase) or AgentFS (beta as of December 2026).
- **Non-blocking MySQL schema changes with automated Deploy Requests:** PlanetScale Vitess.
- **PR-scoped full-stack Supabase previews (Postgres + Auth + Edge Functions):** [Supabase](/tools/supabase-mcp) Branching.
- **Zero-downtime rollout of agent-authored migrations onto any live Postgres:** pair your branching workflow with [pgroll](/tools/pgroll) and [zero-downtime Postgres migrations](/guides/database/zero-downtime-postgres-migrations).
