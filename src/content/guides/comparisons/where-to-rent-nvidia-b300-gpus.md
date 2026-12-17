---
title: "Where to Rent NVIDIA B300 GPUs in 2026: Cloud Providers, Pricing & Availability"
seoTitle: "Where to Rent NVIDIA B300 GPUs (2026): Pricing & Cloud Guide"
description: "Neutral 2026 comparison of 14 cloud providers renting NVIDIA HGX B300 and GB300 NVL72 GPUs — pricing, availability, specs, and serverless vs. cluster options."
seoDescription: "Compare 14 clouds renting NVIDIA B300 and GB300 NVL72 GPUs in 2026: on-demand, serverless, spot, and reserved pricing across Modal, fal, OCI, AWS & more."
author: "Imtiaz Rayhan"
date: "2026-12-13"
updated: "2026-12-17"
reviewed: "2026-12-13"
color: "green"
depth: cornerstone
topics: ["mlops-ai-infra", "devops-infra"]
audience: ["ai-engineers", "devops", "developers"]
tags: ["nvidia-b300", "gb300", "blackwell-ultra", "gpu-cloud", "inference", "comparison", "fal"]
featured: false
keywords: ["where to rent nvidia b300", "nvidia b300 cloud pricing", "rent gb300 nvl72", "hgx b300 providers 2026", "b300 vs b200 inference", "fal b300 serverless", "modal b300", "oci b300"]
summary: "As of December 2026, published NVIDIA B300 on-demand and serverless rates span $6.64 to $18.80/GPU-hr across 12 clouds (including fal at $12.99/GPU-hr list, or as low as $5.99/GPU-hr via sales reservations). Together AI ($15.79), Verda ($15.93), and OCI ($18.00) publish transparent GB300 NVL72 rates."
keyTakeaways:
  - "Published B300 on-demand and serverless pricing ranges from $6.64/GPU-hr (Prime Intellect, promo through Dec 22) and $8.99/GPU-hr (Modal serverless, plus CPU/RAM) up to $15.00–$18.80/GPU-hr on OCI, AWS Capacity Blocks, and CoreWeave as of December 2026."
  - "Only rent B300 over B200 when you need its extra ~263–279 GB usable HBM3e, 1.5x dense NVFP4 compute, 2x softmax attention throughput, or 800 Gb/s ConnectX-8 networking — FP8, BF16, and HBM3e bandwidth (8 TB/s) are unchanged, while INT8 drops 24x and FP64 drops roughly 30x."
  - "Separate HGX B300 (standard x86_64 host, 1x–8x GPU allocations, 2.1 TB node HBM3e) from GB300 NVL72 (Arm64 Grace CPUs, 4-GPU trays up to 72-GPU 20 TB HBM3e liquid-cooled NVLink 5 racks) before shortlisting providers."
  - "For serverless B300 workloads as of December 2026, Modal ($8.99/GPU-hr + CPU/RAM) and RunPod ($13.99/GPU-hr serverless; $9.29 Pods) are self-serve GA, while fal lists $12.99/GPU-hr per-second serverless with committed reservations as low as $5.99/GPU-hr set up through fal's team."
  - "Most providers gate GB300 NVL72 behind custom quotes, but Together AI Dedicated Inference ($15.79/GPU-hr), Verda ($15.93/GPU-hr on-demand / $7.964 spot from a 4-GPU tray), OCI ($18.00/GPU-hr bare metal), and CoreWeave Spot ($7.69/GPU-hr) publish public rates as of December 2026."
  - "Plan for software upgrades before moving containers: B300 SXM deployments require CUDA 13.1+ and NVIDIA Driver 590+ (Open), and GB300 NVL72 requires linux/arm64 images and Arm-compiled wheels."
faq:
  - q: "What is the cheapest way to rent an NVIDIA B300 GPU in December 2026?"
    a: "For public no-contract on-demand rates as of December 2026, Prime Intellect lists $6.64/GPU-hr (noting a promotional window through December 22), Modal lists $8.99/GPU-hr serverless (with CPU and RAM billed separately), RunPod lists $9.29/GPU-hr on Secure Cloud Pods, and Nebius lists $9.50/GPU-hr. For preemptible or spot workloads, Nebius dynamic spot starts from $0.99/GPU-hr, CoreWeave HGX B300 spot is $5.40/GPU-hr, and Together AI preemptible is $5.75/GPU-hr. For committed serverless reservations, fal advertises committed rates as low as $5.99/GPU-hr via sales contract."
  - q: "How much usable VRAM does a rented NVIDIA B300 actually expose?"
    a: "NVIDIA markets Blackwell Ultra at up to 288 GB of HBM3e per GPU (eight 12-Hi stacks), with actual available capacity varying by SKU. Live cloud deployments as of December 2026 expose roughly 260–270 GB usable per GPU on 8-GPU HGX B300 nodes (for example, 263 GB on OCI BM.GPU.B300.8, 268 GB on AWS p6-b300.48xlarge and Verda, and 270 GB on Nebius and CoreWeave) and 278–279 GB usable per GPU on GB300 NVL72 racks."
  - q: "When is renting a B300 actually worth paying more than a B200?"
    a: "Choose B300 over B200 when your model weights plus long-context KV cache exceed B200's ~180–192 GB HBM3e envelope (for instance, serving 671B-class MoE models at high concurrency), when your inference engine uses NVFP4 (1.5x dense throughput over B200), when long reasoning sequences bottleneck on softmax attention (2x SFU throughput), or when multi-node training is network-bound (800 Gb/s ConnectX-8 vs. 400 Gb/s ConnectX-7). If your workload fits in 180 GB and runs in FP8 or BF16, B200 delivers identical 8 TB/s memory bandwidth and identical FP8/BF16 Tensor Core FLOPS at lower hourly cost."
  - q: "Does fal offer self-serve NVIDIA B300 GPUs or reservations?"
    a: "As of December 2026, fal publishes B300 serverless pricing at $12.99/GPU-hr ($0.003608/s) list and as low as $5.99/GPU-hr ($0.001664/s) on committed reservations, with per-second billing and support for vLLM, SGLang, and custom Docker containers. However, B300 is not yet listed as a self-serve machine type in fal's machine-types docs (which currently top out at GPU-B200) — single B300 GPUs or 8-GPU nodes are provisioned with fal's team via enterprise onboarding."
  - q: "Which major hyperscalers publish public pricing for NVIDIA B300 or GB300?"
    a: "As of December 2026, Oracle Cloud Infrastructure (OCI) is the only Big-4 hyperscaler with transparent Pay-As-You-Go list prices for both form factors: $15.00/GPU-hr ($120/node-hr) for BM.GPU.B300.8 and $18.00/GPU-hr ($72/node-hr) for BM.GPU.GB300.4. AWS publishes EC2 Capacity Blocks pricing for p6-b300.48xlarge at $129.168/instance-hr ($16.146/GPU-hr) across 9 standard regions ($134.55/hr in GovCloud), while AWS P6e-GB300, Microsoft Azure ND GB300 v6, and Google Cloud A4X Max are custom-quote reservations."
sources:
  - title: "Reserve NVIDIA B300 GPUs on fal Serverless"
    url: "https://fal.ai/learn/serverless/reserve-nvidia-b300"
    publisher: "fal"
  - title: "fal Serverless Overview"
    url: "https://fal.ai/serverless"
    publisher: "fal"
  - title: "B200 vs. B300 for Inference on fal Serverless"
    url: "https://fal.ai/learn/serverless/b200-vs-b300-for-inference"
    publisher: "fal"
  - title: "NVIDIA HGX Platform Specifications"
    url: "https://www.nvidia.com/en-us/data-center/hgx/"
    publisher: "NVIDIA"
  - title: "NVIDIA GB300 NVL72"
    url: "https://www.nvidia.com/en-us/data-center/gb300-nvl72/"
    publisher: "NVIDIA"
  - title: "Inside NVIDIA Blackwell Ultra"
    url: "https://developer.nvidia.com/blog/inside-nvidia-blackwell-ultra-the-chip-powering-the-ai-factory-era/"
    publisher: "NVIDIA Developer Blog"
  - title: "Modal Pricing"
    url: "https://modal.com/pricing"
    publisher: "Modal"
  - title: "RunPod Pricing"
    url: "https://www.runpod.io/pricing"
    publisher: "RunPod"
  - title: "Prime Intellect Compute"
    url: "https://www.primeintellect.ai/compute"
    publisher: "Prime Intellect"
  - title: "Nebius AI Cloud Pricing"
    url: "https://nebius.com/prices"
    publisher: "Nebius"
  - title: "Crusoe Cloud Pricing"
    url: "https://www.crusoe.ai/cloud/pricing"
    publisher: "Crusoe"
  - title: "Hyperstack GPU Pricing"
    url: "https://www.hyperstack.cloud/gpu-pricing"
    publisher: "Hyperstack"
  - title: "Together AI Pricing"
    url: "https://www.together.ai/pricing"
    publisher: "Together AI"
  - title: "Verda GPU Pricing"
    url: "https://verda.com/pricing"
    publisher: "Verda"
  - title: "CoreWeave Pricing"
    url: "https://www.coreweave.com/pricing"
    publisher: "CoreWeave"
  - title: "Oracle Cloud Infrastructure Price List"
    url: "https://www.oracle.com/cloud/price-list/#pricing-compute"
    publisher: "Oracle"
  - title: "Amazon EC2 Capacity Blocks for ML Pricing"
    url: "https://aws.amazon.com/ec2/capacityblocks/pricing/"
    publisher: "AWS"
  - title: "Azure ND GB300 v6 Series"
    url: "https://learn.microsoft.com/en-us/azure/virtual-machines/sizes/gpu-accelerated/nd-gb300-v6-series"
    publisher: "Microsoft Azure"
  - title: "Google Cloud Accelerator-Optimized Machine Family (A4X Max)"
    url: "https://docs.cloud.google.com/compute/docs/accelerator-optimized-machines"
    publisher: "Google Cloud"
related: ["guide:best-llm-inference-providers-2026", "guide:self-host-vs-api-llm", "guide:deploying-llms-to-production", "guide:disaggregated-prefill-decode-kv-cache-routing", "tool:fal", "tool:modal", "tool:together-ai", "glossary:inference"]
---

By December 2026, **NVIDIA Blackwell Ultra** — sold in clouds as **HGX B300** (8-GPU x86 nodes) and **GB300 NVL72** (liquid-cooled 72-GPU Grace Blackwell racks) — has moved from waitlist-only allocations into broad availability across serverless platforms, specialized neoclouds, and all four major hyperscalers.

Pricing and procurement friction still vary wildly. Every provider in this comparison was audited directly against live vendor pricing pages, technical docs, and official cloud pricing APIs in **December 2026**. Providers whose public pages lacked verifiable B300 or GB300 SKUs (or blocked direct verification) were left out of the table rather than filled in from third-party aggregators.

## Before you rent: B300 vs. B200 and HGX B300 vs. GB300 NVL72

Renting a B300 without checking its silicon trade-offs is an easy way to overpay by 20% to 60%. According to NVIDIA's official [HGX specifications](https://www.nvidia.com/en-us/data-center/hgx/), [GB300 NVL72 specs](https://www.nvidia.com/en-us/data-center/gb300-nvl72/), and the [NVIDIA Blackwell Ultra architecture deep dive](https://developer.nvidia.com/blog/inside-nvidia-blackwell-ultra-the-chip-powering-the-ai-factory-era/), Blackwell Ultra makes very specific bets:

| Specification | HGX B200 (8-GPU node) | HGX B300 / DGX B300 (8-GPU node) | GB300 NVL72 (72-GPU rack) |
| --- | --- | --- | --- |
| **Host architecture** | 8× B200 SXM + dual x86 CPUs | 8× B300 SXM + dual x86 CPUs (e.g., Xeon 6776P) | 72× B300 + 36× Arm Neoverse V2 Grace CPUs (18 × 4-GPU trays) |
| **Usable GPU memory** | 1.4 TB (~180 GB/GPU; 192 GB nominal) | **2.1 TB** (~260–270 GB/GPU; 288 GB nominal 12-Hi HBM3e) | **20 TB HBM3e** (~278–279 GB/GPU) + **17 TB LPDDR5X** |
| **HBM3e bandwidth** | 8 TB/s per GPU (64 TB/s node) | **8 TB/s per GPU** (unchanged; clouds report 7.7–8.0 TB/s) | Up to 576 TB/s aggregate HBM3e (8 TB/s/GPU) |
| **FP4 Tensor Core (sparse \| dense)** | 144 \| 72 PFLOPS (9 dense/GPU) | **144 \| 108 PFLOPS** (**13.5 dense/GPU** — 1.5× B200) | **1,440 \| 1,080 PFLOPS** (**15 dense/GPU**) |
| **FP8 / BF16 / FP16 Tensor Core** | 72\|36 FP8; 36\|18 BF16 (node) | **Unchanged** (4.5 FP8 / 2.25 BF16 dense per GPU) | 720\|360 FP8; 360\|180 BF16 (rack) |
| **Attention acceleration** | 1× baseline | **2×** (doubled softmax SFU throughput) | **2×** |
| **INT8 (sparse) / FP64** | 72 POPS / 296 TFLOPS (node) | **3 POPS (24× lower)** / **10 TFLOPS (~30× lower)** | 24 POPS / 100 TFLOPS (rack) |
| **NVLink scale-up domain** | 8 GPUs (14.4 TB/s aggregate) | 8 GPUs (14.4 TB/s aggregate) | **72 GPUs (130 TB/s all-to-all NVLink 5)** |
| **Scale-out networking** | 0.8 TB/s (8× 400 Gb/s ConnectX-7) | **1.6 TB/s (8× 800 Gb/s ConnectX-8)** | 800 Gb/s ConnectX-8 per GPU |

Four technical details directly affect your cloud bill and deployment plan:

1. **B300 is not faster than B200 at FP8 or BF16.** Memory bandwidth (`8 TB/s`) and FP8/BF16 Tensor Core FLOPS are identical. If your weights plus peak KV cache fit inside 180–192 GB and you are not serving NVFP4, B200 is usually cheaper per token. B300 earns its premium when models or long-context KV caches spill past 192 GB (such as 671B-parameter MoE models or multi-model video pipelines), when your stack runs **NVFP4**, when long reasoning sequences hit softmax bottlenecks, or when multi-node jobs need **800 Gb/s ConnectX-8** scale-out.
2. **Avoid B300 for legacy INT8 and FP64 HPC.** NVIDIA traded INT8 (down 24×) and FP64 Tensor Core silicon (down ~30×) to pack 1.5× dense FP4 and 2× attention SFUs. Stay on B200, H200, or H100 for scientific FP64 or legacy INT8 quantization.
3. **Nominal 288 GB means ~260–279 GB usable in practice.** Live cloud SKUs expose 260–270 GB per GPU on HGX B300 nodes (for example, 263 GB on OCI, 268 GB on AWS and Verda, and 270 GB on Nebius and CoreWeave) and 278–279 GB per GPU on GB300 NVL72 trays.
4. **Software and host architecture matter.** B300 SXM requires **CUDA 13.1+ and NVIDIA Driver 590+ (Open)**, so older CUDA 12 containers will fail until rebuilt. And while **HGX B300** runs on standard `x86_64` hosts (1× to 8× GPU allocations), **GB300 NVL72** runs on **Arm64 Grace CPUs**, requiring `linux/arm64` images and Arm-compiled wheels for vLLM, SGLang, and Triton (see our [disaggregated prefill/decode guide](/guides/mlops/disaggregated-prefill-decode-kv-cache-routing) for why 72-GPU NVLink domains matter for wide expert parallelism).

## Master comparison: verified NVIDIA B300 & GB300 cloud providers (December 2026)

| Provider | Form factor(s) | Availability (Dec 2026) | Published on-demand / list price | Spot / reserved price | Billing & min commitment | Interconnect | Deployment model |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **Prime Intellect** | B300 (1× or clusters) | On-Demand GA (self-serve) | **$6.64/GPU-hr** *(promo through Dec 22)* | Custom reserved clusters | Hourly; no contract | NVLink 5 + InfiniBand | Single GPUs, Slurm/K8s clusters |
| **[Modal](/tools/modal)** | Serverless B300 (`B300` to `B300:8`) | Serverless GA (self-serve) | **$8.99/GPU-hr** (`$0.002497/s`) *(+ CPU/RAM)* | Custom enterprise commits | Per-second; zero min | Same-host NVLink 5 | Serverless Python / custom containers |
| **RunPod** | Secure Pods (1×–8×), Clusters (≤64), Serverless | Pods, Clusters, Serverless GA | Pods **$9.29** · Clusters **$11.15** · Serverless **$13.99**/GPU-hr | Reserved (1–12+ mo): quote | Per-second (Pods/Serverless); no min | NVLink 5 + 1.6–3.2 Tbps IB/RoCE | Docker Pods, Serverless, Instant Clusters |
| **Nebius** | HGX B300 (`1×`/`8×`, 270 GB); GB300 NVL72 | HGX GA (`uk-south1`, `eu-west2`, `us-north1`); GB300 sales | HGX **$9.50/GPU-hr** · GB300 quote | HGX Spot **from $0.99/GPU-hr** *(dynamic)* | PAYG ($25 min first payment) | NVLink 5 + 8× 800 Gbps CX-8 IB | VMs, Managed K8s, Slurm, Token Factory |
| **Crusoe** | HGX B300 (2.1 TB); GB300 NVL72 | HGX Instances GA; GB300 & Managed sales | HGX **$9.90/GPU-hr** · GB300 quote | Reserved: custom quote | Hourly/per-second; no min | NVLink 5 + 800 Gb/s CX-8 | GPU VMs, Managed K8s, Slurm |
| **Hyperstack** | HGX B300 (8× node); GB300 NVL72 | HGX GA; GB300 console reservation | HGX **$10.00/GPU-hr** · GB300 quote | Reserved: custom quote *(free egress)* | **Per-minute**; no min (hibernation) | NVLink 5 + 800 Gb/s CX-8 IB/Spectrum-X | Cloud VMs, On-Demand K8s, Private Clusters |
| **[Together AI](/tools/together-ai)** | HGX B300 & GB300 NVL72 (Clusters & Dedicated) | HGX Clusters & Dedicated GA; GB300 Dedicated GA | HGX **$11.49/GPU-hr** · GB300 Dedicated **$15.79/GPU-hr** · GB300 Clusters quote | HGX Preempt **$5.75** · 3–30d **$10.59** · 31–90d **$9.89**/hr | Hourly / 3–90d self-serve (8–4,000+ GPUs) | NVLink 5 + InfiniBand | Managed K8s, Slurm-on-K8s, Dedicated Inference |
| **[fal](/tools/fal)** | Serverless B300 (1× or 8×, ~260 GB usable) | Serverless & Reserved via sales setup | **$12.99/GPU-hr** (`$0.003608/s`) | Reserved: **as low as $5.99/GPU-hr** (`$0.001664/s`) | Per-second; custom contract for reserved | NVLink 5 (multi-GPU node); US/EU | Serverless Python/Docker/vLLM/SGLang + Reserved + Burst |
| **Verda** | B300 SXM6 (1×–144×, CC, Serverless); GB300 NVL72 | Full-stack GA (Nordic EU) | B300 **$13.85** · CC **$14.13** · Srvl **$15.24** · GB300 **$15.93**/hr | Spot: B300 **$6.925** · GB300 **$7.964**/hr; 2%–8% reserved | PAYG; no min (from 1× GPU or 4-GPU tray) | NVLink 5 + InfiniBand | VMs, Confidential VMs, Instant Clusters, Serverless |
| **OCI (Oracle)** | `BM.GPU.B300.8` (263 GB); `BM.GPU.GB300.4` (279 GB) | Bare-Metal GA (published PAYG) | B300 **$15.00/GPU-hr** (`$120/hr`) · GB300 **$18.00/GPU-hr** (`$72/hr`) | Universal Credits / enterprise commits | PAYG full bare-metal node (8× or 4×) | NVLink 5 + 8×/4× 800 Gbps RDMA | Bare-metal Linux, OKE, OCI Supercluster |
| **AWS** | `p6-b300.48xlarge` (8×); `P6e-GB300` (72×) | P6-B300 GA via Capacity Blocks (10 regions); P6e sales | P6-B300 **$16.146/GPU-hr** (`$129.168/hr`; GovCloud `$134.55/hr`) | Savings Plans / enterprise reservations | Full 8-GPU Capacity Block (1–182 days) | NVLink 5 + 6.4 Tbps EFAv4 | EC2 Nitro, EKS, SageMaker HyperPod, PCS |
| **CoreWeave** | HGX B300 (8×, 270 GB); GB300 NVL72 (4×, 279 GB) | HGX OD & Spot GA; GB300 Spot public, OD sales | HGX **$18.80/GPU-hr** (`$150.40/node-hr`) · GB300 quote | Spot: HGX **$5.40/GPU-hr** · GB300 **$7.69/GPU-hr** | Node-level hourly OD/spot; enterprise clusters | NVLink 5 + 800 Gb/s Quantum-X800 IB | Bare-metal CKS, Slurm (SUNK), Dedicated Inference |
| **Microsoft Azure** | `ND GB300 v6` (4× B300 + 2× Grace VM; 18/rack) | Enterprise GA / reservation only | Custom / quote only | Custom / quote only | Enterprise quota & capacity reservation | NVLink 5 + 4× 800 Gbps Quantum-X800 IB | Azure VMs (Arm64), AKS, CycleCloud |
| **Google Cloud** | `A4X Max` (`a4x-maxgpu-4g-metal`, 4× B300 bare metal) | Reservation-only GA (no CE SLA) | Custom / quote only | Future Reservations & CUDs (quote) | Capacity reservation required (4× / 72×) | NVLink 5 + 3,200 Gbps RoCE (CX-8) | Bare-metal Linux (IDPF), GKE, AI Hypercomputer |

## Serverless and developer-first B300 clouds

If your [inference](/glossary/inference) traffic is bursty — or if you do not want to manage Kubernetes nodes and CUDA drivers yourself — serverless GPU platforms bill by the second and scale to zero.

### Modal: fastest self-serve serverless B300

[Modal](https://modal.com/pricing) (see our [Modal tool profile](/tools/modal)) offers the lowest-friction self-serve serverless B300 experience as of December 2026. Request `@app.function(gpu="B300")` up to `gpu="B300:8"` (2,304 GB VRAM on a single physical NVLink 5 host) with zero minimum commitment and per-second billing at **$8.99/GPU-hr** (`$0.002497/sec`).

**Watch two details:** Modal bills container CPU (`$0.0000131/physical core/s`) and RAM (`$0.00000222/GiB/s`) separately on top of the GPU rate, and [Modal's GPU docs](https://modal.com/docs/guide/gpu) note that containers requesting more than 2 GPUs can face longer scheduling waits and require **CUDA 13.1+**.

### fal: serverless B300 with the lowest committed reservation floor

[fal](/tools/fal) publishes B300 pricing on [fal Serverless](https://fal.ai/serverless) and its [NVIDIA B300 reservation page](https://fal.ai/learn/serverless/reserve-nvidia-b300) at **$12.99/GPU-hr** (`$0.003608/s`) list and **as low as $5.99/GPU-hr** (`$0.001664/s`) on committed reservations as of December 2026 (~260 GB usable HBM3e per GPU). Billing runs per second across `SETUP`, `IDLE`/`keep_alive` (default 60s), `RUNNING`, `DRAINING`, and `TERMINATING` states, while `PENDING` hardware waits, `DOCKER_PULL` image pulls, and HTTP 5xx server errors are **not billed**.

Where fal stands out is its **Reserved Baseline + Burst** production model: teams lock in dedicated 24/7 warm runners (zero cold starts, tenant-isolated) near the committed floor and spill traffic spikes into per-second autoscaling runners over HTTP, WebSockets, or WebRTC. It officially supports wrapping **vLLM** or **SGLang** inside `fal.App`, running official vLLM/SGLang images in **Direct Server Mode**, custom Dockerfiles from private registries, and multi-GPU `fal.distributed` workers.

**Honest availability caveats:** Check [fal's B200 vs. B300 inference note](https://fal.ai/learn/serverless/b200-vs-b300-for-inference) before planning a quick test — as of December 2026, fal Serverless requires account-level approval, B300 is **not yet a self-serve `machine_type`** in fal's deployment docs (which currently stop at `GPU-B200`), and `fal Compute` SSH VMs remain H100-only. Single B300 GPUs or 8-GPU nodes are set up via `fal.ai/enterprise` with custom reservation terms. At list price (`$12.99` vs. `$7.99` for B200), B200 wins unless your model or KV cache needs >192 GB; at committed floor rates (`$5.99` vs. `$5.49`), B300 is only 9% more than B200 for 50% more memory.

### RunPod: flexible Pods, Instant Clusters, and Serverless under one roof

[RunPod](https://www.runpod.io/pricing) (updated December 2026) gives teams three self-serve B300 tiers with per-second billing and no contract: **Secure Cloud Pods at $9.29/GPU-hr** (288 GB HBM3e, 251 GB RAM, 32 vCPUs per GPU), **Instant Clusters at $11.15/GPU-hr** (up to 64 GPUs over 1.6–3.2 Tbps tenant-isolated InfiniBand or RoCE v2 per [RunPod Clusters](https://www.runpod.io/product/clusters)), and **Serverless Workers at $13.99/GPU-hr**. Reserved clusters (1–12+ months, up to 10,000+ GPUs) are quote-based, and there is no spot/preemptible B300 tier.

## Specialized neoclouds and GPU cluster providers

For training runs, post-training, RL rollouts, and sustained 24/7 inference, specialized GPU clouds beat hyperscaler list prices while exposing true 800 Gb/s InfiniBand fabrics.

### Prime Intellect, Nebius, Crusoe, and Hyperstack: $10/GPU-hr and under B300 clouds

- **[Prime Intellect](https://www.primeintellect.ai/compute)** lists the lowest public no-contract B300 rate verified in December 2026 at **$6.64/GPU-hr** (hourly, single GPU or InfiniBand Slurm/Kubernetes clusters; note the site carries a promotional pricing banner through December 22, 2026). Strong fit for cost-sensitive RL training and short multi-node experiments.
- **[Nebius AI Cloud](https://nebius.com/prices)** offers HGX B300 (`gpu-b300-sxm`, 270 GB usable HBM3e, 8× 800 Gbps ConnectX-8 InfiniBand) at **$9.50/GPU-hr** on-demand in `uk-south1`, `eu-west2`, and `us-north1`, as `1gpu` or `8gpu` VM presets, Managed Kubernetes, or Slurm clusters. Its standout lever is dynamic **Preemptible Spot starting from $0.99/GPU-hr** (re-priced every 15 minutes). GB300 NVL72 is sales-only.
- **[Crusoe Cloud](https://www.crusoe.ai/cloud/pricing)** prices on-demand HGX B300 GPU instances at **$9.90/GPU-hr** with no minimum commitment on liquid-cooled, vertically integrated energy infrastructure (Managed Kubernetes, Managed Slurm, 800 Gb/s ConnectX-8). Managed B300 deployments and GB300 NVL72 racks require sales contact.
- **[Hyperstack](https://www.hyperstack.cloud/gpu-pricing)** prices on-demand HGX B300 at **$10.00/GPU-hr** with **per-minute billing**, free ingress and egress, VM hibernation (note `SHUTOFF` VMs still bill to hold GPUs unless hibernated or deleted), and free-control-plane On-Demand Kubernetes. GB300 NVL72 is available via console reservation.

### Together AI: transparent short-term reserved clusters and GB300 Dedicated Inference

[Together AI](https://www.together.ai/pricing) (see our [Together AI profile](/tools/together-ai)) is one of the few providers publishing self-serve short-term reserved cluster brackets alongside live capacity checks on [Together GPU Clusters](https://www.together.ai/gpu-clusters) as of December 2026:
- **HGX B300 Clusters (8 to 4,000+ GPUs, InfiniBand):** **$5.75/GPU-hr** preemptible (5-minute reclaim notice), **$11.49/GPU-hr** on-demand, **$10.59/GPU-hr** for 3–30 days, and **$9.89/GPU-hr** for 31–90 days (91+ days custom).
- **Dedicated Inference:** **$11.49/GPU-hr** for HGX B300 and **$15.79/GPU-hr** for single-tenant **GB300 NVL72** — making Together one of the easiest ways to access GB300 serving without committing to a full rack.

### Verda (formerly DataCrunch): self-serve GB300 NVL72 and Confidential Computing

[Verda](https://verda.com/pricing) operates 100% renewable Nordic/EU data centers and publishes the widest transparent Blackwell Ultra menu as of December 2026 with zero minimum commitment:
- **B300 SXM6 (268 GB usable):** **$13.85/GPU-hr** on-demand (**$6.925** spot) for 1×–8× NVLink VMs and 16×–144× InfiniBand Instant Clusters; **$14.13/GPU-hr** (**$7.063** spot) for hardware-attested **Confidential Computing (`B300 CC`)**; **$15.24/GPU-hr** (**$7.620** spot) for Serverless Containers.
- **GB300 NVL72 (`GB300 SXM6 288GB`):** **$15.93/GPU-hr** on-demand (**$7.964/GPU-hr** spot), rentable self-serve starting from a single 4-GPU tray up to multi-rack clusters, with 2%–8% self-serve reserved discounts (1–12 months).

### CoreWeave: enterprise Quantum-X800 scale and aggressive spot floors

[CoreWeave](https://www.coreweave.com/pricing) prices full 8-GPU HGX B300 nodes (270 GB usable/GPU, 4,096 GB RAM, 61.44 TB local NVMe, non-blocking 800 Gb/s Quantum-X800 InfiniBand, free egress) at **$150.40/node-hr ($18.80/GPU-hr)** on-demand as of December 2026 — the highest published on-demand list price in this roundup, aimed at enterprises and multi-year cluster contracts via CKS and Slurm-on-Kubernetes (SUNK). On the spot market, however, CoreWeave's published rates drop sharply to **$43.20/node-hr ($5.40/GPU-hr)** for HGX B300 and **$30.76/4-GPU node-hr ($7.69/GPU-hr)** for GB300 NVL72 (GB300 on-demand remains contact-sales).

## Major hyperscalers: OCI, AWS, Azure, and Google Cloud

If enterprise procurement, VPC data gravity, or compliance keeps you on a Big-4 hyperscaler, expect full-node minimums and far fewer public rate cards than neoclouds as of December 2026.

- **Oracle Cloud Infrastructure (OCI):** The only Big-4 hyperscaler publishing transparent Pay-As-You-Go list prices for both Blackwell Ultra form factors on the [OCI Price List](https://www.oracle.com/cloud/price-list/#pricing-compute) as of December 2026: **`BM.GPU.B300.8`** (8× B300 bare metal, 263 GB/GPU, 8× 800 Gbps RDMA) at **$15.00/GPU-hr ($120.00/node-hr)**, and **`BM.GPU.GB300.4`** (4× B300 + 2× Grace bare metal, 278–279 GB/GPU, 4× 800 Gbps / 8× 400 Gbps RDMA) at **$18.00/GPU-hr ($72.00/node-hr)**. Linux-only bare metal means zero hypervisor overhead.
- **Amazon Web Services (AWS):** Offers **`p6-b300.48xlarge`** (8× B300, 2,144 GB HBM3e, 6.4 Tbps EFAv4) via **EC2 Capacity Blocks for ML** across 10 regions — including US, Europe (London), five APAC regions, and AWS GovCloud — at **$129.168/instance-hr ($16.146/GPU-hr)** in the 9 standard regions and **$134.55/instance-hr ($16.819/GPU-hr)** in GovCloud ([AWS Capacity Blocks pricing](https://aws.amazon.com/ec2/capacityblocks/pricing/)). Full-rack **`P6e-GB300 UltraServers`** (72× B300, 20.7 TB HBM3e) are GA through AWS account teams only.
- **Microsoft Azure:** Runs GB300 NVL72 racks under the **[ND GB300 v6](https://learn.microsoft.com/en-us/azure/virtual-machines/sizes/gpu-accelerated/nd-gb300-v6-series)** family (`Standard_ND128isr_GB300_v6`, 4× B300 + 2× Grace Arm64 per VM, 4× 800 Gbps Quantum-X800 InfiniBand, 18 VMs per rack). As of December 2026, Azure lists zero public retail pay-as-you-go meters for GB300 — access is enterprise capacity-reservation quote only, and no standalone HGX B300 VM family is documented.
- **Google Cloud:** Offers GB300 NVL72 via **[A4X Max](https://docs.cloud.google.com/compute/docs/accelerator-optimized-machines)** (`a4x-maxgpu-4g-metal`, bare-metal 4× B300 at 279 GB/GPU + 2× Grace, 3,200 Gbps rail-aligned ConnectX-8 RoCE, 18 nodes per NVL72 domain). Provisioning requires an upfront capacity reservation (Future Reservations or resource-based CUDs, custom quote only), Linux images must support the IDPF network driver, and Google explicitly excludes A4X Max from the standard Compute Engine SLA.

## How to choose the right B300 provider

| Workload profile | Shortlist | Why |
| --- | --- | --- |
| **Quick B300 prototyping / bursty serverless APIs** | **Modal** (`$8.99/hr` + CPU/RAM) or **RunPod Pods** (`$9.29/hr`) | True self-serve, per-second billing, zero commitment, instant spin-up. |
| **Steady production baseline + scale-to-zero burst** | **fal** (`$5.99/hr` committed floor; burst at your contract's rate, `$12.99/hr` list) | Lowest committed serverless floor with warm isolated baseline runners, vLLM/SGLang Direct Server Mode, and zero billing for queue wait or 5xx errors (requires sales setup). |
| **Cheapest no-contract B300 VMs / InfiniBand runs** | **Prime Intellect** (`$6.64/hr`, promo through Dec 22), **Nebius** (`$9.50/hr` / `$0.99+` spot), **Crusoe** (`$9.90/hr`), **Hyperstack** (`$10.00/hr`, per-min) | On-demand rates at $10/GPU-hr or under with InfiniBand / 800 Gb/s ConnectX-8 networking and flexible terms. |
| **Short-to-medium training sprints (3–90 days)** | **Together AI** (`$10.59` / `$9.89/hr`, `$5.75` preemptible) | Published self-serve cluster tiers from 8 to 4,000+ GPUs with Managed K8s and Slurm. |
| **Self-serve GB300 NVL72 or EU Confidential Computing** | **Verda** (`$15.93/hr` GB300; `$14.13/hr` B300 CC) or **Together Dedicated** (`$15.79/hr`) | Transparent public pricing down to a single 4-GPU GB300 tray with zero enterprise procurement lag. |
| **Hyperscaler compliance, bare metal, or global regions** | **OCI** (`$15.00` B300 / `$18.00` GB300 PAYG), **AWS** (Capacity Blocks from `$16.146/hr` across 10 regions; `$16.819/hr` GovCloud), **CoreWeave**, **Azure**, **GCP** | Bare-metal/Nitro isolation, enterprise SLAs/GovCloud (check GCP's A4X Max SLA exception), and deep cloud-storage gravity. |

If you are still deciding whether to rent dedicated GPUs at all versus calling hosted endpoints, compare unit economics in our [Self-Host vs. API LLM guide](/guides/mlops/self-host-vs-api-llm) and our [Best LLM Inference Providers in 2026](/guides/comparisons/best-llm-inference-providers-2026) roundup.
