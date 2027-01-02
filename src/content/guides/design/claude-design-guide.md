---
title: "Claude Design: The Complete Guide (2027)"
description: "What Claude Design makes in 2027 after folding into unified Claude chat and /design in Claude Code, design-system import, exports, handoffs, and limits."
author: "Imtiaz Rayhan"
date: 2026-09-10
updated: "2026-12-31"
reviewed: "2026-12-31"
depth: cornerstone
color: "green"
topics: ["ai-at-work", "multimodal-ai"]
audience: ["designers"]
tags: ["claude-design", "designers", "prototypes", "design-system", "claude-code", "anthropic-labs", "design-to-code"]
featured: true
seoTitle: "Claude Design: The Complete Guide (2027)"
seoDescription: "Claude Design in 2027: now built into unified Claude chat and /design in Claude Code—design-system import, /design-sync, exports, limits, and Figma Make."
keywords: ["claude design", "claude design guide 2027", "anthropic claude design", "claude design vs figma", "design-sync claude code"]
summary: "Updated Dec 31, 2026 for 2027: Claude Design launched April 17, 2026, moved to every plan (Free included) in November 2026, and on Dec 14, 2026 folded from standalone claude.ai/design directly into unified Claude chat and /design in Claude Code. Ingest your design system, refine via chat/comments/canvas, and export to HTML, PPTX, PDF, Canva, or a Claude Code bundle."
keyTakeaways:
  - "Claude Design launched as a research preview on April 17, 2026, expanded to every plan including Free (now on Sonnet 5.6), and on December 14, 2026 folded from standalone claude.ai/design into unified Claude chat and /design in Claude Code."
  - "Web and Claude Desktop only—no standalone mobile editor—and on Enterprise, Design is on by default while org-wide custom design systems start off under Organization settings > Artifacts (HIPAA BAA coverage excludes Design)."
  - "Your design system comes in from a GitHub repo, uploaded design files, raw uploads, or a local React codebase through /design-sync in Claude Code."
  - "Three editing modes: chat for structural changes, inline comments for one element, and direct canvas editing with live knobs for spacing, color, and layout."
  - "Exports include ZIP, PDF, PPTX, and standalone HTML, plus sends to Adobe, Base44, Canva, Gamma, Lovable, Miro, Replit, Vercel, and Wix—alongside Claude 3D Builds on Claude 5.6 and Explore Beta galleries for Team/Enterprise."
  - "When a design is ready to build, Claude packages a handoff bundle you pass to Claude Code with a single instruction."
  - "Design activity draws from the same five-hour and weekly usage pool as chat, unified Cowork, and Claude Code—there is no separate Design allowance."
sources:
  - title: "Claude Design (Anthropic Labs)"
    url: "https://www.anthropic.com/news/claude-design-anthropic-labs"
    publisher: "Anthropic"
  - title: "Get started with Claude Design"
    url: "https://support.claude.com/en/articles/14604416-get-started-with-claude-design"
    publisher: "Anthropic"
  - title: "Claude Design product page"
    url: "https://claude.com/product/design"
    publisher: "Anthropic"
  - title: "Claude Code commands reference (/design, /design-sync)"
    url: "https://code.claude.com/docs/en/commands"
    publisher: "Anthropic"
  - title: "Design plugin (anthropics/knowledge-work-plugins)"
    url: "https://github.com/anthropics/knowledge-work-plugins/tree/main/design"
    publisher: "Anthropic"
  - title: "How do usage and length limits work?"
    url: "https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work"
    publisher: "Anthropic"
faq:
  - q: "What is Claude Design?"
    a: "Claude Design is a visual workspace from Anthropic where you collaborate with Claude to produce designs, interactive prototypes, presentations, and one-pagers. You describe what you want, Claude builds it on a canvas using your design system, and you refine it through chat, inline comments, or direct editing on the canvas."
  - q: "Which plans include Claude Design, and where do I open it in 2027?"
    a: "Every plan, Free included (now defaulting to Claude Sonnet 5.6). It launched as a research preview on April 17, 2026, dropped its beta label in November 2026, and on December 14, 2026 Anthropic closed the standalone claude.ai/design site to fold Claude Design directly into unified Claude chat (web and Claude Desktop) and /design inside Claude Code. On standard Enterprise workspaces Design is on by default (while org-wide custom design systems start off under Organization settings > Artifacts); HIPAA-ready Enterprise BAA coverage excludes Design."
  - q: "Can Claude Design read my Figma file?"
    a: "Not directly inside the Design onboarding flow. The documented design-system sources are GitHub repositories, uploaded design files, raw file uploads, and a local codebase synced with /design-sync in Claude Code. To read live Figma layers, variants, and tokens—or write back to a canvas—use Figma's official remote MCP server (https://mcp.figma.com/mcp), which is also wired into Anthropic's design plugin."
  - q: "What can I export from Claude Design?"
    a: "A ZIP download, PDF, PPTX, and standalone HTML, plus sends to Adobe, Base44, Canva, Gamma, Lovable, Miro, Replit, Vercel, and Wix, with more destinations described as coming soon. You can also share a link with view, comment, or edit access inside your organization, or package a handoff bundle for Claude Code."
  - q: "Does Claude Design have its own usage limit?"
    a: "No. Anthropic's help center says Design activity counts toward the same usage limits as the rest of Claude, with no separate allowance. A long Design session takes from the same pool as chat, Cowork, and Claude Code."
related: ["tool:claude-design", "guide:claude-code-for-designers", "guide:claude-design-vs-figma-make", "guide:maintain-a-design-system-with-claude-code", "guide:claude-design-plugin-guide", "guide:which-claude-plan-for-designers", "guide:best-ai-tools-for-designers-2026", "tool:claude-code"]
---

Claude Design is Anthropic's visual creation capability—now built directly into unified Claude chat and `/design` in Claude Code. You describe a prototype, deck, or landing page, Claude builds it on a canvas using your design system, and you refine it by talking to it, commenting on an element, or dragging things around. It launched as a research preview on April 17, 2026, expanded to every Claude plan (Free included) in November 2026, and on **December 14, 2026** consolidated from the standalone `claude.ai/design` site into the main Claude workspace. This guide is the mechanics from a developer's side of the handoff: what it makes, how it learns your system, every export path, and where it stops.

## What Claude Design is, and what it makes

Anthropic's launch post describes it as a product that "lets you collaborate with Claude to create polished visual work like designs, prototypes, slides, one-pagers, and more." The product page is more concrete about the output types: interactive prototypes, wireframes and mockups, design explorations, pitch decks, marketing collateral, and documents such as resumes and one-pagers. In practice that covers the artifacts a product designer produces between a brief and a build: a clickable feature flow, a landing page, an onboarding sequence, a form, a dashboard screen, and the deck that explains all of them.

The important distinction is that prototypes here are code-backed rather than a chain of linked screenshots. The canvas renders real markup, which is why the same artifact can be exported as standalone HTML and why a slider you ask for actually changes the rendered result. That property has a name, [generative UI](/glossary/generative-ui), and it is the reason a Design prototype can behave like the product instead of miming it. It is also why the output is a real starting point for [design-to-code](/glossary/design-to-code) rather than a reference image someone has to rebuild.

The tool page on this site, [Claude Design](/tools/claude-design), is the short version with the current facts; this guide is the long one.

## Status, plans, and where to open it

Claude Design shipped from Anthropic Labs on **April 17, 2026** (originally powered by Claude Opus 4.7), ran in beta through September 2026, dropped its beta badge onto every plan in November 2026, and on **December 14, 2026** retired the standalone `claude.ai/design` site—folding Design, Slides, and Docs directly into unified Claude chat (on web and Claude Desktop) alongside `/design` in Claude Code. With December 21, 2026's **Claude Opus 5.6 and Sonnet 5.6** launch, Free accounts gained Sonnet 5.6 as default, and interactive visual output expanded further with **Claude 3D Builds** artifacts and **Anthropic Explore Beta** (shared Artifacts galleries on Team and Enterprise, off by default on Enterprise and excluded in the EU/UK).

Availability entering 2027 (checked December 31, 2026): Claude Design comes with **every plan, Free included**, and draws from your plan's shared usage limits. On standard Enterprise workspaces Design is enabled by default, while organization-wide custom design systems start off until an Owner enables them under **Organization settings > Artifacts**. One critical compliance boundary: in **HIPAA-ready Enterprise environments, Claude Design is excluded from BAA coverage**, so keep Protected Health Information (PHI) out of Design workflows. Which tier fits your workload is worked through in [Which Claude Plan Should a Designer Pay For in 2027?](/guides/design/which-claude-plan-for-designers), with current dollar figures on [Claude plans compared (2027)](/guides/getting-started/claude-plans-compared-2026).

You open Design from regular Claude chat on the web or in Claude Desktop, or via `/design` inside Claude Code (there is still no full mobile canvas editor). Usage is not metered separately: Anthropic's help center states Design counts toward the exact same five-hour and weekly limits as chat, unified [Cowork](/tools/claude-cowork), and Claude Code.

## Getting your design system in

This is the step that decides whether the output is usable or generic, and it is worth doing properly before you generate anything. During onboarding, in Anthropic's words, "Claude builds a design system for your team by reading your codebase and design files," and every later project applies those colors, typography, and components automatically.

There are four documented ways in:

| Source | What it is good for |
|---|---|
| GitHub repository | A component library that already lives in code and is the real source of truth |
| Design files | An existing system that lives in your design tool, uploaded as files |
| Raw uploads | A brand PDF, a logo pack, a style guide, a few screenshots of the current product |
| `/design-sync` in Claude Code | A local repo you have checked out, converted and uploaded from the terminal |

Teams get one more control: the product page describes "a new admin role" that can "approve one standard system and lock down edits," so a marketing hire cannot quietly invent a second button style.

What is not on the list entering 2027 is a live two-way Figma sync inside Design onboarding. Figma is not among the direct export destinations, and the design-system sources remain repos, uploaded files, and `/design-sync`. If your system's source of truth is a Figma library, export pieces to upload or keep Figma in the loop through [Figma's official remote MCP server](/tools/figma-mcp), which hands an agent the node tree, variants, and [design tokens](/glossary/design-tokens) instead of pixels—and can now write directly back to the Figma canvas during beta. That path is covered end to end in [Figma to Code with Claude](/guides/design/figma-to-code-with-claude). If you only have a built product and no written system, [design-token-extractor](/skills/design/design-token-extractor) will read screenshots or CSS and give you the token set to upload.

## The three ways to edit

Once something is on the canvas, Anthropic documents three ways to change it, and picking the right one is most of the speed:

- **Chat** for structural changes. "Make this a three-column layout," "add an empty state," "cut the second section." This is the mode that rebuilds.
- **Inline comments** for one element. Click the component, say what is wrong, and only that component changes. This is the mode that stops a small fix from redrawing the page.
- **Direct canvas editing** for layout and copy. Drag, resize, edit text in place. Anthropic also describes "adjustment knobs to tweak spacing, color, and layout live," which is the closest thing to a properties panel.

The habit worth forming early: describe outcomes in chat, fix specifics with comments, and only touch the canvas for the last five percent. Reaching for chat to nudge a margin is how a good screen turns into a different screen.

## Exports and handoffs

Design produces files, not screenshots of files. The documented exports are a ZIP download, PDF, PPTX, and standalone HTML. On top of that sit the send-to integrations—Adobe, Base44, [Canva](/tools/canva), [Gamma](/tools/gamma), [Lovable](/tools/lovable), Miro, Replit, Vercel, and Wix—with more destinations added over time.

Sharing is separate from exporting: you can share a link with view-only, comment, or edit access inside your organization. In practice the split falls out cleanly. A deck leaves as PPTX or goes to Canva. A one-pager leaves as PDF. A prototype goes out as a share link for feedback, as standalone HTML for an embed, or to [Base44](/tools/base44) or Lovable when someone wants to keep building it in an app builder. And when the destination is your actual product, it goes to Claude Code.

## The Claude Code handoff and `/design-sync`

The handoff is the part that matters most if the design is meant to ship. Anthropic's launch post: "When a design is ready to build, Claude packages everything into a handoff bundle that you can pass to Claude Code with a single instruction." The support article adds that you can send it to a local Claude Code agent or to Claude Code on the web.

Two slash commands connect the surfaces in the other direction, both documented in Claude Code's commands reference:

```text
/design-sync Acme DS
```

`/design-sync` converts your repo's React design system and uploads it to Claude Design "so designs it produces use your real components." Naming it is optional. Two caveats from the docs: a first-time sync verifies every component and "can take a few hours on a large repo," and the command is unavailable on Amazon Bedrock, Google Cloud's Agent Platform, Microsoft Foundry, and Claude Platform on AWS, because the underlying tool cannot reach claude.ai from there.

```text
/design a settings screen for a mobile banking app
```

`/design` goes the other way: it drafts artboards on one canvas and publishes them as an artifact running a research preview of Claude Design's editor, without leaving [Claude Code](/tools/claude-code). It needs a session where artifacts are available and Claude Code v2.1.234 or later.

Keeping the synced system honest over time is its own job, and the mechanics of doing it in a repo, including what to re-sync after a token change, are in [Maintain a Design System with Claude Code](/guides/design/maintain-a-design-system-with-claude-code). If you have never opened the terminal side at all, start with [Claude Code for Designers](/guides/design/claude-code-for-designers).

## A worked example: brief to prototype to export

Here is the whole loop on one feature, a billing settings page, with the design system already ingested.

**1. Write the brief.** Use [design-brief-writer](/skills/design/design-brief-writer) in chat first, so the prompt you paste into Design is specific about the user, the states, and the constraints rather than about the vibe.

**2. Generate on the canvas.**

```text
Using our design system, build an interactive prototype of the billing
settings page: current plan card, a usage meter, an upgrade modal, and
the empty state for a brand-new account. Add a knob for the usage
percentage so I can show 20%, 80%, and 100%. Do not invent new colors
or spacing values.
```

**3. Refine in the right mode.** Comment on the usage meter to fix its label, chat to add the annual/monthly toggle you forgot, drag the modal's buttons into the right order.

**4. Check it.** Run [design-critique-checklist](/skills/design/design-critique-checklist) against a screenshot of each state, and [ux-copy-reviewer](/skills/design/ux-copy-reviewer) against the strings, before anyone else sees it.

**5. Ship it two ways.** Export PDF for the review meeting, and package the handoff bundle for Claude Code. Ask the engineer receiving it to build against the repo's real components, not the bundle's markup, which is the difference between a prototype and a pull request.

> [!TIP]
> Ask for the states you will not demo, especially the empty, loading, and error states. They are the ones that get invented during implementation if the prototype never showed them.

## What it does not do yet

The support article is unusually candid about the rough edges, and all of these were current as of September 2026:

- **Web and desktop only.** No mobile version.
- **Multi-person simultaneous editing has limited reliability.** Treat the canvas as single-driver, and use comments for everyone else.
- **Comment persistence is intermittently unreliable.** Do not let a comment thread be the only record of a decision.
- **Large codebases may cause performance issues** during ingestion, which is consistent with the multi-hour first sync `/design-sync` warns about.

> [!WARNING]
> Design shares one usage pool with chat, Cowork, and Claude Code. A long canvas afternoon is a long canvas afternoon at the expense of everything else that day. Anthropic's usage article notes that tool- and connector-heavy work is token-intensive, and prototype iteration is exactly that.

## How it compares to Figma Make, v0, and Lovable

The honest framing entering 2027 is that these tools overlap in output and differ in what they leave behind.

[v0](/tools/v0) and [Lovable](/tools/lovable) (which added Expo/React Native mobile apps in late 2026) generate working applications from prompts. If the goal from minute one is shippable code with a database behind it, they are the closer fit, and Claude Design's role shrinks to the exploration that happens first. Claude Design's advantage is the range on either side of the prototype: it also makes the deck, the one-pager, and the marketing page on the same design system, inside the same Claude chat where you already work, and ends in a handoff bundle for Claude Code.

Against [Figma Make](/tools/figma-make)—which shifted onto a native Git backend with Local Code beta in late 2026—the comparison turns on where your design system already lives and whether your team lives primarily in Figma or in code + Claude. The head-to-head, including export and handoff paths on both sides, is in [Claude Design vs Figma Make](/guides/comparisons/claude-design-vs-figma-make).

If the input is a picture rather than a brief, that is a different workflow with different failure modes, covered in [Screenshot-to-Code](/guides/vision/screenshot-to-code-with-ai).

## The rest of a designer's AI stack

Claude Design does not cover everything, and the gaps have obvious occupants. For sites and marketing pages generated as sites, [Framer AI](/tools/framer-ai), [Relume](/tools/relume), and [Stitch](/tools/stitch) each take a different slice of the same job, and [Best AI Tools for Designers (2027)](/guides/comparisons/best-ai-tools-for-designers-2026) puts them next to each other with what each is actually good for.

Image generation is a separate category with updated late-2026 leaders: [Midjourney](/tools/midjourney) (V9, Dec 2026) for art direction, [Recraft](/tools/recraft) (V4.1) for editable vectors and brand styles, and [Ideogram](/tools/ideogram) (4.6 editable text layers + Ideogram Vector SVGs) when words appear in the artwork. The ranked comparison is [Best AI Image Generators (2027)](/guides/comparisons/best-ai-image-generators-2026), and the two terms worth knowing before you read it are [text-to-image](/glossary/text-to-image) and [diffusion model](/glossary/diffusion-model), which is the architecture nearly all of them use.

## Skills, commands, and an agent for the repeatable parts

Whatever you do more than twice belongs in a skill rather than a prompt you retype. Five are built for this role: [design-brief-writer](/skills/design/design-brief-writer) for the brief, [design-critique-checklist](/skills/design/design-critique-checklist) for a structured pass over a screen, [design-token-extractor](/skills/design/design-token-extractor) for pulling a token set out of screenshots or CSS, [component-spec-writer](/skills/design/component-spec-writer) for the spec an engineer needs, and [ux-copy-reviewer](/skills/design/ux-copy-reviewer) for the strings. Uploading them takes about a minute each, and the steps are in [Claude Skills for Designers](/guides/design/claude-skills-for-designers).

Inside Claude Code the same jobs are keystrokes: [/critique-screen](/commands/design/critique-screen) runs the critique against a locally saved screenshot (for a URL or a route, save a screenshot of the page first), and [/design-tokens](/commands/design/design-tokens) extracts or audits the token set in the repo. The [design-systems-librarian](/agents/design/design-systems-librarian) agent is the one to delegate to when the question is whether a component already exists before someone builds a fourth variant of it.

Anthropic also publishes a design plugin in its open-source `knowledge-work-plugins` repository, "primarily designed for Cowork" and also working in Claude Code. As of September 2026 the folder holds seven skills (`design-critique`, `design-system`, `design-handoff`, `ux-copy`, `accessibility-review`, `user-research`, `research-synthesis`) and no commands directory, though its README still describes six commands and six skills. Its `.mcp.json` pre-configures connectors for Figma, Linear, Asana, Atlassian, Notion, and others. What each one produces is in [Anthropic's Design Plugin: A Guide](/guides/design/claude-design-plugin-guide), and the wider catalog is in [Claude's knowledge work plugins](/guides/getting-started/claude-knowledge-work-plugins).

Accessibility is deliberately not one of the five skills above, because this site already carries a deeper pass: the [accessibility-auditor](/agents/quality-security/accessibility-auditor) agent and the [/audit-accessibility](/commands/analyze/audit-accessibility) command check against WCAG 2.2 AA. Run one of them on anything you export before it becomes a build ticket.

## Where to go next

Ingest your design system first, because everything Claude Design produces before you do that is a demo of the wrong thing. Then run one real brief through the loop above, end to end, including the export. If the handoff is where your work usually gets lost, read [Claude Code for Designers](/guides/design/claude-code-for-designers) next and set up the repo side. Everything on this site for your role is collected at the [designers hub](/for/designers).
