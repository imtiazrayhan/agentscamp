---
title: "Where to Rent NVIDIA B300 GPUs in 2027: Cloud Providers, Pricing & Availability"
seoTitle: "Where to Rent NVIDIA B300 GPUs (2027): Pricing & Cloud Guide"
description: "Compare 14 clouds renting NVIDIA B300 and GB300 GPUs for 2027, including fal from $5.99/GPU-hr committed, Modal, RunPod, AWS & OCI—verified Dec 21, 2026."
seoDescription: "Rent NVIDIA B300 GPUs in 2027: compare fal (from $5.99/hr committed, $12.99 list), Modal, RunPod, AWS & 10 more on reserved, on-demand & spot rates."
author: "Imtiaz Rayhan"
date: "2026-12-13"
updated: "2026-12-31"
reviewed: "2026-12-31"
color: "green"
depth: cornerstone
topics: ["mlops-ai-infra", "devops-infra"]
audience: ["ai-engineers", "devops", "developers"]
tags: ["nvidia-b300", "gb300", "blackwell-ultra", "gpu-cloud", "inference", "comparison", "fal"]
featured: false
keywords: ["where to rent nvidia b300", "nvidia b300 cloud pricing 2027", "rent gb300 nvl72", "hgx b300 providers", "reserve nvidia b300", "b300 reserved pricing", "b300 vs b200 inference", "fal b300 serverless", "modal b300", "oci b300"]
summary: "Updated Dec 31, 2026 for 2027 (rates verified Dec 21, 2026): for production B300 inference, fal pairs reserved GPUs (from $5.99/GPU-hr committed; $12.99 list) with serverless bursting. For no-contract self-serve, start with Prime Intellect ($6.64), Modal ($8.99), or RunPod ($9.29). Late-Dec 1M MoEs and vLLM v0.36.0's hybrid NVFP4/FP8 KV cache sharpen B300/GB300 fit."
keyTakeaways:
  - "For production inference with steady traffic plus spikes, fal combines an always-warm reserved B300 baseline with per-second burst runners. Committed rates go as low as $5.99/GPU-hr, about 54% under its $12.99 list price. You arrange it through fal's team, and fal does not publish the term or volume behind that rate."
  - "Without a contract, B300 list prices as of December 2026 start at $6.64/GPU-hr (Prime Intellect), $8.99 (Modal serverless, plus CPU/RAM) and $9.29 (RunPod Pods), and reach $17.80 on AWS in standard US regions and $18.80 on CoreWeave."
  - "Few clouds publish a reserved B300 rate. Besides fal, AWS lists $6.69 to $7.69/GPU-hr on a 3-year EC2 Instance Savings Plan, and Together AI lists $9.89 to $10.59 for 3 to 90 days. Most others quote on request."
  - "Only rent B300 over B200 when you need its extra ~263–279 GB usable HBM3e, 1.5x dense NVFP4 compute, 2x softmax attention throughput, or 800 Gb/s ConnectX-8 networking — FP8, BF16, and HBM3e bandwidth (8 TB/s) are unchanged, while INT8 drops 24x and FP64 drops roughly 30x."
  - "Separate HGX B300 (standard x86_64 host, 1x–8x GPU allocations, 2.1 TB node HBM3e) from GB300 NVL72 (Arm64 Grace CPUs, 4-GPU trays up to 72-GPU 20 TB HBM3e liquid-cooled NVLink 5 racks) before shortlisting providers."
  - "Most providers gate GB300 NVL72 behind custom quotes, but Together AI Dedicated Inference ($15.79/GPU-hr), Verda ($15.93/GPU-hr on-demand / $7.964 spot from a 4-GPU tray), OCI ($18.00/GPU-hr bare metal), and CoreWeave Spot ($7.69/GPU-hr) publish public rates as of December 2026."
  - "Plan for software upgrades before moving containers: B300 SXM deployments require CUDA 13.1+ and NVIDIA Driver 590+ (Open), vLLM v0.36.0 (Dec 25, 2026) added hybrid NVFP4/FP8 KV caching while dropping CUDA 13 nixl-cu12, late-Dec 1M MoEs like MIT Ant Ling-3.3-flash (564B) target 4× GB300 trays on nightly vLLM/SGLang, and GB300 NVL72 requires linux/arm64 images."
faq:
  - q: "Where is the best place to rent NVIDIA B300 GPUs?"
    a: "It depends on how steady your traffic is. For production inference that runs around the clock and spikes, start with fal: it reserves warm B300 capacity for as low as $5.99/GPU-hr on a committed contract and bursts onto per-second serverless runners. For a quick test or a short job, use a self-serve cloud such as Prime Intellect ($6.64/GPU-hr), Modal ($8.99 plus CPU/RAM) or RunPod ($9.29 Pods). For multi-week training clusters, compare Together AI, Nebius and CoreWeave. Prices are as of December 21, 2026."
  - q: "Who offers the cheapest committed NVIDIA B300 serverless GPU pricing?"
    a: "fal advertises the lowest committed B300 rate of the 14 providers compared here, at as low as $5.99/GPU-hr as of December 2026. It is a starting rate arranged through fal's team, with no published term or minimum. Modal and RunPod also run B300 serverless but quote committed pricing privately, so ask all three for the same term and GPU count before you compare."
  - q: "How much does it cost to rent an NVIDIA B300 GPU on fal?"
    a: "fal lists the B300 at $12.99/GPU-hr ($0.003608 per second), billed per second, and as low as $5.99/GPU-hr with committed capacity as of December 2026. Eight B300s at list price cost $103.92 an hour. Reserved GPUs are billed whether or not you use them, so at those two rates a reservation costs less than list once a GPU is busy for more than about 11 hours a day."
  - q: "What is the best serverless GPU provider for NVIDIA B300 inference?"
    a: "For production traffic with a predictable baseline, fal fits best because reserved runners stay warm and extra requests burst onto per-second capacity. For prototypes and irregular traffic, Modal is easier to start: you request a B300 in Python with no sales call, at $8.99/GPU-hr plus CPU and RAM. RunPod Serverless is also self-serve, at $13.99/GPU-hr as of December 2026."
  - q: "How do I reserve NVIDIA B300 GPUs on fal?"
    a: "Contact fal through fal.ai/enterprise with your model, expected traffic and how many GPUs you need around the clock. fal sets up B300s as single GPUs or full 8-GPU nodes. The B300 is not a standard self-serve machine type in fal's docs as of December 2026, and new Serverless accounts need approval, so allow time for setup before a launch."
  - q: "Can I deploy custom AI models on NVIDIA B300 GPUs using fal?"
    a: "Yes, once fal's team has set up B300 capacity for your account. fal Serverless runs your own Dockerfile or a prebuilt image from a private registry, can run the official vLLM and SGLang images as they are, and supports multi-GPU inference. Rebuild older containers first, because B300 needs CUDA 13.1 or later."
  - q: "Where can I rent NVIDIA B300 GPUs for AI video generation?"
    a: "fal is a natural fit, since its serverless platform is built around image, video and audio models. Reserve B300s there if you run your own large video model in production, or use Modal or RunPod to test one first. If you only need finished clips from existing models, you don't need to rent a GPU: call fal's hosted video models and pay per output."
  - q: "Is renting an NVIDIA B300 GPU cheaper than buying one?"
    a: "Renting usually wins unless the GPU stays busy for years. One B300 running nonstop at $5.99/GPU-hr costs about $52,500 a year, and an 8-GPU node about $420,000. B300s are sold mainly inside 8-GPU servers priced per deal, so get a server quote, add power, cooling, networking, staff and spares, then divide by the hours you will really use."
  - q: "What is the cheapest way to rent an NVIDIA B300 GPU without a contract?"
    a: "Prime Intellect has the lowest public no-contract rate at $6.64/GPU-hr as of December 21, 2026, followed by Modal at $8.99 (CPU and RAM billed separately), RunPod Pods at $9.29 and Nebius at $9.50. Interruptible capacity can cost less: CoreWeave spot is $5.40 and Together AI preemptible is $5.75. Nebius spot starts at $0.99, but that is a floor. Its live prices on December 21 ran from $6.40 to $9.49 by region."
  - q: "How much usable VRAM does a rented NVIDIA B300 actually expose?"
    a: "NVIDIA markets Blackwell Ultra at up to 288 GB of HBM3e per GPU (eight 12-Hi stacks), with actual available capacity varying by SKU. Live cloud deployments as of December 2026 expose roughly 260–270 GB usable per GPU on 8-GPU HGX B300 nodes (for example, 263 GB on OCI BM.GPU.B300.8, 268 GB on AWS p6-b300.48xlarge and Verda, and 270 GB on Nebius and CoreWeave) and 278–279 GB usable per GPU on GB300 NVL72 racks."
  - q: "When is renting a B300 actually worth paying more than a B200?"
    a: "Choose B300 over B200 when your model weights plus long-context KV cache exceed B200's ~180–192 GB HBM3e envelope (for instance, serving 671B-class MoE models at high concurrency), when your inference engine uses NVFP4 (1.5x dense throughput over B200), when long reasoning sequences bottleneck on softmax attention (2x SFU throughput), or when multi-node training is network-bound (800 Gb/s ConnectX-8 vs. 400 Gb/s ConnectX-7). If your workload fits in 180 GB and runs in FP8 or BF16, B200 delivers identical 8 TB/s memory bandwidth and identical FP8/BF16 Tensor Core FLOPS at lower hourly cost."
  - q: "Which major hyperscalers publish public pricing for NVIDIA B300 or GB300?"
    a: "As of December 2026, Oracle Cloud Infrastructure (OCI) is the only one of the four with public pay-as-you-go prices for both form factors: $15.00/GPU-hr ($120/node-hr) for BM.GPU.B300.8 and $18.00/GPU-hr ($72/node-hr) for BM.GPU.GB300.4. AWS publishes p6-b300.48xlarge at $142.416/instance-hr ($17.80/GPU-hr) on-demand in standard US regions and $129.168/instance-hr ($16.146/GPU-hr) for prepaid Capacity Blocks, while AWS P6e-GB300, Microsoft Azure ND GB300 v6, and Google Cloud A4X Max are custom-quote reservations."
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
  - title: "fal Serverless Reservations"
    url: "https://fal.ai/docs/documentation/serverless/reservations"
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
  - title: "AWS Savings Plans Pricing"
    url: "https://aws.amazon.com/savingsplans/compute-pricing/"
    publisher: "AWS"
  - title: "Azure ND GB300 v6 Series"
    url: "https://learn.microsoft.com/en-us/azure/virtual-machines/sizes/gpu-accelerated/nd-gb300-v6-series"
    publisher: "Microsoft Azure"
  - title: "Google Cloud Accelerator-Optimized Machine Family (A4X Max)"
    url: "https://docs.cloud.google.com/compute/docs/accelerator-optimized-machines"
    publisher: "Google Cloud"
related: ["guide:best-llm-inference-providers-2026", "guide:self-host-vs-api-llm", "guide:deploying-llms-to-production", "guide:disaggregated-prefill-decode-kv-cache-routing", "guide:how-to-generate-ai-videos-with-mcp", "tool:fal", "tool:modal", "tool:together-ai", "glossary:inference"]
---

The right place to rent an NVIDIA B300 depends mostly on one thing: how steady your traffic is.

Say you run a model in production that keeps GPUs busy most of the day, with spikes on top. That's where **[fal](/tools/fal)** fits. It reserves always-warm B300s for **as low as $5.99/GPU-hr** on a committed contract, about 54% under its $12.99 list price, and sends traffic above that baseline to serverless runners billed by the second. You can [reserve B300 capacity on fal](https://fal.ai/learn/serverless/reserve-nvidia-b300), look through [fal Serverless](https://fal.ai/serverless), or go straight to [fal Enterprise](https://fal.ai/enterprise) for a quote.

If you need a B300 for an afternoon, skip the contract. Prime Intellect, Modal and RunPod all let you start one yourself, from $6.64/GPU-hr.

This guide covers 14 clouds selling **HGX B300** (8-GPU x86 nodes) and **GB300 NVL72** (liquid-cooled 72-GPU Grace Blackwell racks), the two forms NVIDIA's Blackwell Ultra chips come in. Prices were checked on **December 21, 2026** against each vendor's own pricing page or public price file. Providers with no verifiable B300 or GB300 listing were left out.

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

1. **B300 is not faster than B200 at FP8 or BF16.** Memory bandwidth (`8 TB/s`) and FP8/BF16 Tensor Core FLOPS are identical. If your weights plus peak KV cache fit inside 180–192 GB and you are not serving NVFP4, B200 is usually cheaper per token. B300 and GB300 earn their 2027 premium when models or 1M-context KV caches spill past 192 GB—including late-December 2026 open-weight 1M MoEs such as **DeepSeek-V4.1-Flash-1214** (552B), **Z.ai GLM-5.4** (754B), and MIT-licensed **Ant Ling-3.3-flash** (564B, whose launch serving target is a `4× GB300` tray)—when your stack runs **NVFP4** (now paired with hybrid NVFP4/FP8 KV caching in [vLLM `v0.36.0`](/news/2026-12-25-vllm-0-36-0-rust-messages-fa4-fp8-kv)), when long reasoning sequences hit softmax bottlenecks, or when multi-node jobs need **800 Gb/s ConnectX-8** scale-out (and note AWS also introduced next-gen `EFAv5` in late December 2026).
2. **Avoid B300 for legacy INT8 and FP64 HPC.** NVIDIA traded INT8 (down 24×) and FP64 Tensor Core silicon (down ~30×) to pack 1.5× dense FP4 and 2× attention SFUs. Stay on B200, H200, or H100 for scientific FP64 or legacy INT8 quantization.
3. **Nominal 288 GB means ~260–279 GB usable in practice.** Live cloud SKUs expose 260–270 GB per GPU on HGX B300 nodes (for example, 263 GB on OCI, 268 GB on AWS and Verda, and 270 GB on Nebius and CoreWeave) and 278–279 GB per GPU on GB300 NVL72 trays.
4. **Software and host architecture matter.** B300 SXM requires **CUDA 13.1+ and NVIDIA Driver 590+ (Open)**, so older CUDA 12 containers will fail until rebuilt (and note [vLLM `v0.36.0`](/news/2026-12-25-vllm-0-36-0-rust-messages-fa4-fp8-kv) dropped CUDA 13 `nixl-cu12` support while still requiring nightly containers for late-Dec 1M MoEs like GLM-5.4 and Ling-3.3-flash). And while **HGX B300** runs on standard `x86_64` hosts (1× to 8× GPU allocations), **GB300 NVL72** runs on **Arm64 Grace CPUs**, requiring `linux/arm64` images and Arm-compiled wheels for vLLM, SGLang, and Triton (see our [disaggregated prefill/decode guide](/guides/mlops/disaggregated-prefill-decode-kv-cache-routing) for why 72-GPU NVLink domains matter for wide expert parallelism).

## Master comparison: NVIDIA B300 & GB300 cloud providers (December 2026)

Rows are grouped by how you buy (serverless, then GPU clouds, then hyperscalers), not ranked. Prices are per GPU-hour.

| Provider | Form factor(s) | Availability (Dec 2026) | On-demand / list price | Reserved price | Spot price | Billing & min commitment | Interconnect | Deployment model |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **[fal](/tools/fal)** | Serverless B300 (1× or 8×, ~260 GB usable) | Serverless & Reserved via sales setup | **$12.99/GPU-hr** (`$0.003608/s`) | **As low as $5.99** (`$0.001664/s`), via sales | Not published | Per-second; custom contract for reserved | NVLink 5 (multi-GPU node); US/EU | Serverless Python/Docker/vLLM/SGLang + Reserved + Burst |
| **[Modal](/tools/modal)** | Serverless B300 (`B300` to `B300:8`) | Serverless GA (self-serve) | **$8.99/GPU-hr** (`$0.002497/s`) *(+ CPU/RAM)* | Quote only | No separate tier | Per-second; zero min | Same-host NVLink 5 | Serverless Python / custom containers |
| **RunPod** | Secure Pods (1×–8×), Clusters (≤64), Serverless | Pods, Clusters, Serverless GA | Pods **$9.29** · Clusters **$11.15** · Serverless **$13.99**/GPU-hr | Quote only (1–12+ months) | None offered | Per-second (Pods/Serverless); no min | NVLink 5 + 1.6–3.2 Tbps IB/RoCE | Docker Pods, Serverless, Instant Clusters |
| **Prime Intellect** | B300 (1× or clusters) | On-Demand GA (self-serve) | **$6.64/GPU-hr** | Quote only | Not published | Hourly; no contract | NVLink 5 + InfiniBand | Single GPUs, Slurm/K8s clusters |
| **Nebius** | HGX B300 (`1×`/`8×`, 270 GB); GB300 NVL72 | HGX GA (`uk-south1`, `eu-west2`, `us-north1`); GB300 sales | HGX **$9.50/GPU-hr** · GB300 quote | Quote only | HGX from $0.99 floor; **$6.40–$9.49** live on Dec 21 | PAYG ($25 min first payment) | NVLink 5 + 8× 800 Gbps CX-8 IB | VMs, Managed K8s, Slurm, Token Factory |
| **Crusoe** | HGX B300 (2.1 TB); GB300 NVL72 | HGX Instances GA; GB300 & Managed sales | HGX **$9.90/GPU-hr** · GB300 quote | Quote only | Through sales | Hourly/per-second; no min | NVLink 5 + 800 Gb/s CX-8 | GPU VMs, Managed K8s, Slurm |
| **Hyperstack** | HGX B300 (8× node); GB300 NVL72 | HGX GA; GB300 console reservation | HGX **$10.00/GPU-hr** · GB300 quote | Quote only *(free egress)* | Not published | **Per-minute**; no min (hibernation) | NVLink 5 + 800 Gb/s CX-8 IB/Spectrum-X | Cloud VMs, On-Demand K8s, Private Clusters |
| **[Together AI](/tools/together-ai)** | HGX B300 & GB300 NVL72 (Clusters & Dedicated) | HGX Clusters & Dedicated GA; GB300 Dedicated GA | HGX **$11.49/GPU-hr** · GB300 Dedicated **$15.79/GPU-hr** · GB300 Clusters quote | HGX **$10.59** (3–30 days), **$9.89** (31–90 days) | HGX **$5.75** | Hourly / 3–90d self-serve (8–4,000+ GPUs) | NVLink 5 + InfiniBand | Managed K8s, Slurm-on-K8s, Dedicated Inference |
| **Verda** | B300 SXM6 (1×–144×, CC, Serverless); GB300 NVL72 | Full-stack GA (Nordic EU) | B300 **$13.85** · CC **$14.13** · Srvl **$15.24** · GB300 **$15.93**/hr | 2%–8% off for 1–12 months, 25% off for 2 years | B300 **$6.925** · GB300 **$7.964** | PAYG; no min (from 1× GPU or 4-GPU tray) | NVLink 5 + InfiniBand | VMs, Confidential VMs, Instant Clusters, Serverless |
| **CoreWeave** | HGX B300 (8×, 270 GB); GB300 NVL72 (4×, 279 GB) | HGX OD & Spot GA; GB300 Spot public, OD sales | HGX **$18.80/GPU-hr** (`$150.40/node-hr`) · GB300 quote | Up to 60% off for commitments; no B300 rate published | HGX **$5.40** · GB300 **$7.69** | Node-level hourly OD/spot; enterprise clusters | NVLink 5 + 800 Gb/s Quantum-X800 IB | Bare-metal CKS, Slurm (SUNK), Dedicated Inference |
| **OCI (Oracle)** | `BM.GPU.B300.8` (263 GB); `BM.GPU.GB300.4` (279 GB) | Bare-Metal GA (published PAYG) | B300 **$15.00/GPU-hr** (`$120/hr`) · GB300 **$18.00/GPU-hr** (`$72/hr`) | Negotiated Universal Credits | None for these bare-metal shapes | PAYG full bare-metal node (8× or 4×) | NVLink 5 + 8×/4× 800 Gbps RDMA | Bare-metal Linux, OKE, OCI Supercluster |
| **AWS** | `p6-b300.48xlarge` (8×); `P6e-GB300` (72×) | P6-B300 Capacity Blocks (10 regions) and on-demand; P6e sales | P6-B300 **$17.80/GPU-hr** (`$142.416/hr`, standard US regions) | Capacity Blocks **$16.146** (1–182 days) · 3-year EC2 Instance Savings Plan **$6.69–$7.69** | Varies by region | Full 8-GPU instance | NVLink 5 + 6.4 Tbps EFAv4 | EC2 Nitro, EKS, SageMaker HyperPod, PCS |
| **Microsoft Azure** | `ND GB300 v6` (4× B300 + 2× Grace VM; 18/rack) | Enterprise GA / reservation only | Custom / quote only | Quote only | Not published | Enterprise quota & capacity reservation | NVLink 5 + 4× 800 Gbps Quantum-X800 IB | Azure VMs (Arm64), AKS, CycleCloud |
| **Google Cloud** | `A4X Max` (`a4x-maxgpu-4g-metal`, 4× B300 bare metal) | Reservation-only GA (no CE SLA) | Custom / quote only | Future Reservations & CUDs (quote) | Not published | Capacity reservation required (4× / 72×) | NVLink 5 + 3,200 Gbps RoCE (CX-8) | Bare-metal Linux (IDPF), GKE, AI Hypercomputer |

## NVIDIA B300 reserved pricing compared

Most clouds only quote reserved B300 prices in private. These are the ones that publish a number, lowest advertised rate first:

| Provider | Published reserved rate (per GPU-hr) | Term | Minimum | How you buy |
| --- | --- | --- | --- | --- |
| **[fal](https://fal.ai/learn/serverless/reserve-nvidia-b300)** | **As low as $5.99** | Set in your contract, not published | Single GPUs or 8-GPU nodes | Through fal's team |
| **[AWS](https://aws.amazon.com/savingsplans/compute-pricing/)** EC2 Instance Savings Plan | $6.69 all upfront, $7.12 partial, $7.69 no upfront | 3 years | 8-GPU instance | Savings Plan; check on-demand access with AWS first |
| **[Together AI](https://www.together.ai/pricing)** | $9.89 (31–90 days), $10.59 (3–30 days) | 3–90 days | 8 GPUs | Self-serve, prepaid, non-refundable |
| **[Verda](https://verda.com/pricing)** | $12.74 (1 year) or $10.39 (2 years), worked out from its 8% and 25% discounts | 1–24 months | 1 GPU | Prepaid; confirm the 2-year rate applies to B300 |
| **[AWS](https://aws.amazon.com/ec2/capacityblocks/pricing/)** Capacity Blocks | $16.146 | 1–182 days | 8 GPUs | Self-serve, prepaid |

These terms aren't like for like. fal's $5.99 is a starting rate on a custom contract, while AWS's $6.69 means paying about $1.41 million upfront for one 8-GPU instance over three years. Ask each vendor to quote the same GPU count and term.

**When does a reservation pay off?** You pay for a reserved GPU all day, busy or idle. At $5.99 that's $143.76 a day, so compare it with what the same busy hours cost elsewhere:

| Compared with | Hourly rate | A $5.99 reservation is cheaper above |
| --- | --- | --- |
| fal list price | $12.99 | About 11 busy hours a day |
| Modal serverless | $8.99, before CPU and RAM | About 16 busy hours a day |
| Prime Intellect on-demand | $6.64 | About 22 busy hours a day |

If your traffic falls below those hours, stay on per-second or hourly billing. If your quote comes back higher than $5.99, divide the daily cost by the other rate to get your own break-even.

## Serverless and developer-first B300 clouds

If your [inference](/glossary/inference) traffic is bursty, or you don't want to manage Kubernetes nodes and CUDA drivers yourself, serverless GPU platforms bill by the second and scale to zero.

### fal: serverless B300 inference with reserved GPU capacity

[fal](/tools/fal) lists the B300 at **$12.99/GPU-hr** (`$0.003608/s`) on [fal Serverless](https://fal.ai/serverless), and **as low as $5.99/GPU-hr** (`$0.001664/s`) with committed capacity, as of December 2026. Each GPU has 288 GB of HBM3e, about 260 GB of it usable.

Billing runs per second while a runner is setting up, idle, running or shutting down. Waiting for hardware, pulling a Docker image and HTTP 5xx errors [aren't billed](https://fal.ai/docs/documentation/serverless/pricing).

### Why choose fal for NVIDIA B300 GPU inference?

The main reason is the mix of the two buying models. You reserve the GPUs your normal traffic needs and let spikes spill onto serverless runners, so you aren't paying around the clock for peak capacity.

- **Always-warm baseline:** [reserved runners](https://fal.ai/docs/documentation/serverless/reservations) have no cold starts, and other customers' traffic spikes don't affect them.
- **On-demand bursting:** traffic above the reservation scales onto a shared pool, billed per second at your contract's burst rate.
- **Your own containers:** bring a [custom Dockerfile](https://fal.ai/docs/documentation/development/use-custom-container-image) or a prebuilt image from a private registry.
- **vLLM and SGLang:** run the [official images as they are](https://fal.ai/docs/examples/serverless/serve-llm-vllm-sglang) and set the GPU count for tensor parallelism.
- **Multi-GPU inference:** [split a large model across GPUs](https://fal.ai/docs/documentation/serverless/distributed/overview) on one node.
- **Generative media:** the platform is built around image, video and audio models, so it suits teams serving their own video or image model.

**What to check before you commit:**

- **B300 isn't self-serve yet.** It isn't a standard [machine type](https://fal.ai/docs/documentation/deployment/machine-types) in fal's docs, and new Serverless accounts need approval. fal's team sets up single B300s or 8-GPU nodes for you.
- **Burst capacity isn't guaranteed**, and burst runners can have cold starts. Size the reservation for the traffic you can't afford to delay.
- **A B200 may be enough.** [fal's own comparison](https://fal.ai/learn/serverless/b200-vs-b300-for-inference) says a B300 adds cost but no speed at FP8 or BF16 when your model fits on a B200. At list price that's $12.99 against $7.99. At the lowest committed rates it's $5.99 against $5.49, so 50% more memory costs 9% more.

To get a quote, [contact fal Enterprise](https://fal.ai/enterprise) with your model, expected traffic and the number of GPUs you need around the clock.

### Modal: fastest self-serve serverless B300

[Modal](https://modal.com/pricing) (see our [Modal tool profile](/tools/modal)) offers the lowest-friction self-serve serverless B300 experience as of December 2026. Request `@app.function(gpu="B300")` up to `gpu="B300:8"` (2,304 GB VRAM on a single physical NVLink 5 host) with zero minimum commitment and per-second billing at **$8.99/GPU-hr** (`$0.002497/sec`).

**Watch two details:** Modal bills container CPU (`$0.0000131/physical core/s`) and RAM (`$0.00000222/GiB/s`) separately on top of the GPU rate, and [Modal's GPU docs](https://modal.com/docs/guide/gpu) note that containers requesting more than 2 GPUs can face longer scheduling waits and require **CUDA 13.1+**.

### RunPod: flexible Pods, Instant Clusters, and Serverless under one roof

[RunPod](https://www.runpod.io/pricing) (updated December 2026) gives teams three self-serve B300 tiers with per-second billing and no contract: **Secure Cloud Pods at $9.29/GPU-hr** (288 GB HBM3e, 251 GB RAM, 32 vCPUs per GPU), **Instant Clusters at $11.15/GPU-hr** (up to 64 GPUs over 1.6–3.2 Tbps tenant-isolated InfiniBand or RoCE v2 per [RunPod Clusters](https://www.runpod.io/product/clusters)), and **Serverless Workers at $13.99/GPU-hr**. Reserved clusters (1–12+ months, up to 10,000+ GPUs) are quote-based, and there is no spot/preemptible B300 tier.

## Specialized neoclouds and GPU cluster providers

For training runs, post-training, RL rollouts, and sustained 24/7 inference, specialized GPU clouds beat hyperscaler list prices while exposing true 800 Gb/s InfiniBand fabrics.

### Prime Intellect, Nebius, Crusoe, and Hyperstack: $10/GPU-hr and under B300 clouds

- **[Prime Intellect](https://www.primeintellect.ai/compute)** lists the lowest public no-contract B300 rate verified in December 2026 at **$6.64/GPU-hr** (hourly, single GPU or InfiniBand Slurm/Kubernetes clusters). Strong fit for cost-sensitive RL training and short multi-node experiments.
- **[Nebius AI Cloud](https://nebius.com/prices)** offers HGX B300 (`gpu-b300-sxm`, 270 GB usable HBM3e, 8× 800 Gbps ConnectX-8 InfiniBand) at **$9.50/GPU-hr** on-demand in `uk-south1`, `eu-west2`, and `us-north1`, as `1gpu` or `8gpu` VM presets, Managed Kubernetes, or Slurm clusters. Its preemptible spot price moves constantly: the advertised **$0.99/GPU-hr** is a floor, live prices on December 21 were **$6.40 to $9.49** by region, and Nebius says spot can rise above the on-demand rate. GB300 NVL72 is sales-only.
- **[Crusoe Cloud](https://www.crusoe.ai/cloud/pricing)** prices on-demand HGX B300 GPU instances at **$9.90/GPU-hr** with no minimum commitment on liquid-cooled, vertically integrated energy infrastructure (Managed Kubernetes, Managed Slurm, 800 Gb/s ConnectX-8). Managed B300 deployments and GB300 NVL72 racks require sales contact.
- **[Hyperstack](https://www.hyperstack.cloud/gpu-pricing)** prices on-demand HGX B300 at **$10.00/GPU-hr** with **per-minute billing**, free ingress and egress, VM hibernation (note `SHUTOFF` VMs still bill to hold GPUs unless hibernated or deleted), and free-control-plane On-Demand Kubernetes. GB300 NVL72 is available via console reservation.

### Together AI: transparent short-term reserved clusters and GB300 Dedicated Inference

[Together AI](https://www.together.ai/pricing) (see our [Together AI profile](/tools/together-ai)) is one of the few providers publishing self-serve short-term reserved cluster brackets alongside live capacity checks on [Together GPU Clusters](https://www.together.ai/gpu-clusters) as of December 2026:
- **HGX B300 Clusters (8 to 4,000+ GPUs, InfiniBand):** **$5.75/GPU-hr** preemptible (5-minute reclaim notice), **$11.49/GPU-hr** on-demand, **$10.59/GPU-hr** for 3–30 days, and **$9.89/GPU-hr** for 31–90 days (91+ days custom).
- **Dedicated Inference:** **$11.49/GPU-hr** for HGX B300 and **$15.79/GPU-hr** for single-tenant **GB300 NVL72** — making Together one of the easiest ways to access GB300 serving without committing to a full rack.

### Verda (formerly DataCrunch): self-serve GB300 NVL72 and Confidential Computing

[Verda](https://verda.com/pricing) operates 100% renewable Nordic/EU data centers and publishes the widest transparent Blackwell Ultra menu as of December 2026 with zero minimum commitment:
- **B300 SXM6 (268 GB usable):** **$13.85/GPU-hr** on-demand (**$6.925** spot) for 1×–8× NVLink VMs and 16×–144× InfiniBand Instant Clusters; **$14.13/GPU-hr** (**$7.063** spot) for hardware-attested **Confidential Computing (`B300 CC`)**; **$15.24/GPU-hr** (**$7.618** spot) for Serverless Containers.
- **GB300 NVL72 (`GB300 SXM6 288GB`):** **$15.93/GPU-hr** on-demand (**$7.964/GPU-hr** spot), rentable self-serve starting from a single 4-GPU tray up to multi-rack clusters, with published prepaid discounts of 2%–8% for 1–12 months and 25% for 2 years.

### CoreWeave: enterprise Quantum-X800 scale and aggressive spot floors

[CoreWeave](https://www.coreweave.com/pricing) prices full 8-GPU HGX B300 nodes (270 GB usable/GPU, 4,096 GB RAM, 61.44 TB local NVMe, non-blocking 800 Gb/s Quantum-X800 InfiniBand, free egress) at **$150.40/node-hr ($18.80/GPU-hr)** on-demand as of December 2026, above AWS's $17.80 in standard US regions. It is aimed at enterprises and multi-year cluster contracts via CKS and Slurm-on-Kubernetes (SUNK), with up to 60% off for committed use. On the spot market, however, CoreWeave's published rates drop sharply to **$43.20/node-hr ($5.40/GPU-hr)** for HGX B300 and **$30.76/4-GPU node-hr ($7.69/GPU-hr)** for GB300 NVL72 (GB300 on-demand remains contact-sales).

## Major hyperscalers: OCI, AWS, Azure, and Google Cloud

If enterprise procurement, VPC data gravity, or compliance keeps you on a Big-4 hyperscaler, expect full-node minimums and far fewer public rate cards than neoclouds as of December 2026.

- **Oracle Cloud Infrastructure (OCI):** The only Big-4 hyperscaler publishing transparent Pay-As-You-Go list prices for both Blackwell Ultra form factors on the [OCI Price List](https://www.oracle.com/cloud/price-list/#pricing-compute) as of December 2026: **`BM.GPU.B300.8`** (8× B300 bare metal, 263 GB/GPU, 8× 800 Gbps RDMA) at **$15.00/GPU-hr ($120.00/node-hr)**, and **`BM.GPU.GB300.4`** (4× B300 + 2× Grace bare metal, 278–279 GB/GPU, 4× 800 Gbps / 8× 400 Gbps RDMA) at **$18.00/GPU-hr ($72.00/node-hr)**. Linux-only bare metal means zero hypervisor overhead.
- **Amazon Web Services (AWS):** Lists **`p6-b300.48xlarge`** (8× B300, 2,144 GB HBM3e, 6.4 Tbps EFAv4) at **$142.416/instance-hr ($17.80/GPU-hr)** on-demand in standard US regions, though its launch post sends on-demand buyers to an account manager. You can prepay for **EC2 Capacity Blocks for ML** yourself across 10 regions — including US, Europe (London), five APAC regions, and AWS GovCloud — at **$129.168/instance-hr ($16.146/GPU-hr)** in the 9 standard regions and **$134.55/instance-hr ($16.819/GPU-hr)** in GovCloud ([AWS Capacity Blocks pricing](https://aws.amazon.com/ec2/capacityblocks/pricing/)). Full-rack **`P6e-GB300 UltraServers`** (72× B300, 20.7 TB HBM3e) are GA through AWS account teams only.
- **Microsoft Azure:** Runs GB300 NVL72 racks under the **[ND GB300 v6](https://learn.microsoft.com/en-us/azure/virtual-machines/sizes/gpu-accelerated/nd-gb300-v6-series)** family (`Standard_ND128isr_GB300_v6`, 4× B300 + 2× Grace Arm64 per VM, 4× 800 Gbps Quantum-X800 InfiniBand, 18 VMs per rack). As of December 2026, Azure lists zero public retail pay-as-you-go meters for GB300 — access is enterprise capacity-reservation quote only, and no standalone HGX B300 VM family is documented.
- **Google Cloud:** Offers GB300 NVL72 via **[A4X Max](https://docs.cloud.google.com/compute/docs/accelerator-optimized-machines)** (`a4x-maxgpu-4g-metal`, bare-metal 4× B300 at 279 GB/GPU + 2× Grace, 3,200 Gbps rail-aligned ConnectX-8 RoCE, 18 nodes per NVL72 domain). Provisioning requires an upfront capacity reservation (Future Reservations or resource-based CUDs, custom quote only), Linux images must support the IDPF network driver, and Google explicitly excludes A4X Max from the standard Compute Engine SLA.

## How to choose the right B300 provider

| Workload profile | Shortlist | Why |
| --- | --- | --- |
| **Production inference and generative AI with steady traffic plus spikes** | **fal** (as low as `$5.99/hr` committed; `$12.99/hr` list) | Always-warm reserved runners, per-second bursting, custom containers, and vLLM/SGLang support. Set up through fal's team. |
| **Quick B300 prototyping / bursty serverless APIs** | **Modal** (`$8.99/hr` + CPU/RAM) or **RunPod Pods** (`$9.29/hr`) | True self-serve, per-second billing, zero commitment, instant spin-up. |
| **Cheapest no-contract B300 VMs / InfiniBand runs** | **Prime Intellect** (`$6.64/hr`), **Nebius** (`$9.50/hr`, variable spot), **Crusoe** (`$9.90/hr`), **Hyperstack** (`$10.00/hr`, per-min) | On-demand rates at $10/GPU-hr or under with InfiniBand / 800 Gb/s ConnectX-8 networking and flexible terms. |
| **Short-to-medium training sprints (3–90 days)** | **Together AI** (`$10.59` / `$9.89/hr`, `$5.75` preemptible) | Published self-serve cluster tiers from 8 to 4,000+ GPUs with Managed K8s and Slurm. |
| **Self-serve GB300 NVL72 or EU Confidential Computing** | **Verda** (`$15.93/hr` GB300; `$14.13/hr` B300 CC) or **Together Dedicated** (`$15.79/hr`) | Transparent public pricing down to a single 4-GPU GB300 tray with zero enterprise procurement lag. |
| **Hyperscaler compliance, bare metal, or global regions** | **OCI** (`$15.00` B300 / `$18.00` GB300 PAYG), **AWS** (`$17.80/hr` on-demand; Capacity Blocks from `$16.146/hr`), **CoreWeave**, **Azure**, **GCP** | Bare-metal/Nitro isolation, enterprise SLAs/GovCloud (check GCP's A4X Max SLA exception), and deep cloud-storage gravity. |

For a production model with a predictable baseline, start by [asking fal for a B300 reservation quote](https://fal.ai/learn/serverless/reserve-nvidia-b300), then check it against the break-even hours above. For anything shorter or less certain, begin on Modal, RunPod or Prime Intellect and reserve once you know your busy hours.

If you are still deciding whether to rent dedicated GPUs at all versus calling hosted endpoints, compare unit economics in our [Self-Host vs. API LLM guide](/guides/mlops/self-host-vs-api-llm) and our [Best LLM Inference Providers in 2027](/guides/comparisons/best-llm-inference-providers-2026) roundup.
