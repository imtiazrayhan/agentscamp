---
name: "Gemini Notebook (formerly NotebookLM)"
title: "Gemini Notebook (NotebookLM)"
description: "Google's source-grounded research notebook, renamed from NotebookLM in July 2026, that answers only from your uploaded sources and turns them into media."
seoDescription: "Gemini Notebook (formerly NotebookLM) for founders and analysts: sources, Audio and Video Overviews, Free vs Google AI Pro and Ultra limits, September 2026."
date: 2026-09-10
updated: 2026-10-06
url: "https://notebook.google"
pricing: "freemium"
category: "assistant"
color: "yellow"
topics: ["ai-at-work", "rag-retrieval"]
audience: ["founders", "marketers"]
tags: ["notebooklm", "gemini-notebook", "google", "research", "source-grounded"]
featured: false
os: ["Web", "iOS", "Android"]
alternativeTo: ["perplexity", "claude"]
related: ["tool:perplexity", "tool:claude", "tool:gemini", "tool:chatgpt", "glossary:grounding", "glossary:rag"]
keywords: ["NotebookLM", "Gemini Notebook", "Audio Overview", "Video Overview", "source-grounded AI", "Google AI Pro"]
summary: "Gemini Notebook is Google's source-grounded research tool, renamed from NotebookLM on July 16, 2026. Upload sources (PDFs, Docs, Slides, web pages, YouTube, audio) and it answers only from them with inline citations, then generates Audio and Video Overviews, mind maps, quizzes, and reports. Free with a Google Account; AI Pro and Ultra raise the limits."
faq:
  - q: "Is NotebookLM the same as Gemini Notebook?"
    a: "Yes. Google renamed NotebookLM to Gemini Notebook on July 16, 2026. It remains a standalone product, existing links redirect, and the same notebooks are now also reachable inside the Gemini app with cross-app syncing. The rename came with a secure cloud computer that lets the notebook write and run code for data analysis over your sources."
  - q: "What can I add as a source?"
    a: "Google Docs, Slides (up to 100 slides), Sheets, PDFs, Word, PowerPoint, text, Markdown, CSV, ePub, images, audio files, web URLs, public YouTube videos, pasted text, and Gemini chats. Each source can be up to 500,000 words or 200 MB for uploads. Free notebooks hold up to 50 sources; Google AI Pro raises that to 300 and Ultra to 600 per notebook."
  - q: "How much does Gemini Notebook cost?"
    a: "It is free with a Google Account: as of September 2026, 100 notebooks, 50 sources per notebook, 50 chats a day, and 3 Audio Overviews a day. Google AI Pro ($19.99 per month) lifts that to 500 notebooks, 300 sources, 500 chats, and 20 Audio Overviews a day; Google AI Ultra (from $99.99 per month) allows 600 sources, 5,000 chats, and 200 Audio Overviews a day. Workspace business plans include it as a core service, and a Gemini Notebook for Enterprise edition exists on Google Cloud."
  - q: "How is Gemini Notebook different from Perplexity or Claude?"
    a: "Gemini Notebook only answers from the sources you give it, which makes it the tool for digesting a fixed pile of documents: a data room, a research corpus, a course. Perplexity searches the open web and cites what it finds. Claude reads long documents too and is the better writer, and with Cowork it can act on files rather than just explain them. Notebook is the cheapest way to interrogate a document set with reliable citations."
---

Gemini Notebook is Google's source-grounded research tool. Until July 16, 2026 it was called NotebookLM, and most people still know it by that name; the product is the same, with the old notebooklm.google address redirecting. You create a notebook, add the sources that matter, and then ask questions, get summaries, and generate outputs that draw only on those sources, with inline citations that point back to the exact passage.

It is aimed at anyone who has to understand a pile of documents rather than the whole internet: a founder working through a data room or a set of customer interviews, a marketer digesting a research report, an analyst who needs the numbers from twelve PDFs in one place. Because it will not answer from outside your sources, it behaves less like a chatbot and more like a research assistant who has only read what you handed over, which is exactly what you want for accuracy. It is the practical face of [grounding](/glossary/grounding) and [RAG](/glossary/rag) for non-developers.

## Highlights

A notebook can generate a large draft study set, but the next useful step is reviewing small recall prompts against the passages they came from. The [AI study-card workflow](/guides/workflow/ai-study-cards-from-notes) keeps answers, exact source evidence and unresolved questions together before a learner starts practicing.

- **Source-grounded answers with citations** — chat with the notebook and every answer cites the source passage it came from, so checking is one click.
- **Broad source support** — Google Docs, Slides, Sheets, PDFs, Word, PowerPoint, Markdown, CSV, ePub, images, audio, web pages, public YouTube videos, pasted text, and Gemini chats, up to 500,000 words or 200 MB per source.
- **Audio and Video Overviews** — generate a podcast-style discussion or a narrated video explainer of your sources; audio can be downloaded for offline listening in the mobile app.
- **Study and briefing outputs** — mind maps, flashcards, quizzes, infographics, slide decks, and reports built from the same sources.
- **Code execution over your sources** — since the July 2026 rename, each notebook has a secure cloud computer that can write and run code for data analysis grounded in your sources, rolling out first to Google AI Ultra and Workspace, then Pro.
- **Inside the Gemini app** — notebooks now appear in the [Gemini](/tools/gemini) app with cross-app syncing, and Google has said they are coming to AI Mode in Search.

## In a founder or analyst workflow

The pattern is one notebook per decision. Load everything relevant, then ask questions that force the notebook to reconcile sources against each other rather than summarize each one:

```text
Sources: our last 3 board decks, the Q2 P&L export, and the two analyst
reports on the category. Where do the analyst growth assumptions differ
from the numbers in our own decks? Quote the specific figures from each
source and flag any place a deck contradicts the P&L.
```

For a complete worked example, follow [AI document research with citations](/guides/workflow/ai-document-research-with-citations): register sources, preserve contradictions, and check the claims before drafting.

When the answer holds up, generate an Audio Overview for the drive to the meeting, or a slide deck as the skeleton for the real one. For the write-up itself, hand the cited findings to [Claude](/tools/claude) or [ChatGPT](/tools/chatgpt), which are stronger at long-form drafting; Notebook is for understanding, not for prose.

> [!NOTE]
> The mobile app covers chat, Audio Overviews, flashcards, quizzes, infographics, and slide decks, but notes, mind maps, reports, and data tables are desktop-only as of September 2026.

## Good to know

Gemini Notebook runs on the web and in Android (Android 10 and up) and iPhone and iPad apps, with iOS availability more limited by country. Plans as of September 2026, per Google's upgrade page: Free with a Google Account (100 notebooks, 50 sources per notebook, 50 chats and 3 Audio Overviews a day), Google AI Pro at $19.99 per month (500 notebooks, 300 sources, 500 chats and 20 Audio Overviews a day, plus higher access to Gemini models), and Google AI Ultra from $99.99 per month (600 sources per notebook, 5,000 chats and 200 Audio Overviews a day). Paid plans also remove the watermark on generated media in most countries.

With a work or school account, Gemini Notebook is a core Workspace service in Business Starter, Business Standard, Business Plus, and the Enterprise and Education editions, with the enterprise data protections those plans carry: uploads, chats, and outputs are not reviewed by humans or used to train models. Google Cloud also sells Gemini Notebook for Enterprise with higher artifact limits and controls such as VPC Service Controls and IAM. Google says more than 30 million people and 600,000 organizations use the product.

If your questions need the open web rather than a fixed document set, [Perplexity](/tools/perplexity) is the closer tool, and [Perplexity Comet](/tools/perplexity-comet) puts the same engine in a browser that can read your open tabs; if you need the documents acted on rather than explained, look at [Claude](/tools/claude), compare general assistants in [the best ChatGPT alternatives](/guides/comparisons/best-chatgpt-alternatives-2026), or browse [NotebookLM alternatives](/tools/notebooklm/alternatives).
