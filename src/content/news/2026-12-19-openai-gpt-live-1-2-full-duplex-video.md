---
title: "OpenAI GPT-Live-1.2 Adds Full-Duplex Video to the API"
description: "GPT-Live-1.2 can watch live video while it listens and speaks. API sessions cost $0.07 per minute with video, plus backend model and tool usage."
kind: "update"
category: "models"
date: "2026-12-19"
author: "Imtiaz Rayhan"
topics:
  - "multimodal-ai"
  - "llm-app-dev"
audience:
  - "developers"
  - "ai-engineers"
tags:
  - "openai"
  - "gpt-live"
  - "voice-agents"
  - "realtime-video"
summary: "OpenAI released GPT-Live-1.2 on December 18, 2026, adding full-duplex video to ChatGPT and the API. API sessions cost $0.05 per minute of active audio and $0.07 with video."
keyTakeaways:
  - "The API model ID is gpt-live-1.2, with audio, text, and video input and audio and text output."
  - "Live session pricing is $0.05 per minute active audio, $0.07 with video, and $0.02 standby; backend model and tool usage bill separately."
  - "A new speech_eagerness parameter controls how quickly the model responds."
  - "GPT-Live-1.2 is the default voice model in ChatGPT for Plus, Pro, Business, and Enterprise, while Free and Go get GPT-Live-1.2 Quip."
  - "OpenAI warns the model may miss quick movements, misread small text, or wrongly say a user completed a skipped step."
sources:
  - title: "Introducing GPT-Live-1.2 with full-duplex video"
    url: "https://openai.com/index/introducing-gpt-live-1-2"
    publisher: "OpenAI"
  - title: "gpt-live-1.2 model page"
    url: "https://developers.openai.com/api/docs/models/gpt-live-1.2"
    publisher: "OpenAI"
  - title: "Live API guide"
    url: "https://developers.openai.com/api/docs/guides/live"
    publisher: "OpenAI"
related:
  - "guide:realtime-voice-apis"
  - "guide:build-a-voice-agent"
faq:
  - q: "What does GPT-Live-1.2 cost in the API?"
    a: "$0.05 per minute of active audio, $0.07 per minute with video, and $0.02 per minute on standby. Backend model and tool usage are billed on top."
  - q: "How do I send video to it?"
    a: "OpenAI's Live guide describes sharing video and microphone audio over the same WebRTC connection. It gives no frame rate or format details."
  - q: "Is it safe to rely on what the model says it saw?"
    a: "Not for checks that matter. OpenAI says it may miss quick movements, misread small text, or claim a skipped step was done."
---

OpenAI released GPT-Live-1.2 on December 18, 2026. It adds native full-duplex video, so the model can see what a user shares while it listens and talks, in both ChatGPT and the OpenAI API.

## What changed

In the API, the model is `gpt-live-1.2`. Callers can share live video over the same WebRTC connection that carries microphone audio. A new `speech_eagerness` parameter sets how quickly the model responds: higher values speed up back-and-forth, lower values leave users more room to pause. OpenAI also added 10 API voices, for a total of 40.

In ChatGPT, GPT-Live-1.2 is now the default voice model for Plus, Pro, Business, and Enterprise users across ChatGPT, Codex, and Dots. Live video and screen sharing are on iOS and Android for those plans. Free and Go users get GPT-Live-1.2 Quip by default.

OpenAI reports that GPT-Live-1.2 scored higher than or tied every other evaluated model on 4 of 5 video benchmarks, and higher than every other model on 4 of 5 voice benchmarks. These are vendor-run comparisons.

## Pricing

Sessions bill by duration:

| State | Price per minute | Per hour |
| --- | --- | --- |
| Active audio | $0.05 | $3.00 |
| Active with video | $0.07 | $4.20 |
| Standby | $0.02 | $1.20 |

Backend model and tool usage are billed separately.

## Why it matters for builders

Video adds $0.02 a minute over audio, a 40% increase on the session rate. At 10,000 active minutes a month, that is $700 with video against $500 for audio, before any backend or tool charges. Turn video on only for the part of a call that needs it, and check how your app moves sessions into standby, since idle time still costs $0.02 a minute.

Treat what the model reports seeing as a hint, not as verification. OpenAI's own limitations include claiming a user completed a step they skipped, which is exactly the failure a repair, training, or inspection assistant cannot absorb. Require an explicit user confirmation or a separate check before advancing on safety-relevant steps.

For transport design, the Live guide describes video over WebRTC, so a WebSocket or telephony integration should not assume it gets video for free. If you are comparing options, start with our guide to [realtime voice APIs](/guides/voice/realtime-voice-apis).
