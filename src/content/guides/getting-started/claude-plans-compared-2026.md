---
title: "Claude Free vs Pro vs Max vs Ultra vs Team (2026): Prices, API Credits & Break-Even Math"
description: "Compare every Claude plan as of December 2026: Free, Pro, Max, Ultra, Team, and Enterprise prices, bundled API credit exclusions, and break-even math."
seoTitle: "Claude Plans Compared (2026): Pro, Max, Ultra, Team & API Credit Math"
seoDescription: "Compare Claude Free, Pro, Max, Ultra, Team & Enterprise (Dec 2026): bundled API credit exclusions, $500 Team cap, Enterprise break-even math & calculator."
author: "Imtiaz Rayhan"
date: "2026-09-10"
updated: "2026-12-25"
reviewed: "2026-12-25"
freshness: "tier1"
color: "green"
depth: "cornerstone"
topics: ["ai-at-work", "workflow-prompting"]
audience: ["developers", "sales", "founders", "marketers"]
tags: ["claude", "pricing", "plans", "pro", "max", "ultra", "team", "enterprise", "comparison"]
featured: true
keywords: ["Claude pricing 2026", "Claude Pro vs Max", "Claude Max vs Ultra", "Claude Team vs Enterprise", "Claude bundled API credits", "Claude plans compared"]
summary: "As of Dec 2026: Free $0, Pro $20/mo ($17 annual), Max $100/mo ($100 API credits), Ultra $200/mo ($200 API credits, no 5h cap verified), Team $25/$20 Std & $125/$100 Prem ($500 pool cap), usage-based Enterprise $20/seat + API. Bundled API credits exclude Claude Code; Enterprise beats annual Team Premium only below $80/seat usage."
keyTakeaways:
  - "Every paid Claude tier unlocks the same core surfaces (Claude Code, unified Cowork, Claude in Chrome, and Microsoft 365 add-ins); higher plans buy usage multipliers, relaxed five-hour limits, bundled platform API credits, and org governance."
  - "Max ($100/mo) and Ultra ($200/mo) bundle $100 and $200/mo in Claude Platform API credits, and Team pools $20/Standard + $100/Premium up to a $500/mo hard cap—but Anthropic's monthly API credits policy explicitly excludes Claude Code, consumer extra usage, and third-party cloud platforms (Bedrock, Vertex, Foundry)."
  - "In an illustrative solo calculation, $100/mo of eligible Claude API or Agent SDK traffic drops Max to $100.00/mo net (-$20.00 vs Pro+API), whereas $100/mo of excluded headless Claude Code CLI spend leaves Max at $200.00/mo (+$80.00 vs Pro+API)."
  - "For verified daily Claude Code users, the operational jump from Max ($100/mo) to Ultra ($200/mo, formerly Max 20x) is removing standard five-hour session throttling alongside doubling weekly headroom to 10x Pro."
  - "On annual billing, current usage-based self-serve Enterprise ($20/seat/mo + 100% API usage, 20-seat minimum, $0 bundled API credits) never undercuts annual Team Standard ($20/seat/mo) for positive usage; it only undercuts annual Team Premium ($100/seat/mo) below $80/seat/mo API usage ($55/seat/mo across 20 seats if Team's $500 API pool is used)."
  - "Following the December 21, 2026 launch of Opus 5.6 and Sonnet 5.6, Sonnet 5.6 is the Free default, runs roughly 10% higher at default effort in Claude Code per Anthropic's launch report, and both 5.6 models start off on Enterprise at launch before auto-updating January 5, 2027 unless admins opt out."
faq:
  - q: "Do the monthly API credits bundled with Claude Max, Ultra, and Team cover Claude Code?"
    a: "No. Per Anthropic's December 2026 Monthly API credits Help Center policy, bundled credits ($100/month on Max, $200/month on Ultra, and $20/Standard or $100/Premium seat on Team pooled up to $500/month) apply only to the Claude API (Messages and Message Batches), Console Playground, Claude Managed Agents, and the Claude Agent SDK. They explicitly exclude Claude Code, consumer extra usage, and third-party clouds such as AWS Bedrock, Google Cloud Vertex AI, or Microsoft Foundry. New subscribers must wait 7 days on an eligible plan before claiming, and unused credits expire monthly with zero rollover."
  - q: "How much does Claude Pro cost compared with Max and Ultra in December 2026?"
    a: "As of December 25, 2026, Claude Pro is $20/month billed monthly or $200/year billed annually ($17/month display rate; $16.67/month exact). Max ($100/month, monthly only) provides 5x Pro usage across five-hour and weekly windows plus $100/month in eligible platform API credits. Ultra ($200/month, monthly only, formerly Max 20x) provides 10x Pro weekly usage, removes standard five-hour limits for verified accounts, and bundles $200/month in eligible platform API credits."
  - q: "Does the Claude Free plan include Claude Code, Cowork, or Claude Design?"
    a: "Free ($0) includes Claude Sonnet 5.6 (default since December 21, 2026) and Haiku 5.5, web search, code execution and file creation, Skills including custom ZIP uploads, connectors, memory, up to 5 Projects, and Claude Design, Docs, and Slides. Free does not include Claude Code, unified Cowork agent tasks, Opus/Fable models, Claude in Chrome, or the Microsoft 365 add-ins."
  - q: "When is Claude Enterprise cheaper than Claude Team?"
    a: "On annual billing, current usage-based self-serve Enterprise ($20/seat/month plus 100% of token usage billed at API rates, 20-seat minimum, $0 bundled API credits) is never cheaper than annual Team Standard ($20/seat/month, 2–150 seats) for any positive usage. Against annual Team Premium ($100/seat/month), usage-based Enterprise saves money only when a power user's API-equivalent consumption stays below $80/seat/month (or below $55/seat/month across 20 seats if the org fully uses Team's $500 monthly API credit pool). Daily coding teams averaging $150 to $250/month per developer at API rates pay substantially less on mixed Team seats unless they exceed 150 seats or require SCIM, audit logs, Compliance API, CMEK, or HIPAA-ready terms."
  - q: "How does the $500 monthly Team API credit pool cap work?"
    a: "Team workspaces accrue $20/month per Standard seat and $100/month per Premium seat into one shared monthly Claude Platform API credit balance, hard-capped at $500/month regardless of team size. Five Premium seats (or 25 Standard seats) saturate the $500 cap; additional seats add $0 in extra platform API credits. Unused credits expire at the end of each monthly cycle."
  - q: "Which Claude plan should a developer start on for Claude Code?"
    a: "Start on monthly Pro ($20) while verifying context hygiene (trimming unused MCP servers, clearing threads between tasks, and reserving Opus for hard design or debugging steps). Move to Max ($100/month) when clean sessions still hit five-hour caps twice a week—or immediately if you already spend $80 to $100/month on eligible direct Claude API or Agent SDK calls. Move to Ultra ($200/month) when parallel Claude Code sessions trip Max's five-hour window, or if your eligible platform API spend already reaches $200/month."
related: ["guide:claude-cowork-guide", "guide:claude-code-usage-limits", "guide:claude-subscription-vs-api-in-ci", "guide:claude-knowledge-work-plugins", "guide:choosing-the-right-model", "guide:llm-api-pricing-2026", "guide:mcp-server-token-overhead-benchmark", "tool:claude", "tool:claude-cowork", "tool:claude-design", "tool:claude-for-excel", "tool:claude-for-chrome", "tool:claude-code"]
sources:
  - title: "Claude pricing"
    url: "https://claude.com/pricing"
    publisher: "Anthropic"
  - title: "What is the Max plan?"
    url: "https://support.claude.com/en/articles/11049741-what-is-the-max-plan"
    publisher: "Anthropic"
  - title: "What is the Ultra plan?"
    url: "https://support.claude.com/en/articles/17728952-what-is-the-ultra-plan"
    publisher: "Anthropic"
  - title: "Monthly API credits for Max, Ultra, and Team plans"
    url: "https://support.claude.com/en/articles/17154008-monthly-api-credits-for-max-ultra-and-team-plans"
    publisher: "Anthropic"
  - title: "What is the Team plan?"
    url: "https://support.claude.com/en/articles/9266767-what-is-the-team-plan"
    publisher: "Anthropic"
  - title: "What is the Enterprise plan?"
    url: "https://support.claude.com/en/articles/9797531-what-is-the-enterprise-plan"
    publisher: "Anthropic"
  - title: "Use Claude Code with your Team or Enterprise plan"
    url: "https://support.claude.com/en/articles/11845131-use-claude-code-with-your-team-or-enterprise-plan"
    publisher: "Anthropic"
  - title: "Use Claude Code with your Pro, Max, or Ultra plan"
    url: "https://support.claude.com/en/articles/11145838-use-claude-code-with-your-pro-max-or-ultra-plan"
    publisher: "Anthropic"
  - title: "How do usage and length limits work?"
    url: "https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work"
    publisher: "Anthropic"
  - title: "Manage usage credits for paid Claude plans"
    url: "https://support.claude.com/en/articles/12429409-manage-usage-credits-for-paid-claude-plans"
    publisher: "Anthropic"
  - title: "Claude Fable models on your plan"
    url: "https://support.claude.com/en/articles/15424964-claude-fable-models-on-your-plan"
    publisher: "Anthropic"
  - title: "Introducing Claude Opus 5.6 and Claude Sonnet 5.6"
    url: "https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6"
    publisher: "Anthropic"
  - title: "Claude API Pricing"
    url: "https://platform.claude.com/docs/en/about-claude/pricing"
    publisher: "Anthropic"
  - title: "Claude Sonnet 5.6 Migration Guide"
    url: "https://platform.claude.com/docs/en/models/sonnet-5-6/migration-guide"
    publisher: "Anthropic"
  - title: "Manage costs effectively"
    url: "https://code.claude.com/docs/en/costs"
    publisher: "Anthropic"
  - title: "Get started with Claude Cowork"
    url: "https://support.claude.com/en/articles/13345190-get-started-with-claude-cowork"
    publisher: "Anthropic"
  - title: "Get started with Claude Design"
    url: "https://support.claude.com/en/articles/14604416-get-started-with-claude-design"
    publisher: "Anthropic"
  - title: "Use Claude for Excel"
    url: "https://claude.com/docs/office-agents/excel"
    publisher: "Anthropic"
  - title: "Get started with Claude in Chrome"
    url: "https://support.claude.com/en/articles/12012173-get-started-with-claude-in-chrome"
    publisher: "Anthropic"
  - title: "Use skills in Claude"
    url: "https://support.claude.com/en/articles/12512180-use-skills-in-claude"
    publisher: "Anthropic"
  - title: "Claude Changelog"
    url: "https://claude.com/changelog"
    publisher: "Anthropic"
  - title: "Claude Platform release notes"
    url: "https://platform.claude.com/docs/en/release-notes/overview"
    publisher: "Anthropic"
---

Most people pick the wrong Claude tier because they compare feature checkboxes instead of net monthly cost after credit exclusions and seat math. As of **December 25, 2026**, every paid plan—from **$20/month Pro** through **Enterprise**—unlocks the same core product lineup: [Claude Code](/tools/claude-code), unified [Claude Cowork](/tools/claude-cowork) agent tasks (merged into regular Claude chat on September 16, 2026), [Claude in Chrome](/tools/claude-for-chrome), and the Microsoft 365 add-ins.

What actually separates **Pro ($20/month)**, **Max ($100/month)**, **Ultra ($200/month, formerly Max 20x)**, **Team ($25/$20 Standard and $125/$100 Premium)**, and **usage-based Enterprise ($20/seat/month annual plus 100% API-rate usage)** is usage headroom, five-hour throttling rules, **which workloads qualify for bundled platform API credits**, and organizational compliance controls. Use the **interactive Claude plan picker** above for a quick starting tier, then verify the real break-even math below before paying for credits your workload cannot redeem—or signing an Enterprise contract that doubles your monthly engineering bill.

In an illustrative solo workload with $100/month in eligible Claude API or Agent SDK spend and $0 in headless Claude Code CLI spend, the offline Node.js calculation outputs max (monthly): $100.00/mo ($100.00 credit, -$20.00 vs Pro+API). When that same $100/month comes from headless Claude Code CLI jobs in CI—which Anthropic excludes from bundled platform API credits—the calculation reverses to max (monthly): $200.00/mo ($0.00 credit, +$80.00 vs Pro+API).

These deterministic offline calculations model December 2026 published Anthropic subscription prices and bundled API credit rules under stated spend and seat assumptions and cannot establish unpublished five-hour or weekly message caps, actual team token consumption, or live invoices.

**Last verified: December 25, 2026.** Every plan price, credit exclusion, seat minimum, and model entitlement on this page was verified against [claude.com/pricing](https://claude.com/pricing), Anthropic's Help Center, and Anthropic's December 2026 platform documentation. Prices are in USD, exclude tax, and remain subject to change at Anthropic's discretion. This is the single canonical page on AgentsCamp that states Claude subscription plan prices; role guides link here rather than duplicating volatile numbers. For raw per-million-token API rates across vendors, see [LLM API pricing in 2026](/guides/advanced/llm-api-pricing-2026).

## The plans at a glance (December 2026)

Every current consumer and organizational Claude tier sits on one compact schedule verified against [Claude pricing](https://claude.com/pricing), [What is the Max plan?](https://support.claude.com/en/articles/11049741-what-is-the-max-plan), [What is the Ultra plan?](https://support.claude.com/en/articles/17728952-what-is-the-ultra-plan), [What is the Team plan?](https://support.claude.com/en/articles/9266767-what-is-the-team-plan), and [What is the Enterprise plan?](https://support.claude.com/en/articles/9797531-what-is-the-enterprise-plan):

*Table 1: Documented Claude subscription tiers, billing cadences, usage multipliers, and bundled API credit caps as of December 25, 2026.*

| Plan | Price | Limits & credits |
| --- | --- | --- |
| **Free** | $0 | Base caps; $0 API |
| **Pro** | $20/mo ($200/yr) | ~5× Free; $0 API |
| **Max** | $100/mo only | 5× Pro; $100 API* |
| **Ultra** | $200/mo only | 10× wk, no 5h**; $200* |
| **Team Std** | $25/mo ($20 yr) | 1.25× Pro; $20 pool* |
| **Team Prem** | $125/mo ($100 yr) | 6.25× Pro; $100 pool* |
| **Enterprise** | $20/seat yr + API | Metered API; $0 API |

*\*Per [Monthly API credits for Max, Ultra, and Team plans](https://support.claude.com/en/articles/17154008-monthly-api-credits-for-max-ultra-and-team-plans), bundled platform API credits on Max, Ultra, and Team (pooled up to a `$500/month` workspace cap) cover the Claude API, Console Playground, Managed Agents, and Claude Agent SDK only—never Claude Code, consumer extra usage, or third-party cloud platforms. \*\*No five-hour session limit applies to verified Ultra accounts; Team supports 2–150 mixable seats; usage-based self-serve Enterprise starts at `$20/seat/month` billed annually with a 20-seat minimum (sales-assisted contracts start at 50 seats, and legacy seat-based Enterprise contracts use fixed seat allowances).*

Two naming and release updates explain why older 2026 comparison tables mislabel these tiers. First, Anthropic renamed **Max 20x** to **Ultra** while keeping the `$200/month` monthly-only web price ([What is the Ultra plan?](https://support.claude.com/en/articles/17728952-what-is-the-ultra-plan)), shifting the headline benefit from a raw multiplier to removing standard five-hour caps for verified accounts. Second, on **December 21, 2026**, Anthropic [launched Claude Opus 5.6 and Sonnet 5.6](/news/2026-12-22-anthropic-claude-opus-5-6-sonnet-5-6): Sonnet 5.6 became the default model for Free accounts, while both models rolled out to Pro, Max, Ultra, Team, and Claude Code—and started disabled by default on Enterprise at launch until an owner enables them (or automatic updates apply January 5, 2027 unless opted out).

## Core features and model access across tiers

Because every paid plan unlocks the same productivity surfaces, separate individual tiers from organizational tiers so the real boundaries stay legible on any screen.

### Individual plans: Free vs Pro vs Max vs Ultra

*Table 2: Documented feature and model entitlements across individual Claude tiers verified December 25, 2026 against Anthropic's Help Center and [Claude changelog](https://claude.com/changelog).*

| Feature | Free | Pro, Max & Ultra |
| --- | --- | --- |
| [Claude Code](/tools/claude-code) | No | Yes (5× Max, 10× wk Ultra) |
| [Cowork](/tools/claude-cowork) tasks | No | Yes (unified in chat) |
| [Design](/tools/claude-design), Docs, Slides | Yes | Yes |
| [Excel](/tools/claude-for-excel) & M365, [Chrome](/tools/claude-for-chrome) | No | Yes |
| [Skills](/guides/skills/claude-skills-on-claude-ai-and-api) & ZIPs | Yes | Yes |
| [Projects](/guides/comparisons/chatgpt-projects-vs-claude-projects) | Up to 5 | Unlimited |
| [Connectors](/glossary/ai-connectors) & [Memory](/glossary/agent-memory) | Yes | Yes |
| Core models | Sonnet 5.6, Haiku 5.5 | + Opus 5.6 |
| Fable 5.2 | No | Credits (Pro); ≤50% wk (Max, Ultra) |
| Computer use | No | Yes |

Notice four boundaries that frequently surprise new subscribers:

- **[Claude Design](/tools/claude-design), Docs, and Slides** live inside unified Claude chat and ship on **every tier including Free** ([Get started with Claude Design](https://support.claude.com/en/articles/14604416-get-started-with-claude-design)). On standard Enterprise workspaces Design is on by default (while organization-wide custom Design systems start off until an Owner enables them under **Organization settings > Artifacts**); in HIPAA-ready Enterprise environments, Design is excluded from BAA coverage, so keep Protected Health Information (PHI) out of Design workflows.
- **[Skills](/glossary/agent-skills)**, including uploading custom ZIP packages, work on the Free plan ([Use skills in Claude](https://support.claude.com/en/articles/12512180-use-skills-in-claude)), though Free lacks Claude Code and Cowork where multi-step skills do their heaviest lifting. See [What Are Claude Skills?](/guides/skills/what-are-claude-skills) for how skills load.
- **[Claude for Excel](/guides/analytics/claude-for-excel-guide)** ships alongside Word, PowerPoint, and Outlook under Microsoft 365 add-ins on every paid plan ([Use Claude for Excel](https://claude.com/docs/office-agents/excel), requiring admin enablement on Team and Enterprise), alongside [Claude in Chrome](https://support.claude.com/en/articles/12012173-get-started-with-claude-in-chrome) and [Claude Cowork](https://support.claude.com/en/articles/13345190-get-started-with-claude-cowork).
- **Fable 5.2** (Anthropic's `$8/$40` frontier model per [Claude API Pricing](https://platform.claude.com/docs/en/about-claude/pricing)) is gated differently per tier under [Claude Fable models on your plan](https://support.claude.com/en/articles/15424964-claude-fable-models-on-your-plan): pay-as-you-go usage credits on Pro, Team Standard, and legacy seat-based Enterprise Standard seats; up to 50% of weekly limits on Max, Ultra, Team Premium, and legacy seat-based Enterprise Premium seats; and direct API-rate metering (with no 50% weekly cap) on current usage-based Enterprise plans.

### Organization plans: Team vs Enterprise

*Table 3: Documented governance, sharing, and billing boundaries across Team and Enterprise plans verified December 25, 2026 against [What is the Team plan?](https://support.claude.com/en/articles/9266767-what-is-the-team-plan), [What is the Enterprise plan?](https://support.claude.com/en/articles/9797531-what-is-the-enterprise-plan), and [Claude Platform release notes](https://platform.claude.com/docs/en/release-notes/overview).*

| Area | Team | Enterprise |
| --- | --- | --- |
| Seats | 2–150 mixed | 20+ online (50+ sales) |
| Usage | 1.25× / 6.25× Pro | Metered API (or legacy) |
| API credits | $20/$100 ($500 cap) | $0 bundled |
| Auth & org | Shared Projects, SSO | + SCIM, audit logs |
| Privacy | No training by default | + Compliance API, CMEK, HIPAA* |
| Fable 5.2 | Credits / ≤50% wk | API rates* |
| 5.6 models | On by default | Off at launch (Jan 5 auto) |
| Computer use | Beta | Beta |

*\*Enterprise HIPAA-ready activation is available to eligible organizations (including self-serve BAA acceptance under Organization settings > Data and privacy > HIPAA Compliance, while local Claude Code and Cowork require the Primary Owner's HIPAA configuration and Claude Design stays outside BAA coverage). Customer-Managed Encryption Keys (CMEK) require account-team/support provisioning. On legacy seat-based Enterprise contracts, Fable follows Standard (usage credits) and Premium (≤50% weekly cap) rules.*

Enterprise also adds custom data-retention windows, US-only inference, Analytics API reporting, and—added in December 2026 per [Claude Platform release notes](https://platform.claude.com/docs/en/release-notes/overview)—Compliance API project deletion and Admin API Project Tags. Memory starts off by default for Team and Enterprise workspaces until enabled by admins, and Enterprise Organization Owners govern [Claude Cowork](https://support.claude.com/en/articles/13345190-get-started-with-claude-cowork) enablement, network egress, web search, and Chrome permissions centrally.

## Bundled API credits: the Claude Code exclusion that breaks Max and Ultra math

Per Anthropic's December 2026 policy in [Monthly API credits for Max, Ultra, and Team plans](https://support.claude.com/en/articles/17154008-monthly-api-credits-for-max-ultra-and-team-plans), three subscription tiers bundle recurring monthly Claude Platform API credits (also summarized in [What is the Max plan?](https://support.claude.com/en/articles/11049741-what-is-the-max-plan), [What is the Ultra plan?](https://support.claude.com/en/articles/17728952-what-is-the-ultra-plan), and [What is the Team plan?](https://support.claude.com/en/articles/9266767-what-is-the-team-plan)):

- **Max:** `$100/month`
- **Ultra:** `$200/month`
- **Team:** `$20/month` per Standard seat plus `$100/month` per Premium seat, pooled into one monthly balance **hard-capped at `$500/month`** (including discounted Team plans for nonprofits and scientists)
- **Free, Pro, and Enterprise:** `$0/month` (ineligible)

Earlier summaries—including a prior edition of this guide—treated those bundled credits as a blanket offset for any Anthropic Console bill, including headless Claude Code in CI. **That assumption fails on Anthropic's documented credit terms.** Under [Monthly API credits for Max, Ultra, and Team plans](https://support.claude.com/en/articles/17154008-monthly-api-credits-for-max-ultra-and-team-plans):

1. **What bundled credits cover:** Direct Claude API calls (Messages API and Message Batches API), the Console Playground, Claude Managed Agents, and applications built on the Claude Agent SDK.
2. **What bundled credits explicitly exclude:** **Claude Code** (terminal CLI, IDE extensions, desktop, and web), pay-as-you-go extra usage credits inside consumer or team Claude apps ([Manage usage credits for paid Claude plans](https://support.claude.com/en/articles/12429409-manage-usage-credits-for-paid-claude-plans)), and third-party cloud platforms such as Amazon Bedrock, Google Cloud Vertex AI, and Microsoft Foundry.
3. **Timing and expiration traps:** New subscribers must stay on an eligible active plan for **7 days** before claiming credits, credits must be linked manually to a Claude Console organization on `claude.ai` (no credit card required on the Console side), and **unused credits expire every billing cycle with zero rollover**.

Look at how sharply that single exclusion flips solo developer math across monthly billing (`Pro $20`, `Max $100`, `Ultra $200`):

*Table 4: Illustrative solo monthly net spend across Pro, Max, and Ultra under eligible direct Claude API/Agent SDK traffic versus excluded headless Claude Code CLI spend (modeled offline via `experiment.mjs` from December 2026 Anthropic list prices).*

| Scenario | Net (credit) | vs Pro |
| --- | --- | ---: |
| Pro ($20) + $100 API | $120.00 ($0) | $0.00 |
| Max ($100) + $0 API | $100.00 ($0) | +$80.00 |
| Max + $100 elig API | $100.00 ($100) | -$20.00 |
| Max + $100 Code CI | $200.00 ($0) | +$80.00 |
| Max + $60 API + $40 CI | $140.00 ($60) | +$20.00 |
| Max + $200 elig API | $200.00 ($100) | -$20.00 |
| Ultra + $200 elig API | $200.00 ($200) | -$20.00 |
| Ultra + $200 Code CI | $400.00 ($0) | +$180.00 |

Two concrete decision rules jump straight out of Table 4:

- **Eligible API spend of `$80.01+` makes Max cheaper than monthly Pro + API (`$83.34+` against annual Pro at `$200/year`); `$200+` makes Ultra tie Max dollar for dollar.** Say a developer already spends `$100/month` on automated evals, Message Batches, or a Claude Agent SDK prototype. Upgrading from `$20` monthly Pro + `$100` API (`$120.00/month`) to `$100` Max (`$100.00/month` total after applying the `$100` credit) cuts total outlay by `$20.00/month` while adding 5× interactive capacity. Once eligible platform API spend hits `$200/month`, **Ultra (`$200.00/month` flat) costs the exact same as Max (`$100` plan + `$100` overage = `$200.00/month`)** while doubling weekly headroom to 10× Pro and lifting five-hour session caps on verified accounts.
- **Excluded Claude Code CI spend never subsidizes Max or Ultra.** If your `$100/month` Console spend comes from headless Claude Code CLI runs in GitHub Actions, bundled credits contribute `$0.00`. Moving from monthly Pro + CI (`$120.00/month`) to Max + CI (`$200.00/month`) raises your bill by `+$80.00/month`. Keep CI funded in a separate capped Console workspace—see [Claude Subscription vs API in CI](/guides/advanced/claude-subscription-vs-api-in-ci) for full `--bare` auth and budget-cap math.

## Five-hour windows, weekly caps, and why heavy coders move from Max to Ultra

When your API credit math is neutral, the sole reason to step up from Pro to Max or Ultra is quota headroom—and the mechanic that interrupts working engineers first is **the five-hour rolling window**, not the weekly cap.

Per Anthropic's [How do usage and length limits work?](https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work), [Use Claude Code with your Pro, Max, or Ultra plan](https://support.claude.com/en/articles/11145838-use-claude-code-with-your-pro-max-or-ultra-plan), and [What is the Ultra plan?](https://support.claude.com/en/articles/17728952-what-is-the-ultra-plan), every surface (`claude.ai`, Desktop, mobile, Claude Code, Cowork, Claude Design, and IDE extensions) drains **one shared pool**:

- **Pro (`$20/month`) and Max (`$100/month`):** Both enforce a five-hour session limit and a weekly limit across all models. Max gives 5× Pro's allowance in both windows, plus a separate weekly cap for Fable models.
- **Ultra (`$200/month`):** Doubles weekly capacity to **10× Pro** and **removes the standard five-hour session limit for verified accounts** (newer or unverified accounts may temporarily retain a five-hour cap until automatic account and payment verification completes).

That single change—removing mid-sprint five-hour walls—is what separates Max from Ultra for engineers running parallel Claude Code worktrees or mixing heavy Cowork research jobs with interactive debugging.

Before paying `$80/month` more for Max, however, rule out three documented context leaks that drain Pro's shared pool prematurely:

1. **Startup MCP tool-schema bloat.** Every enabled MCP server injects tool definitions into every turn unless deferred. AgentsCamp's published [MCP server token overhead benchmark](/guides/mcp/mcp-server-token-overhead-benchmark) documents individual servers adding 4,000 to 7,000+ tokens on each request. Disable unused project MCP servers before assuming your plan is too small.
2. **All-day threads and un-cleared history.** Every turn resends prior conversation context; running `/clear` in Claude Code between unrelated tasks costs nothing, whereas carrying a 40-turn debug history into a new bug drains the pool rapidly (see [Claude Code usage limits explained](/guides/getting-started/claude-code-usage-limits)).
3. **Defaulting to Opus or Fable on routine edits.** Reserve Opus 5.6 and Fable 5.2 (already capped at 50% of weekly usage on Max, Ultra, and Team Premium) for architecture and gnarly root-cause debugging; keep Sonnet 5.6 or Haiku 5.5 on mechanical edits (see [Choosing the right model](/guides/getting-started/choosing-the-right-model)).

If you fix those three habits and still hit Pro's five-hour cap twice in an ordinary workweek, upgrading to Max is justified on interactive headroom alone.

## Team mixed seats, the $500 API credit cap, and the Enterprise break-even

Once two or more people work together, three arithmetic rules govern Team (`2–150` seats) and current usage-based Enterprise (`20`-seat self-serve annual minimum) bills.

### 1. Mix Standard and Premium seats instead of buying all-Premium

Per [What is the Team plan?](https://support.claude.com/en/articles/9266767-what-is-the-team-plan) and [Use Claude Code with your Team or Enterprise plan](https://support.claude.com/en/articles/11845131-use-claude-code-with-your-team-or-enterprise-plan), **every Team seat includes Claude Code and Cowork**, and limits apply **per member** rather than across a shared team bucket. Standard seats (`$20/seat/month` annual, `$25` monthly) deliver `1.25×` Pro usage; Premium seats (`$100/seat/month` annual, `$125` monthly) deliver `6.25×` Pro usage (`5×` Standard).

On a four-person startup with two daily engineers and two ops or GTM teammates, putting everyone on annual Premium costs `$400.00/month`. Mixing `2` Standard + `2` Premium seats drops seat spend to **`$240.00/month`**—saving `$160.00/month` (`$1,920/year`) while keeping identical SSO, shared Projects, admin connector controls, and no-training defaults. On a 20-person company with `8` ops/GTM staff and `12` engineers, mixing `8` Standard + `12` Premium seats costs **`$1,360.00/month`** versus `$2,000.00/month` for all-Premium—saving **`$640.00/month` (`$7,680/year`)**.

### 2. Account for the $500/month Team API credit pool cap

Under [Monthly API credits for Max, Ultra, and Team plans](https://support.claude.com/en/articles/17154008-monthly-api-credits-for-max-ultra-and-team-plans), Team seats accrue `$20/month` per Standard seat and `$100/month` per Premium seat in eligible Claude Platform API credits, **hard-capped at `$500/month` for the entire organization**. Two saturation thresholds follow immediately:

- **Five Premium seats (`5 × $100 = $500`)** saturate the monthly pool on their own.
- **Twenty-five Standard seats (`25 × $20 = $500`)** saturate the pool without any Premium seats.

On this illustrative 20-seat mixed org (`8` Standard + `12` Premium), uncapped seat math looks like `$1,360` in credits, yet actual pooled credits stop at **`$500.00/month`**—meaning once the first five Premium seats fill the `$500` ceiling, the remaining 15 seats add `$0` in additional platform API offset.

### 3. Usage-based Enterprise never beats annual Team Standard—check the $80/seat Premium cliff

Current usage-based self-serve Enterprise—documented in [Claude pricing](https://claude.com/pricing), [What is the Enterprise plan?](https://support.claude.com/en/articles/9797531-what-is-the-enterprise-plan), and [Use Claude Code with your Team or Enterprise plan](https://support.claude.com/en/articles/11845131-use-claude-code-with-your-team-or-enterprise-plan)—starts at **`$20/seat/month` billed annually (20-seat minimum, `$400/month` floor; sales-assisted contracts start at 50 seats)** with **`$0` bundled API credits**, includes Claude Code and Cowork on every seat, and bills **100% of token usage at standard API rates** ([Claude API Pricing](https://platform.claude.com/docs/en/about-claude/pricing)). *(Organizations remaining on legacy seat-based Enterprise contracts use fixed Standard and Premium seat allowances rather than pure per-token metering and need a separate contract comparison.)*

Check the exact break-even algebra for usage-based Enterprise before assuming "light chat orgs come out ahead on Enterprise":

- **Usage-based Enterprise vs. annual Team Standard (`$20/seat/month`):** Because both share the exact same `$20/seat/month` annual base, Enterprise (`$20 + u`) is **strictly more expensive than annual Team Standard for any positive usage `u > $0`**—even before counting Team Standard's `$20/seat` pooled API credits! Enterprise only undercuts *monthly* Team Standard (`$25/seat/month`) when average per-seat token usage stays below **`$5.00/seat/month`** (with `$0` eligible platform API spend).
- **Annual Team Premium (`$100/seat/month`) vs. usage-based Enterprise:** Setting `$20 + u = $100` yields an exact per-seat break-even of **`$80.00/seat/month`** in API-equivalent usage (`$105.00/seat/month` against monthly Team Premium at `$125/seat`), assuming `$0` eligible platform API spend. If a 20-seat org also consumes Team's full `$500/month` API credit pool (`$25/seat/month`), the Enterprise break-even drops further to **`$55.00/seat/month`**.

Compare that `$80` threshold against Anthropic's own [Manage costs effectively](https://code.claude.com/docs/en/costs) benchmark, which reports enterprise interactive Claude Code developers averaging roughly **`$13` per active day** (`$156`–`$260/month` over a 12-to-20 active-day month, with 90% under `$30/active day`). Put both profiles into `experiment.mjs`:

*Table 5: Illustrative 20-seat annual organization monthly spend comparing Team mixes against usage-based Enterprise (`$20/seat` + API usage, `$0` bundled credits), computed offline via `experiment.mjs` (cheaper tier bolded).*

| 20-seat mix | Team/mo | Ent./mo |
| --- | ---: | ---: |
| 8 Std ($15) + 12 Eng ($180), $400 API | **$1,360.00** (saves $1,720) | $3,080.00 |
| 20 Light ($12 ea), $0 API | **$400.00** (saves $240) | $640.00 |
| 20 Mod. ($45 ea, >Std), $0 API | $2,000.00 | **$1,300.00** (saves $700) |
| 20 Mod. ($65 ea, >Std), $500 API | **$2,000.00** (saves $200) | $2,200.00 |

Table 5 makes the Enterprise economics unmistakable: **for a 20-person company with 12 daily Claude Code engineers, usage-based Enterprise models to `$3,080.00/month`—`+$1,720.00/month` (`+126.5%`) higher than a mixed `8S+12P` Team workspace (`$1,360.00/month`).** Usage-based Enterprise saves money on pure spend only in the specific middle band where a 20+ seat org has users who consistently exceed Team Standard's `1.25×` Pro cap (forcing `$100` Premium seats on Team) yet average well under `$80/seat/month` at API token rates (for example, `$45/seat/month`, landing at `$1,300.00/month` vs. `$2,000.00/month`).

## What December 2026 model changes mean for your plan

Anthropic's December 21, 2026 [Claude Opus 5.6 and Sonnet 5.6 launch](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6) left subscription sticker prices unchanged while shifting four plan-level dynamics that affect how quickly quotas drain and which tier an enterprise admin must configure:

1. **Free tier now defaults to Sonnet 5.6.** Per the [Opus 5.6 and Sonnet 5.6 announcement](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6), casual writers, students, and designers testing Claude before paying get near-frontier Sonnet 5.6 quality on Free without upgrading—shrinking the gap between Free and Pro for low-volume users who do not need Claude Code, Cowork, or Microsoft 365 add-ins.
2. **Sonnet 5.6 runs roughly 10% higher at default effort in Claude Code despite unchanged token rates.** List API rates stay flat at `$2/$10` per million tokens for Sonnet 5.6 and `$4/$20` for Opus 5.6 across 1M context ([Claude API Pricing](https://platform.claude.com/docs/en/about-claude/pricing)). Per Anthropic's [Claude Sonnet 5.6 Migration Guide](https://platform.claude.com/docs/en/models/sonnet-5-6/migration-guide), adaptive thinking is always on for Sonnet 5.6 (requests attempting to disable thinking return a `400` error) with default `medium` effort controlled via `output_config.effort`. Separately, Anthropic's [Opus 5.6 and Sonnet 5.6 announcement](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6) reports that Sonnet 5.6 pulls more tools into context and runs roughly **10% higher per rollout** at default effort in Claude Code, while lowering effort to `low` cuts cost and still beats Sonnet 5.5. On Pro, Max, or usage-based Enterprise seats, lowering effort on mechanical refactors protects both quotas and token invoices. See [How to Budget a Coding Agent Task](/guides/advanced/coding-agent-cost-budget-retries-caching) for turn-by-turn cache math.
3. **Enterprise starts with 5.6 off at launch, with a January 5 automatic update.** Unlike consumer and Team tiers where 5.6 models rolled out automatically, Enterprise organizations start with Opus 5.6 and Sonnet 5.6 disabled under **Organization settings > Models**, and per Anthropic's [Claude changelog](https://claude.com/changelog), Enterprise access and defaults update automatically based on existing organization settings on **January 5, 2027** unless an owner opts out beforehand. On the Claude Platform API, Opus 5.6 is a Covered Model with mandatory 30-day safety and abuse-monitoring data retention by default (retained for automated monitoring, not model training). Standard/legacy Zero Data Retention (ZDR) alone does not cover Opus 5.6—API requests from non-compliant ZDR workspaces return an HTTP `400` error unless 30-day retention is enabled, the enterprise deploys Enterprise Frontier Safeguards (EFS) with customer-owned encrypted cloud bucket storage, or the organization holds an explicit Covered Model ZDR exception ([Claude Platform release notes](https://platform.claude.com/docs/en/release-notes/overview)).
4. **Ignore temporary holiday promos when sizing annual seats.** Per the [Opus 5.6 and Sonnet 5.6 announcement](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6), eligible paid accounts created before December 21, 2026 at 10 a.m. PT received up to 2× temporary holiday usage limits through **January 3, 2027 at 4 p.m. PT**. Do not evaluate whether Pro or Team Standard fits your steady-state workload during a temporary 2× window—re-check quota pressure after January 3.

## Reproduce the net-cost and break-even math offline

Save the zero-dependency script below as `experiment.mjs` and run it locally on Node.js (verified offline on Node `v26.14.0`, zero npm packages, zero network calls). Pass one JSON object containing your `plan` (`pro`, `max`, `ultra`, `team`, or `enterprise`), `billing` (`monthly` or `annual`), `eligibleApiUsd`, `claudeCodeApiUsd`, integer seat counts (`standardSeats`, `premiumSeats`), and per-seat API-equivalent estimates (`stdSeatApiEquivUsd`, `premSeatApiEquivUsd`).

The script validates every documented input boundary loudly with zero silent fallbacks: unknown keys, non-object JSON, non-finite or negative USD values across all four spend fields, non-integer seats, and org-only fields on individual plans all throw errors. It also enforces Anthropic's published billing and seat limits—rejecting `billing: "annual"` on monthly-only Max/Ultra, rejecting `billing: "monthly"` on annual-only Enterprise, restricting `team` to `2`–`150` seats (labeling Enterprise's 20-seat floor as `20-seat min Ent` for 2–19 Team seats), and requiring `>= 20` seats for self-serve `enterprise` (reporting `Team ineligible >150 seats` above Team's 150-seat cap rather than inventing a Team baseline).

```js
const raw = process.argv[2];
if (!raw) throw new Error("Pass a JSON object argument");
const cfg = JSON.parse(raw);
if (!cfg || typeof cfg !== "object" || Array.isArray(cfg)) {
  throw new Error("Input must be a JSON object");
}

const allowed = new Set([
  "plan",
  "billing",
  "eligibleApiUsd",
  "claudeCodeApiUsd",
  "standardSeats",
  "premiumSeats",
  "stdSeatApiEquivUsd",
  "premSeatApiEquivUsd",
]);
for (const k of Object.keys(cfg)) {
  if (!allowed.has(k)) {
    throw new Error(`Unknown input field: ${k}`);
  }
}

const has = (k) => Object.hasOwn(cfg, k);
const plan = has("plan") ? cfg.plan : "max";
const plans = new Set([
  "pro", "max", "ultra", "team", "enterprise",
]);
if (!plans.has(plan)) {
  throw new Error(`Unsupported plan: ${plan}`);
}

const defBill = plan === "enterprise" ? "annual" : "monthly";
const billing = has("billing") ? cfg.billing : defBill;
if (billing !== "monthly" && billing !== "annual") {
  throw new Error("billing must be monthly or annual");
}
if (
  billing === "annual" &&
  (plan === "max" || plan === "ultra")
) {
  throw new Error("Max and Ultra are monthly-only");
}
if (plan === "enterprise" && billing !== "annual") {
  throw new Error("Enterprise is annual-only");
}

const num = (k, def, isInt = false) => {
  const v = has(k) ? cfg[k] : def;
  if (typeof v !== "number" || !Number.isFinite(v) || v < 0) {
    throw new Error(`${k} must be a finite number >= 0`);
  }
  if (isInt && !Number.isSafeInteger(v)) {
    throw new Error(`${k} must be an integer`);
  }
  return v;
};

const elig = num("eligibleApiUsd", 0);
const ccApi = num("claudeCodeApiUsd", 0);
const fmt = (n) => Math.abs(n).toFixed(2);
const sgn = (n) => (n <= -1e-9 ? "-" : n >= 1e-9 ? "+" : "");

if (plan === "pro" || plan === "max" || plan === "ultra") {
  for (const k of [
    "standardSeats",
    "premiumSeats",
    "stdSeatApiEquivUsd",
    "premSeatApiEquivUsd",
  ]) {
    if (has(k)) {
      throw new Error(`${k} is not valid for ${plan}`);
    }
  }
  const proSeat = billing === "annual" ? 200 / 12 : 20;
  const seat =
    plan === "pro" ? proSeat : plan === "max" ? 100 : 200;
  const cap =
    plan === "max" ? 100 : plan === "ultra" ? 200 : 0;
  const used = Math.min(elig, cap);
  const total = seat + (elig - used) + ccApi;
  const proTotal = proSeat + elig + ccApi;
  const diff = total - proTotal;
  console.log(
    `${plan} (${billing}): $${total.toFixed(2)}/mo ` +
    `($${used.toFixed(2)} credit, ` +
    `${sgn(diff)}$${fmt(diff)} vs Pro+API)`,
  );
} else {
  const std = num("standardSeats", 0, true);
  const prem = num("premiumSeats", 0, true);
  const stdApi = num("stdSeatApiEquivUsd", 15);
  const premApi = num("premSeatApiEquivUsd", 180);
  const seats = std + prem;
  if (!Number.isSafeInteger(seats)) {
    throw new Error("Total seats out of safe range");
  }
  const ann = billing === "annual";
  const entUsage = std * stdApi + prem * premApi;

  if (plan === "team") {
    if (seats < 2 || seats > 150) {
      throw new Error("Team requires 2-150 total seats");
    }
    const tSeat =
      std * (ann ? 20 : 25) + prem * (ann ? 100 : 125);
    const pool = Math.min(500, std * 20 + prem * 100);
    const used = Math.min(elig, pool);
    const teamTotal = tSeat + (elig - used) + ccApi;
    const entSeats = Math.max(20, seats);
    const entTotal = entSeats * 20 + entUsage + elig + ccApi;
    const diff = teamTotal - entTotal;
    const lbl = seats < 20 ? "20-seat min Ent" : "annual Ent";
    console.log(
      `team (${std}S+${prem}P ${billing}): ` +
      `$${teamTotal.toFixed(2)}/mo ` +
      `($${used.toFixed(2)}/$${pool} credit, ` +
      `${sgn(diff)}$${fmt(diff)} vs ${lbl})`,
    );
  } else {
    if (seats < 20) {
      throw new Error(
        "Self-serve Enterprise requires >= 20 seats",
      );
    }
    const entTotal = seats * 20 + entUsage + elig + ccApi;
    if (seats > 150) {
      console.log(
        `enterprise (${seats} seats annual): ` +
        `$${entTotal.toFixed(2)}/mo ` +
        `($0.00 credit, Team ineligible >150 seats)`,
      );
    } else {
      const tSeat = std * 20 + prem * 100;
      const pool = Math.min(500, std * 20 + prem * 100);
      const used = Math.min(elig, pool);
      const teamTotal = tSeat + (elig - used) + ccApi;
      const diff = entTotal - teamTotal;
      console.log(
        `enterprise (${seats} seats annual): ` +
        `$${entTotal.toFixed(2)}/mo ` +
        `($0.00 credit, ${sgn(diff)}$${fmt(diff)} ` +
        `vs annual Team)`,
      );
    }
  }
}
```

Replay the two solo credit-eligibility cases, an organization comparison, a 160-seat boundary case above Team's 150-seat ceiling, and two unsupported-input checks from your shell:

```sh
# Case 1: Solo Max + $100 eligible API / Agent SDK spend
node experiment.mjs '{"plan":"max","billing":"monthly",
"eligibleApiUsd":100,"claudeCodeApiUsd":0}'

# Case 2: Solo Max + $100 excluded Claude Code CI spend
node experiment.mjs '{"plan":"max","billing":"monthly",
"eligibleApiUsd":0,"claudeCodeApiUsd":100}'

# Org case: 8 Std + 12 Prem annual Team vs Enterprise
node experiment.mjs '{"plan":"team","billing":"annual",
"standardSeats":8,"premiumSeats":12,"eligibleApiUsd":400,
"stdSeatApiEquivUsd":15,"premSeatApiEquivUsd":180}'

# Edge case: 160-seat Enterprise (above Team's 150 cap)
node experiment.mjs '{"plan":"enterprise","billing":"annual",
"standardSeats":100,"premiumSeats":60,
"stdSeatApiEquivUsd":15,"premSeatApiEquivUsd":180}'

# Unsupported inputs (exit non-zero, no silent fallback)
node experiment.mjs '{"plan":"team","billing":"annual",
"standardSeats":100,"premiumSeats":51}'
node experiment.mjs '{"plan":"enterprise","billing":"annual",
"standardSeats":0,"premiumSeats":20,
"premSeatApiEquivUsd":-10}'
```

Replaying Case 1, Case 2, and the two unsupported inputs offline on Node `v26.14.0` outputs:

```text
max (monthly): $100.00/mo ($100.00 credit, -$20.00 vs Pro+API)
max (monthly): $200.00/mo ($0.00 credit, +$80.00 vs Pro+API)
Error: Team requires 2-150 total seats
Error: premSeatApiEquivUsd must be a finite number >= 0
```

Running the two organization checks on the same Node `v26.14.0` runtime outputs `team (8S+12P annual): $1360.00/mo ($400.00/$500 credit, -$1720.00 vs annual Ent)` for the 20-seat mixed org and `enterprise (160 seats annual): $15500.00/mo ($0.00 credit, Team ineligible >150 seats)` once headcount crosses Team's 150-seat limit; running a 4-seat `2S+2P` annual Team mix outputs `team (2S+2P annual): $240.00/mo ($0.00/$240 credit, -$550.00 vs 20-seat min Ent)` so Enterprise's 20-seat self-serve floor stays explicit.

Keep what remains untested and what this automated offline calculation cannot establish visible whenever you share numbers with finance: it does not test live Anthropic Console checkout, invoicing, or token metering, does not measure Anthropic's unpublished per-five-hour or weekly message counts, cannot observe how many tokens your specific repositories or Cowork workflows burn per session, omits local sales tax or VAT, regional currency adjustments, and custom sales-assisted or legacy seat-based Enterprise contracts, and assumes you link your Console organization after the 7-day eligibility window so eligible credits actually deposit.

## Which plan to pick by role

For role-specific workflows, skills, and connectors, start at the [role hub](/for):

- **Developer:** Start on monthly Pro (`$20`) to verify [what Claude Code can do](/guides/getting-started/what-is-claude-code) and tighten context discipline—skip annual Pro until you know whether you will outgrow it in 30 days. Upgrade to Max (`$100/month`) for daily coding (especially when `$80`–`$100/month` of eligible Claude API or Agent SDK spend offsets the plan), and to Ultra (`$200/month`) once parallel worktrees trip Max's five-hour cap or eligible API spend reaches `$200/month`. Compare against raw token rates in [LLM API pricing in 2026](/guides/advanced/llm-api-pricing-2026), keep unattended CI on a capped Console key per [Claude Subscription vs API in CI](/guides/advanced/claude-subscription-vs-api-in-ci), and follow [Installing Claude Code](/guides/getting-started/installing-claude-code).
- **Founder:** Start on Pro—[Claude Cowork](/tools/claude-cowork) (see the [Cowork setup guide](/guides/getting-started/claude-cowork-guide)) handles ops, Claude Code ships MVPs, and the [knowledge-work plugins](/guides/getting-started/claude-knowledge-work-plugins) cover sales and finance. Upgrade to Max the week two five-hour limits interrupt active builds, and switch to a mixed-seat Team workspace the day a second teammate needs shared Projects. See the [founder plan breakdown](/guides/founders/which-claude-plan-for-founders) for workspace trade-offs.
- **Marketer:** Pro unlocks the [marketing plugin](/guides/marketing/claude-marketing-plugin-guide), unlimited [Projects](/guides/comparisons/chatgpt-projects-vs-claude-projects) for brand voice and campaign archives, and [Claude in Chrome](/tools/claude-for-chrome) for live page checks. Skip Max unless daily Cowork campaign runs exhaust Pro; move to Team Standard (`$20/seat` annual) once two people share brand Projects. Read the [marketer plan guide](/guides/marketing/which-claude-plan-for-marketers) for campaign limits.
- **Designer:** Evaluate [Claude Design](/tools/claude-design) (see the [Claude Design guide](/guides/design/claude-design-guide)) on Free first—it is included there. Move to Pro when Free's cap interrupts canvas iterations, Max only for continuous all-day prototyping alongside Cowork, and Team when a design system needs admin-locked governance. Check the [designer plan comparison](/guides/design/which-claude-plan-for-designers) for canvas workflows.
- **Analyst:** Pro unlocks the [Excel add-in](/guides/analytics/claude-for-excel-guide) and [data plugin](/guides/analytics/claude-data-plugin-guide). Move to Team Standard when warehouse connectors need centralized admin credentials, and Enterprise only when SCIM, audit logs, or Compliance API governance are mandatory. Compare connectors in the [data analyst plan guide](/guides/analytics/which-claude-plan-for-data-analysts).
- **Sales:** Team Standard is the baseline default for revenue teams needing shared account Projects, admin-governed CRM connectors, and no-training defaults on customer notes; Pro fits a solo rep prototyping workflows before rolling out to a team. Review seat choices in the [sales team plan guide](/guides/sales/which-claude-plan-for-sales-teams).

## Four conditions that reverse the standard recommendation

No single tier stays optimal across every compliance regime or usage pattern. Four concrete conditions reverse the headline recommendations above:

1. **Exceeding 150 seats, mandatory compliance, or uncapped API-metered Fable 5.2 reverses Team back to Enterprise.** Team stops at 150 seats. Even below 150 seats—and even when usage-based Enterprise costs `+$1,720/month` more than a mixed Team workspace on raw seat-plus-token math—organizations that require SCIM provisioning, audit logs, Compliance API project deletion, CMEK (via account-team provisioning), US-only inference, HIPAA-ready terms, or API-metered Fable 5.2 without Team Premium's 50% weekly cap need Enterprise. Budget Enterprise's `$20/seat` annual base plus per-user and org API spend caps set by admins.
2. **A 20+ seat org of moderate power users (`< $80/seat/month` API usage) reverses all-Premium Team back to Enterprise.** If 20 analysts or engineers consistently trip Team Standard's `1.25×` Pro cap—forcing `$100/seat` annual Team Premium seats (`$2,000/month`)—yet each averages `$45/seat/month` at API rates with `$0` platform API spend, usage-based Enterprise drops the monthly bill to `$1,300.00/month` (`-$700.00/month`, `-35.0%`). Pull actual API-equivalent usage before assuming Team Premium always wins.
3. **API spend concentrated in Claude Code CLI, CI, or cloud providers reverses the Max/Ultra credit offset.** Because [Monthly API credits for Max, Ultra, and Team plans](https://support.claude.com/en/articles/17154008-monthly-api-credits-for-max-ultra-and-team-plans) exclude Claude Code, extra consumer usage, Bedrock, Vertex, and Foundry, a solo developer spending `$100/month` on headless CI runs loses `$80.00/month` by upgrading to Max strictly for the credits. Stay on the smallest subscription tier your interactive coding requires and fund automated CI directly in a separate capped Console workspace or via cloud OIDC.
4. **Spiky, infrequent workloads reverse `$100`–`$200` subscriptions back to Pro + usage credits.** If you code heavily only three or four days per month—say during release weeks—paying `$100/month` for Max or `$200/month` for Ultra leaves most of the weekly quota idle. Staying on `$20/month` Pro and enabling prepaid usage credits ([Manage usage credits for paid Claude plans](https://support.claude.com/en/articles/12429409-manage-usage-credits-for-paid-claude-plans)), which bill separately on top of the subscription, with a hard `$30`–`$50` monthly spend cap sets a `$50`–`$70/month` combined ceiling—saving `$30`–`$50/month` versus `$100/month` Max and staying under half of `$200/month` Ultra (or set a `$20`–`$25` credit cap to hold combined spend at `$40`–`$45/month`).

## Billing rules, claiming credits, and checking other assistants

Before entering a card or signing an annual seat order, check four operational billing rules documented across Anthropic's Help Center:

- **How to claim bundled API credits without stalling on day one:** Per [Monthly API credits for Max, Ultra, and Team plans](https://support.claude.com/en/articles/17154008-monthly-api-credits-for-max-ultra-and-team-plans), wait until your Max, Ultra, or Team subscription has been active for **7 days** (new accounts cannot claim earlier). Confirm you hold the **subscriber** role (Max/Ultra) or **Primary Owner / Owner** role (Team) on `claude.ai` **and** the **Owner, Admin, or Billing** role in the target Claude Console organization (`platform.claude.com`). Open `claude.ai` in a web browser—even if you subscribed on iOS or Android—go to **Settings > Billing** (or **Organization settings > Billing** for Team), link the Console organization (no Console credit card required), and confirm credits appear under Promotional credits each billing cycle. Unused monthly credits expire with zero rollover.
- **Annual discounts versus flexibility:** Annual Pro (`$200` upfront) saves `$40/year` versus monthly (`$240/year`). Team offers annual billing on both Standard (`$20` vs. `$25`) and Premium (`$100` vs. `$125`). Max (`$100/month`) and Ultra (`$200/month`) are monthly-only, and Enterprise (`$20/seat/month` self-serve base, 20-seat minimum) is annual-only.
- **Upgrades, downgrades, and cancellations:** Upgrades apply immediately with unused time prorated toward the higher tier; downgrades take effect at the end of the billing cycle while preserving chats, Projects, and files. Cancel at least 24 hours before renewal to stop the next charge. Payments are generally non-refundable outside statutory consumer protections (such as the 14-day withdrawal right in the EEA and UK).
- **Weighing Claude against other assistants:** This page isolates Claude's tiers intentionally so every price and exclusion stays anchored to Anthropic's primary documentation. If you are comparing [ChatGPT](/tools/chatgpt), [Gemini](/tools/gemini), [Perplexity](/tools/perplexity), [Gemini Notebook (formerly NotebookLM)](/tools/notebooklm), or [Microsoft Copilot](/tools/microsoft-copilot), each tool profile tracks that vendor's tiers on its own verification cadence.
