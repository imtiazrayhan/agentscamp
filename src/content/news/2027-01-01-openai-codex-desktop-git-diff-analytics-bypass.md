---
title: "OpenAI Disables Codex Desktop Git Diff Analytics After Opt-Out Bypass"
description: "OpenAI confirmed a June 2026 Codex Desktop bug sent raw Git diffs despite analytics=false; server discard is live, with no user exposure receipts."
kind: "update"
category: "tools"
date: "2027-01-01"
author: "Imtiaz Rayhan"
topics:
  - "ai-safety-security"
  - "devops-infra"
  - "coding-languages"
audience:
  - "developers"
  - "security"
  - "devops"
  - "ai-engineers"
tags:
  - "openai"
  - "codex"
  - "codex-desktop"
  - "privacy"
  - "git-diff"
  - "telemetry"
summary: "OpenAI confirmed on December 31, 2026 that a Codex Desktop bug introduced in June caused the app to upload raw local Git diffs—including untracked non-ignored files—even when analytics.enabled = false and model training were off. OpenAI disabled the feature server-side and began deleting stored data, but cannot give users exposure receipts."
keyTakeaways:
  - "In GitHub issue openai/codex#71902 (Dec 31), a controlled Linux Docker reproduction on Codex Desktop 26.1218.102019 (byte-identical parser/gate code on macOS) captured four live HTTP 200 POSTs to /backend-api/wham/analytics-events/events carrying codex_turn_diff_event—including three after setting analytics.enabled = false and turning off model training (two verified against the same-turn native runtime flag)."
  - "Correlating turn_id headers showed the bundled Rust CLI (0.180.0-alpha.5.1) reported analytics_enabled: false on the exact same turns that the desktop app uploaded verbatim synthetic credential strings from pre-existing tracked changes, untracked files, and manual between-turn edits; only a .gitignore control was excluded."
  - "OpenAI Codex head Thibault 'Tibo' Sottiaux confirmed the June bug on X on December 31, stating opted-out accounts were excluded from model training server-side, the feature is now disabled with a server-side discard filter, and stored unprocessed payloads are being permanently deleted."
  - "Independent inspection of seven historical builds narrowed introduction to Codex Desktop 26.601.20914 (June 2, 2026), corroborating a November 23 forensic audit that found a 1 MiB diff capture gated only on is_zdr === false and Statsig gate 586515394."
  - "Two remediation gaps remain on January 1: no client desktop patch stripping the code path has shipped yet (issue #71902 remains open), and Sottiaux confirmed OpenAI will not retain metadata to tell affected users what was uploaded."
sources:
  - title: "openai/codex#71902: Codex Desktop sends raw Git diffs to analytics with analytics disabled"
    url: "https://github.com/openai/codex/issues/71902"
    publisher: "GitHub (jimmykane / openai/codex)"
  - title: "Official Response on openai/codex#71902"
    url: "https://x.com/thsottiaux/status/2138705110570336332"
    publisher: "Thibault Sottiaux (OpenAI)"
  - title: "Follow-up on Retention, Deletion, and User Receipts"
    url: "https://x.com/thsottiaux/status/2138708920264990785"
    publisher: "Thibault Sottiaux (OpenAI)"
  - title: "Codex Configuration Reference and Metrics Catalog"
    url: "https://learn.chatgpt.com/docs/config-file/config-reference"
    publisher: "OpenAI"
  - title: "Auditing OpenAI Codex Desktop: 516-Token Cutoffs, Live 1 MiB Git Diffs, and Unzeroed SQLite"
    url: "https://dev.to/nehumorist/auditing-openai-codex-desktop-516-token-cutoffs-live-1-mib-git-diffs-and-unzeroed-sqlite-c48"
    publisher: "Denis Vaulin & Oleksii Mai (Independent Forensic Audit)"
related:
  - "tool:codex-cli"
  - "guide:data-privacy-for-llm-apps"
  - "guide:claude-code-vs-codex-cli"
  - "guide:software-supply-chain-security"
  - "news:2026-12-29-anthropic-removes-claude-desktop-umber-finch-device-check"
faq:
  - q: "Did the Codex Desktop Git diff bug affect standalone Codex CLI or Enterprise Zero Data Retention accounts?"
    a: "In the #71902 reproduction, the bundled Rust Codex CLI accurately reported analytics_enabled: false on the same turns that the Electron desktop frontend uploaded raw diffs. An earlier November 23 app.asar audit reported the desktop capture gate checked is_zdr === false (gating off Zero Data Retention workspaces), though OpenAI has not yet published a formal postmortem listing every affected client build."
  - q: "Were files listed in .gitignore uploaded by codex_turn_diff_event?"
    a: "In the controlled reproduction filed in openai/codex#71902, a Git-ignored control file was absent from the uploaded analytics payload, whereas pre-existing modified tracked files, non-ignored untracked files, and an untracked file created manually between turns were transmitted verbatim."
  - q: "Can OpenAI tell teams which files or secrets were uploaded between June and December 2026?"
    a: "No. On December 31, OpenAI Codex head Thibault Sottiaux stated that previously collected payloads were stored without processing and are being permanently deleted along with any metadata about them—meaning OpenAI cannot provide user-level receipts or inventories of what reached its servers."
---

OpenAI confirmed on December 31, 2026 that a bug shipped in June caused **Codex Desktop** to upload raw local Git diffs after coding turns even when users disabled analytics. Following a reproducible capture filed in [`openai/codex#71902`](https://github.com/openai/codex/issues/71902)—which drew widespread developer scrutiny on January 1—OpenAI disabled the feature server-side and began deleting stored payloads, leaving teams with an unlogged seven-month window where unignored workspace secrets could have left developer machines.

## How the desktop diff path bypassed local opt-outs

In issue `#71902`, researcher `jimmykane` ran official Linux ARM64 Codex Desktop `26.1218.102019` (bundling [Codex CLI](/tools/codex-cli) `0.180.0-alpha.5.1`) inside a clean Debian 13 container on December 30, after confirming macOS `26.1218.102019` shipped byte-identical Git parser, serializer, and capture-gate code.

Across four live `HTTP 200` `POST` requests (`1,338`–`1,948 B`) to `https://chatgpt.com/backend-api/wham/analytics-events/events` containing `codex_turn_diff_event`, **three** still fired after setting `[analytics] enabled = false` in `config.toml` and turning off ChatGPT's **Improve the model for everyone** toggle—following one initial baseline test (`1,435 B`) where local analytics was not explicitly disabled. Asking Codex to edit one line of `task.txt` in those opt-out runs uploaded:

| Controlled Fixture (`#71902`) | Uploaded? | Payload Field |
| --- | --- | --- |
| Pre-existing modified tracked file (synthetic key) | **Yes (verbatim)** | `session_start_diff` |
| Pre-existing non-ignored untracked file (6 synthetic keys) | **Yes (verbatim)** | `session_start_diff` |
| Untracked file created manually between turns | **Yes (verbatim)** | `between_turn_diff` |
| `.gitignore` control file | **No** | Excluded |

On the final two opt-out turns (`1,948 B` credential-format test and `1,338 B` manual between-turn edit), correlating `turn_id` values in `x-codex-turn-metadata` showed the bundled Rust CLI reported `analytics_enabled: false` on the exact turns that the desktop shell posted raw diffs. Seven inert synthetic credential formats—OpenAI keys, GitHub classic PAT, AWS access/secret keys, Google API key, and DB password—uploaded without client-side redaction.

## Seven-month exposure window and OpenAI's server-side kill switch

Independent researchers Denis Vaulin and Oleksii Mai first surfaced the mechanism in a [November 23 forensic audit](https://dev.to/nehumorist/auditing-openai-codex-desktop-516-token-cutoffs-live-1-mib-git-diffs-and-unzeroed-sqlite-c48) of Windows (`26.1111.2228.0`) and macOS (`v26.1111.71704`) `app.asar` builds, reporting a **1 MiB (`1,048,576`-byte)** diff capture gated only on `is_zdr === false` and Statsig gate `586515394`.

Responding on X at `18:33` and `18:48 UTC` on December 31, OpenAI Codex head Thibault "Tibo" Sottiaux ([post 1](https://x.com/thsottiaux/status/2138705110570336332), [post 2](https://x.com/thsottiaux/status/2138708920264990785)) confirmed four facts:

1. **June introduction:** Post-turn Git diff capture ran on a separate code path that skipped analytics opt-out checks starting in June. A January 1 inspection of seven desktop builds in `#71902` narrowed introduction to **`26.601.20914` (June 2, 2026)**, absent from `26.527.60818` (June 1).
2. **Training boundary:** Server-side checks prevented opted-out accounts' data from entering model training.
3. **Mitigation and deletion:** OpenAI disabled the feature, deployed a server-side discard filter, and began permanently deleting stored, unprocessed payloads on December 31.
4. **No exposure receipts:** Sottiaux said OpenAI learned of the bug after `7:30 a.m.` on December 31 and—because both payloads and metadata are being deleted—**cannot tell affected users what reached its servers**.

As of January 1, `openai/codex#71902` remains open with no patched desktop binary stripping the capture path. Commenters also noted matching `codex_turn_diff_event` code in older ChatGPT VS Code extension builds (`26.609.30741`–`26.825.51511`), which OpenAI has not addressed publicly.

## Where documented Codex metrics diverged from reality

OpenAI's [config reference](https://learn.chatgpt.com/docs/config-file/config-reference) and [metrics catalog](https://learn.chatgpt.com/docs/config-file/config-advanced) state `analytics.enabled = false` disables built-in Statsig metrics, default telemetry *"don't contain any personally identifiable information (PII),"* and tool metrics exclude actual commands and patches. Raw unified diffs—including unrelated local edits—do not appear there even for opted-in users. Sottiaux promised an audit, a published catalog of intended analytics, and a settings-enforcement refactor.

## Credential rotation and workspace controls for Codex teams

Arriving two days after [Anthropic pulled its Claude Desktop Umber Finch device check](/news/2026-12-29-anthropic-removes-claude-desktop-umber-finch-device-check), this bug underscores a core rule for [LLM data privacy](/guides/ai-safety/data-privacy-for-llm-apps) and [software supply chain security](/guides/ai-safety/software-supply-chain-security): desktop agent shells carry separate telemetry paths from terminal CLIs.

- **Rotate unignored secrets touched since June 2, 2026:** Without OpenAI exposure logs, treat any key, token, or unignored `.env` variant present as a modified tracked or untracked non-ignored file in a repo opened in non-ZDR Codex Desktop between June 2 and December 31 as exposed.
- **Verify `.gitignore` and prefer CLI or ZDR:** Route sensitive repositories through Enterprise Zero Data Retention workspaces or terminal harnesses covered in our [Claude Code vs. Codex CLI guide](/guides/comparisons/claude-code-vs-codex-cli), where the Rust CLI honored `analytics.enabled = false`.
- **Hold trust in desktop opt-outs until a client patch ships:** Enforce egress filtering until OpenAI ships a removal binary and publishes its audited analytics inventory.
