---
title: "vLLM v0.36.0 Adds Rust /v1/messages, FA4 FP8-KV, and Qwen4 MoE"
description: "vLLM v0.36.0 ships 1,055 commits: Qwen4 MoE, Hopper FA4 FP8-KV, mixed NVFP4/FP8 KV cache, Rust Anthropic /v1/messages, and Humming replacing Exllama."
kind: "update"
category: "open-source"
date: "2026-12-25"
author: "Imtiaz Rayhan"
topics:
  - "mlops-ai-infra"
  - "ai-agents-systems"
  - "architecture"
  - "devops-infra"
audience:
  - "ai-engineers"
  - "devops"
  - "developers"
tags:
  - "vllm"
  - "inference"
  - "kv-cache"
  - "rust"
  - "open-source"
summary: "vLLM v0.36.0 released December 25, 2026 with 1,055 commits across CUDA 13.2, ROCm 10.1, and Intel XPU. It adds Qwen4 MoE, native Hopper FlashAttention 4 FP8-KV, hybrid NVFP4/FP8 KV caching, and Anthropic /v1/messages in the Rust frontend—while removing ExllamaLinearKernel, gRPC Render, and nixl-cu12."
keyTakeaways:
  - "vLLM v0.36.0 (1,055 commits from 427 contributors) brings Qwen4 MoE, Amazon-FMR Ergo, Molmo3, Cohere Transcribe 2.0, SigLIP2 NaFlex, and NemotronForDecision across CUDA 13.2, ROCm 10.1 (PyTorch 2.14), and Intel XPU—though Qwen4 MoE NVFP4 KV cache is limited to SM90 and SM100."
  - "Hopper SM90 deployments with FP8 E4M3 KV caches automatically upgrade from FlashAttention 3 to native FlashAttention 4 (head dims 64–256), while new nvfp4_swa_fp8 recipes mix NVFP4 full-attention KV with FP8 sliding-window KV without changing checkpoints."
  - "The optional Rust frontend adds Anthropic /v1/messages with disaggregated P/D parameter forwarding, strips Claude Code's per-request billing header, handles mid-conversation tool_addition without invalidating prefix caches, and gains opt-in VLLM_USE_RUST_FRONTEND=auto."
  - "Humming replaces legacy gptq_gemm and ExllamaLinearKernel (dropping --linear-backend exllama) and delivers 1.1x–3.4x E2E throughput under VLLM_BATCH_INVARIANT=1 on H100 Qwen3-8B W4A16 in the PR benchmark."
  - "Breaking upgrade checks include startup fast-failure when combining EPLB with LoRA, removal of the Rust gRPC Render service and CUDA 13 nixl-cu12 packages, orjson replacement with meteorjson, and GLM-5.4 still requiring v0.37.0+ nightly images."
sources:
  - title: "vLLM v0.36.0 Release Notes"
    url: "https://github.com/vllm-project/vllm/releases/tag/v0.36.0"
    publisher: "vLLM Project"
  - title: "PR #71659: Add Qwen4 MoE Support"
    url: "https://github.com/vllm-project/vllm/pull/71659"
    publisher: "vLLM Project"
  - title: "PR #63139: Run SM90 FP8-KV Attention on FA4 Native FP8"
    url: "https://github.com/vllm-project/vllm/pull/63139"
    publisher: "vLLM Project"
  - title: "PR #69031: NVFP4 KV Cache for Full Attention Plus FP8 for Sliding-Window Layers"
    url: "https://github.com/vllm-project/vllm/pull/69031"
    publisher: "vLLM Project"
  - title: "PR #73517: Replace gptq_gemm and ExllamaLinearKernel with Humming"
    url: "https://github.com/vllm-project/vllm/pull/73517"
    publisher: "vLLM Project"
  - title: "PR #64998: Rust Frontend /v1/messages Support"
    url: "https://github.com/vllm-project/vllm/pull/64998"
    publisher: "vLLM Project"
related:
  - "tool:vllm"
  - "guide:disaggregated-prefill-decode-kv-cache-routing"
  - "guide:prompt-caching-kv-cache-agent-loops"
  - "guide:claude-code-with-other-models"
  - "news:2026-12-24-zai-glm-5-4-open-weights-loop-transformer"
faq:
  - q: "Does vLLM v0.36.0 include stable serving support for Z.ai GLM-5.4?"
    a: "No. vLLM v0.36.0 adds Hopper speedups for GLM-5.3-Flash (+11.8%–12.0% E2E throughput in specialized decode), while Z.ai's December 23 GLM-5.4 Loop Transformer checkpoints still require pre-release nightly images targeting v0.37.0+."
  - q: "Is the Rust frontend enabled by default in vLLM v0.36.0?"
    a: "No. VLLM_USE_RUST_FRONTEND remains 0 (Python frontend) by default. Release v0.36.0 adds an opt-in VLLM_USE_RUST_FRONTEND=auto mode backed by vllm-rs frontend --dry-run, which selects Rust when a configuration is supported and falls back to Python otherwise."
  - q: "What existing flags or deployments break immediately on vLLM v0.36.0?"
    a: "Startups fail fast if you pass --linear-backend exllama (removed in favor of Humming), combine EPLB with LoRA, use mixed page sizes in multi-group layer-compact KV layouts, or rely on the removed Rust gRPC Render service. CUDA 13 release images also drop nixl-cu12."
---

The [vLLM](/tools/vllm) project shipped **`v0.36.0`** on December 25, 2026—1,055 commits from 427 contributors (107 first-time), 17 days after `v0.35.0`. Binaries ship on **CUDA 13.2** (`cp311-abi3` wheels for Python 3.11+, Python 3.14 Docker default), **ROCm 10.1** on **PyTorch 2.14**, and a unified **Intel XPU** wheel index (`wheels.vllm.ai/0.36.0/xpu`). Alongside KV-cache and agent-gateway speedups, the release includes hard removals that will break unverified rolling upgrades.

## New model coverage and hardware caveats

Stable additions span CUDA, ROCm, Intel XPU, and CPU: **Qwen4 MoE** (RedHat NVFP4, SlimQuant W8A8, DGX Spark presets), **Amazon-FMR Ergo** (NVIDIA and AMD MI350X/MI355X), **Molmo3**, **Cohere Transcribe 2.0**, **Sirocco-ASR-v1**, **SigLIP2 NaFlex**, **Alpamayo 2 Edge**, **NemotronForDecision**, and **Nemotron 3 Nano Omni** on CPU. ROCm adds **HiSparse**, AITER `v0.1.31.post1`, `amd-kernels v20261201.00`, and a DeepEP deadlock fix; Intel XPU adds `XPU_ATTN` and Extensible KV Cache.

Two boundaries are easy to miss:

- **Qwen4 MoE NVFP4 KV cache stops at SM90/SM100:** Per PR `#71659`, `v0.36.0` limits Qwen4 MoE NVFP4 KV caching to Hopper (`sm90`) and Blackwell datacenter (`sm100`). Unlike the Day0 `qwen4` Docker image, `sm120` is absent until FlashInfer ships CAKE QSA sources in a released wheel.
- **GLM-5.4 remains on nightlies:** While `v0.36.0` lifts **`GLM-5.3-Flash`** Hopper decode throughput by **+11.8–12.0%** (`#70003`) and grouped CuTeDSL MoE by **+4.2%** (`#73101`), Z.ai's [GLM-5.4 Loop Transformer weights](/news/2026-12-24-zai-glm-5-4-open-weights-loop-transformer) still require `v0.37.0+` nightly containers.

## Attention, hybrid KV cache, and kernel gains

Four engine upgrades expand memory headroom and throughput on existing checkpoints without re-quantizing weights:

- **Hopper FP8-KV via FlashAttention 4 (`#63139`):** On NVIDIA SM90 with FP8 E4M3 [KV cache](/glossary/kv-cache), vLLM auto-upgrades [FlashAttention](/glossary/flash-attention) 3 to native FP8 FlashAttention 4 for head sizes `64`, `96`, `128`, `192`, and `256` (matching V head size, no softcap, no batch invariance). Expect a **one-time CuTeDSL JIT compile** on the first prefix-cached prefill.
- **Mixed NVFP4/FP8 KV cache (`#69031`):** `--kv-cache-dtype nvfp4_swa_fp8` and `nvfp4_4over6_swa_fp8` quantize full-attention layers to NVFP4 and sliding-window layers to FP8 without checkpoint changes. In the PR author's test on `North-Mini-Code-1.0-fp8` (13 full + 36 SWA layers at `max_model_len=200000`), `nvfp4_swa_fp8` held **1.44×** the KV capacity of all-FP8 while staying more accurate than all-NVFP4.
- **Humming WNA16 and FlashInfer CAKE (`#69020`, `#71023`):** Under `VLLM_BATCH_INVARIANT=1`, compressed-tensors WNA16 layers run Humming on packed weights instead of unpacking per forward—a single-run H100 PR benchmark on `Qwen3-8B` W4A16 measured **1.1× prefill to 3.4× decode** E2E throughput (unchanged when batch invariance is off). Opt-in `--attention-backend CAKE` routes paged TRTLLM attention to FlashInfer Cake FMHA kernels, and an exact Triton top-k/top-p sampler (`#66792`) runs ~**3× faster**.
- **Sleep Mode Level 2 isolation (`#73765`):** Runtime state (`ThinkingBudgetState`, custom logits processors) now allocates outside the `weights` pool, stopping corruption after `sleep(level=2)` weight discards.

## Rust frontend parity for Anthropic Messages and Claude Code

Teams pointing [Claude Code at self-hosted models](/guides/configuration/claude-code-with-other-models) get the main API upgrade in `vllm-rs`. The Rust frontend adds **`/v1/messages`**, `/v1/messages/render`, and `/v1/messages/count_tokens` (`#64998`), forwarding `kv_transfer_params` and `ec_transfer_params` (`#71279`) for [disaggregated prefill-decode clusters](/guides/mlops/disaggregated-prefill-decode-kv-cache-routing).

Two Rust fixes also stop silent [prompt-cache thrashing](/guides/advanced/prompt-caching-kv-cache-agent-loops) from Claude Code clients: `#71828` strips the per-request `x-anthropic-billing-header` (`cch=...`) line on chat and responses routes, and `#73833` attaches mid-conversation `tool_addition` blocks to developer messages instead of mutating the prompt prefix. Python remains default (`VLLM_USE_RUST_FRONTEND=0`), while **`VLLM_USE_RUST_FRONTEND=auto`** (`#72401`) runs `vllm-rs frontend --dry-run` (`#72400`) and falls back to Python on unsupported configs (such as Mistral tokenizers under `auto`, or positive `--video-pruning-rate`).

## Breaking removals and upgrade checklist

Audit serving manifests and client handlers before rolling `vllm/vllm-openai:v0.36.0` into production:

| Change in `v0.36.0` | Affected Deployment | Required Action |
| --- | --- | --- |
| `gptq_gemm` & `ExllamaLinearKernel` removed (`#73517`) | Clusters passing `--linear-backend exllama` | Drop flag; use Humming on CUDA (Triton W4A16 on ROCm) |
| EPLB + LoRA fast-fail (`#72374`) | MoE pools combining expert balancing and LoRA | Disable EPLB on LoRA pools (LoRA weights do not migrate) |
| Rust gRPC `Render` removed (`#71801`) | Gateways calling `vllm.Render` | Move to a `vllm-rs` sidecar over `GrpcLlm` |
| `nixl-cu12` dropped (`#71639`) | CUDA 13 images expecting CUDA 12 NIXL | Verify CUDA 13 NIXL/UCX bindings on P/D hosts |
| Stricter validation (`#63916`, `#71061`, `#73321`, `#72081`) | Media URLs, Mamba caches, bad sampling params | Handle HTTP 422/400 errors; keep Mamba `prefix_cache_retention_interval` at `0`/`None` |

Security changes swap `orjson` for Trail of Bits' **`meteorjson`** (`#73410`), encode literal DeepSeek-V4 special-token spellings as plain text in Rust (`#71019`), and bound multimodal prep with `--renderer-num-workers` (`#74458`). Upgrade now on Hopper FP8-KV, hybrid SWA/full-attention, batch-invariant WNA16, and self-hosted Claude Code fleets—pre-warming one cached prefill on SM90 for the FA4 JIT compile—and stay on nightly `v0.37.0+` if GLM-5.4 is your primary target.
