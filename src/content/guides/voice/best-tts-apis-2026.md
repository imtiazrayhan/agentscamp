---
title: "Best Text-to-Speech APIs in 2027"
seoTitle: "Best Text-to-Speech APIs in 2027: ElevenLabs, Cartesia & Open TTS"
description: "The 2027 TTS landscape — ElevenLabs v4/Realtime/Lipsync, Cartesia Sonic 3.6, Deepgram Flux, Kokoro & Qwen3-TTS, plus OpenAI's Jan 6, 2027 legacy TTS shutdown."
author: "Imtiaz Rayhan"
date: 2026-06-11
updated: 2026-12-30
reviewed: 2026-12-30
color: "green"
topics: ["multimodal-ai", "mlops-ai-infra"]
audience: ["ai-engineers", "marketers"]
tags: ["tts", "voice", "best-of", "comparison"]
featured: false
summary: "TTS in 2027 splits three ways: ElevenLabs (v4, Eleven Realtime, Lipsync) for produced audio and dubbing; Cartesia Sonic 3.6 for sub-100ms streaming agent latency; and Kokoro (82M) or Apache-2.0 Qwen3-TTS for self-hosted local synthesis. Teams on OpenAI's legacy tts-1, tts-1-hd, or gpt-4o-mini-tts face an urgent January 6, 2027 shutdown."
keyTakeaways:
  - "Name the job first: produced audio and video dubbing optimize expressiveness; live agents optimize time-to-first-audio; self-hosted local TTS optimizes privacy and zero API fees."
  - "Urgent migration: OpenAI shuts down tts-1, tts-1-hd, and gpt-4o-mini-tts on January 6, 2027, pointing callers to gpt-realtime-2.1-mini over the Realtime API (WebSocket/WebRTC/SIP) instead of REST /v1/audio/speech."
  - "ElevenLabs leads produced audio and localization — Eleven v4 / v4 Turbo (90+ languages, $0.08/$0.04 per 1K chars as of December 2026), expanded in December 2026 with Eleven Realtime (~100 ms agent stack) and Eleven Lipsync (eleven_lipsync_v1)."
  - "Cartesia Sonic 3.6 (sonic-3.6, 44 languages, ~90 ms vendor-claimed model TTFA) remains the streaming-agent specialist — note Cartesia retires Line SDK hosting on January 1, 2027 in favor of Managed Agents."
  - "Open-weight local TTS is production-ready: Kokoro (~82M params) runs fast on CPUs with crisp technical pronunciation, while Apache-2.0 Qwen3-TTS (0.6B/1.7B) adds streaming, multilingual voice cloning, and free-form voice design."
  - "Integrated plays (Deepgram Flux TTS, AssemblyAI-TTS-1 at $15/1M chars, Mistral Voxtral Mini TTS 3.1 at $13/1M chars) simplify single-vendor stacks; keep TTS behind a thin adapter so switching stays cheap."
faq:
  - q: "What's the best TTS API overall in 2027?"
    a: "For produced audio, dubbing, and video localization, ElevenLabs remains the default — voice quality, cloning, 90+ languages on Eleven v4, plus Eleven Lipsync (Dec 2026). For realtime voice agents, Cartesia Sonic 3.6 is the latency specialist (~90 ms vendor-claimed TTFA across 44 languages). For self-hosted or zero-API-fee workloads, Kokoro (82M, CPU-friendly) and Apache-2.0 Qwen3-TTS (0.6B/1.7B, cloning and streaming) lead open weights."
  - q: "Is OpenAI shutting down tts-1 and tts-1-hd?"
    a: "Yes. OpenAI scheduled the shutdown of tts-1, tts-1-hd, and gpt-4o-mini-tts (and its dated snapshots) for January 6, 2027. Its designated replacement, gpt-realtime-2.1-mini, runs on the Realtime API (WebSockets, WebRTC, or SIP) rather than the simple REST /v1/audio/speech endpoint — so teams generating batch audio files must either refactor to Realtime streaming or migrate to a dedicated REST/streaming TTS API such as ElevenLabs, Cartesia, Deepgram, AssemblyAI, Mistral Voxtral TTS 3.1, or local Kokoro/Qwen3-TTS."
  - q: "How much does TTS latency actually matter?"
    a: "For agents, it IS the product: humans notice pauses past a few hundred milliseconds, and TTS time-to-first-audio stacks on top of STT and LLM time in every turn. A voice that's 10% more expressive but 200ms slower makes a worse agent. For narration and content, latency is irrelevant — flip the priorities."
  - q: "Should I just use my voice platform's bundled TTS?"
    a: "Often yes to start: LiveKit Inference, Vapi, Deepgram, and AssemblyAI make providers swappable and simplify billing and latency budgets. Keep the abstraction thin so you can A/B the specialists — voice quality is a taste decision your users feel, and it's worth one bake-off."
related: ["tool:elevenlabs", "tool:cartesia", "tool:deepgram", "guide:best-stt-apis-2026", "guide:realtime-voice-apis", "guide:build-a-voice-agent"]
---

[TTS](/glossary/text-to-speech) split into three clear lanes entering 2027 (verified as of December 2026): **produced audio and video dubbing** (where expressiveness, cloning, and lip sync win), **live conversation** (where time-to-first-audio decides whether an agent feels human), and **self-hosted open weights** (where CPU/local speed and zero per-character fees beat cloud APIs). One imminent calendar event also makes choosing a replacement urgent for thousands of apps: OpenAI's **January 6, 2027** shutdown of its legacy REST TTS models.

> [!WARNING]
> **Imminent January 2027 sunsets:** OpenAI shuts down **`tts-1`**, **`tts-1-hd`**, and **`gpt-4o-mini-tts`** on **January 6, 2027**. OpenAI's replacement (`gpt-realtime-2.1-mini`) runs over the **Realtime API** (WebSockets, WebRTC, or SIP) rather than the `/v1/audio/speech` REST endpoint — meaning batch audio generators cannot just swap a model string. Separately, Cartesia ends hosting for code-first **Line SDK** agents on **January 1, 2027** (migrating to Managed Agents), and ElevenLabs removes `eleven_text_to_sound_v2` on **March 1, 2027**.

## The short list (2027 — verified December 2026)

| API / Model | Pick it for | Pricing & shape (as of Dec 2026) |
| --- | --- | --- |
| [ElevenLabs](/tools/elevenlabs) (`v4`, `v4 Turbo`, `Eleven Realtime`, `Lipsync`) | Quality, variety, cloning, 90+ langs, video lip sync | Hosted; `$0.08/1K` chars (`v4`), `$0.04/1K` (`v4 Turbo` / `Flash v2.5`) |
| [Cartesia](/tools/cartesia) (`Sonic 3.6`) | Realtime agents; lowest-latency streaming (44 langs) | Hosted; ~1 credit/char (`$5/mo` Pro for commercial use; `$299/mo` Scale = 8M credits) |
| [Deepgram](/tools/deepgram) (`Flux TTS` / `Aura-2`) | One-vendor agent stacks with Deepgram STT | Hosted; `$0.045/1K` chars (`Flux TTS`), `$0.030/1K` (`Aura-2`) |
| **AssemblyAI-TTS-1 & Mistral Voxtral Mini TTS 3.1** | Low-cost REST/streaming drop-ins after OpenAI `tts-1` | Hosted; `$15/1M` chars (`AssemblyAI-TTS-1`, 6 langs), `$13/1M` chars (`Voxtral Mini TTS 3.1`) |
| **Kokoro & Qwen3-TTS** | Self-hosted, offline, privacy, zero per-char API fees | Open weights: Kokoro (~82M, CPU-fast); Qwen3-TTS (Apache-2.0, 0.6B/1.7B, cloning & streaming) |

## The two proprietary leaders

**[ElevenLabs](/tools/elevenlabs)** remains the quality and breadth benchmark: the largest voice catalog, instant and professional cloning, audio tags, and 90+ languages on **Eleven v4** (`$0.08` per 1,000 characters) and **v4 Turbo** (`$0.04` per 1,000 characters, ~100 ms median model latency, alongside budget **Flash v2.5** across 32 languages). In December 2026, ElevenLabs expanded both ends of its stack: **Eleven Realtime** unified ultra-low-latency (~100 ms) STT, LLM, and TTS agent configurations for conversational apps, while **Eleven Lipsync (`eleven_lipsync_v1`)** launched as its first in-house audio-to-video lip-sync model — re-animating speakers' mouths in pre-recorded footage to match replacement or dubbed audio (integrated with Dubbing v2.5). If the artifact is *audio or video people sit with*, this is the default.

**[Cartesia](/tools/cartesia)** attacks from the latency end: Sonic's state-space architecture was built streaming-first, with vendor-claimed ~90 ms time-to-first-byte model latency (~190 ms end-to-end) that translates directly into conversational naturalness. **Sonic 3.6** (`sonic-3.6`, pin a dated snapshot such as `sonic-3.6-2026-08-27` for stable evals) speaks 44 languages, varies pacing and intonation directly from the transcript, and handles confirmation codes and heteronyms cleanly without heavy preprocessing. Note that the free tier is non-commercial (commercial use starts at the `$5/mo` Pro plan as of December 2026) and Cartesia ends Line SDK hosting on January 1, 2027 in favor of Managed Agents. For [voice agents](/guides/voice/build-a-voice-agent), Sonic 3.6 remains the specialist pick.

**Integrated and budget hosted alternatives** matter when pipeline simplicity or replacing OpenAI's `/v1/audio/speech` at low unit cost beats maximum expressiveness: Deepgram's **Flux TTS** (`$0.045/1K` chars, with barge-in `Interrupt` text tracking) and **Aura-2** (`$0.030/1K` chars) pair directly with Deepgram STT; **AssemblyAI-TTS-1** (`$15` per 1M chars, ~90 ms claimed TTFA across six languages with cloning and word timestamps) and **Mistral Voxtral Mini TTS 3.1** (`$13` per 1M chars, multilingual synthesis and cloning) undercut flagship rates sharply; and platform layers — [LiveKit Inference](/tools/livekit), [Vapi](/tools/vapi), and [AssemblyAI's Voice Agent API](/tools/assemblyai) — turn TTS into a single config field.

## Open-weight and local TTS: Kokoro and Qwen3-TTS

Self-hosted TTS crossed from hobby demos to practical production options in 2026, making local synthesis a real escape hatch from cloud APIs and deprecations:

- **Kokoro (~82M parameters):** Compact enough to run fast on standard CPUs and laptops with no GPU required, praised for clean, reliable pronunciation of technical terms and documentation. Its trade-off is narrower emotional range — dramatic or theatrical scripts can sound noticeably flatter than Eleven v4 or Sonic 3.6.
- **Qwen3-TTS (Apache-2.0, 0.6B and 1.7B):** Alibaba's open-weight family supports streaming output, multilingual synthesis, voice cloning, and free-form voice design. It gives you far richer expressive control than tiny CPU models, though local runs with extreme emotion prompts can occasionally drift in phrasing compared to cloud defaults — test long passages before shipping.
- **Ultra-light edge models:** For embedded or mobile devices where even 82M parameters is heavy, December 2026 releases like Gradium's **11.5 MB Phonon TTS** (15 languages) push intelligible synthesis onto tiny footprints.

## Latency budgets for live voice agents

In a live conversation, users judge the **total turn delay**, not the TTS model in isolation. Every turn stacks four stages:

1. **Endpointing and [STT](/glossary/speech-to-text):** detecting that the caller stopped speaking and emitting the final transcript.
2. **LLM time-to-first-token:** generating the opening phrase of the reply.
3. **TTS time-to-first-audio (TTFA):** synthesizing the first playable audio frame over a streaming WebSocket.
4. **Network and playback buffering:** jitter buffers, telephony transcoding (e.g., 8kHz μ-law), and regional hops.

Because those stages add up, a TTS provider that looks "only" 250ms slower in a standalone demo often pushes a voice agent over the ~700–800ms conversational comfort threshold where callers start saying "hello?" or talking over the bot. Always connect to the TTS WebSocket **ahead of time** (or stream LLM tokens directly into a persistent TTS session) so TLS and handshake overhead never land inside a turn, and test from the region where your telephony or WebRTC media servers actually terminate.

## Quality, pronunciation, and edge cases

Produced audio and customer-facing agents fail in predictable places that polished vendor demos hide:

- **Numbers, currencies, and acronyms:** phone numbers, order IDs, ISO dates, and ticker symbols frequently get read digit-by-digit or mispronounced unless normalized in text before synthesis.
- **Barge-in and truncation:** voice agents must stop audio playback immediately when a user interrupts and track *how much of the text was actually spoken* so the LLM conversation history stays truthful.
- **Voice stability on long generations:** some expressive models drift in pace, pitch, or accent over multi-paragraph narration; test 2–3 minute continuous passages, not 8-second clips.
- **Multilingual code-switching:** if your users mix brand names or technical terms into a non-English language, test those exact mixed sentences across candidates — language count on a marketing page rarely predicts code-switching quality.

## Architecture and switching without lock-in

OpenAI's January 6, 2027 retirement of `tts-1`, `tts-1-hd`, and `gpt-4o-mini-tts` is the clearest reminder to treat TTS as a **thin, swappable adapter** behind a small interface (`synthesizeStream(textStream, voiceId) -> audioFrames`). Store voice IDs in configuration rather than hardcoding them in prompts or business logic, and log per-turn `ttfa_ms`, total synthesis time, and audio format alongside your LLM traces. When a provider deprecates a REST endpoint, ships a faster model, or changes pricing, a thin wrapper lets you shadow-test or migrate traffic without rewriting your application loop.

## How to actually choose

Run the hour-long bake-off; the category rewards it. Take ten of *your* real scripts (agent responses with numbers and names, or narration passages), generate across candidates, and measure two things: **blind preference** (have three people rank them) and, for agents, **p95 time-to-first-audio from your region**. Vendor demos use flattering scripts; your edge cases — acronyms, prices, interruptions mid-sentence — are where they separate. Once you have picked an engine, the [tts-script-preparer](/skills/marketing/tts-script-preparer) skill spells those edge cases out in that engine's own syntax. And keep the integration thin: TTS is the most swappable component in the voice stack, which makes loyalty expensive and bake-offs cheap. The other half of the loop — speech in — is [Best STT APIs](/guides/voice/best-stt-apis-2026), and the full realtime architecture is [Realtime Voice Agents](/guides/voice/realtime-voice-apis).
