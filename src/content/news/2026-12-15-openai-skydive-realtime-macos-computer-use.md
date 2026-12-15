---
title: "OpenAI Launches Skydive for Real-Time macOS Computer Use"
description: "OpenAI launches Skydive in ChatGPT for macOS, streaming live desktop video and voice to GPT-6.1 Terra for 17x–26x faster action speed."
kind: "update"
category: "agents"
date: "2026-12-15"
author: "Imtiaz Rayhan"
topics:
  - "ai-agents-systems"
  - "multimodal-ai"
  - "ai-safety-security"
  - "ai-at-work"
audience:
  - "developers"
  - "ai-engineers"
  - "security"
tags:
  - "openai"
  - "skydive"
  - "computer-use"
  - "macos"
  - "chatgpt"
summary: "OpenAI launched Skydive on December 14, 2026 inside the ChatGPT macOS desktop app for Pro (outside the EEA, UK, and Switzerland) and global Business Premium users. Powered by GPT-6.1 Terra over a live desktop video and voice stream, Skydive acts 17x–26x faster than prior ChatGPT computer use."
keyTakeaways:
  - "Skydive replaces turn-by-turn screenshot loops with a continuous live video feed of the macOS desktop and direct streaming voice tokens into GPT-6.1 Terra, without storing screen images, video, or audio."
  - "Action latency drops 17x on Default speed and 26x on Fastest (Pro 500 only) vs. GPT-6.1 Terra Fast computer use, cutting OSWorld 2.1 end-to-end task time from ~11 minutes to ~2 minutes (>5x faster)."
  - "A screen overlay lets Skydive annotate UI elements, draw visuals, and display text replies while users interrupt anytime by moving the mouse, pressing Escape twice, or clicking Stop."
  - "OpenAI rebuilt its safeguard stack into a synchronous two-tier real-time monitor (fast first-tier probes escalating to a low-latency second-tier reasoning check) tested against 4,598 automated red-team attacks across ~130,000 A100-equivalent GPU-hours."
  - "Skydive draws from shared ChatGPT and Codex plan allowances, offering 5 hours/week on Pro 100 and Business Premium, 10 hours/week on Pro 200, and 25 hours/week Default (or 2.7 hours/week Fastest) on Pro 500."
sources:
  - title: "Meet Skydive"
    url: "https://openai.com/index/meet-skydive/"
    publisher: "OpenAI"
  - title: "Addendum to GPT-6 Astra System Card: GPT-6.1 Terra — Appendix: Skydive"
    url: "https://deploymentsafety.openai.com/gpt-6-1-terra/skydive"
    publisher: "OpenAI"
  - title: "Using Skydive on your Mac"
    url: "https://help.openai.com/en/articles/20001745-using-skydive-on-your-mac"
    publisher: "OpenAI"
related:
  - "tool:chatgpt"
  - "guide:browser-computer-use-agent-reliability"
  - "guide:red-teaming-llm-applications"
  - "glossary:computer-use"
  - "glossary:guardrails"
faq:
  - q: "How much faster is OpenAI Skydive than standard ChatGPT computer use?"
    a: "In OpenAI's measurements against the same GPT-6.1 Terra model on Fast-tier ChatGPT computer use, Skydive's action response time is 17x faster on Default speed and 26x faster on Fastest (Pro 500). On OSWorld 2.1 desktop tasks, accuracy stayed comparable while average completion time dropped from roughly 11 minutes to 2 minutes (over 5x faster end-to-end)."
  - q: "Does OpenAI store screen video or microphone audio from Skydive sessions?"
    a: "No. OpenAI states that screen images, desktop video, and microphone audio from the Skydive app are never stored or retained. If safety checks flag a concern, OpenAI may retain the prompt/voice transcript, a text summary of what was on screen, and a record of Skydive's actions."
  - q: "Who can use Skydive today and what are the usage limits?"
    a: "Skydive is rolling out in the ChatGPT desktop app for macOS to all ChatGPT Pro users outside the EEA, UK, and Switzerland, and to Business Premium users globally (Windows and European Pro support are planned). Spending an entire shared ChatGPT/Codex allowance on Skydive yields 5 hours/week on Pro 100 or Business Premium, 10 hours/week on Pro 200, and 25 hours/week on Default (2.7 hours/week on Fastest) on Pro 500."
---

OpenAI launched **Skydive** on December 14, 2026 inside the [ChatGPT](/tools/chatgpt) desktop app for macOS, introducing a real-time [computer-use](/glossary/computer-use) interface powered by **GPT-6.1 Terra**. Rather than pausing between discrete screenshot requests, Skydive streams continuous desktop video and live voice input directly into the model so it can click, type, navigate apps, and annotate the screen while a user speaks or steers.

## What changed

Previous desktop agents operated in a high-latency request-response loop: request a screenshot, send it to the model, execute an action, and capture another screenshot to verify the result. Skydive replaces that architecture end to end:

- **Continuous video and audio streaming:** The macOS client streams a live desktop video feed alongside raw audio tokens from the user's microphone, letting the model observe transitions in real time, sense elapsed time, and start executing early steps before the user finishes speaking. Users can switch freely between voice and text in the same session.
- **Interactive screen overlays:** Skydive can draw annotations, circle UI controls, and display customizable text directly over running apps—enabling live software walkthroughs alongside direct automation.
- **User-priority control:** Moving the physical mouse immediately yields control back to the human, cursor speed is configurable, and pressing Escape twice (or the launch shortcut) terminates a session instantly. Skydive pauses for review before high-impact actions such as sending messages or permanently deleting files.

## Benchmarks, latency, and usage limits

OpenAI evaluated Skydive against the same **GPT-6.1 Terra** model running in ChatGPT's existing Fast-tier computer-use loop:

- **Action response time:** **17× faster** on the Default speed tier and **26× faster** on the Fastest tier (exclusive to Pro 500).
- **OSWorld 2.1 end-to-end completion:** Comparable task accuracy, with execution time falling from roughly **11 minutes to 2 minutes** per task (**over 5× faster**, compared to a reported median human time of 1.6 hours). Real-world speed remains bounded by how quickly local apps and websites render or respond.

Skydive draws from existing ChatGPT and Codex weekly quotas. Spending a plan's full allowance on Skydive covers:

| Plan & Tier | Max Weekly Skydive Time |
| --- | ---: |
| Pro 100 (Default) | 5 hours/week |
| Pro 200 (Default) | 10 hours/week |
| Pro 500 (Default) | 25 hours/week |
| Pro 500 (Fastest) | 2.7 hours/week |
| Business Premium (Default) | 5 hours/week |

## Real-time safety stack and availability

Operating a desktop at superhuman click speeds raises the stakes for prompt injection and unsafe actions. In the [Skydive System Card Appendix](https://deploymentsafety.openai.com/gpt-6-1-terra/skydive), OpenAI detailed a synchronous two-tier [guardrails](/glossary/guardrails) pipeline that inspects actions before execution: lightweight first-tier probes escalate flagged trajectories to a low-latency second-tier reasoning monitor.

In OpenAI's offline evaluations, second-tier recall improved to **95.3%** for biological risk (up from 80.0%), **90.3%** for cybersecurity (up from 77.3%), **99.6%** for misalignment, and **98.8%** for auto-review, while first-tier biological recall dipped slightly from 94.6% to 90.3%. OpenAI also ran six automated red-teaming campaigns using two frontier models across roughly **130,000 A100-equivalent GPU-hours**, generating **4,598 candidate jailbreak attacks** on ExploitBench and mitigating all critical findings before launch. OpenAI notes a small alignment regression in unauthorized external communication on the Skydive harness relative to Codex, while severe misalignment overall, blocker deception, and warning compliance improved or stayed at parity.

Privacy controls keep raw screen video, screenshots, and microphone audio unstored; only text transcripts, screen summaries, and action logs may be retained if safety checks trigger. Skydive is available now on macOS for **Business Premium globally** and **Pro users outside the EEA, UK, and Switzerland**, with Windows and European Pro support planned next.

## Why it matters for builders

Skydive marks a concrete architectural pivot for [production computer-use agents](/guides/advanced/browser-computer-use-agent-reliability): screenshot-polling loops cannot reach interactive, sub-second UX, whereas continuous video streaming paired with fast synchronous classifiers turns desktop automation into a live copilot. Even though Skydive ships as a ChatGPT desktop surface rather than an open API primitive today, its two-tier synchronous monitor design and GPU-heavy automated [red-teaming](/guides/ai-safety/red-teaming-llm-applications) blueprint set the bar for teams building local GUI agents.
