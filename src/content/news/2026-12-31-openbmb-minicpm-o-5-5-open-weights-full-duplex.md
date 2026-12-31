---
title: "OpenBMB Open-Sources MiniCPM-o 5.5 35B-A3B Full-Duplex Agent Model"
description: "Apache-2.0 MiniCPM-o 5.5 runs live video, audio, and tools via OmniAgent-Flow, but CUA needs a second model and vLLM-Omni duplex requires 2x H100 GPUs."
kind: "update"
category: "open-source"
date: "2026-12-31"
author: "Imtiaz Rayhan"
topics:
  - "multimodal-ai"
  - "ai-agents-systems"
  - "mlops-ai-infra"
audience:
  - "ai-engineers"
  - "developers"
  - "devops"
tags:
  - "openbmb"
  - "minicpm-o-5-5"
  - "open-weights"
  - "full-duplex"
  - "vllm-omni"
  - "llama-cpp"
summary: "OpenBMB open-sourced MiniCPM-o 5.5 (35B total, 3B active MoE) under Apache 2.0 across December 29–31, 2026 in BF16, GGUF, AWQ, and GPTQ formats. It interleaves live video, audio, and async tool calls on one timeline, though server duplex needs 2x H100 GPUs and computer use still delegates to a background agent."
keyTakeaways:
  - "MiniCPM-o 5.5 ships under the Apache-2.0 license on Hugging Face and ModelScope as a 35B-A3B Mixture-of-Experts checkpoint (256 experts, 8 active per token, 262,144 max context) across BF16, GGUF, AWQ, and GPTQ releases."
  - "OpenBMB's vendor benchmarks score it 76.6 on Omni-StreamingEval, 86.4 on FDB v1.5 (vs. GPT-Live-1's 80.1), 60.0% Pass@1 on FDB v3 (vs. Gemini 4 Live's 59%), and 35% on OmniLiveAct (vs. GPT-Live-1.2's 30.0%)."
  - "Server deployments split cleanly by mode: standard HTTP multimodal chat on vLLM fits on 1x H100 80 GB (--max-model-len 4096, --max-num-seqs 1), whereas full-duplex WebSocket serving (/v1/realtime?duplex=1) on vLLM-Omni requires 2x H100 80 GB plus vLLM #76852 and vLLM-Omni #12930."
  - "Apple Silicon local deployment via llama.cpp-omni needs a three-layer stack (engine, gateway/worker, frontend), >=32 GB RAM (~20 GB Q4_K_M weights), Metal vision (CoreML/ANE fails compilation), a 5-step prompt_cache.gguf, and LCO-* GGUF files to unlock Lookahead Expert Scheduling 2.0."
  - "An explicit December 31 OpenBMB documentation update clarifies MiniCPM-o 5.5 cannot perform end-to-end computer use (CUA) alone; desktop automation pairs it with background models or CLI agents like Claude Code and Codex over CPM-o Desktop's AgentBus."
sources:
  - title: "MiniCPM-o 5.5 Release Post and Benchmarks"
    url: "https://openbmb.cn/en/model/minicpm-o-5-5"
    publisher: "OpenBMB"
  - title: "openbmb/MiniCPM-o-5_5 Weights and Model Card"
    url: "https://huggingface.co/openbmb/MiniCPM-o-5_5"
    publisher: "OpenBMB (Hugging Face)"
  - title: "MiniCPM-o 5.5 Developer Guide (GitHub)"
    url: "https://github.com/OpenBMB/MiniCPM-o/blob/main/docs/minicpm_o5dot5_en.md"
    publisher: "OpenBMB"
  - title: "Deploy MiniCPM-o 5.5 with vLLM and vLLM-Omni"
    url: "https://github.com/OpenBMB/MiniCPM-o/blob/main/docs/minicpm_o5dot5/vllm.md"
    publisher: "OpenBMB"
  - title: "llama.cpp-omni Apple Silicon Deployment Skill"
    url: "https://github.com/openbmb/llama.cpp-omni/blob/main/docs/SKILL.md"
    publisher: "OpenBMB"
  - title: "CPM-o Desktop Open-Source Agent Harness"
    url: "https://github.com/OpenBMB/CPM-o-Desktop"
    publisher: "OpenBMB"
related:
  - "glossary:open-weights"
  - "tool:vllm"
  - "tool:claude-code"
  - "guide:best-local-llm-tools-2026"
  - "guide:browser-computer-use-agent-reliability"
  - "news:2026-12-19-openai-gpt-live-1-2-full-duplex-video"
faq:
  - q: "Can MiniCPM-o 5.5 control a desktop for computer use (CUA) by itself?"
    a: "No. OpenBMB's December 31 documentation update explicitly states that MiniCPM-o 5.5 does not yet support end-to-end computer use on its own. For macOS desktop automation (LivePilot), teams pair it as a full-duplex front end with a separate background model or local CLI agent (such as Codex or Claude Code over ACP) inside CPM-o Desktop."
  - q: "How much GPU memory does self-hosting MiniCPM-o 5.5 require in vLLM?"
    a: "OpenBMB's vLLM guide lists 1x H100 80 GB for offline/HTTP multimodal chat (POST /v1/chat/completions) and 2x H100 80 GB for live full-duplex WebSocket sessions (/v1/realtime?duplex=1) under vLLM-Omni. Both paths require --trust-remote-code and builds containing vLLM PR #76852 and vLLM-Omni PR #12930."
  - q: "Why does Lookahead Expert Scheduling fail with the default MiniCPM-o 5.5 Q4_K_M GGUF?"
    a: "OpenBMB's llama.cpp-omni deployment skill notes that the standard MiniCPM-o-5_5-Q4_K_M.gguf file lacks les.moe.layout metadata. To enable LES with --moe-slot-bank 256 and --moe-decode-window 48, download the LCO-MiniCPM-o-5_5-Q4_K_M.gguf variant instead."
---

OpenBMB released [open weights](/glossary/open-weights) for **MiniCPM-o 5.5** (`openbmb/MiniCPM-o-5_5`) under the **Apache-2.0 license** on December 29, 2026—followed by int4 checkpoints and desktop computer-use documentation updates across December 30–31. Built on a **35B-parameter Mixture-of-Experts** backbone activating **3B parameters per token** (256 experts, 8 active, 262,144 max context in `config.json`), it brings native full-duplex live video, audio, speech, and asynchronous tool calling to self-hosted servers and Apple Silicon devices.

## Single-timeline OmniAgent-Flow and benchmark gaps

Traditional voice agents chain a foreground chat model to a slow background planner with fragile context-sync glue. MiniCPM-o 5.5 replaces that split for short tools using **OmniAgent-Flow**: time-division multiplexing (TDM) prioritizes spoken output at the start of each time slice, then spends the remaining compute budget on reasoning and async tool calls while continuing to ingest live microphone audio and video frames. A companion customization layer, **DuFlex**, lets developers configure monitoring targets, interruption rules, and silent-versus-spoken actions via prompts and harness settings rather than fine-tuning.

In OpenBMB's vendor-run evaluations, the 35B-A3B checkpoint outperforms larger proprietary full-duplex systems on streaming interaction benchmarks while trailing specialized peers on offline video and multi-turn tool suites:

| Benchmark (OpenBMB report) | MiniCPM-o 5.5 | Closest Comparison Cited | Scope Note |
| --- | ---: | ---: | --- |
| Omni-StreamingEval | 76.6 | 61.5 (`Doubao-Seed-Realtime-1.0`) | Real-time audiovisual understanding |
| FDB v1.5 (4-task avg) | 86.4 | 80.1 (`GPT-Live-1`) | Audio-only full-duplex turn-taking |
| FDB v3 (Pass@1) | 60.0% | 59.0% (`Gemini 4 Live`) | Multi-step full-duplex tool use |
| OmniLiveAct (Pass@1) | 35.0% | 30.0% (`GPT-Live-1.2` / Astra) | Vision-and-audio triggered tool calls |
| Daily-Omni / VoiceBench | 83.2 / 88.8 | 81.8 / 87.8 (`Qwen3.5-Omni-Flash`) | Trails `Qwen3.5` on WorldSense (56.7 vs. 57.9) & OmniVideoBench (46.0 vs. 48.6) |

Gemini 4 Live was evaluated at default thinking level, and GPT-Live-1 lacks live video input—so builders should treat these tables as directional until independent harnesses reproduce them.

## Hardware reality: M4 iPad vs. Mac vs. 2× H100

OpenBMB's headline cites **Lookahead Expert Scheduling 2.0 (LES 2.0)** trimming M4 iPad memory use by 82% (`42.4 → 7.58 GiB`) and P95 decision latency from `2.28 s` to `0.88 s`. Reading the actual deployment cookbooks reveals far tighter hardware and runtime prerequisites on desktop and server stacks:

- **Server HTTP vs. full-duplex split:** Per OpenBMB's [vLLM guide](https://github.com/OpenBMB/MiniCPM-o/blob/main/docs/minicpm_o5dot5/vllm.md), offline multimodal chat (`POST /v1/chat/completions`) in [vLLM](/tools/vllm) fits on **1× H100 80 GB** (`--max-model-len 4096 --max-num-seqs 1 --enforce-eager`), but enabling live WebSocket duplex (`/v1/realtime?duplex=1`) in **vLLM-Omni** doubles requirements to **2× H100 80 GB**. Both paths require `--trust-remote-code` and releases containing `vLLM #76852` and `vLLM-Omni #12930` (SGLang-Omni and Day-0 Huawei Ascend, Intel, AMD, MetaX, Houmo AI, and Calculet paths are also listed).
- **Apple Silicon `llama.cpp-omni` traps:** OpenBMB's [Mac deployment skill](https://github.com/openbmb/llama.cpp-omni/blob/main/docs/SKILL.md) targets **≥32 GB unified memory** (tested on M5 32 GB, ≥35 GB disk, single engine instance) across a three-layer stack (`llama-omni-server` on port `19095`, Python gateway/worker, and `MiniCPM-o-Demo` frontend). Four setup traps fail loudly if missed: plain `MiniCPM-o-5_5-Q4_K_M.gguf` (~20 GB) **lacks `les.moe.layout` metadata** (LES requires `LCO-MiniCPM-o-5_5-Q4_K_M.gguf`), vision must run on **GGUF + Metal** because ModelScope's CoreML/ANE packages failed compilation and measured slower, `token2wav-gguf/` must keep its exact folder name, and `prompt_cache.gguf` must match the **5-step DiT model** (a 10-step cache errors at startup).

## Why computer use still splits into two models

An updated December 31 note in the official guide draws a clear capability line: **MiniCPM-o 5.5 does not support end-to-end computer use (CUA) on its own.** Instead, OpenBMB's Apache-2.0 [CPM-o Desktop](https://github.com/OpenBMB/CPM-o-Desktop) harness keeps MiniCPM-o 5.5 as the live voice-and-screen front end while dispatching multi-step OS and repository actions (`delegate_task`) over an asynchronous `AgentBus` to a stronger background LLM, MCP server, or local CLI coding agent—including Codex and [Claude Code](/tools/claude-code) over ACP (with isolated Git worktrees and per-tool approval prompts).

## Deployment checks before picking MiniCPM-o 5.5

For teams priced out of hosted video-duplex meters—such as [OpenAI GPT-Live-1.2](/news/2026-12-19-openai-gpt-live-1-2-full-duplex-video) at `$0.07/min`—or restricted from streaming camera and screen feeds off-premise, MiniCPM-o 5.5 is the first Apache-2.0 omni-modal checkpoint that handles live barge-in and tool invocation locally. Budget realistically before committing: a 2× H100 vLLM-Omni node only beats pay-per-minute cloud APIs once utilization stays high, single-user Mac deployments fit comfortably in [local LLM stacks](/guides/comparisons/best-local-llm-tools-2026) with 32 GB+ RAM using `LCO-*` GGUF weights, and any desktop automation workflow still needs the full verification and permission guardrails of [computer-use agent engineering](/guides/advanced/browser-computer-use-agent-reliability) on the background model side.
