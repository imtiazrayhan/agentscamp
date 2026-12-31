---
title: "What Is Claude Cowork? The Complete 2027 Guide for Non-Developers"
description: "Claude Cowork in 2027: now unified directly into Claude chat—how the agent works on folders, connectors, plugins, computer use, plans, and safety."
seoTitle: "What Is Claude Cowork? The Non-Developer's Guide (2027)"
seoDescription: "Claude Cowork in 2027: unified into Claude chat across desktop, web, and mobile—plans, plugins, computer use, permissions, and a worked invoice example."
author: "Imtiaz Rayhan"
date: 2026-09-10
updated: "2026-12-31"
reviewed: "2026-12-31"
freshness: "tier1"
color: "green"
depth: standard
topics: ["ai-at-work", "ai-agents-systems"]
audience: ["developers", "sales", "founders", "marketers"]
tags: ["claude", "cowork", "desktop-agent", "knowledge-work", "getting-started"]
featured: true
keywords: ["Claude Cowork", "Claude Cowork 2027", "Claude desktop agent", "Cowork vs Claude Code", "Cowork plugins", "Cowork permissions"]
summary: "Updated Dec 31, 2026 for 2027: Claude Cowork is Anthropic's knowledge-work agent—now merged directly into unified Claude chat (GA for Enterprise Oct 23 and Team Nov 12, 2026). Connect a folder or app, describe the outcome, and Claude works through files, spreadsheets, and the browser on every paid plan (Pro through Enterprise)."
keyTakeaways:
  - "Cowork is Claude Code's agent loop pointed at knowledge work—folders, documents, spreadsheets, browser, and connected apps—with no terminal required."
  - "Timeline: research preview Jan 12, 2026; GA on macOS/Windows Apr 9; cloud sessions Jul 7; merged into unified Claude chat Sep 16; unified GA for Enterprise Oct 23 and Team Nov 12, 2026."
  - "Plans: Pro, Max, Ultra, Team, and Enterprise include Cowork (and computer use on Pro/Max/Ultra plus Team/Enterprise beta); Free does not. All surfaces share one usage pool."
  - "Connectors reach apps over MCP with three approval modes (Manual, Auto, Skip); MCP server Skills default on for Team/Enterprise on Jan 21, 2027, and role plugins install via Customize > Plugins."
  - "Safety is structural: work runs in an isolated VM or cloud sandbox, Claude sees only folders you connect, and permanent deletion always requires an explicit Allow."
  - "Write tasks like a brief: name the output file, the columns or sections, the rules, and what not to touch—then spot-check outputs before sending or acting on them."
faq:
  - q: "What is Claude Cowork?"
    a: "Claude Cowork is the agent mode of Claude for knowledge work. Instead of one reply per prompt, you describe an outcome, and Claude works through the steps on its own: reading files in a folder you connect, creating documents and spreadsheets, browsing sites, and using connected apps. Anthropic describes it as bringing Claude Code's agentic capabilities to work beyond coding, with no terminal required."
  - q: "Which Claude plans include Cowork?"
    a: "Pro, Max, Ultra, Team, and Enterprise. It is not available on the Free plan. On Team and Enterprise it is on by default but organization owners can disable it, and cloud sessions on Enterprise are off until an admin turns them on. Cowork consumes more of your usage allocation than chatting."
  - q: "How is Cowork different from Claude Code?"
    a: "Same agentic architecture, different workspace. Claude Code runs in a terminal or IDE against a code repository and is built for developers. Cowork runs in the Claude Desktop app, on the web, and on mobile against your folders, documents, browser, and connected business apps, and is built for people who do not write code."
  - q: "What platforms does Cowork run on?"
    a: "Claude Desktop for macOS and Windows (plus Linux beta for Ubuntu/Debian) delivers the full experience, including local folder access, the built-in browser, and computer use. Following Anthropic's September 16, 2026 merge of Cowork into unified Claude chat (GA for Enterprise Oct 23 and Team Nov 12, 2026), web at claude.ai and iOS/Android automatically launch cloud sandbox sessions when a task needs background execution, reaching local files through an open desktop app."
  - q: "Is Cowork safe to give access to my files?"
    a: "It sees only the folders you connect, runs its work in an isolated VM on desktop or a temporary cloud sandbox, requires explicit permission before permanently deleting any file, and asks before accessing each application when computer use is on. Anthropic recommends manual approval for tasks that touch sensitive files or accounts and giving Claude access only to sites you trust."
related: ["guide:claude-knowledge-work-plugins", "guide:claude-plans-compared-2026", "guide:what-is-claude-code", "tool:claude-cowork", "tool:claude", "glossary:claude-cowork", "glossary:claude-plugins", "glossary:ai-connectors"]
sources:
  - title: "Get started with Claude Cowork"
    url: "https://support.claude.com/en/articles/13345190-get-started-with-claude-cowork"
    publisher: "Anthropic"
  - title: "Use Claude Cowork on web, desktop, and mobile"
    url: "https://support.claude.com/en/articles/15520349-use-claude-cowork-on-web-desktop-and-mobile"
    publisher: "Anthropic"
  - title: "Use Claude Cowork safely"
    url: "https://support.claude.com/en/articles/13364135-use-claude-cowork-safely"
    publisher: "Anthropic"
  - title: "Claude Cowork architecture overview"
    url: "https://support.claude.com/en/articles/14479288-claude-cowork-architecture-overview"
    publisher: "Anthropic"
  - title: "Claude release notes"
    url: "https://support.claude.com/en/articles/12138966-release-notes"
    publisher: "Anthropic"
  - title: "Use plugins in Claude"
    url: "https://support.claude.com/en/articles/13837440-use-plugins-in-claude"
    publisher: "Anthropic"
  - title: "Claude Cowork product page"
    url: "https://claude.com/product/cowork"
    publisher: "Anthropic"
howtoSteps:
  - name: "Install Claude Desktop"
    text: "Download the Claude Desktop app for macOS or Windows from claude.com. Cowork's local folder access, built-in browser, and computer use all run through the desktop app, even when you start a task from the web or your phone."
  - name: "Sign in with a paid plan"
    text: "Sign in with a Pro, Max, Ultra, Team, or Enterprise account. Cowork is not on the Free plan. On Team and Enterprise, an organization owner may need to enable it under Organization settings."
  - name: "Connect a folder in a Claude thread"
    text: "Since September 16, 2026, Cowork is merged directly into regular Claude chat (no separate mode switcher). Create a project or thread with Use an existing folder and pick the folder Claude should work in; Claude reads and writes only inside folders you connect."
  - name: "Add a connector or a plugin"
    text: "Open the Customize menu in the left sidebar. Under Connectors, authorize the apps the task needs (Gmail, Google Drive, Slack, Notion, and others) and set each one's approval mode. Under Plugins, browse the Knowledge Work marketplace and install a role plugin if one fits."
  - name: "Run a task with a clear brief"
    text: "Describe the outcome, the output file name, the structure you want, the rules, and anything Claude must not touch. Watch the step list as it works; in Manual mode it pauses for approval before consequential actions."
  - name: "Review the result before the next step"
    text: "Open the files Claude produced and spot-check them against the sources. Cowork requires explicit permission before permanently deleting any file, but everything else it created is yours to verify before you build on it."
---

Claude Cowork is the version of Claude that does the work instead of describing it. You point it at a folder, a connected app, or a website, describe the outcome you want, and it works through the steps on its own: opening files, reading them, creating documents and spreadsheets, filling forms, and asking you before anything risky. It is included in every paid Claude plan and runs in the Claude Desktop app, on the web, and on mobile.

This guide is for people who do not write code: what Cowork is, how it differs from Claude chat and Claude Code, which plans and platforms include it, how plugins and connectors extend it, how its permission model works, and a worked example you can copy.

**Last verified: December 31, 2026 for 2027**, against Anthropic's support articles, release notes, and product page.

## What Cowork is

Anthropic's own description is the cleanest: Cowork "brings Claude Code's agentic capabilities to knowledge work beyond coding." You "describe an outcome, step away, and come back to finished work." Under the hood it uses the same agentic architecture as Claude Code, the developer tool, with no terminal. On **September 16, 2026**, Anthropic merged Cowork and standard Claude chat into a single unified experience ("Claude Cowork is now just Claude") — eliminating the separate Cowork mode switcher so any paid thread dynamically spins up an agentic local VM or cloud sandbox when a task touches folders, connectors, or multi-step workflows.

[Claude Cowork](/tools/claude-cowork) moved from experiment to unified product across 2026:

- **January 12, 2026**: research preview on Claude Desktop, macOS only, for the Max plan; Pro followed four days later.
- **January 30, 2026**: plugin support, with eleven open-source role plugins (expanded to seventeen Anthropic-built plugins by September 2026).
- **February 24-25, 2026**: plugin marketplace, admin controls, scheduled tasks, and a Customize menu grouping skills, plugins, and connectors.
- **April 9, 2026**: generally available on macOS and Windows through Claude Desktop.
- **July 7, 2026**: web and mobile cloud sessions (beta).
- **August 25, 2026**: memory works across chat and Cowork in the cloud.
- **September 16, 2026**: Cowork merged directly into Claude chat ("one Claude"), eliminating the separate mode toggle.
- **October 23 & November 12, 2026**: unified Claude/Cowork reached general availability for Enterprise (Oct 23) and Team (Nov 12).
- **December 21, 2026**: Claude Opus 5.6 and Sonnet 5.6 rolled into paid workspaces alongside computer use across Pro, Max, Ultra, and Team/Enterprise beta.

The [Claude Cowork glossary entry](/glossary/claude-cowork) has the one-paragraph definition.

## Cowork vs. Claude chat vs. Claude Code

Three products, one model family. The difference is who performs the steps.

| | Claude chat | Claude Cowork | Claude Code |
|---|---|---|---|
| Unit of work | One reply per prompt | A multi-step task | A multi-step coding task |
| Works on | Text and files you upload | Your folders, connected apps, the browser | A code repository |
| Runs where | Web, desktop, mobile | Desktop, web, mobile, Chrome side panel | Terminal, IDE, web |
| Keeps going after you leave | No | Yes, in cloud sessions (beta) | Yes, on Claude Code on the web |
| Built for | Everyone | Knowledge workers | Developers |
| Plan | Free and up | Pro and up | Pro and up |

In [regular Claude](/tools/claude) you are the runtime: you ask, read the answer, and paste the next thing in. In Cowork, Claude is the runtime. It opens the files, decides the next step, and shows each one as it goes. [Claude Code](/tools/claude-code) runs the same loop against code, in the terminal; for the developer side, start with [What Is Claude Code?](/guides/getting-started/what-is-claude-code)

## Plans and platforms

**Plans.** Cowork is included on Pro, Max, Ultra, Team, and Enterprise. It is not on the Free plan. On Team and Enterprise it is on by default, but organization owners can turn it off, and Enterprise defaults to *off* for cloud sessions until an admin enables them. Prices and everything else each plan unlocks live on [Claude plans compared](/guides/getting-started/claude-plans-compared-2026).

**Platforms**, entering 2027 (checked December 31, 2026):

- **Claude Desktop for macOS and Windows** (plus Linux beta for Ubuntu and Debian): the full experience, including local folder access, the built-in browser, and computer use.
- **Web (claude.ai) and iOS/Android**: cloud sessions on Pro, Max, Ultra, and Team, and on Enterprise where enabled by an admin. Local files, local connectors, the browser, and computer use still route through the desktop app, which must be open and online.
- **Chrome side panel**: opens an agentic session directly on paid plans; see [Claude in Chrome](/tools/claude-for-chrome).

Cloud sessions are what let you close your laptop while Claude keeps going, and scheduled tasks run with no device online.

## What it can do

- **Files.** Read, organize, rename, create, and edit files in folders you connect. On desktop there are no uploads or downloads; Claude reads and writes the folder directly.
- **Documents and spreadsheets.** Produce Excel files with formulas, PowerPoint decks, Word documents, and reports. Since February 24, 2026, Cowork can run multi-step tasks across Excel and PowerPoint on all paid plans on Mac and Windows; [Claude for Excel](/tools/claude-for-excel) is the in-app counterpart.
- **Browser.** A built-in browser on desktop opens sites, reads pages, clicks, types, and fills forms while you watch, and can import your existing logins.
- **Computer use.** Available on **Pro, Max, and Ultra** in Claude Desktop and Claude Code, and in **beta for Team and Enterprise** (where org admins govern permissions), letting Claude operate other desktop apps while asking permission before touching each app.
- **Scheduled tasks and Dispatch.** Save a task to run on a cadence or on demand, or assign work from your phone through a persistent thread.
- **Projects.** Group tasks in a workspace with its own files, instructions, and memory. A project created from a local folder stays on that computer.

## Plugins and connectors

Two things extend Cowork, and it helps to keep them straight.

**[Connectors](/glossary/ai-connectors)** wire Claude to a service (Slack, Gmail, Google Drive, Notion, HubSpot, Snowflake, and many more) over the [Model Context Protocol](/glossary/model-context-protocol). You manage them from the **Customize** menu, and each connector's tools run in one of three approval modes: *Manual* (Claude asks each time), *Auto* (Claude decides, with safety checks), or *Skip* (no approval, nothing checks the action). Connector tokens never enter the sandbox where Claude's work runs; calls are made server-side. Note for workspace admins: Anthropic promoted **MCP server Skills** to GA in December 2026, and they switch to **default-on for Team and Enterprise on January 21, 2027**, so review approved connectors beforehand.

**[Plugins](/glossary/claude-plugins)** bundle [skills](/glossary/agent-skills), connectors, slash commands, and sub-agents for a role. Install one from **Customize > Plugins > Browse plugins**. The Knowledge Work marketplace is registered by default, and Anthropic's role plugins (sales, finance, legal, marketing, HR, and more) are open source; every one of them is cataloged in [Anthropic's knowledge-work plugins, explained](/guides/getting-started/claude-knowledge-work-plugins). Hooks and sub-agents inside a plugin run only in Cowork; in plain chat they appear grayed out.

## The permission and safety model

Cowork takes real actions, so know what stands between a bad instruction and a deleted folder.

- **Scope.** Claude only sees the folders you connect. Cloud sessions reach your computer only for those folders, with the permissions you already set, and the sandbox cannot reach your home or company network.
- **Isolation.** On desktop, the agent loop runs natively and code execution runs in an isolated VM (Apple Virtualization.framework on macOS, Hyper-V on Windows). In the cloud, both run in a temporary sandbox on Anthropic's infrastructure that is removed when the session ends.
- **Deletion.** "Cowork requires your explicit permission before permanently deleting any files." You see a prompt and must select Allow.
- **Injection.** Files and web pages can carry hidden instructions. Anthropic scans untrusted content entering Claude's context and flags potential injections, and reviews each action for safety before it runs.

Anthropic's own advice: switch to manual approval when a task touches sensitive files, accounts, or sites; only give Claude access to sites you trust; and be cautious with financial documents, credentials, and personal records.

> [!WARNING]
> Approval modes are a dial, not a guarantee. *Skip* means "nothing checks its actions automatically." Reserve it for low-stakes, well-understood tasks in a folder you have backed up.

## Worked example: a folder of invoices into a spreadsheet

Say you have `Documents/Invoices-Q3` with forty PDFs from different vendors and you want one spreadsheet.

1. Open Claude Desktop and start a project or thread with **Use an existing folder**, pointing at `Invoices-Q3` (no separate Cowork switcher needed since the unified chat merge).
2. Give it the task as a brief:

```text
Read every PDF in this folder. For each invoice, extract vendor, invoice number,
invoice date, due date, currency, subtotal, tax, and total. Put the results in
invoices-q3.xlsx with one row per invoice, a totals row using SUM formulas, and
a second sheet listing any file you could not parse and why. Do not rename or
move the PDFs.
```

3. Watch the step list. Claude opens each file; if a scan is unreadable it lists it on the second sheet rather than guessing.
4. Open `invoices-q3.xlsx`. Spot-check five rows against the PDFs, and change one subtotal to confirm the totals row recalculates.
5. If it holds up, ask for the follow-up: "Flag invoices due in the next 14 days and draft a reminder email for each into a `reminders/` folder." A Gmail connector could send them; keep it in Manual mode.

The brief is the whole trick: name the output file, the columns, the formula behavior, and what *not* to touch.

## Limits to know

- Cowork "consumes more of your usage allocation than chatting with Claude." It draws from the same pool as chat, Claude Design, and Claude Code—and always-on thinking on Claude Sonnet 5.6 and Opus 5.6 makes multi-step tasks draw noticeably faster; check Settings > Usage.
- Sessions cannot be shared with other people (though individual artifacts can, and Team/Enterprise workspaces can opt into Anthropic's Explore Beta artifact gallery).
- Computer use is available on Pro, Max, and Ultra, and in beta on Team and Enterprise (admin-governed).
- Web and mobile cannot touch local files or the browser unless the desktop app is online.
- For work laptops, prefer managed Team or Enterprise seats over personal Desktop accounts—commercial workspaces carry central admin governance, no-training defaults, and exclusion from consumer Desktop experiments (such as Anthropic's December 2026 fraud-prevention test, removed December 29).
- It is not a substitute for review. Anthropic advises against using the built-in browser for sensitive financial, medical, or personal data.

## Where to go next

If you live in Microsoft 365, compare Cowork's approach with [Microsoft Copilot](/tools/microsoft-copilot), which sits inside the Office apps rather than alongside them. To pick a plan, read [Claude plans compared](/guides/getting-started/claude-plans-compared-2026), then pick your role on the [Start here](/for) page.
