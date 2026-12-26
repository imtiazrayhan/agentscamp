---
title: "Disaggregated Prefill-Decode Inference, KV-Cache Transfer (NIXL/LMCache), and Prefix-Aware Routing"
seoTitle: "Disaggregated Prefill-Decode Inference & KV-Cache Routing"
description: "Engineer disaggregated prefill-decode LLM serving: DistServe & Mooncake math, chunked prefill break-even, vLLM NIXL, SGLang, LMCache, and KV-aware routing."
author: "Imtiaz Rayhan"
date: "2026-12-06"
reviewed: "2026-12-06"
color: "green"
depth: cornerstone
topics: ["mlops-ai-infra", "architecture", "devops-infra"]
audience: ["ai-engineers", "devops"]
tags: ["disaggregated-inference", "kv-cache", "vllm", "sglang", "nixl", "prefix-routing"]
keywords: ["disaggregated prefill decode inference", "vllm nixl connector kv transfer", "sglang pd disaggregation mooncake", "lmcache multiprocess kv cache", "prefix aware routing llm-d dynamo", "distserve vs chunked prefill"]
summary: "Colocated continuous batching couples compute-bound prefill (TTFT) with memory-bandwidth-bound decode (ITL), breaking strict latency SLOs on long-context agent traffic. Disaggregated P/D serving separates worker pools over NIXL, Mooncake, and LMCache transfer planes with KV-aware routing, lifting SLO goodput without raising raw throughput."
keyTakeaways:
  - "Disaggregated prefill-decode improves SLO-constrained goodput and tail ITL, NOT raw unthrottled GPU throughput: vLLM's own documentation explicitly warns that disaggregated prefill does not improve throughput, and colocated chunked prefill (Sarathi-Serve) remains the better default for 1–4 GPUs, short prompts, commodity Ethernet, or offline batch workloads."
  - "Canonical systems papers prove 2.0x–5.7x goodput gains under simultaneous tight TTFT and ITL/TPOT SLOs: DistServe achieved 2.0x–5.7x higher SLO-compliant request rates vs vLLM (and up to 12.6x tighter SLOs on long summarization), Splitwise delivered up to 1.4x throughput at 20% lower cost (or 2.35x at iso-cost/power), and Mooncake lifted Kimi TBT SLO compliance from 57% to ~100% while serving ~75% more requests."
  - "KV-cache transfer payload math dictates interconnect viability: Llama 3.1 70B BF16 GQA requires 320 KiB/token (10.74 GB at 32K context; 42.95 GB at 128K), whereas DeepSeek-V3 671B MLA compresses KV to 68.625 KiB/token (4.66x smaller despite 9.6x more parameters), and MLA caches replicate across TP ranks rather than sharding heads."
  - "Production transfer stacks have converged on RDMA/NVLink planes: vLLM removed P2pNcclConnector in v0.24.0 (June 2026) and keeps disaggregated prefill formally experimental as of December 2026 (using NixlConnector over UCX env vars, MooncakeConnector, or MultiConnector with LMCacheMPConnector), while SGLang PD, NVIDIA Dynamo v1.7.1, LMCache MP, and llm-d v1.0 ship production multi-node recipes."
  - "Round-robin load balancing destroys KV-cache reuse across multi-turn agent loops, driving hit rates toward 1/N. Prefix-cache-aware routers (llm-d/GAIE, sgl-router, NVIDIA Dynamo Router) pair prefix affinity on prefill with load/concurrency balancing on decode, delivering 3x output throughput and 2x faster TTFT in llm-d's Llama 3.1 70B MI300X benchmarks."
  - "Replica ratio sizing (xPyD) depends on cache-adjusted input-to-output token demand (ISL * (1 - h) / R_P vs OSL / R_D): long-context RAG needs prefill-heavy ratios (2P1D or 3P1D), high-reuse multi-turn chat runs balanced (1P1D), and long reasoning decodes need decode-heavy pools (1P3D), stabilized by Splitwise mixed overflow, Dynamo predictive SLA scaling, or Mooncake prediction-based early rejection."
howtoSteps:
  - name: "Verify that workload scale, prompt length, and fabric justify disaggregation over chunked prefill"
    text: "Benchmark colocated chunked prefill first; move to P/D disaggregation only when you run 8+ GPUs on 200G–800G RDMA or NVLink with multi-kilotoken prompts and simultaneous tight TTFT and P99 ITL SLOs."
  - name: "Calculate per-token KV-cache payload and interconnect transfer headroom"
    text: "Compute exact BF16/FP8 KV bytes per token for your model's GQA or MLA architecture, check aggregate RPS egress against ~75%–85% of NIC wire rate plus 1–8 ms handshake overhead, and account for GQA TP head-sharding versus MLA replication."
  - name: "Deploy a production KV transfer plane (NIXL, Mooncake, or MultiConnector + LMCache MP)"
    text: "Stand up dedicated prefill and decode pools using SGLang PD (Mooncake/NIXL), vLLM NixlConnector (configured via UCX env vars, avoiding removed P2pNcclConnector), or NVIDIA Dynamo, pairing one dedicated lmcache server per vLLM instance when offloading to CPU/NVMe."
  - name: "Route prefill by prefix affinity and decode by concurrency/load"
    text: "Replace round-robin with llm-d (GAIE Endpoint Picker), sgl-router (cache_aware + balanced spillover), or NVIDIA Dynamo Router so multi-turn agent prefixes stay warm on prefill while decode balances active KV pressure without hotspot collapse."
  - name: "Size xPyD ratios analytically and guard against phase drift and overload"
    text: "Compute initial P/D ratios from cache-adjusted ISL/OSL throughput, align router block sizes with engine page sizes, and enable predictive SLA autoscaling (Dynamo Planner) plus prediction-based early rejection under saturation."
faq:
  - q: "Does disaggregated prefill-decode increase raw GPU token throughput?"
    a: "No. Both vLLM's official documentation and the Splitwise/DistServe papers confirm that disaggregated prefill does NOT improve raw unthrottled throughput (such as offline batch processing without latency SLOs). Its win is SLO-constrained goodput: serving 1.4x to 5.7x more requests per second while simultaneously meeting strict TTFT and P99 ITL/TPOT latency targets."
  - q: "When should I stick with colocated chunked prefill instead of P/D disaggregation?"
    a: "Keep colocated chunked prefill (Sarathi-Serve) when running 1–4 GPUs on a single node, serving short prompts (<1K–2K tokens) where fixed KV transfer/handshake latency dominates TTFT, operating over 10–25 Gbps commodity Ethernet without RDMA/NVLink, or running latency-insensitive batch jobs."
  - q: "Should I still configure vLLM's P2pNcclConnector or NCCL environment variables for disaggregated prefill?"
    a: "No. vLLM removed PyNcclConnector in v0.10.2 and removed P2pNcclConnector in v0.24.0 (June 2026). Current vLLM disaggregated prefilling (still marked experimental as of December 2026) uses NixlConnector, MooncakeConnector, or MultiConnector with LMCacheMPConnector, and NixlConnector is controlled by UCX environment variables (UCX_TLS, UCX_NET_DEVICES), not NCCL_IB_HCA."
  - q: "Why does DeepSeek-V3 transfer so much less KV cache than Llama 3.1 70B despite having nearly 10x more parameters?"
    a: "Llama 3.1 70B uses Grouped-Query Attention (80 layers, 8 KV heads, head dim 128), requiring 327,680 bytes (320 KiB) per token in BF16. DeepSeek-V3 (671B MoE, 61 layers) uses Multi-head Latent Attention (MLA), compressing Keys and Values into a shared 512-dim latent plus a 64-dim RoPE key: just 70,272 bytes (68.625 KiB) per token in BF16, 4.66x smaller. However, MLA caches replicate across TP ranks instead of sharding by head."
  - q: "Why do prefix-aware routers use cache affinity on prefill workers but disable it on decode workers?"
    a: "Prefill work scales directly with uncached prompt tokens, so routing a multi-turn agent request to the prefill worker holding its warm prefix skips recomputing thousands of tokens. Decode workers receive the transferred KV state and are bottlenecked by concurrent batch size and HBM capacity, so both sgl-router (power_of_two) and NVIDIA Dynamo Router (overlap_score_credit=0) route decode strictly by load and KV headroom."
  - q: "Why does naive early rejection fail under overload in a disaggregated P/D cluster?"
    a: "As Mooncake (USENIX FAST 2025) demonstrated on Kimi production traces, checking live decode load before prefill triggers severe anti-phase load oscillations because requests currently in prefill have not yet hit the decode pool. Prediction-based early rejection forecasts decode load at t + T_prefill, cutting total rejected requests and smoothing utilization."
sources:
  - title: "DistServe: Disaggregating Prefill and Decoding for Goodput-optimized LLM Serving (arXiv:2401.09670)"
    url: "https://arxiv.org/abs/2401.09670"
    publisher: "arXiv (OSDI 2024)"
  - title: "Splitwise: Efficient Generative LLM Inference Using Phase Splitting (arXiv:2311.18677)"
    url: "https://arxiv.org/abs/2311.18677"
    publisher: "arXiv (ISCA 2024)"
  - title: "Mooncake: A KVCache-centric Disaggregated Architecture for LLM Serving (arXiv:2407.00079)"
    url: "https://arxiv.org/abs/2407.00079"
    publisher: "arXiv (USENIX FAST 2025)"
  - title: "Taming Throughput-Latency Tradeoff in LLM Inference with Sarathi-Serve (arXiv:2403.02310)"
    url: "https://arxiv.org/abs/2403.02310"
    publisher: "arXiv (OSDI 2024)"
  - title: "The Llama 3 Herd of Models (arXiv:2407.21783)"
    url: "https://arxiv.org/abs/2407.21783"
    publisher: "arXiv (Meta)"
  - title: "DeepSeek-V3 Technical Report (arXiv:2412.19437)"
    url: "https://arxiv.org/abs/2412.19437"
    publisher: "arXiv (DeepSeek-AI)"
  - title: "vLLM Disaggregated Prefilling Documentation"
    url: "https://docs.vllm.ai/en/stable/features/disagg_prefill/"
    publisher: "vLLM Docs"
  - title: "vLLM NixlConnector Usage Guide"
    url: "https://docs.vllm.ai/en/stable/features/nixl_connector_usage/"
    publisher: "vLLM Docs"
  - title: "vLLM NixlConnector Compatibility Matrix"
    url: "https://docs.vllm.ai/en/stable/features/nixl_connector_compatibility/"
    publisher: "vLLM Docs"
  - title: "SGLang PD Disaggregation Documentation"
    url: "https://docs.sglang.io/docs/advanced_features/pd_disaggregation"
    publisher: "SGLang Docs"
  - title: "SGLang Router (sgl-router)"
    url: "https://github.com/sgl-project/sglang/blob/main/sgl-router/README.md"
    publisher: "SGLang"
  - title: "NVIDIA NIXL (Inference Xfer Library)"
    url: "https://github.com/ai-dynamo/nixl"
    publisher: "NVIDIA"
  - title: "NVIDIA Dynamo Router — Routing Concepts"
    url: "https://docs.nvidia.com/dynamo/latest/knowledge-base/modular-components/router/routing-concepts"
    publisher: "NVIDIA Dynamo Docs"
  - title: "NVIDIA Dynamo Planner — SLA-Based Autoscaling Overview"
    url: "https://docs.nvidia.com/dynamo/latest/knowledge-base/modular-components/planner/overview"
    publisher: "NVIDIA Dynamo Docs"
  - title: "LMCache MP Disaggregated Prefill Guide"
    url: "https://docs.lmcache.ai/mp/disaggregated_prefill.html"
    publisher: "LMCache Docs"
  - title: "llm-d Well-Lit Path: Prefill/Decode Disaggregation"
    url: "https://llm-d.ai/docs/well-lit-paths/foundations/pd-disaggregation"
    publisher: "llm-d (CNCF Sandbox)"
related: ["guide:self-host-vs-api-llm", "guide:llm-cost-latency-engineering", "guide:prompt-caching-kv-cache-agent-loops", "guide:deploying-llms-to-production", "glossary:kv-cache", "glossary:batch-inference", "glossary:inference", "skill:prompt-cache-optimizer", "tool:vllm", "tool:sglang"]
---

Standard self-hosted LLM guides stop at continuous batching: spin up [vLLM](/tools/vllm) or [SGLang](/tools/sglang) behind a round-robin load balancer and scale replicas on GPU utilization. That breaks down immediately under multi-turn agent loops, long-context RAG, and simultaneous latency SLOs: a single 32K-token prefill stalls every active streaming user's inter-token latency (ITL), while round-robin routing scatters consecutive agent turns across replicas and destroys [KV-cache](/glossary/kv-cache) reuse.

**Disaggregated Prefill-Decode (P/D) inference** splits compute-bound prompt ingestion (**prefill**, governing TTFT) from memory-bandwidth-bound token generation (**decode**, governing ITL/TPOT) onto independent GPU pools connected by RDMA/NVLink KV-transfer fabrics (**NIXL**, **Mooncake**, **LMCache**) and orchestrated by **KV-cache-aware routers** (`llm-d`, `sgl-router`, NVIDIA Dynamo). This guide covers the exact systems physics, when colocated chunked prefill still wins, KV bandwidth math across GQA and MLA models, December 2026 serving stacks, and replica-ratio sizing. (For single-node workstation and 1–4 GPU sizing before you reach multi-node disaggregation, start with [LLM VRAM, KV-Cache, and Quantization Sizing for Coding Agents](/guides/mlops/llm-vram-kv-cache-quantization-sizing).)

## Why colocated continuous batching breaks TTFT and ITL SLOs

LLM [inference](/glossary/inference) mixes two workloads with opposite hardware profiles inside the same GPU kernel schedule:

- **Prefill (compute-bound):** Processes all prompt tokens in parallel. A single 512-token prompt nearly saturates A100 compute on a 13B model; batching further only inflates queuing delay and TTFT.
- **Decode (memory-bandwidth-bound):** Generates one token per sequence per step, reading the entire model's weights from HBM every step. High throughput requires large decode batch sizes to amortize weight reads—yet adding even one long prefill into that batch freezes every streaming user (naive hybrid batching inflates time-between-tokens up to **`28.3x`** per [Sarathi-Serve, `arXiv:2403.02310`](https://arxiv.org/abs/2403.02310)).

Four canonical systems papers quantify the tradeoff precisely:

| System / paper | Core mechanism | Verified headline outcome (under strict latency SLOs) | Explicit caveat / limit |
| --- | --- | --- | --- |
| **[DistServe](https://arxiv.org/abs/2401.09670)** (OSDI 2024) | Disaggregates P and D onto separate GPUs with phase-tailored TP/PP placements (e.g., OPT-66B: Prefill `TP=4, PP=1` vs. Decode `TP=2, PP=2`). | `2.0x–4.6x` higher SLO goodput on ShareGPT vs. vLLM (`5.7x` on HumanEval; `4.3x` rate and **`12.6x` tighter SLO** on LongBench summarization); `1.6x–7.4x` vs. chunked prefill; `<0.1%` KV transfer latency via NVLink stage colocation. | Explicitly notes (§7) colocated serving is simpler and often better on **1-to-few GPUs** or **offline [batch inference](/glossary/batch-inference)** without latency SLOs. |
| **[Splitwise](https://arxiv.org/abs/2311.18677)** (ISCA 2024) | Prompt, Token, and dynamic Mixed overflow pools; layer-wise async GPUDirect RDMA (`MSCCL++`); heterogeneous GPU & power-capped decode pools. | Up to **`1.4x` throughput at `20%` lower cost** (or **`2.35x` throughput** at iso-cost/power); capping decode GPU power by `50%` (`700W → 350W`) caused near-zero TBT hit; non-overlapped transfer floor `~5 ms` (H100 400G IB) / `~8 ms` (A100 200G IB). | Devolves to identical throughput/cost as mixed batching under unthrottled offline batch load (§VI-E); disables layer-wise overlap below `512` tokens on H100. |
| **[Mooncake](https://arxiv.org/abs/2407.00079)** (USENIX FAST 2025) | KVCache-centric global pool across cluster CPU/DRAM/SSD/RDMA NICs; Conductor scheduler + Messenger RDMA; Chunked PP + **prediction-based early rejection**. | Real Kimi trace (`23,000` reqs, `~8K` avg in / `194` out, `50%` cache hit, `10P+10D` vs. `20M`): **`~100%` TBT SLO compliance vs. vLLM's `57%`**, serving **`~75%` more requests** (`+50%` to `+525%` on simulated `16K–128K` long contexts). | Ratio mismatch (`2P+2D` vs. `3P+1D` on ArXiv/L-Eval) breaks TTFT; naive live early rejection causes anti-phase P/D load oscillations unless predicted at `t + T_prefill`. |
| **[Sarathi-Serve](https://arxiv.org/abs/2403.02310)** (OSDI 2024) | Colocated **chunked prefill** + stall-free token-budget batching piggybacking prefill chunks onto active decodes. | Under strict P99 TBT (`5x` interference-free step), lifted capacity **`2.6x`** (Mistral-7B) to **`5.6x`** (Falcon-180B) vs. unchunked vLLM with zero network KV transfer. | Splitting into `N` chunks scales HBM KV reads as `O(N^2)`: chunk `512` added `~25%` prefill overhead on Yi-34B (and misaligned `257` was `32%` slower than `256`). |

### Break-even decision matrix: chunked prefill vs. true P/D disaggregation

Notice [vLLM's own warning](https://docs.vllm.ai/en/stable/features/disagg_prefill/): **`"Disaggregated prefill DOES NOT improve throughput."`** Disaggregation wins on **SLO-constrained goodput**—never raw unthrottled tokens/sec. Stick with colocated chunked prefill unless your deployment crosses the right-hand column:

| Decision factor | Colocated chunked prefill wins / suffices | True P/D disaggregation wins |
| --- | --- | --- |
| **Cluster size** | `1–4` GPUs / single small node (splitting strands VRAM and TP groups) | Multi-node / `>= 8` GPUs (`llm-d`'s minimum reference P/D topology is 5 GPUs: `1P TP=1 + 1D TP=4`) |
| **Prompt length & ISL:OSL** | Short prompts (`<1K–2K` tokens), balanced or short-context chat | Long-context RAG, summarization, multi-turn agents (`4K–128K+` input tokens) |
| **Network fabric** | `10–25 Gbps` commodity Ethernet without RDMA or NVLink | `200–800 Gbps` InfiniBand / RoCEv2 / AWS EFA RDMA or NVLink / NVSwitch fabric |
| **Latency SLO profile** | Relaxed ITL or offline batch processing | Simultaneous strict **TTFT + P99 ITL/TPOT** SLOs |
| **Hardware / parallelism** | Identical TP/PP across homogeneous GPUs | Distinct TP/PP/EP per phase (Wide-EP MoE) or heterogeneous/power-capped GPU tiers |

## KV-cache bandwidth math: GQA vs. MLA and wire-rate floors

Before provisioning a P/D cluster, compute your exact per-token KV payload and verify it against your interconnect bandwidth—not theoretical marketing numbers, but realistic RDMA throughput (`~75%–85%` of wire rate) plus `1–8 ms` fixed handshake/rendezvous overhead.

```text
Standard MHA / GQA:   Bytes/token = 2 * n_layers * n_kv_heads * d_head * bytes_per_elem
DeepSeek MLA:         Bytes/token = n_layers * (d_c + d_h_R) * bytes_per_elem
```

Using exact model dimensions from [Meta's Llama 3 paper (`arXiv:2407.21783`)](https://arxiv.org/abs/2407.21783) and the [DeepSeek-V3 Technical Report (`arXiv:2412.19437`)](https://arxiv.org/abs/2412.19437) (using `1K = 1,024` tokens):

| Model & attention | Layers & KV dims | Precision | Exact KV / token | 4K ctx | 32K ctx | 128K ctx | 400G IB 1-NIC wire floor @ 32K (50 GB/s) |
| --- | --- | --- | ---: | ---: | ---: | ---: | ---: |
| **Llama 3.1 8B** (GQA 4:1) | `32` layers, `8` KV heads, `d=128` | BF16 (`2B`) | `128.00 KiB` | `512 MiB` | `4.00 GiB` | `16.00 GiB` | `85.9 ms` |
| **Llama 3.1 70B** (GQA 8:1) | `80` layers, `8` KV heads, `d=128` | BF16 (`2B`) | **`320.00 KiB`** | `1.25 GiB` (`1.34 GB`) | `10.00 GiB` (`10.74 GB`) | `40.00 GiB` (`42.95 GB`) | **`214.8 ms`** *(or `26.8 ms` @ 8×400G TP=8)* |
| **Llama 3.1 70B** (GQA 8:1) | `80` layers, `8` KV heads, `d=128` | FP8 (`1B`) | `160.00 KiB` | `0.625 GiB` | `5.00 GiB` | `20.00 GiB` | `107.4 ms` |
| **DeepSeek-V3 671B** (**MLA**) | `61` layers, `d_c=512, d_h_R=64` | BF16 (`2B`) | **`68.625 KiB`** | `274.5 MiB` (`288 MB`) | `2.14 GiB` (`2.30 GB`) | `8.58 GiB` (`9.21 GB`) | **`46.1 ms`** *(NVLink 4: `5.1 ms`)* |

Three hardware realities jump out of that table:

1. **MLA changes the transfer equation:** DeepSeek-V3 has `9.6x` more parameters than Llama 3.1 70B, yet its compressed MLA KV cache is **`4.66x` smaller per token** (`70,272 B` vs. `327,680 B`). However, unlike GQA (where `TP=8` shards the 8 KV heads across 8 NICs for `400 GB/s` node aggregate egress), **MLA KV caches are replicated across TP ranks**, so a single rank transfers the latent vector (vLLM's `NixlConnector` skips redundant rank reads automatically when `P TP > D TP`).
2. **Short prompts hit the fixed overhead wall:** Prefill compute grows quadratically `O(L^2)` while KV transfer grows linearly `O(L)`. At `512` tokens, Llama-70B BF16 still ships `167.8 MB` (`~3.4 ms` wire floor + `~5–8 ms` handshake/router hops). At `100 RPS` per prefill node, even 512-token prompts generate **`16.78 GB/s` (`~134 Gbps`)** of sustained KV egress—saturating a 100 GbE NIC!
3. **Never confuse wire rate with observed latency:** Budget `~75%–85%` effective RDMA utilization plus `1–8 ms` fixed control-plane overhead unless layer-wise async transfer overlaps compute on long prompts.

## Production serving stacks and KV transfer planes (December 2026)

By December 2026, four open-source stacks dominate disaggregated P/D inference—with sharp maturity and operational gotchas you must check before deploying:

### 1. vLLM Disaggregated Prefilling (experimental as of December 2026)
- **Status & removals:** [vLLM's Disaggregated Prefilling docs](https://docs.vllm.ai/en/stable/features/disagg_prefill/) still mark disaggregated prefill and `prompt_token_ids` reuse as **experimental as of December 2026**. Crucially, vLLM **removed `PyNcclConnector` in v0.10.2 and removed `P2pNcclConnector` in v0.24.0 (June 2026)**—do not use either in new configs.
- **Active transfer connectors:** Configure `--kv-transfer-config` with **`NixlConnector`** (`NixlPullConnector` default or `NixlPushConnector`), **`MooncakeConnector`**, **`LMCacheMPConnector`**, or **`MultiConnector`** (chaining `[NixlConnector, LMCacheMPConnector]` for P→D handoff plus cross-request L1/L2 caching). Set `kv_load_failure_policy: "fail"` for strict SLOs so dropped transfers surface loudly instead of silently triggering recompute spikes.
- **Mandatory `NixlConnector` gotchas ([Usage Guide](https://docs.vllm.ai/en/stable/features/nixl_connector_usage/) & [Compatibility Matrix](https://docs.vllm.ai/en/stable/features/nixl_connector_compatibility/)):**
  - Configure **`UCX_TLS=all`** and **`UCX_NET_DEVICES`**—**NOT** `NCCL_IB_HCA`—plus a unique `VLLM_NIXL_SIDE_CHANNEL_PORT` per process on the same host.
  - Default KV layout is head-major `LBHNC` (required for heterogeneous TP head-splitting).
  - **Dynamic runtime FP8 KV quantization is NOT supported** (only static/packed scales transfer); pull `NixlConnector` rejects `PP > 1` with Hybrid Memory Allocator (use `NixlPushConnector` for prefill-side PP).

### 2. SGLang PD Disaggregation, RadixAttention, and `sgl-router`
- **Production P/D CLI ([SGLang PD docs](https://docs.sglang.io/docs/advanced_features/pd_disaggregation)):** Launch workers with `--disaggregation-mode prefill | decode`, `--disaggregation-transfer-backend mooncake` (default; also supports `nixl`, `mooncake_tcp`, `mori`), `--disaggregation-bootstrap-port`, and `--disaggregation-ib-device`. Set `--disaggregation-decode-allocation-policy prefill_complete` if long prefills starve active decodes (note this disables chunked transfer overlap and decode radix/HiCache).
- **AWS EFA caveat:** Setting `MOONCAKE_PROTOCOL=efa` requires `mooncake-transfer-engine-cuda13>=0.3.14` and **forbids CUDA VMM** (`expandable_segments:True` in `PYTORCH_CUDA_ALLOC_CONF`).
- **HTTP PD API boundary:** Stateless `/v1/responses` works under HTTP PD, whereas stateful features (`store`, `previous_response_id`, `background=true`, built-in tools) are unsupported across split P/D process state.

### 3. NVIDIA Dynamo (v1.7.1) and NIXL
- **[NIXL](https://github.com/ai-dynamo/nixl) (Linux-only):** Unified asynchronous `Transfer Agent` abstracting GPU HBM, CPU DRAM, NVMe (GDS), and object stores across pluggable **UCX**, **LIBFABRIC (EFA)**, **GDS**, and **Mooncake** transports, negotiating the fastest common fabric automatically.
- **Dynamo orchestration:** Sits above vLLM, SGLang, or TensorRT-LLM, combining a **KV-Aware Router** ([routing concepts](https://docs.nvidia.com/dynamo/latest/knowledge-base/modular-components/router/routing-concepts)) with the **SLA Planner** ([planner overview](https://docs.nvidia.com/dynamo/latest/knowledge-base/modular-components/planner/overview)) that consumes Forward Pass Metrics (FPM) and ARIMA/Prophet/Kalman traffic forecasts to autoscale P and D pools ahead of GPU cold-start lag.

### 4. LMCache Multiprocess (MP) Tiered Offloading
- **[LMCache MP](https://docs.lmcache.ai/mp/disaggregated_prefill.html):** Decouples KV storage into a standalone `lmcache server` daemon (`GPU HBM → L1 CPU DRAM → L2 pluggable NVMe/Redis/Valkey/Mooncake/S3/hf3fs`), eliminating fate-sharing when engines restart.
- **Deployment invariants:** Run **one dedicated `lmcache server` per vLLM instance** (never share one local daemon across multiple vLLM workers), require vLLM builds containing PR `#46865` when using `MultiConnector`, and remember LMCache's SGLang integration is **MP-mode only** (no in-process mode).

```bash
# Local 2-GPU SGLang P/D + sgl-router smoke test only (production P/D targets >= 8 GPUs;
# add --disaggregation-ib-device for multi-node RDMA)
# 1) Prefill worker (GPU 0)
CUDA_VISIBLE_DEVICES=0 python -m sglang.launch_server \
  --model-path Qwen/Qwen3-32B --disaggregation-mode prefill \
  --disaggregation-transfer-backend nixl --disaggregation-bootstrap-port 8998 --port 30000

# 2) Decode worker (GPU 1)
CUDA_VISIBLE_DEVICES=1 python -m sglang.launch_server \
  --model-path Qwen/Qwen3-32B --disaggregation-mode decode \
  --disaggregation-transfer-backend nixl --port 30001

# 3) Rust KV-aware router (auto-discovers P/D roles & bootstrap port from worker /server_info)
sgl-router --model-id Qwen/Qwen3-32B \
  --worker-urls http://127.0.0.1:30000 http://127.0.0.1:30001 \
  --policy cache_aware --affinity-mode balanced \
  --pd-one-token-on-prefill-only --host 0.0.0.0 --port 8000
```

## Prefix-aware routing and asymmetric P/D scheduling

In multi-turn coding and tool-calling agents (see [prompt caching and KV-cache engineering in multi-turn agent loops](/guides/advanced/prompt-caching-kv-cache-agent-loops)), every turn appends a small delta to a multi-kilotoken prefix. Behind an `N`-replica round-robin load balancer, turns scatter uniformly and effective cache hit rate collapses toward **`1/N`**. Switching from round-robin to prefix-cache-aware routing on Llama 3.1 70B across 4× MI300X delivered **`3x` higher output throughput** and **`2x` faster TTFT** in [`llm-d` benchmarks](https://llm-d.ai/docs/well-lit-paths/foundations/pd-disaggregation).

Notice the **asymmetric scheduling rule** enforced by every modern P/D router:

- **Prefill pool = Cache-affinity + hotspot spillover:** Route to the prefill worker holding the longest matching prefix (`sgl-router` default `--cache-affinity-min-matched-tokens 1024`; `llm-d` Endpoint Picker tracking live ZMQ KV events; NVIDIA Dynamo Router subtracting `overlap_credit_blocks` from `active_prefill_blocks`), spilling over to a cooler replica whenever the warm worker's queue exceeds a load threshold (`--affinity-load-factor 2` in [`sgl-router`](https://github.com/sgl-project/sglang/blob/main/sgl-router/README.md) or `overlap_score_credit_decay` in Dynamo). Ensure router `blockSizeTokens` matches engine `--block-size` / `--page-size` (`llm-d` fails to align prefix hashes otherwise).
- **Decode pool = Load & KV-headroom balancing (zero prefix affinity):** Once KV blocks transfer to decode, prefix overlap is irrelevant—decode needs memory capacity and balanced concurrency. Both `sgl-router` (`power_of_two` default on decode) and NVIDIA Dynamo (`overlap_score_credit=0` on decode, optionally biasing into the same NVLink/rack zone via Topology-Aware KV Transfer) strip prefix scoring from decode selection.

## Sizing `xPyD` replica ratios and preventing overload oscillations

Compute your starting prefill-to-decode replica ratio from cache-adjusted prompt work versus decode output demand:

```text
ISL_effective = ISL * (1 - prefix_cache_hit_rate)
N_prefill / N_decode ≈ (ISL_effective / R_prefill_tok_per_s) / (OSL / R_decode_tok_per_s)
```

- **Prefill-heavy (`2P1D`, `3P1D`):** Long-context RAG, document summarization, repo-scale code completion (`ISL:OSL` 10:1–50:1, low-to-moderate cache reuse; Mooncake required `3P+1D` on ArXiv/L-Eval while `2P+2D` missed TTFT).
- **Balanced (`1P1D`, `10P10D`, or asymmetric TP like `llm-d`'s `1P TP=1 + 1D TP=4`):** Multi-turn agent/chat loops with `>=50%` prefix reuse (Mooncake's real Kimi traffic ran `10P+10D`).
- **Decode-heavy (`1P3D`, `1P4D`):** Short prompts driving long chain-of-thought reasoning or heavy generation (`OSL >> ISL_effective`).

Use this sizing and fabric-sanity helper before cutting over a production cluster:

```python
import math
from dataclasses import dataclass

@dataclass(frozen=True)
class ModelKVSpec:
    name: str
    n_layers: int
    bytes_per_elem: int  # 2 for BF16/FP16, 1 for FP8
    is_mla: bool = False
    n_kv_heads: int = 8
    head_dim: int = 128
    mla_latent_dim: int = 512
    mla_rope_dim: int = 64

    def __post_init__(self) -> None:
        if self.n_layers <= 0 or self.bytes_per_elem <= 0:
            raise ValueError("n_layers and bytes_per_elem must be positive")
        if self.is_mla:
            if self.mla_latent_dim <= 0 or self.mla_rope_dim < 0:
                raise ValueError("mla_latent_dim must be > 0 and mla_rope_dim >= 0")
        elif self.n_kv_heads <= 0 or self.head_dim <= 0:
            raise ValueError("n_kv_heads and head_dim must be positive")

    def bytes_per_token(self) -> int:
        if self.is_mla:
            return self.n_layers * (self.mla_latent_dim + self.mla_rope_dim) * self.bytes_per_elem
        return 2 * self.n_layers * self.n_kv_heads * self.head_dim * self.bytes_per_elem

def size_pd_cluster(
    spec: ModelKVSpec,
    isl: int,
    osl: int,
    prefix_hit_rate: float,
    target_rps: float,
    prefill_tps_per_replica: float,
    decode_tps_per_replica: float,
    nic_gbps_per_prefill: float,
    effective_nic_efficiency: float = 0.80,
    handshake_ms: float = 5.0,
) -> dict[str, float | int]:
    """Estimate P/D replica counts, per-request KV transfer floor, and NIC saturation."""
    nums = (
        isl,
        osl,
        prefix_hit_rate,
        target_rps,
        prefill_tps_per_replica,
        decode_tps_per_replica,
        nic_gbps_per_prefill,
        effective_nic_efficiency,
        handshake_ms,
    )
    if not all(math.isfinite(x) for x in nums):
        raise ValueError("all numeric parameters must be finite")
    if not (0.0 <= prefix_hit_rate < 1.0):
        raise ValueError("prefix_hit_rate must be in [0.0, 1.0)")
    if not (0.0 < effective_nic_efficiency <= 1.0) or handshake_ms < 0.0:
        raise ValueError("effective_nic_efficiency must be in (0, 1] and handshake_ms >= 0")
    if not all(
        x > 0
        for x in (isl, osl, target_rps, prefill_tps_per_replica, decode_tps_per_replica, nic_gbps_per_prefill)
    ):
        raise ValueError("workload, throughput, and NIC rates must be positive")

    isl_eff = isl * (1.0 - prefix_hit_rate)
    n_prefill = max(1, math.ceil((target_rps * isl_eff) / prefill_tps_per_replica))
    n_decode = max(1, math.ceil((target_rps * osl) / decode_tps_per_replica))

    # Assumes full-prompt KV handoff from prefill to decode (unless decode hits shared L2/LMCache)
    kv_bytes_req = spec.bytes_per_token() * isl
    eff_link_Bps = (nic_gbps_per_prefill * 1e9 / 8.0) * effective_nic_efficiency
    est_transfer_ms = (kv_bytes_req / eff_link_Bps) * 1000.0 + handshake_ms
    egress_gbps_per_prefill = ((target_rps / n_prefill) * kv_bytes_req * 8.0) / 1e9
    nic_utilization = egress_gbps_per_prefill / (nic_gbps_per_prefill * effective_nic_efficiency)

    return {
        "kv_kib_per_token": round(spec.bytes_per_token() / 1024.0, 3),
        "kv_gb_per_request": round(kv_bytes_req / 1e9, 3),
        "prefill_replicas": n_prefill,
        "decode_replicas": n_decode,
        "est_kv_transfer_ms": round(est_transfer_ms, 2),
        "prefill_nic_util_ratio": round(nic_utilization, 3),
    }
```

When live traffic shifts (for example, morning coding bursts switching to afternoon long-output reasoning), guard against two operational hazards:
1. **Cold-start autoscaling lag:** Reactive HPAs spin up GPU pods too slowly and oscillate. Pair Splitwise's **mixed overflow pool** pattern (temporarily admitting opposite-phase work onto idle workers) with **predictive SLA autoscaling** (NVIDIA Dynamo Planner's ARIMA/Prophet/Kalman forecasting) so worker pools scale *ahead* of demand.
2. **Overload phase oscillation:** Under sudden saturation, rejecting requests after prefill wastes GPU compute, while naive early rejection checking *current* decode load induces severe anti-phase oscillations. Implement Mooncake's **prediction-based early rejection** forecasting decode occupancy at `t + T_prefill` so excess load sheds cleanly at the ingress edge.

## Continue exploring

- [Self-Host vs API LLM: Total Cost, Latency, and Ops Tradeoffs](/guides/mlops/self-host-vs-api-llm) — Deciding when cluster volume justifies self-hosted vLLM/SGLang infrastructure.
- [LLM Cost and Latency Engineering: Caching, Right-Sizing, and p95 Budgets](/guides/advanced/llm-cost-latency-engineering) — End-to-end TTFT, ITL, and token-efficiency engineering across API and self-hosted stacks.
- [Prompt Caching and KV-Cache Engineering in Multi-Turn Agent Loops](/guides/advanced/prompt-caching-kv-cache-agent-loops) — Keeping client-side prompt prefixes byte-stable so prefix-aware routers actually hit warm KV blocks.
- [Deploying LLMs to Production: Architecture, Reliability, and Rollout](/guides/mlops/deploying-llms-to-production) — Production routing, timeouts, observability, and canary safety rails.
