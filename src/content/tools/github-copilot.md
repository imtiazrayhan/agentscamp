---
name: "GitHub Copilot"
description: "GitHub’s AI pair programmer with inline completions and an agent mode."
seoDescription: "GitHub Copilot is GitHub's AI pair programmer with inline completions, chat, and an agent mode — features, pricing tiers, and closest alternatives."
date: 2026-06-03
updated: "2026-11-30"
reviewed: "2026-11-30"
url: "https://github.com/features/copilot"
pricing: "freemium"
category: "extension"
color: "blue"
topics: ["coding-languages"]
tags: ["vscode", "github"]
alternativeTo: ["cursor", "windsurf", "cody", "continue", "tabnine"]
summary: "GitHub Copilot is GitHub's AI coding assistant: inline completions, Copilot Chat, agent mode, and Copilot Fusion multi-model routing across VS Code, Visual Studio, JetBrains, Xcode, Eclipse, Neovim, the Copilot desktop app, Copilot CLI, and GitHub.com. Freemium: Free ($0) plus paid tiers metered in GitHub AI Credits."
faq:
  - q: "What is GitHub Copilot?"
    a: "GitHub Copilot is an AI coding assistant that integrates across editors, terminals, desktop, and GitHub.com. It offers inline completions, Copilot Chat for questions and tests, Copilot Fusion for automatic multi-model routing, and an agent mode plus cloud coding agent for multi-file tasks."
  - q: "Is GitHub Copilot free?"
    a: "Yes, within limits. As of November 2026, Copilot Free ($0) includes 2,000 completions/month and an AI Credits allowance (auto model selection). Individual paid plans: Pro ($10/mo, 1,500 AI credits: 1,000 base + 500 flex), Pro+ ($39/mo, 7,000 credits), and Max ($100/mo, 20,000 credits). Org plans: Business ($19/seat/mo, 1,900 pooled credits/user), Enterprise ($39/seat/mo, 3,900 pooled credits/user), or metered Copilot access ($0/seat for GHEC or $10/user/mo Standalone + $0.01/credit). Inline completions stay unlimited on paid plans; verified students, teachers, and eligible OSS maintainers can qualify for free access."
  - q: "How do I install GitHub Copilot?"
    a: "For the terminal, install Copilot CLI via curl -fsSL https://gh.io/copilot-install | bash (or brew install --cask copilot-cli, winget install GitHub.Copilot, or npm install -g @github/copilot) and run copilot. Copilot also ships in VS Code, Visual Studio, JetBrains IDEs, Xcode, Eclipse, Neovim, the standalone GitHub Copilot desktop app, Windows Terminal, GitHub Mobile, and GitHub.com."
audience: ["developers"]
related: ["tool:cursor", "tool:claude-code", "tool:windsurf", "guide:ai-code-review-workflow", "glossary:vibe-coding"]
---

GitHub Copilot is an AI coding assistant that integrates directly into the editor to suggest code as you type. Built on large language models trained on public code, it offers inline completions, a chat interface, and an autonomous agent mode that can plan and apply multi-file changes. It is aimed at individual developers, teams, and enterprises who want AI assistance without leaving their existing tooling.

Copilot works across many languages and frameworks, with the strongest results in widely-used ecosystems such as JavaScript, TypeScript, Python, Go, and Java.

## Highlights

- **Inline completions** — context-aware single-line and multi-line suggestions as you type (unlimited on paid plans without consuming AI Credits).
- **Copilot Chat & Copilot Fusion** — ask questions, explain code, generate tests, and refactor in a side panel, with **Copilot Fusion** routing automatically across models by effort tier.
- **Agent mode & desktop app** — delegate multi-file edits, command runs, and iteration in the editor, the agent-native **GitHub Copilot desktop app**, Copilot CLI, or third-party agents (public preview as of November 2026).
- **Broad surface support** — VS Code, Visual Studio, JetBrains IDEs, Xcode (including Xcode's coding assistant), Eclipse, Neovim, Windows Terminal, the standalone Copilot desktop app, Copilot CLI, GitHub Mobile, and the GitHub web UI.
- **Multi-vendor model catalog** — paid plans switch across **Claude 5.5 / Fable 5.2**, **GPT-6.2 Astra & Sol / GPT-6.1 Terra / GPT-6 Luna**, **Gemini 4 & 3.8 Flash**, **Grok 4.7**, **Kimi K3**, and **MAI Code 2** (as of November 2026).

## Where it fits

Copilot suits a tight inner-loop workflow: accept completions for boilerplate, use chat for targeted edits, and hand off larger refactors to agent mode while you review the diff.

```bash
# Install the GitHub Copilot CLI, then start an interactive session
curl -fsSL https://gh.io/copilot-install | bash   # or: brew install --cask copilot-cli
copilot
```

> [!NOTE]
> Treat suggestions as drafts. Always review generated code for correctness, security, and licensing before committing.

## Good to know

Copilot is freemium, as of November 2026: Free ($0) includes 2,000 completions/month and an AI Credits allowance; individual paid plans run Pro ($10/mo, 1,500 credits), Pro+ ($39/mo, 7,000 credits), and Max ($100/mo, 20,000 credits); org plans run Business ($19/seat/mo, 1,900 pooled credits/user), Enterprise ($39/seat/mo, 3,900 pooled credits/user), and pure pay-as-you-go **Copilot access** ($0 seat cost for eligible GHEC users or $10/user/mo Standalone, metered at $0.01/AI credit). Verified students get a free Student plan, and eligible verified teachers and popular open-source maintainers qualify for free Pro. Bring-your-own-key (BYOK) access — including local models via Ollama or Foundry Local without a Copilot plan — now works in Visual Studio (GA), VS Code, JetBrains, Eclipse, and Xcode (preview as of November 2026), and Copilot CLI. Comparing options? See our full [GitHub Copilot alternatives directory](/tools/github-copilot/alternatives), read [the best GitHub Copilot alternatives](/guides/comparisons/best-github-copilot-alternatives-2026) for free, open-source, and self-hosted picks, compare [GitHub Copilot vs Cursor](/guides/comparisons/github-copilot-vs-cursor) head to head against [Cursor](/tools/cursor) and [Claude Code](/tools/claude-code), or check [Claude vs GPT vs Gemini for coding](/guides/prompting/claude-vs-gpt-vs-gemini-coding) to pick the backing model.
