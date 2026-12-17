---
name: "Higgsfield"
title: "Higgsfield"
description: "Multi-model AI video and image platform with Cinema Studio 4.0, AI Talking Avatar, hosted MCP for Claude and ChatGPT, an MIT-licensed CLI, and a REST API."
seoDescription: "Higgsfield AI in 2026: Cinema Studio 4.0, AI Talking Avatar, hosted Kling/Veo/Seedance models, MCP and CLI for coding agents, REST API, pricing, and terms."
date: 2026-12-04
updated: 2026-12-17
reviewed: 2026-12-17
url: "https://higgsfield.ai"
pricing: "freemium"
category: "design"
color: "green"
os: ["Web"]
topics: ["multimodal-ai", "ai-at-work"]
audience: ["designers", "marketers", "ai-engineers"]
tags: ["video-generation", "higgsfield", "cinema-studio", "ai-avatar", "image-to-video", "api", "mcp", "cli"]
featured: false
alternativeTo: ["runway", "kling", "luma", "heygen", "synthesia"]
sameAs:
  - "https://docs.higgsfield.ai/docs"
  - "https://github.com/higgsfield-ai/cli"
  - "https://x.com/higgsfield_ai"
  - "https://www.youtube.com/@HiggsfieldAI"
related: ["tool:runway", "tool:kling", "tool:luma", "tool:heygen", "tool:synthesia", "guide:best-ai-video-generators-2026", "guide:best-ai-avatar-video-generators-2026", "glossary:text-to-video", "glossary:ai-avatar"]
keywords: ["Higgsfield", "Higgsfield AI", "Higgsfield Cinema Studio", "Higgsfield AI Talking Avatar", "Higgsfield MCP", "Higgsfield CLI", "Higgsfield API", "Higgsfield pricing"]
summary: "Higgsfield is a San Francisco multi-model AI video and image studio hosting Kling, Veo 3.1, Seedance 2.5, Wan, MAGI-2, MiniMax, and Grok alongside its own Cinema Studio 4.0, Soul image models, and AI Talking Avatar, with an OAuth MCP server, an MIT-licensed CLI for coding agents, and a separate pay-as-you-go REST API."
faq:
  - q: "Does Higgsfield have an MCP server, CLI, and API?"
    a: "Yes — three separate surfaces with two billing models. The hosted OAuth MCP server (https://mcp.higgsfield.ai/mcp) connects to Claude and other MCP clients (ChatGPT uses the official Higgsfield plugin), while the MIT-licensed @higgsfield/cli and Skills package (npx skills add higgsfield-ai/skills) targets coding agents like Claude Code, Cursor, and Codex; both draw from your higgsfield.ai subscription credits with no API key. The Developer API at api.higgsfield.ai is a separate product funded by a prepaid US dollar balance ($5 minimum top-up as of December 2026) covering 50+ models with Python and TypeScript SDKs."
  - q: "How much does Higgsfield cost?"
    a: "As of December 2026, Higgsfield offers a Free plan at $0 (with 10 one-time credits at sign-up per its Talking Avatar FAQ, limited models, one concurrent job, and possible visible watermarks), paid individual subscriptions with monthly or annual billing on higgsfield.ai/pricing (varying by model access, monthly credits, parallel jobs, and web-only Unlimited models), self-serve Team (up to 9 seats) and Scale (up to 15 seats, SSO, priority queue) plans, and custom Enterprise contracts. The Developer API is billed separately from a prepaid USD balance with a $5 minimum top-up as of December 2026."
  - q: "Who owns Higgsfield outputs and can I use them commercially?"
    a: "Under Section 4.4 of Higgsfield's Terms of Use (updated December 16, 2026), Higgsfield does not claim ownership of your Inputs or Outputs, does not restrict commercial use of Outputs, and states that rights in exported Outputs survive subscription cancellation or account deletion. Paid plans remove visible watermarks, though Section 6.4 allows invisible machine-readable provenance or C2PA markers. Consumer Inputs and Outputs may be used to train Higgsfield models unless deleted going forward, covered by an Enterprise Agreement, or excluded via the API Console opt-out."
  - q: "Which video models are included in Higgsfield?"
    a: "As of December 2026, Higgsfield's web studio and MCP host leading video models under one subscription — including ByteDance Seedance 2.5 and 2.0, Kuaishou Kling 4.5 Preview, 4.0 and 3.0, FLUX 3.1 Video, Google Veo 3.1 and Gemini Omni Flash, Sand AI MAGI-2, Alibaba Wan (2.6 through 3.0) and Happy Wan, xAI Grok Imagine 1.5, and MiniMax H3 / Hailuo — alongside Higgsfield's own Cinema Studio 4.0, Soul image models, and Lipsync Studio models (Speak 2.0, Kling Avatars 2.0, Sync Lipsync 3, Infinite Talk)."
---

[Higgsfield](https://higgsfield.ai/) is a San Francisco multi-model AI creative studio for [text-to-video](/glossary/text-to-video), image-to-video, cinematic directing, still photography, and [AI talking avatars](/glossary/ai-avatar). Rather than tying a project to one model vendor, it pairs its own workspaces — **Cinema Studio 4.0**, **Lipsync Studio**, **Ads Studio / Marketing Studio**, **Genjutsu**, and its **Soul** image family — with hosted third-party video and image models under a single subscription. On its About page, Higgsfield reports over 40 million users, 850 million generations, and 300 million videos created (roughly 2 million videos a day), backed by a $400 million Series B led by DST Global in August 2026 at a $5.4 billion valuation, later extended by TCV and NVIDIA (all company-reported figures as of December 2026).

For designers, marketers, and engineers, the practical draw is switching models per shot inside one project while keeping programmatic access open: chat agents connect over a hosted OAuth MCP server, coding agents call an MIT-licensed CLI and skills bundle, and product teams integrate through a separate pay-as-you-go REST API.

## Highlights

- **Multi-model video and image catalog.** Under one workspace, Higgsfield lists ByteDance Seedance 2.5 and 2.0, Kuaishou Kling 4.5 Preview (up to 45 seconds), 4.0 and 3.0, FLUX 3.1 Video, Google Veo 3.1 and Gemini Omni Flash, Sand AI MAGI-2, Alibaba Wan (2.6, 2.7, and 3.0) and Happy Wan (up to 45 seconds), xAI Grok Imagine 1.5, and MiniMax H3 / Hailuo on the video side, plus Soul 2.0, Soul Cinema, Nano Banana 3, FLUX, GPT Image, Seedream 5.5, and Ideogram 4.6 on the image side.
- **Cinema Studio 4.0.** Higgsfield's flagship horizontal directing workspace (`higgsfield.ai/cinematic-video-generator`) puts film parameters in one Director's Panel: genre, era, tempo / Montage Pacing, camera body (including 35mm, 8mm, and DV), lens, aperture, camera moves, 50+ color-grading palettes, lighting presets, and an Elements / AI Cast system for holding characters, locations, and props across shots. Every current version generates synchronized native audio; the Help Center documents Cinema Studio 4.0 at up to 50 references and clips up to 30 seconds, while the Cinema Studio 4.0 product FAQ advertises native 4K generations up to one minute.
- **AI Talking Avatar and Lipsync Studio.** [Higgsfield AI Talking Avatar](https://higgsfield.ai/ai-talking-avatar) turns a script or audio track plus a portrait photo, generated face (Soul / Soul ID), or one of 100+ ready Marketing Studio presenters into a lip-synced video. Inside Lipsync Studio, users choose per take across Higgsfield Speak 2.0, Kling Avatars 2.0, Kling 2.6 Lipsync, Wan 2.5 Speak, Infinite Talk, Sync Lipsync 3 (video-to-video up to 4K), and Veo 3.1; Seedance and Cinema Studio generate speech with the scene. [Higgsfield Intone](https://higgsfield.ai/creator-hub/help-center/tools/how-do-i-use-intone) lip-syncs one or two characters in the same shot, with up to 30 seconds of speech. Higgsfield Audio adds voice cloning from an uploaded or recorded MP3/WAV sample, Qwen Audio 3.0 emotion controls, Eleven v4 dialogue with up to 10 voices across separate presenter cuts, and video dubbing across 18 languages with re-locked lip sync.
- **MCP server and MIT-licensed CLI for agents.** The hosted MCP connector (`https://mcp.higgsfield.ai/mcp`) links Claude and other MCP clients to your Higgsfield account over OAuth with no API key, and ChatGPT connects through the official Higgsfield plugin; an active paid plan is required. For coding agents (Claude Code, Cursor, Codex), Higgsfield ships `@higgsfield/cli` (MIT license on `github.com/higgsfield-ai/cli`) plus structured skills (`higgsfield-generate`, `higgsfield-soul-id`, `higgsfield-product-photoshoot`, `higgsfield-brandkit`, and more) installed with `npx skills add higgsfield-ai/skills` to cut schema token overhead.
- **Separate Developer API.** At `api.higgsfield.ai` (docs at `docs.higgsfield.ai`), one API key unlocks 50+ curated video and image models with Python and TypeScript SDKs, asynchronous request IDs, polling and signed webhooks, an `/estimate` cost-check endpoint, and 20 concurrent requests to start, with limits that vary by account and model. Official plugins also bring Higgsfield into Premiere Pro, After Effects, Photoshop, DaVinci Resolve, Figma, and Blender on your existing plan credits.
- **Specialized creative studios.** Beyond raw generation, Higgsfield ships Genjutsu (motion transfer, object swap, and video restyling), Ads Studio and Marketing Studio (product URL or packshots to ad variations), Reframe, Draw to Video, Storyboard Generator, and Canvas for shared boards.

## In an AI-assisted workflow

Higgsfield separates agent access cleanly: use MCP inside chat apps like Claude web or Desktop, and `@higgsfield/cli` plus Skills inside terminal coding agents like Claude Code or Cursor. Take a fictional example: Loom & Salt, an invented skincare brand, keeps approved bottle stills in a repo and uses Claude Code with the Higgsfield CLI to generate localized launch clips.

```bash
# Install the CLI and agent skills, then authenticate via OAuth (no API key)
npm install -g @higgsfield/cli
npx skills add higgsfield-ai/skills
higgsfield auth login

# Generate a 1080p clip on Seedance 2.5 and dub an existing presenter clip into Spanish
higgsfield generate create seedance_2_5 \
  --prompt "slow macro dolly across a frosted glass serum bottle on wet slate, warm morning sun" \
  --aspect_ratio 16:9 --duration 5 --resolution 1080p --mode t2v --wait

higgsfield generate workflow dubbing \
  --video ./renders/presenter-en.mp4 \
  --target_language spa \
  --wait
```

Every clip lands in your Higgsfield Assets library alongside manual web renders. For product backends that should not share a creator subscription, switch to the Developer API at `api.higgsfield.ai` with per-request USD billing and webhook callbacks.

> [!NOTE]
> Unlimited model access and free generations apply **only on `higgsfield.ai`**. Higgsfield's Help Center states that anything generated through MCP, CLI, Canvas, Supercomputer, or other automated tools always deducts plan credits at standard rates.

## Pricing

Higgsfield is freemium, with two separate billing products: subscriptions on `higgsfield.ai` and pay-as-you-go API balances at `open.higgsfield.ai`.

As of December 2026, every new account starts on the Free plan at $0 (the Talking Avatar FAQ notes 10 free credits once at sign-up), with a limited model set, one generation at a time, no monthly credits or Unlimited models, and generations that can carry a visible Higgsfield watermark. Paid individual plans — billed monthly or annually via the interactive plan picker on `higgsfield.ai/pricing` — scale by model access, monthly credit allowance, parallel generations, and Unlimited web-only access to selected models, and remove visible watermarks on downloads. On individual plans, unused monthly subscription credits do not roll over at renewal, while one-time Credit Packs and Auto-Refill top-ups expire 90 days after purchase, as of December 2026.

For organizations, Higgsfield lists two self-serve per-seat business tiers — **Team** (shared workspace, pooled credits, standard queue, up to 9 seats) and **Scale** (up to 15 seats, more credits per seat, priority queue, SSO, and admin controls to pause member credit usage) — plus custom **Enterprise** contracts with role-based permissions, per-user and per-group credit caps, dedicated generation capacity, confidentiality, and model-training exclusion.

The **Developer API** runs separately from web subscriptions with no monthly plan: as of December 2026, it uses a prepaid US dollar balance with a $5 minimum top-up (funds expire one year after deposit), fixed public per-second video and per-image rates (DoP is priced per generation), an `/estimate` endpoint before running, and automatic refunds on `failed` or `nsfw`-moderated requests.

## Good to know

- **Ownership is clear; training depends on your surface.** Under Section 4.4 of the Terms of Use (updated December 16, 2026), Higgsfield does not claim ownership of your Inputs or Outputs, does not restrict commercial use, and confirms rights in exported Outputs survive cancellation or account deletion. On standard plans, however, Inputs and Outputs may be used to train Higgsfield's models unless you delete the content or account (stopping training going forward). Enterprise Agreements exclude customer content from training and treat it as confidential, and API users (personal or organization) can turn on **Exclude data from training** in Higgsfield Console Settings — it is **off by default**.
- **Invisible provenance signals persist.** Upgrading to a paid plan removes the visible Higgsfield watermark, but Section 6.4 of the Terms of Use states Higgsfield may embed invisible machine-readable watermarks or C2PA Content Credentials signals, and Section 5.5 bars removing them.
- **Avatar consent relies on user warranties.** Sections 4.2(b) and 5.3 require users uploading faces or voices to hold all legally required consents and releases, and Section 6.5 commits to removing validly reported non-consensual intimate imagery within 48 hours. Unlike [Synthesia](/tools/synthesia) or D-ID, Higgsfield does not publish an automated live-webcam consent-verification check for uploaded portraits.
- **API outputs expire if you do not copy them.** Generated API files remain available for at least seven days; download completed assets to your own storage for long-term retention.
- **Agent usage falls under Developer Terms.** Section 11.12 treats all actions initiated by an MCP or CLI agent using your credentials as your own activity, including credit spend and content-policy compliance.

Against the alternatives: [Runway](/tools/runway) is the closest multi-model rival if you want Aleph 2.0 frame-driven editing; [Kling](/tools/kling) and [Luma](/tools/luma) go deeper on single-vendor controls (Luma's 16-bit EXR frames for VFX); and [HeyGen](/tools/heygen) and [Synthesia](/tools/synthesia) lead when you need 140–175+ language translation, SCORM/LMS exports, or live-recorded consent audits. See [Higgsfield alternatives](/tools/higgsfield/alternatives), [how to automate AI video ads with Claude](/guides/marketing/automate-ai-video-ads-with-claude), [the best AI video generators in 2026](/guides/comparisons/best-ai-video-generators-2026), and [the best AI avatar video generators in 2026](/guides/comparisons/best-ai-avatar-video-generators-2026).
