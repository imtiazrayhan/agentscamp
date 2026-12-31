---
title: "Claude Code for Revenue Ops (2027): Connectors, CRM Audits, and the Fine Print"
description: "Running Anthropic's sales plugin in Claude Code in 2027: official MCP connectors, per-parameter rules, CRM export audits, and vendor contract fine print."
author: "Imtiaz Rayhan"
date: 2026-09-10
updated: "2026-12-31"
reviewed: "2026-12-31"
color: "green"
depth: standard
topics: ["ai-at-work", "ai-agents-systems"]
audience: ["sales"]
tags: ["revenue-ops", "claude-code", "mcp", "crm", "connectors", "governance"]
featured: false
seoTitle: "Claude Code for Revenue Ops: MCP Connectors and CRM Audits (2027)"
seoDescription: "Claude Code for revenue ops in 2027: install the sales plugin, wire Close, ZoomInfo & Outreach MCP safely, audit CRM CSVs, and check Q1 2027 org governance."
keywords: ["claude code revenue ops", "claude code revops 2027", "crm mcp server", "close mcp claude", "zoominfo mcp", "sales ops claude code"]
summary: "Updated Dec 31, 2026 for 2027: Run Anthropic's sales plugin in Claude Code (1M context on Claude 5.6, per-parameter MCP rules) when you own the CRM data rather than the deal. Connect official remote HTTP MCP servers, audit exports as diffable files, enforce Q1 2027 org governance cutoffs, and read ZoomInfo and Outreach terms first."
keyTakeaways:
  - "The sales plugin is the same nine markdown skills in unified Cowork and Claude Code; Claude Code wins for RevOps because audits become versioned files, diffs, and repeatable checks."
  - "Close publishes the exact wiring command — claude mcp add --scope user --transport http close https://mcp.close.com/mcp — and 117 tools behind it, 34 destructive. Use Claude Code's per-parameter MCP permission rules to enforce read-only defaults."
  - "ZoomInfo contractually prohibits using MCP-accessed data for AI model training and requires training disabled before connecting; Outreach requires a licensed seat plus Amplify; Gong exposes only three read-only tools."
  - "Connect strictly to official hosted HTTP endpoints rather than unverified npm MCP wrappers (npm pulled 33 MCP typosquat malware packages in Dec 2026), and audit CRM exports as local CSVs to keep blast radius at zero."
  - "Track Q1 2027 Claude governance cutoffs: Enterprise auto-enables Claude 5.6 on Jan 5, MCP server Skills default on for Team/Enterprise on Jan 21, and Claude Code auto mode requires server-side checks on Feb 16 (v2.1.345+)."
sources:
  - title: "knowledge-work-plugins (the sales plugin, its skills and .mcp.json)"
    url: "https://github.com/anthropics/knowledge-work-plugins"
    publisher: "Anthropic"
  - title: "Close"
    url: "https://close.com/"
    publisher: "Close"
  - title: "ZoomInfo"
    url: "https://www.zoominfo.com"
    publisher: "ZoomInfo"
  - title: "Outreach"
    url: "https://www.outreach.ai/"
    publisher: "Outreach"
  - title: "Gong"
    url: "https://www.gong.io/"
    publisher: "Gong"
faq:
  - q: "Should revenue ops run the sales plugin in Claude Code or in Cowork?"
    a: "Both work — Anthropic's own README says the plugin is 'primarily designed for Cowork ... though it also works in Claude Code.' The skills are identical because they are plain markdown. Pick Claude Code when the output is an artifact you want to keep: an audit that must be re-runnable next quarter, a script, a file you can diff and commit. Pick Cowork for the rep-facing work — call prep, battlecards, the daily briefing — where a chat surface is the point. The only documented behavioural difference is where the plugin's user-created settings.local.json lives."
  - q: "How do I add a CRM MCP server to Claude Code?"
    a: "With claude mcp add, choosing a transport and a scope. Close publishes the literal command in its own docs: claude mcp add --scope user --transport http close https://mcp.close.com/mcp. Most sales vendors ship remote HTTP servers with OAuth, so there is no API key to paste and no process to run — you authorise in a browser and the token lives in your client. Use --scope user for something you personally use across projects and a project scope for something the whole repo should share. The general mechanics are in our guide to adding MCP servers to Claude Code."
  - q: "Is it safe to give Claude write access to the CRM?"
    a: "It is a decision to make deliberately, per scope, not a yes or no. Close's catalogue alone lists 117 tools split into three scopes — 67 read, 16 safe-write, 34 destructive — which is a reasonable model to copy even where the vendor does not offer it: grant read by default, require an explicit approval step for anything that writes, and do not grant destructive scopes to an interactive session at all. Bulk field updates belong in a reviewed export-and-import, not in a conversation."
  - q: "Can we use data pulled through a vendor MCP server to train or fine-tune a model?"
    a: "Check the contract before you assume. ZoomInfo explicitly prohibits using MCP-accessed data for AI model training and requires you to disable training in your client before connecting. Other vendors' terms differ. Because an MCP connector makes third-party data flow into a general-purpose client, the governing document is the data provider's agreement, not your model provider's — which is why this belongs to revenue ops rather than to whoever installed the connector."
related: ["guide:claude-for-sales-teams", "guide:claude-sales-plugin-guide", "skill:crm-export-auditor", "command:audit-crm", "agent:sales-engineer", "guide:data-privacy-for-llm-apps", "guide:human-in-the-loop-ai-workflows", "guide:claude-code-mcp-setup", "tool:close"]
---

Most writing about AI in sales is aimed at the rep. This one is aimed at whoever owns the CRM data and the GTM stack — the person who gets asked "can we connect Claude to Close?" and has to answer a question with contract, scope and blast-radius parts to it.

The short version: the sales plugin runs fine in Claude Code, most of the vendors in this category now ship a first-party MCP server, and the interesting work is not the wiring. It is deciding what may be connected, with what scope, under whose terms.

## Why Claude Code rather than Cowork

Anthropic's own framing is that the plugin is "primarily designed for Cowork ... though it also works in Claude Code," and the skills are identical in both because they are plain markdown with no code, no build step and no bundled assets. So the choice is about the shape of your work, not about features.

Cowork (merged into unified Claude chat across paid plans, reaching GA for Enterprise Oct 23 and Team Nov 12, 2026) wins for the rep-facing loop: call prep before a meeting, a battlecard, the morning briefing. [Claude Code](/tools/claude-code) (now shipping 1M-token context on **Claude Opus 5.6 and Sonnet 5.6** in `v2.1.354`, big enough for wide CRM schema files and full exports) wins for ops, for three concrete reasons.

**The output is a file.** An audit that lives in a chat cannot be re-run next quarter and diffed against last quarter. One that writes `audit-2027-01.md` into a repo can.

**You can commit the inputs.** The plugin reads a user-created `settings.local.json` — your name, title, company, quota, value props, competitors. In Claude Code it sits at `sales/.claude/settings.local.json`, which means it is a reviewable file rather than a preference someone set once in a desktop app. (In Cowork it lives in a shared folder instead; that location difference is the only behavioural difference Anthropic documents between the hosts.)

**Permissions are explicit and auditable.** Claude Code's settings and permission model—expanded in December 2026 with **per-parameter MCP rules**, `sandbox.filesystem.ask`, and Anthropic's Self-Hosted Agent Proxy beta for injecting internal tokens on managed runners—lets you commit exact allow/deny policies in version control. Keep Claude Code updated to `v2.1.345+` ahead of Anthropic's **February 16, 2027** deadline requiring server-side safety checks for auto mode.

Install is the same two commands documented in the repository root:

```bash
claude plugin marketplace add anthropics/knowledge-work-plugins
claude plugin install sales@knowledge-work-plugins
```

The per-skill walkthrough of what you get is in [the sales plugin guide](/guides/sales/claude-sales-plugin-guide).

## Wiring the connectors

The plugin's `.mcp.json` declares fourteen HTTP servers — Slack, HubSpot, Close, Monday, Clay, ZoomInfo, Notion, Atlassian, Fireflies, Apollo, Outreach, Similarweb, and placeholder entries for Gmail and Google Calendar whose URLs are deliberately empty. The mapping in the plugin's own connector doc is by *category*, not by vendor: whichever CRM you connect fills the CRM slot, whichever enrichment tool you connect fills the enrichment slot. That is a genuinely good design decision, and it means your job is to decide which vendor occupies each slot.

Outside the plugin, you add servers with `claude mcp add`. [Close](/tools/close) publishes the literal command in its documentation, which is the cleanest example in the category:

```bash
claude mcp add --scope user --transport http close https://mcp.close.com/mcp
```

Three things in that one line are worth naming, because they generalise. `--transport http` means this is a remote server: nothing runs on your machine, and authentication is OAuth in a browser rather than an API key in a config file. `--scope user` puts it in your personal config across every project; a project scope shares it with everyone who checks out the repo, which is what you want for a team-standard connector and not what you want for a personal sandbox. And the name — `close` — is what the model sees, so keep it boring and predictable.

The general mechanics, including how the scopes resolve and how to check what is actually loaded, are in [adding MCP servers to Claude Code](/guides/mcp/claude-code-mcp-setup); [MCP](/glossary/model-context-protocol) itself is the glossary entry.

## Read the fine print before you connect

This is the part that belongs to revenue ops and to nobody else, because connecting a data vendor to a general-purpose AI client moves third-party data into a system the vendor's contract has opinions about.

**[ZoomInfo](/tools/zoominfo)** is the sharpest case. It contractually prohibits using MCP-accessed data for AI model training, and requires you to disable training in your client before you connect at all. That is a configuration precondition and a contractual one at the same time. ZoomInfo also ships an official Claude Code plugin (`claude plugin install zoominfo@claude-plugins-official`) alongside its server at `https://mcp.zoominfo.com/mcp`, which is listed in Anthropic's connector directory with twenty-one tools — the most Claude-specific documentation of any vendor here.

**[Outreach](/tools/outreach)** gates access at the licence layer. Its documentation states that to use the MCP server you "must be an active, licensed seat ... and have the Amplify add-on package enabled." A connector you cannot use without an add-on your company has not bought is a procurement item, not an integration task.

**[Gong](/tools/gong)** is the opposite failure mode: available on any Gong plan (though Gong requires a Claude plan supporting custom remote MCP connectors — Pro, Max, Ultra, Team, or Enterprise), but exposing only three read-only tools — `ask_account`, `ask_deal` and `generate_brief`. It is also not in Anthropic's connector directory, so it goes in as a custom connector at `https://mcp.gong.io/mcp`. Three read-only tools is a perfectly good integration for asking questions about a deal, and a bad one if you expected to build a pipeline job on it. Availability is not usefulness.

**Close** publishes the fullest surface: a catalogue of 117 tools across three scopes — 67 read, 16 safe-write, 34 destructive (our count of its list; Close publishes no total, and Anthropic's directory lists 55). Copy that mental model even where the vendor does not offer the scopes: read by default, writes behind an explicit approval, destructive operations denied via Claude Code permission rules. That approval boundary is the subject of [human-in-the-loop AI workflows](/guides/workflow/human-in-the-loop-ai-workflows), and it matters more here than in most places, because a mistaken bulk update to opportunity records is not something you notice in the diff.

Three supply-chain and governance checks belong in every 2027 RevOps review (checked December 31, 2026):
- **Prefer official hosted Streamable HTTP endpoints over community npm wrappers.** In December 2026, npm pulled **33 MCP typosquat malware packages** (`19,197` downloads) squatting official scopes; never approve an unverified `npx` CRM wrapper when a first-party OAuth URL exists.
- **Do not treat a directory badge as a security audit.** Anthropic's connector directory explicitly notes it "does not control which tools developers make available and cannot verify that they will work as intended or that they won't change." Also audit **MCP server Skills**, which Anthropic promoted to GA in December 2026 and switch to **default-on for Team and Enterprise on January 21, 2027**.
- **Check retention and model-rollout defaults.** On the self-serve Claude Platform API, **Claude Opus 5.6** carries mandatory 30-day abuse-monitoring retention by default unless you hold ZDR approval, and Enterprise workspaces auto-update to Opus/Sonnet 5.6 on **January 5, 2027** unless admins opt out. Keep reps and RevOps on managed Team/Enterprise workspaces rather than personal Desktop logins.

## Audit the CRM as a file, not as a live connection

The highest-value thing revenue ops can do with Claude has nothing to do with connectors. It is data quality, and the safest way to run it is on an export.

Export the objects you care about to CSV, then have Claude audit the file: duplicate accounts and contacts, opportunities with close dates in the past, records missing required fields, deals with exactly one contact on them, and owner assignments that no longer match anyone employed here. Our [CRM export auditor](/skills/sales/crm-export-auditor) is that pass written down, and [`/audit-crm`](/commands/sales/audit-crm) is the one-line runner.

Working on the export instead of the live connector buys four things. It is read-only by construction — there is no write scope to misconfigure. It is reproducible, because the file is the input and you can re-run the identical audit next quarter. It is diffable, so "did hygiene improve" becomes a question with an answer. And it keeps the data-handling question local: a CSV of customer records is exactly the kind of file [data privacy for LLM apps](/guides/ai-safety/data-privacy-for-llm-apps) is about, so redact what does not need to be in context and delete the export when the audit is done.

The output should be a remediation list, not a score. Sorted by object, with the record IDs, ready to hand back to whoever owns the field.

## The technical asks that reach the rep

The other job that lands on this desk is the prospect's technical questions: the security questionnaire, the SSO requirement, the "does it integrate with our warehouse" ask, the SLA redline. Reps escalate these because they cannot answer them, and they arrive with no separation between what ships today and what would need engineering.

Our [sales engineer agent](/agents/sales/sales-engineer) does that triage — it reads the prospect's technical requirements and splits them into supported today, supported with configuration, on the roadmap, and needs a scoping conversation. For the questionnaire itself, the [security questionnaire responder](/skills/sales/security-questionnaire-responder) drafts answers from your own documentation and marks each one sourced or needs-review, which is the right default: a questionnaire answer that nobody checked is a contractual statement nobody checked.

## The short list

Run the plugin in Claude Code when the output is an artifact. Wire connectors with `claude mcp add`, name them boringly, and pick the scope deliberately. Read the vendor's terms before the integration, not after — ZoomInfo's training prohibition and Outreach's licensing gate are both discoverable in ten minutes and both expensive to find late. Audit data as files. Keep destructive scopes away from interactive sessions.

The rest of the sales surface — which skills reps actually use, which tools are worth connecting, and which Claude surface each role should open — is mapped in [Claude for sales teams](/guides/sales/claude-for-sales-teams).
