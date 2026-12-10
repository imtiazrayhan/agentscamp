---
title: "Google AI Ultra Opens 30-Day Pilot for Third-Party Coding Agents"
description: "Google AI Ultra subscribers can now use Gemini 4 Neon, Carbon, and Hydrogen in Amp, OpenCode, Pi, and four other coding agents through January 9, 2027."
kind: "update"
category: "agents"
date: "2026-12-10"
author: "Imtiaz Rayhan"
topics:
  - "ai-agents-systems"
  - "coding-languages"
  - "ai-safety-security"
audience:
  - "developers"
  - "ai-engineers"
tags:
  - "google"
  - "gemini-4"
  - "coding-agents"
  - "opencode"
  - "amp"
summary: "Google launched a 30-day pilot (through January 9, 2027) giving personal Google AI Ultra subscribers a separate monthly allowance to run Gemini 4 Neon, Carbon, Hydrogen, and Gemini 3.5 Flash-Lite in seven third-party coding agents—including Amp, OpenCode, and Pi—without touching Google Antigravity quotas."
keyTakeaways:
  - "Personal Google AI Ultra subscribers can connect seven officially supported coding agents—Amp, Vercel's fx, Hermes Agent, omp, OpenClaw, OpenCode, and Pi—through January 9, 2027."
  - "The pilot grants a separate shared monthly third-party allowance across Gemini 4 Neon, Gemini 4 Carbon, Gemini 4 Hydrogen, and Gemini 3.5 Flash-Lite without reducing Google Antigravity, Gemini app, or AI Studio limits."
  - "Requests routed through the pilot are governed by Gemini API Unpaid Services Terms, meaning prompts, code context, and tool calls may be logged and used to improve Google models—unsuitable for confidential enterprise code."
  - "Shared Google Family members, Google AI Pro/Plus plans, and Google Workspace, Education, or Ultra for Business accounts are excluded; those workflows require a paid Gemini API key."
  - "Connecting uses inference-only OAuth scopes bound to the setup machine, while reusing an Antigravity login or unofficial third-party proxy remains a violation of Antigravity Terms of Service."
sources:
  - title: "Try your Google AI Ultra plan in eligible coding agents"
    url: "https://blog.google/innovation-and-ai/technology/developers-tools/google-ai-ultra-eligible-coding-agents/"
    publisher: "Google"
  - title: "Use your Google AI Ultra plan in eligible coding agents"
    url: "https://aistudio.google.com/docs/google-ai-plan-in-other-apps"
    publisher: "Google AI Studio"
related:
  - "guide:ai-coding-agents-cli-2026"
  - "guide:claude-code-vs-opencode"
  - "guide:data-privacy-for-llm-apps"
  - "tool:opencode"
  - "tool:amp"
faq:
  - q: "Which third-party coding agents are eligible for the Google AI Ultra pilot?"
    a: "The seven officially eligible apps are Amp (Amp Frontier), fx (Vercel), Hermes Agent (Nous Research), omp (Stencil Labs), OpenClaw, OpenCode (Anomaly), and Pi (Earendil). T3 Code does not require the pilot because it connects through Google Antigravity's official Agent Client Protocol (ACP) runtime."
  - q: "Does using Gemini 4 in third-party agents consume my Google Antigravity quota?"
    a: "No. During the 30-day pilot through January 9, 2027, eligible third-party apps draw from a separate monthly third-party allowance shared across all connected apps and models, leaving your Google Antigravity, Gemini app, and Google AI Studio usage limits untouched."
  - q: "Can I use my Google AI Ultra plan in third-party coding agents on work or proprietary repositories?"
    a: "Google explicitly advises against it. Pilot traffic falls under Gemini API Additional Terms of Service for Unpaid Services, under which prompts, code context, tool calls, and responses may be logged and used to improve Google products and models. For commercial or confidential code, connect a paid Gemini API key backed by Google Cloud Billing."
---

Google has launched a **30-day pilot running through January 9, 2027** that lets personal Google AI Ultra subscribers authenticate directly inside seven third-party coding agents to run Gemini 4 models—at no extra charge from Google and without drawing down existing Google Antigravity limits.

## What changed

Until now, using Gemini models inside third-party [CLI coding agents](/guides/prompting/ai-coding-agents-cli-2026) required configuring a separate Gemini API key or routing through unsupported plugins. Under the pilot announced December 9, 2026, individual Google AI Ultra subscribers and paying family plan managers on personal `@gmail.com` accounts can select **Google AI Ultra plan** inside an eligible agent's provider settings and complete a browser-based OAuth flow.

Seven partner tools are supported at launch:

- **[Amp](/tools/amp)** (Amp Frontier)
- **fx** (Vercel)
- **Hermes Agent** (Nous Research)
- **omp** (Stencil Labs)
- **OpenClaw** (OpenClaw Foundation)
- **[OpenCode](/tools/opencode)** (Anomaly)
- **Pi** (Earendil)

Google also clarified that **T3 Code** does not need the pilot because it runs the official Google Antigravity runtime over the Agent Client Protocol (ACP).

## Models, quotas, and technical limits

Connecting a Google AI Ultra plan unlocks four model IDs inside eligible agents, all drawing from a single shared monthly third-party allowance separate from Google Antigravity, the Gemini app, and Google AI Studio:

- `gemini-4-neon` (Gemini 4 Neon) — deep reasoning with fast end-to-end completion across software engineering and research
- `gemini-4-carbon` (Gemini 4 Carbon) — highest-capability reasoning for long-horizon debugging and complex tasks
- `gemini-4-hydrogen` (Gemini 4 Hydrogen) — faster, lighter everyday interactive coding
- `gemini-3.5-flash-lite` (`gemini-flash-lite-latest`) — low-latency background searches and lightweight tasks

The connection grants inference-only permissions (plus basic account profile info) and never exposes Gmail, Google Drive, Google Chat, Gemini app chats, Cloud Billing, or Gemini API keys. However, several API features are disabled on subscription-backed calls—including **Google Search grounding (`google_search`), server-side Deep Research, File Search, image generation, and text-to-speech**—returning `400`, `403`, or zero-quota `429` errors. Each OAuth session is also bound to the machine where setup runs, so remote SSH or container environments require port forwarding (`ssh -L`) or pasting the `127.0.0.1` callback URL rather than copying credential files across hosts.

## Eligibility and compliance caveats for builders

Three operational constraints matter before connecting a repository:

1. **Unpaid Services data terms apply**: Google's pilot documentation states that requests made through a personal Google AI Ultra plan in eligible third-party apps fall under the Gemini API Additional Terms of Service for Unpaid Services. Prompts, code context, tool calls, and responses **may be logged and used to improve Google products and models**. Teams handling regulated or proprietary codebases should review [data privacy practices for LLM apps](/guides/ai-safety/data-privacy-for-llm-apps) and stick to a paid Gemini API key under Google Cloud Billing.
2. **Strict plan exclusions**: Shared Google Family group members, Google AI Pro and Plus subscribers, and Google Workspace, Education, and Google AI Ultra for Business accounts are ineligible during the pilot.
3. **Terms-of-service enforcement**: Google warns that using a Google AI Ultra subscription inside unlisted apps, unofficial plugins, or proxies—or reusing a Google Antigravity login in a third-party harness—violates Terms of Service and can result in permanent loss of access.

Once the monthly pilot allowance runs out (or after January 9, 2027), developers can switch back to a Gemini API key—including the monthly API credits bundled with personal Ultra subscriptions—without affecting their core Antigravity or Gemini app access.
