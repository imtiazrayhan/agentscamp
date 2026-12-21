---
title: "Can a Team Share a Claude Subscription in CI? Auth Boundaries, API Job Math, and Stop Conditions"
seoTitle: "Claude Subscription vs API in CI: Auth Rules, Job Math & Caps"
description: "Why teams should not share a Claude subscription in CI: Consumer Terms, --bare auth exclusions, modeled Sonnet 5.5 API cost math, and three-layer stop conditions."
seoDescription: "Can a team share a Claude subscription in CI? Compare Consumer Terms, --bare auth rules, modeled Sonnet 5.5 API job math, and --max-budget-usd stop caps."
author: "AgentsCamp"
date: 2026-12-21
reviewed: 2026-12-21
depth: "cornerstone"
color: "green"
topics: ["devops-infra", "workflow-prompting", "ai-agents-systems"]
audience: ["developers", "devops", "ai-engineers"]
tags: ["claude-code", "ci", "github-actions", "pricing", "authentication", "cost-control"]
keywords: ["claude subscription in ci", "claude_code_oauth_token vs anthropic_api_key", "claude code ci billing", "claude code bare mode authentication", "claude code max-budget-usd"]
summary: "Do not share a Claude subscription in team CI. Consumer Terms bar account sharing, Team limits are per member, and --bare ignores CLAUDE_CODE_OAUTH_TOKEN and federation vars. At Dec 2026 API rates, an illustrative 300-run, 8-turn, 90%-cached Sonnet 5.5 PR workload models to $90.24/mo—below a $125 monthly Team Premium seat—when paired with CLI and Console caps."
keyTakeaways:
  - "Anthropic's Consumer Terms of Service (Section 2) prohibit sharing account credentials or making an individual account available to anyone else, and Claude Code's Legal and Compliance documentation limits OAuth tokens to individual subscribers' ordinary use rather than multi-user intermediation."
  - "Claude Code's --bare mode—recommended for CI security to block untrusted repo hooks and .mcp.json auto-discovery—does not read CLAUDE_CODE_OAUTH_TOKEN, ANTHROPIC_PROFILE, or Workload Identity Federation variables; bare-mode CI requires ANTHROPIC_API_KEY, ANTHROPIC_AUTH_TOKEN (for gateways), an explicit apiKeyHelper via --settings, or Bedrock, Vertex, or Foundry credentials."
  - "Even on a Claude Team plan, usage caps are per member rather than pooled, and claude setup-token binds to the individual user who generated it—so shared repo jobs drain one employee's five-hour and weekly quota and break when that seat changes."
  - "In an illustrative December 2026 API calculation (300 eight-turn Claude Sonnet 5.5 PR runs per month, 20K prefix, 90% steady-state cache hit rate), API billing models to $0.3008 per run ($90.24/month)—below a single $100/month Max plan or $125/month monthly Team Premium seat."
  - "In an illustrative uncached failure calculation where 15,000-token logs accumulate each turn, post-turn evaluation of --max-budget-usd 0.50 models an overshoot to $0.6050 per run (+21.0%) on turn 5 of 12 before stopping."
  - "Safe unattended CI combines three layers: per-run CLI caps (--max-turns and --max-budget-usd with 25% headroom), log truncation plus JSON validation and exit-code checks, and an Anthropic Console workspace spend limit across concurrent runners."
faq:
  - q: "Can a solo developer use CLAUDE_CODE_OAUTH_TOKEN in GitHub Actions on a personal repo?"
    a: "Anthropic's GitHub Actions documentation lists claude_code_oauth_token (generated via claude setup-token) as a supported input for running the official Claude Code action under a subscriber's own account, while Consumer Terms Section 2 prohibits sharing credentials or making an individual account available to others. Even for a solo owner on a private repository, two operational limits remain: CI jobs draw from your own five-hour and weekly interactive quota, and --bare ignores CLAUDE_CODE_OAUTH_TOKEN—so never trigger it on untrusted fork pull requests."
  - q: "Why does Anthropic Workload Identity Federation fail when I add --bare to claude -p?"
    a: "Anthropic's authentication documentation specifies that Claude Code does not read profiles or federation variables (ANTHROPIC_PROFILE, or ANTHROPIC_FEDERATION_RULE_ID with ANTHROPIC_ORGANIZATION_ID) in bare mode, inside Claude Desktop, or in cloud sessions. To keep --bare isolation without static Anthropic Console keys, authenticate via cloud provider OIDC (Bedrock, Vertex, or Foundry), route through a corporate LLM gateway using ANTHROPIC_AUTH_TOKEN and ANTHROPIC_BASE_URL, or fetch a rotated Console key dynamically with an apiKeyHelper configured via --settings."
  - q: "Do the monthly API credits bundled with Claude Max, Ultra, or Team plans pay for Claude Code in CI?"
    a: "Do not budget around them for Claude Code CLI runs. Per Anthropic's plan documentation as of December 2026, monthly platform API credits ($100 on Max, $200 on Ultra, and $20 per Team Standard seat or $100 per Team Premium seat pooled up to $500) apply to the Claude API, Console Playground, Managed Agents, and Claude Agent SDK, and do not cover Claude Code usage. Fund CI Claude Code API runs from a dedicated Console workspace balance with its own monthly spend limit."
  - q: "If I set --max-budget-usd 0.50, can a single CI job spend more than $0.50?"
    a: "Yes. Anthropic's headless documentation notes that --max-budget-usd is a client-side estimate evaluated after API calls finish, so the turn that crosses the threshold completes before Claude Code halts the session. In our illustrative uncached 15,000-token-log calculation on Sonnet 5.5 at December 2026 list rates, turn 4 reaches $0.4180 and turn 5 finishes at $0.6050 (+21.0% over the $0.50 cap). Set the flag with headroom and backstop parallel runners with a Console workspace spend limit."
  - q: "What happens if both ANTHROPIC_API_KEY and CLAUDE_CODE_OAUTH_TOKEN are set in the same GitHub Actions job?"
    a: "Claude Code checks credentials in a fixed top-down precedence order where ANTHROPIC_API_KEY ranks above CLAUDE_CODE_OAUTH_TOKEN and federation variables. Setting both causes the job to bill the API key silently instead of using OAuth or Workload Identity Federation. Keep only one credential path defined per workflow job."
sources:
  - title: "Authentication"
    url: "https://code.claude.com/docs/en/authentication"
    publisher: "Anthropic"
  - title: "Run Claude Code programmatically"
    url: "https://code.claude.com/docs/en/headless"
    publisher: "Anthropic"
  - title: "Claude Code GitHub Actions"
    url: "https://code.claude.com/docs/en/github-actions"
    publisher: "Anthropic"
  - title: "Manage costs effectively"
    url: "https://code.claude.com/docs/en/costs"
    publisher: "Anthropic"
  - title: "Legal and compliance"
    url: "https://code.claude.com/docs/en/legal-and-compliance"
    publisher: "Anthropic"
  - title: "Claude API Pricing"
    url: "https://platform.claude.com/docs/en/about-claude/pricing"
    publisher: "Anthropic"
  - title: "Claude Pricing"
    url: "https://claude.com/pricing"
    publisher: "Anthropic"
  - title: "Consumer Terms of Service"
    url: "https://www.anthropic.com/legal/consumer-terms"
    publisher: "Anthropic"
  - title: "What is the Max plan?"
    url: "https://support.claude.com/en/articles/11049741-what-is-the-max-plan"
    publisher: "Anthropic"
  - title: "What is the Team plan?"
    url: "https://support.claude.com/en/articles/9266767-what-is-the-team-plan"
    publisher: "Anthropic"
  - title: "Use Claude Code with your Team or Enterprise plan"
    url: "https://support.claude.com/en/articles/11845131-use-claude-code-with-your-team-or-enterprise-plan"
    publisher: "Anthropic"
  - title: "anthropics/claude-code-action"
    url: "https://github.com/anthropics/claude-code-action"
    publisher: "Anthropic"
related: ["guide:claude-code-ci-github-actions", "guide:claude-code-headless-mode", "guide:claude-code-usage-limits", "guide:claude-plans-compared-2026", "guide:llm-api-pricing-2026", "guide:prompt-caching-kv-cache-agent-loops", "command:setup-claude-ci", "tool:claude-code"]
---

**No—do not share a personal Claude Pro, Max, or Ultra subscription across a team CI pipeline, and do not wire one engineer's Team `CLAUDE_CODE_OAUTH_TOKEN` into shared repository runners.** Three documented constraints settle the engineering choice before you write a single workflow file: Anthropic's [Consumer Terms of Service](https://www.anthropic.com/legal/consumer-terms) prohibit sharing account credentials or making an individual account available to anyone else; Claude Code's `--bare` isolation flag ignores `CLAUDE_CODE_OAUTH_TOKEN` as well as Anthropic profiles and federation variables; and on typical small-team pull-request volume, dedicated API billing with prompt caching models below the monthly list price of a single Team Premium seat.

This question comes up the moment an engineering team adds [Claude Code](/tools/claude-code) to GitHub Actions for PR reviews, lint repair, or release checks. Someone on the team already pays for Claude Max or a Team seat, sees `claude setup-token` in a setup doc, and asks why the company should pay metered API rates when a flat subscription already exists. That intuition breaks down on documented usage boundaries, CI security isolation, and the actual token math.

Using December 2026 [Claude API Pricing](https://platform.claude.com/docs/en/about-claude/pricing) inside a deterministic Node.js (`v26.14.0`) turn-by-turn model, an illustrative workload of 300 cached eight-turn Claude Sonnet 5.5 pull-request runs per month calculates to `$0.3008` per run—`$90.24` per month—below a single `$100/month` Max plan or `$125/month` monthly Team Premium seat (plan prices as of December 2026 per [Claude Pricing](https://claude.com/pricing); see our canonical [Claude plans compared](/guides/getting-started/claude-plans-compared-2026) reference for full tier rules). These illustrative calculations model December 2026 Anthropic API list rates under stated turn, token, and cache-hit assumptions and cannot establish live subscription rate-limit thresholds or actual production invoices.

## Why sharing a Claude subscription in team CI breaks on policy and isolation

Start with the contractual split documented in Anthropic's [Legal and compliance](https://code.claude.com/docs/en/legal-and-compliance) reference (this section summarizes Anthropic's published documentation as of December 2026 for engineering planning and is not formal legal advice—regulated teams should confirm contract scope with legal counsel). Free, Pro, Max, and Ultra plans fall under the [Consumer Terms of Service](https://www.anthropic.com/legal/consumer-terms). Team, Enterprise, and direct Claude API usage (including Bedrock and Vertex AI) fall under Anthropic's Commercial Terms of Service.

Under Section 2 of the [Consumer Terms of Service](https://www.anthropic.com/legal/consumer-terms), individual account holders may not share account login information, API keys, or account credentials with anyone else, and may not make their account available to anyone else. Anthropic's [Legal and compliance](https://code.claude.com/docs/en/legal-and-compliance) documentation adds that OAuth tokens are intended for individual subscribers' ordinary use of Claude Code and native Anthropic apps, and prohibits collecting, storing, or intermediating `claude.ai` credentials or usage on behalf of other users. Copying one developer's Pro, Max, or Ultra token from `claude setup-token` into a shared GitHub repository secret so five teammates trigger `@claude` on pull requests routes multi-user team traffic through a single individual consumer account.

Moving to a Claude Team workspace does not turn `CLAUDE_CODE_OAUTH_TOKEN` into a pooled organization service account either. As Anthropic documents in [What is the Team plan?](https://support.claude.com/en/articles/9266767-what-is-the-team-plan), [Use Claude Code with your Team or Enterprise plan](https://support.claude.com/en/articles/11845131-use-claude-code-with-your-team-or-enterprise-plan), and our [Claude Code usage limits breakdown](/guides/getting-started/claude-code-usage-limits), Team usage limits are assigned per member rather than pooled across the organization, and `claude setup-token` binds to the individual user who ran the browser login. That structure creates three predictable operational failures:

1. **Quota collision during work hours.** Every PR review or scheduled CI run draws from that single employee's five-hour session window and weekly cap. A busy release afternoon locks the token owner out of their own interactive terminal and `claude.ai` sessions.
2. **Employee lifecycle fragility.** When that engineer leaves, rotates credentials, or changes seat tier, every repository depending on their `CLAUDE_CODE_OAUTH_TOKEN` stops running until someone manually generates a new personal token.
3. **Zero `--bare` security isolation.** As detailed in the next section, enabling `--bare` to stop untrusted PR branches from running `.claude/settings.json` hooks immediately causes Claude Code to ignore `CLAUDE_CODE_OAUTH_TOKEN`.

One more billing trap catches teams reviewing [Claude Pricing](https://claude.com/pricing) and [What is the Max plan?](https://support.claude.com/en/articles/11049741-what-is-the-max-plan): as of December 2026, Max (`$100/month`), Ultra (`$200/month`), and Team workspaces (`$20` per Standard seat and `$100` per Premium seat, pooled up to `$500/month` per [What is the Team plan?](https://support.claude.com/en/articles/9266767-what-is-the-team-plan)) bundle monthly Claude Platform API credits for the Claude API, Console Playground, Managed Agents, and Claude Agent SDK. Anthropic's Help Center excludes Claude Code usage from those monthly platform credits. Budget CI Claude Code CLI runs directly against a funded Console workspace or cloud billing account rather than counting on consumer or Team plan credit bundles to offset CLI spend (if you instead build a custom CI runner directly on the Claude Agent SDK or raw Messages API, check current Console credit eligibility before relying on promotional balances).

## Authentication matrix and the bare-mode constraint

The fastest way to break a CI rollout is mixing up which credentials work with `--bare`, which work with `anthropics/claude-code-action@v1`, and which ones silently override each other.

In Anthropic's [Authentication](https://code.claude.com/docs/en/authentication) documentation, Claude Code resolves credentials in a strict top-down precedence order and stops at the first configured source:

1. Cloud provider switches (`CLAUDE_CODE_USE_BEDROCK`, `CLAUDE_CODE_USE_VERTEX`, `CLAUDE_CODE_USE_FOUNDRY`)
2. `ANTHROPIC_AUTH_TOKEN` (sent as an `Authorization: Bearer <token>` header, primarily for corporate LLM gateways or proxies paired with `ANTHROPIC_BASE_URL`)
3. `ANTHROPIC_API_KEY` (sent as `X-Api-Key` for direct Anthropic API access)
4. `apiKeyHelper` (shell command in settings returning a credential on `stdout`, cached 5 minutes by default)
5. `CLAUDE_CODE_OAUTH_TOKEN` (long-lived subscription token from `claude setup-token`)
6. Anthropic profiles and federation variables (`ANTHROPIC_PROFILE`, or `ANTHROPIC_FEDERATION_RULE_ID` paired with `ANTHROPIC_ORGANIZATION_ID`)
7. Default interactive `/login` OAuth credentials from the local keychain

That precedence order interacts sharply with `--bare`. In [Run Claude Code programmatically](https://code.claude.com/docs/en/headless), Anthropic recommends `--bare` for scripted and CI invocations because plain `claude -p` executes `.claude/settings.json` hooks and loads `.mcp.json` servers with no workspace trust prompt. Under `--bare`, Claude Code skips user, project, and plugin hooks, `CLAUDE.md`, skills, custom commands, subagents, `.mcp.json` discovery, and auto-memory (organization managed hooks still run).

Crucially, [Authentication](https://code.claude.com/docs/en/authentication) explicitly documents that **Claude Code does not read profiles or federation variables—nor `CLAUDE_CODE_OAUTH_TOKEN` or OS keychain credentials—in bare mode (`--bare`), inside Claude Desktop, or in cloud sessions.** Teams migrating off static keys often assume adding `--bare` to a CLI command with `ANTHROPIC_FEDERATION_RULE_ID` will work out of the box. Under the documented rules, it will not.

*Table 1: Documented CI authentication options, billing pools, and `--bare` compatibility (verified against Anthropic's [Authentication](https://code.claude.com/docs/en/authentication) and [GitHub Actions](https://code.claude.com/docs/en/github-actions) docs, December 2026).*

| CI Auth Method | Billing Pool & Terms | Read in `--bare` Mode? | Shared Team CI Fit | Key Operational Constraint |
| --- | --- | --- | --- | --- |
| `ANTHROPIC_API_KEY` | Console API (Commercial Terms) | Yes | Strong default | Static secret; requires Console rotation and workspace spend limit |
| `ANTHROPIC_AUTH_TOKEN` + `ANTHROPIC_BASE_URL` | Corporate LLM gateway / proxy (Commercial Terms) | Yes | Strong for gateway-backed CI | Sends `Authorization: Bearer`; precedes `ANTHROPIC_API_KEY` |
| `apiKeyHelper` via `--settings` | Console / secret vault (Commercial Terms) | Yes | Strong for rotated vault keys | Must pass settings explicitly under `--bare`; 5-minute default TTL cache |
| Cloud OIDC (`CLAUDE_CODE_USE_BEDROCK`, `_VERTEX`, `_FOUNDRY`) | AWS / GCP / Azure billing (Commercial Terms) | Yes | Strongest for keyless `--bare` CI | Uses cloud IAM/OIDC federation natively; requires cloud model access setup |
| Anthropic Workload Identity Federation (WIF) | Console Service Account (`svac_...`, Commercial Terms) | No for CLI federation env vars | Strong in standard GitHub Actions | Works via `anthropics/claude-code-action@v1` with `id-token: write`; skipped by CLI `--bare` |
| `CLAUDE_CODE_OAUTH_TOKEN` (`claude setup-token`) | Individual subscription quota (Consumer or single Team seat) | No | Avoid for shared team CI | Ties to one person's quota; conflicts with Consumer Terms sharing rules; skipped in `--bare` |

Pay close attention to the Workload Identity Federation row. In [Claude Code GitHub Actions](https://code.claude.com/docs/en/github-actions) and the [`anthropics/claude-code-action`](https://github.com/anthropics/claude-code-action) repository, WIF lets a workflow exchange GitHub's native OIDC token (`permissions: id-token: write`) for a short-lived Anthropic access token using `anthropic_federation_rule_id`, `anthropic_organization_id`, and `anthropic_service_account_id` without storing a static key. That works cleanly for standard action runs on trusted triggers. If your security policy requires running the CLI directly with `--bare` **and** banning static Anthropic Console keys in GitHub Secrets, choose a documented bare-compatible path instead: authenticate through Bedrock, Vertex, or Foundry OIDC (`CLAUDE_CODE_USE_BEDROCK=1`, `CLAUDE_CODE_USE_VERTEX=1`, or `CLAUDE_CODE_USE_FOUNDRY=1`), route through an internal LLM gateway using `ANTHROPIC_AUTH_TOKEN` + `ANTHROPIC_BASE_URL`, or pull a rotated key from your secret manager via an explicit `apiKeyHelper` in `--settings`.

## Worked API cost math for a 300-run monthly CI workflow

Before rejecting pay-as-you-go API billing as "too expensive," check the actual token math against December 2026 [Claude API Pricing](https://platform.claude.com/docs/en/about-claude/pricing). Subscription seats look cheap only when you compare them against interactive all-day coding—where Anthropic's [Manage costs effectively](https://code.claude.com/docs/en/costs) guide notes enterprise developers average roughly `$13` per active day (`$150` to `$250` per month, with 90% under `$30` per active day). Scoped CI jobs run far fewer turns with tight `--bare` prefixes.

*Table 2: Published December 2026 Anthropic API list rates per million tokens (MTok) from [Claude API Pricing](https://platform.claude.com/docs/en/about-claude/pricing).*

| Model | Base Input | 5m Cache Write (`1.25×`) | 1h Cache Write (`2.0×`) | Cache Read (`0.05×` / `0.1×`) | Output | Notable Cliff or Modifier |
| --- | ---: | ---: | ---: | ---: | ---: | --- |
| Claude Sonnet 5.5 (`claude-sonnet-5-5`) | `$2.00` | `$2.50` | `$4.00` | `$0.10` | `$10.00` | Flat across 1M context; 50% off Batch API |
| Claude Opus 5.5 (`claude-opus-5-5`) | `$4.00` | `$5.00` | `$8.00` | `$0.20` | `$20.00` | Flat across 1M context; 2× Sonnet 5.5 across all fields |
| Claude Haiku 5.5 (≤ 100K prompt tokens) | `$0.10` | `$0.125` | `$0.20` | `$0.01` | `$0.50` | Steps 5× immediately past 100K prompt tokens |
| Claude Haiku 5.5 (> 100K prompt tokens) | `$0.50` | `$0.625` | `$1.00` | `$0.05` | `$2.50` | Entire prompt bills at long-context tier |

US-only data residency (`inference_geo: "us"`) adds a `1.1×` multiplier across all token categories, and extended or adaptive thinking tokens bill at standard output rates.

Now put an illustrative six-engineer team workload into that rate table: **300 pull-request review and lint-triage jobs per month** (15 PR runs per workday across 20 workdays). Say each CI job runs `claude --bare -p` on Claude Sonnet 5.5 with `--max-turns 12` and `--max-budget-usd 0.50`. Turn 1 sends a `20,000`-token base prefix (system instructions, minimal `--bare` tool definitions, and the scoped PR diff). Across 8 turns, each step appends `4,000` tokens of tool results (targeted file reads and test excerpts) plus `1,000` tokens of assistant output. To model realistic steady-state caching inside Anthropic's 5-minute window rather than an idealized 100% prefix hit, the calculation assumes `90%` of the prior prompt bills at the cache-read rate (`$0.10/MTok`) while the remaining `10%` miss fraction plus the new `5,000`-token delta writes at the 5-minute cache-write rate (`$2.50/MTok`).

In this illustrative 300-run monthly PR review workload on Claude Sonnet 5.5 with 90% prompt caching and an 8-turn loop, the offline Node calculation outputs $0.3008/run, $90.24/mo (8/12 turns, completed within $0.50 cap).

Look at what that modeled baseline does to the "share a subscription to save money" argument when compared against December 2026 plan list prices on [Claude Pricing](https://claude.com/pricing):

*Table 3: Illustrative modeled monthly API cost across Claude 5.5 tiers for the same 300-run, 8-turn, 90%-cached CI workload (calculated offline from December 2026 API list rates; not an observed live invoice or production trace).*

| Modeled 300-Run / 8-Turn Cached CI Workload | Modeled Cost per Run | Modeled Monthly Cost (300 Runs) | Comparison to Dec 2026 Plan List Prices ([Claude Pricing](https://claude.com/pricing)) |
| --- | ---: | ---: | --- |
| Claude Haiku 5.5 (≤ 100K tokens; peak turn = 55K) | `$0.0161` | `$4.84` | 96% below a `$125/mo` monthly Team Premium seat |
| Claude Sonnet 5.5 (90% cache hit, 5m TTL) | `$0.3008` | `$90.24` | `$34.76/mo` below monthly Team Premium (`$125/mo`); `$9.76/mo` below Max (`$100/mo`) |
| Claude Opus 5.5 (90% cache hit, 5m TTL, uncapped) | `$0.6016` | `$180.48` | Crosses a `$0.50` cap on turn 7 (`$0.5226` modeled); 2× Sonnet 5.5 |

Every component of the `$0.3008` Sonnet 5.5 run is checkable by hand: Turn 1 writes 20K tokens (`$0.0500`) and emits 1K output (`$0.0100`) for `$0.0600`. Across Turns 2 through 8, cumulative prior prompts total `245,000` tokens (`20K + 25K + ... + 50K`): `90%` (`220,500` tokens) reads from cache for `$0.02205`, `10%` missed plus `35,000` new delta tokens (`59,500` tokens) writes to cache for `$0.14875`, and `7,000` output tokens cost `$0.0700`. Summing `$0.0600 + $0.02205 + $0.14875 + $0.0700` yields `$0.3008` per run, and `300 × $0.3008 = $90.24` per month.

Notice why `--bare` saves money as well as security: skipping ambient `CLAUDE.md` files, unused plugins, and auto-discovered MCP tool schemas keeps the Turn 1 prefix near `20,000` tokens instead of inflating every turn with tens of thousands of irrelevant schema tokens (see our [MCP token overhead benchmark](/guides/mcp/mcp-server-token-overhead-benchmark) and [prompt caching for multi-turn agent loops](/guides/advanced/prompt-caching-kv-cache-agent-loops)).

## When cache misses and verbose logs trigger budget overshoot

Metered API billing loses its advantage fast when an unattended CI loop breaks caching or pipes unfiltered test output into context. This is where teams get surprised—not just by monthly totals, but by how `--max-budget-usd` behaves mid-turn.

In [Run Claude Code programmatically](https://code.claude.com/docs/en/headless), Anthropic documents that `--max-budget-usd` is a client-side estimate evaluated **after** API responses return, covering both the main loop and any subagents. It stops subsequent turns and halts remaining background work once cumulative estimated spend crosses the cap, but it cannot abort a turn that is already in flight.

To calculate that overshoot under the same deterministic Node.js (`v26.14.0`) model (`ci-budget-check.mjs` below), keep Sonnet 5.5 and the `$0.50` cap unchanged and introduce two common CI misconfigurations together: a prefix mutation or TTL expiry drops `cacheHitRate` to `0`, and an unfiltered test runner appends `15,000` tokens of raw logs per turn (`outputTokensPerTurn = 1,500`, `plannedTurns = 12`).

In our illustrative failure calculation where the same Sonnet 5.5 CI job loses prompt caching and ingests 15,000 tokens of raw tool logs per turn, the script outputs $0.6050/run, $181.50/mo (5/12 turns, stopped at $0.50 cap, +21.0% overshoot).

Walking through the modeled turns illustrates why post-turn budget evaluation can cross `$0.50` and finish at `$0.6050`:

*Table 4: Illustrative modeled turn-by-turn spend for an uncached 15,000-token-log Sonnet 5.5 failure scenario (calculated offline from December 2026 API list rates under documented post-turn `--max-budget-usd` stop semantics; not an observed live CLI trace).*

| Modeled Turn | Total Input Tokens (Uncached) | Output Tokens | Modeled Turn Cost (Sonnet 5.5) | Modeled Cumulative Spend | Status Against `--max-budget-usd 0.50` |
| ---: | ---: | ---: | ---: | ---: | --- |
| 1 | 20,000 | 1,500 | `$0.0550` | `$0.0550` | Under cap; continue |
| 2 | 36,500 | 1,500 | `$0.0880` | `$0.1430` | Under cap; continue |
| 3 | 53,000 | 1,500 | `$0.1210` | `$0.2640` | Under cap; continue |
| 4 | 69,500 | 1,500 | `$0.1540` | `$0.4180` | Still `$0.0820` under cap; starts Turn 5 |
| 5 | 86,000 | 1,500 | `$0.1870` | **`$0.6050`** | Crosses `$0.50` (+21.0% overshoot); halts run |

Two operational lessons follow directly from that modeled curve:

1. **Without `--max-budget-usd`, the modeled bill climbs nearly 9.5×.** Allowing all 12 uncached turns to finish sends `1,329,000` cumulative input tokens (`$2.6580`) plus `18,000` output tokens (`$0.1800`)—**`$2.8380` per run, or `$851.40/month`** across 300 runs.
2. **With `--max-budget-usd 0.50` alone, failed jobs still burn `$181.50/month` in this model.** Every run aborts halfway through Turn 5 with incomplete work while overshooting the nominal `$0.50` cap by `21.0%`. And because `--max-budget-usd` scopes to a single CLI process, a Dependabot wave or monorepo matrix spawning 40 parallel jobs at once can multiply that single-run ceiling by 40 in minutes.

## Two documented CI authentication failures and recoveries

Even after choosing API billing, two documented credential rules in Anthropic's authentication specification regularly break CI rollouts if missed.

### Failure 1: Adding `--bare` breaks `CLAUDE_CODE_OAUTH_TOKEN` or direct federation variables

**Scenario and symptom:** Say a team hardens an existing CI script by adding `--bare` to `claude -p` so untrusted PR branches cannot execute `.claude/settings.json` hooks. The job previously authenticated via `CLAUDE_CODE_OAUTH_TOKEN` or `ANTHROPIC_FEDERATION_RULE_ID` + `ANTHROPIC_ORGANIZATION_ID`. After adding `--bare`, Claude Code stops reading those variables, prints an authentication error to `stdout`, and fails the step—or worse, a shell wrapper that only checks a downstream artifact misses why the run produced empty output.

**Documented root cause:** Per Anthropic's [Authentication](https://code.claude.com/docs/en/authentication) specification, `--bare` intentionally ignores `CLAUDE_CODE_OAUTH_TOKEN`, `ANTHROPIC_PROFILE`, federation variables, and OS keychain state.

**Recovery:** Choose one of three documented paths depending on your security posture:
- **Direct Console key with `--bare`:** Supply `ANTHROPIC_API_KEY` from a dedicated CI workspace secret (or pull a rotated key from your secret manager via an explicit `apiKeyHelper` in `--settings`) and enforce a monthly Console workspace spend limit.
- **Keyless OIDC or gateway auth with `--bare`:** Route through cloud provider OIDC (`CLAUDE_CODE_USE_BEDROCK=1`, `CLAUDE_CODE_USE_VERTEX=1`, or `CLAUDE_CODE_USE_FOUNDRY=1`), which `--bare` reads natively, or route through a corporate LLM gateway using `ANTHROPIC_AUTH_TOKEN` and `ANTHROPIC_BASE_URL`.
- **Native GitHub Actions WIF without CLI `--bare` env stripping:** Use [`anthropics/claude-code-action@v1`](https://github.com/anthropics/claude-code-action) with `id-token: write` and the action's `anthropic_federation_rule_id`, `anthropic_organization_id`, and `anthropic_service_account_id` inputs on trusted repository triggers only.

### Failure 2: Mixing static API keys with OAuth or WIF silently bills the wrong account

**Scenario and symptom:** Say a repository defines `ANTHROPIC_API_KEY` at the GitHub organization secret level while a single workflow attempts to authenticate via Workload Identity Federation (`anthropic_federation_rule_id`) or `CLAUDE_CODE_OAUTH_TOKEN`. Jobs succeed, but charges land on the legacy static API key—or fail suddenly when an old org key is disabled.

**Documented root cause:** In Claude Code's top-down precedence order ([Authentication](https://code.claude.com/docs/en/authentication)), `ANTHROPIC_API_KEY` outranks `CLAUDE_CODE_OAUTH_TOKEN` and federation credentials. The [`anthropics/claude-code-action`](https://github.com/anthropics/claude-code-action) README similarly warns not to supply `anthropic_api_key` or `claude_code_oauth_token` when using Workload Identity Federation, because static credentials take precedence and bypass federation.

**Recovery:** Scope secrets explicitly at the job level rather than inheriting broad org-level `env:` blocks, unset `ANTHROPIC_API_KEY` explicitly in any job intended to use another auth path, and fail the step early if unexpected credential variables are populated in the runner environment.

## Designing a three-layer stop condition for unattended CI

A reliable CI budget never relies on a single flag. Combine per-invocation CLI ceilings, defensive output parsing, and server-side workspace limits so a bad prompt or retry loop fails loudly and cheaply. *(The bash snippets below are documented CLI reference patterns assembled from Anthropic's [headless](https://code.claude.com/docs/en/headless) and [costs](https://code.claude.com/docs/en/costs) documentation—they were not executed against a live Anthropic Console account during this offline calculation, so verify them in a staging workflow before enforcing on `main`.)*

### Layer 1: Per-run CLI guardrails with headroom

Run `claude --bare -p` with explicit tool allowlists, fail-closed permissions (`--permission-mode dontAsk`, because `-p` defaults to `manual` rather than interactive `auto`—see our [Claude Code headless mode reference](/guides/configuration/claude-code-headless-mode)), `--max-turns`, and `--max-budget-usd` set **25% to 30% below** your hard per-job target to absorb single-turn overshoot:

```bash
set -euo pipefail

# Trim large logs before piping (also stays well below the 10 MB stdin cap)
DIFF_PAYLOAD=$(git diff origin/main...HEAD | head -c 60000)

EXIT_CODE=0
RAW_JSON=$(printf '%s' "$DIFF_PAYLOAD" | claude --bare -p \
  "Review this PR diff for auth bypasses, SQL injection, and broken error handling. Output concise findings only." \
  --model claude-sonnet-5-5 \
  --permission-mode dontAsk \
  --allowedTools "Read,Grep" \
  --max-turns 10 \
  --max-budget-usd 0.40 \
  --output-format json) || EXIT_CODE=$?
```

Notice two deliberate details in that invocation. First, `--allowedTools "Read,Grep"` removes `Edit` and `Bash` entirely for a review-only job, preventing the agent from burning turns running full test suites. Second, `--max-budget-usd 0.40` leaves `$0.10` of headroom under a `$0.50` per-run target.

### Layer 2: Validate JSON and inspect both exit code and `stdout`

Because in-run failures in headless mode (such as missing auth under `--bare`) can print plain text or structured error envelopes to `stdout`, verify valid JSON first and read optional SDK fields (`is_error`, `subtype`) defensively alongside `$EXIT_CODE`:

```bash
if ! printf '%s' "$RAW_JSON" | jq -e . >/dev/null 2>&1; then
  echo "Claude CI run returned non-JSON output (exit=${EXIT_CODE}):" >&2
  printf '%s\n' "$RAW_JSON" >&2
  exit 1
fi

IS_ERROR=$(printf '%s' "$RAW_JSON" | jq -r '.is_error // false')
SUBTYPE=$(printf '%s' "$RAW_JSON" | jq -r '.subtype // "unknown"')
COST_USD=$(printf '%s' "$RAW_JSON" | jq -r '.total_cost_usd // 0')

echo "claude_ci_subtype=${SUBTYPE} claude_ci_cost_usd=${COST_USD}"

if [ "$EXIT_CODE" -ne 0 ] || [ "$IS_ERROR" = "true" ] || [ "$SUBTYPE" = "error_max_turns" ] || [ "$SUBTYPE" = "error_max_budget_usd" ]; then
  echo "Claude CI run halted: exit=${EXIT_CODE} subtype=${SUBTYPE} cost=${COST_USD}" >&2
  exit 1
fi
```

Treat `error_max_turns` and `error_max_budget_usd` as hard job failures—never wrap `claude -p` in an automatic `for retry in 1 2 3` shell loop, which multiplies every budget overshoot by the retry count.

### Layer 3: Server-side Console workspace cap and trigger filters

Per-run flags cannot stop 50 concurrent pull requests from running simultaneously. Close that gap at two control points:

- **Dedicated Anthropic Console workspace for CI:** As documented in [Manage costs effectively](https://code.claude.com/docs/en/costs), create a separate workspace in the Claude Console (`platform.claude.com`) for CI keys or WIF service accounts and configure a monthly workspace spend limit with email alerts (for example, `$150/month` for a team budgeting `$90/month`). Even if a broken workflow triggers a commit loop overnight, the server-side workspace cap halts API billing before it escalates.
- **GitHub Actions concurrency and trigger hygiene:** Add a `concurrency` group keyed by PR number (`cancel-in-progress: true`), restrict triggers with `paths-ignore` for docs/lockfiles, and never expose write-capable credentials on `pull_request_target` from untrusted forks. For full GitHub Action workflow templates, see [Running Claude Code in CI](/guides/advanced/claude-code-ci-github-actions).

## When the recommendation reverses

No engineering rule applies universally. Three concrete conditions change which authentication and billing path wins:

1. **A solo developer automating a private personal repository.** If you are the sole collaborator on a private repository, Anthropic's [GitHub Actions documentation](https://code.claude.com/docs/en/github-actions) supports `claude_code_oauth_token` (`claude setup-token`) for running the official action on your own account, avoiding separate Console billing on low-volume personal repos. You still accept two operational trade-offs: CI runs drain your personal five-hour and weekly quota, and you cannot pair the token with `--bare` isolation. The day a second engineer joins the repository or you open it to external PRs, migrate to dedicated API billing.
2. **High-volume CI exceeding 1,000+ runs per month or heavy Opus workloads.** Scaling the same illustrative cached baseline to 1,500 runs per month models to `$451.20/month` on Sonnet 5.5 (and `$902.40/month` on Opus 5.5). The fix is **not** sharing consumer subscriptions—it is tiering execution. Route mechanical triage, lint checks, and diff classification to **Claude Haiku 5.5** (`$0.0161/run` modeled, or `$24.21/month` for 1,500 runs as long as every prompt stays under Haiku's 100K-token 5× pricing cliff), and push non-blocking nightly audits onto the **Message Batches API** for a 50% discount on input and output rates (see [LLM API Pricing in 2026](/guides/advanced/llm-api-pricing-2026)).
3. **Enterprises with committed AWS, GCP, or Azure spend and zero-static-secret mandates.** If your organization holds cloud commitments and prohibits static third-party API keys in GitHub Secrets, skip direct Anthropic Console keys and wire `use_bedrock: "true"` or `use_vertex: "true"` via cloud OIDC federation. Unlike Anthropic's direct CLI federation env vars, cloud provider switches (`CLAUDE_CODE_USE_BEDROCK`, `CLAUDE_CODE_USE_VERTEX`, `CLAUDE_CODE_USE_FOUNDRY`) are honored directly in `--bare` mode, keeping both strict repo isolation and short-lived credentials intact.

## Reproducing the budget calculation for your own repository

Every modeled dollar figure in this guide comes from a deterministic, zero-dependency Node.js calculation verified offline on Node `v26.14.0` using December 2026 [Claude API Pricing](https://platform.claude.com/docs/en/about-claude/pricing). You can replay both cases locally or substitute your own repository's PR volume, diff size, turn limit, and model before enabling CI.

On Turn 1, input tokens equal `basePrefixTokens`, billed at the 5-minute cache-write rate (`1.25×` base input) when caching is active (`cacheHitRate > 0`) or at base input when `cacheHitRate === 0`. On each subsequent turn `t ≥ 2`, the previously sent prompt grows by `toolResultTokensPerTurn + outputTokensPerTurn`. With caching active, `priorPrompt × cacheHitRate` bills at the cache-read rate (`0.05×` on Sonnet 5.5 and Opus 5.5; `$0.01/MTok` on Haiku 5.5 ≤ 100K), while the missed fraction plus the newly appended turn delta bills at the cache-write rate (a simplified steady-state sensitivity approximation for occasional partial prefix invalidations or TTL misses). After each turn's input and output costs are added to `runCostUsd`, the loop checks `runCostUsd >= maxBudgetUsd`—mirroring Claude Code's documented post-turn evaluation behavior.

```js
// Save as ci-budget-check.mjs and run with:
// Baseline: node ci-budget-check.mjs '{"model":"sonnet-5-5","runsPerMonth":300,"plannedTurns":8,"maxTurns":12,"maxBudgetUsd":0.5,"basePrefixTokens":20000,"toolResultTokensPerTurn":4000,"outputTokensPerTurn":1000,"cacheHitRate":0.9}'
// Failure:  node ci-budget-check.mjs '{"model":"sonnet-5-5","runsPerMonth":300,"plannedTurns":12,"maxTurns":12,"maxBudgetUsd":0.5,"basePrefixTokens":20000,"toolResultTokensPerTurn":15000,"outputTokensPerTurn":1500,"cacheHitRate":0}'
const PRICING = {
  "sonnet-5-5": { standard: { input: 2.0, write5m: 2.5, read: 0.1, output: 10.0 } },
  "opus-5-5": { standard: { input: 4.0, write5m: 5.0, read: 0.2, output: 20.0 } },
  "haiku-5-5": {
    threshold: 100000,
    standard: { input: 0.1, write5m: 0.125, read: 0.01, output: 0.5 },
    long: { input: 0.5, write5m: 0.625, read: 0.05, output: 2.5 },
  },
};

const cfg = JSON.parse(process.argv[2]);
const spec = PRICING[cfg.model];
const ratesFor = (tokens) => (spec.threshold && tokens > spec.threshold ? spec.long : spec.standard);
const delta = cfg.toolResultTokensPerTurn + cfg.outputTokensPerTurn;

let runCost = 0;
let turns = 0;
let stoppedBy = "completed";
for (let t = 1; t <= Math.min(cfg.plannedTurns, cfg.maxTurns); t += 1) {
  const prior = t === 1 ? 0 : cfg.basePrefixTokens + (t - 2) * delta;
  const totalIn = t === 1 ? cfg.basePrefixTokens : prior + delta;
  const r = ratesFor(totalIn);
  const inCost =
    cfg.cacheHitRate > 0
      ? t === 1
        ? (totalIn / 1e6) * r.write5m
        : ((prior * cfg.cacheHitRate) / 1e6) * r.read +
          ((prior * (1 - cfg.cacheHitRate) + delta) / 1e6) * r.write5m
      : (totalIn / 1e6) * r.input;
  runCost += inCost + (cfg.outputTokensPerTurn / 1e6) * r.output;
  turns = t;
  if (runCost >= cfg.maxBudgetUsd) {
    stoppedBy = "budget";
    break;
  }
}
console.log({ runCostUsd: +runCost.toFixed(4), monthlyUsd: +(runCost * cfg.runsPerMonth).toFixed(2), turns, stoppedBy });
```

**What this offline calculation cannot establish:** It cannot measure your repository's real prompt-cache hit rate across multi-minute test suites (where turns lasting over five minutes expire Anthropic's 5-minute TTL unless you switch to 1-hour writes at `2.0×`), it cannot observe unpublished Pro, Max, or Team five-hour or weekly subscription ceilings, and it excludes tax, regional `1.1×` US-only multipliers, and hidden extended-thinking token variance. Treat it as a pre-deployment budget bound, then calibrate against actual `total_cost_usd` logs and Console invoices after your first 20 CI runs.

## Pre-launch CI authentication and cost checklist

Before merging a Claude Code CI workflow onto `main`, verify these six items in order:

1. **Confirm credential ownership.** Use a dedicated Anthropic Console workspace (`ANTHROPIC_API_KEY` or `anthropics/claude-code-action@v1` Workload Identity Federation) or Bedrock/Vertex/Foundry OIDC—never a shared employee Pro, Max, Ultra, or Team `CLAUDE_CODE_OAUTH_TOKEN`.
2. **Match auth to `--bare`.** If the job invokes `claude --bare -p` on untrusted or multi-contributor branches, verify that authentication comes from `ANTHROPIC_API_KEY`, `ANTHROPIC_AUTH_TOKEN` (for a gateway), `--settings` `apiKeyHelper`, or a cloud provider switch—not `CLAUDE_CODE_OAUTH_TOKEN` or direct CLI federation env vars.
3. **Clear conflicting environment variables.** Ensure only one credential mechanism is defined in the job environment so `ANTHROPIC_API_KEY` cannot silently override WIF or cloud switches.
4. **Lock down tools and stdin size.** Pair `--permission-mode dontAsk` with the narrowest `--allowedTools` list, truncate piped diffs and logs well below 10 MB (and below 100K tokens on Haiku 5.5), and keep prompts append-only to protect cache hits.
5. **Set both CLI and Console ceilings.** Add `--max-turns`, set `--max-budget-usd` 25% below your per-job target, configure a monthly workspace spend cap in the Anthropic Console, and add GitHub Actions `concurrency` cancellation.
6. **Fail on non-JSON, capped, or errored output.** Validate JSON first, parse `is_error`, `subtype`, and `total_cost_usd` defensively alongside the process exit code, and wire workflow scaffolding quickly using the [Setup Claude CI](/commands/workflow/setup-claude-ci) command or our [GitHub Actions setup guide](/guides/advanced/claude-code-ci-github-actions).
