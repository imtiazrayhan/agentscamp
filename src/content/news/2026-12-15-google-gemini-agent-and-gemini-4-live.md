---
title: "Google Launches Proactive Gemini Agent and Agentic Gemini 4 Live"
description: "Google launches a free proactive Gemini agent running web tasks in Cloud Agent Compute Engine VMs, plus global Gemini 4 Live in 70+ languages."
kind: "update"
category: "agents"
date: "2026-12-15"
author: "Imtiaz Rayhan"
topics:
  - "ai-agents-systems"
  - "multimodal-ai"
  - "ai-at-work"
  - "ai-safety-security"
audience:
  - "developers"
  - "ai-engineers"
  - "founders"
tags:
  - "google"
  - "gemini-agent"
  - "gemini-4-live"
  - "voice-agents"
  - "background-agents"
summary: "Google launched the proactive Gemini agent on December 14, 2026 at no cost in the U.S., Canada, Australia, and South Korea across mobile, web, macOS, and Windows, running background web tasks in hardware-isolated Cloud VMs. Simultaneously, Gemini 4 Live brings parallel background task execution globally in 70+ languages."
keyTakeaways:
  - "The new Gemini agent lives in a dedicated persistent Agent tab across Android, iOS, web, macOS, and Windows, combining morning inbox/calendar briefings with background errand execution at no cost."
  - "Background web browsing executes inside dedicated, hardware-isolated virtual machines powered by Google Cloud's Agent Compute Engine, with live Activity monitoring, screen takeover, and 1-tap or voice confirmation gates."
  - "Deep Google ecosystem wiring spans Gmail, Calendar, Drive, Photos, Google Password Manager delegated sign-in, local business phone calling (U.S./CA/AU/NZ), and U.S. Google Pay checkout with upcoming Universal Commerce Protocol (UCP) support."
  - "Powered by the new Gemini 4 Live model, Gemini Live adds >30% faster voice responses, camera/screen-to-Docs/Sheets actions, and parallel background execution that keeps running after users hang up."
  - "The proactive Agent tab rolls out first in the U.S., Canada, Australia, and South Korea (excluding the U.K. and EEA), while upgraded Gemini Live rolls out globally across 70+ languages on Android and iOS."
sources:
  - title: "Meet the new Gemini agent, built to stay steps ahead"
    url: "https://blog.google/innovation-and-ai/products/gemini-app/new-gemini-agent/"
    publisher: "Google"
  - title: "The biggest upgrade to Gemini Live yet"
    url: "https://blog.google/innovation-and-ai/products/gemini-app/new-gemini-live-agent/"
    publisher: "Google"
  - title: "Gemini Agent Overview"
    url: "https://gemini.google/overview/agent/"
    publisher: "Google"
related:
  - "tool:gemini"
  - "guide:building-multi-step-workflows"
  - "guide:owasp-agentic-top-10"
  - "glossary:human-in-the-loop"
  - "glossary:multimodal-ai"
faq:
  - q: "Where does Google's Gemini agent run background web tasks?"
    a: "Background web work runs inside dedicated, hardware-isolated virtual machines powered by Google Cloud's Agent Compute Engine. Users can watch progress in real time through the Activity view, take over the remote screen at any time, and approve sensitive steps like sending emails, editing calendar invites, or paying with a single tap or voice confirmation."
  - q: "What is new in Gemini Live powered by Gemini 4 Live?"
    a: "Upgraded Gemini Live runs on the new Gemini 4 Live model with voice responses over 30% faster. Users can queue multiple tasks in parallel while continuing to talk, interrupt mid-sentence to redirect work, point their phone camera or share their screen to organize findings directly into Google Docs or Sheets, and hang up or lock their phone while tasks finish in the background."
  - q: "Which regions and platforms get the new Gemini agent and Gemini Live upgrade?"
    a: "The free proactive Gemini agent (Agent tab) is rolling out across Android, iOS, web, macOS, and Windows in the U.S., Canada, Australia, and South Korea (excluding the U.K. and EEA), with broader expansion planned early next year. Upgraded agentic Gemini Live is rolling out globally at no cost on Android and iOS in 70+ languages; Google Pay checkout is U.S.-only and business calling covers the U.S., Canada, Australia, and New Zealand."
---

Google launched a free, proactive **[Gemini](/tools/gemini) agent** on December 14, 2026 alongside a global agentic upgrade to **Gemini Live** powered by the new **Gemini 4 Live** model. Together, the releases unify single-thread persistent assistance, hardware-isolated cloud browser execution, and asynchronous multimodal voice delegation across mobile and desktop platforms.

## What changed

Rather than isolating autonomous tasks behind separate modes or paid tiers, Google is embedding long-running agent execution directly into the consumer Gemini app:

- **One continuous Agent thread:** A new `Agent` tab across Android, iOS, web, macOS, and Windows keeps quick questions, daily plans, and background jobs in a single ongoing thread. Existing isolated chats and Notebooks remain available, with Chat and Tasks scheduled to merge automatically over time.
- **Proactive briefings and nudges:** Connected via Personal Intelligence to Gmail, Google Calendar, Drive, and Photos, the agent delivers morning summaries of schedule conflicts and inbox priorities, then stays silent unless an event merits attention—such as an unpaid invoice, double-booking, urgent email, or missing travel reservation.
- **Delegated credentials, commerce, and calling:** With explicit user permission, the agent can authenticate through **Google Password Manager** without exposing raw passwords, monitor prices and check out via **Google Pay** in the U.S. (with upcoming support for the **Universal Commerce Protocol (UCP)**), and place phone calls to local businesses in the U.S., Canada, Australia, and New Zealand. Beta **Google Messages** integration is also rolling out on Android for U.S. Google AI subscribers.
- **Agentic Gemini Live (`Gemini 4 Live`):** Google upgraded Gemini Live—whose daily users doubled over the past six months—with voice latency **more than 30% faster** and non-blocking parallel tool execution. Users can hand off multiple errands in one voice turn, steer mid-sentence, point a camera or share a screen to populate Google Docs and Sheets, and lock their phone while background jobs complete and trigger notifications.

## Isolation, approvals, and availability

For web-based tasks, Gemini runs each background job inside dedicated, **hardware-isolated virtual machines** powered by **Google Cloud's Agent Compute Engine**. Users can inspect step-by-step execution inside the live `Activity` panel, take over the remote browser session directly, and manage independent privacy controls over connected apps and history.

High-consequence actions—including sending messages, modifying shared documents or calendar invites, booking services, and completing payments—enforce explicit [human-in-the-loop](/glossary/human-in-the-loop) approval via voice or 1-tap confirmation.

Rollout begins immediately at **no cost** (18+ accounts):

- **Gemini agent (`Agent` tab):** Rolling out across Android, iOS, web, macOS, and Windows in the **U.S., Canada, Australia, and South Korea** (excluding the U.K. and EEA), expanding to additional countries early in 2027.
- **Agentic Gemini Live (`Gemini 4 Live`):** Rolling out globally on **Android and iOS** across **70+ languages and dialects**.

## Why it matters for builders

Two architectural patterns stand out for engineers designing [multi-step agent workflows](/guides/advanced/building-multi-step-workflows). First, mainstream agents are converging on **decoupled voice and background execution**: instead of blocking a live audio session on slow tool calls, `Gemini 4 Live` dispatches parallel jobs that outlive the voice connection. Second, isolating untrusted web browsing in ephemeral cloud VMs while keeping credential injection behind a vault (Password Manager) and checkout behind a standardized protocol (**UCP**) directly addresses core risks in the [OWASP Agentic Top 10](/guides/ai-safety/owasp-agentic-top-10). Shipping those primitives free to consumer users raises the baseline UX expectations for every third-party assistant.
