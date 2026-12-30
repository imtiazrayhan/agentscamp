---
title: "AI Coding Statistics 2027: The Numbers That Are Actually Sourced"
description: "Sourced AI coding statistics entering 2027 (checked Dec 30, 2026): code share, daily usage, Claude Code task mix, OSS security patches, and quality data."
seoTitle: "AI Coding Statistics 2027: Sourced Adoption, Quality & ROI Data"
author: "Imtiaz Rayhan"
date: 2026-07-01
freshness: "tier1"
updated: 2026-12-30
reviewed: 2026-12-30
color: "green"
topics: ["coding-languages", "ai-agents-systems"]
audience: ["ai-engineers"]
tags: ["statistics", "ai-coding", "data", "adoption", "research"]
featured: true
keywords: ["ai coding statistics 2027", "ai coding statistics 2026", "ai generated code percentage", "developer ai adoption statistics", "claude code statistics", "github copilot users"]
summary: "Sourced baseline entering 2027 (verified Dec 30, 2026): Stack Overflow 2026 shows >80% daily AI use and agents (66%) passing chatbots (63%); GitHub Octoverse 2026 puts >40% of PRs as agent-started; Google reports 75% AI-generated code; Anthropic's Dec 2026 Economic Index & OSS Scanner (21,337 patches, 83% human-edited) plus METR show verification gates ROI."
keyTakeaways:
  - "The code-share headline: Google reports 75% of its new code is AI-generated and engineer-approved (April 2026, up from ~25% in late 2024); GitHub Octoverse 2026 reports over 40% of formal pull requests now start with an AI agent."
  - "Daily usage is now the norm: Stack Overflow's 2026 Developer Survey shows >80% of developers using AI tools daily (~73% coding assistants/agents daily), with 31% of daily AI users spending 4+ hours/day."
  - "Agents surpassed chatbots—and coding agents expanded beyond pure code: Stack Overflow 2026 shows coding agents (66%) overtaking chatbots (63%), while Anthropic's December 15, 2026 Economic Index shows pure software-engineering sessions in Claude Code shifting from 56% (May 2026) to 45% (Oct 2026) as docs/analysis grew from 19% to 23%."
  - "Automated security patching reached production scale, yet human edits still dominate: Anthropic's December 22, 2026 OSS Scanner report logged 21,337 merged patches across 594 repos ($8.7M API spend), but maintainers merged only 17% of AI patches unchanged (49% lightly edited, 34% rewritten)."
  - "Productivity and safety evidence still hinges on verification: DORA 2026 frames AI as an organizational amplifier with a J-curve verification tax, METR's RCT found experienced devs 19% slower on early-2025 tools, and METR's December 22, 2026 embedded audit saw 85% of 861 red-team attacks bypass internal LLM blocking classifiers."
  - "Review — not writing — is the bottleneck entering 2027: GitClear measured rising code duplication across 623M changes (through June 2026), LinearB benchmarks show AI-generated PRs waiting longer in human review queues, and SpaceX closed its $60B all-stock Cursor deal in August 2026."
sources:
  - title: "Anthropic Economic Index: December 2026 Report"
    url: "https://www.anthropic.com/research/economic-index-december-2026-report"
    publisher: "Anthropic"
  - title: "OSS Scanner: Early results and updates"
    url: "https://www.anthropic.com/research/oss-scanner-dec-2026"
    publisher: "Anthropic"
  - title: "Independent Assessment of Anthropic's Agent Control and Monitoring Systems"
    url: "https://metr.org/blog/2026-12-22-anthropic-control-assessment/"
    publisher: "METR"
faq:
  - q: "What percentage of code is written by AI entering 2027?"
    a: "The best-sourced primary datapoint remains Google's CEO statement in April 2026 that 75% of the company's new code is AI-generated and approved by engineers — up from 'more than 25%' in late 2024 and 'well over 30%' in early 2025. GitHub Octoverse 2026 reported over 40% of formal PRs now start with an AI agent, and Microsoft reported 20–30% in April 2025. Industry-wide there is still no single credible percentage; one external analysis cited by Anthropic put Claude Code alone at ~4% of public GitHub commits by February 2026."
  - q: "Does AI actually make developers faster?"
    a: "The honest answer entering 2027 remains conditional. Self-reports say yes (>80% in DORA 2025 perceive gains; 69% of agent users in Stack Overflow's 2026 survey; Anthropic's December 2026 Economic Index estimates 0.3–1.0 percentage points/year added to US labor productivity since 2025, concentrated in software and data sectors). The one randomized controlled trial — METR, July 2025 — found experienced open-source developers 19% slower with early-2025 tools while believing they were ~20% faster (METR's February 2026 follow-up tilted toward a modest speedup, but confidence intervals crossed zero). DORA 2026 frames AI as an organizational amplifier whose ROI depends on testing and review."
  - q: "What's the most popular AI coding tool heading into 2027?"
    a: "By the Pragmatic Engineer survey (906 engineers, early 2026, senior-skewed): Claude Code ranked both most-used and most-loved (46% 'most loved' vs Cursor's 19% and Copilot's 9%). By raw scale, GitHub Copilot's 50M users (Microsoft, July 2026; last disclosed paid count was 4.7M in January 2026) remain the biggest footprint, and OpenAI's Codex reported 5M+ weekly active users in June 2026 — its product lead posted 25M 'active users' on August 31, a looser metric. Usage breadth, paid depth, and developer preference remain three different races."
  - q: "Where do these numbers come from?"
    a: "Every statistic on this page carries its source, date, and a quality label — primary (the organization's own announcement or data), survey (named methodology), or reported (credible press citing a primary). Widely-circulated numbers we could not trace to a credible source are deliberately omitted."
related: ["guide:claude-vs-gpt-vs-gemini-coding", "guide:vibe-coding-guide", "guide:ai-coding-agents-cli-2026", "guide:best-claude-code-agents-skills", "guide:mcp-ecosystem-statistics", "guide:ai-engineer-roadmap-2026", "guide:testing-ai-generated-code"]
---

AI-coding statistics are mostly laundered guesses — numbers that trace to an SEO listicle citing another listicle. This page is the opposite: **every figure below is dated, sourced, and labeled** (primary / survey / reported), updated **December 30, 2026** for the **2027** baseline and refreshed on a cadence. Historical 2025 and 2026 survey dates are preserved as published; numbers we couldn't trace are omitted.

## How much code does AI write?

- **75% of new code at Google** is AI-generated and engineer-approved — Sundar Pichai, Cloud Next, **April 2026** *(primary)*. The trajectory: >25% (Oct 2024) → "more than 30%" (Apr 2025) → ~50% (fall 2025) → 75%.
- **Over 40% of formal GitHub pull requests** now start with an AI agent rather than a human opening the first draft — **GitHub Octoverse 2026**, **fall 2026** *(primary)*, accelerating past Microsoft's July 2026 figure of 1 in 3 PRs involving an agent.
- **20–30% of code in Microsoft's repos** "written by software" — Satya Nadella, **April 2025** *(reported)*.
- **~4% of all public GitHub commits** authored by Claude Code, per an external analysis cited in Anthropic's Series G announcement, **February 2026** *(primary, second-hand analysis)*.
- Context for scale: GitHub logged **nearly 1 billion commits in 2025** (+25% YoY), with **1.1M+ public repos importing an LLM SDK** (+178% YoY) — Octoverse, **October 2025** *(primary)*; Octoverse **2026** kept TypeScript #1 overall with Rust surging over 160%.

## Who's using the tools

- **Over 80% of developers** use AI tools in daily work (~73% using coding assistants or agents daily), and **31% of daily AI users spend 4+ hours/day** with them — **Stack Overflow Developer Survey 2026** *(survey)*. For the first time, **coding assistants and agents (66%) surpassed general-purpose chatbots (63%)**. Usage stays concentrated close to the code: **67%** generate code in familiar areas and **61%** debug with AI, while only **20%** trust AI to deploy or operate production systems. (Baseline from SO 2025: 84% using or planning AI tools, 51% daily, 46% distrusting accuracy, 66% frustrated by "almost right" answers.)
- **90%** of tech professionals use AI at work (+14 pts YoY), median **2 hours/day** with AI — DORA, ~5,000 surveyed, **September 2025** *(survey)*; DORA's **2026** guidance shifted focus from raw adoption to measuring net ROI after verification rework.
- **85%** regularly use AI tools; 68% expect AI proficiency to become a job requirement — JetBrains State of the Developer Ecosystem, 24,534 devs, **October 2025** *(survey)*.
- **Agents specifically:** 31% of developers used AI agents in 2025 (SO 2025); by early 2026, **55%** of engineers used agents regularly — 63.5% among staff+ — Pragmatic Engineer survey, 906 respondents *(survey; self-selected, senior-skewed sample)*; and Stack Overflow 2026 confirmed agents/coding assistants overtaking standalone chat.
- **Coding agents expanded beyond pure code in H2 2026:** In the [Anthropic Economic Index ("Undercurrents")](https://www.anthropic.com/research/economic-index-december-2026-report), **December 15, 2026** *(primary)*, Claude Code sessions dedicated strictly to building, fixing, or configuring software fell from **56%** (May 2026) to **45%** (October 2026), while sessions producing documents, reports, and data analysis rose from **19%** to **23%** — showing coding harnesses becoming general engineering workbenches.
- **Multi-model switching is standard:** platform telemetry in 2026 shows over **60%** of active power users switching across multiple model families depending on whether the task is planning, drafting, or debugging. The [verification stack](/guides/testing/testing-ai-generated-code) exists because trust still lags speed.

## The tool race, by sourced metric

- **Preference:** Claude Code ranked **most-used and most-loved** (46% most-loved, vs Cursor 19%, Copilot 9%) — Pragmatic Engineer, **March 2026** *(survey)*.
- **Benchmarks:** vendor leaderboard claims (SWE-bench Verified, Terminal-Bench, Arena) are a separate race with their own harness, version and staleness caveats; [LLM Benchmarks Explained](/guides/evaluation/llm-benchmarks-explained-2026) says which number means what.
- **Scale:** GitHub Copilot reached **50M users** (Microsoft FY26 Q4 earnings, **July 29, 2026**, *primary*), up from 20M a year earlier; the last disclosed paid figure is **4.7M subscribers**, +75% YoY (January 2026) — the two are not like-for-like. The same call put GitHub at 225M users with **1 in 3 pull requests involving an agent**; ~80% of new GitHub users adopt Copilot in week one (Octoverse, *primary*). Google's Antigravity passed **2.4M weekly active users** (Alphabet Q2 call, July 22, 2026, *primary*).
- **Revenue:** Claude Code hit **$1B run-rate six months after GA** (December 2025) and **>$2.5B by February 2026**, with enterprise over half of it — Anthropic *(primary; no Claude Code breakout since)*. Cursor's annualized revenue climbed from **$2B (February)** to **$3B (late April)** — Bloomberg — to **~$4B (early June 2026)** — Forbes *(reported)*; SpaceX announced its acquisition of Cursor (Anysphere) on June 16 and **closed it on August 14, 2026**, issuing 389.3M Class A shares at a **$60.0B implied equity value** *(primary, SEC 8-K)*. OpenAI's Codex passed **5M weekly active users** (June 2, 2026, *primary*); its product lead posted **25M "active users"** on August 31 *(primary, exec social post — no time window stated, includes non-developer knowledge workers)*.
- **The builders:** Lovable confirmed **$500M ARR** as of June 2026 (up from $400M in February) and raised a **$400M Series C at a $13.3B valuation** on August 12, 2026 *(reported, company-confirmed / primary)*; Bolt went **$0→$20M ARR in two months** post-launch *(reported, founder on record)*.

## What it does to productivity, security, and quality

The honest section. **For:** DORA 2025 found AI adoption *positively associated with delivery throughput* for the first time (a reversal from 2024), >80% of practitioners perceive productivity gains *(survey)*, and Anthropic's December 15, 2026 [Economic Index](https://www.anthropic.com/research/economic-index-december-2026-report) estimates AI has added **0.3–1.0 percentage points per year** to US labor productivity since 2025, concentrated in software and data sectors, without yet visibly shifting aggregate tech unemployment *(primary)*. **The 2026 nuance:** DORA's **2026** research and ROI guidance explicitly frames AI as an **organizational amplifier** — magnifying strong CI/testing practices while exposing weak ones — and warns teams to budget for a "J-curve" verification tax before net ROI appears *(primary)*. **Against:** the METR randomized controlled trial — the only RCT on experienced developers and real tasks — measured them **19% slower** with early-2025 tools, while they believed they were ~20% faster (**July 2025**, *primary*; a **February 2026** follow-up on late-2025 tools found point estimates tilting toward a modest speedup, but with confidence intervals crossing zero — METR calls it only very weak evidence). **Quality, security patching & oversight reality:**

- **Code duplication and review queues:** GitClear's analyses — 211M changed lines through 2024, and a June 2026 follow-up over 623M changes — find code duplication rising sharply in the AI era (block duplication up 81% from 2023 to 2026 year-to-date; refactoring down to 3.8% of changes) *(primary, vendor research — affiliation disclosed)*; LinearB's 2026 benchmarks show AI-generated PRs waiting longer in human review queues, shifting the bottleneck from code generation to code review.
- **Automated security patching still requires human edits:** In Anthropic's two-month [OSS Scanner](https://www.anthropic.com/research/oss-scanner-dec-2026) production report (**December 22, 2026**, *primary*; [full breakdown](/news/2026-12-24-anthropic-oss-scanner-results-github-advisories)), scanning **594 open-source repos** (Oct 15–Dec 15, 2026) produced **85,077 reports** and **21,337 merged patches** (25% overall; 36% of high/critical with a 4.7-day median fix time) at **$8.7M in API spend** (`$79`/report; `$550`/high-or-critical). External CVD auditors confirmed 99% of sampled high/critical findings vs. 76% of low-severity findings. Although **84%** of reports shipped with a Claude-vetted patch, maintainers merged only **17% unchanged** (**49%** lightly edited, **34%** rewritten)—while unchanged Claude patches saw a **0.5%** size-controlled 14-day revert rate vs. **2.3%** for maintainer fixes (with maintainers hand-writing harder fixes).
- **LLM monitors are not a standalone security boundary:** In [METR's December 22, 2026 embedded audit](https://metr.org/blog/2026-12-22-anthropic-control-assessment/) of Anthropic's internal agent deployments (**Oct–Nov 2026**, *primary*; [analysis](/news/2026-12-23-metr-anthropic-agent-control-alignment-assessment)), **85% of 861 injected red-team attacks** evaded internal blocking classifiers and **94%** of stage-1 async alerts dropped during LLM summarization before reaching humans—reinforcing why deterministic CI tests, sandboxes, and least-privilege permissions matter more than probabilistic oversight heading into 2027.

The synthesis this page stands behind entering 2027: **adoption is real and enormous; measured productivity and safety remain conditional** — on task, skill, and above all on the [verification practices](/guides/workflow/ai-code-review-workflow) that separate speed from [slop](/glossary/ai-slop).

## Continue exploring

- [Augment Code](/tools/augment-code) — AI coding assistant built for large, real-world codebases — a Context Engine that indexes the whole repo, with agents, chat, and completions in IDEs and a CLI.
- [Trae](/tools/trae) — Trae is an AI-native IDE from ByteDance — a VS Code-style editor with a built-in Builder agent and an autonomous SOLO mode that writes code across a project.
