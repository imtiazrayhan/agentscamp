---
name: "Gemini"
description: "Google's Gemini app, a general-purpose AI assistant with Deep Research, Gems, Canvas, and direct integration into Gmail, Docs, Sheets, and Workspace."
seoDescription: "The Gemini app for founders and marketers: Google AI Plus, Pro, and Ultra plans as of September 2026, Gems, Deep Research, and Workspace integration."
date: 2026-09-10
updated: 2026-11-22
url: "https://gemini.google.com"
pricing: "freemium"
category: "assistant"
color: "blue"
topics: ["ai-at-work", "workflow-prompting"]
audience: ["founders", "marketers"]
tags: ["gemini", "google", "assistant", "workspace"]
featured: false
os: ["Web", "macOS", "Windows", "iOS", "Android"]
alternativeTo: ["claude", "chatgpt", "microsoft-copilot", "chatllm"]
related: ["tool:claude", "tool:chatgpt", "tool:microsoft-copilot", "tool:notebooklm", "tool:gemini-cli", "guide:claude-vs-gpt-vs-gemini-coding", "guide:claude-plans-compared-2026"]
keywords: ["Gemini app", "Google AI Pro", "Google AI Ultra", "Gems", "Deep Research", "Gemini in Workspace"]
summary: "The Gemini app is Google's general-purpose AI assistant, and the one to pick if your company lives in Gmail, Docs, and Sheets. Deep Research produces editable research plans and cited reports, Gems save reusable instructions and files, and paid Google AI plans put Gemini inside Workspace apps. Not to be confused with Gemini CLI, the developer terminal agent."
faq:
  - q: "What is the difference between the Gemini app and Gemini CLI?"
    a: "The Gemini app (gemini.google.com and the mobile apps) is the consumer and workplace assistant for chat, research, images, and Workspace integration. Gemini CLI is a separate open-source terminal agent for developers that runs commands and edits code. Both use Gemini models, but they are different products with different audiences; this page covers the app."
  - q: "How much does the Gemini app cost in 2026?"
    a: "As of September 2026, Google lists the Gemini app at $0 with a Google Account, Google AI Plus at $4.99 per month, Google AI Pro at $19.99 per month, and Google AI Ultra starting at $99.99 per month. Paid tiers raise usage limits (Plus 2x and Pro 4x Free), add Gemini inside Gmail, Docs, and other Google apps, and increase Gemini Notebook limits. As of November 2026, Ultra comes in two tiers: 5x AI Pro's usage limits at $99.99 per month or 20x at $199.99 per month."
  - q: "What can Deep Research in Gemini do?"
    a: "You give it a question, it turns that into a multi-point research plan you can edit, then browses and synthesizes sources into a multi-page report with citations. It can draw on the open web, Gmail, Drive, Chat, and files you upload, and the report can be turned into an Audio Overview or reworked in Canvas. Deep Research is listed on the Free plan, with higher usage on paid plans."
  - q: "Is Gemini a good alternative to Claude?"
    a: "For teams on Google Workspace, Gemini's edge is being inside Gmail, Docs, Sheets, and Meet, plus Deep Research and Gemini Notebook for source-grounded work. Claude is the stronger choice for long, careful writing and for delegated work over your own files with Cowork and Skills. Both offer free tiers, so run the same three real tasks through each before committing to a paid plan."
---

Gemini is Google's general-purpose AI assistant: the app at gemini.google.com, the Android and iOS apps, and the Gemini features that appear inside Gmail, Docs, Sheets, Slides, Drive, Meet, and Vids. This page is about that assistant. It is not about [Gemini CLI](/tools/gemini-cli), Google's open-source terminal agent for developers, which shares the models but is a different product.

It is aimed at people who already work in Google's tools. If your company runs on Workspace, Gemini is the assistant that can read the email thread, draft the doc, and build the spreadsheet without you copying anything between windows. For everyone else it competes head-on with [ChatGPT](/tools/chatgpt) and [Claude](/tools/claude) as a research, writing, and image tool.

## Highlights

- **Deep Research** — turns a question into a research plan you can edit before it runs, then browses sources and writes a multi-page, cited report. It can pull from the web, Gmail, Drive, Chat, and uploaded files, and the output can become an Audio Overview.
- **Gems** — saved assistants with detailed instructions and reference files. Start from Google's premade Gems or build your own for a repeatable job such as a brand-voice editor or a weekly-report writer. Google said on September 30, 2026 that Skills "will soon replace Gems" and that it will migrate existing Gems into skills automatically.
- **Canvas** — a working surface next to the chat for drafting and revising documents and turning research into interactive content.
- **Gemini in Workspace apps** — on paid plans, Gemini sits inside Gmail (summarize threads, draft replies), Docs (formatted first drafts), Sheets (build tables and formulas), Slides, Drive, Meet (notes and captions), and Vids.
- **Gemini Notebook** — Google's source-grounded research notebook, formerly NotebookLM, is available from inside the Gemini app with cross-app syncing. It is covered separately at [Gemini Notebook](/tools/notebooklm).
- **Images, video, and Live** — image generation and editing on the Free plan, video generation on paid plans, and Gemini Live for spoken conversations.

## In a founder or marketer workflow

The pattern that pays off is to keep source material in Drive and let Gemini reach it. A campaign retrospective, for example, starts as a Deep Research request that names the Drive folder and the metric that matters:

```text
Research how our Q2 launch campaign performed. Use the "Q2 launch" Drive
folder for our own data and the web for competitor moves in the same
window. Before you run, show me the research plan so I can remove the
pricing section. Output a report with a one-paragraph executive summary.
```

Edit the plan, run it, then open the report in Canvas to cut it into the memo you actually need. For the recurring version, save the instructions and the folder as a Gem so next quarter is one prompt.

> [!TIP]
> Gemini in Workspace only retrieves content your Google Account already has access to, so a Deep Research run over Drive sees exactly what you could open yourself, and nothing a colleague has not shared with you.

## Good to know

The Gemini app runs on the web, in Android and iOS apps, and in desktop apps for macOS (since April 15, 2026) and Windows 10 or later (since September 10, 2026). Plans as of September 2026, per gemini.google: Free at $0 with a Google Account (as of November 2026, Auto, which picks Gemini 4 Hydrogen or a fast, lightweight model, plus image generation, Deep Research, Gemini Live, Canvas, and Skills), Google AI Plus at $4.99 per month (2x the Free usage limits and Gemini in Gmail, Docs, and Vids), Google AI Pro at $19.99 per month (4x limits, Gemini directly in Google apps, and 5x more Audio Overviews in Gemini Notebook), and Google AI Ultra from $99.99 per month (5x AI Pro's limits, or 20x on the $199.99 tier as of November 2026, plus Deep Think and Gemini Spark in select countries). As of November 2026, the paid plans add Gemini 4 models by tier: Hydrogen on Plus, Neon on Pro, and Carbon on Ultra. Google says usage limits are compute-based, so a long chat with heavy features consumes more than a short one.

For businesses, Gemini in Gmail, Docs, Sheets, and the rest is included in Google Workspace Business Standard and higher rather than bought per user, and company data is not used to train models or serve ads. Availability of individual features still varies by country, language, account type, and age, so check what your Workspace admin has turned on.

If you are choosing between assistants, [Microsoft 365 Copilot](/tools/microsoft-copilot) is the equivalent bet for Office-centric companies, [ChatGPT](/tools/chatgpt) has the broadest consumer feature set, [Claude](/tools/claude) is the pick for long-form writing and delegated work over your own files, and [Mistral Vibe](/tools/mistral-vibe) (formerly Le Chat) is the European option; compare all of them in [the best ChatGPT alternatives](/guides/comparisons/best-chatgpt-alternatives-2026), browse [Gemini alternatives](/tools/gemini/alternatives), or check the [Claude plans comparison](/guides/getting-started/claude-plans-compared-2026).
