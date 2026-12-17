---
name: "Perplexity"
description: "An AI answer engine that cites its sources on every response, with a Research mode for long reports, Projects for shared context, and the Comet browser."
seoDescription: "Perplexity for founders, marketers, and analysts: Free, Pro, Max, and Enterprise plans as of November 2026, Research mode, Projects, Model Council, and Comet."
date: 2026-09-10
updated: "2026-11-30"
reviewed: "2026-11-30"
url: "https://www.perplexity.ai"
pricing: "freemium"
category: "assistant"
color: "cyan"
topics: ["ai-at-work", "workflow-prompting"]
audience: ["founders", "marketers"]
tags: ["perplexity", "answer-engine", "research", "citations"]
featured: false
os: ["Web", "macOS", "Windows", "iOS", "Android"]
alternativeTo: ["chatgpt", "gemini", "notebooklm", "chatllm"]
sameAs: ["https://x.com/perplexity_ai", "https://www.linkedin.com/company/perplexity-ai/"]
related: ["tool:chatgpt", "tool:gemini", "tool:notebooklm", "tool:claude", "glossary:ai-connectors"]
keywords: ["Perplexity", "Perplexity Pro", "Perplexity Max", "Perplexity Research", "answer engine", "Comet browser"]
summary: "Perplexity is an answer engine: ask a question, get a synthesized answer with inline citations you can check. Research mode runs dozens of searches and writes a cited report in minutes, Projects keep files, instructions, and connectors together for a team, and Comet is Perplexity's own browser with an assistant built in. Plans run from Free to Enterprise."
faq:
  - q: "How much does Perplexity cost in 2026?"
    a: "As of November 2026, Perplexity lists Free ($0: 3 Pro Searches/day, 1 Research query/month), Pro ($20/month or $200/year; Education Pro $10/month), and Max ($200/month or $2,000/year web-only, adding 10,000 monthly Computer credits, Model Council, and Max Assistant on Comet). Enterprise Pro is $40/seat/month ($400/seat/year, 500 Computer credits/seat); Enterprise Max is $325/seat/month ($3,250/seat/year, 15,000 Computer credits/seat and Model Council)."
  - q: "What is Perplexity Research mode?"
    a: "Research (also called Deep Research) performs dozens of searches, reads hundreds of sources, and reasons through them to produce a comprehensive cited report, typically in a few minutes. It refines its own research plan as it learns, and reports export directly to Markdown, PDF, or DOCX on web (or as a shareable Perplexity Page). You cannot pick a model for it; Perplexity chooses the combination."
  - q: "What happened to Perplexity Spaces?"
    a: "Spaces are now called Projects. A Project is a persistent, shareable workspace holding search sessions, Computer tasks, up to 10,000 files (5 GB total, 100 MB per file — identical limits across all plans), custom instructions up to 8,000 characters, and connected tools. Personal Projects allow up to 5 contributors; Enterprise Projects allow up to 9,999, with admin controls over sharing."
  - q: "Is Perplexity better than ChatGPT for research?"
    a: "Perplexity is built around citations, so every answer shows where it came from and is easier to verify, which matters for competitive research, market sizing, and anything you will quote. ChatGPT and Claude are better at long-form drafting and working over your own documents. Many teams use Perplexity to gather and check facts, then move to Claude or ChatGPT to write."
---

Perplexity is an AI answer engine. Where [ChatGPT](/tools/chatgpt) and [Claude](/tools/claude) start from a blank chat, Perplexity starts from a search: it retrieves sources, synthesizes an answer, and shows inline citations for every claim so you can click through and check. In 2026 it has grown into a broader work tool, with a Research mode for long reports, Projects for team context, Computer for delegated multi-step tasks, and its own browser, Comet.

It is aimed at people whose work depends on getting facts right and being able to show where they came from: founders sizing a market, marketers tracking competitors, analysts building a source list before they write. It is less of a drafting tool than the general assistants, and that trade-off is the point.

## Highlights

- **Citations on every answer** — each response links the sources it drew on, and Pro subscribers get many more citations per answer for deeper reference trails.
- **Research mode** — runs dozens of searches, reads hundreds of sources, reasons about what to check next, and writes a comprehensive report in a few minutes. Export to PDF or a document, or publish as a Perplexity Page.
- **Projects (formerly Spaces)** — persistent workspaces with files, instructions, prioritized domains, connectors, and skills. Roles (owner, edit, view), restricted sharing by default, and the option to bind a Slack or Teams channel so its context flows into the Project.
- **Perplexity Computer & Model Council** — Computer is the agent layer (metered in monthly credits) that orchestrates models to research, analyze, and create documents, spreadsheets, presentations, and apps on a schedule; **Model Council** (Max and Enterprise Max) queries multiple frontier models in parallel for cross-checking.
- **Comet browser** — Perplexity's browser for Mac, Windows, iOS, and Android, with Comet Assistant able to answer questions about the page you are on, respond to emails, and take care of busywork from the browser window.
- **Model choice & developer APIs** — Pro and above pick among late-2026 frontier models (**GPT-6.2 Sol/Astra**, **Claude Sonnet/Opus 5.5**, **Gemini 4 Neon**, **Grok 4.7**) or auto-route. On the developer side, Perplexity retired legacy **Sonar Chat Completions** on September 27, 2026 in favor of its **Agent API** (`/v1/agent`), **Search API** (with Time Machine `snapshot_as_of` up to 365 days), **Context API**, and **Orchestrator API**.

## In a founder or marketer workflow

The pattern is research first, then hand the sources to your writing tool. Set up a Project for the initiative, add instructions that force the format you want, and pin the domains you trust:

```text
Compare the pricing pages of Notion, Coda, and Slite as of this month.
For each: plans, monthly and annual price, seat minimums, and what the
free tier excludes. Cite the vendor's own page for every number and
flag anything you had to infer. Output a table, then three sentences on
where we sit.
```

Run it as a Pro Search for a quick pass or as Research when you need the full report. Then paste the cited table into Claude or ChatGPT to draft the positioning doc, keeping Perplexity's links as your footnotes.

> [!NOTE]
> Citations make errors visible, not impossible. Perplexity still summarizes what a page says, so check the linked source for any number you plan to publish, and prefer vendor pages over secondary coverage when you pin domains in a Project.

## Good to know

Perplexity runs on the web, in Mac and Windows apps, and on mobile; the [Comet browser](/tools/perplexity-comet) also runs on Mac, Windows, iOS, and Android. Plans as of November 2026, per `perplexity.ai/hub/pricing`: **Free** at $0 (3 Pro Searches/day, 1 Research query/month, citations, basic models), **Pro** at $20/month or $200/year (~$17/mo; Education Pro $10/mo via SheerID; extended Pro Search and Research, frontier models, image/video generation, file/app creation, and Brain in research preview when using Perplexity Computer), and **Max** at $200/month or $2,000/year (~$167/mo, annual billing web-only; adds 10,000 monthly Computer credits, **Model Council**, Max Assistant on Comet, and Brain). Every Project across all plans now supports up to **10,000 files, 5 GB total storage, and 100 MB per file**.

**Enterprise Pro** starts at $40/seat/month or $400/seat/year (500 monthly Computer credits/seat, data never used for training, shared Projects up to 9,999 contributors, centrally governed File Connectors). **Enterprise Max** is publicly priced at **$325/seat/month or $3,250/seat/year**, raising allowances to 15,000 monthly Computer credits/seat, adding Model Council, and unlocking SCIM, audit logs, configurable retention, and Insights analytics with as few as 1 Enterprise Max seat (otherwise requiring a 50-seat Enterprise Pro minimum). The older Organization File Repository was retired on October 1, 2026, in favor of Projects and File Connectors.

If source-grounded work over your own documents is the priority rather than the open web, [Gemini Notebook](/tools/notebooklm) is the closer comparison; if you want a general assistant with Google Workspace integration, see [Gemini](/tools/gemini), and the [best ChatGPT alternatives](/guides/comparisons/best-chatgpt-alternatives-2026) roundup plus our [Perplexity alternatives directory](/tools/perplexity/alternatives) cover the rest of the field.
