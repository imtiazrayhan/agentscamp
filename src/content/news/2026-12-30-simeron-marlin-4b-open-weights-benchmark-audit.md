---
title: "Simeron Open-Weights Marlin-4B/9B: Auditing the 2.6 GB Benchmark Claims"
description: "Simeron's Apache-2.0 Marlin-4B and 9B weights cut reasoning tokens sharply, but raw logs expose a BF16-vs-Q4_K_M gap and a 12-point lag behind Gemma 4 12B."
kind: "update"
category: "open-source"
date: "2026-12-30"
author: "Imtiaz Rayhan"
topics:
  - "mlops-ai-infra"
  - "llm-evals"
  - "data-ml"
audience:
  - "ai-engineers"
  - "developers"
tags:
  - "marlin"
  - "open-weights"
  - "qwen3-5"
  - "local-llm"
  - "quantization"
  - "benchmarks"
summary: "Simeron Technologies published open weights for Marlin-4B, Marlin-9B (Apache-2.0), and Marlin-4B-Dory (OpenMDW-1.1) alongside its marlin-kv PyTorch library (arXiv:2612.39723) on December 29, 2026. Auditing the raw JSON eval logs shows Marlin's core gain is bounded-token compression, not outperforming Gemma 4 12B or matching BF16 GPQA at 4-bit."
keyTakeaways:
  - "Simeron released three Hugging Face checkpoints on December 29, 2026—Marlin-4B and Marlin-9B (Apache-2.0, trained on standard Qwen3.5 backbones) plus Marlin-4B-Dory (OpenMDW-1.1, pure zero-teacher self-distillation on looped NVIDIA Dory 2.0-4B)."
  - "After late-December benchmark updates to simeronAI/marlin, Marlin-4B (66.0% 6-exam BF16 avg) beats older Gemma 3 12B and Mistral Small 3.2 24B and matches Devstral Small 2 24B (65.1%), but trails Gemma 4 12B on every exam (78.0% vs. 66.0%)."
  - "Raw eval logs show a precision split behind the viral 2.6 GB / 115 tok/s headline: 66.0% is BF16 on H100 (k=8, B=512; 64.8% in drop-in k=1), whereas the 2.55 GiB Q4_K_M M4 Max slice scores 43.3% (13/30) on GPQA vs. 54.0% BF16 at 91.6–97.1 end-to-end tok/s."
  - "Inspecting stock_gpqa4096_4b.json confirms base Qwen3.5-4B uncapped freeform still scores 56.1% on GPQA (above Marlin-4B's 54.0%), but emits 2,528.7 visible tokens with a 37.9% truncation rate—versus Marlin-4B's 5.0 visible tokens and 476.2 hidden slots."
  - "Local deployment requires llama.cpp >= 1.2.0 (build 13368+) for Qwen3.5 GGUFs, switching LM Studio speculative decoding from MTP to Off, and NVIDIA nemo_automodel (not Ollama) for Marlin-4B-Dory."
sources:
  - title: "simeronAI/marlin Repository and Raw Evaluation Logs"
    url: "https://github.com/simeronAI/marlin"
    publisher: "Simeron Technologies (GitHub)"
  - title: "Marlin: Recurrent KV Memory for Looped Language Models (arXiv:2612.39723)"
    url: "https://arxiv.org/abs/2612.39723"
    publisher: "arXiv"
  - title: "SimeronAI/Marlin-4B Model Card and Weights"
    url: "https://huggingface.co/SimeronAI/Marlin-4B"
    publisher: "Simeron Technologies (Hugging Face)"
  - title: "SimeronAI/Marlin-9B Model Card and Weights"
    url: "https://huggingface.co/SimeronAI/Marlin-9B"
    publisher: "Simeron Technologies (Hugging Face)"
  - title: "SimeronAI/Marlin-4B-Dory Model Card and Weights"
    url: "https://huggingface.co/SimeronAI/Marlin-4B-Dory"
    publisher: "Simeron Technologies (Hugging Face)"
related:
  - "tool:ollama"
  - "tool:llama-cpp"
  - "tool:vllm"
  - "guide:best-local-llm-tools-2026"
  - "guide:llm-vram-kv-cache-quantization-sizing"
  - "guide:reasoning-effort-test-time-compute-budgeting"
  - "news:2026-12-24-zai-glm-5-4-open-weights-loop-transformer"
faq:
  - q: "Does Marlin-4B beat Gemma 4 12B on coding and math benchmarks?"
    a: "No. Simeron's December 29 benchmark update to simeronAI/marlin shows Gemma 4 12B beating Marlin-4B across all six exams (78.0% vs. 66.0% average, including 63.6% vs. 54.0% on GPQA Diamond and 87.4% vs. 71.8% on MATH-500). Marlin-4B outperformed the older Gemma 3 12B and Mistral Small 3.2 24B baselines."
  - q: "Are the 66.0% six-exam accuracy scores measured on the 2.6 GB Q4_K_M GGUF?"
    a: "No. All full six-exam tables in the Marlin repository are BF16 evaluations on H100 (66.0% at k=8, B=512 and 64.8% in standard k=1 drop-in decoding). In eval_results/bench_4b_m4max_consumer.json, the 2.55 GiB Q4_K_M build on Apple M4 Max scored 43.3% (13/30) on a 30-item GPQA slice, 70.0% (21/30) on MATH-500, and 93.3% (28/30) on HumanEval."
  - q: "Are Marlin-4B and Marlin-9B looped transformers like GLM-5.4 or NVIDIA Dory?"
    a: "No. Inspecting config.json confirms Marlin-4B and Marlin-9B are standard Qwen3_5ForCausalLM fine-tunes that run drop-in in Ollama, llama.cpp, and vLLM with a 512-token hidden reasoning cap. Only Marlin-4B-Dory trains on a looped backbone (NVIDIA Dory 2.0-4B)."
---

Simeron Technologies published the `marlin-kv` PyTorch library and three [open-weights](/glossary/open-weights) checkpoints—**Marlin-4B**, **Marlin-9B**, and **Marlin-4B-Dory**—on Hugging Face on December 29, 2026 alongside [arXiv:2612.39723](https://arxiv.org/abs/2612.39723) (*Marlin: Recurrent KV Memory for Looped Language Models*). After viral headlines touted a *"2.6 GB model beating Mistral 24B and Gemma 12B at 115T/s,"* the authors pushed updated benchmarks and precision notes on December 29–30. Inspecting `config.json`, `Modelfile`, and raw `eval_results/` logs separates genuine token compression from headline conflation.

## Three checkpoints, two architectures, and two licenses

Marlin's paper adds zero architectural parameters to looped models, projecting intermediate states onto top-`k` input embeddings with RMS matching and writing them after `BOS` (lifting unseen two-hop accuracy above 98% across Ouro, Huginn, and NVIDIA Dory 1.0-4B). The released checkpoints split across architectures and licenses:

| Checkpoint | Base Architecture | 4-Bit Size | License | Runtime |
| --- | --- | ---: | --- | --- |
| [`Marlin-4B`](https://huggingface.co/SimeronAI/Marlin-4B) | `Qwen3_5ForCausalLM` (256K) | 2.55 GiB (`Q4_K_M`) | Apache-2.0 | Ollama, llama.cpp, vLLM |
| [`Marlin-9B`](https://huggingface.co/SimeronAI/Marlin-9B) | `Qwen3_5ForCausalLM` | 5.3 GB (`Q4_K_M`) | Apache-2.0 | Ollama, llama.cpp, vLLM |
| [`Marlin-4B-Dory`](https://huggingface.co/SimeronAI/Marlin-4B-Dory) | Looped `NVIDIA Dory 2.0-4B` | ~2.5 GB (est.) | OpenMDW-1.1 | NVIDIA `nemo_automodel` |

`Marlin-4B/config.json` confirms a standard 32-layer `Qwen3_5ForCausalLM` fine-tune rather than a looped backbone like [Z.ai GLM-5.4](/news/2026-12-24-zai-glm-5-4-open-weights-loop-transformer). Only `Marlin-4B-Dory` uses a looped architecture—via pure zero-teacher self-distillation lifting fast `K=2` MATH-500 from `21.4%` to `70.0%` and 6-exam mean from `51.8%` to `61.1%`—while inheriting NVIDIA's `OpenMDW-1.1` license.

## Separating BF16 H100 scores from Q4_K_M laptop numbers

Simeron's December 30 clarifications confirm the viral metrics come from two distinct builds:

- **Six-exam accuracy is BF16 on H100:** `Marlin-4B`'s `66.0%` average (`54.0%` GPQA Diamond, `71.8%` MATH-500, `86.6%` HumanEval, `77.8%` MBPP, `78.4%` IFEval, `27.4%` LiveCodeBench v6) runs BF16 with `k=8` soft decoding and a `B=512` cap; drop-in `k=1` BF16 scores `64.8%` (`53.0%` GPQA, `84.2%` HumanEval, `24.6%` LCB v6). In `eval_marlin_9b_397b_step75.json`, `Marlin-9B` inverts that split: standard `k=1` (`62.1%` GPQA, `90.8%` HumanEval per card / `0.9085` raw, `82.5%` MBPP) beats `k=8` (`56.1%` GPQA, `87.2%` HumanEval).
- **Footprint and 114.9 tok/s are `Q4_K_M` on Apple M4 Max:** `bench_4b_m4max_consumer.json` logs `114.9 tok/s` (`tg256` `llama-bench`) on a 48 GB M4 Max (`2.55 GiB` / `2.74 GB`), but end-to-end throughput sits at **`91.6–97.1 tok/s`**. On 30-item `Q4_K_M` slices, HumanEval holds (`93.3%`, `28/30`) and MATH-500 stays close (`70.0%`, `21/30`), whereas GPQA Diamond drops 10.7 points to **`43.3%` (`13/30`)** under 4-bit [quantization](/glossary/quantization).

## Where Marlin actually beats stock Qwen3.5—and where Gemma 4 wins

| Model (BF16, Zero-Shot Greedy) | GPQA | MATH-500 | HumanEval | LCB v6 | 6-Exam Avg | 4-Bit Size / Est. Decode |
| --- | ---: | ---: | ---: | ---: | ---: | --- |
| `Marlin-4B` (`k=8, B=512`) | 54.0 | 71.8 | 86.6 | 27.4 | **66.0** | **2.6 GB / 11.2 s** |
| `Devstral Small 2 24B` | 52.5 | 71.0 | 84.8 | 29.7 | 65.1 | 14.3 GB / 85.4 s |
| `Ministral 3 14B` | 52.5 | 69.4 | 82.3 | 27.4 | 62.7 | 8.7 GB / 58.2 s |
| `Qwen3.5-9B` (base) | 49.5 | 78.4 | 88.4 | 32.6 | 68.8 | 5.3 GB / 40.8 s |
| `Gemma 4 E4B` (8B total) | 44.4 | 78.0 | 91.5 | 34.9 | 69.2 | 5.3 GB / 43.1 s |
| `Gemma 4 12B` | **63.6** | **87.4** | **98.2** | **43.4** | **78.0** | 7.5 GB / 45.8 s |

`Marlin-4B` outperformed older `Gemma 3 12B` and `Mistral Small 3.2 24B` and matches `Devstral Small 2 24B` at 5.5× smaller disk footprint, but **trails `Gemma 4 12B` by 7 to 16 points on every exam**. Meanwhile, `stock_gpqa4096_4b.json` shows uncapped `Qwen3.5-4B` (`max_tokens=4096`) scores `56.1%` on GPQA—above `Marlin-4B`'s `54.0%`—at the cost of `2,528.7` visible tokens and a `37.9%` truncation rate. Force base `Qwen3.5-4B` into concise replies (`6.0` tokens) or a `B=256` cap and GPQA collapses to `42.9%` and `41.4%`, while `Marlin-4B` keeps `54.0%` in `5.0` visible tokens (`476.2` hidden `<think>` tokens).

## Runtime prerequisites and local deployment caveats

The deployment call splits cleanly on memory and latency ceilings covered in our [VRAM and quantization sizing](/guides/mlops/llm-vram-kv-cache-quantization-sizing) and [test-time compute budgeting](/guides/advanced/reasoning-effort-test-time-compute-budgeting) guides. Under a strict sub-4 GB memory cap where fast, terse replies beat raw accuracy, `Marlin-4B` is a strong Apache-2.0 pick—and `Marlin-9B` delivers drop-in `k=1` compression at 5.3 GB—provided you upgrade [`llama.cpp`](/tools/llama-cpp) to `>= 1.2.0` (`b13368+` for fused `ssm_beta_alpha` tensors), use the bundled [Ollama](/tools/ollama) `Modelfile` (`--hidethinking`, `temperature 0.0`), and switch LM Studio speculative decoding from `MTP` to `Off` to prevent `llama-server` startup crashes. Whenever you have 8 GB+ of memory headroom and prioritize coding or science accuracy over decode latency, `Gemma 4 12B` stays clearly ahead—and `Marlin-4B`'s 4-bit GPQA drop makes prompt-level quantization checks essential before production rollout.
