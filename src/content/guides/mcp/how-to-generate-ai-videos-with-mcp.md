---
title: "How to Generate AI Videos with MCP Using fal, Claude, ChatGPT & Cursor (2027)"
seoTitle: "How to Generate AI Videos with MCP: fal, Claude & ChatGPT (2027)"
description: "Make AI videos inside Claude, ChatGPT or Cursor with fal MCP in 2027: 3-step quick start, seven video workflows with prompts, and verified model prices."
seoDescription: "Make AI videos in Claude, ChatGPT or Cursor with fal MCP in 2027: 3-step quick start, 7 workflows with prompts, and prices for Seedance 2.5, FLUX 3.1 & Kling."
author: "Imtiaz Rayhan"
date: "2026-12-13"
updated: "2026-12-31"
reviewed: "2026-12-31"
color: "green"
depth: cornerstone
topics: ["mcp", "multimodal-ai", "workflow-prompting"]
audience: ["developers", "ai-engineers", "designers", "marketers"]
tags: ["mcp", "ai-video", "fal", "claude-code", "cursor", "workflows", "prompts"]
featured: false
keywords: ["how to generate ai videos with mcp", "generate ai video mcp 2027", "fal mcp video generation", "mcp ai video workflow", "claude video generation mcp", "cursor fal mcp", "submit_job fal mcp", "ai video prompts mcp", "seedance 2.5 mcp", "chatgpt video generation mcp"]
summary: "Updated Dec 31, 2026 for 2027: To make AI videos inside Claude, ChatGPT, Cursor, or Codex, connect fal MCP, sign in via OAuth, and describe the shot you want. One connection reaches 1,000+ models—including Seedance 2.5/2.6, FLUX 3.1, Meta Muse Video 2, Kling 4.0, and MiniMax H3—with a three-step quick start, seven prompt workflows, and verified pricing."
keyTakeaways:
  - "You can make a video by chatting. Connect fal MCP to Claude, ChatGPT, Cursor or Codex, sign in through your browser, and describe the shot in plain language. You don't need to write code."
  - "One connection covers the whole production: video, images, music, voiceover and sound effects. This guide has prompts for launch videos, commercials, explainers, UGC, music videos, animation and short films."
  - "Connecting is free, and you pay for what you generate. As of December 2026, a 5-second 1080p clip lists from about $0.40 with MiniMax H3 Max Turbo to about $5.80 with Seedance 2.5."
  - "Match the model to the job: Seedance 2.5 for scenes that must stay consistent across many references, FLUX 3 Max for cinematic and product shots, MiniMax H3 Max for people and faces, and Kling 4.0 for longer image-led shots."
  - "Ask for the price before every render. If a job seems stuck, ask your assistant to check it instead of starting again, because a second request is a second charge."
  - "Download finished videos soon. fal's links are public by default and can expire after 7 days."
howtoSteps:
  - name: "Connect fal to your AI app"
    text: "In Claude, add a custom connector named fal with the URL https://mcp.fal.ai/mcp-relay. In ChatGPT, install the fal plugin. Then sign in to fal in your browser."
  - name: "Ask for the price"
    text: "Describe the video you want and ask your assistant to show the model and cost before it generates anything."
  - name: "Approve the render and download it"
    text: "Say yes, wait for the finished clip, then download it before the link expires."
faq:
  - q: "What is the best MCP server for AI video generation?"
    a: "It depends on how you work, but fal MCP is a strong first choice if you want one connection to many models. It reaches Seedance, Kling, FLUX, MiniMax and Veo, plus image, music, voice and sound models, on pay-as-you-go pricing. If you already pay for Higgsfield or Runway credits and like their tools, their own MCP servers may suit you better."
  - q: "How do I generate AI videos with Claude?"
    a: "Open Customize, then Connectors, and add a custom connector named fal with the URL https://mcp.fal.ai/mcp-relay. Sign in to fal, start a new chat, and turn on fal from the + menu. Then describe your video and ask for the price first. On Team and Enterprise plans, a workspace owner may need to add the connector."
  - q: "How do I generate AI videos with ChatGPT using MCP?"
    a: "Install the fal plugin at chatgpt.com/plugins/fal, connect your fal account, then type @fal in a new chat and describe the video. Use the plugin rather than a custom MCP app if you are on ChatGPT Pro: as of December 2026, fal's docs say Pro custom apps are read-only and cannot run generations."
  - q: "Can I generate videos with MCP without coding?"
    a: "Yes. In Claude and ChatGPT you connect fal through the app's settings and type what you want. You don't need an API key either, because you sign in through your browser. Code only helps with the last steps, such as joining many clips automatically, and any video editor can do that by hand."
  - q: "How do I use Seedance 2.5 through MCP?"
    a: "Connect fal MCP, then name the model in your prompt, for example: use Seedance 2.5 on fal to turn these product photos into a 5-second shot. It makes 4 to 30 second clips with sound and accepts up to 50 reference files. As of December 21, 2026, it costs about $0.47 per second at 720p and $1.16 at 1080p. Seedance 2.5 Flash costs about $0.30 per second at 720p."
  - q: "Which AI video generation models are available through fal MCP?"
    a: "The catalog includes Seedance 2.5 and 2.6, Kling 4.0, FLUX 3 Max and FLUX 3.1 Video, Meta Muse Video 2, MiniMax H3 Max, Veo 3.1, Happy Wan, LTX 2.5, PixVerse, HeyGen Avatar 6, and MAGI-2. fal lists 1,000+ models in total across video, image, audio, speech, and 3D—ask your assistant to run search_models for the live roster."
  - q: "Can I generate a complete commercial using an MCP server?"
    a: "You can make every part of one: shots, voiceover, music and sound effects. For the final cut, join the clips and add your logo, legal text and captions in a video editor, or have a coding agent do it with FFmpeg. AI models still get small text and logos wrong, so add those afterward."
  - q: "Is fal MCP free to use?"
    a: "Connecting is free, and fal adds no MCP fee. You pay fal's standard price for each generation. As of December 2026, that runs from $0.04 per second for 768p MiniMax H3 Max Turbo to $0.29 per second for 1080p FLUX 3 Max, and about $1.16 for 1080p Seedance 2.5. Waiting in the queue and server errors aren't billed, but a request rejected after processing starts can be."
  - q: "Why should I use submit_job instead of run_model for AI video generation?"
    a: "run_model waits up to 45 seconds by default before returning a processing payload, and longer or higher-resolution renders can run well past that window. Starting with submit_job returns a request_id and status_url immediately so your assistant can poll with check_job and collect the finished video with get_job_result without risking a client timeout and accidental duplicate billing."
  - q: "Can I use videos generated via fal MCP commercially?"
    a: "Licensing on fal is per model rather than blanket: models carrying the Commercial use badge (license_type: commercial) allow commercial use, while Research only models do not. Every endpoint recommended in this guide was verified active and commercial as of December 2026. Under fal's Terms of Service (updated September 8, 2026), you retain ownership of your inputs, outputs are treated as confidential, fal disclaims uniqueness/non-infringement warranties, and Section 14 bars training competing AI models on third-party outputs."
  - q: "How long do generated video URLs stay live on fal?"
    a: "Generated media URLs on v3b.fal.media are publicly accessible by default and retained for at least 7 days, after which expired files are permanently deleted and unrecoverable. Always download finished clips to local storage or your own bucket promptly, and for tighter retention set both on submit_job: expiration_seconds controls the media files, and store_payload: false keeps the request out of fal's 90-day history."
sources:
  - title: "fal MCP Product Page & FAQ"
    url: "https://fal.ai/mcp"
    publisher: "fal"
  - title: "fal MCP Server Documentation"
    url: "https://fal.ai/docs/documentation/setting-up/mcp"
    publisher: "fal"
  - title: "fal MCP Setup for Claude"
    url: "https://fal.ai/docs/documentation/setting-up/mcp/claude"
    publisher: "fal"
  - title: "Seedance 2.5 Reference-to-Video on fal"
    url: "https://fal.ai/models/bytedance/seedance-2.5/reference-to-video"
    publisher: "fal"
  - title: "fal MCP Setup for Claude Code"
    url: "https://fal.ai/docs/documentation/setting-up/mcp/claude-code"
    publisher: "fal"
  - title: "fal MCP Setup for Cursor"
    url: "https://fal.ai/docs/documentation/setting-up/mcp/cursor"
    publisher: "fal"
  - title: "fal MCP Setup for ChatGPT"
    url: "https://fal.ai/docs/documentation/setting-up/mcp/chatgpt"
    publisher: "fal"
  - title: "fal Model APIs Pricing"
    url: "https://fal.ai/docs/documentation/model-apis/pricing"
    publisher: "fal"
  - title: "fal Media Expiration and Data Retention"
    url: "https://fal.ai/docs/documentation/model-apis/media-expiration"
    publisher: "fal"
  - title: "fal Model APIs FAQ"
    url: "https://fal.ai/docs/documentation/model-apis/faq"
    publisher: "fal"
  - title: "fal Terms of Service"
    url: "https://fal.ai/legal/terms-of-service"
    publisher: "fal"
  - title: "fal Serverless Overview"
    url: "https://fal.ai/serverless"
    publisher: "fal"
related: ["guide:best-mcp-servers-for-video-editing", "guide:best-ai-video-generators-2026", "guide:claude-code-mcp-setup", "guide:best-mcp-servers-2026", "guide:automate-ai-video-ads-with-claude", "tool:fal", "tool:claude-code", "tool:cursor", "tool:elevenlabs", "glossary:model-context-protocol", "glossary:text-to-video"]
---

You can make a finished AI video without leaving the chat app you already use. Connect [fal MCP](https://fal.ai/mcp) to Claude, ChatGPT, [Cursor](/tools/cursor) or Codex, describe the shot you want, and your assistant picks a model, tells you the price, and returns the video.

It works well as a starting point because one connection covers the whole job. fal gives you 1,000+ models for video, images, music, voiceover and sound effects, so a product launch video or a short film doesn't need five separate accounts.

**[Connect fal MCP](https://fal.ai/mcp)** to follow along. Connecting is free, and you pay only for what you generate.

This guide starts with a three-step quick start, then gives you prompts for seven kinds of video. Each one has a simple prompt to copy and an advanced version for more control. Model names, settings and prices were checked on fal's live pages on **December 21, 2026**. We didn't render these seven videos for this article, so treat the prompts as starting points and preview at a low resolution first.

## Quick Start: Make Your First AI Video in Three Steps

**1. Connect fal to your AI app.**

- **Claude:** open **Customize → Connectors → Add → Add custom connector**. Name it `fal`, paste `https://mcp.fal.ai/mcp-relay`, and select **Continue**. On the next screen select **Continue**, then **Sign in now → Register automatically → Add**, and finish signing in. In a new chat, turn on **fal** from the **+** menu.
- **ChatGPT:** open the [fal plugin](https://chatgpt.com/plugins/fal), select **Install plugin**, and connect your fal account. Type `@fal` in a new chat.

**2. Add a small balance and ask for a price.** Generations use fal credits, so start with a modest amount. Then paste this:

```text
Use fal to make a 5-second widescreen video of a paper boat floating down a rainy
city street at dusk, with natural sound. Use MiniMax H3 Max at 768p.
Show me the price and wait for my OK before you generate it.
```

At the December 21 list price of $0.08 per second, that clip should come to about $0.40.

**3. Approve it, then download the video.** Reply "go ahead". Your assistant sends the job, checks on it, and gives you a link to the finished file. Save it to your computer, because fal's links can expire after 7 days.

If your assistant says it can't find fal, start a new chat and check that fal is turned on. If a render seems slow, ask "check on that job" rather than sending the prompt again, so you don't pay twice.

## What Is an MCP for AI Video Generation?

[Model Context Protocol](/glossary/model-context-protocol) (MCP) is a standard way to give an AI assistant extra tools. A video generation MCP server lets the assistant search for video models, check their prices, send your images or audio, start a render and bring back the result.

Without one, an assistant can only write you a prompt to paste somewhere else. With one, it can make the video.

## Why Use fal MCP for AI Video Generation?

- **You can compare models in one place.** Seedance, Kling, FLUX, MiniMax, Veo and PixVerse all run through the same connection. If one model gets a hand or a logo wrong, ask for the same shot from another.
- **It covers more than video.** You can make the reference image, the shot, the voiceover, the music and the sound effects in one conversation.
- **You pay per generation.** There's no charge for the MCP server itself, and you can ask for a price before each run.
- **You don't need code or an API key.** You sign in through your browser and type what you want.
- **It works where you already are.** The same server connects to Claude, ChatGPT, Cursor, Codex and other apps that support MCP sign-in.

fal MCP isn't a video editor. To trim, reorder and caption clips, use a normal editor or one of the [video editing MCP servers](/guides/mcp/best-mcp-servers-for-video-editing). If you already pay for credits on Higgsfield or Runway, check their MCP servers before you add another account.

**[Get started with fal MCP](https://fal.ai/mcp)**

## Best Video Models to Use Through fal MCP

You can leave the choice to your assistant, but naming a model gives you a more predictable result and price. These are list prices for finished video on December 21, 2026:

| Model | Use it for | Clip length | List price per second |
| --- | --- | --- | --- |
| [Seedance 2.5](https://fal.ai/models/bytedance/seedance-2.5/reference-to-video) | Commercials, launch videos and short films that need the same people, products or places across shots (up to 50 references) | 4–30 s | About $0.47 at 720p, $1.16 at 1080p |
| [Seedance 2.5 Flash](https://fal.ai/models/bytedance/seedance-2.5/flash/image-to-video) | Lower-cost Seedance shots | 4–30 s | About $0.13 at 480p, $0.30 at 720p |
| [FLUX 3 Max](https://fal.ai/models/blackforestlabs/flux-3-max/keyframes-to-video) | Cinematic product shots and animation with planned keyframes | 5–20 s | $0.17 at 720p, $0.29 at 1080p |
| [FLUX 3.1](https://fal.ai/models/blackforestlabs/flux-3.1/reference-to-video) | Shots built from up to 8 reference files (up to 4K) | 5–20 s | $0.13 at 720p, $0.23 at 1080p |
| [Meta Muse Video 2](https://fal.ai/models/meta/muse-video-2/video-to-video) | High-volume 720p edits and multi-ref shots (up to 20 img / 5 vid / 5 audio refs) | 4–30 s | $0.08/s (input + output on V2V) |
| [Kling 4.0](https://fal.ai/models/kling/v4/image-to-video) | Longer shots from a starting image | 3–30 s | $0.157 at 720p, $0.235 at 1080p |
| [MiniMax H3 Max](https://fal.ai/models/minimax/h3-max/text-to-video) | People, faces and creator-style clips | Up to 15 s | $0.08 at 768p, $0.16 at 1080p |
| [MiniMax H3 Max Turbo](https://fal.ai/models/minimax/h3-max-turbo/image-to-video) | Low-cost drafts and B-roll | Up to 15 s | $0.04 at 768p, $0.08 at 1080p |
| [MAGI-2](https://fal.ai/models/sand-ai/magi-2/reference-to-video) | Multi-shot stories on a budget | 4–30 s | $0.10 at 1080p |
| [HeyGen Avatar 6](https://fal.ai/models/heygen/avatar-6/image-to-video) | Talking presenters from a photo and audio | Follows your audio | $0.10 at 1080p |
| [VibeMV](https://fal.ai/models/pixverse/music-video/vibemv) | A full music video from a song | 10 s to 6 min | $0.06 at 720p, $0.09 at 1080p |

Price matters more than it looks, because you'll rarely keep the first take. Say a 15-second commercial needs three takes of each shot: that's 45 seconds of video, or about $10 with FLUX 3.1 at 1080p and about $52 with Seedance 2.5. Work out the shot on a cheaper model or resolution, then render the keeper.

fal also added [Seedance 2.6](https://fal.ai/models/bytedance/seedance-2.6/reference-to-video) on December 18, 2026. It has no draft mode, so the draft tips below apply to 2.5.

## How to Set Up an MCP for Video Generation

The quick start covers Claude and ChatGPT. Use this section for Cursor, Claude Code, Codex and other clients, or if you need the full details. Every client connects to the same address, `https://mcp.fal.ai/mcp-relay`, and signs in through your browser.

> [!WARNING]
> **Upgrading from an older fal MCP setup?** Per fal's official FAQ, legacy configs that pass a fal API key in an `Authorization` header now fail with **HTTP `401`** on OAuth clients. Remove the old entry, re-add `https://mcp.fal.ai/mcp-relay` with no header, and complete browser sign-in. (Only non-OAuth MCP clients fall back to `Authorization: Key <key_id>:<key_secret>` on the same URL.)

### One-command installer for local coding agents (macOS & Linux)

If you use [Claude Code](/tools/claude-code), Cursor, Codex CLI, VS Code, Gemini CLI, Grok Build, Devin Desktop, or opencode, fal's installer configures detected agents safely without touching JSONC files that contain comments or writing API keys to disk:

```bash
curl -fsSL https://fal.ai/mcp/install.sh | bash
```

On Windows, run `irm https://fal.ai/mcp/install.ps1 | iex` in PowerShell instead.

Then open each agent and complete the one-time browser OAuth sign-in.

### Manual setup by client

- **Claude Code** ([fal Claude Code MCP docs](https://fal.ai/docs/documentation/setting-up/mcp/claude-code)):
  ```bash
  claude mcp add --transport http --scope user fal https://mcp.fal.ai/mcp-relay
  ```
  Swap `--scope project` to commit the server to `.mcp.json` for a shared repository. Start Claude Code, run `/mcp`, select `fal`, and choose **Authenticate**.
- **Claude Web & Claude Desktop** ([fal Claude setup](https://fal.ai/docs/documentation/setting-up/mcp/claude)): Open **Customize → Connectors → Add → Add custom connector**, name it `fal`, enter `https://mcp.fal.ai/mcp-relay`, and select **Continue**. Review the OAuth settings, select **Continue**, then choose **Sign in now → Register automatically → Add**, and enable `fal` from the **+** Connectors menu in a new chat. *(On Team or Enterprise, ask your workspace owner to add it under Organization settings. Enterprise members with connector-management permission can add it too.)*
- **Cursor** ([fal Cursor MCP docs](https://fal.ai/docs/documentation/setting-up/mcp/cursor)): Install the official **fal plugin** from the Cursor Marketplace (bundles MCP + model-selection/prompting skills), or add this block to `~/.cursor/mcp.json` (or project `.cursor/mcp.json`) and authorize in **Customize**:
  ```json
  {
    "mcpServers": {
      "fal": {
        "url": "https://mcp.fal.ai/mcp-relay"
      }
    }
  }
  ```
- **ChatGPT & Codex CLI** ([fal ChatGPT MCP docs](https://fal.ai/docs/documentation/setting-up/mcp/chatgpt)): Install the official fal plugin (`chatgpt.com/plugins/fal`) and invoke `@fal` in chat. If you instead add a manual custom MCP app in ChatGPT Developer Mode, note fal's documented plan restriction as of December 2026: **Pro custom MCP apps are read-only** and cannot run generations — Business or Enterprise/Edu is required for write actions. On Codex CLI, run `codex mcp add fal --url https://mcp.fal.ai/mcp-relay && codex mcp login fal`.

### Verify the connection without spending credits

Before generating anything, confirm your billing workspace (OAuth defaults to your personal account; switch to a team workspace at `fal.ai/dashboard/ai-tools` under **Active MCP account** — the website's top-bar switcher does not change MCP billing) and send this read-only smoke test:

```text
Use fal to search for active image-to-video models and fetch the schema and pricing for blackforestlabs/flux-3.1/image-to-video. Do not submit a job yet.
```

If the reply includes a price, you're ready to generate. **[Open fal MCP](https://fal.ai/mcp)** if you still need to connect a client.

## How fal MCP Handles Video Jobs

You can skip this part if you use Claude or ChatGPT and your first video worked. It helps when you're writing longer prompts, uploading files, or running fal from a coding agent.

The official [fal MCP documentation](https://fal.ai/docs/documentation/setting-up/mcp) exposes **11 documented tools** at `https://mcp.fal.ai/mcp-relay` (fal's product page also names `estimate_cost`, and outputs save to your fal media library):

| Tool group | Tool names | What it does in a video workflow |
| --- | --- | --- |
| **Discovery & cost check** | `search_models`, `recommend_model`, `get_model_schema`, `get_pricing`, `search_docs` | Finds active endpoints, reads exact live input enums/defaults, and checks unit pricing for up to 50 comma-separated endpoint IDs before spending credits. |
| **Asset staging** | `upload_file` | Stages local images, audio, or clips up to **90 MB** via `prepare_upload: true` signed PUT URLs, ingests public HTTPS URLs, or uploads small base64 files (< 1 MB). |
| **Execution & queue control** | `run_model`, `submit_job`, `check_job`, `get_job_result`, `cancel_job` | Runs short jobs inline (`run_model` waits up to 45 seconds) or submits long video renders non-blocking (`submit_job`), polls status, fetches CDN URLs, or cancels queued runs. |

> [!IMPORTANT]
> **Do not confuse fal's three separate MCP servers (as of December 2026):**
> - **Model Generation MCP (used in this guide):** `https://mcp.fal.ai/mcp-relay` (Streamable HTTP + browser OAuth).
> - **Platform API MCP:** `https://api.fal.ai/v1/mcp/platform` (read-only serverless/account debugging; requires `Authorization: Key YOUR_FAL_KEY`).
> - **Documentation-only MCP:** `https://fal.ai/docs/mcp` (public docs search only; no account auth or generation).

Two details keep video runs smooth and avoid wasted credits:

1. **Always use `submit_job` for video.** `run_model` waits up to 45 seconds before returning a `processing` response, and longer or higher-resolution renders can run past that window. Start with `submit_job` → `check_job` (passing the returned `status_url` and respecting `poll_after_seconds`) → `get_job_result` (passing `response_url`). **Never resubmit on a client timeout** — calling `submit_job` or `run_model` again spawns a second billable render.
2. **Stage local files explicitly.** Because `https://mcp.fal.ai/mcp-relay` is a hosted remote server, it cannot read `/Users/.../shot.png` off your disk. Call `upload_file(prepare_upload: true, file_name, file_size)` for local files between 1 byte and 90 MB, have your coding agent execute a raw HTTP `PUT` to the returned `upload_url` (with no `Authorization` header and no redirects), and pass the returned `file_url` only after receiving a 2xx response.

## How to Generate a Launch Video with fal MCP

**Start with this prompt:**

```text
Use Seedance 2.5 on fal to make an 8-second widescreen launch video for our new wireless
keyboard. Start from this photo: [image link]. The camera moves in slowly while the keys
light up one row at a time, on a dark studio background. No text on screen.
Show me the price first.
```

Attach the photo if your app can share files with tools, or paste a public link. At list price, this 8-second clip costs about $3.80 at 720p or $9.30 at 1080p.

**Workflow pattern: keyframe-locked product UI and hardware reveal.**

Product launch videos fail when you rely on open-ended [text-to-video](/glossary/text-to-video) prompts — logos warp, bezels melt, and UI buttons morph mid-shot. Instead, anchor exact **start, intermediate, and end frames** using real product renders or screenshots staged via `upload_file`, so the video model only interpolates lighting, reflections, and camera motion between verified visuals.

**Models to use on fal (checked December 2026):**
- **Multi-beat morph (up to 10 pinned keyframes):** `blackforestlabs/flux-3-max/keyframes-to-video` (`keyframes: [{ image_url, frame_index }]`, 5–20s, native audio; **$0.17/s** 720p, **$0.29/s** 1080p, **$0.80/s** 4K) or `kling/v4/image-to-video` (`start_image_url`, up to 8 `middle_image_urls`, `end_image_url`, 3–30s; **$0.157/s** 720p, **$0.235/s** 1080p, **$0.549/s** 4K).
- **Seedance 2.5 start-to-end shot:** `bytedance/seedance-2.5/image-to-video` (`image_url` plus optional `end_image_url`, 4–30s, sound included; about **$0.47/s** 720p, **$1.16/s** 1080p), or `bytedance/seedance-2.5/flash/image-to-video` at about **$0.30/s** 720p.
- **Fast start-to-end reveal:** `fal-ai/veo3.1/fast/first-last-frame-to-video` (`first_frame_url` → `last_frame_url`, 4/6/8s; **$0.10/s** silent or **$0.15/s** with audio at 1080p).
- **Rigid hardware 360° orbit (geometry held rigid):** `minimax/h3-max/camera-controls` (freezes scene geometry while moving a keyframed 3D camera trajectory around one hero photo; **$0.08/s** 768p, **$0.16/s** 1080p).
- **UI/hardware sound polish:** `mirelo-ai/sfx2.0/video-to-video` (adds synchronized mechanical clicks and risers; **$0.015/s** per sample, so set `num_samples: 1`).

**Advanced prompt (Claude Code / Cursor):**

```text
We are making a 10-second 16:9 hardware launch reveal from ./assets/device-closed.png and ./assets/device-open.png.
1. Call upload_file with prepare_upload: true for both local PNGs and upload them via HTTP PUT.
2. Call get_model_schema and get_pricing for blackforestlabs/flux-3-max/keyframes-to-video and fal-ai/veo3.1/fast/first-last-frame-to-video.
3. Show me the exact cost for a 1080p 8s–10s render and wait for my approval.
4. Once approved, call submit_job (not run_model) for a slow studio dolly-in as the lid opens under crisp rim lighting, poll with check_job, and save the MP4 to ./renders/launch-reveal.mp4.
```

**Guardrail:** Do not run dense 10px SaaS tables or tiny app copy through diffusion. Animate hero hardware or macro product angles via fal MCP, then composite pixel-sharp screen recordings and vector titles locally in FFmpeg or an NLE (see our [video editing MCP servers guide](/guides/mcp/best-mcp-servers-for-video-editing)).

## How to Generate a Commercial with fal MCP

**Start with this prompt:**

```text
Use Seedance 2.5 on fal to make a 15-second commercial for our coffee tumbler, as three
5-second shots. Use these product photos so it looks the same every time: [image links].
Shot 1: coffee pouring in a sunny kitchen. Shot 2: the tumbler in a car cupholder.
Shot 3: the tumbler alone on a table, with empty space on the right for our logo.
Make low-cost drafts first and show me the price before each step.
```

Seedance 2.5 suits this job because it takes up to 50 reference files, which helps the product stay the same from shot to shot. Its drafts are 480p at about $0.22 per second. Finishing a draft in 1080p or 4K is billed on top, so finish only the shots you're keeping.

**Workflow pattern: reference-locked multi-angle brand spot + parallel fan-out + dedicated Foley and score.**

A 15- to 30-second commercial needs the **exact same bottle, shoe, or spokesperson across four camera angles**, consistent lighting, and intentional sound design rather than noisy default audio. The cleanest MCP workflow builds a 3-view visual reference bible first, fans out shots in parallel with `submit_job` (staying inside your fal concurrency quota — 2 concurrent runs on brand-new accounts, scaling automatically up to 40 based on 4-week paid invoice volume), and finishes with separate Foley and music layers.

**Models to use on fal (checked December 2026):**
- **Reference Bible (2K studio stills):** `blackforestlabs/flux-3.1/text-to-image` + `blackforestlabs/flux-3.1/edit-image` (up to 10 reference images; **$0.03** at 1K, **$0.06** at 2K).
- **Seedance 2.5 product and cast consistency:** `bytedance/seedance-2.5/reference-to-video` (up to 30 images, 10 videos and 10 audio files; 4–30s; about **$0.47/s** 720p, **$1.16/s** 1080p). Set `draft: true` for a 480p preview at about **$0.22/s**, then finish the takes you keep with `bytedance/seedance-2.5/draft/complete` within 14 days, billed on top at the full 1080p or 4K rate.
- **Reference-Locked Hero Shots:** `blackforestlabs/flux-3.1/reference-to-video` (up to 8 combined image/video/audio refs, refs not billed, 5–20s; **$0.13/s** 720p, **$0.23/s** 1080p, **$0.44/s** 4K) or `kling/v4/reference-to-video` (`elements` + `multi_prompt` shot list + optional 10-bit `hdr: true` at +$0.047/s 1080p; **$0.235/s** 1080p without video ref). For cheaper draft blocking, use `minimax/h3-max/reference-to-video` (**$0.08/s** 768p / **$0.16/s** 1080p, plus $0.02/1K reference tokens above 4,096 free).
- **Synchronized Foley & Commercial-Safe Score:** `mirelo-ai/sfx2.0/video-to-video` (`preserve_speech: true`, `num_samples: 1`, **$0.015/s** per sample) and `sonilo/v1.1/video-to-music` (frame-synced soundtrack, **$0.009/s**).

**Advanced prompt:**

```text
Build a 3-shot, 15-second 16:9 commercial for our matte-black insulated espresso tumbler using ./assets/tumbler-front.png and ./assets/tumbler-side.png.
1. Upload both product images via upload_file(prepare_upload: true).
2. Check get_pricing for blackforestlabs/flux-3.1/reference-to-video (1080p, 3 x 5s shots), mirelo-ai/sfx2.0/video-to-video, and sonilo/v1.1/video-to-music, and show the total before submitting.
3. After approval, submit all 3 shots via submit_job referencing both tumbler URLs:
   - Shot 1 (5s): macro morning kitchen pour, steam rising, warm side light.
   - Shot 2 (5s): medium shot, commuter sliding the tumbler into a car cupholder.
   - Shot 3 (5s): hero tabletop lock-off with condensation droplets and clean right-third negative space for an end-card logo.
4. Poll with check_job until all 3 complete, then run mirelo-ai/sfx2.0/video-to-video on Shot 1 for realistic pour audio.
```

## How to Generate an Explainer Video with fal MCP

**Start with this prompt:**

```text
Use fal to help me make a 40-second explainer about how two-factor login works.
First write a short script and turn it into a friendly voiceover.
Then make simple background clips that match each part, with no words in the picture.
Show me the total price before you generate anything.
```

**Workflow pattern: audio-first narration with word timestamps → clean controlled-motion B-roll → deterministic text overlays.**

Explainer videos break down when creators prompt video models first and squeeze voiceover in afterward — or ask diffusion models to spell bullet lists inside frames. Invert the order: generate the **voiceover first with timestamps**, let the timestamps dictate exact 5- to 8-second visual beats, render calm, text-free B-roll with locked camera movement, and overlay crisp titles and captions programmatically in post.

**Models to use on fal (checked December 2026):**
- **Step 1 — Audio-First Narration:**
  - `elevenlabs/tts/eleven-v4` (**$0.08 / 1,000 chars** — set `timestamps: true` to return speech timings; check whether you get word or character timings before you build captions).
  - `google/gemini-3.8-flash-tts` (ask for a live price, since its page gives no per-character rate — supports `style_instructions` and multi-speaker `turns` for conversational explainers).
  - `fal-ai/minimax/speech-2.8-hd` (**$0.10 / 1,000 chars** — supports `pronunciation_dict` for technical acronyms and brand names).
- **Step 2 — Text-Free Keyframes & Transparent Icons:** `blackforestlabs/flux-3.1/text-to-image` (**$0.03** at 1K) for clean editorial scenes, or `google/nano-banana-3` (`background: "transparent"`) for isolated overlay diagrams.
- **Step 3 — Low-Cost, Predictable-Motion B-Roll:** `minimax/h3-max-turbo/image-to-video` (**$0.04/s** 768p / **$0.08/s** 1080p) or `lightricks/ltx-2.5/image-to-video/fast` (**$0.09/s** 720p / **$0.13/s** 1080p — exposes an explicit `camera_motion` enum such as `dolly_in`, `static`, or `focus_shift` so backgrounds never drift erratically behind narration; set `generate_audio: false` so silent B-roll does not clash with voiceover).

**Advanced prompt:**

```text
Turn ./scripts/oauth-explainer.txt (95 words) into an audio-first explainer asset pack.
1. Call run_model on elevenlabs/tts/eleven-v4 with timestamps: true to generate the narration and inspect total runtime.
2. Break the returned timestamps into 6-second visual beats and write one text-free visual keyframe prompt per beat (no words, letters, or UI text inside the image).
3. Show pricing for blackforestlabs/flux-3.1/text-to-image (1K) + lightricks/ltx-2.5/image-to-video/fast (1080p, generate_audio: false, camera_motion: "dolly_in" or "static").
4. After my approval, generate the keyframes, animate each beat via submit_job, download the MP3 and MP4 beats locally, and generate an SRT caption file from the ElevenLabs timestamps for FFmpeg assembly.
```

## How to Generate a UGC Video with fal MCP

**Start with this prompt:**

```text
Use fal to make a 20-second vertical video of a friendly creator at their kitchen table,
talking to the camera about a meal-planning app. Here's what they say: [your script].
Make it look like a phone video, not a studio ad. Show me the price first.
```

Say it's an AI presenter when you publish. Don't pass off a generated person as a real customer.

**Workflow pattern: vertical 9:16 creator portrait → conversational TTS → talking-avatar lip-sync + V2V hook swapping.**

Generic text-to-video struggles with natural 30-second spoken-word delivery and consistent facial identity. Chaining a **9:16 portrait** with a **voice track** into a dedicated **lip-sync avatar** model gives you exact script adherence, natural pauses, and minutes-long runtimes — and adding video-to-video lip-sync lets you A/B test five opening hooks on a single filmed clip without reshooting.

**Models to use on fal (checked December 2026):**
- **9:16 Creator Base / Handheld B-Roll:** `fal.ai/mcp`'s own FAQ highlights **MiniMax H3 Max** for people, faces, and spokespeople (`minimax/h3-max/text-to-video` at **$0.08/s** 768p / **$0.16/s** 1080p in `aspect_ratio: "9:16"`), or generate a smartphone-lit 9:16 portrait via `blackforestlabs/flux-3.1/text-to-image` (**$0.03**).
- **Conversational Voice:** `elevenlabs/tts/eleven-v4` (**$0.08/1K chars**), `fal-ai/chatterbox/text-to-speech` (**$0.025/1K chars**, `exaggeration` control; pass your own consented `audio_url` instead of the default voice), or `fal-ai/minimax/voice-clone` (**$1.50/clone**) for a consenting founder's voice.
- **Photo + Audio → Talking Head:**
  - `heygen/avatar-6/turbo/image-to-video` (**$0.05/s** 1080p, **$0.0875/s** 2K) or `heygen/avatar-6/image-to-video` (**$0.10/s** 1080p — supports `motion_prompt` and `motion_expressiveness`).
  - `minimax/h3-max/lip-sync/image-to-video` (**$0.08/s** 768p, **$0.16/s** 1080p, 1.2× multiplier above 15s — supports **5 seconds up to 15 minutes** of continuous speech).
  - `bytedance/omnihuman/v2` (**$0.105/s** — expressive upper-body hand gestures and facial emotion).
- **V2V Hook A/B Testing (dub an existing filmed clip):** `fal-ai/sync-lipsync/v3` (**$8.00/min** ≈ $0.133/s, `sync_mode` options including `cut_off`, `remap`, and `silence`).

**Advanced prompt:**

```text
Create a 20-second 9:16 vertical UGC product testimonial from ./scripts/ugc-hook-a.txt.
1. Check get_model_schema and get_pricing for blackforestlabs/flux-3.1/text-to-image (9:16), fal-ai/chatterbox/text-to-speech, and heygen/avatar-6/image-to-video (1080p). Wait for approval.
2. Generate a natural window-lit 9:16 portrait of a creator in a home office (handheld framing, eye-level camera, zero studio gloss).
3. Render the spoken script with fal-ai/chatterbox/text-to-speech, using ./assets/voice-reference.mp3 (recorded with consent) as audio_url.
4. Pass both returned CDN URLs into submit_job on heygen/avatar-6/image-to-video with a subtle natural head-nod motion_prompt, poll with check_job, and download the finished MP4.
```

> [!NOTE]
> Get consent, ideally in writing, before uploading or cloning any real person's face or voice ([fal's Acceptable Use Policy](https://fal.ai/legal/acceptable-use-policy) bars using someone's likeness without their consent to impersonate them).

## How to Generate a Music Video with fal MCP

**Start with this prompt:**

```text
Use fal to turn this song into a music video: [audio link].
Make it dreamy and neon, widescreen, with cuts that follow the beat.
Try the first 30 seconds and show me the price before you make the whole thing.
```

**Workflow pattern: audio-driven beat-synced generation or performance video-to-video restyle.**

Music videos reverse the normal dependency graph: **the audio waveform drives motion and cuts**, rather than tacking audio onto silent clips. Depending on whether you start from a full song file or filmed performance footage, fal MCP supports three distinct pipelines:

**Models to use on fal (checked December 2026):**
- **Optional Track Generation (if not uploading your own MP3/WAV ≤90 MB via `upload_file`):** `minimax/music-3` (**$0.002/s**, 1–300s, `prompt` + `lyrics` — $0.12 for a 60s song), `elevenlabs/music/v2.5` (**$0.60/min**, rounded up per minute, `composition_plan` + `force_instrumental`), or `sonilo/v1.1/text-to-music` (**$0.0025/s**, commercial-use-safe).
- **Path A — Purpose-Built Full Music Video from Audio:** `pixverse/music-video/vibemv` (**$0.06/s** 720p, **$0.09/s** 1080p; **10s up to 6 minutes**) takes `audio_url`, optional artist `image_url` and `style_image_url`, 15 `music_style` genres, 16 visual presets (`Cinematic`, `Lo-fi`, `Dreamscape`, `Claymation`, `Voxel`, `Retro Game`, etc.), `lyrics`, and `lip_sync_switch: true`.
- **Path B — Beat-Synced Chorus/Verse Stems:** `lightricks/ltx-2.5/audio-to-video/fast` (**$0.13/s**) or `/pro` (**$0.17/s**) at 1080p renders video timed directly to an uploaded audio slice (2–20s on `/fast`, up to 10s on `/pro`); for singing close-ups on a still portrait, `minimax/h3-max/lip-sync/image-to-video` explicitly documents setting **`enable_transcription: false`** for singing/music tracks.
- **Path C — Performance Restyle & Choreography Transfer (V2V):** `kling/v4/video-to-video/edit` (`keep_audio: true`, **$0.094/s** 720p / **$0.141/s** 1080p per billable second — input + output duration, minimum 2× output), `lightricks/ltx-2.5/shot-edit` (propagates one restyled keyframe across a filmed take; **$0.12/s** ≤720p / **$0.17/s** 1080p), or `fal-ai/kling-video/v3/pro/motion-control` (**$0.168/s**, transfers filmed dance choreography onto a stylized character still).

**Advanced prompt (Path A, full track):**

```text
Upload ./audio/chorus-60s.mp3 and ./assets/artist-portrait.png via upload_file(prepare_upload: true).
Inspect get_model_schema and get_pricing for pixverse/music-video/vibemv at 1080p (60s) and confirm total cost with me.
Once approved, call submit_job with music_style matching synthwave, visual style "Dreamscape", our uploaded lyrics from ./audio/lyrics.txt, lip_sync_switch: true, and aspect_ratio: "16:9". Poll via check_job without resubmitting until completed.
```

## How to Generate an Animated Video with fal MCP

**Start with this prompt:**

```text
Use fal to make a 5-second clay animation of a small copper robot watering a plant
on a rainy windowsill. Make a picture of the robot first so I can approve the design,
then animate it. Show me the price first.
```

**Workflow pattern: style-locked keyframe sheets → explicit style-preset animation → cel-safe Gaia 2 upscaling.**

Prompting "2D anime" or "stop-motion clay" in raw text-to-video frequently drifts toward glossy 3D photorealism halfway through a clip. Consistent animation starts by locking the character design and shader in a turnaround sheet, animating between keyframes with explicit style controls, and upscaling with an animation-specific model so you do not inject photographic film grain over clean line art.

**Models to use on fal (checked December 2026):**
- **Stylized Character Sheet & Scene Keyframes:** `blackforestlabs/flux-3.1/text-to-image` + `blackforestlabs/flux-3.1/edit-image` (**$0.03** 1K / **$0.06** 2K, referencing the turnaround sheet across every storyboard frame) or `bytedance/seedream/v5/pro/text-to-image` (**$0.0675/image** ≤1536² tentative list price as of December 2026).
- **Style-Locked Animation & Transitions:**
  - `fal-ai/pixverse/v6/image-to-video` and `fal-ai/pixverse/v6/transition` (`first_image_url` → `end_image_url`) expose an explicit **`style`** enum (`anime`, `3d_animation`, `clay`, `comic`, `cyberpunk`) across 1–15s at **$0.045/s** silent / **$0.060/s** audio at 720p (**$0.090/$0.115** at 1080p).
  - `blackforestlabs/flux-3-max/image-to-video` and `/keyframes-to-video` (**$0.17/s** 720p, **$0.29/s** 1080p) — highlighted by fal for high-adherence animation across up to 10 keyframes.
  - `alibaba/happy-wan/image-to-video` (**$0.10/s** 720p, **$0.20/s** 1080p list; 2–45s continuous takes).
- **Animation-Specific Upscaler:** `topaz/upscale/video/precision` with **`model: "Gaia 2"`** (specifically tuned for 2× animation upscaling at **$0.10/10s** for 720p/1080p and **$0.30/10s** for 4K — 40% less at 4K than the live-action models and cleaner on cel-shaded edges).

**Advanced prompt:**

```text
Create a 3-scene stop-motion claymation sequence (each 5s, 16:9).
1. Generate a character turnaround sheet for a small brass-and-terracotta robot using blackforestlabs/flux-3.1/text-to-image (1K).
2. Using that turnaround URL as a reference in blackforestlabs/flux-3.1/edit-image, generate Start and End keyframes for Scene 1 (workshop bench), Scene 2 (rainy windowsill), and Scene 3 (rooftop sunrise).
3. Quote fal-ai/pixverse/v6/transition (540p, style: "clay", generate_audio_switch: false) + topaz/upscale/video/precision (model: "Gaia 2", upscale_factor: 2 to 1080p).
4. After my approval, submit the 3 transitions in parallel via submit_job, poll to completion, and upscale the winning takes with Gaia 2.
```

## How to Generate a Short Film with fal MCP

**Start with this prompt:**

```text
Use Seedance 2.5 on fal to help me make a 30-second short film about a lighthouse keeper
who finds a message in a bottle. Plan five shots and make a picture of the keeper and the
lighthouse for me to approve. Then make a draft of each shot that matches those pictures.
Show me the price before each step.
```

Approve the character and location pictures before any video. If the face or coat is wrong there, it will be wrong in every shot.

**Workflow pattern: cast & set reference bible → multimodal continuity chaining (`return_last_frame`) → shot extension → 4K finishing → local FFmpeg stitching.**

A 60- to 180-second narrative short film is an engineering pipeline, not a single prompt. Every shot must keep the same actors, wardrobe, lighting, and location while leaving room to extend hero beats and unify disparate 720p/1080p takes into a cohesive master cut.

**Models to use on fal (checked December 2026):**
- **Stage 1 — Cast & Location Reference Bible:** `blackforestlabs/flux-3.1/text-to-image` + `/edit-image` (**$0.03–$0.06/image**) to produce clean front/profile cast stills and empty set plates.
- **Stage 2 — Continuity-Locked Reference-to-Video:**
  - `bytedance/seedance-2.5/reference-to-video`: accepts up to **50 multimodal references** (`image_urls`, `video_urls`, `audio_urls`), supports **`draft: true`** for 480p blocking (about $0.22/s, with the 1080p or 4K finish billed on top), and offers **`return_last_frame: true`** so your assistant can seed Shot N+1 with Shot N's exact final frame (token-billed, roughly **$0.47/s** 720p / **$1.16/s** 1080p as of December 2026).
  - `sand-ai/magi-2/reference-to-video`: **$0.10/s flat at 1080p** (4–30s, up to 10 images + 5 videos + 5 audio clips, **references not billed**) — strong indie short-film economics.
  - `kling/v4/reference-to-video`: supports `elements`, `voice_ids`, `multi_prompt`, and native 4K/HDR (**$0.235/s** 1080p without video ref).
- **Stage 3 — Extending Hero Takes:** `minimax/h3-max/extend-video` (**$0.08/s** 768p / **$0.16/s** 1080p, adds 0.71–15s), `alibaba/happy-wan/extend-video` (adds 2–45s; bills source + new segment + reference videos if supplied), or `fal-ai/veo3.1/extend-video` for clips you made with Veo (7s hops up to 30s at 720p, **$0.20/s** silent / **$0.40/s** audio).
- **Stage 4 — Unified Foley, Score & 4K Upscaling:** `mirelo-ai/sfx2.0/video-to-audio` (**$0.015/s** per sample for separate WAV stems), `sonilo/v1.1/video-to-music` (**$0.009/s**), and either `fal-ai/bytedance-upscaler/upscale/video` (**$0.0288/s** at 4K 30fps, `enhancement_preset: "short_series"` or `"aigc"`) for tight budgets or `topaz/upscale/video/precision` (`model: "Proteus"` or `"Rhea"`, **$0.50/10s** at 4K) / `blackforestlabs/flux-video-upscale` (**$0.33/s** at 4K with `creativity: 0`; the default creative mode is **$0.474/s**).
- **Stage 5 — Local Download & FFmpeg Master Cut:** In Claude Code or Cursor, have the agent download every finished MP4 and WAV locally immediately (before 7-day CDN expiry) and run a deterministic `ffmpeg` pass normalizing frame rate, resolution, crossfades (`xfade`), audio mixing (`amix`), and `-14 LUFS` loudness (`loudnorm`).

**Advanced prompt (shot-to-shot chaining):**

```text
We are blocking a 4-shot, 24-second sci-fi noir short film using ./refs/detective.png and ./refs/rainy-alley.png.
1. Upload both refs via upload_file(prepare_upload: true).
2. Quote sand-ai/magi-2/reference-to-video (4 x 6s at 1080p) + fal-ai/bytedance-upscaler/upscale/video (4K, short_series preset) + mirelo-ai/sfx2.0/video-to-audio. Wait for approval.
3. Submit Shot 1 via submit_job, poll to completion, download ./shots/shot01.mp4, extract its final frame with ffmpeg (ffmpeg -sseof -0.1 -i ./shots/shot01.mp4 -frames:v 1 ./shots/shot01-last.png), upload that frame, and include it alongside the character bible for Shot 2.
4. Repeat through Shot 4, upscale approved shots to 4K, generate Foley stems, and assemble ./master/short-film-4k.mp4 locally with ffmpeg.
```

> [!TIP]
> Avoid legacy model slugs from older tutorials. Per `fal.ai/changelog`, fal retired `mirelo-ai/sfx-v1*`, `mirelo-ai/sfx-v1.5*`, and `mirelo-ai/sfx1.6*` on December 15, 2026, and `decart/lucy*` on December 27, 2026 — with `fal-ai/creatify/aurora` retiring January 3, 2027, Wan 2.1/2.2 on January 4, 2027, and legacy `fal-ai/topaz/upscale/video` on January 16, 2027. Always verify active endpoint slugs with `search_models` before running a batch.

## Get Started with the fal MCP

Start with the [quick start](#quick-start-make-your-first-ai-video-in-three-steps) and one short clip. Before you run longer projects, go through this checklist. If you use Claude Code or Cursor, keep the rules in your `CLAUDE.md` or Cursor rules:

1. **Connect once via OAuth:** Visit [fal MCP](https://fal.ai/mcp) or run `curl -fsSL https://fal.ai/mcp/install.sh | bash`, then complete browser sign-in in Claude, Cursor, ChatGPT, or Codex.
2. **Set your billing ceiling first:** Fund a modest prepaid credit balance (e.g., $20–$50) on [fal](/tools/fal) before letting an agent run multi-shot loops. Remember that prompt-level approval instructions are advisory only; your prepaid balance is the real self-serve hard cap (Enterprise plans can also enable [Spending Controls](https://fal.ai/docs/documentation/organizations/spending-controls) with alerts and ~1-minute auto-lock). Check **Active MCP account** at `fal.ai/dashboard/ai-tools` if you bill a team workspace. To estimate total multi-shot spend including retakes before funding credits, use [FramesField's AI video cost calculator](https://framesfield.com/tools/video-cost-calculator) or compare cross-vendor API rates in the [AI Media API Pricing & Licensing Index](https://framesfield.com/guides/ai-media-api-pricing-and-licensing-index).
3. **Follow the safe 5-call rhythm:** `get_model_schema` → `get_pricing` → `submit_job` → `check_job` → `get_job_result`. Never resubmit on timeout, and inspect `request_id` in your dashboard if a client disconnects. If you want your coding agent to compare verified per-second rates and commercial licensing across vendors beyond fal before rendering, pair fal MCP with the free read-only [FramesField MCP server](https://framesfield.com/developers) (`npx -y framesfield-mcp`) and check client clearance against [FramesField's licensing ledger](https://framesfield.com/licensing).
4. **Control retention and privacy:** By default, fal CDN output URLs (`v3b.fal.media`) are public and expire permanently after **at least 7 days** (see [fal's media expiration docs](https://fal.ai/docs/documentation/model-apis/media-expiration)). Download keepers immediately, and on confidential client briefs pass both `expiration_seconds` (media files) and `store_payload: false` (request history, kept 90 days by default) on `submit_job`.
5. **Know when to graduate to custom infrastructure:** Once an MCP prototype turns into a production product serving high traffic or custom open-weight pipelines, move from interactive MCP calls to programmatic SDKs or custom autoscaling GPU containers on [fal Serverless](https://fal.ai/serverless) (see [Where to Rent NVIDIA B300 GPUs](/guides/comparisons/where-to-rent-nvidia-b300-gpus) and [Best AI Video Generators in 2027](/guides/comparisons/best-ai-video-generators-2026)).
