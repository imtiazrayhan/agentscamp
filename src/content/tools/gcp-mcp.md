---
name: "Google Cloud MCP"
title: "Google Cloud MCP"
description: "Google Cloud's official managed remote MCP servers and open-source google/mcp catalog with IAM and audit logging."
date: 2026-12-16
reviewed: 2026-12-16
url: "https://docs.cloud.google.com/mcp/overview"
pricing: "free"
category: "mcp"
repo: "https://github.com/google/mcp"
license: "Apache-2.0"
os: ["Web", "macOS", "Windows", "Linux"]
color: "green"
topics: ["mcp", "devops-infra"]
audience: ["developers"]
tags: ["mcp", "gcp", "google-cloud", "cloud", "devops"]
featured: false
sameAs:
  - "https://github.com/google/mcp"
  - "https://github.com/googleapis/gcloud-mcp"
  - "https://docs.cloud.google.com/mcp/overview"
related: ["tool:cloudflare-mcp", "tool:aws-mcp", "tool:azure-mcp", "guide:best-mcp-servers-for-devops", "guide:deploy-remote-mcp-server", "agent:cloud-architect"]
alternativeTo: ["cloudflare-mcp", "aws-mcp", "azure-mcp", "vercel-mcp", "netlify-mcp"]
summary: "Google Cloud MCP pairs Google-managed remote MCP endpoints (Cloud Run GA, BigQuery, GKE, Compute Engine, Cloud SQL, Cloud Storage, Firestore, Spanner, and more) with the Apache-2.0 google/mcp open-source catalog (~4,800 GitHub stars as of December 2026). Managed endpoints enforce GCP IAM and Cloud Audit Logs."
faq:
  - q: "Does Google Cloud host managed remote MCP servers?"
    a: "Yes. Google Cloud provides managed remote MCP endpoints you enable per project — including Cloud Run (GA), BigQuery, Compute Engine, GKE, Cloud SQL, AlloyDB, Cloud Storage, Firestore, Spanner, Bigtable, and Google SecOps (Chronicle) — governed by IAM and audit logs."
  - q: "What is the difference between google/mcp and googleapis/gcloud-mcp?"
    a: "google/mcp is Google's central directory and reference repository listing both managed remote endpoints and open-source servers. googleapis/gcloud-mcp specifically provides the local/self-hosted gcloud CLI, observability, and storage MCP packages."
  - q: "Can I host my own custom MCP server on Google Cloud?"
    a: "Yes. Google Cloud publishes Cloud Run and GKE Autopilot deployment guides for running stateless Streamable HTTP MCP servers behind IAM authentication."
---

**Google Cloud MCP** combines Google-managed remote MCP servers hosted directly on GCP with an Apache-2.0 open-source catalog at `google/mcp` (about 4,800 GitHub stars as of December 2026) and `googleapis/gcloud-mcp` (about 970 stars). It is the closest architectural peer to [Cloudflare MCP](/tools/cloudflare-mcp) on the managed-remote side, while also letting teams host custom MCP servers on Cloud Run.

## Highlights

- **Per-product managed remote servers.** Instead of installing local binaries, enable Google-managed endpoints per GCP project over Streamable HTTP. Coverage spans Cloud Run (GA), BigQuery, Bigtable, Cloud Resource Manager, Cloud SQL (MySQL, PostgreSQL, SQL Server), AlloyDB, Compute Engine, GKE, Cloud Storage, Firestore, Spanner, Google SecOps (Chronicle), and the Developer Knowledge API.
- **Native IAM and Cloud Audit Logs.** Every managed endpoint inherits GCP IAM roles and project-level enable/disable controls, so platform teams can expose BigQuery read access without enabling Compute Engine mutations.
- **Open-source local and database packages.** When you want to run locally or self-host, `googleapis/gcloud-mcp` wraps `gcloud` CLI, Cloud Observability, and Cloud Storage, while `googleapis/genai-toolbox` provides MCP Toolbox for Databases across BigQuery, Cloud SQL, AlloyDB, Spanner, and Firestore.
- **Custom MCP hosting on Cloud Run.** Because Google Cloud aligns with stateless Streamable HTTP, teams already on GCP can deploy proprietary internal MCP servers to Cloud Run with scale-to-zero and IAM auth.

## In an AI-assisted workflow

Enable only the MCP servers a project requires (following the [Google Cloud MCP overview](https://docs.cloud.google.com/mcp/overview)), then point your MCP client at the managed endpoint with scoped IAM credentials or use the open-source `gcloud-mcp` package for local CLI-backed sessions.

For database-only workflows, start with MCP Toolbox for Databases (`googleapis/genai-toolbox`) rather than a broad `gcloud` server so the agent only executes parameterized, read-scoped queries.

## Trade-offs and when to skip

- **Multiple endpoints, not one 1k-token API server.** Unlike Cloudflare's single Code Mode endpoint covering 2,500+ endpoints, Google Cloud separates managed MCP servers by product (some GA like Cloud Run, others still in preview). Mounting five or six simultaneously increases startup schema overhead unless your client defers tool schemas.
- **Project-level enablement overhead.** Platform teams get strong governance, but individual developers must enable APIs and grant IAM permissions before a client can connect.
- **Skip it** if your workloads run on AWS, Azure, or Cloudflare. Compare [AWS MCP](/tools/aws-mcp), [Azure MCP Server](/tools/azure-mcp), [Cloudflare MCP](/tools/cloudflare-mcp), [Vercel MCP](/tools/vercel-mcp), and [Netlify MCP](/tools/netlify-mcp), or review [Cloudflare MCP alternatives](/tools/cloudflare-mcp/alternatives).
