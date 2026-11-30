---
name: "CodeRabbit"
description: "An AI code reviewer that posts line-by-line feedback and summaries on every pull request."
seoDescription: "CodeRabbit is an AI code reviewer that posts line-by-line feedback and summaries on every pull request — features, pricing, and closest alternatives."
date: 2026-06-03
updated: 2026-11-30
reviewed: 2026-11-30
url: "https://www.coderabbit.ai"
pricing: "freemium"
category: "review"
color: "orange"
topics: ["review-qa"]
audience: ["developers"]
tags: ["code-review", "pr", "ci"]
featured: false
related: ["agent:code-reviewer", "command:review-pr"]
alternativeTo: ["greptile", "qodo", "github-copilot"]
summary: "CodeRabbit is an AI code reviewer that installs as a bot on GitHub, GitLab, Azure DevOps, or Bitbucket and comments on every pull request automatically: a summary and walkthrough plus line-by-line suggestions flagging likely bugs, edge cases, and style issues. You reply to it in the PR thread, tune it via .coderabbit.yaml, and it learns from your feedback."
faq:
  - q: "What is CodeRabbit?"
    a: "CodeRabbit is an AI reviewer that installs as a bot on your Git host and comments on every pull request automatically. When a PR opens or updates, it posts a high-level summary and walkthrough, then leaves line-by-line suggestions on the diff — flagging likely bugs, missing edge cases, and style issues — and you can reply to it in the review thread."
  - q: "How much does CodeRabbit cost?"
    a: "Plans, as of November 2026 from coderabbit.ai/pricing: the free open-source plan gives public repositories free reviews forever, and every paid plan opens with a 14-day trial (only PR-creating developers count toward seats). Essentials (formerly Pro) is $30/dev/month ($24 annually) for agentic PR and CLI reviews, one-click fixes, learnings, SAST/linters, Jira/Linear, and API/MCP server access. Team (formerly Pro Plus) is $60/dev/month ($48 annually), adding triage, multi-repo analysis, custom pre-merge checks, unit-test generation, and merge-conflict resolution. Advanced is $90/dev/month ($72 annually), adding Blast Radius Audit, Architecture Impact Review, Security Merge Blocking, and continuous security monitoring; Enterprise is custom-priced with SSO, custom RBAC, audit logging, and self-hosting. Usage-based add-ons meter separately: $0.25 per reviewed file past plan limits, $1 per credit for CodeRabbit Agent (tasks consume ~1 to 12 credits depending on scope), and per-scan usage billing for CodeRabbit Deep Scan."
  - q: "How do I use CodeRabbit?"
    a: "It runs on the server, so there is nothing to add to your editor or CI — once installed, every PR gets reviewed. You interact in the PR thread with commands like @coderabbitai Generate unit tests for the changed functions, ask why a comment was made, or tell it a pattern is intentional so it remembers. It reviews but does not merge — a human still approves and merges."
---

CodeRabbit is an AI reviewer that installs as a bot on your Git host and comments on every pull request automatically. When a PR opens or updates, it posts a high-level summary and walkthrough of the change, then leaves line-by-line suggestions on the diff — flagging likely bugs, missing edge cases, and style issues — the same way a human reviewer would in the review thread.

It is aimed at teams that want a consistent first-pass review on every PR without waiting on a human, and at maintainers who want to start free — public repositories get CodeRabbit's reviews at no cost, and every paid plan opens with a 14-day trial. It runs on the server, so there is nothing to add to your editor or CI to get a review.

## Highlights

- **PR summaries and walkthroughs** — every pull request gets a generated description, a file-by-file walkthrough, and an optional sequence/architecture diagram of what changed.
- **Line-by-line review comments** — actionable suggestions on the diff with one-click committable fixes, plus a "Fix with AI" handoff for larger changes.
- **Conversational review** — reply to the bot in the PR thread to ask why a comment was made, request a re-review, or have it open an issue from the discussion.
- **Learnings** — it remembers feedback you give it (e.g. "we allow this pattern") and applies those preferences on future PRs across the repo.
- **Configurable guidelines** — a `.coderabbit.yaml` lets you set path-based and AST-based rules, and it runs 40+ static analysis and linting tools as part of each review.
- **Multi-platform, API & MCP** — works on GitHub, GitLab, Azure DevOps, and Bitbucket, with IDE and CLI review modes plus the CodeRabbit API and MCP server included across paid plans (for GitHub Cloud orgs).
- **Security & Deep Scan** — Advanced adds Blast Radius Audit, Architecture Impact Review, attack-surface visibility, and Security Merge Blocking, while **CodeRabbit Deep Scan** runs on-demand or scheduled full-codebase security scans that grade exploitability and verify fixes.

## In an AI-assisted workflow

CodeRabbit sits between "open PR" and "request human review." When an agent like Claude Code or Cursor generates a branch, CodeRabbit reviews the resulting PR automatically, so machine-written diffs get a second pass before a teammate looks. You interact with it directly in the PR thread:

```text
@coderabbitai Why is this comment flagged as a race condition?
@coderabbitai Generate unit tests for the changed functions.
@coderabbitai This pattern is intentional in our codebase — remember it.
```

> [!TIP]
> Commit a `.coderabbit.yaml` early. Encoding your conventions as path instructions cuts noise on the first few PRs far faster than dismissing comments one at a time.

## Good to know

Plans, as of November 2026 from coderabbit.ai/pricing: the free open-source plan gives public repositories on GitHub and GitLab free reviews forever, every paid plan opens with a 14-day trial, and only developers who create PRs count toward seats. Essentials (formerly Pro) is $30/developer/month, or $24 billed annually, carrying agentic PR and CLI reviews, one-click fixes, learnings, coding-agent loops, linters/SAST tools, Jira/Linear integrations, and API/MCP server access. Team (formerly Pro Plus) is $60/developer/month, or $48 annually, adding triage, multi-repo analysis, custom pre-merge checks, unit-test generation, merge-conflict resolution, and higher limits. Advanced is $90/developer/month, or $72 billed annually, adding Blast Radius Audit, Architecture Impact Review, attack-surface visibility, Security Merge Blocking, and continuous security monitoring; Enterprise is custom-priced with SSO, custom RBAC, audit logging, Admin APIs, self-hosting, and an SLA. Usage-based add-ons meter separately: review overages at $0.25 per reviewed file, **CodeRabbit Agent** at **$1 per credit** (replacing the earlier per-minute rate; tasks range from ~1 credit for a Slack question to 4–12 for automations), and **CodeRabbit Deep Scan** billed per full-codebase scan. It reviews but does not merge — a human still approves and merges.

Pair automated PR reviews with our local [Code Reviewer agent](/agents/quality-security/code-reviewer) and [/review-pr command](/commands/review/review-pr) before pushing, or compare [CodeRabbit alternatives](/tools/coderabbit/alternatives).
