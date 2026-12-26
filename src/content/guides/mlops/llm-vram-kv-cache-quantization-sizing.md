---
title: "LLM VRAM, KV-Cache, and Quantization Sizing for Coding Agents: Context Cliffs, GQA vs MLA, and Bandwidth Ceilings"
seoTitle: "LLM VRAM & KV-Cache Sizing: Quantization, Context Cliffs & Tok/s"
description: "Calculate real LLM VRAM for 32K–128K coding-agent contexts: weight + KV-cache formulas for GQA vs MLA, Q8_0/FP8 KV quantization, and GPU spill cliffs."
seoDescription: "Calculate real LLM VRAM for 32K–128K coding-agent contexts: weight + KV-cache formulas for GQA vs MLA, Q8_0/FP8 KV quantization, and GPU spill cliffs."
author: "AgentsCamp"
date: 2026-12-26
reviewed: 2026-12-26
depth: "cornerstone"
color: "green"
topics: ["mlops-ai-infra", "ai-agents-systems", "data-ml"]
audience: ["developers", "ai-engineers", "devops"]
tags: ["vram", "kv-cache", "quantization", "vllm", "llama-cpp", "gqa", "mla", "local-llm"]
keywords: ["llm vram calculator", "kv cache memory formula", "gqa vs mla kv cache", "q8_0 vs fp8 kv cache", "vllm kv cache dtype fp8", "llama-server ctk q8_0", "coding agent context window vram"]
summary: "Size local and self-hosted LLMs from static weights, runtime overhead, and exact KV-cache bytes per token. On Qwen3-32B Q4_K_M (19.80 GiB base), FP16 KV spills off a 24 GiB RTX 4090 at 17,203 tokens and a 32 GiB RTX 5090 at 49,971 tokens, cutting decode speed from 44.3 to 5.1 tok/s. Q8_0 or FP8 KV rescues 64K coding sessions."
keyTakeaways:
  - "Never size a coding-agent GPU from model file size alone: Qwen3-32B Q4_K_M needs 18.40 GiB for weights plus ~1.40 GiB for CUDA runtime (19.80 GiB base), leaving only 4.20 GiB on an RTX 4090 (24 GiB) or 12.20 GiB on an RTX 5090 (32 GiB) for the entire KV cache."
  - "Under FP16 KV cache (256 KiB/token on Qwen3-32B), a single 32K context consumes 8.00 GiB and 64K consumes 16.00 GiB, triggering PCIe spill at 17,203 tokens on an RTX 4090 and 49,971 tokens on an RTX 5090, which drops theoretical decode speed from 44.3 to 5.1 tok/s at 64K."
  - "Enabling 8-bit KV quantization (llama-server -ctk q8_0 -ctv q8_0 -fa at 136 KiB/token, or vLLM --kv-cache-dtype fp8 at 128 KiB/token) halves KV growth and fits a 64K Qwen3-32B session into 28.30 GiB on an RTX 5090 at 43.4 tok/s."
  - "Attention architecture shifts the memory slope more than parameter count: DeepSeek-V3 (671B MoE with Multi-Head Latent Attention) stores 68.625 KiB/token in BF16 (8.58 GiB at 128K), which is 4.66x smaller than Llama-3.3-70B GQA (40.00 GiB) and drops to 2.62 GiB under vLLM NVFP4 MLA on Blackwell."
  - "In llama.cpp, Q8_0 (34 bytes per 32 elements = 1.0625 B/elem) and Q4_0 (18/32 = 0.5625 B/elem) carry block-scale overhead above nominal 1.0 B and 0.5 B estimates, pushing 32K Q8_0 on an RTX 4090 to 24.05 GiB if runtime sits at 1.40 GiB."
  - "Avoid 4-bit KV cache (q4_0) for strict JSON tool calling unless you have measured tool-schema error rates on your own prompts, and skip FP8 KV quantization on short <=4K prompts or hybrid sliding-window layers."
faq:
  - q: "Why does a 19 GB Q4_K_M model crash or drop to 5 tok/s on a 24 GB RTX 4090 when I open a 32K coding session?"
    a: "The 19.76 GB (18.40 GiB) GGUF file size excludes CUDA context overhead (~1.40 GiB) and the KV cache. On Qwen3-32B (64 layers, 8 KV heads, 128 head_dim), FP16 KV cache requires 256 KiB per token, adding 8.00 GiB at 32,768 tokens for a 27.80 GiB total. That spills 3.80 GiB across PCIe 4.0 x16 (~24 GB/s) into host RAM, collapsing decode speed from 29.3 tok/s at 16K down to roughly 4.9 tok/s."
  - q: "How much smaller is Multi-Head Latent Attention (MLA) KV cache compared to Grouped-Query Attention (GQA)?"
    a: "Verified against Hugging Face config.json files as of December 2026, DeepSeek-V3 MLA (61 layers, kv_lora_rank=512, qk_rope_head_dim=64) stores 68.625 KiB/token in BF16 (8.58 GiB at 128K context) and 34.313 KiB/token in FP8 (4.29 GiB at 128K). By contrast, Llama-3.3-70B GQA (80 layers, 8 KV heads, 128 head_dim) stores 320 KiB/token in FP16 (40.00 GiB at 128K), making DeepSeek-V3 MLA 4.66x smaller per token."
  - q: "Why does Q8_0 KV cache in llama.cpp take slightly more VRAM than FP8 KV cache in vLLM?"
    a: "vLLM FP8 KV cache stores 1 byte per element plus a single per-tensor or per-head scale factor (effectively 1.00 byte/element, or 128 KiB/token on Qwen3-32B). llama.cpp Q8_0 stores blocks of 32 int8 values alongside one 2-byte FP16 scale factor (34 bytes per 32 elements, or 1.0625 bytes/element), using 136 KiB/token on Qwen3-32B—6.25% more KV memory than FP8."
  - q: "When should I avoid enabling FP8 or Q8_0 KV-cache quantization?"
    a: "Skip KV quantization when your context window stays at or below 4K tokens (KV is under 5% of total VRAM on Qwen3-32B Q4_K_M), when serving sliding-window attention layers (use vLLM --kv-cache-dtype-skip-layers sliding_window), or on older Ampere/Metal hardware lacking native FP8 Tensor Cores if dequantization compute hurts short-context throughput."
  - q: "Does llama-server --ctx-size allocate that context per concurrent slot or across all slots?"
    a: "In llama-server, --ctx-size (-c) sets the total KV pool divided across --parallel (-np) slots unless unified KV sharing is active. Requesting -c 65536 -np 4 gives each slot only 16,384 tokens; to give 4 concurrent agents 32K each, you must budget 131,072 total KV tokens (36.80 GiB total on Qwen3-32B Q4_K_M with Q8_0 KV)."
sources:
  - title: "Quantized KV Cache"
    url: "https://docs.vllm.ai/en/latest/features/quantization/quantized_kvcache/"
    publisher: "vLLM"
  - title: "The State of FP8 KV-Cache and Attention Quantization in vLLM"
    url: "https://vllm.ai/blog/2026-04-22-fp8-kvcache"
    publisher: "vLLM"
  - title: "4-bit KV Cache (Discussion #5932)"
    url: "https://github.com/ggml-org/llama.cpp/discussions/5932"
    publisher: "GitHub (ggml-org/llama.cpp)"
  - title: "KV Cache Reuse and Multi-Slot Sizing (Discussion #20574)"
    url: "https://github.com/ggml-org/llama.cpp/discussions/20574"
    publisher: "GitHub (ggml-org/llama.cpp)"
  - title: "Qwen/Qwen3-32B Model Card and Config"
    url: "https://huggingface.co/Qwen/Qwen3-32B"
    publisher: "Hugging Face (Qwen)"
  - title: "deepseek-ai/DeepSeek-V3 config.json"
    url: "https://huggingface.co/deepseek-ai/DeepSeek-V3/blob/main/config.json"
    publisher: "Hugging Face (DeepSeek)"
  - title: "NVIDIA GeForce RTX 5090 Specifications"
    url: "https://www.nvidia.com/en-us/geforce/graphics-cards/50-series/rtx-5090/"
    publisher: "NVIDIA"
related: ["guide:self-host-vs-api-llm", "guide:vllm-vs-ollama", "guide:disaggregated-prefill-decode-kv-cache-routing", "guide:deploying-llms-to-production", "guide:prompt-caching-kv-cache-agent-loops", "tool:vllm", "tool:llama-cpp", "tool:ollama", "glossary:kv-cache", "glossary:quantization"]
---

A quantized model file that fits on your GPU at startup will still collapse to unusable speed the moment a coding agent loads ten repository files into context. **Budget VRAM from three additive terms before choosing a model or GPU: static weights, fixed runtime buffers, and exact KV-cache bytes per token multiplied by context length and active slots.** Relying on the GGUF file size alone hides the exact token count where KV allocation spills across PCIe into host RAM and cuts decode throughput by 80% to 90%.

This guide targets engineers sizing local workstations (24 GiB RTX 4090, 32 GiB RTX 5090) or single-node production accelerators (80 GiB H100 SXM) for 32K to 128K coding-agent loops in [llama.cpp](/tools/llama-cpp) and [vLLM](/tools/vllm). All memory footprints, spill thresholds, and theoretical bandwidth ceilings below are computed analytically from verified December 2026 Hugging Face `config.json` architectures, published GGUF file sizes, and NVIDIA memory-bandwidth specifications; they are not live wall-clock GPU benchmarks, so treat them as exact capacity ceilings and verify kernel efficiency on your target card.

On **Qwen3-32B (`Q4_K_M`)**, the verified Hugging Face file (`Qwen3-32B-Q4_K_M.gguf`) occupies `18.40 GiB` (`19.76 GB`). Adding `1.40 GiB` for CUDA context and FlashAttention scratch buffers puts the fixed floor at **`19.80 GiB`** before the first prompt token arrives. With default FP16 KV cache (`256 KiB/token`), a single coding session spills off a `24 GiB` RTX 4090 at **`17,203` tokens** and off a `32 GiB` RTX 5090 at **`49,971` tokens**. Switching the KV cache to 8-bit (`Q8_0` in `llama.cpp` or `FP8` in `vLLM`) cuts KV growth nearly in half and keeps a full `64K` (`65,536`-token) session resident inside `28.30 GiB` on an RTX 5090 at an estimated `43.4 tok/s`, instead of spilling `3.80 GiB` to host RAM at `5.1 tok/s`.

## Why file size lies about coding-agent VRAM

Short chat demos rarely expose KV-cache math because a `4K`-token prompt on `Qwen3-32B Q4_K_M` uses only `1.00 GiB` of FP16 KV memory (just `4.8%` of total VRAM). Coding agents invert that ratio immediately. System instructions, MCP tool JSON schemas, repository trees, multi-file diffs, and compiler traces routinely hold `32,768` to `65,536` active tokens per session.

Every GPU inference stack allocates VRAM across three non-negotiable buckets (measured in binary `GiB = 2^30` bytes to match `nvidia-smi` hardware capacity):

1. **Static model weights (`W`):** Loaded once into VRAM. For [Qwen/Qwen3-32B](https://huggingface.co/Qwen/Qwen3-32B), `Qwen3-32B-Q4_K_M.gguf` measures `18.40 GiB`, `Qwen3-32B-Q8_0.gguf` measures `32.43 GiB`, and full `BF16` weights occupy `61.04 GiB`. For `Llama-3.3-70B-Instruct`, `Q4_K_M` measures `39.60 GiB` and `FP8` weighs `65.75 GiB`.
2. **Runtime and activation overhead (`R`):** CUDA context, cuBLAS handles, CUDA graph captures, and compute scratchpads reserve roughly `1.20` to `1.60 GiB` on `24–80 GiB` single-GPU cards (modeled below at `1.40 GiB` for `llama-server` with FlashAttention enabled and `1.50–1.60 GiB` for `vLLM` on an H100). Turning off FlashAttention inflates activation memory quadratically with prompt length and triggers out-of-memory failures long before the KV ceiling.
3. **Dynamic KV cache (`K`):** Grows linearly with active sequence length `S` and concurrent slots `N`. Unlike weights, you cannot shrink the KV cache by downloading a smaller weight quant: a `Q4_K_M` weight file still defaults to full `FP16` (`2 bytes/element`) KV tensors unless you explicitly pass KV quantization flags.

![Technical architecture diagram comparing an RTX 5090 32 GiB GPU VRAM stack under FP16 KV cache (35.80 GiB spilling 3.80 GiB across PCIe at 5.1 tok/s) versus Q8_0 KV cache (28.30 GiB resident at 43.4 tok/s), alongside Grouped-Query Attention (GQA) versus Multi-Head Latent Attention (MLA) per-token KV tensor formulas showing 256 to 320 KiB/token for GQA versus 68.6 to 21.0 KiB/token for DeepSeek-V3 MLA](/images/guides/llm-vram-memory-layout-gqa-vs-mla.png)

*Figure 1: Left: Qwen3-32B Q4_K_M VRAM stack at 64K context on a 32 GiB RTX 5090 showing the PCIe spill cliff under FP16 vs. resident execution under Q8_0. Right: Exact GQA vs. MLA KV-cache tensor geometry from Hugging Face `config.json` (verified December 2026).*

Notice the asymmetry on an RTX 4090 (`24.0 GiB`): after `19.80 GiB` of weights and runtime overhead, only **`4.20 GiB`** remains for the KV pool. Moving to an RTX 5090 (`32.0 GiB`, verified via [NVIDIA RTX 5090 specifications](https://www.nvidia.com/en-us/geforce/graphics-cards/50-series/rtx-5090/)) adds `8.0 GiB` of total VRAM (`+33%`), yet it nearly **triples** usable KV headroom from `4.20 GiB` to **`12.20 GiB`** (`2.90×`). That extra headroom, paired with `1,792 GB/s` of GDDR7 bandwidth versus `1,008 GB/s` on the RTX 4090, is why a `32 GiB` card crosses the threshold from 16K toy prompts to real 64K agent sessions.

## Exact KV-cache formulas: GQA vs. MLA

Check the model's `config.json` on Hugging Face before touching any runtime flags. Three integer fields govern every standard Grouped-Query Attention (GQA) model, while a completely different pair of fields governs Multi-Head Latent Attention (MLA) architectures such as [DeepSeek-V3](https://huggingface.co/deepseek-ai/DeepSeek-V3/blob/main/config.json).

### Grouped-Query Attention (GQA) formula

Standard dense decoders (`Qwen3`, `Llama 3.x`, `Mistral`, `Gemma`) cache one Key vector and one Value vector per KV head at every transformer layer:

```text
KV_bytes_per_token(GQA) = 2 * L * n_kv * d_h * bytes_per_elem
```

- `2`: accounts for separate `K` and `V` tensors.
- `L` (`num_hidden_layers`): `64` on `Qwen3-32B`; `80` on `Llama-3.3-70B-Instruct`.
- `n_kv` (`num_key_value_heads`): `8` on both `Qwen3-32B` and `Llama-3.3-70B-Instruct` (down from `64` query heads via 8:1 GQA).
- `d_h` (`head_dim`): `128` on both models.
- `bytes_per_elem`: `2.0` for `FP16`/`BF16`; `1.0` for `vLLM` `FP8` (per-tensor or per-head scale adds negligible bytes); **`34 / 32 = 1.0625`** for `llama.cpp` `Q8_0` (32 int8 values + 2-byte FP16 block scale); **`18 / 32 = 0.5625`** for `llama.cpp` `Q4_0` (16 packed bytes + 2-byte FP16 block scale).

Plug `Qwen3-32B` (`L=64, n_kv=8, d_h=128`) into that equation:

- **FP16 (`2.0 B`):** `2 * 64 * 8 * 128 * 2 = 262,144 B/tok = 256.0 KiB/tok` → `8.00 GiB` at `32K`, `16.00 GiB` at `64K`, `32.00 GiB` at `128K`.
- **FP8 (`1.0 B`):** `131,072 B/tok = 128.0 KiB/tok` → `4.00 GiB` at `32K`, `8.00 GiB` at `64K`, `16.00 GiB` at `128K`.
- **Q8_0 (`1.0625 B`):** `139,264 B/tok = 136.0 KiB/tok` → `4.25 GiB` at `32K`, `8.50 GiB` at `64K`, `17.00 GiB` at `128K`.
- **Q4_0 (`0.5625 B`):** `73,728 B/tok = 72.0 KiB/tok` → `2.25 GiB` at `32K`, `4.50 GiB` at `64K`, `9.00 GiB` at `128K`.

That `6.25%` block-scale overhead in `llama.cpp` `Q8_0` (`136` vs. `128 KiB/tok`) is small on paper until it lands right on a hardware edge: at `32,768` tokens on a `24 GiB` RTX 4090 (`19.80 GiB` base), theoretical `FP8` fits at `23.80 GiB`, whereas `Q8_0` asks for **`24.05 GiB`** and nudges over the `24.00 GiB` boundary unless you shave `0.15 GiB` from runtime overhead or cap `-c` at `30720`.

### Multi-Head Latent Attention (MLA) formula

DeepSeek-V3 avoids caching expanded per-head `K` and `V` matrices altogether. Verified directly from [DeepSeek-V3 `config.json`](https://huggingface.co/deepseek-ai/DeepSeek-V3/blob/main/config.json) as of December 2026 (`num_hidden_layers: 61`, `kv_lora_rank: 512`, `qk_rope_head_dim: 64`), MLA caches one compressed joint latent vector `c_KV` (`512` dims) plus one decoupled positional RoPE key (`64` dims) per layer, eliminating the factor of `2`:

```text
KV_bytes_per_token(MLA) = L * (kv_lora_rank + qk_rope_head_dim) * bytes
```

- **BF16 (`2.0 B`):** `61 * (512 + 64) * 2 = 70,272 B/tok = 68.625 KiB/tok` → **`8.58 GiB` at `128K`**.
- **FP8 (`1.0 B`):** `61 * 576 * 1 = 35,136 B/tok = 34.313 KiB/tok` → **`4.29 GiB` at `128K`**.
- **NVFP4 MLA (`vLLM` SM100/SM103 Blackwell):** Per [vLLM Quantized KV Cache documentation](https://docs.vllm.ai/en/latest/features/quantization/quantized_kvcache/) verified December 2026, `kv_cache_dtype="nvfp4"` packs the `512` latent dims as NVFP4 (with 16-value E4M3 block scales) and retains the `64` RoPE dims in FP8 for **`352` bytes/token/layer** (`21,472 B/tok = 20.969 KiB/tok`) → **`2.62 GiB` at `128K`**.

*Table 1: Verified per-token and 128K (`131,072`-token, 1-slot) KV-cache memory across GQA and MLA architectures (excluding static model weights; verified December 2026).*

| Model (Arch) | KV Format | KiB/tok | 128K KV | vs Llama FP16 |
| --- | --- | ---: | ---: | ---: |
| Llama-3.3-70B (GQA) | FP16 | 320.0 | 40.00 GiB | 1.00× |
| Llama-3.3-70B (GQA) | FP8 | 160.0 | 20.00 GiB | 0.50× |
| Qwen3-32B (GQA) | FP16 | 256.0 | 32.00 GiB | 0.80× |
| Qwen3-32B (GQA) | Q8_0 | 136.0 | 17.00 GiB | 0.43× |
| Qwen3-32B (GQA) | Q4_0 | 72.0 | 9.00 GiB | 0.23× |
| DeepSeek-V3 (MLA) | BF16 | 68.6 | 8.58 GiB | 0.21× |
| DeepSeek-V3 (MLA) | FP8 | 34.3 | 4.29 GiB | 0.11× |
| DeepSeek-V3 (MLA) | NVFP4 | 21.0 | 2.62 GiB | 0.07× |

DeepSeek-V3 carries `9.5×` more total parameters than Llama-3.3-70B (`671B` MoE vs. `70.6B` dense), yet its BF16 KV footprint at 128K is **`4.66×` smaller** (`8.58 GiB` vs. `40.00 GiB`). If your fleet serves dozens of concurrent 128K coding trajectories, MLA changes cluster capacity far more than shaving one bit off model weights.

## Mapping exact VRAM context cliffs and multi-slot limits

Single-slot math only holds for one developer running one agent loop. The moment you run two parallel worktrees or four concurrent CI review workers against one local server, KV cache scales strictly by active slot count (`N × S × KV_bytes_per_token`).

*Table 2: Stacked VRAM (`18.40 GiB` weights + `1.40 GiB` CUDA runtime + KV cache) and theoretical decode ceilings for `Qwen3-32B Q4_K_M` across context lengths and slot counts (analytic model, December 2026).*

| KV · Ctx | KV (1s) | 1-Slot | 2-Slot | 4-Slot | 4090 / 5090 (1s) |
| --- | ---: | ---: | ---: | ---: | --- |
| FP16 · 4K | 1.00 GiB | 20.80 GiB | 21.80 GiB | 23.80 GiB | 33.9 / 60.2 t/s |
| FP16 · 16K | 4.00 GiB | 23.80 GiB | 27.80 GiB | 35.80 GiB | 29.3 / 52.2 t/s |
| FP16 · 32K | 8.00 GiB | 27.80 GiB | 35.80 GiB | 51.80 GiB | 4.9* / 44.3 t/s |
| FP16 · 64K | 16.00 GiB | 35.80 GiB | 51.80 GiB | 83.80 GiB | 1.8* / 5.1* t/s |
| Q8_0 · 32K | 4.25 GiB | 24.05 GiB | 28.30 GiB | 36.80 GiB | 27.3* / 51.6 t/s |
| Q8_0 · 64K | 8.50 GiB | 28.30 GiB | 36.80 GiB | 53.80 GiB | 4.4* / 43.4 t/s |
| Q8_0 · 128K | 17.00 GiB | 36.80 GiB | 53.80 GiB | 87.80 GiB | 1.6* / 4.2* t/s |
| Q4_0 · 32K | 2.25 GiB | 22.05 GiB | 24.30 GiB | 28.80 GiB | 31.8 / 56.6 t/s |
| Q4_0 · 64K | 4.50 GiB | 24.30 GiB | 28.80 GiB | 37.80 GiB | 20.9* / 51.0 t/s |
| Q4_0 · 128K | 9.00 GiB | 28.80 GiB | 37.80 GiB | 55.80 GiB | 4.0* / 42.6 t/s |

*\*Indicates PCIe spill to host RAM (`totalGiB > GPU VRAM`), modeled with `~24 GB/s` effective PCIe 4.0 x16 transfer for the spilled portion.*

![Two-panel analytical data chart: Panel A plots Qwen3-32B Q4_K_M total VRAM across 4K, 16K, 32K, 64K, and 128K context under FP16, Q8_0, and Q4_0 KV cache against horizontal 24 GiB RTX 4090 (FP16 cliff 17.2K) and 32 GiB RTX 5090 (FP16 cliff 50.0K) ceilings; Panel B compares 128K KV-cache-only GiB across Llama-3.3-70B GQA (40.00 GiB FP16, 20.00 GiB FP8), Qwen3-32B GQA (32.00 GiB FP16, 17.00 GiB Q8_0, 9.00 GiB Q4_0), and DeepSeek-V3 MLA (8.58 GiB BF16, 4.29 GiB FP8, 2.62 GiB NVFP4)](/images/guides/llm-vram-context-cliff-chart.png)

*Figure 2: Panel A: Exact Qwen3-32B Q4_K_M context cliffs against 24 GiB and 32 GiB workstation GPUs. Panel B: 128K KV-cache memory across GQA and MLA models from `vram-kv-sizer.mjs` (December 2026).*

Watch how concurrency compresses the single-slot cliff immediately:

- **RTX 4090 (`24 GiB`, `Qwen3-32B Q4_K_M`):** Max 1-slot context before spill is **`17,203`** tokens (`FP16`), **`32,382`** (`Q8_0`), **`34,406`** (`FP8`), or **`61,166`** (`Q4_0`). Running `2` parallel slots cuts those caps in half (`16,191` tokens/slot on `Q8_0`).
- **RTX 5090 (`32 GiB`, `Qwen3-32B Q4_K_M`):** Max 1-slot context is **`49,971`** tokens (`FP16`), **`94,063`** (`Q8_0`), **`99,942`** (`FP8`), or **`177,675`** (`Q4_0`). With `2` concurrent slots on `Q8_0`, each slot holds **`47,031`** tokens without spilling.
- **H100 SXM (`80 GiB`, `3,350 GB/s`):** Running full `Qwen3-32B BF16` (`61.04 GiB` weights + `1.50 GiB` runtime = `62.54 GiB`), `FP16` KV caps 1 slot at **`71,516`** tokens, whereas `--kv-cache-dtype fp8` pushes 1 slot to **`143,032`** tokens (`4` concurrent slots at `35,758` tokens each). On `Llama-3.3-70B FP8` (`65.75 GiB` weights + `1.60 GiB` runtime = `67.35 GiB`), `FP16` KV spills at **`41,451`** tokens (`64K` fails or spills `7.35 GiB`), while `FP8` KV doubles the ceiling to **`82,903`** tokens and holds `64K` cleanly at `77.35 GiB` (`28.8 tok/s`).

One operational note from [llama.cpp Discussion #20574](https://github.com/ggml-org/llama.cpp/discussions/20574): unless unified KV sharing is configured, `llama-server --ctx-size` (`-c`) defines the **aggregate** KV buffer divided across `--parallel` (`-np`) slots. Passing `-c 65536 -np 4` gives each coding agent only `16,384` tokens, not `65,536`. Always verify the per-slot allocation printed by `llama-server` on startup.

## Why decode speed crashes when KV spills over PCIe

Autoregressive token generation (decode) at batch size 1 is **memory-bandwidth bound**, not FLOP bound. Every generated token streams the entire active weight tensor *plus* the entire active KV cache from GPU memory into the streaming multiprocessors:

```text
decode_tok_s_ceiling = (0.70 * GPU_BW_GBs) / (active_weights_GB + kv_GB)
```

Using a realistic `70%` sustained memory-bandwidth efficiency factor (converting binary `GiB` to decimal `GB` so units align with NVIDIA `GB/s` specs):

- **RTX 4090 (`1,008 GB/s` → `705.6 GB/s` effective):** At `16K` `FP16` on `Qwen3-32B Q4_K_M` (`19.76 GB` weights + `4.29 GB` KV = `24.05 GB` read per token), theoretical ceiling is **`29.3 tok/s`**.
- **RTX 5090 (`1,792 GB/s` → `1,254.4 GB/s` effective):** At `64K` `Q8_0` (`19.76 GB` weights + `9.13 GB` KV = `28.89 GB`), theoretical ceiling stays fast at **`43.4 tok/s`** (`44.3 tok/s` under `FP8` at `8.59 GB` KV).
- **The PCIe spill penalty:** The instant `FP16` KV at `64K` (`35.80 GiB`) exceeds `32.0 GiB` on an RTX 5090, `3.80 GiB` (`4.08 GB`) must stream from host DDR5 over PCIe 4.0 x16 (`~24 GB/s` effective unidirectional bandwidth, roughly `52×` slower than effective GDDR7). That `4.08 GB` slice alone adds **`170 ms`** per token (`4.08 / 24`), collapsing the RTX 5090 from **`44.3 tok/s`** down to **`5.1 tok/s`** (`-88.5%`). On an RTX 4090 spilling `3.80 GiB` at `32K` `FP16`, speed drops from **`29.3 tok/s`** (at `16K`) to **`4.9 tok/s`**.

Because KV size sits directly in the denominator of decode throughput, quantizing KV from `FP16` to `Q8_0` or `FP8` delivers a **double win** even before you hit the VRAM ceiling: at `32K` on an RTX 5090, `FP16` reads `28.35 GB/tok` (`44.3 tok/s`), whereas `Q8_0` reads `24.33 GB/tok` (`51.6 tok/s`, `+16.5%` faster decode) and `FP8` reads `24.05 GB/tok` (`52.2 tok/s`, `+17.8%`).

## Production flags for llama.cpp and vLLM (and accuracy traps)

Choosing the right KV quantization format comes down to your serving engine, GPU generation, and tolerance for subtle reasoning drift.

![Screenshot of official vLLM Quantized KV Cache documentation showing FP8 KV Cache overview, Flash Attention 3 quantized attention note, per-tensor versus per-attention-head quantization schemes, and scale calibration approaches](/images/guides/llm-vram-vllm-kv-docs-screenshot.png)

*Figure 3: Official vLLM Quantized KV Cache documentation verifying FP8 per-tensor vs. per-head scaling, Flash Attention 3 quantization, and calibration pathways (captured December 2026).*

### Exact CLI flags to start with

For local coding agents on `llama.cpp` (`llama-server`), always pair `Q8_0` KV quantization with FlashAttention (`-fa`, required for quantized Value cache support):

```sh
# RTX 5090 (32 GiB): 64K context on Qwen3-32B Q4_K_M (~28.30 GiB)
llama-server \
  -m Qwen3-32B-Q4_K_M.gguf \
  -ngl 99 \
  -c 65536 \
  -np 1 \
  -fa on \
  -ctk q8_0 \
  -ctv q8_0
```

For multi-user or cluster serving on Hopper (`H100`) and Blackwell (`B200`/`RTX 5090`) GPUs with [vLLM](https://docs.vllm.ai/en/latest/features/quantization/quantized_kvcache/), enable FP8 KV cache and prefix caching together:

```sh
# H100 (80 GiB): Llama-3.3-70B FP8 with 64K FP8 KV (~77.35 GiB)
vllm serve meta-llama/Llama-3.3-70B-Instruct \
  --quantization fp8 \
  --kv-cache-dtype fp8 \
  --max-model-len 65536 \
  --enable-prefix-caching

# Hybrid sliding-window models: keep sliding-window layers in BF16
vllm serve openai/gpt-oss-20b \
  --kv-cache-dtype fp8 \
  --kv-cache-dtype-skip-layers sliding_window
```

### Two real accuracy failure modes to verify

1. **`q4_0` tool-call and long-context drift in `llama.cpp`:** Community testing in [llama.cpp Discussion #5932](https://github.com/ggml-org/llama.cpp/discussions/5932) established that `Q8_0` KV preserves near-FP16 perplexity, whereas aggressive `Q4_0` KV introduces noticeable precision loss, especially on Value (`-ctv`) tensors and long-range retrieval. On coding agents, that manifests as malformed JSON tool arguments, dropped line numbers in diffs, or forgotten constraints from message one. If a `24 GiB` card forces you tighter than `Q8_0`, test an asymmetric configuration (`-ctk q8_0 -ctv q4_0`, or step down to a `14B–24B` model with `Q8_0` KV) before deploying `q4_0` on both K and V.
2. **Hopper Flash Attention 3 accumulation regression (now fixed in current vLLM):** In [vLLM's April 2026 FP8 KV-cache engineering audit](https://vllm.ai/blog/2026-04-22-fp8-kvcache), researchers caught a severe hardware-level bug on Hopper GPUs: at `128K` contexts, imprecise intermediate FP32 accumulation in Hopper FP8 Tensor Cores caused needle-in-a-haystack accuracy to plunge from `91%` (`BF16`) to **`13%`** (`FP8`). Upgrading to current vLLM builds containing the two-level FP32 accumulation fix (`flash-attention#104`) restored `128K` accuracy to **`89%`** while cutting per-token KV decode cost to `54%` of BF16 for `head_dim = 64/128`. Pin a vLLM version post-April 2026 and calibrate per-head scales with `llm-compressor` if your workload runs 100K+ retrieval-heavy coding traces.

## Reproduce the VRAM and cliff sizing locally

Save this zero-dependency script as `vram-kv-sizer.mjs` and run it with Node.js (`v20+`) against any model's `config.json` parameters before ordering GPUs or choosing context flags:

```js
// Usage: node vram-kv-sizer.mjs '{"layers":64,"kvHeads":8,
//   "headDim":128,"weightGiB":18.4,"runtimeGiB":1.4,
//   "vramGiB":32,"bwGBs":1792,"kvBytes":1.0625,"ctx":65536}'
const c = JSON.parse(process.argv[2]);
const GIB = 1024 ** 3;
const slots = c.slots ?? 1;
const eff = c.eff ?? 0.7;

const bpt = c.mlaDims
  ? c.layers * c.mlaDims * c.kvBytes
  : 2 * c.layers * c.kvHeads * c.headDim * c.kvBytes;

const kvGiB = (bpt * c.ctx * slots) / GIB;
const totalGiB = c.weightGiB + c.runtimeGiB + kvGiB;
const freeGiB = Math.max(0, c.vramGiB - c.weightGiB - c.runtimeGiB);
const maxCtx = Math.floor((freeGiB * GIB) / (bpt * slots));

const wGB = (c.weightGiB * GIB) / 1e9;
const kvGB = (bpt * c.ctx) / 1e9;
const spillGB = (Math.max(0, totalGiB - c.vramGiB) * GIB) / 1e9;
const onGpuGB = Math.max(0, wGB + kvGB - spillGB);
const effBw = c.bwGBs * eff;
const tokS = spillGB > 0
  ? 1 / (onGpuGB / effBw + spillGB / 24.0)
  : effBw / (wGB + kvGB);

console.log(JSON.stringify({
  kiBPerTok: +(bpt / 1024).toFixed(2),
  kvGiB: +kvGiB.toFixed(2),
  totalGiB: +totalGiB.toFixed(2),
  fits: totalGiB <= c.vramGiB,
  maxCtxBeforeSpill: maxCtx,
  estDecodeTokS: +tokS.toFixed(1),
}, null, 2));
```

Run it on our RTX 5090 `64K` case (`Q8_0`: `"kvBytes": 1.0625`) to verify:

```sh
node vram-kv-sizer.mjs '{"layers":64,"kvHeads":8,"headDim":128,
"weightGiB":18.4,"runtimeGiB":1.4,"vramGiB":32,"bwGBs":1792,
"kvBytes":1.0625,"ctx":65536}'
# -> kiBPerTok: 136, kvGiB: 8.5, totalGiB: 28.3,
#    fits: true, maxCtxBeforeSpill: 94063, estDecodeTokS: 43.4
```

To verify your actual GPU against the formula, start `llama-server` or `vLLM`, run a prompt up to `90%` of your configured context, and inspect `nvidia-smi` (or `vllm:gpu_cache_usage_perc` in Prometheus) alongside actual output `tok/s`. If observed `tok/s` sits below `50%` of `estDecodeTokS`, check first for silent CPU layer offload (`-ngl` too low), missing FlashAttention (`-fa on`), or thermal throttling.

## When KV quantization stops being the right lever

Three concrete operating regimes reverse the default advice to turn on 8-bit KV quantization:

- **Short contexts (`<= 4,096` tokens) with small batch sizes:** On `Qwen3-32B Q4_K_M` at `4K`, FP16 KV consumes `1.00 GiB` out of `20.80 GiB` (`4.8%`). Quantizing KV saves only `0.47 GiB` and raises estimated decode speed by less than `1 tok/s` (`33.9` → `34.7 tok/s` on an RTX 4090), while adding quantization error. Keep `FP16`/`BF16` KV for short-context classification or extraction endpoints.
- **Ampere (`A100`, `RTX 3090`) and Apple Silicon GPUs without native FP8 Tensor Cores:** Hopper (`H100`) and Blackwell (`B200`, `RTX 5090`) execute FP8 attention natively in hardware. On Ampere or Metal GPUs, quantized KV still cuts memory footprint, but software dequantization overhead can slow down short-prompt latency unless KV savings are actively preventing a PCIe spill or unlocking higher batch concurrency.
- **Compute-bound long-context prefill (TTFT bottleneck) and `head_dim = 256` models:** KV quantization speeds up memory-bound *decode* (ITL), not compute-bound prompt *prefill* (TTFT). As [vLLM's April 2026 audit](https://vllm.ai/blog/2026-04-22-fp8-kvcache) documented, models with large `head_dim = 256` can actually see slower prefill under FP8 two-level accumulation than BF16, and hybrid sliding-window layers lose speed when quantized. If your agent's bottleneck is 60-second prefill latency rather than VRAM capacity, prioritize prefix caching (`--enable-prefix-caching` / [prompt caching in agent loops](/guides/advanced/prompt-caching-kv-cache-agent-loops)) or [disaggregated prefill-decode routing](/guides/mlops/disaggregated-prefill-decode-kv-cache-routing) over tighter KV compression.

For the broader infrastructure decision on whether to buy GPUs at all versus calling hosted endpoints, pair this sizing math with [Self-Host vs API](/guides/mlops/self-host-vs-api-llm) and [vLLM vs Ollama](/guides/comparisons/vllm-vs-ollama).
