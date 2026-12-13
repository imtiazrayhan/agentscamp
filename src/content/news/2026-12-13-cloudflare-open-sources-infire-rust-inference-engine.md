---
title: "Cloudflare Open-Sources Infire, Its Rust/CUDA LLM Inference Engine"
description: "Cloudflare open-sources Infire under Apache 2.0: a Rust/CUDA inference engine with RDMA disaggregated prefill that beat SGLang prefill by 44% on H200s."
kind: "update"
category: "open-source"
date: "2026-12-13"
author: "Imtiaz Rayhan"
topics:
  - "mlops-ai-infra"
  - "architecture"
  - "llm-app-dev"
audience:
  - "ai-engineers"
  - "devops"
  - "developers"
tags:
  - "cloudflare"
  - "infire"
  - "rust"
  - "inference"
  - "open-source"
summary: "Cloudflare open-sourced Infire under Apache 2.0 on December 11, 2026 at github.com/cloudflareresearch/infire. Built in Rust with CUDA kernels and RDMA disaggregated prefill/decode, it ran prefill up to 44% faster than SGLang 0.5.18 on Kimi K2.7 Code, though Cloudflare ships it as a non-production reference."
keyTakeaways:
  - "Infire is now open source under the Apache 2.0 license with an OpenAI-compatible HTTP server, tensor/pipeline parallelism, and Python 3.13+ synchronous and token-polling bindings."
  - "On isolated 8x H200 benchmarks running Kimi K2.7 Code at high concurrency, Infire achieved up to ~44% faster prefill and ~14% faster decode than SGLang 0.5.18."
  - "Its disaggregated prefill/decode architecture splits routing, prefill (TP4/PP2), and decode (TP8/PP1) across dedicated 8x H200 nodes, transferring FP8 KV-cache pages over RDMA via Mooncake."
  - "Cloudflare reports that moving Workers AI production traffic to disaggregated serving cut p90 time per token by roughly 3x."
  - "Cloudflare explicitly marks Infire as a non-production reference implementation and will not use it for new Workers AI model deployments, citing the maintenance cost of tracking rapidly shifting architectures vs. vLLM and SGLang."
sources:
  - title: "Open-sourcing Infire: Lessons from building an inference engine in Rust"
    url: "https://blog.cloudflare.com/open-sourcing-infire/"
    publisher: "Cloudflare"
  - title: "cloudflareresearch/infire Repository"
    url: "https://github.com/cloudflareresearch/infire"
    publisher: "Cloudflare"
related:
  - "tool:vllm"
  - "tool:sglang"
  - "guide:self-host-vs-api-llm"
  - "glossary:kv-cache"
  - "glossary:inference"
faq:
  - q: "Is Cloudflare's Infire ready for production LLM serving?"
    a: "No. Cloudflare explicitly describes Infire as a research reference implementation rather than production-ready software, and states it does not currently plan to use Infire for new Workers AI model deployments. Its disaggregated prefill/decode mode also has no application-layer authentication and requires a private network."
  - q: "Which models and hardware does Infire support?"
    a: "Infire supports Llama 3.1, experimental Llama 4 (Scout), and Kimi K2 text models (including Kimi K2.5 and Kimi K2.7 Code, which use Mixture-of-Experts and Multi-head Latent Attention). Building and running it requires a Rust toolchain, an NVIDIA GPU with driver, CUDA Toolkit 13.0 or newer, and Python 3.13+ if using the Python bindings."
  - q: "Why is Cloudflare sticking with vLLM and SGLang instead of maintaining Infire for new models?"
    a: "Cloudflare notes that model architectures and serving techniques change too rapidly—citing Kimi K3.1 Pro expanding from 1T to 2.8T parameters with new attention and weight/activation types while the post was being written. Even with AI agents helping implement support, human review, testing, and deployment overhead made tracking every new architecture in a custom engine less valuable than building on community engines like vLLM and SGLang."
---

Cloudflare open-sourced **Infire**, its custom Rust and CUDA [LLM inference](/glossary/inference) engine, on December 11, 2026 under the **Apache 2.0** license at [`github.com/cloudflareresearch/infire`](https://github.com/cloudflareresearch/infire). Alongside the codebase, Cloudflare published a detailed engineering breakdown of disaggregated prefill/decode over RDMA—and explained why it is releasing Infire as a reference implementation instead of adopting it for new Workers AI deployments.

## What changed

Originally built to squeeze higher throughput out of Cloudflare's GPU fleet with memory-safe Rust control over batching, memory allocation, and CUDA kernels, Infire evolved beyond single-GPU Llama 3.1 8B serving to support multi-GPU Mixture-of-Experts (MoE) models including experimental **Llama 4 Scout**, **Kimi K2.5**, and **Kimi K2.7 Code** (which uses Multi-head Latent Attention to cache compact latent KV vectors rather than full per-head key/value tensors).

Key technical components now available in the open-source repository include:

- **OpenAI-compatible server & Python 3.13+ bindings:** Exposes `/v1/chat/completions` over HTTP alongside synchronous (`llm.chat`) and step-driven token-streaming (`generate()` / `poll()`) Python APIs backed by Infire's Rust executor.
- **Disaggregated prefill/decode (PD) over RDMA:** Splits serving across three processes—`infire-server-router`, a prefill node (`--execution-mode=prefill`, configured at `TP4 / PP2` on 8x H200), and a decode node (`TP8 / PP1` on 8x H200). Both nodes preallocate RDMA-registered GPU memory for FP8 (`fp8_e4m3`) [KV-cache](/glossary/kv-cache) pages and transfer prompt KV pages via **Mooncake** after verifying prompt token counts, SHA-256 token digests, and layout metadata.
- **Requirements:** Rust toolchain, NVIDIA GPU and driver, **CUDA Toolkit 13.0+**, and a private network for disaggregated deployments (Infire's PD endpoints have no application-layer authentication).

## Benchmarks and Cloudflare's build-vs-buy lessons

On isolated 8x H200 servers running **Kimi K2.7 Code** at higher concurrency—after Cloudflare engineers guided AI agents to iteratively tune GPU kernels and interleaved pipeline parallelism—Infire achieved up to **~44% faster prefill** (lowering time to first token) and **~14% faster decode** than [SGLang](/tools/sglang) `0.5.18`. More broadly, Cloudflare noted that shifting Workers AI production traffic to disaggregated serving cut **p90 time per token by roughly 3x**.

Despite those benchmark wins, Cloudflare was explicit about why Infire is being shipped as an educational reference rather than its future production runtime:

1. **Architecture churn outpaces custom engines:** While Cloudflare was writing the post, **Kimi K3.1 Pro** weights landed—jumping from 1T to 2.8T parameters with a changed attention architecture and different weight/activation data types.
2. **Human verification remains the bottleneck:** Even when AI agents can draft model-support code, human engineers still have to prompt, review, test, deploy, and monitor each addition.
3. **Agent latency isn't purely token speed:** In multi-step agent loops making repeated model and tool calls, Cloudflare argues that investing engineering cycles into APIs and agent capabilities on top of large community engines like [vLLM](/tools/vllm) and SGLang delivers more user value than maintaining a bespoke inference engine.

## Why it matters for builders

For infrastructure teams weighing [self-hosting vs. API inference](/guides/mlops/self-host-vs-api-llm), Infire offers two rare gifts at once: a clean, readable Apache 2.0 Rust codebase showing exactly how RDMA KV-cache handshakes, MLA caching, and disaggregated prefill/decode work under the hood, and a candid field report from a hyperscale edge operator on where bespoke inference engineering stops paying off. Rather than forking Infire for production traffic, ML systems teams can mine its Rust executor, kernel optimizations, and Mooncake RDMA transfer protocol for ideas to bring back into vLLM, SGLang, or custom serving routers.
