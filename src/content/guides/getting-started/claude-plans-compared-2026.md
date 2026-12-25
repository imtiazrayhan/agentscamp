---
title: "Claude Free vs Pro vs Max vs Ultra vs Team (2026): Which Plan Unlocks What"
description: "Every Claude plan compared as of December 2026: Free, Pro, Max, Ultra, Team, and Enterprise prices, bundled API credit math, seat mix savings, and Claude Code."
seoTitle: "Claude Free vs Pro vs Max vs Ultra vs Team (2026): Plans Compared"
seoDescription: "Claude plans compared (Dec 2026): Free, Pro, Max, Ultra, Team & Enterprise prices, bundled API credit math, Claude Code & Cowork limits, plus a plan picker."
author: "Imtiaz Rayhan"
date: "2026-09-10"
updated: "2026-12-24"
reviewed: "2026-12-15"
freshness: "tier1"
color: "green"
depth: "cornerstone"
topics: ["ai-at-work", "workflow-prompting"]
audience: ["developers", "sales", "founders", "marketers"]
tags: ["claude", "pricing", "plans", "pro", "max", "team", "comparison"]
featured: true
keywords: ["Claude pricing 2026", "Claude Pro vs Max", "Claude Team plan", "Claude Free plan limits", "Claude plans compared"]
summary: "As of December 2026: Free $0, Pro $20/mo ($17 annual), Max $100/mo (5x Pro + $100 API credits), Ultra $200/mo (10x weekly + $200 API credits), Team $25/$20 (Standard) & $125/$100 (Premium), Enterprise $20/seat + API usage. Every paid tier unlocks Claude Code and Cowork; bundled API credits and mixed Team seats change the real break-even math."
keyTakeaways:
  - "Every paid tier unlocks the same core products (Claude Code, unified Cowork agent tasks, Chrome, Microsoft 365); you pay more for usage headroom, bundled API credits, relaxed 5-hour caps, and org admin controls."
  - "Max ($100/mo) bundles $100/mo in API credits and Ultra ($200/mo) bundles $200/mo in API credits as of Dec 2026—if you already spend that much in the Anthropic Console, the 5x/10x subscription headroom becomes close to net-free."
  - "For daily Claude Code users, the real jump from Max ($100) to Ultra ($200, formerly Max 20x) is removing standard 5-hour throttling for verified accounts, not just the 10x weekly multiplier."
  - "Before upgrading Pro to Max, check for context leaks: bloated MCP servers, un-cleared 40-turn threads, and Cowork tasks share one pool and burn Pro limits 3x–5x faster than clean sessions."
  - "Small teams save real money by mixing Team seats ($25/$20 annual Standard for chat/docs + $125/$100 annual Premium for daily engineers) instead of putting everyone on Premium—and heavy coding teams can pay more on Enterprise ($20/seat + raw API rates) than on Team Premium."
  - "Models by tier (Dec 2026): Free runs Sonnet 5.6 and Haiku 5.5; paid plans add Opus, with Fable 5.2 via usage credits on Pro, capped at 50% of weekly limits on Max/Ultra/Team Premium, and full access on Enterprise."
faq:
  - q: "How much does Claude Pro cost in 2026?"
    a: "As of December 2026, Claude Pro is $20 per month billed monthly, or $17 per month billed annually as a single $200 up-front payment ($40/year savings). It includes everything in Free plus ~5x Free usage, Claude Code, unified Claude Cowork tasks, Opus access, unlimited Projects, Research, Claude in Chrome, and the Claude for Microsoft 365 add-ins."
  - q: "What is the difference between Claude Max and Claude Ultra (formerly Max 20x)?"
    a: "Usage caps, 5-hour throttling, and bundled API credits. Both are monthly-only as of December 2026: Max ($100/month) gives ~5x Pro usage across 5-hour and weekly windows plus $100/month in API credits. Ultra ($200/month, formerly Max 20x) gives ~10x Pro weekly usage, removes standard 5-hour throttling for verified accounts, and bundles $200/month in API credits."
  - q: "Does the Free plan include Claude Code or Cowork?"
    a: "No. Claude Code is included in all paid plans and draws from the plan's shared usage pool; full Cowork agentic tasks (merged into unified Claude chat on September 16, 2026) also require Pro, Max, Ultra, Team, or Enterprise. Free includes web search, file creation, skills (including custom ZIP uploads), connectors, memory, up to 5 Projects, and Claude Design, Docs, and Slides."
  - q: "What do Claude Team seats cost and how should small teams mix them?"
    a: "As of December 2026, Team Standard is $25/month ($20/month billed annually) and Team Premium (~5x Standard usage) is $125/month ($100/month billed annually) for 2 to 150 people. Because you can mix seat types on one workspace, putting non-coding roles on Standard and daily Claude Code engineers on Premium cuts bills sharply compared to buying Premium for everyone."
  - q: "Is Claude Enterprise cheaper or more expensive than Team Premium for developers?"
    a: "Often more expensive for heavy coders. As of December 2026, Enterprise starts at $20/seat/month (annual only, 20-seat self-serve minimum) plus all usage billed at raw API rates. Light chat users can cost less than Team Standard, but daily agentic engineers who burn $150–$300/month at API token rates cost significantly less on Team Premium ($100/seat annual) unless you need SCIM, audit logs, Compliance API controls, or HIPAA-ready terms."
  - q: "Which plan should I pick if I mostly use Claude Code?"
    a: "Start on monthly Pro ($20) to verify your workflow and clean up context hygiene (trim unused MCP servers and run /clear between tasks). If you still hit 5-hour limits twice a week, move to Max ($100/mo)—especially if you also use API credits. Move to Ultra ($200/mo) when parallel Claude Code sessions trip Max's 5-hour window."
related: ["guide:claude-cowork-guide", "guide:claude-code-usage-limits", "guide:claude-knowledge-work-plugins", "guide:choosing-the-right-model", "guide:llm-api-pricing-2026", "guide:mcp-server-token-overhead-benchmark", "tool:claude", "tool:claude-cowork", "tool:claude-design", "tool:claude-for-excel", "tool:claude-for-chrome", "tool:claude-code"]
sources:
  - title: "Claude pricing"
    url: "https://claude.com/pricing"
    publisher: "Anthropic"
  - title: "Choose a Claude plan"
    url: "https://support.claude.com/en/articles/11049762-choose-a-claude-plan"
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
  - title: "Claude release notes"
    url: "https://support.claude.com/en/articles/12138966-release-notes"
    publisher: "Anthropic"
  - title: "Claude Platform release notes"
    url: "https://platform.claude.com/docs/en/release-notes/overview"
    publisher: "Anthropic"
  - title: "Introducing Claude Opus 5.6 and Claude Sonnet 5.6"
    url: "https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6"
    publisher: "Anthropic"
---

Most people pick the wrong Claude tier because they shop by feature checkboxes instead of usage math. As of December 2026, every paid plan—from **$20/month Pro** all the way to **Enterprise**—unlocks the exact same core product lineup: [Claude Code](/tools/claude-code), unified [Claude Cowork](/tools/claude-cowork) agent tasks (merged into regular Claude chat on September 16, 2026), [Claude in Chrome](/tools/claude-for-chrome), and the Microsoft 365 add-ins.

What you are actually buying as you step up to **Max ($100/month)**, **Ultra ($200/month, formerly Max 20x)**, **Team ($25 or $125/seat)**, or **Enterprise ($20/seat + API rates)** is usage headroom, bundled API credits, relaxed five-hour throttling, and org-level controls. Use the **interactive Claude plan picker** above to jump to a starting recommendation, then check the real break-even math below before paying for headroom you may not need—or locking into a tier that gets more expensive than you expect.

**Last verified: December 14, 2026.** Every plan price and entitlement below was checked directly against [claude.com/pricing](https://claude.com/pricing) and Anthropic's support and platform release notes on December 14, 2026. Prices exclude tax and remain subject to change at Anthropic's discretion. This is the single canonical page on AgentsCamp that states consumer plan prices; other guides link here rather than duplicating stale figures. For raw per-token API rates, see [LLM API pricing in 2026](/guides/advanced/llm-api-pricing-2026).

**Model update, December 21, 2026:** Anthropic [released Claude Opus 5.6 and Sonnet 5.6](/news/2026-12-22-anthropic-claude-opus-5-6-sonnet-5-6). Sonnet 5.6 is now the default model for Free accounts, and both models are available in Claude Code. Plan prices on this page were last checked on December 14.

## The plans at a glance

| Plan | Price (as of December 2026) | Real workload fit |
| --- | --- | --- |
| **Free** | $0 | Testing [Claude](/tools/claude) reasoning, skills, connectors, and Claude Design; no Claude Code or Cowork |
| **Pro** | $20/month, or $17/month billed annually ($200 up front) | Everyday chat, writing, light Cowork, and learning Claude Code |
| **Max** | $100/month (~5× Pro + $100/mo API credits) | Daily Claude Code or heavy Cowork; standout value if you already burn API credits |
| **Ultra** *(formerly Max 20x)* | $200/month (~10× weekly Pro, relaxed 5h limit for verified accounts + $200/mo API credits) | All-day parallel Claude Code worktrees without mid-sprint 5-hour walls |
| **Team, Standard seat** | $25/seat/month, or $20/seat billed annually | Teams of 2–150 who need shared Projects, SSO, and no-training defaults |
| **Team, Premium seat** | $125/seat/month, or $100/seat billed annually (~5× Standard usage) | Daily coding and power-user seats inside a mixed Team workspace |
| **Enterprise** | $20/seat/month plus usage at API rates; annual only (20-seat min self-serve) | Orgs requiring SCIM, audit logs, Compliance API controls, or HIPAA-ready terms |

Team workspaces let you mix Standard and Premium seats and include pooled team API credits. Enterprise is available self-serve (20-seat minimum, single seat type) or via sales for invoicing, trials, and committed-spend terms.

## Feature matrix

Every row below answers a concrete "which tier unlocks X?" question as of December 2026:

| Feature | Free | Pro | Max / Ultra | Team | Enterprise |
| --- | --- | --- | --- | --- | --- |
| Usage allowance | Limited | ~5× Free per 5-hour window | 5× Pro (Max) or ~10× weekly w/ relaxed 5h caps (Ultra) | Standard: ~1.25× Pro; Premium: ~5× Standard | Seat fee + all usage at API rates |
| [Claude Code](/tools/claude-code) | No | Yes | Yes | Yes | Yes |
| [Claude Cowork](/tools/claude-cowork) *(unified in chat)* | No | Yes | Yes | Yes | Yes (owner can disable) |
| [Claude Design](/tools/claude-design), Docs, and Slides | Yes | Yes | Yes | Yes | Yes (off by default) |
| [Claude for Excel](/tools/claude-for-excel) & Microsoft 365 add-ins | No | Yes | Yes | Yes | Yes |
| [Claude in Chrome](/tools/claude-for-chrome) | No | Yes | Yes | Yes | Yes |
| [Skills](/guides/skills/claude-skills-on-claude-ai-and-api) *(including custom ZIP uploads)* | Yes | Yes | Yes | Yes | Yes, plus org-wide deployment |
| [Projects](/guides/comparisons/chatgpt-projects-vs-claude-projects) | Up to 5 | Unlimited | Unlimited | Unlimited + sharing | Unlimited + sharing |
| [Connectors](/glossary/ai-connectors) *(Slack, Google Workspace, [remote MCP](/glossary/model-context-protocol))* | Yes | Yes | Yes | Yes + admin controls | Yes + admin controls |
| Models | Sonnet 5.6, Haiku 5.5 | Adds Opus; Fable 5.2 via usage credits | Adds Opus & Fable 5.2 (50% weekly cap) | Opus, Sonnet, Haiku 5.5; Fable 5.2 on Premium (50% cap) | Adds full Fable 5.2 |
| Context window | Standard (up to 1M on supported models) | Standard | Standard | Standard | Expanded enterprise defaults |
| [Memory](/glossary/agent-memory) | Yes (on by default) | Yes (on by default) | Yes (on by default) | Yes (off by default for org) | Yes (off by default) |
| Research & peak priority | No | Yes | Yes | Yes | Yes |
| SSO, central billing, no training by default | No | No | No | Yes | Yes, plus SCIM, audit logs, Compliance API project deletion & Admin API Project Tags (Dec 2026), HIPAA-ready option |

## Four pricing mechanics that actually decide your tier

Reading the table literally leads to expensive mistakes. Four details in how Anthropic meters and bundles usage matter far more in daily practice than the headline checklist.

### 1. The bundled API credits on Max and Ultra flip the break-even math

Look closely at the December 2026 Max and Ultra entitlements: **Max ($100/month) bundles $100/month in API credits, and Ultra ($200/month) bundles $200/month in API credits.**

Most developers compare $20 Pro against $100 Max as an $80/month chat upgrade. If you never touch the Anthropic API Console, that comparison is right—the credits sit idle and you are paying the full $100 for 5× subscription headroom.

If you **already spend $80–$100/month** on Anthropic API calls—headless Claude Code in CI, automated evals, background cron agents, or app prototypes—the math flips completely. Moving those calls onto Max's bundled $100/month API credit allowance makes the 5× interactive Claude and Claude Code tier effectively net-free compared to paying $20 Pro plus $100 in raw API spend ($120 total). The same arithmetic applies to Ultra ($200/month) once your steady API spend clears ~$180–$200/month.

### 2. Why heavy Claude Code users actually upgrade from Max to Ultra

It is rarely the weekly cap alone—it is **the five-hour rolling window**. Chat, desktop, mobile, Claude Code, Cowork, and Claude Design all drain one shared pool, with Cowork and multi-file agent loops burning far faster than plain chat. On Pro and Max, hitting the five-hour window at 11:30 AM forces a choice between waiting, burning extra usage credits at API rates, or losing momentum mid-refactor.

Ultra ($200/month as of December 2026) removes standard five-hour throttling for verified accounts on top of raising weekly headroom to ~10× Pro. If you run two Claude Code worktrees in parallel all day—or mix long Cowork research jobs with coding—that single behavior difference is what justifies Ultra over Max.

### 3. Fix context leaks before paying $80/month more for Max

If you are on Pro ($20/month) and suddenly hitting five-hour limits inside 90 minutes, do not jump straight to Max before auditing what is eating your pool:

- **Trim startup MCP bloat.** Every connected MCP server injects its tool schemas into every turn before you type a word; our [MCP server token overhead benchmark](/guides/mcp/mcp-server-token-overhead-benchmark) measured single servers adding 4,000–7,000+ tokens on every request. Disable servers you aren't actively using.
- **Reset threads between tasks.** Carrying a 40-turn debugging history into an unrelated edit replays tens of thousands of tokens on every turn. Use `/clear` in Claude Code aggressively.
- **Stop defaulting to Opus or Fable 5.2 for routine edits.** Keep Sonnet for straightforward implementation and save Opus—and Fable 5.2, which is capped at 50% of weekly limits on Max/Ultra/Team Premium anyway—for gnarly architecture and debugging calls. See [Choosing the right Claude model](/guides/getting-started/choosing-the-right-model) and [Claude Code usage limits explained](/guides/getting-started/claude-code-usage-limits).

If you clean those three up and still hit Pro's limit twice in a normal workweek, Max is earned.

### 4. Mixed Team seats beat all-Premium—and often beat Enterprise for coding teams

Two traps catch growing companies once they cross a single user:

- **Don't buy Team Premium for everyone.** Team allows mixing Standard ($20/seat annual, $25 monthly as of December 2026) and Premium ($100/seat annual, $125 monthly) inside the same workspace. On a 4-person startup with two engineers and two GTM/ops teammates, putting everyone on Premium costs **$400/month annual**; mixing 2 Standard + 2 Premium seats drops that to **$240/month**—saving **$1,920/year** while keeping identical SSO, shared Projects, connector admin controls, and no-training defaults.
- **Watch the Enterprise API-billing cliff.** At Enterprise's 20-seat self-serve minimum, the **$20/seat base ($400/month annual as of December 2026)** looks deceptively close to Team Standard. The difference is that Enterprise bills **100% of token usage at API rates on top of the seat fee**. Light chat orgs can come out ahead on Enterprise; a 20-person engineering team where daily Claude Code users burn $150–$250/month each at raw API rates will pay dramatically less on Team Premium ($100/seat annual) unless compliance mandates SCIM, audit logs, Compliance API project deletion, or HIPAA-ready terms.

## Details on specific features that trip people up

- **Claude Design, Docs, and Slides** all live inside unified Claude chat and appear on **every plan including Free** as of December 2026—except on Enterprise, where Design starts off by default until an admin enables it.
- **Claude for Excel** (see our [Claude for Excel guide](/guides/analytics/claude-for-excel-guide)) ships alongside the Word, PowerPoint, and Outlook add-ins under the same "Claude for Microsoft 365" entitlement on every paid plan. Custom skills you enable in Claude settings carry into the add-ins automatically.
- **Skills** work on the Free plan, including uploading custom ZIP packages—what Free lacks is Claude Code and Cowork, where reusable skills deliver the biggest leverage. Start with [What Are Claude Skills?](/guides/skills/what-are-claude-skills), [Claude skills on claude.ai and the API](/guides/skills/claude-skills-on-claude-ai-and-api), and the [agent skills](/glossary/agent-skills) glossary entry.
- **Fable 5.2** (Anthropic's top tier model as of December 2026) is usage-credit-only on Pro, capped at 50% of weekly limits on Max, Ultra, and Team Premium, and unrestricted on Enterprise.

## Which plan to pick by role

For full role-specific workflows, see our [Start here](/for) hub:

- **Developer:** Start on monthly Pro ($20) to learn [what Claude Code can do](/guides/getting-started/what-is-claude-code) and verify context discipline—skip annual Pro until you know whether you will outgrow it inside 30 days. Move to Max ($100/mo) for daily coding (especially if you can absorb the bundled $100 API credits), and Ultra ($200/mo) once parallel sessions trip the 5-hour cap. Compare subscription spend against raw Console rates in [LLM API pricing in 2026](/guides/advanced/llm-api-pricing-2026), then [install Claude Code](/guides/getting-started/installing-claude-code).
- **Founder:** Pro first—[Claude Cowork](/tools/claude-cowork) (see our [Cowork setup guide](/guides/getting-started/claude-cowork-guide)) for ops, Claude Code for shipping, and the [knowledge-work plugins](/guides/getting-started/claude-knowledge-work-plugins) for sales and finance. Upgrade to Max the first week you hit two rate limits, and switch to a mixed-seat Team workspace the day a second teammate needs shared Projects. Full breakdown: [which Claude plan for founders](/guides/founders/which-claude-plan-for-founders).
- **Marketer:** Pro covers the [marketing plugin](/guides/marketing/claude-marketing-plugin-guide), [Projects](/guides/comparisons/chatgpt-projects-vs-claude-projects) for brand voice and past campaigns, and [Claude in Chrome](/tools/claude-for-chrome) for live page audits. Skip Max unless you run long Cowork campaign builds daily; move to Team Standard once two people share brand Projects. Full breakdown: [which Claude plan for marketers](/guides/marketing/which-claude-plan-for-marketers).
- **Designer:** Test [Claude Design](/tools/claude-design) (see our [Claude Design guide](/guides/design/claude-design-guide)) on Free first—it is included there. Move to Pro when Free's cap interrupts iteration, Max only if you prototype continuously all day, and Team when a design system needs workspace sharing. Full breakdown: [which Claude plan for designers](/guides/design/which-claude-plan-for-designers).
- **Analyst:** Pro unlocks the [Excel add-in](/guides/analytics/claude-for-excel-guide) and [data/finance plugin](/guides/analytics/claude-data-plugin-guide). Move straight to Team Standard once Snowflake, Databricks, or BigQuery connectors need centralized admin credential governance, and Enterprise only when SCIM/audit/Compliance API controls are mandatory. Full breakdown: [which Claude plan for data analysts](/guides/analytics/which-claude-plan-for-data-analysts).
- **Sales:** Team Standard is the realistic default for revenue teams that need shared account Projects, admin-governed CRM connectors, and no-training defaults on customer notes; Pro works for a solo rep testing outreach flows. Full breakdown: [which Claude plan for sales teams](/guides/sales/which-claude-plan-for-sales-teams).

## Weighing Claude against other assistants

This page keeps Claude's pricing isolated on purpose so numbers stay verifiable against one primary source. If you are weighing [ChatGPT](/tools/chatgpt), [Gemini](/tools/gemini), [Perplexity](/tools/perplexity), [Gemini Notebook (formerly NotebookLM)](/tools/notebooklm), or [Microsoft Copilot](/tools/microsoft-copilot), each tool profile tracks that vendor's current tiers on its own refresh schedule.

## Billing rules to check before you pay

- **Annual discounts vs flexibility (as of December 2026):** Annual Pro ($200 up front) saves $40/year over monthly; Team offers annual billing on both Standard ($20 vs $25) and Premium ($100 vs $125). Max and Ultra are monthly-only, and Enterprise is annual-only.
- **Upgrades and downgrades:** Upgrades apply immediately with unused time prorated toward the new tier; downgrades take effect at the end of the billing cycle while keeping all chats, Projects, and files intact.
- **Cancellation:** Cancel at least 24 hours before renewal to avoid the next charge. Payments are generally non-refundable outside local consumer protections (including the 14-day withdrawal window in the EEA and UK).
- **Check the verification line:** Anthropic adjusts model access and caps frequently without advance notice—always verify against the "Last verified" stamp at the top of this page and [claude.com/pricing](https://claude.com/pricing) before signing an annual team contract.
