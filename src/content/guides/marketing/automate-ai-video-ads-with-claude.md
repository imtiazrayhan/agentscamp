---
title: "How to Automate AI Video Ads with Claude: Full Workflow with Prompts"
seoTitle: "Automate AI Video Ads with Claude: Workflow & Prompts"
description: "End-to-end workflow to automate AI video ads with Claude, Higgsfield MCP, and Ad Multiplier: setup, briefs, shot scripts, prompt templates, variations, and QA."
seoDescription: "Automate AI video ads with Claude, Higgsfield MCP, and Ad Multiplier: OAuth setup, CLI skills, copy-paste ad prompts, variation testing, and QA guardrails."
author: "Imtiaz Rayhan"
date: "2026-12-07"
updated: "2026-12-17"
reviewed: "2026-12-17"
color: "green"
depth: cornerstone
topics: ["ai-at-work", "multimodal-ai", "workflow-prompting", "mcp"]
audience: ["marketers", "designers"]
tags: ["claude", "claude-code", "video-ads", "higgsfield", "mcp", "marketing", "prompts", "workflow"]
featured: false
keywords: ["automate ai video ads with claude", "higgsfield mcp", "ad multiplier", "claude video ad workflow", "ai video ad prompts", "higgsfield cli", "paid ads mcp"]
summary: "Automate AI video ads by pairing Claude for briefs, hooks, shot scripts, and QA with Higgsfield MCP (OAuth, no API key) or @higgsfield/cli for rendering. Connect once, produce a base UGC or product ad, turn winning 4–30-second ads into targeted variations with Ad Multiplier on Seedance 2.5, score hooks with Virality Predictor, and localize before shipping."
keyTakeaways:
  - "Split the work cleanly: use Claude for positioning, hook matrices, shot scripts, and review checklists, and call Higgsfield MCP (Claude web/Desktop) or @higgsfield/cli (Claude Code) for rendering."
  - "Higgsfield MCP connects over OAuth at https://mcp.higgsfield.ai/mcp with no API key, exposing 35+ models and tools plus Paid Ads slash commands (/marketing-adapt-video, /marketing-hook-variants, /marketing-localize-ads) and UGC flows."
  - "Ad Multiplier takes one 4–30-second winning ad and generates independent Seedance 2.5 variations — swapping talent, outfits, locations, backgrounds, products, or targeted text while keeping motion, cuts, timing, and untargeted audio intact."
  - "In the CLI, reference-driven ads (--ad_reference_id) and block-composed ads (--hook_id / --setting_id) are mutually exclusive, and hook/setting flags apply only to the five UGC and review modes."
  - "Both MCP and CLI always deduct subscription credits — web-only Unlimited model access applies only on higgsfield.ai — so approve shot specs and isolate one test variable before batch rendering."
  - "Keep a human approval gate before ad spend: verify packaging legibility, hold face/voice consents under Higgsfield ToS §4.2(b), and apply EU AI Act Article 50(4) disclosure where synthetic presenters require it."
howtoSteps:
  - name: "Connect Higgsfield to Claude"
    text: "In Claude web or Desktop, open Customize → Connectors and add https://mcp.higgsfield.ai/mcp via OAuth. In Claude Code, register the HTTP MCP server or install @higgsfield/cli and npx skills add higgsfield-ai/skills."
  - name: "Generate the angle, hook, and shot matrix"
    text: "Feed Claude your product card, customer objections, and platform constraints to output 3 testable angles, 5 three-second opening hooks, and a locked shot table before spending credits."
  - name: "Produce the base video ad"
    text: "Render the first cut inside Claude using Higgsfield MCP slash commands (/ugc-flow or /marketing-adapt-video) or Marketing Studio CLI commands (marketing_studio_video) with a saved product ID and presenter."
  - name: "Multiply winning cuts without breaking structure"
    text: "Feed a 4–30-second winning ad into Ad Multiplier to swap one variable per variant (talent, wardrobe, background, location, or product) on Seedance 2.5 while keeping pacing, framing, and audio locked."
  - name: "Score, reframe, and localize"
    text: "Run Virality Predictor (brain_activity) to inspect hook and retention signals, reframe winners across 9:16, 1:1, and 16:9, and dub or adapt copy for regional ad sets."
  - name: "Run pre-flight QA and compliance checks"
    text: "Review label spelling, audio sync, safe zones, watermark removal on paid plans, and commercial/disclosure rules before uploading creatives to Meta, TikTok, or YouTube."
faq:
  - q: "Do I need a Higgsfield API key to automate video ads with Claude?"
    a: "No for Claude chat or terminal workflows. Higgsfield MCP (https://mcp.higgsfield.ai/mcp) authenticates over OAuth inside Claude web, Claude Desktop, and Claude Code, and @higgsfield/cli authenticates via higgsfield auth login — both draw from your higgsfield.ai subscription credits. You only need an API key if you build a separate backend integration against api.higgsfield.ai, which runs on a prepaid USD balance ($5 minimum top-up as of December 2026)."
  - q: "When should I use Higgsfield MCP vs. the Higgsfield CLI with Claude?"
    a: "Use Higgsfield MCP in Claude web or Desktop when a marketer or creative strategist wants interactive chat workflows, Paid Ads slash commands (/marketing-adapt-video, /marketing-hook-variants), and Ad Multiplier without touching a terminal. Use Claude Code with @higgsfield/cli and higgsfield-ai/skills when you manage brand assets in a git repository, run repeatable shell batches, or want lower schema token overhead across many jobs."
  - q: "What does Ad Multiplier preserve when creating video ad variations?"
    a: "According to Higgsfield's Ad Multiplier documentation, you upload a 4–30-second ad and describe targeted edits to people, animals, products, objects, clothing, backgrounds, attributes, or on-screen text. Ad Multiplier creates independent variations with Seedance 2.5 while preserving the source video's motion, framing, cuts, timing, aspect ratio, default audio, captions, subtitles, and all untargeted text."
  - q: "Do Unlimited web models apply when Claude generates videos over MCP or CLI?"
    a: "No. Higgsfield's Help Center states that Unlimited model access and free generations apply only on higgsfield.ai. Anything generated through MCP, CLI, Canvas, Supercomputer, or other automated tools always deducts subscription credits at standard rates, so lock your brief and shot specs with Claude before triggering batch generations."
  - q: "Can I run Claude-automated Higgsfield video ads in paid social campaigns commercially?"
    a: "Under Section 4.4 of Higgsfield's Terms of Use (updated December 16, 2026), Higgsfield does not claim ownership of your inputs or outputs and does not restrict commercial use, and paid plans remove visible watermarks. Section 6.4 allows invisible machine-readable provenance or C2PA markers (which Section 5.5 bars removing), Section 4.2(b) requires you to hold legal consents for any uploaded face or voice, and Section 11.12 treats automated MCP or CLI actions as your own account activity."
sources:
  - title: "Higgsfield MCP"
    url: "https://higgsfield.ai/mcp"
    publisher: "Higgsfield"
  - title: "Ad Multiplier Skill"
    url: "https://higgsfield.ai/skills/ad-multiplier"
    publisher: "Higgsfield"
  - title: "Paid Ads Bundle for Higgsfield MCP"
    url: "https://higgsfield.ai/mcp/bundles/paid-ads-bundle"
    publisher: "Higgsfield"
  - title: "Higgsfield Marketing Studio"
    url: "https://higgsfield.ai/marketing-studio-intro"
    publisher: "Higgsfield"
  - title: "Higgsfield AI Skills Repository"
    url: "https://github.com/higgsfield-ai/skills"
    publisher: "Higgsfield"
  - title: "Higgsfield CLI Repository"
    url: "https://github.com/higgsfield-ai/cli"
    publisher: "Higgsfield"
  - title: "Higgsfield Terms of Use"
    url: "https://higgsfield.ai/terms-of-use-agreement"
    publisher: "Higgsfield"
related: ["tool:higgsfield", "tool:claude", "tool:claude-code", "guide:best-ai-video-generators-2026", "guide:best-ai-avatar-video-generators-2026", "guide:claude-code-for-marketers", "guide:claude-code-mcp-setup", "skill:avatar-video-script-writer", "glossary:model-context-protocol", "glossary:text-to-video"]
---

Paid social teams rarely run out of ad ideas — they run out of production throughput. Writing hook variations in one tab, uploading product stills in another, copying prompts into a video generator, resizing clips for Reels and Shorts, and tracking which variable changed in which creative turns a 10-variant creative test into an afternoon of manual clicking.

Connecting [Claude](/tools/claude) directly to [Higgsfield MCP](https://higgsfield.ai/mcp) (or running [Claude Code](/tools/claude-code) against `@higgsfield/cli`) collapses those handoffs into one workspace. Claude handles the structured reasoning — distilling customer reviews into angles, locking shot scripts, enforcing single-variable A/B discipline, and auditing compliance — while Higgsfield executes video generation, presenter casting, variation swaps, hook scoring, reframing, and dubbing.

Everything below uses a fictional skincare brand, **Loom & Salt**, and its frosted-glass *Barrier Mist Serum* so every prompt and command is concrete without inventing performance metrics.

## Choose your Claude surface: MCP chat vs. Claude Code CLI

Higgsfield exposes three automation surfaces, and picking the right one up front saves both setup friction and tokens.

| Surface | Best fit | Auth & billing | Paid-ad capabilities |
| --- | --- | --- | --- |
| **Claude web / Desktop + [Higgsfield MCP](https://higgsfield.ai/mcp)** | Marketers, creative strategists, and founders iterating in chat | OAuth at `https://mcp.higgsfield.ai/mcp` (no API key); deducts `higgsfield.ai` subscription credits | 35+ models and tools, Paid Ads bundle (`/marketing`, `/marketing-adapt-video`, `/marketing-hook-variants`, `/marketing-localize-ads`, `/marketing-resize-ads`), UGC skills, and [Ad Multiplier](https://higgsfield.ai/skills/ad-multiplier) |
| **Claude Code + `@higgsfield/cli` + `higgsfield-ai/skills`** | Growth engineers and performance teams keeping briefs, stills, and scripts in git | `higgsfield auth login` (OAuth); deducts `higgsfield.ai` subscription credits | 40+ models, Marketing Studio CLI (`marketing_studio_video` across 9 modes), Virality Predictor (`brain_activity`), `reframe`, `dubbing`, and 9 MIT-licensed Markdown skills |
| **Higgsfield Developer API (`api.higgsfield.ai`)** | Production apps, internal ad-ops pipelines, and webhook-driven back ends | API key + separate prepaid USD balance ($5 minimum top-up as of December 2026) | 50+ curated models, Python/TypeScript SDKs, `/estimate` cost check, signed webhooks, and 20 concurrent requests per key |

> [!NOTE]
> Unlimited web-only model access and free generations apply **only on `higgsfield.ai`**. Higgsfield's Help Center states that jobs run via MCP, CLI, Canvas, Supercomputer, or other automated tools always deduct subscription credits at standard rates. Lock your brief and shot table in text with Claude before triggering renders.

For most marketing teams, start with **Claude + Higgsfield MCP** for interactive creative development and **Ad Multiplier** runs, then add **Claude Code + `@higgsfield/cli`** once you want version-controlled briefs, repeatable multi-SKU scripts, and automated Virality Predictor checks.

## Step 1: Connect Higgsfield MCP to Claude (or install the CLI)

### Option A: Claude web or Claude Desktop (recommended for interactive ad creation)

Setup needs an active paid Higgsfield plan but no API key:

1. Copy the hosted connector URL: `https://mcp.higgsfield.ai/mcp`.
2. In Claude Desktop or `claude.ai`, open **Customize → Connectors**.
3. Create a new connector named **Higgsfield**, paste `https://mcp.higgsfield.ai/mcp`, and complete the browser OAuth sign-in against your Higgsfield account.
4. Test the connection in a new chat by asking "What is my Higgsfield credit balance?" If Claude calls the Higgsfield tools and returns a number, you're connected.

If you are new to how [Model Context Protocol](/glossary/model-context-protocol) connectors work inside Claude, see our [Claude Code MCP setup guide](/guides/mcp/claude-code-mcp-setup).

### Option B: Claude Code (MCP connector or CLI + skills)

You can connect the same hosted MCP server inside Claude Code:

```bash
claude mcp add --transport http higgsfield https://mcp.higgsfield.ai/mcp
```

Start a Claude Code session, run `/mcp`, select `higgsfield`, and complete OAuth in your browser.

For lower schema token overhead and scriptable local asset workflows, install Higgsfield's MIT-licensed skills bundle and CLI (`@higgsfield/cli`) instead — the skill installer handles CLI setup and authentication:

```bash
# Install the CLI binary and cross-agent skills (Claude Code, Cursor, Codex)
npm install -g @higgsfield/cli
npx skills add higgsfield-ai/skills

# Or install the skills directly inside Claude Code via the plugin marketplace:
# /plugin marketplace add higgsfield-ai/skills
# /plugin install higgsfield@higgsfield

# Authenticate once in your browser
higgsfield auth login
higgsfield account status
```

Once installed, `higgsfield-ai/skills` loads nine specialized skills — including `higgsfield-generate` (Marketing Studio, image/video/3D/audio models, and Virality Predictor), `higgsfield-product-photoshoot` (10 modes backed by `gpt_image_2`), `higgsfield-soul-id` (reusable presenter identity from 5–20 photos), and `higgsfield-brandkit`.

## Step 2: Turn a product brief into angles, hooks, and a shot matrix

Do not ask Claude to generate a video on turn one. Asking an agent to "make a TikTok ad for our serum" burns credits on generic hooks, mismatched pacing, and drifting product claims. Use Claude in text-only mode first to lock a structured creative matrix you can review in 60 seconds.

Save a clean `brief.md` (or paste the product details directly into Claude) and run this prompt:

```text
Do NOT call any Higgsfield generation tools yet.

Act as a performance creative strategist for our fictional brand Loom & Salt (product: Barrier Mist Serum, 50ml frosted amber glass spray bottle with matte cream label, $38, positioned for dry office air and post-flight skin tightness).

Using the customer feedback below, produce a structured video ad production plan:
- Complaint 1: "Creams feel heavy over sunscreen at my desk."
- Complaint 2: "My face feels tight two hours into every flight."
- Complaint 3: "Most mists evaporate in five minutes and feel sticky."

Deliver:
1. Three distinct creative angles (one per pain point), each matched to a Higgsfield Marketing Studio mode (`ugc`, `product_review`, or `tv_spot`).
2. Five opening hooks (0–3 seconds, max 12 words spoken + visual action) designed to stop a 9:16 mobile scroll without violating health-claim policies.
3. A 15-second shot table for Angle 1 with columns: Beat (sec), Shot & Camera Move, Subject / Product Action, Spoken Line, On-Screen Text, and Audio Cue.
4. Explicit visual lock rules (packaging geometry, label text, lighting direction) so the video model does not distort the bottle.
```

If you already connected [Higgsfield MCP](https://higgsfield.ai/mcp), you can also kick off research and creative planning directly through Higgsfield's **Paid Ads bundle** slash commands — type `Use @Higgsfield to run /marketing` to let the agent pick the right preset from your goal and assets, or invoke targeted presets directly:

- `/marketing-research-to-ads` (**Ad Strategist**) — turn product and competitor research into static ad angles.
- `/marketing-feedback-to-ads` (**Customer Voice Ads**) — build static ads around real customer objections and phrasing.
- `/marketing-adapt-video` (**Ad Recreator**) — translate a winning reference video's storytelling and sales structure into an original video ad for your own product.

For script polish on presenter-led ads before rendering, pair this step with our [avatar video script writer skill](/skills/marketing/avatar-video-script-writer).

## Step 3: Generate the master video ad through Claude

Once you approve the shot table, generate **one** clean master cut (4–30 seconds) before producing variations. Pick either the MCP chat flow or the CLI flow.

### Path A: Interactive generation with Claude + Higgsfield MCP

In Claude web or Desktop, tell Claude you want to use a clean product photo (or reference video) from your computer. It opens Higgsfield's upload window in the chat, because it [can't read files attached to the chat itself](https://higgsfield.ai/creator-hub/help-center/integrations/how-do-i-connect-higgsfield-to-ai-agent). Once the upload is confirmed, run a bounded prompt that tells Claude to confirm parameters before calling the tool:

```text
Use @Higgsfield to run /ugc-flow for Loom & Salt Barrier Mist Serum using the uploaded bottle image and Angle 1 from our approved shot table.

Requirements:
- Format: 9:16 vertical, 15 seconds, bright natural office-window lighting.
- Presenter: woman in her late twenties in a neutral knit sweater at a clean wooden desk, natural handheld selfie framing.
- Action: holds the frosted amber bottle near shoulder height so the label stays readable, sprays two light mists, smiles naturally, sets bottle down.
- Voice & audio: conversational, unscripted cadence matching our approved 15-second script; light room tone, no loud background music.

Show me the final prompt and settings for approval before generating.
```

If you already have a high-performing reference ad whose pacing and sales beats you want to adapt for your SKU, swap `/ugc-flow` for `/marketing-adapt-video` (or `/unboxing-ugc-skill`, `/try-on-ugc-skill`, or `/physical-ugc-skill` depending on the product format). For pure product motion without a presenter, direct Seedance 2.5 directly:

```text
Use @Higgsfield with Seedance 2.5 to generate a 10-second 9:16 product hero ad from the uploaded Barrier Mist Serum bottle photo.

Prompt: Slow macro dolly-in toward the frosted amber glass serum bottle resting on cool wet slate in soft morning window light. Fine mist droplets drift past the glass while the front label stays sharp and undistorted. Subtle mist spray hiss and calm studio room tone. Confirm settings before generating.
```

### Path B: Repeatable batch workflow in Claude Code with `@higgsfield/cli`

When you keep product images and briefs inside a repository, Claude Code can import your product card, list reusable presenters, hooks, and settings, and render a `marketing_studio_video` job without manual UI uploads:

```bash
# 1. Import product directly from your store URL (or upload local stills with
#    `higgsfield upload create` followed by `higgsfield marketing-studio products create`)
higgsfield marketing-studio products fetch \
  --url "https://example.com/products/barrier-mist-serum" \
  --wait

# 2. Inspect available presenters, hooks, and settings
higgsfield marketing-studio avatars list --json
higgsfield marketing-studio hooks list --json
higgsfield marketing-studio settings list --json

# 3. Pass product_ids and avatars as JSON array files (never bare UUIDs)
PRODUCT_IDS_JSON=$(mktemp)
AVATARS_JSON=$(mktemp)
printf '["<product_id>"]' > "$PRODUCT_IDS_JSON"
printf '[{"id":"<avatar_id>","type":"preset"}]' > "$AVATARS_JSON"

higgsfield generate create marketing_studio_video \
  --prompt "Casual desk check-in: mist twice over afternoon sunscreen, explain why it settles matte with zero stickiness, keep bottle label clearly visible." \
  --avatars @"$AVATARS_JSON" \
  --product_ids @"$PRODUCT_IDS_JSON" \
  --hook_id "<hook_id>" \
  --setting_id "<setting_id>" \
  --mode ugc \
  --generate_audio true \
  --duration 15 \
  --resolution 720p \
  --aspect_ratio 9:16 \
  --wait
```

Three documented CLI constraints from `higgsfield-ai/skills` and `MODELS.md` matter if you have Claude Code write shell scripts for you:

1. **Reference-driven vs. block-composed ads are mutually exclusive.** Never combine `--ad_reference_id` with `--hook_id` or `--setting_id` in the same `marketing_studio_video` job — the server rejects both together.
2. **Mode gating on hooks and settings.** `--hook_id` and `--setting_id` work on `marketing_studio_video` only (never `marketing_studio_image`) and only with the five presenter/UGC modes: `ugc`, `ugc_how_to`, `ugc_unboxing`, `product_review`, and `ugc_virtual_try_on`. Leave them out for `product_showcase`, `tv_spot`, `wild_card`, and `virtual_try_on`.
3. **Audio defaults to off on `marketing_studio_video`.** Pass `--generate_audio true` explicitly whenever your prompt includes spoken dialogue or sound cues; otherwise the CLI defaults `--generate_audio` to `false`.

## Step 4: Scale winning creatives with Ad Multiplier and hook variants

Once a base video ad converts — or once you have an existing 4–30-second studio or UGC winner — the highest-leverage automation step is structured variation testing rather than generating brand-new concepts from zero.

[Ad Multiplier](https://higgsfield.ai/skills/ad-multiplier) is built specifically for this stage and is callable inside Claude via Higgsfield MCP (as well as other MCP clients or Higgsfield Supercomputer). You upload a single **4–30-second ad** and describe targeted changes to people, animals, products, objects, clothing, backgrounds, attributes, or on-screen text. Ad Multiplier executes each variation independently on **Seedance 2.5** while locking the source video's motion, framing, cuts, timing, aspect ratio, default audio, captions, subtitles, and all untargeted text. If you ask for a character swap without uploading a person reference, it generates an adult replacement automatically.

### Isolate one variable per test batch

Paid-media teams lose attribution signal when a variation changes the presenter, the hook, the setting, and the product shot all at once. Use this matrix to keep every batch readable in Meta Ads Manager or TikTok Ads Manager:

| Test hypothesis | Variable to change | What stays locked | Skill / command |
| --- | --- | --- | --- |
| **Audience resonance** | Presenter / talent | Product, motion, timing, framing, voiceover/audio, captions | [Ad Multiplier](https://higgsfield.ai/skills/ad-multiplier) (Character Variation) |
| **Visual freshness (ad fatigue)** | Outfit or backdrop / location | Talent, product, cuts, pacing, audio, untargeted text | [Ad Multiplier](https://higgsfield.ai/skills/ad-multiplier) (Outfit, Location, or Background Variation) |
| **SKU expansion** | Featured product only | Winning script, camera choreography, pacing, presenter | [Ad Multiplier](https://higgsfield.ai/skills/ad-multiplier) (Product Variation) |
| **Thumb-stop rate (3-sec hold)** | First 3 seconds / opening hook | Body proof, offer, and closing CTA | `/marketing-hook-variants` (Hook Multiplier) |
| **Static retargeting support** | Headline copy or placement ratio | Base visual hierarchy and product lock | `/marketing-headline-variants` & `/marketing-resize-ads` |

### Prompt 1: Controlled talent and setting refresh with Ad Multiplier

```text
Use @Higgsfield with Ad Multiplier on the uploaded 15-second Loom & Salt Barrier Mist Serum ad.

Create 3 independent variations to fight creative fatigue while keeping our attribution clean:
- Variation A (Location test): Move the scene from a modern office desk to a sunlit airplane window seat. Keep the same presenter, wardrobe, bottle design, motion, cuts, timing, aspect ratio, default audio, captions, and all untargeted text unchanged.
- Variation B (Talent test): Replace the presenter with a different adult woman in her mid-thirties with shoulder-length dark hair wearing a light grey blazer, keeping the original office desk, bottle design, motion, framing, timing, audio, and captions unchanged.
- Variation C (Wardrobe test): Keep the original presenter and office setting, changing only her sweater to a crisp light-blue button-down shirt while preserving the bottle, motion, cuts, audio, and untargeted text.

Confirm the 3 variation specs before generating.
```

> [!TIP]
> Because Ad Multiplier preserves the source clip's original audio by default, keep presenter swaps voice-compatible — or follow a cross-gender talent swap with `higgsfield generate workflow voice-change` to replace the voice track cleanly.

### Prompt 2: SKU swap on a proven winning structure

```text
Use @Higgsfield with Ad Multiplier to replace the featured product in this 12-second winning ad with the uploaded Loom & Salt Night Recovery Oil dropper bottle. Keep the presenter, hand motion, framing, cuts, timing, aspect ratio, default audio, captions, and all untargeted on-screen text intact.
```

### Prompt 3: Opening-hook testing with Hook Multiplier

```text
Use @Higgsfield to run /marketing-hook-variants on the uploaded 15-second Barrier Mist Serum video. Generate 3 complete edited versions that swap only the opening 3-second hook while keeping the middle demo and closing CTA unchanged:
1. Visual pattern interrupt: close-up mist burst across backlit window glass.
2. Pain-point callout: "If office AC turns your face tight by 2 PM, watch this."
3. Texture proof: quick split-hand shimmer check showing zero greasy residue over sunscreen.
```

## Step 5: Score hooks, reframe for channels, and localize

Before pushing a batch into paid spend, automate the three post-production checks that normally slow down media buyers:

### 1. Pre-screen hook and retention signals with Virality Predictor

In `@higgsfield/cli`, the `brain_activity` job type invokes Higgsfield's **Virality Predictor**, which takes a finished video and returns a text analysis covering hook strength, attention, retention, and viral potential plus a link to the full report:

```bash
higgsfield generate create brain_activity --video ./renders/loom-salt-var-a.mp4 --wait
```

Have Claude Code run `brain_activity` across all generated variations, tabulate the returned scores side by side, and flag any variant whose opening-hook score drops below your baseline cut before you spend media budget testing it.

### 2. Reframe winners across placements

Rather than re-prompting separately for feeds and widescreen placements, reframe approved masters through the CLI `reframe` workflow:

```bash
# Check estimated credit cost first, then reframe a 9:16 winner to 1:1
# (repeat with --aspect-ratio 16:9 for widescreen placements)
higgsfield generate cost workflow reframe --duration 15 --resolution 1080p

higgsfield generate workflow reframe \
  --video ./renders/loom-salt-winner-9x16.mp4 \
  --aspect-ratio 1:1 \
  --resolution 1080p \
  --wait
```

### 3. Localize ads for new markets

For international ad sets, combine Higgsfield MCP's `/marketing-localize-ads` command (to translate and culturally adapt copy while keeping brand messaging consistent) with the CLI's `dubbing` workflow (which accepts ISO-639-3 language codes such as `spa`, `fra`, `deu`, and `jpn` — run `higgsfield workflow get dubbing` for the full supported list):

```bash
higgsfield generate workflow dubbing \
  --video ./renders/loom-salt-winner-en.mp4 \
  --target_language spa \
  --wait
```

After a campaign runs for a week, export your ad-set CSV (CTR, 3-second hold rate, thumb-stop ratio, CPA) and hand it back to Claude with `/marketing` to identify which angle fatigued and generate the next controlled test batch.

## Step 6: Pre-flight QA, brand safety, and commercial compliance

Automation multiplies mistakes just as fast as winners. Put a deterministic [human-in-the-loop](/glossary/human-in-the-loop) review gate between rendering and ad-account upload.

Paste this QA prompt into Claude alongside your creative manifest and transcript before approving spend:

```text
Audit these 3 generated Loom & Salt video ad scripts and manifests before we upload them to Meta and TikTok Ads Manager. Flag any issue as BLOCKER or WARNING:

1. Claims & compliance: Flag any medical or unsubstantiated skincare promises (e.g. "cures", "clinically proven" without cited study).
2. Brand voice & naming: Confirm "Loom & Salt" and "Barrier Mist Serum" are spelled identically across captions, voiceover, and on-screen text.
3. Attribution hygiene: Confirm each variation changes only the single logged test variable from its parent control ad.
4. Safe zones & captions: Confirm no essential on-screen text sits in the bottom 20% or right-hand 15% of 9:16 frames, and verify caption timing against the spoken script.
5. Synthetic disclosure: Flag any clip using an AI presenter or cloned voice that requires platform synthetic-media labeling or EU AI Act Article 50(4) disclosure.
```

Keep five platform and legal rules documented in your team's `CLAUDE.md` so every automated run respects them:

- **Ownership and watermarks:** Under Section 4.4 of Higgsfield's Terms of Use (updated December 16, 2026), Higgsfield does not claim ownership of your inputs or outputs and does not restrict commercial use, and paid plans remove visible watermarks. However, Section 6.4 allows invisible machine-readable provenance or C2PA markers, and Section 5.5 prohibits removing them.
- **Training data defaults:** On consumer plans, inputs and outputs may be used to train Higgsfield's models unless you delete the content or account (stopping training going forward). Enterprise agreements exclude customer content from training, and Developer API users can enable **Exclude data from training** in Higgsfield Console Settings (off by default as of December 2026).
- **Face and voice consents:** Sections 4.2(b) and 5.3 require you to hold all legally required consents and releases for any uploaded person or voice. Unlike [Synthesia](/tools/synthesia), Higgsfield does not publish an automated live-webcam verification check for uploaded portraits, so maintain signed talent releases internally.
- **Agent accountability:** Section 11.12 treats all actions triggered by an MCP or CLI agent using your credentials as your own account activity, including credit consumption and content-policy compliance.
- **Regional synthetic-media disclosure:** If you run AI presenter or deepfake ads targeting EU audiences, EU AI Act Article 50(4) transparency rules apply from August 2, 2026, alongside Meta and TikTok's own synthetic-media disclosure toggles.

## Common workflow failure modes and fixes

| Failure mode | Root cause | Concrete fix |
| --- | --- | --- |
| **Credits drain faster than expected** | Assuming web-only Unlimited models apply over MCP/CLI, or rendering 6 variants before locking the script | Keep planning and script approval text-only; instruct Claude to print settings for approval before calling generation tools |
| **CLI rejects `marketing_studio_video` job** | Combining `--ad_reference_id` with `--hook_id`/`--setting_id`, or passing a bare UUID instead of a JSON array file | Pick either reference-driven OR hook/setting blocks (never both), pass `@file.json` for `--product_ids`/`--avatars`, and restrict hooks/settings to UGC/review modes |
| **Product label blurs across variations** | Source still had low-res text or extreme rotation in the master cut | Build a crisp start frame first (`higgsfield-product-photoshoot` or Nano Banana Pro) and inspect frame 0, midpoint, and final frame before multiplying |
| **Inconclusive A/B test results** | Changing talent, setting, and opening hook inside the same Ad Multiplier prompt | Lock every variation prompt to one explicit change (talent OR setting OR wardrobe OR hook) and log the parent control ID |
| **Generated API assets disappear** | Leaving Developer API outputs unarchived past retention | Download completed API renders to your own storage promptly (Higgsfield API docs guarantee at least 7 days of retention) |

## Continue exploring

- [Higgsfield tool page](/tools/higgsfield): full breakdown of plans, credit rules, Cinema Studio 4.0, MCP, CLI, and Developer API billing.
- [Best AI Video Generators in 2026](/guides/comparisons/best-ai-video-generators-2026) and [Best AI Avatar Video Generators in 2026](/guides/comparisons/best-ai-avatar-video-generators-2026): how Higgsfield compares against Runway, Kling, Veo 3.1, HeyGen, and Synthesia.
- [Claude Code for Marketers](/guides/marketing/claude-code-for-marketers) and [Claude Code MCP Setup](/guides/mcp/claude-code-mcp-setup): broader repo-driven marketing automation and MCP configuration patterns.
- [Review AI Captions Before Publishing](/guides/voice/review-ai-captions-before-publishing): a repeatable caption QA checklist before launching paid social video sets.
