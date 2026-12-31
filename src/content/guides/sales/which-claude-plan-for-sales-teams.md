---
title: "Which Claude Plan Should a Sales Team Pay For in 2027?"
description: "Which Claude surface a sales team needs in 2027: unified Cowork sales plugin, shared Projects, CRM connectors, Claude Code for RevOps, and Team vs Enterprise."
author: "Imtiaz Rayhan"
date: 2026-09-10
updated: "2026-12-31"
reviewed: "2026-12-31"
color: "green"
depth: standard
topics: ["ai-at-work", "workflow-prompting"]
audience: ["sales"]
tags: ["claude", "plans", "sales", "cowork", "projects", "connectors"]
featured: false
seoTitle: "Which Claude Plan Should a Sales Team Pay For? (2027)"
seoDescription: "Unified Cowork, shared Projects, CRM connectors, mixed Team seats, or Claude Code for RevOps: match sales workflows to the right 2027 Claude plan."
keywords: ["claude plan for sales teams", "claude plan sales 2027", "claude cowork sales", "claude team plan sales", "which claude plan"]
summary: "Updated Dec 31, 2026 for 2027: Decide by surface before tier. Unified Cowork (merged into Claude chat on paid plans) runs Anthropic's sales plugin, shared Projects hold positioning and account context, MCP connectors reach your CRM, and Claude Code powers RevOps. Then size mixed Team seats vs Enterprise on the plans comparison page."
keyTakeaways:
  - "Pick the surface before the tier: sales teams resolve to four needs—the sales plugin in unified Cowork, shared account Projects, CRM/enrichment connectors, and a Claude Code seat for RevOps."
  - "Anthropic's open-source sales plugin (Apache-2.0, markdown/JSON) is built primarily for Cowork (now merged into unified Claude chat on Pro, Max, Ultra, Team, and Enterprise) and also runs in Claude Code."
  - "Connector cost is often gated on the vendor side—for example, Outreach's MCP server requires an active licensed seat plus the Amplify add-on—and custom remote MCP connectors require a paid Claude tier."
  - "Team (2–150 mixable Standard and Premium seats) lets you put reps on Standard seats, RevOps on a Premium seat, and unattended CRM hygiene jobs on API credits (with Team pooling up to $500/mo in eligible API credits)."
  - "Watch Q1 2027 org cutoffs: Enterprise auto-enables Opus/Sonnet 5.6 on Jan 5, 2027 unless opted out, and MCP server Skills default on for Team and Enterprise on Jan 21, 2027."
sources:
  - title: "knowledge-work-plugins (the sales plugin: hosts, install, settings)"
    url: "https://github.com/anthropics/knowledge-work-plugins"
    publisher: "Anthropic"
  - title: "Claude plugins directory"
    url: "https://claude.com/plugins"
    publisher: "Anthropic"
  - title: "Outreach"
    url: "https://www.outreach.ai/"
    publisher: "Outreach"
faq:
  - q: "What does a sales team actually need a paid Claude plan for?"
    a: "Four things, in this order: running Anthropic's sales plugin in Cowork, keeping account and product context in a Project so every rep works from the same material, connecting the CRM and enrichment tools, and giving the revenue ops owner a surface where work becomes files rather than chat. Which tiers open which of those, and what each costs, is on our plans comparison page — that is the single page we keep current."
  - q: "Does everyone on the team need the same plan?"
    a: "Rarely. Reps live in unified Claude chat/Cowork with shared Projects and CRM connectors, while RevOps runs Claude Code over exports, MCP configs, and repeatable audits. Team (2–150 seats) lets you mix Standard (1.25x Pro) and Premium (6.25x Pro) seats under one bill, with up to $500/month in pooled platform API credits for eligible automated jobs."
  - q: "Is the sales plugin included, or is it an extra purchase?"
    a: "It is Anthropic's own, published under Apache-2.0, and it is markdown and JSON with no code and no infrastructure. You install it from claude.com/plugins in unified Cowork, or with two CLI commands in Claude Code. What you pay for is the Claude plan that opens the surface you run it on, not the plugin."
  - q: "Do connectors cost extra?"
    a: "Sometimes, and the charge is often on the vendor's side rather than Anthropic's. Outreach's MCP server, for example, requires an active licensed seat with the Amplify add-on enabled—so the connector is gated by Outreach, not Claude. Custom remote MCP connectors also require a paid Claude tier (Pro, Max, Ultra, Team, or Enterprise). Confirm each vendor's licensing before sizing the Claude bill."
related: ["guide:claude-for-sales-teams", "guide:claude-plans-compared-2026", "guide:choosing-the-right-model", "guide:claude-cowork-guide", "guide:claude-code-for-revenue-ops", "guide:claude-sales-plugin-guide", "tool:claude", "tool:claude-cowork"]
---

This page has no prices on it, on purpose. Figures move often enough that any number written into a role guide is wrong within a quarter, so we keep exactly one page current instead: [Claude plans compared (2027)](/guides/getting-started/claude-plans-compared-2026). What this page does is the part that page cannot — translate what a sales team needs into which Claude surface provides it, so that when you reach the numbers you already know what you are buying.

Work through the four requirements below, note which surfaces you need, then read the figures once.

## 1. Running the sales plugin

Anthropic publishes a free `sales` plugin in its knowledge-work plugins repository: nine skills covering account research, call prep, call summaries, competitive battlecards, sales asset creation, daily briefings, outreach drafting, forecasting and pipeline review. It is Apache-2.0 licensed, and it is markdown and JSON — as the repository puts it, "no code, no infrastructure, no build steps."

Anthropic's own README says the plugin is "primarily designed for Cowork ... though it also works in Claude Code." Since late 2026, Anthropic merged **[Cowork](/tools/claude-cowork)** directly into unified Claude chat across paid plans (reaching GA for Enterprise on October 23, 2026 and Team on November 12, 2026). For a sales team, that means **unified Claude/Cowork on a paid tier is the default answer**. Reps install the plugin from claude.com/plugins and get the skills in a single workspace built for document-and-context work. If Cowork is new to you, start with [what Claude Cowork is](/guides/getting-started/claude-cowork-guide), and the per-skill breakdown is in [the sales plugin guide](/guides/sales/claude-sales-plugin-guide).

**So the first question for the plans page is: which tier opens Cowork?**

One detail while you are deciding: the plugin reads a small `settings.local.json` that you create — name, title, company, quota, value props, competitors. In Claude Code it lives in the plugin's own directory; in Cowork it lives in a shared folder. That is the reason Cowork suits a team: one maintained context file rather than nine reps each configuring their own.

## 2. Account and product context

The plugin supplies the workflow. It does not supply your positioning, your objection handling, your case studies, or the last twelve months of notes on an account. That is what Projects are for: a persistent context container every conversation starts from, so a rep prepping a call is not re-pasting the same product brief for the fortieth time.

The requirement is not "a Project" but "a *shared* Project." One person maintaining the context and everyone else working from it is a different feature from everyone keeping private ones — and it is usually what pushes a team from individual subscriptions to a team plan.

**Question for the plans page: which tier allows shared Projects with edit rights, and how many?**

## 3. Connectors

A sales team's Claude is much more useful attached to the CRM, the enrichment platform and the meeting recorder than it is standing alone — the plugin's skills are explicitly written to run standalone and improve when connected.

Two cost questions hide here, and only one of them is Anthropic's.

The Claude side: connectors are token-intensive, so a team that leaves a CRM and an enrichment tool connected all day will consume more of its usage than one that does not. Factor that into which tier you pick.

The vendor side: some connectors are gated by the vendor's own licensing. [Outreach](/tools/outreach) is the clearest example — its documentation states you "must be an active, licensed seat ... and have the Amplify add-on package enabled" to use the MCP server. No Claude plan changes that. Confirm each vendor lets your team connect before you size the Claude side of the bill.

The gate can run both ways. A connector you add yourself, rather than install from Anthropic's directory, needs a Claude plan that supports custom remote MCP connectors — Pro, Max, Ultra, Team, or Enterprise (as [Gong](/tools/gong) and similar vendors document). If any vendor on your list is outside the directory, that rules the free tier out on its own. Also note a key early-2027 admin date: **MCP server Skills switch to default-on for Team and Enterprise on January 21, 2027**, so RevOps and IT should review which CRM and sales connectors are approved beforehand.

**Question for the plans page: which tier includes the connectors you need, and where is the admin control over them?**

## 4. Seats, admin, and the ops person

Two different jobs, two different answers.

**Reps** want unified Claude chat/Cowork, the sales plugin, the shared Project, and CRM connectors—administered centrally so customer data stays inside a commercial workspace (no training by default, SSO, and excluded from consumer desktop tests). **Team (2–150 mixable seats)** gives you one bill, central administration, per-member limits so one rep's heavy afternoon does not drain the floor, and Standard seats (1.25x Pro) that fit most rep workflows cleanly.

**Revenue ops** wants something different. The person who owns CRM data and the GTM stack works in files: a CRM export to audit, an MCP server to wire, a permissions file to commit, an audit to re-run next quarter and diff. That is [Claude Code](/tools/claude-code) on a **Team Premium seat (6.25x Pro)**—and the full workflow is in [Claude Code for revenue ops](/guides/sales/claude-code-for-revenue-ops).

And anything **unattended** — a nightly hygiene check over an export, a scheduled pipeline digest — should not compete with a human's session at all. Fund those with API credits through the Console. On Team, your seats automatically accrue pooled monthly platform API credits (up to a `$500/month` workspace cap) that cover direct API calls and self-run `claude -p` scripts using a linked Console API key (note that GitHub Action CI runs are excluded). If you have 20+ seats and procurement demands SCIM, audit logs, or Compliance API, compare Team against usage-based **Enterprise** carefully on the plans page—Enterprise carries `$0` bundled API credits, and Opus 5.6 / Sonnet 5.6 auto-enable on Enterprise January 5, 2027 unless opted out.

**Question for the plans page: what does a team plan require in seat count, how do bundled API credits work, and where is the Team vs Enterprise break-even?**

## Then pick the model, separately

Model choice is not a plan decision, and sales teams burn quota unnecessarily by defaulting to the largest model for everything—especially now that December 2026's **Sonnet 5.6** and **Opus 5.6** keep adaptive thinking always on. Entering 2027, match the tier to the task: **Haiku 5.5** for bulk account tagging, deduplication, or batch note summaries; **Sonnet 5.6** for daily call prep, prospect research, and outreach drafts; and **Opus 5.6** (or plan-gated **Fable 5.2**) for the deal review deciding a forecast or an executive buyer memo.

Current model names, effort controls, and Fable plan gates are in [choosing the right model](/guides/getting-started/choosing-the-right-model).

## The short answer

Reps need Cowork, a shared Project, and connectors. Ops needs Claude Code. Unattended work needs API credits. Nobody needs the biggest model all day.

Take that list to [Claude plans compared (2027)](/guides/getting-started/claude-plans-compared-2026) and the tier picks itself. The rest of the stack — which skills reps actually use, which vendors are worth connecting, and how the whole thing fits together — is in [Claude for sales teams](/guides/sales/claude-for-sales-teams), and the surface tour for anyone not yet paying anything is [Claude](/tools/claude) itself.
