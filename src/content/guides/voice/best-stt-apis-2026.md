---
title: "Best Speech-to-Text APIs in 2027"
seoTitle: "Best Speech-to-Text APIs in 2027: Deepgram, AssemblyAI & Voxtral"
description: "The 2027 STT field ranked by workload — Deepgram Nova-3/Flux, AssemblyAI, Mistral Voxtral 3.1, Gemini Transcribe 1, Cartesia Ink, and open-weight picks."
author: "Imtiaz Rayhan"
date: 2026-06-11
updated: 2026-12-30
reviewed: 2026-12-30
color: "green"
topics: ["multimodal-ai", "mlops-ai-infra"]
audience: ["ai-engineers"]
tags: ["stt", "speech-to-text", "voice", "best-of", "comparison"]
featured: false
summary: "Six picks cover STT in 2027: Deepgram (Nova-3 & Flux streaming), AssemblyAI (promptable STT-3.7 + understanding), Mistral Voxtral 3.1 and Google Gemini Transcribe 1 (low-cost multilingual/streaming), Cartesia Ink 2 (native turn detection), and open weights (Whisper + Apache-2.0 Cohere Transcribe 2) — plus full-duplex gpt-live-1.2 when skipping standalone STT."
keyTakeaways:
  - "STT entering 2027 splits into four dedicated workloads — realtime streaming, batch + understanding, low-cost multilingual APIs, and self-hosted open weights — plus full-duplex speech models that bypass standalone STT altogether."
  - "Deepgram (Nova-3 for general transcription + Flux STT with model-native turn detection) and AssemblyAI (STT-3.7 + speech understanding) remain the proven enterprise specialists."
  - "Late-2026 entrants reset price-to-accuracy: Mistral Voxtral 3.1 (public preview, $0.0035–$0.004/min batch, $0.008/min realtime, EU/US endpoints) and Google Gemini Transcribe 1 / Live 1 (~$0.0032/min 8-hour batch, ~$0.0064/min 88-language PCM streaming)."
  - "The open-weight floor moved past Whisper: Whisper remains the universal MIT baseline, while Apache-2.0 Cohere Transcribe 2 (2B and 450M Nano across 14 languages, Dec 2026) took the Open ASR Leaderboard lead."
  - "Full-duplex models like OpenAI gpt-live-1.2 ($0.05/min audio, $0.07/min with video, powering ChatGPT, Codex, and Dots personal agents) skip cascaded STT for live conversation — keep dedicated STT when you need verbatim transcripts, audit logs, or PII redaction."
  - "Benchmark WER and p95 endpointing on YOUR audio and check billing mechanics: AssemblyAI meters streaming by open session time; Deepgram meters per audio second."
faq:
  - q: "What's the most accurate speech-to-text API in 2027?"
    a: "On clean English benchmarks the hosted leaders cluster tightly (for example, Google reported 2.2% non-streaming WER for Gemini Transcribe 1 on Artificial Analysis in December 2026), but on YOUR audio accents, phone-line noise, and jargon decide it. AssemblyAI-STT-3.7 and Gemini Transcribe 1 both accept 1,000-term vocabulary biasing; Deepgram Nova-3/Flux counters with streaming reliability and medical/pharma variants; Mistral Voxtral Small Transcribe 3.1 adds 54+ languages with Cantonese at $0.004/min. Test fifty real clips before picking."
  - q: "Is Whisper still good enough to skip hosted STT APIs?"
    a: "For privacy-bound, offline, or high-volume batch workloads, self-hosting is stronger than ever — and Whisper is no longer the only open option. Whisper (MIT, ~99 languages) stays the widest language baseline via faster-whisper or whisper.cpp (with VAD to prevent silence hallucinations), while Apache-2.0 Cohere Transcribe 2 (December 2026, 2B and 450M Nano across 14 languages, supported in llama.cpp v1.2.0) leads open-weight accuracy where its languages fit."
  - q: "Which STT should a voice agent use — or should I use gpt-live-1.2 instead?"
    a: "If you run a cascaded STT → LLM → TTS stack (best for verbatim audit logs, strict tool orchestration, PII redaction, or custom LLMs), choose a streaming model with low latency and native turn detection: Deepgram Flux STT, AssemblyAI-STT-3.7-Realtime-Agent, Cartesia Ink 2, Google Gemini Transcribe Live 1, or Mistral Voxtral Mini Transcribe Realtime 3.1. If natural full-duplex interruption and live visual context matter more than verbatim transcripts, OpenAI's gpt-live-1.2 ($0.05/min audio, $0.07/min with video as of December 2026) or Google's Gemini Live Duplex 1 skip standalone STT entirely."
sources:
  - title: "Accurate, robust transcription for real-world audio (Gemini Transcribe 1)"
    url: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-transcribe-1/"
    publisher: "Google"
  - title: "Cohere Transcribe 2: Open-Weight Speech Recognition"
    url: "https://cohere.com/blog/transcribe-2"
    publisher: "Cohere"
  - title: "Introducing GPT-Live-1.2 with full-duplex video"
    url: "https://openai.com/index/introducing-gpt-live-1-2"
    publisher: "OpenAI"
related: ["tool:deepgram", "tool:assemblyai", "tool:whisper", "tool:cartesia", "guide:best-tts-apis-2026", "guide:realtime-voice-apis", "guide:build-a-voice-agent", "news:2026-12-11-google-gemini-transcribe-1", "news:2026-12-19-openai-gpt-live-1-2-full-duplex-video"]
---

[Speech-to-text](/glossary/speech-to-text) stopped being one product: **realtime streaming** (agents, captions), **batch with understanding** (call-center analytics and compliance), **low-cost multilingual APIs**, and **self-hosted open weights** reward different engines. Entering 2027 (verified as of December 2026), there is also a structural fork: full-duplex speech models now bypass standalone STT altogether for interactive voice agents.

## The short list (2027 — verified December 2026)

| Engine | Pick it for | Pricing & shape (as of Dec 2026) |
| --- | --- | --- |
| [Deepgram](/tools/deepgram) (`Nova-3` / `Flux STT`) | Realtime streaming at scale, telephony & medical/pharma | Hosted (Enterprise self-host); Nova-3 streaming `$0.0048/min` promo, Flux English `$0.0065/min` promo |
| [AssemblyAI](/tools/assemblyai) (`STT-3.7`) | Promptable accuracy + full speech-understanding stack | Hosted; `$0.21/hr` batch, `$0.30/hr` Realtime, `$0.45/hr` Realtime-Agent (session-billed) |
| **Mistral Voxtral 3.1** (public preview) | Low-cost multilingual batch/streaming & EU/US endpoints | Hosted; `$0.0035/min` Mini batch, `$0.004/min` Small batch (54+ langs), `$0.008/min` Realtime |
| **Google Gemini Transcribe 1 / Live 1** | 8-hour batch & 88-language telephony streaming + 1,000-term biasing | Hosted (Gemini API); `~$0.0032/min` (`$0.19/hr`) batch, `~$0.0064/min` (`$0.38/hr`) live |
| [Cartesia](/tools/cartesia) (`Ink 2`) | Agent latency, model-native turn detection | Hosted; 3 credits/sec (`~$0.39/hr` on Scale); 5 stable langs + 44-lang `ink-preview` |
| [Whisper](/tools/whisper) & **Cohere Transcribe 2** | Self-hosting, privacy, zero per-minute API fee | Open weights: MIT Whisper (~99 langs) + Apache-2.0 Cohere Transcribe 2 (2B/450M Nano, 14 langs) |

## The picks, by workload

**Realtime cascaded agents → [Deepgram](/tools/deepgram), [Cartesia Ink 2](/tools/cartesia), or Gemini Transcribe Live 1.** Deepgram built its identity on streaming: **Nova-3** handles general batch and live transcription on `/v1/listen` (including multilingual code-switching plus `nova-3-medical` and `nova-3-pharma`), while **Flux STT** on `/v2/listen` emits `EndOfTurn` and `EagerEndOfTurn` events directly from the model (10 languages on `flux-general-multi`, billed per audio second). [Cartesia Ink 2](/tools/cartesia) similarly eliminates external VAD with model-native turn events across English, French, Hindi, Japanese, and Spanish (with 44 languages in `ink-preview`). For wide telephony language coverage on a budget, **[Google Gemini Transcribe Live 1](/news/2026-12-11-google-gemini-transcribe-1)** (December 10, 2026) streams 8 kHz and 16 kHz PCM across 88 languages at `~$0.0064/min` with 1,000-term biasing, while **Mistral Voxtral Mini Transcribe Realtime 3.1** (public preview as of December 2026) targets sub-500 ms streaming at `$0.008/min` with both EU and US regional endpoints.

**Batch + understanding → [AssemblyAI](/tools/assemblyai), Gemini Transcribe 1, or Mistral Voxtral 3.1.** *Promptability* — steering transcription with plain-language context and keyterms — drives accuracy on domain audio. **AssemblyAI-STT-3.7** (which replaced Universal-3 Pro on November 17, 2026; note streaming Universal-3.5 Pro and Universal-Streaming retire **February 1, 2027**) pairs 1,000-term prompting with turnkey summarization, sentiment, speaker ID, translation, and PII redaction across 50+ languages. When you need raw long-form accuracy at lower unit cost without AssemblyAI's analytics suite, **Gemini Transcribe 1** processes up to 8 hours per request across 93 languages at `~$0.0032/min` (though experimental diarization caps at 15-minute clips), and **Mistral Voxtral Small/Mini Transcribe 3.1** offers 54+ languages (adding Cantonese in Small 3.1), timestamps, diarization, and context biasing at `$0.0035–$0.004/min`.

**Self-hosted open weights → [Whisper](/tools/whisper) and Cohere Transcribe 2.** Whisper remains the universal MIT baseline (~99 languages across `faster-whisper` and `whisper.cpp`), though it has had no new generation since turbo. In December 2026, open-weight accuracy jumped forward: **Cohere Transcribe 2** (2B) and **Transcribe 2 Nano** (450M, Apache-2.0) took the Open ASR Leaderboard lead across 14 languages (with native `llama.cpp v1.2.0` support), while Tether AI Research's `QVAC TranscribePsy2` (0.6B) added a compact 25-language European option in GGUF/TensorRT. Use Whisper for long-tail languages; benchmark Cohere Transcribe 2 first when your languages are covered.

## When to skip standalone STT: full-duplex speech models

Entering 2027, many interactive voice apps no longer run a separate STT → LLM → TTS chain. On December 18, 2026, OpenAI launched **[GPT-Live-1.2](/news/2026-12-19-openai-gpt-live-1-2-full-duplex-video)** (`gpt-live-1.2`) with native full-duplex audio and live video over WebRTC (`$0.05/min` active audio, `$0.07/min` with video, `$0.02/min` standby, plus backend model/tool charges as of December 2026) and a `speech_eagerness` turn-taking knob. Beyond the developer API, `gpt-live-1.2` is the default voice engine across ChatGPT, Codex, and voice calls with **Dots** (OpenAI's proactive, always-on "Your Dot" personal agents). Google ships a parallel option in **Gemini Live Duplex 1** (`$0.09/min` audio, `$0.105/min` with 1 FPS video).

**The architectural rule:** choose full-duplex (`gpt-live-1.2` or `Gemini Live Duplex 1`) when natural interruption, emotional prosody, or live screen/camera context is the product. Stay on dedicated cascaded STT (Deepgram, AssemblyAI, Gemini Transcribe, Voxtral 3.1, or Ink 2) whenever you need deterministic verbatim transcripts, compliance redaction, 1,000-term vocabulary biasing, low per-minute telephony cost, or freedom to swap LLMs and TTS independently.

## Streaming vs batch: different architectures, different failure modes

Picking the right API starts with separating **streaming** from **batch** pipelines:

- **Streaming STT** sends 20–100ms audio frames over a persistent WebSocket and receives *interim* hypotheses followed by *final* utterances. Here, **endpointing** (deciding when a speaker finished a thought versus paused to breathe) matters as much as word error rate (WER). Aggressive endpointing cuts users off mid-sentence; conservative endpointing adds awkward half-second silences to every turn.
- **Batch STT** uploads a finished recording (or URL) and optimizes for accuracy, speaker diarization, punctuation, and downstream intelligence (summaries, topics, compliance redaction). Latency is measured in seconds-per-hour-of-audio rather than milliseconds, so you can afford heavier models and second-pass alignment.

## Accuracy levers that actually move WER

Most teams blame the base model when the real accuracy gains sit in audio prep and configuration:

- **Domain vocabulary and keyterm prompting:** product names, medical/legal jargon, and customer names cause a disproportionate share of painful errors. Promptable models (AssemblyAI-STT-3.7, Gemini Transcribe 1's 1,000-term biasing, Mistral Voxtral 3.1 context biasing, and Deepgram keyterm prompting) often cut domain-specific errors far more than switching base providers.
- **Telephony vs wideband audio:** 8kHz narrowband phone calls with background noise behave completely differently from clean 48kHz podcast mics. Always pass the native encoding without redundant lossy re-compression, and verify whether your provider handles 8 kHz PCM natively.
- **Speaker diarization on overlapping speech:** cross-talk in sales calls and support recordings is where diarization breaks down. If you have dual-channel (stereo) call recordings — agent on channel 0, customer on channel 1 — use **multichannel transcription** instead of mono diarization; it eliminates speaker-attribution errors completely.

## Self-hosting open STT: the real trade-offs

Running `faster-whisper`, `whisper.cpp`, or Cohere Transcribe 2 locally looks cheap on paper, so account for the operational checklist upfront:

- **Voice Activity Detection (VAD) is mandatory for Whisper:** raw Whisper famously hallucinates repeated phrases ("Thank you for watching", subtitles) during silent stretches. Always run Silero VAD or WebRTC VAD ahead of inference.
- **GPU utilization vs latency:** batching long recordings maximizes GPU utilization for archive jobs, whereas realtime streaming requires dedicated capacity that sits idle during off-peak hours.
- **Diarization is a separate pipeline:** self-hosted Whisper does not identify speakers natively; you will need a companion model (such as pyannote) and alignment logic if you need speaker labels.

## How to actually choose

Choosing a transcription engine is the beginning of a caption workflow. After generating a track, [review AI captions against the recording](/guides/voice/review-ai-captions-before-publishing) to check words, speaker changes, meaningful sounds and timing in the final media cut; a parser alone cannot settle those questions.

Three checks beat any leaderboard. **WER on your audio**: run fifty representative clips — your accents, your jargon, your phone-line quality — through each candidate; the published-benchmark winner loses on somebody's domain every week. **Latency where it counts**: for agents, measure streaming time-to-first-token and endpointing behavior from your region, p95 not median. **The billing fine print**: AssemblyAI streams bill by *session* time (idle sockets cost), Deepgram promotional rates can revert, full-duplex models bill standby minutes and backend tokens on top, and self-hosting bills in GPU-hours and engineering. The output half of the conversation is [Best TTS APIs](/guides/voice/best-tts-apis-2026); the architecture that consumes both is [Realtime Voice Agents](/guides/voice/realtime-voice-apis).
