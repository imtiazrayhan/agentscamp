---
name: "Stripe MCP"
title: "Stripe MCP"
description: "Stripe's hosted MCP server at mcp.stripe.com — 150+ Stripe API methods via dynamic tools, docs search, OAuth/Agent keys, and Dashboard confirmations."
date: 2026-06-11
updated: 2026-11-30
reviewed: 2026-11-30
url: "https://docs.stripe.com/mcp"
pricing: "free"
category: "mcp"
repo: "https://github.com/stripe/ai"
license: "MIT"
os: ["Web", "macOS", "Windows", "Linux"]
color: "purple"
topics: ["mcp"]
tags: ["mcp", "stripe", "payments", "billing", "api"]
featured: false
sameAs:
  - "https://github.com/stripe/ai"
  - "https://docs.stripe.com/agents"
  - "https://docs.stripe.com/mcp"
related: ["guide:best-mcp-servers-2026", "guide:claude-code-mcp-setup", "agent:backend-developer", "agent:api-architect", "guide:claude-code-settings-permissions"]
alternativeTo: []
summary: "Stripe's official MCP server is hosted-only at mcp.stripe.com (Stripe deprecated the local @stripe/mcp package on November 4, 2026). Four dynamic API meta-tools expose 150+ Stripe API methods alongside docs search, implementation planning, and analytics, secured by OAuth or Agent API keys (non-agent keys lose access January 11, 2027) and Dashboard Human Confirmation."
faq:
  - q: "How do I add the Stripe MCP server to Claude Code?"
    a: "Stripe recommends installing its official plugin (claude plugin install stripe@claude-plugins-official, or stripe agent setup via Stripe CLI), which configures https://mcp.stripe.com and installs Stripe Agent Skills. You can also register it directly with claude mcp add --transport http stripe https://mcp.stripe.com and complete OAuth via /mcp. The old local npx @stripe/mcp package was deprecated on November 4, 2026."
  - q: "What can agents do through Stripe MCP?"
    a: "Four dynamic API meta-tools (stripe_api_search, stripe_api_details, stripe_api_read, stripe_api_write) cover 150+ Stripe API methods — customers, PaymentIntents, Checkout, invoices, subscriptions, coupons, refunds, disputes, Radar, webhooks, Tax, Issuing, and v2 Money Management — alongside search_stripe_documentation, stripe_implementation_planner, stripe_analytics (preview), atlas_company_formation, and Treasury tools."
  - q: "Is the Stripe MCP server safe to use on a live account?"
    a: "Use sandbox/test mode first; in live mode, authenticate via OAuth (14-day max session expiry, revocable by org admins) or an Agent API key scoped to the minimum permissions — note that starting January 11, 2027, Stripe MCP stops accepting full-access secret keys and non-agent restricted API keys. Sensitive mutations (like refunds via stripe_api_write or Treasury transfers) also trigger Stripe's Dashboard Human Confirmation link (24-hour expiry)."
audience: ["developers", "founders"]
---

Stripe MCP puts the payments stack within the agent's reach — both halves of it. The **knowledge half**: `search_stripe_documentation` and `stripe_implementation_planner` ground integration work in current Stripe docs instead of training-data memory. The **operations half**: four dynamic API meta-tools expose 150+ Stripe API methods (customers, invoices, payment links, subscriptions, refunds, disputes, webhooks, Tax, Issuing, and v2 Money Management), gated by OAuth or Agent API keys plus native Dashboard Human Confirmation on sensitive mutations.

## Highlights

- **Four dynamic API meta-tools** — `stripe_api_search`, `stripe_api_details`, `stripe_api_read`, and `stripe_api_write` cover 150+ Stripe API methods without bloating agent context with dozens of separate endpoint schemas.
- **Docs search, planner, and analytics** — `search_stripe_documentation`, `stripe_implementation_planner`, `stripe_analytics` (preview as of November 2026 for natural-language SQL/metrics), `atlas_company_formation`, and Treasury tools.
- **OAuth & Agent API keys (Jan 11, 2027 cutoff)** — interactive clients authenticate via OAuth (14-day max session expiry, org-wide admin live/sandbox toggles); autonomous clients and Connect platforms (`Stripe-Account` header) use **Agent API keys**. Starting January 11, 2027, Stripe MCP stops accepting full-access secret keys and non-agent restricted API keys (`401`).
- **Native Dashboard Human Confirmation** — sensitive mutations (such as refunds via `stripe_api_write` or Treasury transfers) generate a Stripe Dashboard approval link with a 24-hour expiry before executing.
- **Hosted-only with official plugin & skills** — served at `https://mcp.stripe.com` (public preview as of November 2026); the old local `@stripe/mcp` npm package and `@stripe/agent-toolkit` adapters were deprecated on November 4, 2026, and `stripe/ai` now ships Stripe's official agent plugins, Agent Skills, and benchmarks (usage billing moved to Stripe Token Billing).

## In an AI-assisted workflow

```bash
# Recommended: installs hosted mcp.stripe.com + Stripe Agent Skills
claude plugin install stripe@claude-plugins-official
# Or register the hosted MCP server directly:
claude mcp add --transport http stripe https://mcp.stripe.com
# /mcp → stripe → Authenticate, then:
# > Build the upgrade flow: create a "Pro Annual" price, generate a payment
# > link, and check the docs for the right webhook events to handle
```

The integration-building loop is the sweet spot: the agent consults the docs and implementation planner tools while wiring your code, then exercises the API in sandbox mode to verify its own work.

> [!WARNING]
> These tools move money. Develop against sandbox/test mode; in live mode, authenticate with OAuth or a scoped **Agent API key** (non-agent restricted keys and full secret keys stop working on Stripe MCP on January 11, 2027), rely on Dashboard Human Confirmation for refunds and transfers, and add `ask` [permission rules](/guides/configuration/claude-code-settings-permissions) on `mcp__stripe__stripe_api_write`.

## Good to know

The hosted server at `https://mcp.stripe.com` is a free Stripe service (public preview as of November 2026; standard Stripe processing fees apply to transactions, not to MCP tooling). The companion `stripe/ai` repository is MIT-licensed and now focuses on official Stripe agent plugins (`stripe agent setup`), Agent Skills, and benchmarks — the older `@stripe/mcp`, `@stripe/agent-toolkit`, `@stripe/ai-sdk`, and `@stripe/token-meter` packages were formally deprecated on November 4, 2026 with no further updates or security fixes.
