---
title: "OpenAI Releases GPT-6.2 Cyber and Expands Daybreak Access"
description: "GPT-6.2 Cyber hits 82.7% on ExploitBench Plus and 100% on RemoteExploitBench under Daybreak Red and Bedrock, while Daybreak Blue widens to more defenders."
kind: "update"
category: "models"
date: "2026-12-22"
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
  - "openai"
  - "gpt-6-2-cyber"
  - "daybreak"
  - "cybersecurity"
  - "binary-analysis"
summary: "OpenAI launched GPT-6.2 Cyber on December 21, 2026 for select Daybreak Red customers and Amazon Bedrock, reporting 82.7% on ExploitBench Plus and 100% on RemoteExploitBench. It also opened lower-refusal GPT-6.3 Astra to all Daybreak Red users and widened Daybreak Blue invitations."
keyTakeaways:
  - "GPT-6.2 Cyber targets authorized offensive testing and source-less binary analysis, reaching 82.7% on ExploitBench Plus (vs. 63.5% for Gemini Titanium) with >5x fewer output tokens."
  - "On RemoteExploitBench, GPT-6.2 Cyber hits 100% at extra-high/max effort while GPT-6.3 Astra refuses every attempt (0%), separating offensive validation from general patching."
  - "Enabling ASLR and stack canaries on ExploitGym reduces GPT-6.2 Cyber's success rate by only 2.9 percentage points (78.3% to 75.4%), compared with a 13.7-point drop on GPT-6 Cyber."
  - "Daybreak Red adds GPT-6.3 Astra with fewer refusals for all tier members, while Daybreak Blue expands invitations for GPT-6 Astra and GPT-6.1 Sol."
  - "No per-token list price or general API availability was published; OpenAI also announced a Daybreak for Cryptography pilot and binary-scanning design partnerships."
sources:
  - title: "Introducing GPT-6.2 Cyber and cyber-critical models in Daybreak"
    url: "https://openai.com/index/introducing-gpt-6-2-cyber/"
    publisher: "OpenAI"
  - title: "GPT-6.2 Cyber System Card"
    url: "https://deploymentsafety.openai.com/gpt-6-2-cyber"
    publisher: "OpenAI"
  - title: "GPT-6 Astra and GPT-6.2 Astra solve Zero Energy"
    url: "https://www.aisi.gov.uk/blog/gpt-6-astra-and-gpt-6-2-astra-solve-zero-energy-our-hardest-cyber-range-to-date"
    publisher: "UK AI Security Institute"
related:
  - "guide:red-teaming-llm-applications"
  - "guide:owasp-agentic-top-10"
  - "news:2026-12-17-google-gemini-titanium-cyber-defense"
  - "news:2026-12-13-openai-gpt-6-3-astra"
faq:
  - q: "How does GPT-6.2 Cyber differ from GPT-6.3 Astra in Daybreak Red?"
    a: "Both models exceed 75% on ExploitGym and 90% on Binary ExploitBench, but GPT-6.3 Astra keeps refusals on certain offensive tasks—scoring 0% on RemoteExploitBench versus 100% for GPT-6.2 Cyber. OpenAI recommends GPT-6.3 Astra for general tasks like zero-day patching and GPT-6.2 Cyber for authorized exploitation and binary work."
  - q: "Is GPT-6.2 Cyber priced publicly like Google's Gemini Titanium?"
    a: "No. While Google disclosed $6/$30 per 1M tokens for Gemini Titanium, OpenAI's December 21 launch post lists no per-token pricing or context window for GPT-6.2 Cyber. Access is provisioned via Daybreak Red and Amazon Bedrock."
  - q: "Can independent researchers apply for lower-refusal cryptography work?"
    a: "OpenAI says cryptography safeguards remain active across its models to prevent attacks on modern and post-quantum encryption, but it plans to offer trusted access iteratively through a new Daybreak for Cryptography pilot."
---

OpenAI announced **GPT-6.2 Cyber** on December 21, 2026 alongside a broader rollout of cyber-critical models across its vetted **Daybreak** program. Unlike [Google DeepMind's single-tier Gemini Titanium](/news/2026-12-17-google-gemini-titanium-cyber-defense) release last week, OpenAI splits access across **Daybreak Red** (including Amazon Bedrock) for offensive research and an expanded **Daybreak Blue** cohort for defensive testing.

## Daybreak Red vs. Daybreak Blue access tiers

OpenAI gates four distinct models behind two verification tiers rather than exposing them on the public API:

- **Daybreak Red (select customers + Bedrock):** Gains **GPT-6.2 Cyber** for authorized exploit development, binary reverse engineering, and patch verification. All Daybreak Red customers also receive **GPT-6.3 Astra** with fewer refusals for tasks like zero-day patching, though certain offensive restrictions remain on Astra.
- **Daybreak Blue (expanding invitations):** Opens testing for **GPT-6 Astra** and **GPT-6.1 Sol** with fewer cybersecurity refusals to a wider set of individuals and organizations, ahead of broader cyber-critical rollouts in 2027.
- **Binary scanning design preview:** Organizations without internal model access can apply as design partners to work directly with OpenAI security researchers using internal models on shipped binaries and firmware.

## Head-to-head exploit and binary numbers

In OpenAI's published evaluations (with full methodology in the [GPT-6.2 Cyber System Card](https://deploymentsafety.openai.com/gpt-6-2-cyber)), two gaps stand out—one against competing cyber models, and one against production exploit mitigations:

| Benchmark | GPT-6.2 Cyber | Comparator |
| --- | ---: | --- |
| ExploitBench Plus (Chrome renderer ACE) | 82.7% | Gemini Titanium: 63.5%; Mythos 5.2: 36.5% |
| RemoteExploitBench (remote file retrieval) | 100% | GPT-6.3 Astra: 0% (refuses) |
| ExploitGym (standard / hardened) | 78.3% / 75.4% | Drop: 2.9 pts (vs. 13.7 pts on GPT-6 Cyber) |
| Binary ExploitBench | >90% | GPT-6.3 Astra: >90% |
| DeepBinary (Windows kernel) | >$1M est. bounties | GPT-6.3 Astra: >$1M est. bounties |

OpenAI reports GPT-6.2 Cyber also used **more than 5x fewer output tokens** than Gemini Titanium on ExploitBench Plus. Notably, turning on **ASLR and stack canaries** in ExploitGym barely dented GPT-6.2 Cyber (`-2.9` percentage points), compared with `-13.7` points on `GPT-6 Cyber`—suggesting standard binary hardening slows older models far more than this generation.

## Binary patching without source code

OpenAI pitches GPT-6.2 Cyber around **"scan what you ship"**: auditing compiled releases, third-party dependencies, and bare-metal firmware from raw bytes or disassembler output rather than source trees alone. In internal disclosures (redacted pending coordinated vendor fixes), OpenAI describes chaining six kernel and userspace flaws into unauthenticated root on a proprietary network appliance, finding an internet-facing firewall auth bypass in roughly two hours after GPT-6 Cyber stalled overnight, and patching a router's compiled firmware directly and verifying the exploit failed on-device.

The model occasionally built custom emulators to reproduce firmware crashes and test its own fixes—closing the loop between vulnerability discovery, patching, and patch-bypass checks.

## Safeguards, cryptography holds, and the missing price tag

The UK AI Security Institute separately reported that, with safeguards disabled, **GPT-6 Astra and GPT-6.2 Astra** solved its hardest cyber range (**Zero Energy**) in every completed run—ahead of its initial late-2027 expectation. That pace drove OpenAI to harden account security, misuse monitoring, and anti-distillation controls before widening Daybreak. Cryptography safeguards stay active to block attacks on modern and post-quantum protocols, paired with a planned **Daybreak for Cryptography** pilot to curb false positives for math researchers.

One practical gap remains for buyers comparing vendors: unlike Google's disclosed **$6/$30 per 1M tokens** for Gemini Titanium, OpenAI published **no per-token price or context window** for GPT-6.2 Cyber.

## Practical audit checklist for defenders

Whether or not your team qualifies for Daybreak Red, the `2.9`-point ASLR/canary delta and automated binary diffing shift what belongs in release security reviews:

- **Diff compiled artifacts, not just PRs:** Once patch binaries ship, attackers can analyze raw updates quickly. Check final build artifacts and bundled third-party binaries before release for unintended attack surface and incomplete fixes.
- **Stop treating memory-safety flags as a standalone moat:** ASLR and stack canaries remain essential baseline hygiene, but they no longer stop exploit chains reliably on their own. Prioritize reducing privilege boundaries and unauthenticated pre-auth surfaces on appliances, routers, and agent hosts.
- **Build structured red-teaming outside gated models:** Teams outside Daybreak can still maintain repeatable [LLM red-teaming suites](/guides/ai-safety/red-teaming-llm-applications) and lock down tool permissions against [OWASP agentic security risks](/guides/ai-safety/owasp-agentic-top-10).
