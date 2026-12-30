---
title: "Best Voice Agent Platforms in 2027: Vapi vs Retell AI vs Bland AI vs LiveKit"
seoTitle: "Best Voice Agent Platforms 2027: Vapi, Retell, Bland & More"
description: "Vapi, Retell AI, Bland AI, LiveKit Agents, Pipecat, ElevenLabs Agents, Telnyx & realtime APIs compared for 2027 on telephony, full-duplex, QA, and OSS."
seoDescription: "Compare Vapi, Retell AI, Bland AI, LiveKit Agents, Pipecat, ElevenLabs, Telnyx & realtime APIs for 2027 on telephony, full-duplex voice, QA & open source."
author: "Imtiaz Rayhan"
date: "2026-10-11"
updated: "2026-12-30"
reviewed: "2026-12-30"
color: "green"
depth: "standard"
topics: ["multimodal-ai", "ai-agents-systems"]
audience: ["ai-engineers", "founders"]
tags: ["comparison", "voice", "voice-agents", "best-of"]
keywords: ["best voice agent platforms", "best voice agent platforms 2027", "vapi alternatives", "retell ai alternatives", "bland ai alternatives", "vapi vs retell", "open source voice agent framework"]
summary: "Updated Dec 30, 2026 for 2027: pick Vapi when engineers own voice agents in git, Retell AI for contact-center QA and campaigns, Bland AI for regulated enterprise vertical stacks, ElevenLabs for 90+ languages, and Telnyx for carrier-bundled lines. Build on LiveKit Agents or Pipecat when voice is core product IP."
keyTakeaways:
  - "Headline per-minute prices hide three extra meters: platform orchestration fee, STT + multi-turn LLM + TTS pass-through, and telephony/SIP carrier legs—plus billable silence or IVR hold time if endpointing is sloppy."
  - "Buy-side split entering 2027: Vapi (now with Agent Loop auto-iteration) wins for git-managed engineering teams, Retell AI ($100M+ ARR) wins for contact-center ops and QA, Bland AI wins for regulated enterprise single-vendor stacks, and ElevenAgents added Campaign Manager and Eleven Realtime Models in December 2026."
  - "Watch Retell's custom-LLM trade-off: connecting your own WebSocket LLM disables Retell's LLM playground, simulation, and batch regression tests—giving up the exact QA layer Retell is bought for."
  - "Build-side open source shipped major mid-Dec 2026 upgrades: LiveKit Agents (Apache-2.0, 2.0.0b3 beta + 1.9.3 stable) added AMD v1 outbound detection, RealtimeModelFallbackAdapter, and decision-model guardrails; Pipecat (BSD-2-Clause, v1.18+) added custom telephony audio encodings alongside native Gemini Live 1 integration."
  - "Raw full-duplex APIs expanded in December 2026: OpenAI shipped GPT-Live-1.2 ($0.05/min audio, $0.07/min with video, $0.02/min standby) and Google shipped Gemini Live 1 (stable, 95% implicit caching) plus full-duplex Gemini Live Duplex 1 ($0.09/min audio, v1beta)—both still lack contact-center ops layers."
  - "Every major buy-side vendor now speaks MCP: Vapi, Retell, and Bland expose MCP servers for coding agents, Vapi, Retell, and Telnyx call MCP tools mid-call, and ElevenLabs agents can be provisioned from MCP clients."
faq:
  - q: "What is the best voice agent platform in 2027?"
    a: "Choose by who owns the agent after launch. As of December 30, 2026, buy Vapi if developers manage prompts, tests, and Squads in git; buy Retell AI if an operations team needs a visual flow builder, batch simulations, and production QA; buy Bland AI if a regulated buyer wants one vendor running its own STT, LLM, and TTS stack; or pick Telnyx for carrier-bundled phone lines. Build on Apache-2.0 LiveKit Agents or BSD-2-Clause Pipecat when voice is core IP."
  - q: "Vapi vs Retell AI: which should I choose?"
    a: "Both are hosted, model-agnostic orchestrators with bidirectional MCP support and custom-LLM hooks. Vapi fits engineering teams that want assistants and tests checked into git plus any OpenAI-compatible LLM endpoint (and added Agent Loop for automated scoring and iteration in late 2026). Retell fits operations teams that want drag-and-drop call flows, IVR detection, live listen-in/takeover, outbound spam-label protection, campaigns, and regression QA—just keep the LLM inside Retell's supported list so you don't lose simulation and batch testing."
  - q: "Which voice agent platforms are open source?"
    a: "LiveKit Agents (Apache-2.0, v1.9.3 stable and v2.0.0b3 beta as of December 30, 2026) and Pipecat (BSD-2-Clause, v1.18+) are full open-source frameworks you can self-host or run on LiveKit Cloud / Pipecat Cloud. Vapi, Retell AI, Bland AI, Telnyx Voice AI Agents, and ElevenLabs Agents are proprietary hosted platforms (some with open SDKs), while OpenAI Realtime/Live and Google Gemini Live are hosted model APIs."
  - q: "Can I use Claude in a voice agent?"
    a: "Yes everywhere except Bland's default self-serve stack and OpenAI Realtime/Live. Retell lists Claude Sonnet models directly in its dropdown (keeping full QA tooling), Vapi supports Anthropic directly or via any OpenAI-compatible proxy, ElevenLabs Agents is LLM-agnostic, Telnyx Voice AI Agents supports Claude alongside GPT, Gemini, and OpenAI-compatible endpoints when in-region processing is off, and LiveKit Agents and Pipecat wire Anthropic through plugins."
  - q: "Do I need a platform, or can I build on OpenAI Realtime / GPT-Live-1.2 or Gemini Live directly?"
    a: "You can build straight on OpenAI Realtime/Live (gpt-realtime-2.1 and December 2026's full-duplex video gpt-live-1.2) or Google's Gemini Live 1 / Gemini Live Duplex 1. What you give up is the operational wrapper—campaigns, call QA, simulation suites, live barge-in monitoring, and visual call-flow editors—which is why several platforms and open frameworks wrap these realtime APIs directly."
sources:
  - title: "Vapi documentation: Introduction"
    url: "https://docs.vapi.ai/quickstart/introduction"
    publisher: "Vapi"
  - title: "Vapi: Custom LLM (OpenAI-compatible endpoints)"
    url: "https://docs.vapi.ai/customization/custom-llm/fine-tuned-openai-models"
    publisher: "Vapi"
  - title: "Retell AI: Integrate your own LLM"
    url: "https://docs.retellai.com/integrate-llm/overview"
    publisher: "Retell AI"
  - title: "Retell AI: MCP for single- and multi-prompt agents"
    url: "https://docs.retellai.com/build/single-multi-prompt/mcp"
    publisher: "Retell AI"
  - title: "Bland: Enterprise Voice AI Platform for Phone Agents"
    url: "https://www.bland.ai/"
    publisher: "Bland"
  - title: "Bland MCP server overview"
    url: "https://docs.bland.ai/integrations/mcp/overview"
    publisher: "Bland"
  - title: "LiveKit Agents documentation"
    url: "https://docs.livekit.io/agents"
    publisher: "LiveKit"
  - title: "pipecat-ai/pipecat README"
    url: "https://github.com/pipecat-ai/pipecat"
    publisher: "Daily (GitHub)"
  - title: "ElevenLabs Agents"
    url: "https://elevenlabs.io/agents"
    publisher: "ElevenLabs"
  - title: "OpenAI Realtime API guide"
    url: "https://developers.openai.com/api/docs/guides/realtime"
    publisher: "OpenAI"
  - title: "Introducing GPT-Live-1.2 with full-duplex video"
    url: "https://openai.com/index/introducing-gpt-live-1-2"
    publisher: "OpenAI"
  - title: "Pushing the frontier of natural conversations with Gemini Live 1 and Gemini Live Duplex 1"
    url: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-live-duplex-1/"
    publisher: "Google DeepMind"
  - title: "Telnyx Voice AI Agents"
    url: "https://telnyx.com/products/voice-ai-agents"
    publisher: "Telnyx"
  - title: "Telnyx: Build a no-code voice assistant"
    url: "https://developers.telnyx.com/docs/inference/ai-assistants/no-code-voice-assistant"
    publisher: "Telnyx"
  - title: "Telnyx: Importing AI assistants"
    url: "https://developers.telnyx.com/docs/inference/ai-assistants/importing"
    publisher: "Telnyx"
  - title: "Telnyx Voice AI Agents pricing"
    url: "https://telnyx.com/pricing/voice-ai-agents"
    publisher: "Telnyx"
  - title: "Telnyx Inference data residency"
    url: "https://developers.telnyx.com/docs/inference/data-residency"
    publisher: "Telnyx"
related: ["tool:vapi", "tool:retell-ai", "tool:bland-ai", "tool:livekit", "tool:pipecat", "tool:elevenlabs", "tool:cartesia", "guide:build-a-voice-agent", "guide:realtime-voice-apis", "guide:best-tts-apis-2026", "guide:best-stt-apis-2026"]
---

Voice agent demos almost always sound good on a quiet office mic with a 30-second script. Production calls fail on four unglamorous problems instead: barge-in and awkward 2-second turn-taking pauses over cellular audio, background TV noise tripping voice-activity detection, mid-call webhook timeouts that leave callers talking to dead air, and bills that come in 2x–3x higher than the vendor's headline per-minute rate once STT, multi-turn LLM replay, TTS, and SIP trunking stack up.

**Updated Dec 30, 2026 for 2027:** Choosing the right voice stack comes down to **who owns the agent after day one** and **whether you need to own the pipeline**. On the buy side, pick [Vapi](/tools/vapi) when software engineers manage agents in git, [Retell AI](/tools/retell-ai) when an operations team runs campaigns and QA, [Bland AI](/tools/bland-ai) when a regulated enterprise demands one vendor accountable for its own STT/LLM/TTS stack, [ElevenLabs](/tools/elevenlabs) Agents (ElevenAgents) when voice quality and 90+ languages are the core requirement, and [Telnyx Voice AI Agents](https://telnyx.com/products/voice-ai-agents) when you want one licensed carrier supplying the phone numbers, calls, speech, and hosted agent on one bill. On the build side, choose open-source [LiveKit](/tools/livekit) Agents or [Pipecat](/tools/pipecat) when voice unit economics or custom turn-taking is your product. Raw speech-to-speech and full-duplex model APIs—including OpenAI Realtime, December 2026's [GPT-Live-1.2](/news/2026-12-19-openai-gpt-live-1-2-full-duplex-video), and Google's [Gemini Live 1 / Duplex 1](/news/2026-12-17-google-gemini-live-1-and-duplex-1)—sit underneath as model layers rather than full operations platforms. Because per-minute pricing and pass-through rates shift frequently, this comparison avoids static platform rate tables—each linked tool page maintains dated rates.

## The eight options at a glance (December 2026)

*Checked Dec 30, 2026 for 2027 deployments (incorporating December's full-duplex API launches and LiveKit 2.0 beta):*

| Platform (2027 stack) | Posture | Models & Claude support | Telephony | Open source & pulse (Dec 30, 2026) | Biggest operational catch |
| --- | --- | --- | --- | --- | --- |
| [Vapi](/tools/vapi) | Buy (developer-first) | Any STT/TTS + Anthropic or any OpenAI-compat LLM | Inbound/outbound numbers, BYO carrier | Proprietary (open SDKs) | Thinner built-in campaign/QA suite than Retell |
| [Retell AI](/tools/retell-ai) | Buy (operations-first) | GPT, Claude Sonnet, Gemini, Tell-1, or S2S; custom WebSocket LLM | Retell numbers, Twilio, Vonage, any SIP | Proprietary (open SDKs) | **Custom WebSocket LLM breaks playground, simulations, and batch QA** |
| [Bland AI](/tools/bland-ai) | Buy (regulated enterprise) | Bland's own STT, LLM, TTS (custom LLM enterprise-only) | Bland numbers, Twilio, SIP trunks | Proprietary (open CLI/SDK) | No self-serve LLM swap; legacy pathways hit Nov 15, 2026 cutoff |
| [LiveKit](/tools/livekit) Agents | Build (media + framework) | Any provider via plugins (incl. Gemini Live 1, Fish Audio) or LiveKit Inference | Native SIP + AMD v1 outbound detection | Apache-2.0 (`v1.9.3` / `v2.0.0b3` beta, `~15.6k` stars) | You own deployment, QA harness, and on-call ops |
| [Pipecat](/tools/pipecat) | Build (Python pipeline) | Any provider via plugins (incl. Gemini Live 1); Claude Code scaffolding skills | Transport-agnostic (pair with Daily/Twilio/LiveKit; MULAW/ALAW encodings) | BSD-2-Clause (`v1.18+`, Dec 17 update, `~17.8k` stars) | You assemble telephony, monitoring, and regression testing |
| ElevenLabs Agents | Buy (voice-first) | In-house voices (16k+ library), Eleven Realtime Models; LLM-agnostic | Twilio, Genesys, SIP trunk + WhatsApp/SMS campaigns | Proprietary | Best economics only when ElevenLabs voices are mandatory |
| [Telnyx Voice AI Agents](https://telnyx.com/products/voice-ai-agents) | Buy (carrier-owned) | Open models on Telnyx GPUs, Claude, GPT, Gemini, or any OpenAI-compatible LLM | Telnyx's own network and numbers | Proprietary | Voice time rounds up to a full minute per call; region isn't fixed unless you opt in |
| OpenAI Realtime / Live API | Model API (S2S / full-duplex) | `gpt-realtime-2.1` & `gpt-live-1.2` (audio + video); compare Google `gemini-live-1` / `duplex-1` | Direct SIP via trunking provider (e.g., Twilio); WebRTC for video | Proprietary | Zero ops layer—no campaigns, QA, flow builder, or live takeover |

## Two hidden realities before you commit

### 1. Never evaluate a voice platform on its headline per-minute fee
Most hosted voice platforms advertise an attractive base orchestration rate, then layer **four separate meters** on every production call:
1. **Platform orchestration minute** (turn-taking, recording, hosting).
2. **STT + TTS minutes/characters** (premium voices and multilingual transcription often cost more than the orchestrator).
3. **LLM tokens across long calls** (every turn replays system instructions, tool schemas, and the growing transcript—so a 12-minute support call with 30 turns costs far more per minute in LLM tokens than a 90-second booking call).
4. **Telephony / SIP carrier legs** (international calls, outbound retries, and un-trimmed IVR hold or voicemail time).

Always model a realistic 5-minute and 12-minute call with all four line items broken out—especially if you are deciding whether moving from a buy-side platform to self-hosted LiveKit or Pipecat actually pays back the engineering salary.

### 2. Cascaded pipelines vs. full-duplex speech-to-speech (`gpt-live-1.2`, `gemini-live-duplex-1`)
Pure speech-to-speech and full-duplex audio-visual models—expanded in mid-December 2026 by OpenAI's [GPT-Live-1.2](/news/2026-12-19-openai-gpt-live-1-2-full-duplex-video) (`$0.05/min` audio, `$0.07/min` with video, `$0.02/min` standby) and Google's [Gemini Live Duplex 1](/news/2026-12-17-google-gemini-live-1-and-duplex-1) (`$0.09/min` audio, `$0.105/min` with 1 FPS video plus thinking tokens, `v1beta`)—cut out separate STT and TTS hops for noticeably more natural backchanneling, interruption handling, and tone awareness. The trade-off in production is auditability, silence billing, and model choice: cascaded pipelines (STT → LLM → TTS) let you swap in Claude or cheaper open-weight models, run deterministic regex/guardrail checks on exact text before firing a booking or refund tool call, and inspect clean transcripts when a compliance team asks why the agent promised a discount. That is why the [realtime voice agents guide](/guides/voice/realtime-voice-apis) treats buy, assemble, and build as separate engineering postures rather than a single ladder.

## Buy-side hosted platforms

### Vapi: config-as-code for engineering teams
[Vapi](https://docs.vapi.ai/quickstart/introduction) is built around the way software teams actually ship: mix any STT, LLM, and TTS provider (including Anthropic directly or [any OpenAI-compatible endpoint](https://docs.vapi.ai/customization/custom-llm/fine-tuned-openai-models) such as OpenRouter, Together, or your own server), compose multi-agent handoffs with context-preserving **Squads**, and keep assistants, tools, and simulation tests as version-controlled files in git instead of clicking through a web dashboard. Bidirectional MCP works cleanly—agents invoke remote MCP tools mid-call, and Vapi's MCP server lets coding agents manage assistants directly. Late in 2026 (following VapiCon 2026), Vapi also introduced **Agent Loop**, a native harness for auto-building voice agents, scoring calls against business metrics, and iterating agent behavior.

The trade-off shows up once non-engineers take over daily tuning: Vapi's monitoring and simulation tools matured in 2026, yet its contact-center QA, outbound campaign pacing, and built-in CRM remain thinner than Retell's.

**Pick it** when developers own the voice agent, want prompts and tests in pull requests, and need total freedom over STT/LLM/TTS providers. **Skip it** if a non-technical operations manager needs to iterate on call flows and audit production recordings every day without engineering tickets.

### Retell AI: built for contact-center operations and QA
[Retell AI](https://docs.retellai.com/integrate-llm/overview) targets the team responsible for call quality after launch—and highlighted crossing **$100M ARR** in December 2026. Its drag-and-drop flow canvas wires functions, transfers, DTMF, SMS, and [mid-call MCP nodes](https://docs.retellai.com/build/single-multi-prompt/mcp), backed by contact-center essentials that take months to build in-house: IVR detection, live listen-in and human takeover, outbound campaigns with spam-labeling prevention, an AI QA Analyst, a built-in CRM, its native Tell-1 conversational model, and Conductor for pre-release change simulations. (Teams running older SIP integrations should check Retell's December 2026 legacy SIP endpoint deprecation schedule.)

Retell lists GPT, Claude Sonnet, Gemini, and OpenAI Realtime models directly with per-minute pricing beside each option. You *can* attach a custom LLM over one WebSocket per call—**but check Retell's documented catch first:** custom-LLM agents cannot use Retell's LLM playground, simulation runner, or batch regression tests. Plugging in your own server strips away the exact QA engine that justifies paying for Retell. Compliance covers SOC 2 Type 1 & 2, HIPAA, and GDPR.

**Pick it** when an operations or support team owns call scripts, QA reviews, and outbound campaigns—and you are happy running models from Retell's native list (including Claude). **Skip it** if you insist on running a custom self-hosted LLM behind Retell's testing suite.

### Bland AI: vertically integrated stack for regulated enterprises
[Bland AI](https://www.bland.ai/) bets against best-of-breed orchestration by running its own STT, LLM, and TTS stack end to end across 40+ languages (with real-time translation in 23), paired with isolated dedicated infrastructure, VPC/on-prem options, forward-deployed engineers, and an unusually deep compliance list (SOC 2 Type I/II, HIPAA BAA, GDPR DPA, ISO 27001, PCI DSS self-attested, and FedRAMP 20x Class A). Its [Streamable HTTP MCP server](https://docs.bland.ai/integrations/mcp/overview) lets Claude Code or ChatGPT place calls, run evals, and pull analytics, while Norm builds and debugs agents from natural-language prompts.

Two operational constraints hold entering 2027: **Bland's November 15, 2026 cutoff for migrating legacy pathways and personas to its unified versioned agent builder (dev/staging/prod) has passed**, so build exclusively on the unified builder; and **custom or third-party LLMs are enterprise-only**, not a self-serve toggle.

**Pick it** when healthcare, finance, or government procurement wants one accountable vendor, dedicated infrastructure, and zero third-party subprocessor chains. **Skip it** if you want to swap in Claude, DeepSeek, or custom open-weight models on a self-serve plan.

### ElevenLabs Agents (ElevenAgents): voice quality and 90+ languages first
Rebranded from Conversational AI to ElevenLabs Agents and now presented as [ElevenAgents](https://elevenlabs.io/agents), ElevenLabs leverages its core moat: a 16,000+ voice library, cloning/design tools, and in-house speech models spanning 90+ languages across telephony (Twilio, Genesys, SIP trunk), web, mobile, WhatsApp, SMS, and chat. In December 2026, ElevenLabs added **ElevenAgents Campaign Manager** (goal-driven outbound calling with shared context across voice and WhatsApp), **Eleven Realtime Models** (managed STT/LLM/TTS orchestration), improved multi-turn tool testing, and automatic secret-variable redaction in transcripts. It stays LLM-agnostic (BYO model, frontier APIs, or hosted models), supports MCP in both directions, and ticks enterprise compliance boxes (SOC 2 Type II, ISO 27001, PCI DSS Level 1, HIPAA, GDPR, zero-retention mode, and US/EU/India data residency). Compare standalone speech synthesis options in our [TTS API roundup](/guides/voice/best-tts-apis-2026).

**Pick it** when natural multilingual voice quality or brand voice cloning is the feature customers notice first—or you already pay for ElevenLabs TTS. **Skip it** if you want to optimize purely for lowest per-minute cost on English calls.

### Telnyx Voice AI Agents: the agent and the phone line from one company

[Telnyx Voice AI Agents](https://telnyx.com/products/voice-ai-agents) comes from a licensed phone carrier, so the numbers, calls, speech and hosted models can all come from one vendor on one bill. You can [build an assistant without code](https://developers.telnyx.com/docs/inference/ai-assistants/no-code-voice-assistant) in its portal or use the API. It covers multi-step call workflows, scheduled outbound calls with retries, pass/fail tests, and splitting live traffic between versions. Assistants can call MCP tools during a call, and you can [import agents from Vapi, Retell or ElevenLabs](https://developers.telnyx.com/docs/inference/ai-assistants/importing), though you have to re-enter your secrets.

The default model is GLM-5.3-Flash on Telnyx's own GPUs. You can also use Claude, GPT or Gemini, or any OpenAI-compatible endpoint. Telnyx says it signs its own US and Canadian calls at the highest caller ID trust level (A-level STIR/SHAKEN) and quotes under 500 ms end-to-end conversational turn. Those are company claims, and we haven't tested them.

Check three things before launch:

- **Cost:** one [per-minute rate](https://telnyx.com/pricing/voice-ai-agents) covers running the agent, speech-to-text and text-to-speech. Model tokens and the phone call are extra. Voice time rounds up to a full minute on every call, and models on Telnyx's GPUs are billed at its Priority rates.
- **Region:** processing isn't guaranteed to stay in one region unless you [turn that on](https://developers.telnyx.com/docs/inference/data-residency) for the assistant. With it on, you can't use Claude, GPT or Gemini through Telnyx (a customer-provided external LLM endpoint is still allowed, though Telnyx cannot verify where that endpoint runs).
- **Privacy:** call recording is on by default, and HIPAA support is subject to an applicable BAA and required configuration.

**Pick it** when you want one vendor responsible for the phone line and the agent, or your numbers are already on Telnyx. **Skip it** if you want to host the platform yourself, or most of your calls last only a few seconds.

## Build-side open-source frameworks and raw model APIs

### LiveKit Agents: open-source media server + telephony + worker orchestration
[LiveKit Agents](https://docs.livekit.io/agents) (Apache-2.0, `livekit-agents@1.9.3` stable and **`v2.0.0b3` beta** as of December 30, 2026, `~15.6k` GitHub stars) is the strongest foundation when voice is core product IP rather than an internal workflow. Python or Node.js agents join LiveKit rooms as first-class real-time participants with custom turn-detection, multi-agent handoffs, built-in worker load balancing, Kubernetes compatibility, and native SIP telephony. Mid-December 2026 updates added **Answering Machine Detection (AMD v1)** for outbound SIP calls, **`RealtimeModelFallbackAdapter`** for preserving context across realtime model failovers, decision-model guardrails for tool routing/blocking, Fish Audio realtime support, and Google's **`gemini-live-1`** partner integration alongside LiveKit Inference on LiveKit Cloud.

**Pick it** when high call volume makes buy-side per-minute markups painful, or when you need tight WebRTC + SIP control inside your own product. **Skip it** if you have two weeks to ship a phone receptionist and zero bandwidth to build QA dashboards, call analytics, and monitoring from scratch.

### Pipecat: composable Python pipelines without media-server lock-in
Maintained by Daily under BSD-2-Clause, [Pipecat](https://github.com/pipecat-ai/pipecat) (`v1.18+`, actively updated through December 17, 2026, `~17.8k` GitHub stars) treats voice and multimodal agents as modular Python frame pipelines over WebRTC or WebSocket—meaning you can pair it with Daily, Twilio, or even LiveKit underneath without committing to one media architecture. Late-December updates added custom telephony audio encodings (such as MULAW/ALAW in `GoogleSTTService`) and native **`gemini-live-1`** integration, alongside multi-agent handoffs, client SDKs from React/Swift/Kotlin down to C++ and ESP32, Pipecat Flows, the Whisker debugger, optional Pipecat Cloud, and first-class Claude Code scaffolding skills (`claude plugin marketplace add pipecat-ai/skills`). See [how to build a voice agent](/guides/voice/build-a-voice-agent) for the exact pipeline stages and turn-taking budget it orchestrates.

**Pick it** for Python-native AI teams building custom multimodal pipelines, hardware/IoT voice clients, or transport-independent agents. **Skip it** if your backend is TypeScript/Node or you want turnkey contact-center ops out of the box.

### OpenAI Realtime / Live API (and Google Gemini Live): raw speech-to-speech, zero ops wrapper
Calling the [OpenAI Realtime API](https://developers.openai.com/api/docs/guides/realtime) directly (`gpt-realtime-2.1` over browser WebRTC, server WebSocket, or direct SIP through a trunking provider like Twilio, with native MCP and function calling) strips out intermediate STT/TTS hops and third-party orchestrator fees. On December 18, 2026, OpenAI also shipped [**GPT-Live-1.2**](/news/2026-12-19-openai-gpt-live-1-2-full-duplex-video) adding full-duplex WebRTC video (`$0.05/min` audio, `$0.07/min` with video, `$0.02/min` standby plus backend model/tool charges), two days after Google launched stable [**Gemini Live 1** and full-duplex **Gemini Live Duplex 1**](/news/2026-12-17-google-gemini-live-1-and-duplex-1) (`gemini-live-1` with 95% implicit caching across 70+ languages; `gemini-live-duplex-1` in `v1beta` at `$0.09/min` audio or `$0.105/min` with 1 FPS video plus thinking tokens, currently billing silence until standby launches). (Note: OpenAI's GA Realtime interface supersedes the earlier beta schema—migrate legacy integrations before building new flows.)

What raw model APIs deliberately leave out is every operations feature above: no visual flow editor, no regression test runner, no call QA, and no campaign dialer.

**Pick it** for low-latency in-app voice or live-video assistants where you already own the frontend/monitoring and only want direct speech-to-speech models. **Skip it** for multi-team phone operations unless you wrap it inside Retell, Vapi, LiveKit, or Pipecat.

## Fast decision rules

- **Developers own prompts and tests in git + want model freedom:** Vapi.
- **Operations team owns call flows, campaigns, and QA:** Retell AI (stay on Retell's native model dropdown so simulations and batch QA keep working).
- **Regulated enterprise demanding one vertical vendor + dedicated infra:** Bland AI.
- **Multilingual voice realism across 90+ languages and channels:** ElevenLabs Agents.
- **Phone numbers, calls and the agent from one vendor:** Telnyx Voice AI Agents.
- **High-volume voice product where you want to own unit economics and SIP/WebRTC:** LiveKit Agents (`v1.9.3` / `v2.0` beta) for full media-server + telephony, or Pipecat (`v1.18+`) for transport-agnostic Python pipelines.
- **Minimum moving parts on full-duplex audio/video inside your own app:** OpenAI Realtime / `gpt-live-1.2` or Google `gemini-live-1` directly.

## Continue exploring

- [How to build a voice agent](/guides/voice/build-a-voice-agent) — Pipeline stages, latency budgets, and interruption handling.
- [Realtime voice agents](/guides/voice/realtime-voice-apis) — Deep dive on cascaded vs. speech-to-speech and build/assemble/buy trade-offs.
- [Best TTS APIs](/guides/voice/best-tts-apis-2026) and [Best STT APIs](/guides/voice/best-stt-apis-2026) — Compare the speech providers open frameworks orchestrate, including [Cartesia](/tools/cartesia) and [Deepgram](/tools/deepgram).
- [voice-agent-engineer](/agents/data-ai/voice-agent-engineer) — Installable Claude Code agent for scaffolding and debugging self-hosted voice loops.
