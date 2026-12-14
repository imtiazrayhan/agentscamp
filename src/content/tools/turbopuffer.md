---
name: "turbopuffer"
title: "turbopuffer"
description: "A serverless vector and full-text search database built on object storage (S3/GCS/Azure) — usage-based pricing, hybrid search, and low cost per GB at scale."
url: "https://turbopuffer.com"
date: 2026-06-24
updated: 2026-11-30
reviewed: 2026-11-30
pricing: "paid"
category: "platform"
sameAs: ["https://turbopuffer.com", "https://turbopuffer.com/docs", "https://turbopuffer.com/blog", "https://x.com/turbopuffer"]
color: "blue"
topics: ["rag-retrieval", "mlops-ai-infra"]
audience: ["ai-engineers"]
tags: ["vector-database", "search", "serverless", "retrieval", "hybrid-search"]
featured: false
alternativeTo: ["pinecone", "qdrant", "weaviate", "lancedb", "pgvector"]
summary: "turbopuffer is a serverless vector and full-text search database built from first principles on object storage (S3, GCS, Azure Blob). Vectors and BM25 indexes live durably in cheap object storage and are cached on NVMe/RAM only when queried, so storage cost stays low at very large scale while hot data still serves fast. Pricing is usage-based across storage, writes, and queries."
related: ["guide:best-vector-database-2026", "guide:vector-search-at-scale", "guide:pgvector-vs-pinecone", "guide:how-embeddings-work", "guide:hybrid-search-reranking"]
faq:
  - q: "What is turbopuffer?"
    a: "turbopuffer is a serverless vector and full-text search database built from first principles on object storage (S3, GCS, or Azure Blob). Your vectors and BM25 indexes are stored durably and cheaply in object storage, and pulled into an NVMe SSD and RAM cache only when queried — so storage stays inexpensive at very large scale while frequently accessed (warm) data still serves with low latency. It supports vector search, full-text/keyword search, and hybrid search, with namespaces for multi-tenancy."
  - q: "Is turbopuffer free, and how is it priced?"
    a: "turbopuffer is a proprietary, usage-based SaaS with no perpetual free tier — you pay separately for storage (up to $0.33/GB), writes (up to $2.00/GB), and queries (up to $1.00/PB logical bytes), positioned as roughly 10x cheaper than RAM-first vector databases at scale. As of November 2026, plans carry monthly minimums: Launch ($16/month, all DB features, SOC 2, GDPR DPA), Scale ($256/month, adding HIPAA BAA, SSO, audit logs, IP allowlisting), and Enterprise ($4,096+/month with 35% usage premium, adding single-tenancy, BYOC, private networking, CMEK, and 99.95% SLA)."
  - q: "How does turbopuffer compare to Pinecone?"
    a: "Both are managed, serverless vector search services, but the architectures differ. turbopuffer keeps data in object storage and caches hot data on NVMe/RAM, which makes cost-per-GB very low for large or mostly-cold corpora and many namespaces, at the cost of higher latency on cold reads. Pinecone is a more established managed service with its own serverless model. Choose turbopuffer when storage cost at scale and per-tenant isolation matter most; benchmark both on your own recall and latency targets."
---

turbopuffer is a **serverless vector and full-text search database built from first principles on object storage** (S3, Google Cloud Storage, or Azure Blob). Instead of keeping every vector in RAM, it stores your vectors, BM25 indexes, and metadata durably in cheap object storage and pulls data into an NVMe SSD and memory cache only when it's queried. The result is that storage cost stays low even at very large scale, while frequently accessed ("warm") data still serves with low latency.

It's aimed at teams that want low-cost vector search at scale — large RAG corpora, product search, and recommendation systems — especially when data outgrows a RAM-first database's price tag. The core tradeoff is latency: warm queries are fast, but the first ("cold") read of a namespace pays an object-storage round-trip. In a RAG or AI workflow, turbopuffer is the retrieval layer: you can bring your own embeddings or use turbopuffer's **native embeddings** (launched September 2026, embedding text inline on writes and queries), upsert into a namespace, and query by dense vector, sparse vector, or keyword to fetch context before generation.

## Highlights

- **Object-storage-backed & v3 engine** — vectors and indexes live durably in S3/GCS/Azure Blob, so storage cost per GB stays low without pinning everything in RAM; turbopuffer's redesigned **v3 fully vectorized query engine** began rolling out namespace by namespace in October–November 2026.
- **Vector, sparse, & full-text (hybrid) search** — combine dense ANN search, sparse vectors (`SparseKNN`), BM25, and regex/trigram full-text search in one engine, with optional **native embeddings** (`["Embed", "..."]`) so you can skip a separate embedding pipeline.
- **Usage-based pricing** — storage (≤$0.33/GB), writes (≤$2.00/GB), and queries (≤$1.00/PB) are billed separately (as of November 2026), keeping mostly-cold datasets cheap; positioned as roughly 10x cheaper than RAM-first systems at scale.
- **Namespaces for multi-tenancy** — partition data into many independent namespaces, a natural fit for per-customer or per-tenant isolation at scale.

## In an AI-assisted workflow

Use turbopuffer as the retrieval store behind your generation step: write your chunks into a namespace (bring-your-own vectors as below, or pass raw text with native embeddings), then query by vector, BM25, and metadata filters to pull context.

```ts
// Upsert embedded chunks into a per-tenant namespace
await ns.write({
  upsert_rows: [
    { id: "doc-1", vector: embed(text), content: text, product: "billing" },
  ],
});

// Query by vector, then over-retrieve and rerank downstream
const results = await ns.query({
  rank_by: ["vector", "ANN", embed("How do I rotate API keys?")],
  filters: ["product", "Eq", "billing"],
  top_k: 20,
});
```

Compare it against other engines in [Best Vector Database (2026)](/guides/database/best-vector-database-2026).

> [!TIP]
> turbopuffer shines when you have many namespaces or tenants and care about cost-per-GB more than absolute lowest latency. Keep in mind that cold reads from object storage carry a latency penalty (a cold namespace pays an object-storage round-trip before the NVMe/RAM cache warms up), so size your latency budget around warm-vs-cold access patterns and verify current numbers on the official site.

## Good to know

turbopuffer is a proprietary, usage-based SaaS — there's no public source and no perpetual free tier. As of November 2026, plans start at **Launch** ($16/month minimum usage, all DB features, SOC 2, GDPR DPA), **Scale** ($256/month minimum, adding HIPAA BAA, SSO, audit logs, and IP allowlisting), and **Enterprise** (≥$4,096/month with a 35% usage premium, adding single-tenancy, BYOC, private networking, per-namespace CMEK, and a 99.95% SLA), with official SDKs in TypeScript (`@turbopuffer/turbopuffer` 2.14.0) and Python (`turbopuffer` 3.1.0). For how object-storage-backed retrieval behaves as a corpus grows, see [Vector Search at Scale](/guides/database/vector-search-at-scale). For side-by-side switching trade-offs, browse [turbopuffer alternatives](/tools/turbopuffer/alternatives).
