---
title: "Anthropic OSS Scanner Hits 21,337 Patches, Adds GitHub Security Advisories"
description: "Anthropic's OSS Scanner logged 85,077 reports and 21,337 patches across 594 repos ($8.7M API cost), adding GitHub advisories and severity cutoffs."
kind: "update"
category: "tools"
date: "2026-12-24"
author: "Imtiaz Rayhan"
topics:
  - "ai-safety-security"
  - "review-qa"
  - "ai-agents-systems"
  - "devops-infra"
audience:
  - "security"
  - "developers"
  - "devops"
  - "ai-engineers"
tags:
  - "anthropic"
  - "oss-scanner"
  - "vulnerability-scanning"
  - "github-security-advisories"
  - "appsec"
summary: "Anthropic's Frontier Red Team published two-month OSS Scanner metrics on December 22, 2026: 594 enrolled repos received 85,077 reports and patched 21,337 bugs (4,378 high/critical) at $8.7M in API spend. New project.yaml options add private GitHub Security Advisories, severity cutoffs, and custom guidelines."
keyTakeaways:
  - "Across 594 enrolled repositories from October 15 to December 15, OSS Scanner sent 85,077 reports (827 packets); maintainers patched 25% overall (21,337) and 36% of high/critical findings (4,378 of 12,253) with a 4.7-day high/critical median fix time."
  - "External CVD auditors confirmed 99/100 critical/high findings (one was already public) and 94% of medium findings, but only 76% of low-severity findings—where ordinary bugs and hardening tips dominated."
  - "84% of reports included a Claude-vetted patch, yet maintainers merged only 17% unchanged (49% lightly edited, 34% rewritten); size-controlled 14-day revert rates were 0.5% for Claude patches versus 2.3% for maintainer patches."
  - "Anthropic spent an estimated $8.7M in API usage ($8,200 average per 103-bug packet; $79 per report; $550 per high/critical finding) across a 12+-stage unoptimized pipeline, plus ~11% run-to-run scan variance."
  - "Five December 22 workflow updates add private GitHub Security Advisories, per-channel severity cutoffs, custom report and patch guidelines, dependency CVE notifications, and automatic backlog scan pausing via project.yaml."
sources:
  - title: "OSS Scanner: Early results and updates"
    url: "https://www.anthropic.com/research/oss-scanner-dec-2026"
    publisher: "Anthropic"
  - title: "anthropics/oss-scanner Public Enrollment Repository"
    url: "https://github.com/anthropics/oss-scanner"
    publisher: "Anthropic"
  - title: "Anthropic OSS Scanner Documentation and Eligibility FAQ"
    url: "https://red.anthropic.com/oss-scanner/"
    publisher: "Anthropic"
related:
  - "news:2026-12-22-openai-gpt-6-2-cyber-daybreak"
  - "news:2026-12-17-google-gemini-titanium-cyber-defense"
  - "guide:human-in-the-loop-ai-workflows"
  - "guide:sandboxing-ai-generated-code"
  - "agent:security-auditor"
faq:
  - q: "Who can enroll a repository in Anthropic's free OSS Scanner service?"
    a: "Anthropic accepts established open-source repositories using OSS-Fuzz-style criteria—prioritizing remote attack exposure, downstream dependency count, OpenSSF criticality score, and standard open-source licensing—via pull request to github.com/anthropics/oss-scanner with a project.yaml and Dockerfile."
  - q: "Does Anthropic apply a 90-day public disclosure deadline to OSS Scanner findings?"
    a: "No. Because OSS Scanner delivers automated, unreviewed model output rather than human-vetted Coordinated Vulnerability Disclosure (CVD) reports, Anthropic states it imposes no 90-day disclosure clock and will not make findings public."
  - q: "Does PGP encryption protect reports routed through the new GitHub Security Advisories channel?"
    a: "No. According to anthropics/oss-scanner documentation, an armored OpenPGP key in project.yaml encrypts email delivery to primary_contact only (and cannot be combined with auto_ccs); private GitHub Security Advisories are delivered unencrypted through GitHub's native reporting workflow."
---

Anthropic's Frontier Red Team published two-month production metrics and five workflow upgrades for **OSS Scanner** on December 22, 2026. Unlike gated cyber previews such as [OpenAI's GPT-6.2 Cyber](/news/2026-12-22-openai-gpt-6-2-cyber-daybreak) and [Google's Gemini Titanium](/news/2026-12-17-google-gemini-titanium-cyber-defense), the report exposes real-world patch rates, false-positive splits, and API unit economics across **594 open-source projects**—showing where automated finding works today and why small teams still drown in low-severity triage.

## Two-month patch rates, accuracy, and revert data

Between October 15 and December 15, 2026, OSS Scanner delivered **85,077 reports** across **827 packets** (with no human review and no 90-day public disclosure clock). Maintainers patched **21,337 issues (25%)** overall and **4,378 of 12,253 high/critical findings (36%)**, matching six months of Anthropic's manual Coordinated Vulnerability Disclosure (CVD) patch volume within the first two weeks. Median time to fix held at **6.6 days** overall (corrected from 6.4 on December 22) and **4.7 days** for high/critical issues.

External CVD auditors sampled December reports and confirmed a clear precision boundary by severity:

| Severity Tier (Early Dec Audit) | Met CVD Vulnerability Bar | Operational Implication |
| --- | ---: | --- |
| Critical / High (`n = 100`) | 99% (99/100; 1 already public) | Ready for direct maintainer triage |
| Medium (`n = 49`) | 94% (46/49) | High signal with occasional scope disputes |
| Low (`n = 51`) | 76% (39/51) | Roughly 1 in 4 are plain bugs or hardening tips |

Severity ratings matched external reviewers **78%** of the time (186 confirmed findings, off by one level in 38 of 40 disagreements—with the caveat that reviewers saw the scanner's label). Across ~1,600 GitHub comments in 76 projects, maintainers flagged **3.5%** of findings as non-bugs and lodged complaints on fewer than 5%, mostly over inflated severity or oversized initial batches. On identical codebases, newer models nearly doubled recall—from **369 findings** in October to **584** in November and **734** in December—but runs still vary by **~11%** on the same commit.

On remediation, **71,199 reports (84%)** shipped with a second-agent-vetted patch (`12,213` had rejected attempts; `1,665` had none). Yet only **17%** of merged fixes used Claude's patch untouched; **49%** needed minor edits and **34%** were rewritten. Once merged, unchanged Claude patches rolled back at **0.2%** within 14 days (**0.5%** size-controlled; median 27 lines vs. maintainers' 45) versus **2.3%** for maintainer-written fixes and **3.2%** for edited patches. Clean-fix rates reached **85%** for Claude patches versus **62%** for maintainers (5% vs. 22% regressions), though Anthropic notes maintainers hand-write fixes for harder bugs.

## Unit economics: $8.7 million across 827 scan packets

Anthropic disclosed what this 12+-stage pipeline (discovery, validation, patching, verification, deduplication, severity calibration) actually costs before optimization: an estimated **$8.7 million in API usage**—subsidized through its Defender Advantage Fund—plus tens of thousands of dollars in server costs.

- **Per-packet spend:** **$8,200** average for 103 bugs (95% range: 2–308 bugs, **$190–$22,000**).
- **Per-finding spend:** **$79** across all reports, or **$550** counting only high- and critical-severity vulnerabilities.

## Five project.yaml upgrades for maintainer triage

Maintainers can now configure five new controls by opening a pull request to [`anthropics/oss-scanner`](https://github.com/anthropics/oss-scanner):

1. **Private GitHub Security Advisories:** Route findings (with reproducer and patch) into native GitHub advisories via `output_format.github_security_advisory.min_severity` after enabling private reporting and adding `oss-scanner` as a trusted reporter. Note that `pgp` keys encrypt email delivery to `primary_contact` only and do not apply to GitHub advisories.
2. **Per-channel severity cutoffs:** Restrict `email` or `github_security_advisory` to `low`, `medium`, `high`, `critical`, or `none`.
3. **Custom report and patch guidelines:** Add optional `report_guidelines` and `patch_guidelines` files alongside `threat_model`—for instance, requesting brief human summaries paired with detailed patches for coding agents.
4. **Dependency risk alerts:** Ad hoc notifications for major CVEs in upstream dependencies with suggested fixes.
5. **No-finding notices and backlog pausing:** Explicit clean-scan emails, plus automatic scan pauses (alongside manual `disabled: true`) when prior packets remain unresolved.

## When to enroll—and why DIY scanning still costs too much

At **$8,200 per average packet** and **11% scan-to-scan variance**, almost no open-source team should recreate a 12-stage frontier scanner on its own API budget; keep self-funded LLM checks scoped to pull requests with a [security auditor workflow](/agents/quality-security/security-auditor). Eligible maintainers meeting OSS-Fuzz-style criticality criteria should enroll via `project.yaml`, supply a tight `threat_model.md` and offline `Dockerfile` (following [sandboxed code execution](/guides/advanced/sandboxing-ai-generated-code) practices), and set `min_severity: medium` or `high` to cut the 24% low-severity noise. Route suggested patches through [human-in-the-loop review gates](/guides/workflow/human-in-the-loop-ai-workflows)—83% of real merges still require human edits.
