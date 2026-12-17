---
title: "Google Unveils Gemini Titanium Cyber Model Under Fairwind Beacon"
description: "Google DeepMind debuts Gemini Titanium ($6/$30 per 1M tokens) under vetted Fairwind Beacon for vuln discovery, patching, pentesting, and binary RE."
kind: "update"
category: "models"
date: "2026-12-17"
author: "Imtiaz Rayhan"
topics:
  - "ai-safety-security"
  - "review-qa"
  - "ai-agents-systems"
audience:
  - "security"
  - "developers"
  - "ai-engineers"
  - "devops"
tags:
  - "google"
  - "gemini-titanium"
  - "cybersecurity"
  - "fairwind"
  - "red-teaming"
summary: "Google DeepMind introduced Gemini Titanium on December 16, 2026, a frontier cybersecurity model priced at $6/1M input and $30/1M output tokens. Access is restricted to vetted partners via the new Fairwind Beacon tier, spanning vulnerability discovery, exploitation, pentesting, patching, reverse engineering, SecOps, and AI red teaming."
keyTakeaways:
  - "Gemini Titanium is priced at $6 per 1M input tokens and $30 per 1M output tokens, accessible only to vetted critical infrastructure operators, allied governments, and authorized red-team or research providers under the new Fairwind Beacon tier."
  - "Google expands beyond prior Gemini cyber training with three new domains: binary and malware reverse engineering (99.2% on SRE-Bench), enterprise SecOps (85.2% on real customer alerts), and AI red teaming (65.3% prompt-injection ASR on internal benchmarks)."
  - "On software security benchmarks, Titanium posts 92.2% pass@1 on SEC-bench Pro, 63.5% Chrome V8 arbitrary code execution on ExploitBench PLUS (100% on ExploitBench V8), and a 14.6-point uplift over Gemini 4 Neon on black-box pentesting."
  - "In early testing, five researchers and groups reported more than 100 zero-days across critical internet systems within 48 hours; Chrome's CodeMender pipeline also found 140 previously unknown Chromium bugs (5x competing models)."
  - "Fairwind Beacon requires enhanced due diligence, CISO-level security leadership, phishing-resistant MFA, and strict non-redistribution terms; standard developers and enterprises cannot access Titanium directly."
sources:
  - title: "Advancing frontier cyber defense with Gemini Titanium"
    url: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-titanium-frontier-cyber-defense/"
    publisher: "Google DeepMind"
  - title: "The Fairwind Program: Gemini Cyber Models for Defenders"
    url: "https://deepmind.google/fairwind-program/"
    publisher: "Google DeepMind"
related:
  - "tool:gemini"
  - "guide:defending-prompt-injection"
  - "guide:red-teaming-llm-applications"
  - "guide:camel-dual-llm-prompt-injection-defense"
  - "glossary:prompt-injection"
  - "glossary:red-teaming"
faq:
  - q: "Who can access Gemini Titanium and how much does it cost?"
    a: "Gemini Titanium costs $6 per million input tokens and $30 per million output tokens, but it is not publicly available. Access is limited to approved critical infrastructure operators, allied governments, and authorized red-team or security research providers (plus eligible defensive academic labs) through Google's Fairwind Beacon tier."
  - q: "What security requirements apply to Fairwind Beacon organizations?"
    a: "Beyond baseline Fairwind vetting, applicants must pass enhanced due diligence, demonstrate accountable security leadership such as a CISO, and clear a comprehensive security controls review. Approved organizations must enforce user-level authentication and phishing-resistant MFA, restrict access to internal security, incident response, or pentest teams, track usage, and never share or resell access."
  - q: "What can teams use if they do not qualify for Fairwind Beacon?"
    a: "Vetted enterprises in the core Fairwind tier can use Neon for cyber, Carbon for cyber, and Argon for cyber for defensive workflows, though reverse engineering is exclusive to Fairwind Beacon. Ineligible organizations can still use Google's CodeMender agent with publicly available Gemini models or other Google AI Threat Defense products."
---

Google DeepMind introduced **Gemini Titanium** on December 16, 2026, a frontier cybersecurity model built on the [Gemini](/tools/gemini) 4 safety stack and priced at **$6 per million input tokens** and **$30 per million output tokens**. Because of its dual-use capabilities, Google is withholding Titanium from public APIs and releasing it exclusively through **Fairwind Beacon**, a new, stricter tier of its Fairwind Program for vetted defenders.

## What changed

Titanium is trained across seven end-to-end cybersecurity workflows—extending four existing areas (vulnerability discovery, exploit validation, penetration testing, and patching) with three capabilities not previously trained into Gemini models:

- **Reverse engineering:** Decompiling and analyzing obfuscated binaries and malware. On `SRE-Bench`, Titanium scores **99.2%**. In isolated Mandiant testing, it rebuilt nearly **99.05%** of a standalone program byte-for-byte, compared with under 1% for Google's prior cyber model.
- **Enterprise SecOps:** Trained in large-scale cyber ranges for lateral-movement simulation and incident investigation. It hits **85.2%** accuracy on real customer alert benchmarks and **79.9%** on simulated root-cause analysis (more than **2.3× faster** than the prior top-scoring model), while topping `PostExploitBench` with **40% fewer tool calls** than Gemini 4 Neon (**16% fewer** on Google's internal Cyber Range Investigation benchmark).
- **AI red teaming and hardening:** On Google's internal evaluations against safety-mitigated AI systems, Titanium autonomously generates attacks reaching a **65.3%** attack success rate (ASR) for indirect prompt injection and **58.4%** ASR for cyber jailbreaking. Defensively, it drops to **0.0% ASR** on Gray Swan's Indirect Prompt Injection Benchmark 1.0 and **0.3% ASR@15** on Benchmark 2.0 (down from **2.3%** for Gemini 4 Neon).

## Reported benchmarks and field tests

Google's announcement reports both benchmark scores and controlled partner evaluations (context length, rate limits, and a public model card were not published in the launch post):

| Evaluation / Partner | Reported Result |
| --- | --- |
| `SEC-bench Pro` (vuln discovery) | 92.2% pass@1 |
| `ExploitBench PLUS` / `ExploitBench V8` | 63.5% Chrome V8 ACE / 100% (V8) |
| `WebExploitBench v1.2` + internal pentest | +14.6 percentage points vs. Gemini 4 Neon |
| `CWE-Bench v2` (patching) | State of the art (exact score not disclosed) |
| Chrome / CodeMender (Chromium C++) | 140 new vulns (5× competing class); better patches in >97% of cases |
| 48-hour researcher test (5 researchers/groups) | 100+ zero-days reported on critical internet systems |
| Wiz Red Agent (authorized target) | Full unauthenticated cloud bypass in 15 min vs. 0 criticals in 370+ prior agent-hours |
| Mandiant (9-host, 37-vuln lab network) | All known privilege-escalation paths in under 2 hours |

## Access, governance, and availability

Select cybersecurity partners and critical infrastructure customers already have API access through Fairwind Beacon; Google names Armadin, Chainguard, CrowdStrike, Fortinet, Menlo Security, Palo Alto Networks, SentinelOne, Snowflake, and Zscaler as early enterprise testers. Broader vetted API rollout in Gemini for business and CodeMender integration follow "in the coming weeks," alongside deployment inside Wiz Red Agent (including web-pentesting swarms) and Wiz's free-for-critical-infrastructure Scan for Good program.

According to the [Fairwind Program page](https://deepmind.google/fairwind-program/), reverse engineering is permitted only under Fairwind Beacon. Approved organizations must pass enhanced due diligence, have accountable security leadership such as a CISO, enforce user-level auth and phishing-resistant MFA, confine usage to internal security, incident response, or pentest staff, track access, and refrain from reselling or redistributing the model. Core CBRN and anti-distillation protections remain active; cyber-misuse controls are configurable for authorized testing.

## Why it matters for builders

At **$6/1M input and $30/1M output**, Titanium is priced for targeted deep audits rather than routine commit checks—a single long agentic investigation consuming 10M input and 2M output tokens runs **$120** before harness overhead—and most software teams will not qualify for Fairwind Beacon's CISO and enhanced-vetting bar anyway.

Even so, two numbers in Google's own disclosure directly challenge everyday app and agent teams. First, five testers surfaced **over 100 zero-days in 48 hours** (more than 20 per participant/group), and Wiz's test chained an obscure JavaScript route through an internal proxy allowlist bypass in **15 minutes**—meaning security-by-obscurity routes and loose internal allowlists erode fast once frontier models enter security loops. Second, Titanium's **0.3% ASR@15** self-defense contrasts sharply with its **65.3% ASR** against safety-mitigated targets on internal [prompt injection](/glossary/prompt-injection) red teaming. Builders outside Fairwind Beacon cannot buy their way out with this model; they need structural isolation such as [capability-based prompt-injection defenses](/guides/ai-safety/camel-dual-llm-prompt-injection-defense), stricter allowlists, and automated [LLM red-teaming](/guides/ai-safety/red-teaming-llm-applications) suites.
