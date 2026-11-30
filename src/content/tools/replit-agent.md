---
name: "Replit Agent"
description: "Replit's AI agent that builds, runs, and deploys full-stack apps from a prompt inside the Replit cloud IDE."
date: 2026-06-03
updated: 2026-11-30
reviewed: 2026-11-30
url: "https://replit.com"
pricing: "paid"
category: "app-builder"
color: "orange"
topics: ["coding-languages"]
tags: ["cloud-ide", "agent"]
featured: false
related: ["tool:bolt", "tool:lovable", "tool:v0"]
alternativeTo: ["bolt", "lovable", "v0", "devin"]
summary: "Replit Agent is the AI builder inside Replit's cloud IDE (and Replit Desktop): describe an app and it scaffolds, runs, and deploys it with database, auth, and hosting built in. Agent 4 adds Design Canvas, concurrent forks, multi-agent Missions, and Free/Power/Max modes; Replit retired its free Starter tier in Nov 2026 in favor of a 3-day Core trial."
faq:
  - q: "What is Replit Agent?"
    a: "Replit Agent is the AI builder inside Replit's cloud IDE and Replit Desktop app. You describe an app in plain language and the agent scaffolds the project, writes the code, installs packages, runs the app, and can publish it to a live URL — with database, auth, hosting, and monitoring provisioned for you. The current generation is Agent 4."
  - q: "How much does Replit Agent cost?"
    a: "As of November 2026 from replit.com/pricing, Replit discontinued its free Starter plan for new builders (replacing it with a 3-day free trial of Replit Core; legacy Starter users keep limited Free Mode and one 30-day published app). Core is $20/month ($18/month annual) with $20 in monthly credits, a no-cost Free Mode allowance (up to 30 hours chat / 60 projects), up to 5 builders, 1 active background task, and 7-day DB rollback. Pro starts at $100/month ($90/month annual, scaling through $215, $425, $825, and $2,000/mo credit tiers), adding 2-month credit rollover, 10 parallel tasks, up to 15 builders, 28-day DB rollback, and priority support. Enterprise is custom (self-serve upgrades, SSO/SAML, SCIM, SIEM audit logs, single-tenant/private networking, warehouse connectors)."
  - q: "Do Replit credits roll over?"
    a: "On Core, no — monthly credits expire each billing cycle. On Pro, unused monthly credits roll over for two months. Credits are a shared pool covering paid Agent modes (Power/Max), hosting, database compute, and data transfer, with effort-based checkpoint billing."
audience: ["founders"]
---

Replit Agent is the AI builder inside Replit's browser-based cloud IDE. You describe an app in plain language and the agent scaffolds the project, writes the code, installs packages, runs the app, and can push it to a live URL — all without leaving the browser or configuring a local environment. The infrastructure (database, auth, hosting, monitoring) is provisioned for you, so a prompt can go from idea to deployed app in one session.

It is aimed at builders who want the whole loop — generation, execution, and hosting — in one place: founders prototyping a product, non-developers shipping internal tools, and developers who want a throwaway environment that is already wired up. The current generation ships as **Agent 4**.

## Highlights

- **Prompt to running app** — describe what you want and the agent generates a full-stack project, installs dependencies, and runs it so you can see it working immediately.
- **Built-in deployment and hosting** — publish to a live URL, attach a custom domain, and let Replit handle scaling, with auth and a PostgreSQL database available out of the box.
- **Design Canvas** — Agent 4 adds an infinite design board for tweaking layouts and UI visually while the agent builds other parts of the app concurrently; changes apply directly to the codebase.
- **Concurrent task execution** — Agent 4 splits work into independent forks that run in parallel (authentication, database, frontend), then merges the results, so complex apps build faster.
- **Agent modes, Missions & Agent Browser** — Agent 4 splits execution into **Free Mode** (no-cost allowance on Core/Pro), **Power Mode**, and **Max Mode** (effort-based checkpoint billing with confirmation before paid actions); **Missions** (November 2026) orchestrates multi-agent goals with budgets and approval boundaries, and **Agent Browser** navigates external websites.
- **Integrations & warehouse connectors** — connect to external services (Stripe, OpenAI, Notion, Linear) through a credential UI, plus Enterprise connectors for Snowflake, BigQuery, Databricks, Microsoft Fabric, and Hex.

## In an AI-assisted workflow

Replit Agent fits the "zero to deployed" end of the spectrum, where you want infrastructure handled for you rather than editing files on your own machine. A typical loop is to prompt the agent for a first version, watch it build and run, then iterate in plain language and ship.

```text
Build a feedback board where users sign in, post ideas,
and upvote them. Use a Postgres table for ideas and votes,
then deploy it.
```

The agent scaffolds the app, provisions the database, runs it for review, and — once you confirm — publishes it to a live URL.

> [!TIP]
> Treat the first prompt like a spec: name the data model, the auth requirement, and whether you want it deployed. The more concrete the prompt, the fewer checkpoints the agent burns getting there.

## Good to know

Replit runs in the browser and mobile apps with nothing to install, and also ships **Replit Desktop** (Local Work GA across macOS, Windows, and Linux as of November 2026). Pricing as of November 2026 from `replit.com/pricing`: Replit discontinued the free Starter tier for new builders, replacing it with a **3-day free trial of Replit Core** (legacy Starter accounts retain limited Free Mode and one published app that stays live for 30 days). **Core** ($20/month, or $18/month billed annually) includes **$20 in monthly credits**, a no-cost Free Mode allowance (up to 30 hours of chat and 60 projects), up to 5 builders, 1 active background task, 7-day DB rollback, unlimited workspaces/published apps, and AI-powered technical support. **Pro** starts at **$100/month** ($90/month annually) and scales up through $215, $425, $825, and $2,000/month credit tiers — adding **2-month credit rollover**, 10 parallel tasks, up to 15 builders, 28-day DB rollback, and priority support-engineer access. **Enterprise** (custom, with self-serve upgrades) adds unlimited seats, SSO/SAML, SCIM, SIEM audit logs, Enterprise Security Center (CVE/SBOM), single-tenant/private networking options, and data warehouse connectors.

> [!WARNING]
> Credits are a shared pool covering paid Agent modes (Power/Max), hosting, database compute, and data transfer — Core credits expire each billing cycle, while unused Pro credits roll over for two months. Replit uses effort-based pricing per checkpoint: simple edits are cheap, but complex multi-component builds cost proportionally more, so real monthly spend depends heavily on how much you build and how ambitious your prompts are.

Compare Replit Agent against [Bolt](/tools/bolt), [Lovable](/tools/lovable), and [v0](/tools/v0), or browse [Replit Agent alternatives](/tools/replit-agent/alternatives) to weigh hosted full-stack builders by pricing and export control.
