---
title: "Inclusion AI Releases MIT-Licensed LLaDA3.0-Air-Preview 124B Self-Spec VLM"
description: "Ant Group's MIT 124B-A5.5B VLM adds block-diffusion self-speculative decoding (2.44x–3.27x faster), but locks vision to 1 request on an SGLang fork."
kind: "update"
category: "open-source"
date: "2026-12-31"
author: "Imtiaz Rayhan"
topics:
  - "mlops-ai-infra"
  - "multimodal-ai"
  - "ai-agents-systems"
audience:
  - "ai-engineers"
  - "developers"
  - "devops"
tags:
  - "ant-group"
  - "inclusionai"
  - "llada3"
  - "speculative-decoding"
  - "block-diffusion"
  - "sglang"
summary: "Ant Group's Inclusion AI released MIT-licensed LLaDA3.0-Air-Preview (124B total, 5.5B active MoE VLM) on December 30, 2026. Block-diffusion self-speculative decoding posts 3.27x general and 2.44x agentic end-to-end speedups, but needs an SGLang fork on 4x FA3 GPUs and limits vision to one running request."
keyTakeaways:
  - "LLaDA3.0-Air-Preview ships under the MIT license on Hugging Face (~233 GiB BF16 weights), building on Ling-3.2-Air (124B total / 5.5B active MoE, 512 routed experts, 8 active per token, 42 layers of hybrid KDA + Gated MLA attention)."
  - "Instead of deploying a separate draft model, Self-Spec uses bidirectional block diffusion (BiKDA + SOLDIFF) and a bundled TVCE correction head to draft 16-token blocks in parallel and verify them with the same backbone's causal AR pass."
  - "Against AR decoding on the same BF16 model, Inclusion AI reports 3.27x end-to-end speedup on general tasks (3.38x decode), 2.58x on vision-language tasks (2.65x decode), and 2.44x per model step on agentic workloads (3.35x decode)—while scoring 93.33 on AIME 2026, 73.03 on Terminal-Bench 2.1, and 90.82 on OmniDocBench 1.5."
  - "Serving requires the third-party SGLang branch AsaHIXx/sglang (asahi/llada3_moe) on four Linux CUDA GPUs supporting BF16 and FlashAttention-3, defaulting to TP4, 73,728 context, and a single running request."
  - "Three operational caveats narrow production fit: vision strictly requires --max-running-requests 1 (multi-slot text batching requires --disable-llada3-vision), greedy decoding (temperature=0 or top_k=1) silently bypasses the correction head, and optional 1M context via 4x YaRN explicitly leaves near-1M multimodal accuracy unverified."
sources:
  - title: "inclusionAI/LLaDA3.0-Air-Preview Model Card and Weights"
    url: "https://huggingface.co/inclusionAI/LLaDA3.0-Air-Preview"
    publisher: "Inclusion AI (Hugging Face)"
  - title: "LLaDA3.0-Air-Preview Technical Overview"
    url: "https://www.inclusion-ai.org/LLaDA3.0/"
    publisher: "Ant Group Inclusion AI"
  - title: "SGLang LLaDA3 Air Serving Preset and Configuration"
    url: "https://github.com/AsaHIXx/sglang/blob/d3506c46fcf6362205f06a840058de0072a613b7/examples/llada3/README.md"
    publisher: "AsaHIXx / SGLang LLaDA3 Branch"
related:
  - "glossary:speculative-decoding"
  - "glossary:diffusion-model"
  - "glossary:mixture-of-experts"
  - "tool:sglang"
  - "guide:llm-cost-latency-engineering"
  - "news:2026-12-26-ant-inclusionai-ling-3-3-flash-open-weights"
faq:
  - q: "Does LLaDA3.0-Air-Preview need a separate draft model for speculative decoding?"
    a: "No. Unlike standard speculative setups such as Ling-3.3-flash plus its 11.97 GiB DSpark drafter, LLaDA3.0-Air-Preview trains block diffusion (BD) and autoregressive (AR) objectives into one 124B-A5.5B backbone plus a bundled TVCE correction head, drafting and verifying on the same weights."
  - q: "Can you batch concurrent multimodal image requests on LLaDA3.0-Air-Preview in SGLang?"
    a: "Not with the current serving preset. The SGLang LLaDA3 README states that vision requires a single running request (--max-running-requests 1) and instructs operators to pass --disable-llada3-vision when enabling multi-slot text batching."
  - q: "Does Self-Spec use the TVCE correction head with greedy decoding?"
    a: "No. Inclusion AI's inference options specify that the bundled correction head runs only under single-request Self-Spec sampling with temperature > 0 and top_k=20; greedy decoding (temperature=0 or top_k=1), standalone AR, and standalone BD bypass the correction head."
---

Four days after shipping [Ling-3.3-flash](/news/2026-12-26-ant-inclusionai-ling-3-3-flash-open-weights) with an external `DSpark` draft checkpoint, Ant Group's Inclusion AI uploaded **LLaDA3.0-Air-Preview** (`inclusionAI/LLaDA3.0-Air-Preview`) on December 30, 2026 under an **MIT license**. Built on `Ling-3.2-Air`, the **124B-total / 5.5B-active** [Mixture-of-Experts](/glossary/mixture-of-experts) vision-language model eliminates separate draft models altogether by fusing masked block [diffusion](/glossary/diffusion-model) drafting and causal autoregressive (AR) verification inside a single weight file—though its initial SGLang serving preset restricts multimodal traffic to one concurrent request at a time.

## How Self-Spec drafts and verifies on one backbone

Standard [speculative decoding](/glossary/speculative-decoding) forces MLOps teams to host, align, and warm a second smaller model alongside the target weights. Inclusion AI continued training the 42-layer hybrid-attention `Ling-3.2-Air` backbone (512 routed experts, top-8 routing, Kimi Delta Attention plus Gated MLA, `262,144` native context) jointly on next-token prediction and masked block reconstruction. At inference time, **Self-Spec** runs three stages over the same parameters:

1. **Parallel block drafting (`BiKDA` + `SOLDIFF`):** Bidirectional KDA attends across a 16-token draft window while preserving causal order across prior blocks; a trained `SOLDIFF` prior chooses token reveal order.
2. **Zero-backbone rescoring:** An embedded **TVCE correction head** uses earlier drafted positions to adjust later candidate distributions without running another full forward pass.
3. **Causal AR verification:** The same backbone verifies the full draft block in one autoregressive pass using rejection sampling, exposing effective tokens per decode forward via OpenAI-compatible `usage.tpf`.

## Speedup gaps across general, agentic, and vision runs

Inclusion AI benchmarked Self-Spec against standard AR on the same BF16 checkpoint (`1.0×`) across 16 datasets, alongside 19 quality evaluations (noting speed and quality were measured separately):

| Workload Slice | Benchmarks | Decode Speedup | End-to-End Speedup | Selected Quality Scores (Vendor Card) |
| --- | ---: | ---: | ---: | --- |
| General & reasoning | 6 | 3.38× | **3.27×** | AIME 2026 `93.33`, GPQA Diamond `86.11`, LiveCodeBench v6 `79.52` |
| Agentic & coding | 6 | 3.35× | **2.44×** | Terminal-Bench 2.1 `73.03`, SWE-bench Pro `51.98`, BrowseComp `82.57` |
| Vision-language | 4 | 2.65× | **2.58×** | OmniDocBench 1.5 `90.82`, CharXiv-RQ `83.60`, MMMU-Pro Vision `75.66` |

The agentic row carries the sharpest architectural signal: raw decode acceleration holds at **3.35×**, yet end-to-end speedup compresses **27% down to 2.44×** (`2.18×` on BFCL v4, `2.24×` on TAU3-Banking, `2.32×` on SWE-bench Pro) because external tool execution and harness round-trips cannot be accelerated by parallel token drafting.

## SGLang fork limits, vision concurrency, and YaRN caveats

Inspecting the [SGLang LLaDA3 preset](https://github.com/AsaHIXx/sglang/blob/d3506c46fcf6362205f06a840058de0072a613b7/examples/llada3/README.md) reveals four deployment gates before teams can put the ~**233 GiB** BF16 checkpoint behind production traffic:

- **Out-of-tree runtime and FA3 lock-in:** Serving does not yet ship in upstream [SGLang](/tools/sglang) releases; operators must build from the `AsaHIXx/sglang` `asahi/llada3_moe` branch on Linux with **four CUDA GPUs supporting BF16 and FlashAttention-3** (Hopper/Blackwell class, defaulting to TP4 and `0.65` static memory fraction).
- **Single-request lock on vision:** Vision serving strictly requires **`--max-running-requests 1`** (one active request across all four GPUs). Reaching multi-slot batching (such as eight concurrent text slots) requires disabling the vision encoder with `--disable-llada3-vision`.
- **Sampling-only correction head:** The TVCE correction head activates only under single-request Self-Spec with `temperature > 0` and `top_k=20` (recommended thinking preset: `temperature=1.0`, `top_p=0.95`, `top_k=20`). **Greedy decoding (`temperature=0` or `top_k=1`)**, `--llada3-fast ar`, and standalone `--llada3-fast bd` silently bypass it.
- **Unverified 1M YaRN multimodal quality:** Default launches cap context at **73,728 tokens** (`262,144` native). Enabling 4× YaRN to reach `1,048,576` combined input/output tokens is documented as experimental, with Inclusion AI explicitly warning that **multimodal accuracy near 1M tokens remains unverified**.

## When single-backbone diffusion decoding pays off

Dedicating four FlashAttention-3 GPUs to one concurrent vision request makes `LLaDA3.0-Air-Preview` uneconomical for shared multi-tenant image APIs today. Where the architecture shines is **single-tenant, latency-sensitive reasoning and long-output coding lanes**—exactly the regime explored in [LLM cost and latency engineering](/guides/advanced/llm-cost-latency-engineering)—or text-only eight-slot servers running `--disable-llada3-vision` once the `asahi/llada3_moe` patches merge upstream. Treat this preview as a concrete testbed for draft-free speculative decoding (tracking real `usage.tpf` under your own sampling temperatures and tool latencies) rather than a drop-in production VLM replacement.
