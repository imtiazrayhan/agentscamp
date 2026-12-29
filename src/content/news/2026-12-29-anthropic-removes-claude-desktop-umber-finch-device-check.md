---
title: "Anthropic Pulls Hidden Claude Desktop Device Check (\"Umber Finch\")"
description: "Anthropic ends its Dec 15–27 Claude Desktop & mobile fraud test, starts deleting data, and ships removal builds (20.3155.2 stable, 19.39161.8 staggered)."
kind: "update"
category: "tools"
date: "2026-12-29"
author: "Imtiaz Rayhan"
topics:
  - "ai-safety-security"
  - "devops-infra"
  - "ai-at-work"
audience:
  - "developers"
  - "security"
  - "devops"
  - "ai-engineers"
tags:
  - "anthropic"
  - "claude-desktop"
  - "privacy"
  - "telemetry"
  - "endpoint-security"
  - "umber-finch"
summary: "Anthropic confirmed on December 29, 2026 that it shut down its December 15–27 'Umber Finch' fraud-prevention device check in Claude Desktop and mobile apps, began deleting data, and shipped removal builds (20.3155.2 stable, 20.9373.0+ latest, 19.39161.8+ staggered). Team, Enterprise, API, and Claude Code CLI were excluded."
keyTakeaways:
  - "Anthropic says the test ran December 15–27 on fewer than 10% of Free, Pro, Max, and Ultra Claude Desktop accounts—and never ran on Team, Enterprise, API, third-party, Government, or terminal Claude Code accounts—while acknowledging personal logins on work machines could still be sampled."
  - "Anthropic admitted the deployed code 'was broader than the test required, and could have allowed for access to data that we did not collect,' ended similar dormant test code on iOS and Android, and began deleting collected records except where legally required."
  - "Removal requires Claude Desktop 20.3155.2+ on the stable channel, 20.9373.0+ on latest, or 19.39161.8+ on staggered; Linux apt installs never auto-update (requiring sudo apt update && sudo apt upgrade), and mobile code removal waits on upcoming app-store updates."
  - "Attributed binary audits by LiteLoaderCC (Windows 20.3155.1) reported a server-unlocked 61,712-byte WASM module running 153 native Windows queries into a 136-field, 8,291-byte report, and confirmed 20.3155.2 strips the payload."
  - "Anthropic's FAQ notes that seeing an Umber Finch file alone does not prove data collection; an independent macOS app.asar audit (Umber-Finch-check) distinguishes permission-check records (umber-finch.json) from worker activation logs and server-accepted submission records (umber-finch-3.json)."
sources:
  - title: "Removing a fraud prevention test from Claude"
    url: "https://support.claude.com/en/articles/19289096-removing-a-fraud-prevention-test-from-claude"
    publisher: "Anthropic"
  - title: "Install Claude Desktop"
    url: "https://support.claude.com/en/articles/10065433-install-claude-desktop"
    publisher: "Anthropic"
  - title: "Manage Claude Desktop updates"
    url: "https://claude.com/docs/third-party/claude-desktop/updates"
    publisher: "Anthropic"
  - title: "LiteLoaderCC Claude Risk Control Report"
    url: "https://github.com/LiteLoaderCC/claude-risk-control-report"
    publisher: "LiteLoaderCC (Independent Security Audit)"
  - title: "Umber-Finch-check Local Trace Audit Script"
    url: "https://github.com/LayoutXML/Umber-Finch-check"
    publisher: "LayoutXML (Independent Audit Tool)"
related:
  - "tool:claude"
  - "tool:claude-code"
  - "guide:data-privacy-for-llm-apps"
  - "guide:claude-subscription-vs-api-in-ci"
  - "guide:software-supply-chain-security"
faq:
  - q: "Did the Umber Finch fraud test run on Claude Code CLI or Enterprise accounts?"
    a: "According to Anthropic's December 29 disclosure, the test never ran on Team, Enterprise, API, third-party, Claude for Government, or terminal Claude Code accounts. However, Anthropic notes that signing into a personal Free, Pro, Max, or Ultra account inside Claude Desktop on a work laptop could still have triggered inclusion."
  - q: "Which Claude Desktop versions remove the Umber Finch module?"
    a: "Anthropic lists 20.3155.2 or higher on the default stable channel, 20.9373.0 or higher on the latest channel, and 19.39161.8 or higher on the staggered channel. Linux apt users must run sudo apt update && sudo apt upgrade manually because Linux builds do not self-update, and community reports note Windows 20.5529.0 still carried the module."
  - q: "Does finding umber-finch.json on disk mean Anthropic collected device data?"
    a: "Not by itself. Anthropic says Claude Desktop wrote an Umber Finch file when asking servers for permission before collecting anything. Independent static analysis of macOS app.asar builds in Umber-Finch-check separates umber-finch.json (permission request) from [umber-finch] worker forked log entries, umber-finch-2.json (macOS attestation), and umber-finch-3.json (written after a report is accepted)."
---

Anthropic confirmed in a [Help Center disclosure](https://support.claude.com/en/articles/19289096-removing-a-fraud-prevention-test-from-claude) updated December 29, 2026 (`00:52 UTC`) that it ended an undisclosed device-inspection fraud test inside [Claude](/tools/claude) Desktop and mobile apps, began deleting collected records, and shipped patched desktop builds removing the module. For engineering and security teams, the incident surfaces two operational boundaries: personal plans used on corporate laptops fell inside the test cohort, and Linux or MDM-pinned desktop fleets do not receive the removal patch automatically.

## Scope of Anthropic's December 15–27 device check

Anthropic states the test targeted bulk fake-account creation and unauthorized resellers serving banned users or unsupported regions. Per its disclosure, the test ran in Claude Desktop from **December 15 to December 27, 2026**, reaching **fewer than 10% of Free, Pro, Max, and Ultra accounts**.

- **Excluded plans and tools:** Team, Enterprise, API, third-party Claude, Claude for Government, and terminal [Claude Code](/tools/claude-code).
- **BYOD personal-login gap:** Signing into a personal Free, Pro, Max, or Ultra plan inside Claude Desktop on a work laptop could still trigger inclusion.
- **Mobile apps:** Anthropic confirmed iOS and Android shipped related test code—now disabled, with collected data being deleted (barring legal holds under its Privacy Policy) and code removal pending upcoming app-store updates.

## What Anthropic disclosed vs. what binary audits found

Anthropic lists seven collected categories—hashed-on-device identifiers (machine IDs, hardware serials, TPM public keys, plus an app-generated public key hashed before storage), CPU/memory/GPU/disk specs, OS/disk-encryption/antivirus status, network/VPN/proxy state, region/time zone/language, remote-access or employer/school management status, and device-disguising tools—while stating it **did not read chats, documents, or typed text** and could not control devices.

Anthropic acknowledged that *"this code was broader than the test required, and could have allowed for access to data that we did not collect."* Independent reverse-engineering explains the scrutiny:

- **Reported Windows inspection (`LiteLoaderCC`):** In its [December 25 report](https://github.com/LiteLoaderCC/claude-risk-control-report), `LiteLoaderCC` captured a `POST /api/organizations/{org}/device_check_token` response on Windows `20.3155.1` and decrypted `umber-finch.bin` offline behind remote flag `4002574122`. Its trace reported a **61,712-byte WebAssembly module** running **153 native Windows queries** into an **8,291-byte, 136-field report** covering hardware, TPM/Secure Boot, proxy/hosts edits, loaded hooking/sandbox modules, listening ports, and input-event counts, while confirming `20.3155.2` removes the payload and worker calls.
- **Scope caveat:** `LiteLoaderCC` notes server responses whitelisted which fields were requested per run and that macOS and server-side storage were not directly verified in that capture.

## Reading local `Umber Finch` traces without false alarms

Anthropic's FAQ states that seeing an `Umber Finch` file on disk does not prove collection because Claude Desktop wrote it when asking server permission. A read-only audit script built from static inspection of six macOS `app.asar` builds ([Umber-Finch-check](https://github.com/LayoutXML/Umber-Finch-check)) maps four artifacts in Claude's data directory (`~/Library/Application Support/Claude`, `%LOCALAPPDATA%\Claude-Data` or `%APPDATA%\Claude`, `~/.config/Claude`):

| Local artifact | When written (static macOS `app.asar` audit) | Audit meaning |
| --- | --- | --- |
| `umber-finch.json` | Before initial server permission request when gate `4002574122` is on | Check initiated; not proof of collection |
| `[umber-finch] worker forked` (log) | After server returns decryption key and worker starts | Module activated |
| `umber-finch-2.json` | During macOS Apple attestation after key delivery | Module activated (macOS) |
| `umber-finch-3.json` | After server accepts the completed report | Report submitted |

Log rotation can clear earlier entries, so use `umber-finch-3.json` and worker-fork logs as positive indicators while enforcing clean versions for remediation.

## Patched release channels, Linux gaps, and mobile code

Anthropic specifies three minimum removal floors by channel: **Stable (default) `20.3155.2+`**, **Latest `20.9373.0+`**, and **Staggered `19.39161.8+`**.

Two rollout traps require manual verification. First, `Umber-Finch-check` issue `#7` reports Windows build `20.5529.0` still contained the module—check against the exact channel floor rather than assuming any build above `20.3155.2` is clean. Second, per Anthropic's [installation](https://support.claude.com/en/articles/10065433-install-claude-desktop) and [update docs](https://claude.com/docs/third-party/claude-desktop/updates), **Linux builds never auto-update** (`apt` users must run `sudo apt update && sudo apt upgrade`, and standalone `.deb` installs get no updates), while MDM fleets using `disableAutoUpdates` stay pinned until IT pushes the patch (default macOS/Windows updaters force a restart within 72 hours of download).

## What security and engineering teams should audit now

Relying on Anthropic's Enterprise exclusion misses any engineer using a personal Pro or Max login on a corporate laptop. Apply three checks alongside [LLM data privacy](/guides/ai-safety/data-privacy-for-llm-apps) and [software supply chain security](/guides/ai-safety/software-supply-chain-security) baselines:

1. **Inventory desktop builds across OSes:** Confirm macOS, Windows, and especially Linux `apt`/`.deb` hosts meet `20.3155.2+`, `20.9373.0+`, or `19.39161.8+`, and track the pending iOS/Android removal builds.
2. **Tighten BYOD login policy:** Disallow personal-plan sign-ins on managed desktops where non-enterprise client telemetry breaches policy, or route developer work through terminal Claude Code and API keys.
3. **Triage traces accurately:** Escalate on `[umber-finch] worker forked` logs or `umber-finch-3.json` rather than `umber-finch.json` alone, and never post raw `umber-finch*.json` files publicly since they can hold keys and hashed account IDs.
