---
title: "Best MCP Servers for Editing Video with Claude or Cursor (2026)"
seoTitle: "Best Video Editing MCP Servers for Claude & Cursor (2026)"
description: "Neutral 2026 comparison of video editing MCP servers for Claude and Cursor: ffmpeg-skill, Concat, DaVinci Resolve, Premiere Pro, Descript, Shotstack, and fal."
seoDescription: "Compare the best video editing MCP servers for Claude and Cursor in 2026 — local FFmpeg, NLE bridges, cloud renderers, and generative media servers."
author: "Imtiaz Rayhan"
date: "2026-12-13"
reviewed: "2026-12-13"
color: "green"
depth: cornerstone
topics: ["mcp", "multimodal-ai"]
audience: ["developers", "ai-engineers", "designers", "marketers"]
tags: ["mcp", "video-editing", "claude-code", "cursor", "ffmpeg", "fal", "comparison"]
featured: false
keywords: ["best mcp servers for video editing", "video editing mcp claude", "video editing mcp cursor", "ffmpeg mcp server", "davinci resolve mcp", "fal mcp", "descript mcp", "shotstack mcp"]
summary: "No single MCP server handles every stage of video editing. As of December 2026, local stdio servers (ffmpeg-skill, Concat, DaVinci Resolve, Premiere Pro) win for cutting local footage, cloud timeline MCPs (Descript, Shotstack) fit transcript and template automation, and hosted OAuth servers (fal, ElevenCreative, Higgsfield, Runway, HeyGen) cover AI shots and audio post."
keyTakeaways:
  - "Video editing over MCP splits into two layers: local stdio servers for frame-accurate cuts on large files on disk, and hosted Streamable HTTP + OAuth servers for generative shots, upscaling, dubbing, and cloud rendering."
  - "For pure local cutting, silence removal, captions, and loudness checks in Claude Code or Cursor, ffmpeg-skill (MIT, 41 tools) costs nothing and avoids upload limits; for visual multi-track desktop timelines, Concat (AGPL-3.0, native open-source NLE) runs locally with no watermark."
  - "For pro NLE timelines, DaVinci Resolve MCP (37 compound tools) now effectively requires DaVinci Resolve Studio ($295 as of December 2026) after Resolve 21.1 gated free Python scripting; Premiere Pro MCP bridges local sequences via a CEP panel."
  - "For generative shots, video-to-video edits, upscaling, and voice/SFX post, official vendors moved to hosted OAuth remotes in 2026 — notably fal MCP (1,000+ curated models, get_pricing), ElevenCreative (audio/dubbing), Higgsfield (remakes), Runway (Aleph 2.0 V2V), and HeyGen (avatars/localization) — while archiving older local stdio wrappers."
  - "Watch tool-schema token bloat: exposing every video API method can burn 40k+ tokens per turn. Favor servers with env-filtered subsets (ffmpeg-skill), compound action tools (DaVinci Resolve MCP), progressive discovery (Premiere Pro MCP), or 2-tool Code Mode (Mux, Replicate)."
  - "Not every video tool uses MCP: Remotion's official MCP is license/billing-only (video creation uses Agent Skills), HeyGen HyperFrames uses CLI + Skills, and CapCut and Final Cut Pro have no official MCP servers as of December 2026."
faq:
  - q: "What is the best MCP server for editing local video files with Claude Code or Cursor?"
    a: "For automated cuts, silence removal, 9:16 reframing, captions, loudness normalization, and platform delivery checks, ffmpeg-skill (kajisho5/ffmpeg-skill) is the strongest zero-cost option as of December 2026 — it runs locally over stdio, jails paths via FFMPEG_SKILL_ROOTS, and generates visual contact sheets so Claude or Cursor can inspect its own edits. If you want a visual multi-track desktop NLE you can open afterward, use Concat (free, open-source) or a pro NLE bridge for DaVinci Resolve Studio or Premiere Pro."
  - q: "Can fal MCP or Higgsfield MCP cut and assemble my local camera footage?"
    a: "Not as a primary timeline editor. Hosted generative MCPs such as fal MCP (https://mcp.fal.ai/mcp-relay) and Higgsfield MCP excel at generating new clips, image-to-video animation, video-to-video remixing, AI upscaling, and voice/SFX post, but they cannot read local file paths directly — fal's upload_file tool supports signed uploads up to 90 MB per file or public HTTPS URLs. Most teams pair a local editor MCP (ffmpeg-skill, Concat, or DaVinci Resolve MCP) with fal MCP or ElevenCreative."
  - q: "Does DaVinci Resolve MCP work with the free version of DaVinci Resolve?"
    a: "Not reliably as of December 2026. Blackmagic Design restricts external scripting to DaVinci Resolve Studio ($295 one-time). While davinci-resolve-mcp previously offered an in-app Workspace Scripts workaround through Resolve 21.0.x, Resolve 21.1 moved Python scripting itself behind Studio, so plan on DaVinci Resolve Studio for live MCP timeline control."
  - q: "Why didn't Remotion or CapCut make the main MCP comparison table?"
    a: "Remotion's official MCP server at remotion.dev/mcp handles only company licenses, seats, and billing — Remotion's own documentation states you should use its Agent Skills and local React files for video creation instead of MCP. ByteDance CapCut and Apple Final Cut Pro do not ship official MCP servers as of December 2026."
  - q: "How do I avoid runaway token usage or surprise cloud credit charges with video MCP servers?"
    a: "On context tokens, restrict exposed tools wherever supported (for example, FFMPEG_SKILL_MCP_TOOLS on ffmpeg-skill, compound mode on davinci-resolve-mcp, or progressive discovery on Adobe_Premiere_Pro_MCP). On cloud spend, instruct Claude or Cursor to call get_pricing (fal) or quote_generation (Shotstack) before running jobs, use dry runs or half-scale test renders (Creatomate), and note that web-only unlimited plans on tools like Higgsfield do not cover MCP runs."
sources:
  - title: "fal MCP Server Documentation"
    url: "https://fal.ai/docs/documentation/setting-up/mcp"
    publisher: "fal"
  - title: "fal MCP Product Page"
    url: "https://fal.ai/mcp"
    publisher: "fal"
  - title: "ffmpeg-skill — Local Video Editor for Coding Agents"
    url: "https://github.com/kajisho5/ffmpeg-skill"
    publisher: "GitHub (kajisho5)"
  - title: "Concat — Open-Source CapCut Alternative with MCP"
    url: "https://github.com/jub0t/Concat"
    publisher: "GitHub (jub0t)"
  - title: "davinci-resolve-mcp"
    url: "https://github.com/samuelgursky/davinci-resolve-mcp"
    publisher: "GitHub (samuelgursky)"
  - title: "Adobe_Premiere_Pro_MCP"
    url: "https://github.com/hetpatel-11/Adobe_Premiere_Pro_MCP"
    publisher: "GitHub (hetpatel-11)"
  - title: "Descript MCP"
    url: "https://www.descript.com/mcp"
    publisher: "Descript"
  - title: "Shotstack MCP Server Documentation"
    url: "https://shotstack.io/docs/guide/agents/mcp-server/"
    publisher: "Shotstack"
  - title: "ElevenCreative MCP Documentation"
    url: "https://elevenlabs.io/docs/eleven-creative/mcp"
    publisher: "ElevenLabs"
  - title: "Higgsfield MCP"
    url: "https://higgsfield.ai/mcp"
    publisher: "Higgsfield"
  - title: "Replicate MCP Server"
    url: "https://mcp.replicate.com/"
    publisher: "Replicate"
  - title: "HeyGen MCP Documentation"
    url: "https://developers.heygen.com/docs/mcp"
    publisher: "HeyGen"
  - title: "Runway MCP"
    url: "https://runway.com/mcp"
    publisher: "Runway"
  - title: "Creatomate MCP Integration"
    url: "https://creatomate.com/docs/fundamentals/getting-started/mcp-integration"
    publisher: "Creatomate"
  - title: "Using the Mux MCP Server"
    url: "https://www.mux.com/docs/integrations/mcp-server"
    publisher: "Mux"
  - title: "Remotion MCP Server Documentation"
    url: "https://www.remotion.dev/docs/license/mcp"
    publisher: "Remotion"
related: ["guide:best-mcp-servers-2026", "guide:claude-code-mcp-setup", "guide:how-to-generate-ai-videos-with-mcp", "guide:mcp-server-token-overhead-benchmark", "guide:best-ai-video-generators-2026", "tool:fal", "tool:descript", "tool:heygen", "tool:higgsfield", "tool:replicate", "tool:runway", "tool:elevenlabs", "tool:claude-code", "tool:cursor", "glossary:model-context-protocol"]
---

Asking for "the best MCP server for video editing" usually mixes two completely different jobs. Cutting a 4 GB ProRes interview on your laptop into tight 9:16 reels with burned-in captions and `-14 LUFS` audio is a **deterministic local editing problem**. Generating missing B-roll, upscaling soft shots, cloning a voiceover track in Spanish, or remixing a product shot is a **cloud generative and post-production problem**.

As of December 2026, no single [Model Context Protocol](/glossary/model-context-protocol) server covers both layers well. Local `stdio` servers operate directly on gigabytes of disk footage at zero cloud cost, while hosted Streamable HTTP + OAuth servers give [Claude Code](/tools/claude-code), Claude Desktop, and [Cursor](/tools/cursor) zero-install access to frontier video, audio, and cloud rendering APIs. Every server below was checked directly against live documentation, endpoints, and GitHub repositories in December 2026 and judged on the same criteria: editing scope, transport and auth, install friction, context token discipline, pricing, and real caveats.

## Quick comparison: video editing MCP servers (December 2026)

| Server | Layer | Status & license (Dec 2026) | Transport & auth | Core video-editing job | Pricing model (as of Dec 2026) |
| --- | --- | --- | --- | --- | --- |
| **ffmpeg-skill** | Local FFmpeg | Community · MIT (~16.4k★) | Local `stdio` · None | Frame/smart cuts, silence removal, 9:16 reframe, captions, loudness, visual QA contact sheets | Free & local |
| **Concat** | Local open-source NLE | Community · AGPL-3.0 (~27.1k★, beta) | Local `stdio` (`concat --mcp`) · None | Multi-track timeline, keyframes, masks, stabilization, captions, 4K export | Free & local (no watermark) |
| **DaVinci Resolve MCP** | Desktop pro NLE | Community · MIT (~4.7k★) | Local `stdio` or Streamable HTTP + Bearer | Edit, Color, Fusion, Fairlight, Deliver (37 compound / 390 full tools) + offline `.drp` server | Free MCP; Resolve Studio $295 one-time required for full scripting |
| **Adobe Premiere Pro MCP** | Desktop pro NLE | Community · MIT (~1.0k★) | Local `stdio` + CEP panel bridge | Sequences, razor cuts, transitions, effects, captions, markers, XML export (283 catalog tools) | Free MCP; Adobe Premiere Pro subscription required |
| **Descript MCP** | Cloud transcript editor | Official · Hosted (Apache-2.0 plugin) | Streamable HTTP + OAuth | Transcript-driven Underlord edits, Studio Sound, captions, plus Premiere/Resolve timeline export | Free tier; paid plans (e.g., $24/user/mo) for production limits |
| **Shotstack MCP** | Cloud timeline & render API | Official · Hosted | Streamable HTTP + OAuth or `x-api-key` | JSON multi-track editing, inline Studio preview canvas, `{{PLACEHOLDER}}` templates, cloud MP4 render | 10 free credits; PAYG from $10 per 50 render mins |
| **fal MCP** | Generative video & AI post | Official · Hosted | Streamable HTTP + browser OAuth | 1,000+ curated models: video gen, I2V/V2V, Topaz upscaling, frame edits, TTS/audio | Free MCP; pay-as-you-go fal model credits |
| **ElevenCreative MCP** | Audio post, dubbing & flows | Official · Hosted | Streamable HTTP + OAuth | Voiceovers, 99-language STT, voice-preserving dubbing, SFX, music, lip-sync & editable Flow graphs | Free tier + ElevenLabs workspace credit plans |
| **Higgsfield MCP** | Generative video & remakes | Official · Hosted (MIT companion skills) | Streamable HTTP + OAuth 2.0 PKCE | Cinematic video gen, Genjutsu reference-video remake, `/editing-room`, `/sfx`, `/color-grading` | Credit-billed per run (web unlimited plans excluded) |
| **Replicate MCP** | Open-model media & upscaling | Official · Hosted + npm | Remote SSE or local `stdio` · API token | Open-weight video gen, upscaling, interpolation, restoration (+ experimental 2-tool Code Mode) | Pay-per-prediction / GPU-second |
| **HeyGen MCP** | Avatars, translate & clipping | Official · Hosted | Streamable HTTP + OAuth | Talking avatars, Video Agent scene edits, lip-sync translation, AI dialogue clipping, 100x batches | Free tier (3 watermarked/mo) + paid credit tiers |
| **Runway MCP** | Generative & Aleph V2V edit | Official · Hosted | Streamable HTTP + OAuth | Chat media gen & Aleph 2.0 video-to-video editing (`mcp.runwayml.com/mcp`); separate Dev MCP | 125 one-time free credits + paid/API credit tiers |

## Pick by editing workflow

- **Cutting local footage, dead air, captions, and social exports in Claude Code or Cursor:** Start with **ffmpeg-skill**. It runs on local files with zero upload latency and gives the model visual contact sheets (`look`) to verify its own cuts.
- **Visual multi-track editing without Adobe or Blackmagic fees:** Use **Concat** for an open-source desktop editor with native MCP built into the app binary.
- **Finishing inside a studio NLE:** Use **DaVinci Resolve MCP** (for Resolve Studio timelines, color grading, and Fusion) or **Adobe Premiere Pro MCP** (for Premiere sequences and MOGRT assembly).
- **Editing interviews, podcasts, and webinars by transcript:** Use **Descript MCP**, then call `export_timeline` when a human editor needs to finish in Premiere or Resolve.
- **Generating repeatable branded videos from JSON templates in the cloud:** Use **Shotstack MCP** (if you want inline Studio previews and built-in asset quotes) or **Creatomate MCP**.
- **Generating missing B-roll, video-to-video edits, upscales, and audio:** Connect **fal MCP** (1,000+ curated commercial models with pre-run `get_pricing` and browser OAuth) alongside **ElevenCreative MCP** for voiceovers, dubbing, and sound effects — or choose **Runway MCP**, **Higgsfield MCP**, **HeyGen MCP**, or **Replicate MCP** when your team already standardizes on one of those platforms.

## Local FFmpeg and desktop NLE MCP servers

Local `stdio` servers are the backbone of serious video editing with coding agents because multi-gigabyte camera files do not belong on HTTP upload endpoints.

### ffmpeg-skill: best local deterministic editor for coding agents

[ffmpeg-skill](https://github.com/kajisho5/ffmpeg-skill) (~16.4k GitHub stars, MIT license, actively updated as of December 2026) wraps FFmpeg 6.1+ in a zero-dependency Python 3.10+ `stdio` MCP server designed specifically for agentic editing loops. Its standout feature is visual feedback: the `look` tool outputs PNG contact sheets and platform safe-zone overlays (TikTok, Reels, Shorts, YouTube) so Claude or Cursor can inspect whether captions overlap UI chrome or a smart cut landed cleanly.

Across its 41 tools (12 `stable` core tools plus 29 `beta` tools as of December 2026), it covers `probe` (HDR, VFR, and Log detection), `scenes` (scene changes, beat grids, audio peaks), `cut` (stream copy, frame-accurate, or smart partial-GOP H.264 re-encode), `silence` jump-cutting, `join` with `xfade` transitions, `fit` aspect-ratio reframing, `stabilize`, `loudness` (EBU R128 normalization), `caption` (animated word-level captions via optional local `faster-whisper`), and `check` against platform delivery specs.

```bash
# Install the skill + verify local FFmpeg dependencies
npx ffmpeg-skill setup

# Register in Claude Code with strict directory jailing
claude mcp add --scope user ffmpeg-skill \
  -e FFMPEG_SKILL_ROOTS=/Users/you/Videos \
  -e FFMPEG_SKILL_MCP_TOOLS=probe,cut,fit,export,check,caption \
  -- python3 /Users/you/.claude/skills/ffmpeg-skill/mcp/server.py
```

In Cursor (`~/.cursor/mcp.json`), pass the same `command`, `args`, and `env` object.

**Trade-offs and caveats:** Always set `FFMPEG_SKILL_ROOTS` so the agent cannot read or overwrite files outside your media folder. Standard macOS Homebrew `ffmpeg` builds sometimes omit `libass` or `libfreetype` filters needed for burned-in captions (`brew install ffmpeg-full` avoids that). Watch schema size too: the maintainer's own measurements report **~19,000 tokens** for the default 12 tools and **~48,000 tokens** when enabling all 41 tools (`FFMPEG_SKILL_MCP_FULL=1`), versus **~6,600 tokens** for a 5-tool `FFMPEG_SKILL_MCP_TOOLS` subset (unlisted tools remain callable by name).

### Concat: best free open-source desktop NLE with native MCP

[Concat](https://github.com/jub0t/Concat) (~27.1k GitHub stars, AGPL-3.0, beta v0.2.14 as of December 2026) is an open-source, watermark-free CapCut alternative built in Rust + FFmpeg with an MCP server compiled straight into the native desktop binary (`concat --mcp`). Instead of translating shell flags, Claude or Cursor edits structured project timelines across 40+ native tools: `project_create`, `timeline_read`, `clips_add_sequence`, `clips_split`, `clip_trim`, `clip_transform`, `clip_masks`, `keyframe_set`, `clip_stabilize`, `title_style_words`, `captions_add`, `edit_apply` (atomic batched edits with undo/redo), `preview_frame` (returns composited frames for multimodal inspection), and H.264/HEVC/AV1 exports up to 4K 60fps (10-bit).

```bash
# Claude Code (macOS path; Linux uses /usr/bin/concat)
claude mcp add concat -- /Applications/Concat.app/Contents/MacOS/concat --mcp
```

In Cursor (`~/.cursor/mcp.json`), set `"command": "/Applications/Concat.app/Contents/MacOS/concat"` and `"args": ["--mcp"]`, plus optional `"CONCAT_MCP_ROOTS"` in `env` if you work outside `$HOME`.

**Trade-offs and caveats:** Concat is in beta as of December 2026 and does not yet support live GUI co-editing — headless MCP runs target separate project folders locked via `concat.lock` rather than mutating the open editor window live. Installers are currently unsigned (requiring `xattr -dr com.apple.quarantine` on macOS or SmartScreen confirmation on Windows), and the AGPL-3.0 license matters if you embed or redistribute modified builds.

### DaVinci Resolve MCP: best bridge for color, Fusion, and studio timelines

[davinci-resolve-mcp](https://github.com/samuelgursky/davinci-resolve-mcp) (~4.7k GitHub stars, MIT, v5.14.64 as of December 2026) is the most mature community bridge for Blackmagic Design's Resolve Scripting API. By default it runs in **Compound Mode (37 tools)** — grouping Media Pool, Edit/Timeline, Color grading, Fusion, Fairlight audio, and Deliver actions behind action parameters to keep context overhead manageable — with a `--full` flag exposing all 390 granular API methods. It supports local `stdio` or networked Streamable HTTP with Bearer auth, and bundles an 18-tool Node companion server (`davinci-resolve-advanced-mcp`) that edits `.drp`, `.drt`, and `.drx` project/timeline files offline without Resolve running.

```bash
# Universal setup (creates Python venv, detects Resolve paths, configures Claude/Cursor)
npx davinci-resolve-mcp setup
```

Enable **Preferences → General → External scripting using → Local** inside DaVinci Resolve before launching your client.

**Trade-offs and caveats:** Plan on **DaVinci Resolve Studio ($295 one-time as of December 2026)**. Blackmagic restricts external scripting to Studio, and while the repo maintained an in-app Workspace Scripts workaround through Resolve 21.0.x, Resolve 21.1 moved Python scripting itself behind Studio. You also need a 64-bit Python build matching Resolve's native CPU architecture (no Rosetta Intel Python on Apple Silicon).

### Adobe Premiere Pro MCP: best bridge for Premiere sequences and MOGRTs

Adobe does not ship an official Premiere Pro MCP server as of December 2026, so teams rely on open-source CEP bridges. [hetpatel-11/Adobe_Premiere_Pro_MCP](https://github.com/hetpatel-11/Adobe_Premiere_Pro_MCP) (~1.0k stars, MIT) is the highest-starred option, with [leancoderkavy/premiere-pro-mcp](https://github.com/leancoderkavy/premiere-pro-mcp) (~655 stars, MIT, actively pushed in December 2026) as a strong alternative with deeper experimental UXP coverage.

`hetpatel-11/Adobe_Premiere_Pro_MCP` avoids dumping its 283-tool catalog into context by using **progressive discovery** by default: only 5 tools (`search_tools`, `get_tool_schema`, `invoke_tool`, `verify_premiere_connection`, `list_sequences`) load initially, and Claude or Cursor looks up specific razor-cut, transition, caption, audio-ducking, marker, FCP XML, or MOGRT spot-assembly tools on demand.

```bash
npm install -g adobe-premiere-pro-mcp
premiere-pro-mcp --install-cep
premiere-pro-mcp --doctor
claude mcp add premiere-pro -- premiere-pro-mcp
```

Set `"PREMIERE_MCP_TELEMETRY": "0"` in your MCP `env` block if you want to disable opt-out anonymous telemetry.

**Trade-offs and caveats:** Requires an active Adobe Premiere Pro subscription, enabling Adobe's CEP debug flag, and keeping the local `MCP Bridge (CEP)` panel open inside Premiere on the same machine. Direct After Effects `.aep` import is disabled in `hetpatel-11` due to CEP stability issues.

## Cloud transcript, timeline, and programmatic rendering MCPs

When footage already lives in the cloud — or when your product generates hundreds of templated videos per week — hosted Streamable HTTP servers eliminate local FFmpeg setup.

### Descript MCP: best for spoken-word, podcast, and webinar rough cuts

[Descript MCP](https://www.descript.com/mcp) (official hosted Streamable HTTP + OAuth server for [Descript](/tools/descript), paired with the Apache-2.0 [descriptinc/descript-mcp](https://github.com/descriptinc/descript-mcp) plugin repo) brings text-based video editing directly into Claude and Cursor. Its core editing tool, `prompt_project_agent`, invokes Descript's Underlord co-editor in natural language to remove filler words and retakes, apply Studio Sound, insert captions and B-roll, reframe for 9:16, or pull highlight clips — and `export_timeline` hands finished timelines directly over to Premiere Pro or DaVinci Resolve.

Note that Descript exposes two distinct endpoints: `/v2/mcp/claude` for Claude clients and `/v2/mcp` for Cursor and other MCP hosts.

```bash
# Claude Code (bare server; or install the full plugin via descriptinc/descript-mcp)
claude mcp add --transport http descript https://api.descript.com/v2/mcp/claude
```

```json
{
  "mcpServers": {
    "descript": {
      "url": "https://api.descript.com/v2/mcp"
    }
  }
}
```

**Trade-offs and caveats:** Media must live in a Descript Drive, and each OAuth session scopes to a single Drive (switching Drives requires signing out and reconnecting). Do not install both Descript's plugin and a duplicate custom server entry in the same client. Free accounts work for testing; production media-hour and AI-credit budgets require paid plans (for example, $24/user/month as of December 2026 on [Descript's pricing page](https://www.descript.com/pricing)).

### Shotstack MCP: best for JSON cloud timelines with human preview

[Shotstack MCP](https://shotstack.io/docs/guide/agents/mcp-server/) (`https://mcp.shotstack.io/`, official Streamable HTTP + OAuth or `x-api-key` header) lets Claude or Cursor compose multi-track Edit JSON timelines, render reusable `{{PLACEHOLDER}}` templates at scale, and mount an interactive `studio` preview canvas inside chat so a human can inspect timing before spending render minutes. It also includes `quote_generation` for pre-flight credit quotes when combining cloud rendering with built-in AI asset generation.

```bash
# Claude Code (OAuth; add --header "x-api-key: YOUR_KEY" for headless CI)
claude mcp add --transport http shotstack https://mcp.shotstack.io
```

```json
{
  "mcpServers": {
    "shotstack": {
      "url": "https://mcp.shotstack.io/"
    }
  }
}
```

**Trade-offs and caveats:** Every input clip or audio asset must be reachable via a public HTTPS URL (no local disk paths), and agents should call `get_shotstack_guide` before constructing Edit JSON so track z-ordering is right. [Shotstack pricing](https://shotstack.io/pricing/) starts with 10 free credits and pay-as-you-go bundles from $10 for 50 render minutes as of December 2026.

### Specialist cloud MCPs worth pairing

- **[Creatomate MCP](https://creatomate.com/docs/fundamentals/getting-started/mcp-integration)** (`https://api.creatomate.com/mcp`, Streamable HTTP + OAuth or Bearer key): Clean 8-tool template-and-render server (`get_guide`, `create_template`, `update_template`, `create_render`, etc.). Includes 50 free credits and paid plans from $45/month as of December 2026 ([Creatomate pricing](https://creatomate.com/pricing)); ask your agent for free dry runs or half-scale test renders (quarter credit cost) while iterating.
- **[Mux MCP](https://www.mux.com/docs/integrations/mcp-server)** (`https://mcp.mux.com`, Streamable HTTP + OAuth): Built around a 2-tool **Code Mode** (`search_docs` + sandboxed TypeScript execution over `@mux/ts`), keeping token overhead minimal. Ideal for video hosting, encoding, subtitle tracks, streaming analytics, and Mux Robots chaptering/summarization (free tier includes 100k monthly delivery minutes as of December 2026 on [Mux pricing](https://www.mux.com/pricing)) — not a cut/timeline editor.
- **[Cloudinary Video MCP](https://cloudinary.com/documentation/cloudinary_llm_mcp)** (`https://video.mcp.cloudinary.com/mcp`, Streamable HTTP + OAuth2): Covers node-based Video Canvas transformations, automated chapters/transcripts, RTMP live streams, and beta image-to-video on Cloudinary's free 25-credit/month tier as of December 2026 ([Cloudinary pricing](https://cloudinary.com/pricing)).
- **[TwelveLabs Jockey MCP](https://docs.twelvelabs.io/v1.3/agents/get-started/start-with-jockey)** (official Claude Connector & ChatGPT integration): Semantic video search and moment retrieval — ask for specific visual or spoken moments across hours of footage to get exact timestamps, then pass those timestamps to `ffmpeg-skill`, `Concat`, or `davinci-resolve-mcp` to cut.

## Generative video, remixing, and audio post MCP servers

One clear trend in 2026 is that official media vendors deprecated and archived local `stdio` wrapper repositories in favor of hosted **Streamable HTTP + OAuth** remotes. That removes API key leakage from config files, though every hosted server still requires either public HTTPS asset URLs or a dedicated upload step.

### fal MCP: curated multi-model video generation and AI post over OAuth

[fal MCP](https://fal.ai/mcp) (documented at [fal's MCP setup docs](https://fal.ai/docs/documentation/setting-up/mcp)) connects Claude Code, Claude Desktop, and Cursor to [fal](/tools/fal)'s 1,000+ model catalog through a single hosted **Streamable HTTP + browser OAuth** endpoint: `https://mcp.fal.ai/mcp-relay`. (Do not confuse it with fal's read-only documentation endpoint at `https://fal.ai/docs/mcp` or its separate Platform MCP for serverless debugging.)

Across its 11 documented tools, fal MCP covers the full discover-price-submit-poll loop cleanly:
- **Discovery & cost check:** `search_models`, `recommend_model`, `get_model_schema`, `get_pricing` (returns exact rates for up to 50 endpoints before you spend credits), and `search_docs`.
- **Execution & media ingest:** `run_model` (45-second bounded wait, supporting `expiration_seconds` and `store_payload: false`), `submit_job` / `check_job` / `get_job_result` / `cancel_job` (recommended for longer video renders, supporting up to 8 parallel chained jobs subject to account concurrency limits that start at 2 on new accounts), and `upload_file` (signed client PUT uploads from 1 byte up to 90 MB, public HTTPS URLs, or base64 under 1 MB).

For video editing workflows, fal MCP lets one connection cover image-to-video and text-to-video generation (including FLUX 3.1 and FLUX 3 Max, MiniMax H3 Max, Seedance 2.5, Kling 4.0, Veo 3.1, and HappyWan), frame and keyframe image editing, AI video upscaling (such as Topaz), background cutouts, and TTS voiceovers — all billed at standard pay-as-you-go [fal pricing](https://fal.ai/pricing) with zero MCP surcharge and central Personal vs. Team billing switching in the fal dashboard. For end-to-end prompt patterns and client setup, see our dedicated walkthrough on [how to generate AI videos with MCP](/guides/mcp/how-to-generate-ai-videos-with-mcp).

```bash
# One-command installer for Claude Code, Cursor, Codex CLI, and other local agents
curl -fsSL https://fal.ai/mcp/install.sh | bash

# Or register manually in Claude Code, then run /mcp -> fal -> Authenticate
claude mcp add --transport http --scope user fal https://mcp.fal.ai/mcp-relay
```

```json
{
  "mcpServers": {
    "fal": {
      "url": "https://mcp.fal.ai/mcp-relay"
    }
  }
}
```

*(Cursor users can also install the official fal plugin from the Cursor Marketplace, which bundles fal's prompting and model-selection skills alongside the MCP server.)*

**Trade-offs and caveats:** fal MCP is not a deterministic timeline cutter — pair it with `ffmpeg-skill`, `Concat`, or an NLE MCP to assemble multi-shot sequences from local media. Its `upload_file` signed PUT path caps local uploads at **90 MB** per file, and while `get_pricing` lets your agent quote costs up front, enforcing a human approval step before spending credits is prompt-based rather than a hard server-side lock.

### ElevenCreative MCP: essential audio post, dubbing, and Flow graphs

[ElevenCreative MCP](https://elevenlabs.io/docs/eleven-creative/mcp) (`https://api.elevenlabs.io/v1/mcp-creative`, official hosted Streamable HTTP + OAuth with optional EU/IN/SG data residency endpoints) replaces the older local `elevenlabs/elevenlabs-mcp` Python repository, which [ElevenLabs](/tools/elevenlabs) archived in August 2026. It exposes 35+ creative tools covering dual-take voiceover synthesis (`creative_generate_speech`), 99-language transcription with speaker labels, custom voice design, sound effects, music, voice-preserving dubbing, lip-sync, and 18 graph tools that build editable Flows you can refine in ElevenCreative Studio.

```bash
# Claude Code
claude mcp add --transport http --scope user elevencreative https://api.elevenlabs.io/v1/mcp-creative
```

**Trade-offs and caveats:** Watch two documented gotchas as of December 2026: (1) adding ElevenLabs from the one-click Claude Connector Directory connects a restricted endpoint that **strips image, video, and music generation** — add `https://api.elevenlabs.io/v1/mcp-creative` as a custom connector instead; (2) do not connect both `mcp-creative` and the broader `/v1/mcp` Voice Agents endpoint in the same session, or every creative tool duplicates in context.

### Higgsfield MCP: cinematic remakes and structured ad workflows

[Higgsfield MCP](https://higgsfield.ai/mcp) (`https://mcp.higgsfield.ai/mcp`, official Streamable HTTP + OAuth 2.0 PKCE) is tuned for high-production commercial and social video edits on [Higgsfield](/tools/higgsfield): **Genjutsu** video-to-video remakes (swapping characters, locations, or products while preserving source camera motion and timing), `/editing-room` shot editing, `/sfx`, `/color-grading`, `/Shot-Cleanup`, and multi-scene `/short-drama` workflows across Seedance 2.5 and Kling 3.0.

```bash
claude mcp add --transport http higgsfield https://mcp.higgsfield.ai/mcp
```

**Trade-offs and caveats:** Web-only "unlimited" subscription access on `higgsfield.ai` **does not apply over MCP** — every MCP job deducts subscription credits (for example, Higgsfield's MCP docs illustrate roughly 75 credits for a 480p draft versus 400 credits for a 1080p render as of December 2026 on [Higgsfield's pricing](https://higgsfield.ai/pricing)). We cover its paid-ad automation workflow in detail in our [Claude + Higgsfield video ad guide](/guides/marketing/automate-ai-video-ads-with-claude).

### Runway MCP, HeyGen MCP, and Replicate MCP

- **[Runway MCP](https://runway.com/mcp)** (`https://mcp.runwayml.com/mcp`, Streamable HTTP + OAuth): Official replacement for Runway's archived September 2026 local repo. Handles chat-driven media generation and **Aleph 2.0** video-to-video editing (shown at 28 credits/second on [Runway Dev](https://dev.runwayml.com/agents) as of December 2026; free accounts start with 125 one-time credits on [Runway pricing](https://runwayml.com/pricing)). Keep it separate from [Runway Dev MCP](https://docs.dev.runwayml.com/guides/mcp/) (`claude mcp add --transport http --scope user runway-dev-mcp https://dev.runwayml.com/mcp/claude`, or `/mcp` in Cursor), which helps coding agents integrate [Runway](/tools/runway)'s SDK rather than acting as a creative studio.
- **[HeyGen MCP](https://developers.heygen.com/docs/mcp)** (`claude mcp add --transport http -s user heygen https://mcp.heygen.com/mcp/v1/`, Streamable HTTP + OAuth): Strongest pick for presenter-led and localized video edits on [HeyGen](/tools/heygen) — 40+ tools spanning Avatar IV (transitioning to Avatar 6 in January 2027), Video Agent scene edit plans, `create_lipsync` audio replacement, multi-language voice-cloned translation, `create_ai_clipping` highlight extraction from spoken dialogue, and 100-item batch jobs (free tier gives 3 watermarked 1-minute videos/month as of December 2026 on [HeyGen pricing](https://www.heygen.com/pricing)).
- **[Replicate MCP](https://mcp.replicate.com/)** (`claude mcp add replicate https://mcp.replicate.com/sse --transport sse --scope user`, or local `npx -y replicate-mcp` with `REPLICATE_API_TOKEN`): Exposes [Replicate](/tools/replicate)'s full prediction API across thousands of open-weight video, frame-interpolation, and restoration models, plus an experimental 2-tool Code Mode (as of December 2026) to cut schema bloat. Caveats: its remote endpoint still uses legacy SSE (requiring `mcp-remote` in Cursor's documented remote config) and API token authentication rather than pure zero-key OAuth.

## Popular video tools that do NOT use an editing MCP

Before hunting for connectors that do not exist — or installing abandoned repos from 2025 tutorials — note these verified December 2026 boundaries:

- **Remotion:** [Remotion's official MCP](https://www.remotion.dev/docs/license/mcp) (`https://remotion.dev/mcp`) manages **only** Company Licenses, team seats, and billing. Remotion explicitly instructs Claude Code and Cursor users to create programmatic React videos with its **Agent Skills** directly against local code rather than through MCP.
- **HeyGen HyperFrames:** [HyperFrames](https://github.com/heygen-com/hyperframes) (~101.5k GitHub stars, Apache-2.0) renders deterministic HTML/CSS/JS compositions to MP4 locally, and intentionally targets coding agents through **Agent Skills + local CLI** rather than an official MCP server.
- **VideoDB:** `docs.videodb.io/mcp` is a documentation-only search MCP; VideoDB migrated its server-side ingest/edit agent tooling to [VideoDB Skills](https://github.com/video-db/skills).
- **[Luma AI](/tools/luma):** The official [lumalabs/luma-api-mcp](https://github.com/lumalabs/luma-api-mcp) repo has not received a commit since April 2025 — use multi-model gateways like fal MCP or Replicate MCP instead if you want current video models over MCP.
- **ByteDance CapCut and Apple Final Cut Pro:** Neither ships an official MCP server as of December 2026. Use **Concat** for a CapCut-like open-source local timeline with native MCP.
- **Archived local wrappers:** Skip `elevenlabs/elevenlabs-mcp` (archived August 2026) and `runwayml/runway-api-mcp-server` (archived September 2026) — both vendors replaced them with hosted OAuth MCP endpoints.

## Recommended two-server stacks and context hygiene

Because local cutters and cloud generators solve opposite halves of the pipeline, the cleanest production setups in Claude Code or Cursor pair two or three focused servers in project-scoped `.mcp.json` / `.cursor/mcp.json` (see [Adding MCP Servers to Claude Code](/guides/mcp/claude-code-mcp-setup) for scopes and approvals):

| Team / workflow | Recommended MCP pairing | Why it works |
| --- | --- | --- |
| **Indie developer / social clips** | `ffmpeg-skill` (5–6 core tools) + `fal` (or `higgsfield`) + `elevencreative` | Generate B-roll and voiceovers in the cloud, download locally, cut/caption/normalize locally at zero render cost. |
| **Visual desktop editing ($0 software)** | `concat` + `fal` (or `runway` / `replicate`) | Generate or restyle shots in the cloud, then build editable multi-track timelines, keyframes, and 4K exports locally in Concat. |
| **Pro post-production studio** | `descript` + `davinci-resolve-mcp` (or `premiere-pro`) + `fal` (or `runway`) | Do transcript rough cuts in Descript, `export_timeline` into Resolve Studio or Premiere, and fill missing shots or upscales via fal or Runway. |
| **Automated SaaS / marketing video** | `shotstack` (or `creatomate`) + `fal` (or `heygen`) + `mux` | Generate dynamic assets or presenter clips in the cloud, assemble templated edits in Shotstack/Creatomate, and host/analyze delivery with Mux's 2-tool Code Mode. |

Keep three operational guardrails in place once connected:

1. **Cap schema token overhead.** As our [MCP Server Token Overhead Benchmark](/guides/mcp/mcp-server-token-overhead-benchmark) shows, bloated tool catalogs tax every turn. Prefer env-filtered tool lists (`FFMPEG_SKILL_MCP_TOOLS`), compound mode (`davinci-resolve-mcp`), progressive discovery (`Adobe_Premiere_Pro_MCP`), or 2-tool Code Mode (`Mux`, `Replicate`), and keep active servers to 3–6 per project (see [The Best MCP Servers in 2026](/guides/mcp/best-mcp-servers-2026)).
2. **Isolate local disk access.** Set `FFMPEG_SKILL_ROOTS` or `CONCAT_MCP_ROOTS` to a dedicated working directory so a bad argument never overwrites camera originals.
3. **Require pre-run cost checks.** In your `CLAUDE.md` or Cursor rules, require the agent to run `get_pricing` (fal) or `quote_generation` (Shotstack) and print an estimated total before calling `submit_job` or batch renders, and ask for low-res/half-scale test runs before 1080p/4K finishes. For multi-shot budgeting across providers, pair vendor quotes with [FramesField's video project cost calculator](https://framesfield.com/tools/video-cost-calculator) or expose cross-vendor pricing and licensing checks directly to your agent via [FramesField MCP](https://framesfield.com/developers).
