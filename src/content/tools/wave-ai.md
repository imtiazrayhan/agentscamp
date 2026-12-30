---
name: "Wave AI"
title: "Wave AI"
description: "Multi-device AI meeting note taker (bot-free desktop, phone calls, mobile/watch, optional bot) with a 29-tool OAuth MCP server, REST API, CLI, and HIPAA BAA."
seoDescription: "Wave AI in 2026: bot-free desktop, phone, and watch capture, 76-language transcripts, 29-tool OAuth MCP server, REST API, CLI, pricing, and HIPAA BAA."
date: 2026-12-30
reviewed: 2026-12-30
url: "https://wave.co"
pricing: "freemium"
category: "assistant"
color: "green"
os: ["Web", "macOS", "Windows", "Linux", "iOS", "Android"]
topics: ["ai-at-work", "ai-agents-systems"]
audience: ["founders", "sales", "marketers", "ai-engineers"]
tags: ["wave-ai", "meeting-notes", "ai-notetaker", "bot-free", "mcp", "api", "cli", "hipaa", "transcription"]
featured: false
alternativeTo: ["granola", "otter-ai", "fathom", "fireflies"]
sameAs:
  - "https://wave.co"
  - "https://wave.co/developers"
  - "https://wave.co/agents"
  - "https://apps.apple.com/app/apple-store/id6448986171"
  - "https://zapier.com/apps/wave-ai/integrations"
related: ["tool:granola", "tool:otter-ai", "tool:fathom", "tool:fireflies", "guide:best-ai-meeting-note-takers-2026", "guide:ai-meeting-notes-action-items", "guide:claude-code-mcp-setup", "glossary:conversation-intelligence", "glossary:model-context-protocol"]
keywords: ["Wave AI", "Wave AI note taker", "Wave AI pricing", "Wave MCP server", "bot-free meeting notes", "HIPAA AI meeting note taker"]
summary: "Wave AI captures, transcribes (76 languages), and summarizes meetings, phone calls, and in-person talks across desktop, Chrome, mobile, and watch without requiring a meeting bot. All plans — including Free (30 min/mo) — include REST API, CLI, and 29-tool OAuth MCP access plus HIPAA BAA availability; Pro ($100/yr as of Dec 2026) adds unlimited recording and six companion apps."
faq:
  - q: "Is Wave AI free, and does the Free plan include API, MCP, and desktop apps?"
    a: "Yes, within a 30-minute monthly cap. As of December 2026, Wave's Free tier ($0, no card required) includes up to 30 minutes of recording or imports per month across iOS, Android, macOS, Windows, Linux (beta), the Chrome extension, and web, and unlocks the REST API (api.wave.co), hosted OAuth MCP server (mcp.wave.co), and CLI (@waveai/cli) with no Pro gate on tokens or OAuth. Pro ($15/month or $100/year — $8.33/month billed yearly, with a 3-day free trial) removes the 30-minute cap and bundles six companion productivity apps. Wave Teams starts at 5 seats ($500/year minimum, $8.33/user/month for 5–9 seats, $8.00 for 10–19, $7.50 for 20+ billed yearly)."
  - q: "Does Wave AI use a bot to record meetings?"
    a: "Only if you choose to. Wave captures Zoom, Google Meet, and Microsoft Teams bot-free through desktop and Chrome system audio, records in-person conversations on iPhone, Android, Apple Watch, and Wear OS without extra hardware, and records two-sided phone calls via Wave Phone. An optional Google Calendar meeting bot is also available when you want unattended capture; when enabled, the bot visibly joins Zoom, Google Meet, or Microsoft Teams as a participant. On bot-free desktop and phone-call capture, consent and participant notice are handled by the user."
  - q: "How do I connect Wave AI to Claude, ChatGPT, or Cursor via MCP?"
    a: "Wave hosts a Streamable-HTTP MCP server at https://mcp.wave.co supporting OAuth 2.0 PKCE and wave_mcp_ tokens, published as 'Wave AI Note Taker' in both Claude's connector directory and ChatGPT's plugin directory. In Claude Code, run claude mcp add --transport http wave https://mcp.wave.co and sign in via OAuth. As of December 2026 (per mcp.wave.co/tools.json), the server exposes 29 tools (27 core read/write tools plus 2 opt-in mcp:import tools) and 6 prompt templates while blocking session or transcript deletion and media edits. A second keyless docs MCP server runs at https://wave.co/mcp."
  - q: "Is Wave AI HIPAA compliant and does it train AI models on recordings?"
    a: "Wave states zero AI model training across all plans (including Free), TLS 1.2+ encryption in transit, and AES-256 encryption at rest on Google Cloud (Firebase/Firestore). Wave's security page documents independent SOC 2 Type 1 compliance (Security criteria as of March 1, 2025; Type 2 in progress) and HIPAA compliance across all plans, with a standard Business Associate Agreement (BAA) available on request before recording protected health information."
---

[Wave AI](https://wave.co) is an AI meeting and conversation note taker built to capture every place people talk rather than only scheduled video calls: bot-free desktop and Chrome audio capture (Zoom, Google Meet, Microsoft Teams), an optional Google Calendar meeting bot, one-tap in-person recording on iPhone, Android, Apple Watch, and Wear OS with no extra hardware, two-sided phone call recording (Wave Phone), and audio/video/podcast/YouTube imports. Every recording is transcribed in 76 languages with speaker diarization and turned into structured summaries and searchable transcripts.

What separates Wave for developers and AI-native teams is its agent surface, documented at [wave.co/developers](https://wave.co/developers) and [wave.co/agents](https://wave.co/agents). A scoped REST API (`api.wave.co`), a hosted Streamable-HTTP [MCP](/glossary/model-context-protocol) server (`mcp.wave.co`), and an npm CLI (`@waveai/cli`) all read and act on the same session library — and all three work on the Free tier as well as Pro and Teams. The [best AI meeting note takers roundup](/guides/comparisons/best-ai-meeting-note-takers-2026) compares Wave AI directly against Krisp, [Granola](/tools/granola), [Otter.ai](/tools/otter-ai), [Fathom](/tools/fathom), and [Fireflies](/tools/fireflies).

## Highlights

- **Multi-surface capture (bot-free or optional bot):** Bot-free system-audio capture on macOS, Windows, Linux (beta), and Chrome for Zoom, Google Meet, and Teams; optional Google Calendar bot that visibly joins calls as a participant; background mobile capture on iOS and Android; wrist recording on Apple Watch and Wear OS; two-sided call capture via Wave Phone; and URL/file imports (WavePod and WaveTube).
- **76-language transcripts, Live Captions, and Wave Keyboard:** Speaker-diarized transcription and bilingual translation across 76 languages, on-device Live Captions during recording on iOS and Android 13+ (no speaker names until the full post-call transcript arrives), Ask Wave cross-session AI chat with citations, and Wave Keyboard dictation across iOS, Android, macOS, Windows, and Linux.
- **29-tool hosted OAuth MCP server (`https://mcp.wave.co`):** Listed as **Wave AI Note Taker** in both Claude's connector directory and ChatGPT's plugin directory, and verified at [mcp.wave.co/tools.json](https://mcp.wave.co/tools.json). Exposes 29 tools (15 read tools for hybrid semantic/keyword search, transcripts, signed media URLs, folders, sharing, and speaker profiles; 12 core write tools for action items, notes/summaries, folders, sharing, and session updates; plus 2 opt-in `mcp:import` tools, `import_recording_from_url` and `create_recording_upload`) and 6 prompt templates, while blocking session/transcript deletion and media mutation. A separate keyless docs server at `https://wave.co/mcp` serves docs and the OpenAPI spec before signup.
- **REST API, webhooks, and CLI:** `https://api.wave.co/v1` ships an [OpenAPI 3.1 spec](https://wave.co/openapi.json), 13 granular `wave_api_` permission scopes, webhooks, and a cursor event feed alongside the `@waveai/cli` npm package.
- **Six bundled companion apps on Pro:** Wave Pro includes Wave Sign (e-signatures), Wave Clip (screen recording), Wave Cal (scheduling), Wave PDF (PDF tools), Wave Forms (forms), and Wave Room (data rooms) at no extra cost.
- **Everyday workflow integrations:** Wave for Slack (private DM or `@Wave` Q&A without reading channels), Zapier (listed as Wave AI with a New Session Ready trigger), an official Obsidian Community Plugin syncing Markdown transcripts and action items into local vaults, OneNote, Google Calendar, PDF, and email exports.
- **All-plans HIPAA compliance and zero training:** Documented at [wave.co/security](https://wave.co/security) — zero AI model training on any plan, TLS 1.2+ in transit, AES-256 at rest on Google Cloud (Firebase/Firestore), independent SOC 2 Type 1 (Security criteria as of March 1, 2025; Type 2 in progress), and HIPAA compliance across all plans with a standard BAA available on request.

## In an AI-assisted workflow

Connect the hosted OAuth MCP server directly in Claude Code (or optionally add the keyless docs server while integrating `api.wave.co`):

```bash
# Hosted Wave AI Note Taker MCP server (OAuth 2.0 PKCE — works on Free, Pro, and Teams)
claude mcp add --transport http wave https://mcp.wave.co

# Optional keyless docs MCP server for reading Wave's API docs and OpenAPI spec
claude mcp add --transport http wave-docs https://wave.co/mcp

# Or drive the same session library from the terminal
npx @waveai/cli --help
```

Once connected, an assistant can run hybrid semantic search across your call library without pasting raw transcripts into chat:

```text
Search my Wave sessions from the last 14 days for every open commitment
I made on pricing or delivery dates. Group by person, cite the session title
and date, and do not invent items that are not in the transcripts.
```

Because Wave's MCP write surface allows creating/updating action items, notes, folders, and sharing while disallowing destructive session or transcript deletion, an agent can organize follow-ups without risking permanent data loss. Pair the output with the [AI meeting notes and action items workflow](/guides/workflow/ai-meeting-notes-action-items) before circulating final minutes.

> [!NOTE]
> On bot-free desktop and phone-call capture, consent and participant notice are handled by the user — Wave does not inject an automatic audio announcement and reminds users to inform participants under local recording-consent laws. When using the optional calendar bot, the bot visibly joins Zoom, Google Meet, or Microsoft Teams as a participant.

## Pricing

As of December 2026 on [wave.co/pricing](https://wave.co/pricing):

| Plan | Price (as of Dec 2026) | What is included |
| --- | --- | --- |
| **Free** | `$0` (no card required) | 30 minutes/month of recording or imports across iOS, Android, macOS, Windows, Linux (beta), Chrome extension, and web; full access to REST API (`api.wave.co`), 29-tool OAuth MCP (`mcp.wave.co`), and CLI (`@waveai/cli`); zero AI training; HIPAA BAA available on request |
| **Wave Pro** | `$15`/month or `$100`/year (`$8.33`/month billed yearly; 3-day free trial) | Unlimited recording and imports across all surfaces, 76 languages, Wave Keyboard, Slack/Zapier/Obsidian integrations, plus six bundled companion apps (Wave Sign, Wave Clip, Wave Cal, Wave PDF, Wave Forms, Wave Room) |
| **Wave Teams** | `$8.33`/user/month (5–9 seats), `$8.00` (10–19), `$7.50` (20+); billed yearly, 5-seat minimum (`$500`/year min) | Everything in Pro with centralized team billing, seat admin console, private member accounts, and standard HIPAA BAA |

Developers looking strictly for raw speech-to-text transcription should note that Wave also operates a separate pay-as-you-go **Wave Transcribe API** (`$0.07`/hour flat as of December 2026, authenticated with separate `wt_live_` keys) distinct from the session library at `api.wave.co`.

## Good to know

- **Company & scale:** Built by Mohrer Associates LLC (founded 2024 in New York by Josh Mohrer, largely operated as a solo practice with AI tooling). Wave reports over 300M minutes transcribed (5M+ hours) and 4.9/5 across 13,000+ App Store reviews.
- **Cloud audio storage & no on-prem:** Unlike [Granola](/tools/granola), Wave uploads and stores audio in the cloud (Google Cloud / Firebase) until you delete it, and does not offer an on-prem or self-hosted deployment.
- **SOC 2 Type 2 in progress:** Wave completed independent SOC 2 Type 1 (Security criteria, March 1, 2025); enterprise security teams that strictly require a completed SOC 2 Type 2 observation window will note Type 2 is currently in progress.
- **Not a sales-coaching platform:** Unlike [Fireflies](/tools/fireflies) or [Fathom](/tools/fathom) Business, Wave focuses on multi-surface capture, personal/team recall, and developer/agent access rather than CRM deal scorecards or rep coaching analytics.
- **Where it fits against alternatives:** Choose [Granola](/tools/granola) if you want zero stored audio and hybrid human+AI notes; [Fathom](/tools/fathom) for unlimited free video recording and sales scorecards; [Otter.ai](/tools/otter-ai) for shared live transcripts; and [Fireflies](/tools/fireflies) for 100+ languages and enterprise CRM pipelines. Pick Wave AI when you want one note taker spanning desktop calls, phone calls, and mobile/watch recording with Free-tier API/CLI/29-tool MCP access and all-plans HIPAA BAA availability. See [Wave AI alternatives](/tools/wave-ai/alternatives) and the [2026 meeting note takers comparison](/guides/comparisons/best-ai-meeting-note-takers-2026).
