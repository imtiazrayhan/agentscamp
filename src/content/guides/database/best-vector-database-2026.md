---
title: "Best Vector Database in 2027: pgvector vs Pinecone vs Qdrant vs Weaviate vs Milvus vs Chroma vs LanceDB"
seoTitle: "Best Vector Database in 2027: pgvector vs Pinecone vs Qdrant"
description: "A 2027 decision guide to vector databases — pgvector 1.0, Pinecone, Qdrant, Weaviate, Milvus, Chroma, and LanceDB compared by ops model and scale."
author: "Imtiaz Rayhan"
date: 2026-06-04
updated: "2026-12-30"
reviewed: "2026-12-30"
color: "green"
topics: ["data-ml", "rag-retrieval"]
audience: ["developers"]
tags: ["vector-database", "rag", "embeddings", "comparison", "tools"]
featured: true
summary: "There's no single best vector database in 2027 — choose by where you run (embedded, self-hosted server, or fully managed), whether you already run Postgres, and your scale. pgvector 1.0 (Dec 2026) wins if you already run Postgres; Pinecone for zero-ops managed; Qdrant/Weaviate/Milvus for open-source servers at scale; Chroma/LanceDB for embedded and multimodal workloads."
keyTakeaways:
  - "Pick along three axes: deployment (embedded vs. server vs. managed), scale (millions vs. billions of vectors), and whether your data already lives in Postgres."
  - "Already on Postgres? pgvector hit v1.0.0 on December 8, 2026—enabling iterative HNSW index scans by default to fix filtered-query recall drops, adding async I/O and vacuum progress, and requiring PostgreSQL 15+."
  - "Want zero ops? Pinecone is fully managed and serverless (with BYOC in your cloud account). Want open-source servers? Qdrant (default PiPNN indexing, Dec 2026), Weaviate (v1.41 Namespaces & decision-model rerankers, Dec 15), and Milvus (v2.6.28 / v3.0.8 hedged reads) scale from one container to a cluster."
  - "Prototyping or embedding in-process? Chroma (Python-first DX) and LanceDB (which launched its Realtime Engine and Lance 2.3 in December 2026 for streaming multimodal tables) need no separate server."
  - "Almost all of them now do hybrid (dense + sparse) search, quantization, and metadata filtering — the real differentiators are ops model, scale ceiling, and cost, not the feature checklist."
faq:
  - q: "What is the best vector database in 2027?"
    a: "There is no universal winner — it depends on your deployment model, scale, and existing stack. If you already run Postgres 15+, pgvector 1.0 (shipped December 8, 2026 with iterative HNSW scans on by default) is the pragmatic default. For fully managed zero ops, Pinecone leads. For self-hosted open-source servers, Qdrant, Weaviate (v1.41), and Milvus (for billion-scale) lead. For embedded no-server use, Chroma (DX) and LanceDB (on-disk, multimodal, Realtime Engine) stand out."
  - q: "Do I need a dedicated vector database, or is pgvector 1.0 enough?"
    a: "For most applications up to a few million vectors, pgvector 1.0 is enough — and December 2026's 1.0.0 release eliminated its worst RAG footgun by enabling HNSW iterative index scans by default so selective SQL WHERE filters no longer silently tank recall. Reach for a dedicated store when you outgrow a single Postgres node, need billion-scale sharding, or want native multi-tenant namespaces and built-in vectorization pipelines."
  - q: "What's the difference between an embedded and a server vector database?"
    a: "An embedded vector database (Chroma in-process, LanceDB) runs inside your application process and reads/writes local files or object storage — no separate service to deploy, ideal for prototypes, notebooks, and edge or single-node apps. A server vector database (Qdrant, Weaviate, Milvus, Pinecone) runs as its own network service, which is what you want for shared access, horizontal scale, and high availability."
  - q: "Which vector databases support hybrid search and metadata filtering?"
    a: "Nearly all of them entering 2027. Qdrant, Weaviate, Milvus, Pinecone, and pgvector (via SQL plus an FTS/BM25 column or pgvectorscale) all support combining dense similarity with sparse/keyword signals and filtering by metadata. Choose on operational model, scale, and cost rather than the hybrid-search checkbox."
related: ["guide:how-rag-works", "guide:choosing-embeddings-2026", "guide:hybrid-search-reranking", "tool:pgvector", "tool:pinecone", "tool:qdrant", "tool:weaviate", "tool:milvus", "tool:chroma", "tool:lancedb", "tool:mem0", "agent:vector-search-engineer", "skill:embedding-index-tuner", "command:scaffold-pgvector-schema"]
---

Once you've [chosen an embedding model](/guides/concepts/choosing-embeddings-2026) and [chunked your corpus](/guides/concepts/how-rag-works), the vectors have to live somewhere that can find the nearest matches to a query — fast, with filtering, at your scale. That somewhere is a **vector database**. Heading into **2027**, the choice is no longer about who has the longest feature list: every contender below supports approximate nearest-neighbour search, hybrid search, quantization, and metadata filtering. The decision is about **where you run it, at what scale, and what you already operate.**

This guide gives you the axes that matter and an honest read on the main options, updated for late-December 2026 releases across pgvector `1.0.0`, Qdrant, Weaviate `1.41`, Milvus, and LanceDB.

## Start with three questions, not a feature matrix

1. **Where does it run?** *Embedded* (in your app process, local files or object storage), a *self-hosted server* (you operate it), or *fully managed* (someone else operates it). This single choice eliminates most of the field.
2. **What's your scale?** Thousands to a few million vectors is a different problem from hundreds of millions to billions. Most apps live in the first bucket and over-buy for the second.
3. **What do you already run?** If your data already lives in Postgres, putting vectors there too removes an entire system from your architecture — one database, one backup, one transaction.

Answer those and the shortlist writes itself.

## The contenders

### Already on Postgres → pgvector 1.0

**[pgvector](/tools/pgvector)** is a Postgres extension that adds a `vector` type and HNSW/IVFFlat indexes. Its superpower isn't raw speed — it's that your embeddings sit **next to your relational data**, filterable with ordinary SQL `WHERE` clauses and consistent inside the same transaction. No second system, no sync pipeline, no separate backup.

On **December 8, 2026**, pgvector reached **`v1.0.0`** — fixing its most infamous production RAG trap by **enabling iterative index scans by default for HNSW** (so selective metadata filters keep scanning instead of returning too few rows), setting default IVFFlat probes to `sqrt(lists)`, adding asynchronous I/O for indexes and vacuuming progress reporting, adding `vector_dims` for `sparsevec`, and exposing GUC parameters in `EXPLAIN (SETTINGS)`. Note the upgrade floor: **`v1.0.0` drops PostgreSQL 13 and 14**, requiring **PostgreSQL 15+**. Also keep one dimension limit in mind: HNSW and IVFFlat indexes cover `vector` up to 2,000 dimensions and `halfvec` up to 4,000, so a 3,072-dimension embedding has to be stored as `halfvec` or Matryoshka-shortened before indexing. When a single node runs out of room, extensions like `pgvectorscale` (`StreamingDiskANN` plus binary quantization) push the ceiling higher before you have to leave Postgres at all. If you already run Postgres, **start here and only move when you have a measured reason to.** (To stand one up, see [Scaffold a pgvector Schema & HNSW Index](/commands/db/scaffold-pgvector-schema).)

### Zero ops, fully managed → Pinecone

**[Pinecone](/tools/pinecone)** is a fully managed, serverless vector database. You never run a node, tune an index, or page yourself at 3am — you call an API and pay for what you use. That's the whole pitch, and it holds up when engineering time is your scarce resource and "it's someone else's job to keep it up" is worth usage-based billing and the lack of a self-host escape hatch. The closest Pinecone gets is BYOC (Bring Your Own Cloud), which runs the data plane in your own AWS, GCP, or Azure account while Pinecone keeps managing the control plane, upgrades, and scaling; there is still no edition you operate yourself. Best when you want retrieval to be a managed dependency, not infrastructure you own.

### Open-source servers you control → Qdrant, Weaviate, Milvus

All three are open-source, self-hostable, and offer a managed cloud — the sweet spot when you want control, data residency, or cost-at-scale **and** an off-ramp to hosted.

- **[Qdrant](/tools/qdrant)** — Rust, lean and fast, with excellent payload filtering, hybrid search, and aggressive quantization (scalar, product, and binary, with on-disk storage). December 2026 updates (`v1.20.4`) enabled **PiPNN** by default for multi-fold faster HNSW index builds, added approximate sparse search for long sparse queries and per-shard quantization rescoring, and made hosted embedding models in Qdrant Cloud Inference free to use. Starts as one Docker container (`docker run -p 6333:6333 qdrant/qdrant`) and shards into a cluster; a great default open-source server.
- **[Weaviate](/tools/weaviate)** — Go, with built-in hybrid (vector plus BM25) search, model-provider integrations, and optional vectorization at import. Version **`v1.41`** (December 15, 2026) added **Namespaces** for cleaner multi-tenant/multi-team isolation inside one cluster, native **decision-model rerankers**, bounded rescoring for quantized vectors, and API key expiration, alongside previews of a built-in MCP server, MMR diversity search, and query profiling (as of December 2026). Strong when you want batteries included. (Weighing it against the managed option? [Weaviate vs Pinecone](/guides/comparisons/weaviate-vs-pinecone).)
- **[Milvus](/tools/milvus)** — built from the ground up for **billion-scale**, with a distributed, Kubernetes-native architecture separating storage and compute and a wide index menu (HNSW, IVF, FLAT, SCANN, DiskANN). December 2026 patches (`v2.6.28` and `v3.0.8`) expanded StructArray text matching, lowered default memory footprints, and enabled hedged reads and queue protection by default for high-load stability. Also ships Milvus Lite (`pip install "pymilvus[milvus-lite]"`) for local prototyping and Zilliz Cloud as the managed service.

### Embedded, no server → Chroma, LanceDB

- **[Chroma](/tools/chroma)** — Rust core with Python-first DX, running in-process to take you from `pip install` to a working retrieval demo in minutes. The default for prototypes, notebooks, and small apps. When you outgrow embedded it runs client-server (`chroma run --path <dir>`), ships a JavaScript client (`npm install chromadb`), and offers hosted, serverless Chroma Cloud.
- **[LanceDB](/tools/lancedb)** — embedded too, built on the columnar **Lance** format and designed to scale on local disk or object storage (S3) without a server. In December 2026, LanceDB launched its **Realtime Engine** (high-throughput streaming writes queryable in milliseconds across multi-billion-vector tables) alongside **Lance 2.3** for multimodal dataset generation and managed compaction. The embedded library is open source; distributed search and indexing are sold as LanceDB Enterprise.

## The seven at a glance (2027)

| Database | Written in | Licence | Runs embedded | Self-hosted server | Managed option |
| --- | --- | --- | --- | --- | --- |
| pgvector (`v1.0.0`) | C (Postgres extension) | PostgreSQL License | No (lives in your Postgres 15+) | Yes | Any managed Postgres that ships the extension |
| Pinecone | Closed source | Proprietary | No | No | Yes, serverless; BYOC in your cloud account |
| Qdrant (`v1.20.x`) | Rust | Apache-2.0 | No | Yes | Qdrant Cloud |
| Weaviate (`v1.41`) | Go | BSD-3-Clause | No | Yes | Weaviate Cloud |
| Milvus (`v2.6` / `v3.0`) | Go and C++ | Apache-2.0 | Milvus Lite | Yes | Zilliz Cloud |
| Chroma | Rust | Apache-2.0 | Yes | Yes | Chroma Cloud |
| LanceDB | Rust | Apache-2.0 | Yes | Not in the open-source library | LanceDB Enterprise |

Licences, languages, and releases are as listed on each project's repository and release notes in December 2026.

## A decision shortcut

- **You already run Postgres 15+ and have < a few million vectors** → **pgvector 1.0**.
- **You want zero operational burden, managed** → **Pinecone**.
- **You want an open-source server with fast indexing, filtering, and quantization** → **Qdrant**.
- **You want multi-tenant namespaces, modules, and built-in vectorization/reranking** → **Weaviate**.
- **You're genuinely at hundreds of millions to billions of vectors** → **Milvus**.
- **You're prototyping or need embedded/in-process** → **Chroma** (DX) or **LanceDB** (scale on disk/object storage and streaming multimodal workloads).

> [!TIP]
> The feature lists have converged — hybrid search, filtering, and quantization are table stakes now. Choose on **operational model and scale**, then confirm **recall on your own queries**: load a slice of your corpus, run your labeled query set, and measure recall@k. A store that wins a benchmark on someone else's data can still lose on yours.

> [!WARNING]
> Don't choose for a scale you don't have. A billion-scale distributed system is real operational weight — sharding, replication, monitoring, capacity planning. Most production RAG runs on a few hundred thousand to a few million vectors, where pgvector 1.0 or a single Qdrant node is faster to ship and cheaper to run than a cluster you don't need yet.

## Beyond the store: memory and tuning

A vector database stores and searches embeddings — it doesn't decide *what an agent should remember*. If you're building an assistant that needs persistent, per-user memory on top of retrieval, a memory layer like [Mem0](/tools/mem0) sits above your vector store and manages extraction and recall (see [Agent Memory Architecture](/guides/concepts/agent-memory-architecture)). And whichever store you pick, the index itself has knobs — HNSW graph parameters and quantization trade recall against speed and memory; the [Embedding Index Tuner](/skills/database/embedding-index-tuner) skill tunes them against your latency budget.

For the end-to-end retrieval build, the [vector-search-engineer](/agents/data-ai/vector-search-engineer) takes a corpus and a query set and returns a measured, filtered, hybrid retrieval setup on the store you chose.

## Continue exploring

- [Seed Data](/commands/db/seed-data) — Generate realistic, referentially consistent seed data and a re-runnable seed script from your schema with types, constraints, and foreign-key ordering respected.
