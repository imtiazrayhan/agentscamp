---
title: "Permission-Aware RAG and Agentic Search: ReBAC with OpenFGA and SpiceDB"
seoTitle: "Permission-Aware RAG with ReBAC: OpenFGA & SpiceDB Guide"
description: "How to enforce document-level ACLs in RAG and agentic search using OpenFGA, SpiceDB, Qdrant ACORN, Weaviate PathSeer, pgvector RLS, and 2-stage filtering."
author: "Imtiaz Rayhan"
date: "2026-12-06"
updated: "2026-12-31"
reviewed: "2026-12-31"
color: "green"
depth: cornerstone
topics: ["ai-safety-security", "rag-retrieval", "architecture"]
audience: ["ai-engineers", "security", "developers"]
tags: ["permission-aware-rag", "rebac", "openfga", "spicedb", "vector-search", "access-control"]
keywords: ["permission aware rag", "rebac rag openfga spicedb", "vector database acl filtering", "pre-filtering vs post-filtering rag", "hybrid search access control", "pgvector rls iterative scan"]
summary: "Standard RAG optimizes for vector similarity regardless of who is asking, leaking confidential chunks across users and tenants. Production enterprise RAG pairs Zanzibar-style ReBAC (OpenFGA or SpiceDB) with 2-stage hybrid enforcement: coarse principal pre-filtering on dense and BM25 legs, then fail-closed bulk ReBAC verification before reranking."
keyTakeaways:
  - "Never rely on system prompts or post-generation filters for RAG access control: any unauthorized chunk entering the context window can be extracted via direct or indirect prompt injection."
  - "Post-filtering alone fails via recall collapse on skewed corpora, while naive reverse-lookup pre-filtering (doc_id IN [...]) hits hard ceilings between 1,000 and 65,536 documents across OpenFGA, SpiceDB, Pinecone, and Elasticsearch."
  - "The enterprise default for 500k–10M+ documents is 2-stage hybrid enforcement: pre-filter both dense and BM25 legs on coarse principals (tenant, groups, folders), then run fail-closed BatchCheck or CheckBulkPermissions on top-K before reranking."
  - "OpenFGA (CNCF Incubating) ships BatchCheck (default 50/req) and StreamedListObjects but still lacks Zanzibar Zookies; SpiceDB ships native ZedTokens, CheckBulkPermissions (max 10,000), and AuthZed Materialize (Accelerated Queries GA in September 2026 on Dedicated only, with Event Streams in Early Access as of December 2026)."
  - "Filtered HNSW engines evolved sharply in 2025–2026: Qdrant (v1.20.4) ships ACORN-1 for compound AND ACL filters and default PiPNN builds, Weaviate v1.40–v1.41 added zero-reindex PathSeer and Namespaces, Elasticsearch added adaptive pre/post kNN filtering, and pgvector v1.0.0 (Dec 8, 2026, PG 15+) turned iterative HNSW scans on by default (while 0.8.x requires opt-in)."
  - "Semantic and response caches bypass retrieval-layer ACLs completely unless restricted tiers are excluded or cache keys partition strictly by permission scope and re-verify source document IDs on read."
howtoSteps:
  - name: "Model inheritance, groups, and explicit denies in a ReBAC graph"
    text: "Define folder hierarchies, nested group membership, exclusions, and time-bound conditions in OpenFGA or SpiceDB rather than flattening user IDs into vector metadata."
  - name: "Tag chunks at ingestion with tenant and coarse principal scopes"
    text: "Attach tenant_id, source document_id, and coarse inheritance principals (groups or top-level folders) to every dense vector and BM25 lexical record so folder-level ACL changes do not trigger massive vector rewrites."
  - name: "Pre-filter both dense and sparse legs with filtered-HNSW support"
    text: "Wrap dense vector search and BM25 lexical search with the exact same coarse principal filter before RRF fusion, enabling Qdrant ACORN-1, Weaviate PathSeer/ACORN, Elasticsearch knn.filter/DLS, or pgvector iterative scans."
  - name: "Run fail-closed ReBAC bulk verification before reranking or LLM calls"
    text: "Verify surviving top-K candidate document IDs via OpenFGA BatchCheck or SpiceDB CheckBulkPermissions (with ZedToken freshness on SpiceDB) before passing chunks to cross-encoder rerankers or model context."
  - name: "Isolate semantic caches, sync revocations, and log decisions without secrets"
    text: "Never share semantic caches across permission scopes, pair SaaS ACL webhooks with periodic delta reconciliation sweeps, and audit correlation IDs, document IDs, and allow/deny verdicts without logging raw sensitive text."
faq:
  - q: "Why is post-filtering vector search results a bug in enterprise RAG?"
    a: "In post-filtering, the vector database retrieves the top-K chunks globally by similarity and your application discards unauthorized ones afterward. On skewed corpora—such as a contractor querying a topic dominated by HR or executive documents—every top-50 or top-200 hit can be unauthorized, causing empty-context recall collapse, wasted HNSW traversal, and latency or hit-count side channels that reveal restricted documents exist."
  - q: "Why does reverse-lookup pre-filtering (ListObjects or LookupResources) break at scale?"
    a: "Fetching every document ID a user can read and passing doc_id IN [...] into a vector database hits hard ceilings fast. OpenFGA ListObjects caps at 1,000 results by default (3s deadline), AuthZed documents SpiceDB LookupResources degrading past roughly 10,000 accessible resources without Materialize, Pinecone rejects $in filters above 10,000 values with HTTP 400, and Elasticsearch caps terms queries at 65,536 terms."
  - q: "What is the main consistency difference between OpenFGA and SpiceDB?"
    a: "SpiceDB implements Zanzibar-style ZedTokens (at_least_as_fresh and at_exact_snapshot) so reads can require a snapshot at least as fresh as a recent ACL write or revocation while still hitting cache for older items. OpenFGA caching is disabled by default and still does not implement Zookies as of December 2026; when caching is enabled, callers choose between MINIMIZE_LATENCY and HIGHER_CONSISTENCY (bypassing cache) or enable server-side cache-controller invalidation."
  - q: "Does SpiceDB fully_consistent guarantee read-after-write consistency on CockroachDB?"
    a: "No. AuthZed explicitly documents that on CockroachDB, fully_consistent picks a single node's cluster_logical_timestamp(), which can lag another node's commit timestamp by up to CockroachDB's max_offset (500 ms default). For strict read-after-write consistency on CockroachDB, store the written_at ZedToken and pass at_least_as_fresh."
  - q: "Is AuthZed Materialize part of open-source SpiceDB?"
    a: "No. AuthZed Materialize is available only on AuthZed Dedicated. Accelerated Queries reached General Availability on September 10, 2026, while Event Streams (LookupPermissionSets, WatchPermissionSets, DownloadPermissionSets) remains in Early Access as of December 2026. Watched Materialize permission paths also cannot use caveats, wildcard subjects (user:*), .all intersections, or expiring relationships."
  - q: "Can pgvector with PostgreSQL Row-Level Security handle permission-aware RAG without a separate ReBAC engine?"
    a: "Yes for single-database SaaS applications whose relational permission tables already live in PostgreSQL. On pgvector v1.0.0 (shipped December 8, 2026, requiring PostgreSQL 15+), iterative HNSW index scans are enabled by default (on legacy pgvector 0.8.x, explicitly opt into hnsw.iterative_scan). Either way, wrap session variables inside (SELECT current_setting(...)) to force an InitPlan, index RLS predicates with B-tree indexes, use SET LOCAL inside pooled transactions, and verify query plans under SET ROLE because superusers bypass RLS."
sources:
  - title: "Zanzibar: Google's Consistent, Global Authorization System"
    url: "https://www.usenix.org/conference/atc19/presentation/pang"
    publisher: "USENIX ATC '19 (Google)"
  - title: "Query Consistency Modes"
    url: "https://openfga.dev/docs/interacting/consistency"
    publisher: "OpenFGA (CNCF)"
  - title: "RAG Authorization"
    url: "https://openfga.dev/docs/use-cases/rag-authorization"
    publisher: "OpenFGA (CNCF)"
  - title: "Authorization for RAG"
    url: "https://auth0.com/ai/docs/intro/authorization-for-rag"
    publisher: "Auth0 / Okta"
  - title: "AuthZed Materialize is Generally Available"
    url: "https://authzed.com/blog/authzed-materialize-generally-available"
    publisher: "AuthZed"
  - title: "Consistency (SpiceDB Concepts)"
    url: "https://authzed.com/docs/spicedb/concepts/consistency"
    publisher: "AuthZed"
  - title: "Protecting a List Endpoint"
    url: "https://authzed.com/docs/spicedb/modeling/protecting-a-list-endpoint"
    publisher: "AuthZed"
  - title: "Filtered Vector Search: What ACORN Fixes, and What Fixes ACORN"
    url: "https://qdrant.tech/articles/filtered-vector-search-acorn/"
    publisher: "Qdrant"
  - title: "Operation limits (Pinecone Database Limits)"
    url: "https://docs.pinecone.io/reference/api/database-limits/operation-limits"
    publisher: "Pinecone"
  - title: "pgvector (PostgreSQL Vector Similarity Search)"
    url: "https://github.com/pgvector/pgvector"
    publisher: "pgvector (GitHub)"
  - title: "Weaviate 1.40 Release: PathSeer and HNSW Filtering"
    url: "https://weaviate.io/blog/weaviate-1-40-release"
    publisher: "Weaviate"
  - title: "Check 100 candidates, not 10 million documents: Faster kNN filters in Elasticsearch"
    url: "https://www.elastic.co/search-labs/blog/knn-filter-post-filtering"
    publisher: "Elastic"
related: ["guide:hybrid-search-reranking", "guide:how-rag-works", "guide:vector-search-at-scale", "guide:data-privacy-for-llm-apps", "guide:best-vector-database-2026", "glossary:rag", "glossary:hybrid-search", "tool:qdrant", "tool:pinecone", "tool:weaviate", "tool:milvus", "tool:pgvector"]
---

Most [RAG](/glossary/rag) tutorials assume a single-tenant corpus where every user is allowed to read every chunk in the vector store. The moment you connect an enterprise assistant or coding agent to Google Drive, SharePoint, Jira, Slack, and internal wikis, that assumption becomes a data-leakage bug: vector similarity search fetches the closest semantic chunks regardless of who asked, handing executive compensation memos or unreleased customer contracts straight to an intern's prompt.

You cannot patch that hole in a system prompt. Once an unauthorized chunk enters the context window, direct jailbreaks or indirect [prompt injection](/guides/ai-safety/camel-dual-llm-prompt-injection-defense) can extract it reliably. Authorization has to live deterministically inside the retrieval pipeline, backed by **Relationship-Based Access Control (ReBAC)**, filtered-HNSW engine engineering, synchronized [hybrid search](/glossary/hybrid-search) boundaries, and strict revocation hygiene.

This guide compares **OpenFGA** and **SpiceDB**, documents exact engine filtering limits across [Qdrant](/tools/qdrant), [Pinecone](/tools/pinecone), [Weaviate](/tools/weaviate), [Milvus](/tools/milvus), [pgvector](/tools/pgvector), and Elasticsearch (verified through December 31, 2026 for 2027), and lays out the **2-stage hybrid enforcement architecture** that scales to millions of permissioned documents without recall collapse or stale-revocation leaks.

## Why static RBAC breaks on enterprise RAG corpora

Flat Role-Based Access Control—tagging every vector chunk with `department: "engineering"`—works for a week and collapses on real company data. Enterprise permissions are **graphs**, not flat tags:

- **Transitive folder inheritance:** Access to `folder:q4-planning` grants access to nested subfolders and hundreds of child documents until a single file overrides inheritance.
- **Nested group membership:** Alice belongs to `group:payments-oncall`, which is a member of `group:eng-all`, which holds `viewer` rights on a SharePoint site.
- **Individual shares and explicit denies:** One Google Doc inside a private folder is shared directly with a contractor, while a departed employee is explicitly placed on a `blocked` relation.
- **Time-bound and contextual grants:** Access expires at midnight or depends on tenant, region, or clearance attributes.

Google solved this at global scale with [**Zanzibar** (Pang et al., USENIX ATC '19)](https://www.usenix.org/conference/atc19/presentation/pang), storing fine-grained relation tuples (`<object>#<relation>@<user>`), evaluating policies through graph rewrite rules (`union`, `intersection`, `exclusion`, and folder parent arrows), accelerating deep group trees via the **Leopard** index, and preventing stale-read **"New Enemy"** bugs via opaque causal consistency tokens called **Zookies**.

If Alice removes Bob from a confidential folder and immediately uploads a new salary spreadsheet, an eventually consistent authorization read at an older snapshot could wrongly let Bob read the new spreadsheet. Zookies prevent that by letting writes stamp a causal token that subsequent reads require the authorization engine to evaluate **at least as freshly as**.

## OpenFGA vs SpiceDB for RAG authorization (verified Dec 31, 2026)

Both **OpenFGA** (a CNCF Incubating Apache-2.0 project backed by [Auth0 / Okta](https://auth0.com/ai/docs/intro/authorization-for-rag)) and **SpiceDB** (an Apache-2.0 Zanzibar implementation by AuthZed) model these graphs cleanly. Their APIs, hard limits, and consistency guarantees diverge in ways that directly shape your RAG pipeline.

| Capability / specification | OpenFGA (CNCF Incubating, Apache-2.0) | SpiceDB / AuthZed (Apache-2.0 core; Materialize & Audit on Dedicated/Enterprise) |
| --- | --- | --- |
| **Single permission check** | `Check` (`POST /stores/{store_id}/check`) | `CheckPermission` (gRPC / HTTP v1) |
| **Bulk / batch check** | `BatchCheck` (requires unique `correlation_id` ≤ 36 chars per item) | `CheckBulkPermissions` (returns ordered results + `checked_at` `ZedToken`) |
| **Batch check cap** | Default **50** checks/request (`OPENFGA_MAX_CHECKS_PER_BATCH_CHECK=50`; docs note `< 10` checks may run faster as parallel `Check` calls) | Hard-coded **`10,000`** checks/request (`maxBulkCheckCount = 10000`) |
| **Reverse lookup (objects for user)** | `ListObjects` (default cap **1,000**, `3s` deadline, concurrent pipeline on by default) + `StreamedListObjects` (unbounded count, still bound by `3s` deadline) | `LookupResources` (streaming RPC, default `1,000`/page; AuthZed recommends switching away above **~10,000** accessible resources without Materialize) |
| **Forward lookup (users for object)** | `ListUsers` (default cap `1,000`, `3s` deadline) | `LookupSubjects` (streaming RPC; supports wildcard exclusions) |
| **Change stream & audit** | `ReadChanges` (tuple mutation log, default page size `100`) | `Watch` (open-source streaming mutations from a `ZedToken`). **Audit Logging** (CloudEvents → S3/Kinesis/Pub/Sub) is AuthZed Cloud/Dedicated/Enterprise only. |
| **Consistency enum / modes** | `ConsistencyPreference`: `UNSPECIFIED`, `MINIMIZE_LATENCY` (default), `HIGHER_CONSISTENCY` (bypasses cache) | `Consistency`: `minimize_latency` (default quantized window, ~5s), `at_least_as_fresh(ZedToken)`, `at_exact_snapshot(ZedToken)`, `fully_consistent` |
| **Zookies / consistency tokens** | **Not implemented** (listed under *"Future work"* in OpenFGA docs updated September 2026) | **Native `ZedToken`** returned on writes and checks |
| **Caching defaults** | **Disabled by default** (hits datastore directly until `check-query-cache-enabled` is turned on; default TTL `10s`) | Multi-layer dispatch and namespace caching **enabled by default**, bounded by quantization window |
| **Leopard-style precomputation** | None built-in (concurrent pipeline `ListObjects` only) | **AuthZed Materialize** (AuthZed **Dedicated only**): **Accelerated Queries** GA Sep 10, 2026; **Event Streams** (`WatchPermissionSets`) in Early Access as of December 2026 |

Two consistency caveats from the primary docs are mandatory reading before choosing either engine:

1. **OpenFGA caching vs Zookies:** Per [OpenFGA's consistency documentation](https://openfga.dev/docs/interacting/consistency), OpenFGA disables caching by default (giving strong datastore consistency at low-to-moderate QPS). Once you enable query caching, OpenFGA still lacks Zookies as of December 2026—so to avoid stale reads immediately after an ACL revocation, track `last_acl_modified_at` per tenant, user, or document in your app store and pass `ConsistencyPreference.HIGHER_CONSISTENCY` during the cache TTL window (or enable `cache-controller-enabled` invalidation polling).
2. **SpiceDB `fully_consistent` on CockroachDB:** Per [AuthZed's SpiceDB consistency guide](https://authzed.com/docs/spicedb/concepts/consistency), passing `fully_consistent` does **not** guarantee read-after-write consistency on CockroachDB because `cluster_logical_timestamp()` on one node can lag another node's commit timestamp by up to CockroachDB's `max_offset` (`500 ms` default). Always store the `written_at` `ZedToken` from relationship writes and pass `at_least_as_fresh(ZedToken)` on subsequent checks.

### Modeling hierarchical RAG permissions cleanly

Notice the tuple ordering difference between the two engines: OpenFGA APIs write `(user, relation, object)`, while Zanzibar and SpiceDB write `(resource, relation, subject)`. Both express folder inheritance, nested groups, explicit denies, and conditional expiry concisely:

```dsl
# OpenFGA schema 1.1 (folder inheritance + nested groups + deny + expiry condition)
model
  schema 1.1

type user

type group
  relations
    define member: [user, group#member]

type folder
  relations
    define parent: [folder]
    define viewer: [user, group#member]
    define can_view: viewer or can_view from parent

type document
  relations
    define parent: [folder]
    define owner: [user]
    define viewer: [user, group#member, user with non_expired_grant]
    define blocked: [user]
    define can_view: (owner or viewer or can_view from parent) but not blocked

condition non_expired_grant(current_time: timestamp, expires_at: timestamp) {
  current_time < expires_at
}
```

```zed
// SpiceDB schema (equivalent folder inheritance + nested groups + deny + caveat)
definition user {}

definition group {
  relation member: user | group#member
}

definition folder {
  relation parent: folder
  relation viewer: user | group#member
  permission view = viewer + parent->view
}

caveat not_expired(current_time timestamp, expires_at timestamp) {
  current_time < expires_at
}

definition document {
  relation parent: folder
  relation owner: user
  relation viewer: user | group#member | user with not_expired
  relation blocked: user
  permission view = (owner + viewer + parent->view) - blocked
}
```

If you plan to accelerate SpiceDB checks or stream denormalized permission sets with [AuthZed Materialize](https://authzed.com/blog/authzed-materialize-generally-available) (Dedicated only; Accelerated Queries reached GA on September 10, 2026 while Event Streams remains in Early Access as of December 2026), note its strict schema constraint: **watched Materialize permission paths cannot traverse caveats, wildcard subjects (`user:*`), `.all` intersections, or expiring relationships**, and Materialize retains change events for up to 24 hours.

## Why both pure post-filtering and reverse-lookup pre-filtering break

Engineers building permission-aware RAG usually try one of two textbook approaches first—and both hit hard walls in production.

### Pattern 1: Post-filtering (`Check` / `CheckBulkPermissions` after top-K search)

You run an unfiltered vector query for top-`K'` chunks (say `K' = 50`), call OpenFGA `BatchCheck` or SpiceDB `CheckBulkPermissions` on the candidate document IDs, and drop anything denied.

- **Recall collapse ("empty context"):** Whenever access is skewed—a contractor can view `0.5%` of the company drive, or executive/HR documents dominate the semantic cluster around *"Q4 bonus targets"*—every single one of the top 50 or top 200 matches can be unauthorized. Over-fetching `K * multiplier` still fails arbitrarily under topic-correlated skewness, returning zero chunks or triggering slow iterative pagination loops that destroy p99 latency.
- **Wasted compute and side channels:** You burn HNSW graph hops on forbidden documents, and if you expose hit counts, pagination gaps, or response-time differences while looping to fill `K` slots, you leak the *existence* of confidential documents.

### Pattern 2: Reverse-lookup pre-filtering (`ListObjects` / `LookupResources` → `doc_id IN [...]`)

You ask the ReBAC engine for every document ID the user can view, then pass `doc_id IN [...]` as a metadata filter into the vector database. Both [OpenFGA's RAG authorization guide](https://openfga.dev/docs/use-cases/rag-authorization) and [AuthZed's list-endpoint modeling guide](https://authzed.com/docs/spicedb/modeling/protecting-a-list-endpoint) warn that this pattern breaks quickly as accessible corpora grow:

- **ReBAC lookup caps:** OpenFGA `ListObjects` caps at **1,000** objects by default (with a `3s` deadline; `StreamedListObjects` removes the count cap but still runs under the `3s` deadline). AuthZed explicitly advises switching away from SpiceDB `LookupResources` above **~10,000** accessible resources (unless backed by Materialize Accelerated Queries).
- **Vector DB filter limits:** [Pinecone](https://docs.pinecone.io/reference/api/database-limits/operation-limits) rejects `$in`/`$nin` arrays larger than **10,000** values with `HTTP 400` and caps upsert payloads at `2 MB` and filterable metadata at `40 KB`/record. Elasticsearch caps `terms` queries at **65,536** terms (`index.max_terms_count`; integer/long IDs can escape via `bitmap_terms`, while raising `max_terms_count` pressures JVM heap).

Reverse-lookup pre-filtering is clean and exact **only** when a user's accessible set is guaranteed small (`< 1,000–10,000` documents), such as single-customer portals or tightly scoped project workspaces.

## The enterprise default: 2-stage hybrid enforcement

To support users who can read 500,000 to 10,000,000+ documents across Drive, SharePoint, Jira, and Slack without triggering million-row vector rewrites on folder-ACL edits, use **2-stage hybrid enforcement**:

```text
User Query (with verified OAuth/OBO human identity)
   │
   ├─► [1] Resolve compact coarse principals (5–200 items: tenant, groups, root folders)
   │        via IdP claims / ReBAC LookupResources(user, member, group)
   │
   ├─► [2] Stage 1: Pre-filtered Hybrid Retrieval (IDENTICAL filter on BOTH legs)
   │        ├── Dense Vector Leg  (tenant_id == T AND acl_principals INTERSECTS P)
   │        └── Sparse BM25 Leg   (tenant_id == T AND acl_principals INTERSECTS P)
   │                    │
   │                    ▼  RRF Fusion (Top-K' = 30–100 candidate chunks)
   │
   ├─► [3] Stage 2: Fail-Closed ReBAC Bulk Verification (BEFORE reranker & LLM)
   │        OpenFGA BatchCheck (batches ≤ 50) OR SpiceDB CheckBulkPermissions
   │        (with at_least_as_fresh(ZedToken) / HIGHER_CONSISTENCY on fresh revokes)
   │        → enforces explicit denies (- blocked), caveats, doc overrides, live revokes
   │
   ├─► [4] Cross-Encoder Rerank on verified-authorized chunks only → Top-N
   │
   └─► [5] LLM Synthesis + Decision-Only Audit Log (no raw sensitive text)
```

Why Stage 1 + Stage 2 beats pure denormalized ACL metadata alone:

1. **Compact filter arrays:** Even an executive who can view 2 million files usually belongs to 10–200 groups, teams, or top-level spaces. Passing 100 coarse `acl_principals` fits effortlessly inside every vector database's metadata filter limit.
2. **Zero folder-ACL write storms:** Because chunks store coarse inheritance boundaries (`tenant_id`, top-level `folder_id` or `space_id`, and direct coarse `acl_principals`) rather than expanded per-user ID lists, adding a user to `group:eng` updates **one tuple** in OpenFGA/SpiceDB instead of rewriting 500,000 vector records.
3. **Fail-closed real-time exactness:** Stage 2 checks the surviving 30–100 candidate document IDs directly against the live ReBAC graph. Even if an employee was explicitly added to `blocked`, lost access 200 milliseconds ago, or failed a time/region caveat before async index sync finished, Stage 2 drops the chunk deterministically before it touches a reranker or LLM prompt.

## Filtered vector search engines: exact mechanics and limits (verified Dec 31, 2026)

Stage 1 pre-filtering only prevents recall collapse if your search engine handles selective filters over HNSW graphs cleanly. Older HNSW indexes suffered severe graph disconnection under restrictive ACL filters (causing sparse or empty returns). Every major engine shipped major fixes by late 2026—with distinct tuning flags you must configure explicitly (compare our [vector search at scale](/guides/database/vector-search-at-scale) and [best vector database](/guides/database/best-vector-database-2026) guides):

| Engine | Filtered-ANN architecture | Verified December 2026 limits & tuning flags | Key ACL gotcha |
| --- | --- | --- | --- |
| **[Qdrant](/tools/qdrant)** (`v1.16` → `v1.20.4`) | Filterable HNSW (extra per-field edges) + **ACORN-1** search-time neighbor-of-neighbor traversal + **PiPNN** default builds (`v1.20.4`, Dec 2026) + Tiered Multitenancy | `params.acorn: { enable: true, max_selectivity: 0.4 }`; build `keyword` payload indexes with `is_tenant: true` before ingestion | [Qdrant's August 2026 benchmark](https://qdrant.tech/articles/filtered-vector-search-acorn/) proves Filterable HNSW adds `4.4x–5.6x` build time per single field and **does not add edges for multi-field `AND` filters** (`acl_principals AND doc_type AND date`). Enable **ACORN-1** for compound ACL queries. |
| **[Weaviate](/tools/weaviate)** (`v1.34` → `v1.41`) | Pre-filtering via Roaring Bitmaps (`RoaringSet`) → exact flat scan below `flatSearchCutoff` → constrained HNSW via `filterStrategy` + **`v1.41` Namespaces** (Dec 15, 2026) | `vectorIndexConfig.filterStrategy`: `acorn` (default since v1.34), **`pathseer`** (added in [Weaviate 1.40, Oct 2026](https://weaviate.io/blog/weaviate-1-40-release), SIGMOD 2026, zero-reindex), or legacy `sweeping` | `pathseer` beats or matches `acorn` on random, topical, and combined filters; `acorn` still wins on strongly negatively correlated filters. Still avoid massive raw `doc_id` arrays. |
| **[Pinecone](/tools/pinecone)** | Namespace isolation + inverted metadata pre-filter within a namespace | Hard limits ([updated Nov 2026](https://docs.pinecone.io/reference/api/database-limits/operation-limits)): **`40 KB`** filterable metadata/record, **`10,000`** values per `$in`/`$nin` (`HTTP 400`), `2 MB` upsert, `10,000` `top_k`, `4 MB` response | Pinecone explicitly documents that **queries scan the entire namespace regardless of filters**. Always isolate tenants into separate **namespaces** and filter by compact coarse groups, never per-doc ID lists. |
| **[PostgreSQL + pgvector](/tools/pgvector)** (`v1.0.0`, Dec 8, 2026) | Post-index filtering enhanced by **Iterative Index Scans** (default-on in `1.0.0` for PG 15+) + native Postgres Row-Level Security (RLS) or partitioned partial HNSW indexes | `SET LOCAL hnsw.iterative_scan = 'relaxed_order'` (or `'strict_order'`); `hnsw.max_scan_tuples = 20000`; `hnsw.scan_mem_multiplier = 1` | [`pgvector` `v1.0.0` (Dec 8, 2026)](https://github.com/pgvector/pgvector) enables iterative HNSW scans by default and drops PG 13/14 (requiring PG 15+); teams still on `0.8.x` (`v0.8.7`) must opt in explicitly or selective RLS silently returns fewer than `LIMIT k` rows. |
| **Elasticsearch** (adaptive kNN, scheduled default in ES 9.6) | `knn.filter` pre-filter OR per-query **adaptive pre/post kNN filtering** (with 1x retry + pre-filter fallback, [Oct 2026](https://www.elastic.co/search-labs/blog/knn-filter-post-filtering)) + Document-Level Security (DLS) | Default `terms` limit: **`65,536`** (`index.max_terms_count`); `bitmap_terms` escape hatch for `integer`/`long` fields; DLS auto-wraps both `standard` and `knn` sub-retrievers in `retriever.rrf` | Outer top-level `bool` filters post-filter kNN results; always place ACLs inside `knn.filter` or DLS so both lexical and dense legs filter before RRF fusion. |
| **[Milvus](/tools/milvus)** | Bitset pre-filtering before HNSW + opt-in `iterative_filter` hint for low-selectivity/complex scalar expressions | `search_params={"hints": "iterative_filter"}`; max `topK` `16,384`; `VARCHAR` field cap `65,535` bytes | Keep tenant isolation on partition keys and use `iterative_filter` when compound ACL + metadata filters drop selectivity sharply. |

### PostgreSQL RLS + pgvector checklist (for single-DB SaaS)

If your relational permission tables already live in PostgreSQL and you do not need cross-SaaS ReBAC graph traversal, Postgres RLS + `pgvector` gives you **zero-lag ACID consistency**—provided you avoid four classic planner traps:

```sql
BEGIN;
-- 1. Pooler-safe transaction-scoped identity (never plain SET with PgBouncer)
SET LOCAL app.current_tenant_id = 'tenant_acme';
SET LOCAL app.current_principals = 'user:alice,group:eng,folder:q4';
-- 2. Opt into iterative HNSW scan in pgvector 0.8.x so selective RLS fills LIMIT
SET LOCAL hnsw.iterative_scan = 'relaxed_order';
SET LOCAL hnsw.max_scan_tuples = 50000;  -- default 20000; raise for selective RLS

-- 3. In your CREATE POLICY definition, wrap current_setting() inside a scalar
--    subquery `(SELECT current_setting(...))` so Postgres evaluates it once
--    as an InitPlan instead of per row, and back predicates with B-tree / GIN indexes.
--    Execute the parameterized SELECT below as a separate protocol statement
--    within the same transaction, binding $1 to the query embedding.
WITH candidates AS MATERIALIZED (
  SELECT id, document_id, content, embedding <=> $1 AS distance
  FROM document_chunks
  ORDER BY distance
  LIMIT 20
)
SELECT id, document_id, content, distance
FROM candidates
ORDER BY distance + 0;  -- Re-sort exact distance when using relaxed_order on PG 17+
COMMIT;
```

Always benchmark plans under `SET ROLE app_user;` with `EXPLAIN (ANALYZE, BUFFERS)`. PostgreSQL superusers (and roles with `BYPASSRLS`) always bypass RLS even when `FORCE ROW LEVEL SECURITY` is enabled, and table owners also bypass RLS unless `FORCE ROW LEVEL SECURITY` is set, masking both sequential-scan regressions and security policy bugs during local dev.

## Comparing the five permission-aware RAG architectures

| Architecture | Mechanism | Practical ceiling (docs/user) | Recall & latency profile | Stale-revocation window | Best fit |
| --- | --- | --- | --- | --- | --- |
| **1. Post-filtering only** | Unfiltered Top-`K'` → `BatchCheck` / `CheckBulkPermissions` | Unlimited | High risk of empty-context recall collapse under access skew | Near-zero (with `ZedToken` / `HIGHER_CONSISTENCY`) | Broad-access corpora (`>30–50%` readable per user) only |
| **2. Reverse-lookup pre-filter** | `ListObjects` / `LookupResources` → `doc_id IN [...]` | **1,000–10,000** (`65,536` ES terms cap) | Exact within ceiling; hard failures or latency cliffs above 10k | Near-zero at lookup snapshot | Scoped customer portals and small project workspaces |
| **3. Hybrid 2-stage** *(enterprise default)* | Coarse tenant/group/folder pre-filter on dense + BM25 → fail-closed ReBAC bulk check on Top-`K'` | **500k – 10M+** (filter array holds only ~5–200 principals) | Predictable p99 latency; zero folder-ACL rewrite storms | Near-zero (Stage 2 catches revokes before index sync finishes) | Multi-source enterprise RAG (Drive, SharePoint, Jira, Slack) and agentic search |
| **4. Materialized ACL pre-filter** (e.g., AuthZed Materialize Event Streams or custom CDC) | Precomputed permission sets streamed into search/app DB for local JOIN / pre-filter | **Millions – Billions** | Lowest query-time latency (no query-time ReBAC hop) | Async compute lag (24h retention; no caveats/wildcards on Materialize watched paths) | Ultra-high-QPS search UIs (pair with Stage 2 check for strict compliance) |
| **5. Postgres RLS + pgvector (0.8+)** | Native `CREATE POLICY` + `hnsw.iterative_scan` + B-tree/partitioning | Single-DB SaaS (up to tens of millions of rows with partitioning) | Zero extra network hop; watch `max_scan_tuples` on `<0.1%` selectivity | **Zero** (ACID transactional with relational ACLs) | Mid-scale SaaS where relational ACL tables already live in Postgres |

## Four security leaks teams miss in hybrid and agentic RAG

Even teams that wire OpenFGA or SpiceDB correctly routinely introduce cross-user data leaks at four adjacent seams:

1. **Unfiltered BM25 / sparse legs in hybrid search:** In [hybrid search and reranking](/guides/concepts/hybrid-search-reranking), fusing dense vector results and BM25 lexical results via Reciprocal Rank Fusion (RRF) leaks exact-match sensitive strings (SSNs, codenames, invoice numbers) immediately if the ACL pre-filter wraps only the dense vector query and leaves BM25 unfiltered. Wrap **both** sub-retrievers identically before fusion.
2. **Running third-party rerankers before Stage 2 authorization:** Never pass unfiltered top-`K'` chunks to a hosted cross-encoder reranker before Stage 2 ReBAC checks. Doing so both sends unauthorized confidential text out to a third-party API and lets unauthorized chunks push authorized chunks out of the reranked top-`N`.
3. **Cross-user semantic and response caching:** If an executive asks *"What is our acquisition shortlist?"* and your semantic cache stores `(query_embedding → synthesized_answer)`, an intern asking a paraphrased version hits the cache and receives the executive's confidential answer without ever touching retrieval or ReBAC. Follow two hard rules: **never cache responses grounded in restricted or PII tiers**, and for lower-sensitivity cacheable tiers, either partition keys strictly by `(tenant_id, permission_scope_hash)` or cache only retrieval artifacts while re-running `CheckBulkPermissions` on every cached `source_doc_id` before serving.
4. **Shared superuser tokens in agentic search, MCP, and managed runtimes:** When an autonomous agent invokes a RAG MCP server, runs iterative query rewrites, or persists conversation memory across sessions, it must propagate the **calling human user's identity** via OAuth 2.1 and RFC 8693 Token Exchange (`sub` + `act` delegation—see our [MCP OAuth 2.1 and token exchange guide](/guides/ai-safety/mcp-oauth-2-1-and-vetting-mcp-servers)) into every tool call and memory read/write. Never authenticate a RAG tool with a shared service-account token, never write user-scoped retrieved facts into a team-shared memory store, and audit multi-user isolation on new managed agent runtimes—for example, AWS's December 28, 2026 preview of [Bedrock Managed Agents for OpenAI](/news/2026-12-29-aws-bedrock-managed-agents-openai-preview) explicitly documents that any IAM principal with BMA permissions in an account and Region can inspect every session and saved agent, meaning tenant/user isolation must be enforced outside the shared preview runtime.

## Stale-permission sync, revocation, and privacy-safe audit logging

Enterprise connectors for Google Drive (Changes API), SharePoint / Microsoft 365 (Graph change notifications + delta queries), Jira, and Slack need **two separate ingestion pipelines**: a content pipeline (parse, chunk, embed) and a fast **ACL mutation pipeline** (write/delete ReBAC tuples and update coarse index tags only when a document moves across coarse folders or workspaces).

Because SaaS webhooks routinely drop, duplicate, or arrive out of order—and nested IdP group removals in Okta or Entra ID do not trigger per-file SharePoint or Drive webhooks—always pair **event-driven webhooks** (seconds-level revocation) with **idempotent periodic delta reconciliation sweeps**.

On revocation, execute four steps in order:

1. Delete the relationship tuple (or write a `blocked` tuple) in OpenFGA or SpiceDB.
2. Record the returned SpiceDB `ZedToken` (or `last_acl_modified_at` timestamp for OpenFGA) in a fast session/tenant store so subsequent checks immediately pass `at_least_as_fresh(ZedToken)` or `HIGHER_CONSISTENCY`.
3. Subscribe a cache-invalidation consumer to SpiceDB `Watch` / OpenFGA `ReadChanges` to purge affected semantic cache entries and enqueue any coarse metadata updates.
4. Let Stage 2 fail-closed checks block any newly revoked document immediately while async vector-index re-tagging catches up.

Finally, design **audit logging** without creating a second unpermissioned leak (see also [data privacy for LLM apps](/guides/ai-safety/data-privacy-for-llm-apps)): log the request correlation ID, acting human principal (plus agent/delegation ID), ReBAC revision or `ZedToken`, checked document/chunk IDs, and allow/deny verdicts—and **do not log raw user queries, retrieved chunk text, or raw model answers** into general-access SIEM logs by default. Remember that SpiceDB's managed CloudEvents audit pipeline is available only on AuthZed Cloud, Dedicated, and Enterprise; self-hosted SpiceDB and OpenFGA deployments should emit structured authorization decision logs at the retrieval gateway itself.

## Continue exploring

- [Hybrid Search and Reranking for RAG](/guides/concepts/hybrid-search-reranking) — Combining dense vectors, BM25 sparse search, RRF fusion, and cross-encoder rerankers cleanly.
- [Vector Search at Scale: Indexing, Filtering, and Latency](/guides/database/vector-search-at-scale) — Deep dive into HNSW graph mechanics, quantization, and filtered-search tuning.
- [Data Privacy for LLM Apps: PII Redaction, Retention, and Governance](/guides/ai-safety/data-privacy-for-llm-apps) — Protecting sensitive payloads across model calls, logs, and enterprise compliance boundaries.
- [Capability-Based Prompt Injection Defense: CaMeL, Dual-LLM Isolation, and Information-Flow Control](/guides/ai-safety/camel-dual-llm-prompt-injection-defense) — Preventing retrieved untrusted chunks from exfiltrating authorized private context via agent tools.
