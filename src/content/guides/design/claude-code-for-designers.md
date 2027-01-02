---
title: "Claude Code for Designers (2027): Prototype in Code Without Becoming an Engineer"
description: "Why designers open Claude Code in 2027: safe setup, /design and /design-sync, Figma MCP, a design-system CLAUDE.md, and three workflows with prompts."
author: "Imtiaz Rayhan"
date: 2026-09-10
updated: "2026-12-31"
reviewed: "2026-12-31"
color: "green"
depth: standard
topics: ["ai-at-work", "multimodal-ai", "coding-languages"]
audience: ["designers"]
tags: ["claude-code", "designers", "design-system", "figma", "design-tokens", "prototyping"]
featured: false
seoTitle: "Claude Code for Designers: Prototype in Code (2027)"
seoDescription: "A 2027 designer's setup for Claude Code: /design and /design-sync, Figma MCP server, safe permissions, a design-system CLAUDE.md, and three workflows."
keywords: ["claude code for designers", "claude code designers 2027", "design system claude code", "figma mcp claude code", "design tokens claude", "prototype in code"]
summary: "Updated Dec 31, 2026 for 2027: Claude Code reads and edits repo files and runs /design directly alongside unified Claude Design. Designers use it for live prototypes in the real stack, token and component cleanup, critique against the built product, and code-grounded specs—now with 1M context on Claude 5.6 and Figma MCP."
keyTakeaways:
  - "Claude Code works inside one folder, bounding what it can read or change. Start it in a design-system or web repo, never your home directory, and keep Claude Code updated to v2.1.345+ ahead of Anthropic's Feb 16, 2027 auto-mode safety update."
  - "Since Anthropic folded standalone claude.ai/design into unified Claude chat and /design in Claude Code on Dec 14, 2026, Claude Code sits directly on both sides of the canvas-to-repo loop."
  - "The official remote Figma MCP server (https://mcp.figma.com/mcp) hands the agent the node tree, variants, and design tokens instead of pixels, and works across all seats and plans."
  - "A CLAUDE.md at the repo root is your standing brief: where components live, which token file is canonical, and the rule that no new color or spacing value is invented."
  - "Three workflows cover most of it: screenshot or Figma node to real component, critique a built screen, and generate an implementation spec straight from the code."
sources:
  - title: "Claude Code overview"
    url: "https://code.claude.com/docs/en/overview"
    publisher: "Anthropic"
  - title: "How Claude remembers your project (CLAUDE.md)"
    url: "https://code.claude.com/docs/en/memory"
    publisher: "Anthropic"
  - title: "Figma MCP server"
    url: "https://developers.figma.com/docs/figma-mcp-server/"
    publisher: "Figma"
  - title: "Guide to the Figma MCP server"
    url: "https://help.figma.com/hc/en-us/articles/32132100833559-Guide-to-the-Figma-MCP-server"
    publisher: "Figma"
  - title: "Claude Code commands reference"
    url: "https://code.claude.com/docs/en/commands"
    publisher: "Anthropic"
faq:
  - q: "Do I need to learn to code to use Claude Code as a designer?"
    a: "No, but you do need to read. You describe the job in plain language and approve the changes it proposes, and the skill that matters is looking at a diff and noticing that it touched a file it should not have. The desktop app removes the terminal entirely if the command line is the part that puts you off."
  - q: "Is Claude Code better than Claude Design for a designer?"
    a: "They do different jobs. Claude Design is the canvas where an idea becomes a clickable artifact fast, on your design system. Claude Code is where that artifact turns into changes inside the real repository, using the real components. Most designers use Design first and Claude Code when the output has to live in the product."
  - q: "Will it break the codebase?"
    a: "It can, which is why the folder boundary and the approval prompts exist. Work in a git repository so every change is reversible, ask it to commit after each task, and let engineers review anything you open as a pull request. Treat your changes as a proposal, not a merge."
  - q: "Do I need Figma's MCP server, or is a screenshot enough?"
    a: "A screenshot works and is often enough for a first pass, but it throws away structure the model then has to guess back: hierarchy, variants, constraints, and token values. Figma's remote MCP server is available on all seats and plans and passes the real design data instead, so use it whenever the design actually lives in Figma."
related: ["guide:claude-design-guide", "guide:figma-to-code-with-claude", "guide:maintain-a-design-system-with-claude-code", "guide:installing-claude-code", "guide:claude-code-for-non-developers", "tool:figma-mcp", "tool:claude-code", "agent:design-systems-librarian"]
---

Claude Code is a program that reads and edits the files in a folder you choose and runs commands from plain-English instructions. Anthropic describes it as "an agentic coding tool that reads your codebase, edits files, runs commands, and integrates with your development tools." For a designer, the useful translation is this: the design system stops being a document you describe to engineers and becomes a folder you can change directly, with someone reading every change before it lands.

Image wording has its own evidence checks: [review AI alt text in page context](/guides/design/ai-alt-text-context-review) for meaningful still images, and use the [chart long-description workflow](/guides/design/ai-chart-long-descriptions) when essential information needs more than a short alternative.

## Why a designer would open a terminal agent

Four jobs make it worth the setup, and they are all jobs where a static mockup loses information.

- **Live prototypes in the real stack.** Not a linked-screens prototype and not a lookalike, but the actual components at the actual breakpoints. Interaction, focus states, and text overflow behave the way they will in production, because they are the same code.
- **Token and component work in the repo.** Renaming a color, collapsing three near-identical button variants, finding every hard-coded hex that should be a token. These are find-and-replace jobs across dozens of files, which is what an agent in a folder is for.
- **Critique against the built product.** You can point it at the running app rather than at a screenshot of the design and ask what drifted.
- **Handoff that survives.** A spec written from the code, with real component names in it, does not go stale between the review and the sprint.

If none of those describe your week, stay on the canvas. Our [Claude Design guide](/guides/design/claude-design-guide) covers everything up to the handoff, and it is the faster tool for exploration, decks, and one-pagers.

## Setup, in plain language

Two routes: the desktop app, where you download it, sign in, and click the **Code** tab, or the terminal, where one install line is followed by typing `claude` inside a folder. Both need a paid subscription (Pro, Max, Ultra, Team, or Enterprise). The current install commands live in [Installing Claude Code](/guides/getting-started/installing-claude-code) and this guide will not repeat them.

Three things matter more than the commands entering 2027 (checked December 31, 2026). First, you start Claude Code *inside a folder*, and that folder is the boundary of what it can see and change—make it your design-system package, marketing site, or web app, never your home directory or Desktop. Second, in manual mode it asks before every file edit and most commands (and Claude Code `v2.1.354` added `sandbox.filesystem.ask` plus 1M-token context on **Claude Opus 5.6 and Sonnet 5.6**, which helps large component libraries fit without truncation). Third, if you use auto mode, keep Claude Code updated to `v2.1.345+` ahead of Anthropic's **February 16, 2027** deadline requiring server-side safety checks. Permission tiers, auto mode, and hard deny rules are explained in plain language in [Claude Code for Non-Developers](/guides/founders/claude-code-for-non-developers). Read that section before turning off manual confirmations.

> [!TIP]
> Ask Claude to run `git init` on day one if the folder is not already a repository, and to commit after every task. Every change becomes reversible, and you get a readable history of what you did.

## Connecting Figma

If the design lives in Figma, do not paste a screenshot. Figma's official MCP server exists to give an agent "important design information and context" instead of pixels: the structured node tree, component variants, layout constraints, and the variables that hold your [design tokens](/glossary/design-tokens). Figma's own documentation recommends the remote server, which is "available on all seats and plans" at `https://mcp.figma.com/mcp`; the desktop server, which serves your live selection, needs a Dev or Full seat on a paid plan.

```bash
claude mcp add --transport http figma https://mcp.figma.com/mcp
```

Then authenticate with `/mcp` in a session. The way you point it at a specific design, per Figma's guide, is to select the layer, choose **Copy link to selection**, and paste that URL into your prompt; the agent reads the node ID from the link. The tool page is [Figma MCP](/tools/figma-mcp), and the full workflow, including what to do when Code Connect mappings exist, is [Figma to Code with Claude](/guides/design/figma-to-code-with-claude).

## A CLAUDE.md for a design-system repo

Every session starts with a fresh context window. `CLAUDE.md` is the file Claude Code reads at the start of every session, and Anthropic's guidance is to keep it under 200 lines and make instructions "concrete enough to verify." For a design-system repo that means the map plus the rules a new contractor would need on day one:

```markdown
# Acme design system

Components live in `src/components/<Name>/`. Every component has a
`.tsx`, a `.stories.tsx`, and a test. Tokens are in `tokens/core.json`
and are generated into `src/styles/tokens.css`. Never edit the CSS.

## Rules
- Never introduce a new color, spacing, or radius value. If a design
  needs one, stop and tell me which token is closest.
- Reuse an existing component before creating one. Search first.
- Every interactive element needs a visible focus state and an
  accessible name.
- Show me the plan before touching more than three files.
- Run `npm run storybook` when you finish a component so I can see it.
```

Run `/init` and Claude drafts a starting file from what is already in the folder; refine from there. For rules that only apply to part of the repo, `.claude/rules/` files with a `paths:` field load only when Claude touches matching files. It is context, not enforcement: anything that must never happen belongs in a permission rule instead. The developer-depth version is [CLAUDE.md best practices](/guides/configuration/claude-md-best-practices).

## Workflow 1: screenshot to a real component

The point is not to generate markup that looks right. It is to generate markup that uses your components and your tokens.

```text
Here is a screenshot of the pricing card from the new marketing page.
First, use design-token-extractor on it and tell me which values map to
tokens in tokens/core.json and which do not exist yet. Then build it as
src/components/PricingCard/ using only existing components and tokens.
List anything you could not build without inventing a value.
```

The [design-token-extractor](/skills/design/design-token-extractor) skill estimates colors, spacing, and type sizes from the screenshot. The prompt asks Claude Code to compare those estimates with `tokens/core.json` in the example repo, then build the pricing card.

To turn existing styles into a token file, use [/design-tokens](/commands/design/design-tokens). It runs the same extraction on the stylesheets, Tailwind or theme configs, images, or directory you name, then creates or updates `design/tokens.json`. If that file already exists, the command compares the new extraction against it and lists additions, changes, and proposed removals before writing. For example, if you supply just one stylesheet, the command flags tokens missing from that stylesheet as **Removed** but keeps them in the file unless you ask to drop them.

The output path is fixed. If your project uses `tokens/core.json`, `/design-tokens` writes a separate file at `design/tokens.json` and leaves `tokens/core.json` untouched. For a comparison only, use this prompt with your own token file path.

```text
Compare the colors, spacing, and type sizes in this screenshot with
the tokens in tokens/core.json. List likely matches and missing values
in chat. Do not create or change any files.
```

## Workflow 2: critique a screen you already built

Critique against the built page catches the drift a mockup review cannot, because the mockup is not the thing that shipped.

[/critique-screen](/commands/design/critique-screen) reads a screenshot, not a URL, a route, or a `.tsx` file, so capture the screen first:

1. Open the billing screen in your browser, from the running app or your local dev server, in the state you want reviewed. Use sample data, not a real customer's account.
2. Take a screenshot with your browser or operating system.
3. Save it in the repo as `design/screenshots/billing.png`.

Then pass the image path, followed by a phrase of context:

```text
/critique-screen design/screenshots/billing.png billing settings, populated state
```

The command critiques what is visible in the image and writes a dated report to `design/critiques/`. For another state, such as empty or error, save a separate screenshot and run it again.

A screenshot cannot show which values are hard-coded or which states have no styling. Check those in the source with a separate, ordinary prompt:

```text
Read src/app/settings/billing/page.tsx and the Button and Card
components it uses, and compare them against tokens/core.json.
Report every hard-coded value, every spacing step that is not on the
scale, and every state that has no styling: hover, focus, disabled,
loading, empty, error. Do not edit anything.
```

For a WCAG pass rather than a consistency pass, the [accessibility-auditor](/agents/quality-security/accessibility-auditor) agent goes deeper than any design checklist should try to.

## Workflow 3: the spec engineers actually want

The handoff artifact that survives is a spec written from the code, not from the canvas.

```text
Use component-spec-writer on src/components/Modal/. Document props with
their defaults, every state, keyboard behavior, focus management, the
tokens it consumes, and the three cases we handle badly today. Write it
to docs/specs/modal.md and link the Storybook story.
```

[component-spec-writer](/skills/design/component-spec-writer) produces the measurements, states, interactions, and edge cases an engineer would otherwise ask you about in Slack three days later.

## Handing it back to engineers

Your changes are a proposal. Open them as a branch and a pull request, and say which parts you are confident about and which are questions. Before that, the [design-systems-librarian](/agents/design/design-systems-librarian) agent is worth one pass: it answers whether a component already exists, whether your variant duplicates one, and what breaks if a token changes.

The other direction matters even more entering 2027. After Anthropic retired the standalone `claude.ai/design` site on December 14, 2026 and folded Claude Design directly into unified Claude chat and `/design` in Claude Code, the round-trip is tighter than ever: `/design-sync` uploads your repo's React design system so Claude Design builds with your real components, `/design` drafts artboards right from your coding session, and any finished prototype comes back as a handoff bundle you pass to Claude Code with one instruction. Keeping both sides in step over time is [Maintain a Design System with Claude Code](/guides/design/maintain-a-design-system-with-claude-code).

## Where to go next

Start with one component you know is inconsistent, in a branch, with `/critique-screen` first and a fix second. The skills used above, plus two more, are collected with upload steps in [Claude Skills for Designers](/guides/design/claude-skills-for-designers), and the canvas side of the workflow is the pillar, [the Claude Design guide](/guides/design/claude-design-guide). Everything for your role is at the [designers hub](/for/designers).
