---
title: "Google Launches Gemini Transcribe 1 and Gemini Transcribe Live 1"
description: "Google releases Gemini Transcribe 1 (8-hour batch, $0.19/hr) and Live 1 (88-language streaming, $0.38/hr) via the Gemini API and Google AI Studio."
kind: "update"
category: "models"
date: "2026-12-10"
author: "Imtiaz Rayhan"
topics:
  - "multimodal-ai"
  - "ai-agents-systems"
  - "llm-app-dev"
audience:
  - "developers"
  - "ai-engineers"
tags:
  - "google"
  - "gemini"
  - "speech-to-text"
  - "voice-agents"
  - "audio-ai"
summary: "Google released Gemini Transcribe 1 (gemini-transcribe-1) for up to 8-hour batch audio at ~$0.0032/min and Gemini Transcribe Live 1 (gemini-transcribe-live-1) for real-time WebSocket streaming at ~$0.0064/min. Both models are available now in Google AI Studio, the Gemini API, and Gemini for business."
keyTakeaways:
  - "Gemini Transcribe 1 (gemini-transcribe-1) processes pre-recorded audio up to 8 hours long across 93 languages with word-level timestamps, ~30% faster than Gemini 3.5 Transcribe."
  - "Gemini Transcribe Live 1 (gemini-transcribe-live-1) streams 8 kHz and 16 kHz raw PCM over the Gemini Live API across 88 languages, targeting telephony and cascaded voice agents."
  - "Both models support up to 1,000 custom vocabulary terms for domain biasing, automatic BCP-47 language detection with code-switching, and VERBATIM or experimental SMART formatting modes."
  - "Paid-tier pricing works out to roughly $0.0032/min ($0.19/hr) for batch transcription and $0.0064/min ($0.38/hr) for live streaming, with a free tier available in Google AI Studio."
  - "Real-time voice stacks including Pipecat, LiveKit, Agora, and Stream are integrating Gemini Transcribe Live 1, while speaker diarization (up to 8 speakers) remains experimental and capped at 15-minute clips."
sources:
  - title: "Accurate, robust transcription for real-world audio"
    url: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-transcribe-1/"
    publisher: "Google"
  - title: "Gemini Transcribe 1 Model Documentation"
    url: "https://aistudio.google.com/docs/models/gemini-transcribe-1"
    publisher: "Google AI Studio"
  - title: "Gemini Transcribe Live 1 Model Documentation"
    url: "https://aistudio.google.com/docs/models/gemini-transcribe-live-1"
    publisher: "Google AI Studio"
  - title: "Gemini Developer API Pricing"
    url: "https://aistudio.google.com/docs/pricing"
    publisher: "Google AI Studio"
related:
  - "guide:best-stt-apis-2026"
  - "guide:build-a-voice-agent"
  - "guide:realtime-voice-apis"
  - "glossary:speech-to-text"
faq:
  - q: "What is the difference between Gemini Transcribe 1 and Gemini Transcribe Live 1?"
    a: "Gemini Transcribe 1 (gemini-transcribe-1) is for pre-recorded batch audio up to 8 hours long and supports force-aligned word-level timestamps and experimental speaker diarization (up to 8 speakers on clips under 15 minutes). Gemini Transcribe Live 1 (gemini-transcribe-live-1) streams real-time 8 kHz or 16 kHz PCM audio over WebSockets via the Gemini Live API with utterance-level timestamps and configurable voice activity detection, but does not support word-level timestamps or diarization."
  - q: "How much do Gemini Transcribe 1 and Live 1 cost on the Gemini API?"
    a: "Both models offer a free tier (where inputs may be used to improve Google products). On the paid tier, Gemini Transcribe 1 costs $1.25 per 1M audio input tokens and $7.50 per 1M text output tokens (about $0.0032/min or $0.19/hr blended). Gemini Transcribe Live 1 costs $2.50 per 1M audio input tokens and $15.00 per 1M text output tokens (about $0.0064/min or $0.38/hr blended)."
  - q: "Can Gemini Transcribe 1 handle specialized medical, financial, or product jargon?"
    a: "Yes. Both models accept up to 1,000 custom vocabulary terms per request for contextual biasing so domain-specific terms, ticker symbols, medication names, and proper nouns are spelled accurately when spoken without hallucinating them when absent."
---

Google has released **Gemini Transcribe 1** (`gemini-transcribe-1`) and **Gemini Transcribe Live 1** (`gemini-transcribe-live-1`), the first models under a dedicated Gemini Audio naming system. Both [speech-to-text](/glossary/speech-to-text) models are available immediately through Google AI Studio, the Gemini Developer API, and Gemini for business.

## What changed

Google split its updated transcription lineup into two purpose-built models replacing the Gemini 3.5 Transcribe generation:

- **Gemini Transcribe 1 (`gemini-transcribe-1`)** targets long-form, pre-recorded audio. It accepts up to **8 hours of continuous audio** per request (1,048,576 input tokens; 262,144 output tokens) across **93 languages**, runs roughly **30% faster** than Gemini 3.5 Transcribe, and supports force-aligned word-level timestamps alongside experimental multi-speaker diarization for up to 8 speakers on recordings under 15 minutes.
- **Gemini Transcribe Live 1 (`gemini-transcribe-live-1`)** targets real-time telephony and cascaded voice agents over WebSockets via the Gemini Live API. It handles raw 16-bit PCM at **8 kHz and 16 kHz** across **88 languages**, includes configurable endpointing sensitivity for voice activity detection (VAD), and supports up to 10 minutes per streaming session with session resumption.

Both models add **contextual vocabulary biasing for up to 1,000 custom terms** per request, automatic BCP-47 language identification with mid-session code-switching, and two output modes: default `VERBATIM` and an experimental `SMART` mode that strips filler words, resolves spoken self-corrections, formats lists and dates, and supports spoken editing of up to 64 KB of existing `source_text`.

## Key specs, benchmarks, and pricing

Google reported benchmark gains on both streaming and non-streaming evaluations:

- **Voice Arena**: Gemini Transcribe Live 1 ranked **#1 for streaming** in both word error rate (WER) and entity accuracy across all seven evaluated accents, and #3 for pre-recorded audio.
- **Artificial Analysis**: Gemini Transcribe 1 reached **2.2% non-streaming WER** (down from 2.6% on Gemini 3.5 Transcribe), while Gemini Transcribe Live 1 reached **2.6% streaming WER** (#3 overall).
- **FLEURS**: Both models posted below 5% WER/CER on 19 of 25 major evaluated languages.

Token-based pricing on the Gemini Developer API (as of December 10, 2026) estimates 25 audio tokens per second of input and 175 output text tokens per minute:

| Model | Free Tier | Paid Input (Audio) | Paid Output (Text) | Est. Blended Rate | Max Duration |
| --- | --- | --- | --- | --- | --- |
| `gemini-transcribe-1` | Free | $1.25 / 1M (~$0.0019/min) | $7.50 / 1M (~$0.0013/min) | ~$0.0032/min ($0.19/hr) | 8 hours (15 min w/ diarization) |
| `gemini-transcribe-live-1` | Free | $2.50 / 1M (~$0.0038/min) | $15.00 / 1M (~$0.0026/min) | ~$0.0064/min ($0.38/hr) | 10 min/session (resumable) |

Free-tier traffic may be used to improve Google products; paid-tier requests are excluded under Google's Paid Services terms. Neither model supports Batch API discounts, context caching, function calling, or thinking mode.

## Availability and caveats for builders

Both models are live today in Google AI Studio and the Gemini API, and generally available on Google Cloud's Gemini platform. For long recordings, Google recommends calling `gemini-transcribe-1` through the Interactions API with `background=True` to avoid HTTP client timeouts. Real-time voice frameworks including [Pipecat](/tools/pipecat), [LiveKit](/tools/livekit), Agora, and Stream are integrating `gemini-transcribe-live-1`, while Google is rolling the models out to the Gemini app, YouTube automatic captions, Chrome, and Google Antigravity.

For teams building [STT → LLM → TTS voice agent pipelines](/guides/voice/build-a-voice-agent), native 8 kHz telephony handling, alphanumeric account-code recognition, and 1,000-term biasing address the most common failure points on noisy contact-center lines. Teams evaluating providers against our [2026 Speech-to-Text APIs comparison](/guides/voice/best-stt-apis-2026) should note two current constraints: speaker diarization is capped at 15-minute clips (with 3+ speaker attribution marked experimental), and `SMART` voice-editing mode cannot be combined with word-level timestamps or diarization.
