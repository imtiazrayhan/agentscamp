---
title: "Google Launches Gemini Live 1 and Full-Duplex Gemini Live Duplex 1"
description: "Google DeepMind ships gemini-live-1 with 95% implicit caching and gemini-live-duplex-1 ($0.09/min) for simultaneous audio-visual voice conversation."
kind: "update"
category: "models"
date: "2026-12-17"
author: "Imtiaz Rayhan"
topics:
  - "multimodal-ai"
  - "ai-agents-systems"
  - "llm-app-dev"
  - "mlops-ai-infra"
audience:
  - "developers"
  - "ai-engineers"
  - "founders"
tags:
  - "google"
  - "gemini-live-1"
  - "gemini-live-duplex-1"
  - "voice-agents"
  - "full-duplex"
summary: "Google DeepMind released Gemini Live 1 and Gemini Live Duplex 1 on December 16, 2026 in Google AI Studio and the Gemini API. Gemini Live 1 keeps existing list pricing with 95% implicit caching across 70+ languages; Gemini Live Duplex 1 is Google's first full-duplex audio-visual model, priced at $0.09/min for audio."
keyTakeaways:
  - "Gemini Live 1 (gemini-live-1, stable) replaces turn-based production baselines across 70+ languages and 2,000+ voices, hitting 88.0% on Sierra Tau-Bench 3.0 Voice (up from 79.2%) and #3 on the Artificial Analysis Speech-to-Speech Index."
  - "Gemini Live Duplex 1 (gemini-live-duplex-1, v1beta) is Google's first full-duplex audio-visual model that sees, listens, and speaks on one continuous stream, debuting at #1 on the Artificial Analysis Speech-to-Speech Index and 88.4% on Full-Duplex-Bench v1.5."
  - "Both models add implicit context caching with a 95% discount on cached input tokens (explicit caching is unsupported) and embed imperceptible SynthID watermarks on generated speech."
  - "Gemini Live Duplex 1 switches to dual-meter billing: $0.09/min audio or $0.105/min audio plus 1 FPS video (billed per second, including silence) plus $1.50/$7.50 per 1M thinking tokens, with a $0.02/min standby rate marked coming soon."
  - "Duplex 1 runs solely on the Live Interactions API, requires store: false, drops idle sessions after 60 seconds, and enforces tighter concurrency caps (1 free; 10/25/50 across Paid Tiers 1–3) than Gemini Live 1 (5 free; 100/250/1,000)."
sources:
  - title: "Pushing the frontier of natural conversations with Gemini Live 1 and Gemini Live Duplex 1"
    url: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-live-duplex-1/"
    publisher: "Google DeepMind"
  - title: "Gemini Live 1 model documentation"
    url: "https://aistudio.google.com/docs/models/gemini-live-1"
    publisher: "Google AI Studio"
  - title: "Gemini Live Duplex 1 model documentation"
    url: "https://aistudio.google.com/docs/models/gemini-live-duplex-1"
    publisher: "Google AI Studio"
  - title: "Gemini API rate limits"
    url: "https://aistudio.google.com/docs/rate-limits"
    publisher: "Google AI Studio"
related:
  - "tool:gemini"
  - "guide:realtime-voice-apis"
  - "guide:prompt-caching-kv-cache-agent-loops"
  - "guide:best-voice-agent-platforms-2026"
  - "news:2026-12-15-google-gemini-agent-and-gemini-4-live"
  - "news:2026-12-11-google-gemini-transcribe-1"
faq:
  - q: "How does Gemini Live 1 differ from Gemini Live Duplex 1?"
    a: "Gemini Live 1 is a stable, token-billed model built for global production voice agents across 70+ languages and runs on both the Live Interactions API and BidiGenerateContent. Gemini Live Duplex 1 is a v1beta full-duplex model primarily optimized for English that listens, watches 1 FPS video, and speaks simultaneously on a single stream, runs only on the Live Interactions API, and bills per second of session time plus thinking tokens."
  - q: "How much does Gemini Live Duplex 1 cost when nobody is speaking?"
    a: "Until Google launches its $0.02/min standby mode, an open Gemini Live Duplex 1 session bills at the full rate—$0.09/min for audio or $0.105/min for audio plus 1 FPS video—even during silence. Idle or detached sessions terminate automatically after 60 seconds, and apps should call interaction.complete when a conversation ends."
  - q: "Is Gemini Live 1 a drop-in replacement for Gemini 4 Live?"
    a: "Not for every integration. On BidiGenerateContent, gemini-live-1 does not yet support setup.history_config or role: model turns in client_content.turns, and File API URIs are unsupported across both transports (media must be sent inline as base64). Apps needing BidiGenerateContent history seeding must either migrate to Live Interactions create-time silent seeding or stay on gemini-4-live, which has no announced shutdown date."
---

Google DeepMind launched **Gemini Live 1** (`gemini-live-1`) and **Gemini Live Duplex 1** (`gemini-live-duplex-1`) on December 16, 2026 in Google AI Studio and the Gemini API. Adopting the audio naming convention introduced with [Gemini Transcribe 1](/news/2026-12-11-google-gemini-transcribe-1) and upgrading the [Gemini 4 Live](/news/2026-12-15-google-gemini-agent-and-gemini-4-live) foundation in the [Gemini](/tools/gemini) mobile app, the release splits developer voice infrastructure into a stable multilingual workhorse and Google's first full-duplex audio-visual model.

## What changed

- **Gemini Live 1 (`gemini-live-1`, stable):** Targets high-scale production voice agents across **70+ languages** and **2,000+ preset voices** (131,072 input tokens; 65,536 output tokens). It runs on both the Live Interactions API (WebRTC and WebSocket) and the existing `BidiGenerateContent` WebSocket, adds configurable `thinking_level` (`minimal` default, `low`, `medium`, `high`) with smoother narration during multi-step tool calls, and lifts Sierra Tau-Bench 3.0 Voice task completion to **88.0%** (up from 79.2%). It ranks **#3** on the Artificial Analysis Speech-to-Speech Index.
- **Gemini Live Duplex 1 (`gemini-live-duplex-1`, `v1beta`):** Weaves incoming audio (16 kHz PCM or WebRTC Opus), live 1 FPS video, and outgoing speech (24 kHz PCM or Opus) into one continuous stream so the model emits active-listening cues, tolerates backchanneling without aborting, and interjects mid-thought while still watching. Primarily optimized for **English** (with 2,000+ voices), it debuts at **#1** on the Artificial Analysis Speech-to-Speech Index and posts an **88.4%** four-task average on Full-Duplex-Bench v1.5.
- **Implicit caching and `LiveAV-Bench`:** Both models introduce **95% discounted implicit context caching** (explicit caching is unsupported) and SynthID watermarking on all generated audio. Google also released **LiveAV-Bench**, a benchmark testing spoken turn-taking and interruption handling alongside live video Q&A and hallucination checks.

## Key specs, pricing, and limits

Both models offer a Free tier (data used to improve products) and Paid tier (data not used to improve products). Google Search grounding shares 5,000 free requests/month across Gemini 3+ models, then bills $14 per 1,000 (1,500/day cap).

| Specification | `gemini-live-1` (Stable) | `gemini-live-duplex-1` (`v1beta`) |
| --- | --- | --- |
| Transports | Live Interactions (WebRTC/WS) & `BidiGenerateContent` | Live Interactions (WebRTC/WS) only |
| Primary audio/video pricing | $3.00/1M ($0.005/min) audio in; $12.00/1M ($0.018/min) audio out; $1.00/1M (~$0.015/min) video in | $0.09/min audio or $0.105/min audio + 1 FPS video, billed per second (incl. silence) |
| Text / thinking pricing | $0.75/1M in; $4.50/1M out (incl. thinking) | $1.50/1M thinking in; $7.50/1M thinking out (thoughts + tool calls) |
| Implicit cache rate (95% off) | $0.0375 text / $0.15 audio / $0.05 video (per 1M) | $0.075/1M thinking input |
| Concurrent sessions (Free / T1 / T2 / T3) | 5 / 100 / 250 / 1,000 | 1 / 10 / 25 / 50 |
| Idle disconnect timeout | 1 hour (24h max active in-memory) | 60 seconds (24h max active in-memory) |
| Voice replication | Supported (Tier 3) | Not supported |

`gemini-live-1` retains `gemini-4-live` paid-tier list prices while adding cached-input discounts. On `gemini-live-duplex-1`, a WebRTC call that ends with no conversation carries a 15-second minimum (WebSocket has none), and server-side compaction manages long sessions automatically. Both models omit structured outputs, code execution, file search, URL context, Maps grounding, and Batch/Flex/Priority tiers.

## Migration and availability caveats

Both models are live today in Google AI Studio and the Gemini API; partner integrations named by Google include Agora, Fishjam, LiveKit, Pipecat, Stream Agents, and Vercel (connecting to `gemini-live-1` via `BidiGenerateContent`). Before upgrading, check three constraints:

- **No persistent storage:** Live Interactions requires `"store": false` on both models; in-memory state never survives host restarts or cross-session resumption.
- **History and media limits:** `gemini-live-1` rejects File API URIs (base64 inline only) and lacks `setup.history_config` and `role: "model"` seeding on `BidiGenerateContent`. `gemini-live-duplex-1` rejects mid-session text turns, static files, and URIs; direct WebSocket clients must stream zero-PCM silence chunks every 100–500 ms to avoid stalling or timing out.
- **Not for always-on capture:** Google flags `gemini-live-duplex-1` against always-on deployments because continuous listening can capture bystander audio and video.

## Why it matters for builders

For teams building on [realtime voice APIs](/guides/voice/realtime-voice-apis), the economics separate these two models immediately. On `gemini-live-duplex-1`, a 10-minute audio-only call carries a fixed **$0.90** session-time floor plus thinking tokens—and an hour-long open session costs **$5.40** (`$6.30` with 1 FPS video) even if half the call is silence, because the **$0.02/min** standby tier has not shipped yet. By contrast, `gemini-live-1` holds raw audio rates at **$0.005/min** input and **$0.018/min** output while cutting re-read history costs by **95%** through implicit [prompt caching](/guides/advanced/prompt-caching-kv-cache-agent-loops), and allows **10× to 20× more concurrent sessions** (100 vs. 10 on Tier 1; 1,000 vs. 50 on Tier 3). Reserve Duplex 1 for short, interactive, English-first peer sessions where overlapping speech genuinely matters; keep high-concurrency, multilingual, or silence-heavy agents on `gemini-live-1`—or stay on `gemini-4-live` if you depend on `BidiGenerateContent` history seeding.
