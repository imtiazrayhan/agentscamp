---
title: "Alibaba Ships Qwen-Audio-4 Hosted Live, ASR, and TTS API Suite"
description: "Alibaba Cloud's Qwen-Audio-4 ships standby-metered live voice ($0.039/min), 153-language ASR, and $20/1M-char TTS, with standby and diarization caps."
kind: "update"
category: "models"
date: "2026-12-31"
author: "Imtiaz Rayhan"
topics:
  - "multimodal-ai"
  - "llm-app-dev"
  - "ai-agents-systems"
audience:
  - "developers"
  - "ai-engineers"
  - "founders"
tags:
  - "alibaba"
  - "qwen-audio-4"
  - "voice-agents"
  - "speech-to-text"
  - "text-to-speech"
  - "full-duplex"
summary: "Alibaba Cloud rolled out the hosted Qwen-Audio-4 suite in Singapore and Beijing by December 31, 2026: qwen-audio-4-live ($0.00065/s active, $0.000325/s standby), 153-language ASR and streaming ASR, and qwen-audio-4-tts ($0.20/10K chars). Muting does not trigger standby, and no open weights shipped."
keyTakeaways:
  - "Model Studio splits Qwen-Audio-4 across four commercial IDs—qwen-audio-4-live, qwen-audio-4-asr, qwen-audio-4-asr-streaming, and qwen-audio-4-tts—hosted on workspace-scoped Singapore (International) and Beijing endpoints, with zero open-weight uploads under Alibaba's Qwen Hugging Face org."
  - "qwen-audio-4-live undercuts OpenAI GPT-Live-1.2 ($0.05/min) and Google Gemini Live Duplex 1 ($0.09/min) at $0.039/min active ($0.00065/s) and $0.0195/min standby ($0.000325/s) in Singapore, but muting the mic does not trigger standby: sessions stay on the active meter until session.paused fires."
  - "Streaming ASR (qwen-audio-4-asr-streaming) cuts International per-second cost 44.4% below qwen-audio-3.0-asr-flash-streaming ($0.00005/s vs. $0.00009/s) across 153 languages and excludes trailing silence, yet real-time speaker diarization remains invitation-only."
  - "Batch qwen-audio-4-asr ($0.00003/s, or $0.108/hr) supports diarization and code-switching across 153 languages, but targets short recordings up to 5 minutes and bills full duration including silence; longer async files still route to qwen-audio-3.1-asr-flash-filetrans."
  - "qwen-audio-4-tts drops 33.3% below qwen-audio-3.1-tts-plus ($0.20 vs. $0.30 per 10,000 characters International), adds video-dubbing duration targets and <strong> emphasis, and moves dialect selection from free-text instructions to single-code language_hints arrays covering English, Mandarin, 24 Chinese dialects, 7 accents, and 145 other language codes."
sources:
  - title: "Alibaba Cloud Model Studio: Qwen-Audio-Live Documentation"
    url: "https://www.alibabacloud.com/help/en/model-studio/qwen-audio-live"
    publisher: "Alibaba Cloud"
  - title: "Alibaba Cloud Model Studio: Model Pricing (ASR, TTS, and Live)"
    url: "https://www.alibabacloud.com/help/en/model-studio/model-pricing"
    publisher: "Alibaba Cloud"
  - title: "Alibaba Cloud Model Studio: Automatic Speech Recognition Models"
    url: "https://www.alibabacloud.com/help/en/model-studio/asr-model"
    publisher: "Alibaba Cloud"
  - title: "Alibaba Cloud Model Studio: Speech Synthesis and Voice List"
    url: "https://www.alibabacloud.com/help/en/model-studio/qwen-audio-tts-voice-list"
    publisher: "Alibaba Cloud"
  - title: "Alibaba Cloud Model Studio: Qwen-Audio-Live Server Events"
    url: "https://www.alibabacloud.com/help/en/model-studio/qwen-audio-live-server-events"
    publisher: "Alibaba Cloud"
related:
  - "guide:realtime-voice-apis"
  - "guide:best-stt-apis-2026"
  - "guide:best-tts-apis-2026"
  - "glossary:voice-cloning"
  - "news:2026-12-19-openai-gpt-live-1-2-full-duplex-video"
  - "news:2026-12-17-google-gemini-live-1-and-duplex-1"
faq:
  - q: "Does muting a user's microphone switch qwen-audio-4-live to the half-price standby rate?"
    a: "No. Alibaba Cloud's Model Studio pricing and server-event docs state that muting the microphone or sending no audio does not place a session in standby. Half-price standby ($0.000325/s Singapore) runs only between session.paused and session.resumed (or session close), requires configuring wake_policy and idle_timeout_s in the initial session.update event, and expects clients to keep streaming audio because only speech wakes the session."
  - q: "Can qwen-audio-4-asr transcribe hour-long podcasts or run open-access live diarization?"
    a: "Neither out of the box. Model Studio docs scope synchronous qwen-audio-4-asr to short recordings up to 5 minutes (directing longer async files to qwen-audio-3.1-asr-flash-filetrans), while real-time speaker diarization on qwen-audio-4-asr-streaming is gated behind an invitation."
  - q: "Are Qwen-Audio-4 model weights available to self-host on Hugging Face?"
    a: "No. Checking Alibaba's Qwen organization on Hugging Face on December 31, 2026 confirms Qwen-Audio-4 ships strictly as a hosted API through Alibaba Cloud Model Studio in Singapore (International) and China (Beijing)."
---

Alibaba Cloud has rolled out its fourth-generation **Qwen-Audio-4** commercial speech suite on Model Studio—live in **Singapore (International)** and **China (Beijing)** in documentation updated December 31, 2026. Rather than shipping a single multimodal checkpoint, Alibaba split the release into four hosted model IDs covering full-duplex voice agents, batch and streaming transcription, and controllable speech synthesis. Checking Model Studio's billing rules and event specs surfaces several traps that change real-world voice budgets and client architecture.

## Three hosted speech tracks, four model IDs

Every Qwen-Audio-4 endpoint runs behind a workspace-scoped Model Studio host (`{WorkspaceId}.ap-southeast-1.maas.aliyuncs.com` for Singapore) with no open weights published on Alibaba's Qwen Hugging Face organization:

- **Full-duplex voice (`qwen-audio-4-live`):** Supports bidirectional interruptions, multi-party conversations, dialect dialogue, WebSocket/WebRTC/AOQ transports, cloned voices (`target_model: "qwen-audio-4-live"`), and background task delegation (modifying, checking, or canceling running tasks mid-call).
- **Speech recognition (`qwen-audio-4-asr` and `qwen-audio-4-asr-streaming`):** Both handle **153 languages**, native filler/self-correction cleanup, and dialect-expression preservation. Synchronous `qwen-audio-4-asr` targets recordings **up to 5 minutes** with built-in speaker diarization; `qwen-audio-4-asr-streaming` streams continuous captions with optional live previews, while longer async files stay on `qwen-audio-3.1-asr-flash-filetrans`.
- **Speech synthesis (`qwen-audio-4-tts`):** Handles both non-real-time and streaming synthesis (`24 kHz` WAV/stream), adds video-dubbing `duration` targeting and `<strong>` word emphasis alongside SSML and word timestamps, and extends its full language matrix to [voice cloning](/glossary/voice-cloning)—covering English, Mandarin, **24 Chinese dialects**, **7 regional accents**, and **145 additional language codes**.

## Per-second active, standby, and silence billing rules

Model Studio's [December 31 pricing table](https://www.alibabacloud.com/help/en/model-studio/model-pricing) shifts Qwen-Audio-4 away from token metering back to duration and character meters—with 90-day International trial quotas on every model:

| Model ID (Dec 31, 2026) | Singapore (Intl) Rate | Beijing Rate | 90-Day Intl Free Quota | Metering Boundary |
| --- | --- | --- | --- | --- |
| `qwen-audio-4-live` | $0.000650/s active ($0.039/min); $0.000325/s standby | $0.000424/s active; $0.000212/s standby | 36,000 s (10 hr) | Active until `session.paused`; backend LLM tokens billed separately |
| `qwen-audio-4-asr` | $0.00003/s ($0.108/hr) | — | 36,000 s (10 hr) | Full input audio duration, **including silence** |
| `qwen-audio-4-asr-streaming` | $0.00005/s ($0.180/hr) | — | 36,000 s (10 hr) | Start to last detected sentence; **excludes trailing silence** |
| `qwen-audio-4-tts` | $0.20 / 10K chars ($20/1M) | $0.197866 / 10K chars | 10,000 chars | Input characters only; output audio not billed |

Compared with prior Model Studio tiers, streaming ASR drops **44.4%** versus `qwen-audio-3.0-asr-flash-streaming` (`$0.00009/s`), and TTS drops **33.3%** versus `qwen-audio-3.1-tts-plus` (`$0.30/10K chars`). On live voice, a 10,000-minute active month runs **$390** in Singapore before backend reasoning tokens—versus **$500** for audio-only [OpenAI GPT-Live-1.2](/news/2026-12-19-openai-gpt-live-1-2-full-duplex-video) (`$0.05/min`) and **$900** for [Google Gemini Live Duplex 1](/news/2026-12-17-google-gemini-live-1-and-duplex-1) (`$0.09/min`).

## API limits that change production wiring

Four rules in Alibaba's event and endpoint references break naive drop-in migrations:

1. **Mic mute never activates standby:** `qwen-audio-4-live` keeps charging `$0.000650/s` during silence unless the session hits `idle_timeout_s` and emits `session.paused`. Both `wake_policy`/`idle_timeout_s` and initial message history (capped at **128 messages / 1 MiB**) can be configured **only in the first `session.update` event**. Clients must keep streaming audio during standby because **only speech wakes the session**—a finished backend `Responses` task will not wake the frontend.
2. **Explicit delegation config is mandatory:** Callers must set `session.delegation.type` on `qwen-audio-4-live` (passing `"none"` to turn delegation off) and leave `session.model` omitted (`beta` default) rather than reusing `qwen-audio-3.1-live` payloads.
3. **Invite-only streaming diarization and 5-minute batch cap:** Real-time speaker diarization on `qwen-audio-4-asr-streaming` requires invitation approval, and `qwen-audio-4-asr` stops at 5-minute files—forcing meeting-transcript pipelines to trim dead air (since batch bills silence) or fall back to `3.1-asr-flash-filetrans`.
4. **Dialect syntax change in TTS:** `qwen-audio-4-tts` selects dialects through a single-code `language_hints` array (for example, `["zh-sh"]` for Shanghainese) rather than 3.1's natural-language dialect prompts inside `instruction`.

## Where Qwen-Audio-4 undercuts rivals—and where it stops

Teams serving APAC or multilingual voice apps get a steep rate advantage over Western [realtime voice APIs](/guides/voice/realtime-voice-apis), [speech-to-text APIs](/guides/voice/best-stt-apis-2026), and [text-to-speech APIs](/guides/voice/best-tts-apis-2026)—particularly if calls spend long stretches paused in standby (`$0.0195/min` vs. full active rates when configured on the opening `session.update`). Two boundaries hold teams back: regional hosting is limited to Singapore and Beijing (no US or EU Model Studio endpoints listed for Live), and `qwen-audio-4-live` is audio-first rather than a live video stream. Before committing, wire explicit `idle_timeout_s` timers to verify `session.paused` transitions in `session.closed` logs, budget backend LLM token costs on top of per-second Live fees, and confirm invitation status if your live-caption stack depends on real-time diarization.
