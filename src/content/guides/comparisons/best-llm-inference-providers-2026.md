---
title: "The Best LLM Inference Providers in 2026: Groq, Together, Fireworks, Applied Compute, Baseten and More"
description: "Groq, fal, Cerebras, Together AI, Fireworks, Applied Compute, Baseten, Modal and Replicate compared on latency, post-training, custom GPUs and compatibility."
seoTitle: "Best LLM Inference Providers (2026): Groq Alternatives Compared"
author: "Imtiaz Rayhan"
date: "2026-09-11"
updated: "2026-12-13"
reviewed: "2026-12-13"
color: "green"
topics: ["mlops-ai-infra", "llm-app-dev"]
audience: ["ai-engineers"]
tags: ["comparison", "best-of", "inference", "llm-api", "open-models", "gpu"]
keywords: ["groq alternatives", "groq competitors", "together ai alternatives", "fireworks ai alternatives", "baseten alternatives", "replicate alternatives", "fal alternatives", "applied compute", "best llm inference providers"]
summary: "The right inference provider depends on workload: Groq and Cerebras for speed on a few open models, fal for media plus custom vLLM/SGLang servers and dedicated H100s, Together AI, Fireworks AI and Applied Compute for open-model serving paired with post-training, Baseten and Modal for custom deployments, and Replicate (Cloudflare-owned) for long-tail media."
keyTakeaways:
  - "Choose by workload, not leaderboard: speed (Groq, Cerebras), generative media plus autoscaling custom servers and GPU compute (fal), catalogue and fine-tuning (Together AI, Fireworks AI), custom AI model training with dedicated serving (Applied Compute), or custom model endpoints (Baseten, Modal)."
  - "NVIDIA licensed Groq's inference technology in December 2025 rather than buying the company. Groq stays independent and GroqCloud keeps running, but its Llama models are now enterprise-only."
  - "Cerebras publishes the highest speeds here, about 3,000 tokens per second for GPT OSS 120B as of September 2026, on a two-model public catalogue. It went public in May 2026 and powers OpenAI's Ultrafast tier."
  - "Cloudflare closed its acquisition of Replicate on December 1, 2025, and Palo Alto Networks announced a $4.5 billion all-stock agreement to acquire Applied Compute on November 18, 2026 (expected to close in Palo Alto Networks' fiscal Q3 2027)."
  - "OpenAI compatibility is common but varies by model: Groq and Cerebras document unsupported parameters, Fireworks, Baseten and Applied Compute's AC2 Routers also speak Anthropic's Messages API, and Modal and fal Serverless expose one when you deploy your own vLLM or SGLang server."
  - "Put a router or gateway in front of whichever provider you adopt, so a rate limit, outage or price change becomes a config edit rather than a rewrite."
faq:
  - q: "What are the best Groq alternatives?"
    a: "Cerebras is the closest match on speed; its pricing page lists GPT OSS 120B at about 3,000 tokens per second as of September 2026. For a broader open-model catalogue with fine-tuning, use Together AI or Fireworks AI, and for deploying your own vLLM or SGLang server on autoscaling or dedicated GPUs, use fal, Baseten or Modal."
  - q: "Are there free alternatives to Groq?"
    a: "Groq itself has a rate-limited free plan. Cerebras offers a free trial with credits, Fireworks and Baseten give new accounts starting credits, and Modal's Starter plan includes monthly free credits. Hugging Face Inference Providers passes provider rates through with no markup, but as of November 2026 free Hugging Face accounts get no monthly inference credits, so you buy credits or use a PRO or Team plan."
  - q: "What are the best alternatives to Together AI?"
    a: "Fireworks AI is the most direct alternative, with a large open-model catalogue, serverless and dedicated deployments, and SFT, DPO and reinforcement fine-tuning. Applied Compute suits enterprise teams combining post-training (GRPO, SFT, OPSD) with dedicated Blackwell serving and VPC or BYOC deployments. Baseten, fal Serverless and Modal suit teams running their own open-weight servers on dedicated or autoscaling GPUs, and Groq or Cerebras suit workloads where latency matters more than catalogue breadth."
  - q: "Did NVIDIA acquire Groq?"
    a: "No. In December 2025 Groq signed a non-exclusive licensing agreement with NVIDIA for its inference technology, and its founder, president and other team members joined NVIDIA. Groq continues as an independent company and says GroqCloud continues to operate without interruption."
  - q: "What happened to Replicate?"
    a: "Cloudflare acquired Replicate; the deal was announced in November 2025 and closed on December 1, 2025. Replicate says its API is not changing and the brand carries on, and by April 2026 the team had merged into Cloudflare's AI Platform team while its models move onto Cloudflare infrastructure and AI Gateway."
  - q: "What are the best alternatives to fal and Replicate?"
    a: "For generative media, fal and Replicate are each other's closest alternative: fal for a curated set of 1,000+ production media models billed per output, and Replicate, now part of Cloudflare, for a much larger catalogue billed per second of hardware. For running your own Dockerized vLLM, SGLang or media server on autoscaling GPUs or dedicated H100 instances, fal competes directly with Modal and Baseten."
sources:
  - title: "Groq and NVIDIA non-exclusive inference technology licensing agreement"
    url: "https://groq.com/newsroom/groq-and-nvidia-enter-non-exclusive-inference-technology-licensing-agreement-to-accelerate-ai-inference-at-global-scale"
    publisher: "Groq"
  - title: "Groq becomes an NVIDIA Cloud Partner"
    url: "https://groq.com/newsroom/groq-becomes-an-nvidia-cloud-partner"
    publisher: "Groq"
  - title: "GroqCloud models"
    url: "https://console.groq.com/docs/models"
    publisher: "Groq"
  - title: "Groq OpenAI compatibility"
    url: "https://console.groq.com/docs/openai"
    publisher: "Groq"
  - title: "Migrate an external Docker server to fal Serverless"
    url: "https://fal.ai/docs/documentation/development/migrate-external-docker-server"
    publisher: "fal"
  - title: "fal Serverless machine types"
    url: "https://fal.ai/docs/documentation/deployment/machine-types"
    publisher: "fal"
  - title: "fal Compute dedicated H100 instances"
    url: "https://fal.ai/docs/documentation/compute/index"
    publisher: "fal"
  - title: "Cerebras Inference models overview"
    url: "https://inference-docs.cerebras.ai/models/overview"
    publisher: "Cerebras"
  - title: "Cerebras powers Ultrafast mode for OpenAI's GPT-5.6 Sol"
    url: "https://investors.cerebras.ai/news-releases/news-release-details/cerebras-powers-ultrafast-mode-openais-gpt-56-sol"
    publisher: "Cerebras"
  - title: "Cerebras Systems announces pricing of initial public offering"
    url: "https://www.cerebras.ai/press-release/cerebras-systems-announces-pricing-of-initial-public-offering"
    publisher: "Cerebras"
  - title: "Together AI OpenAI API compatibility"
    url: "https://docs.together.ai/docs/openai-api-compatibility"
    publisher: "Together AI"
  - title: "Together AI fine-tuning overview"
    url: "https://docs.together.ai/docs/fine-tuning-overview"
    publisher: "Together AI"
  - title: "Fireworks serverless pricing"
    url: "https://docs.fireworks.ai/serverless/pricing"
    publisher: "Fireworks AI"
  - title: "Fireworks Anthropic compatibility"
    url: "https://docs.fireworks.ai/tools-sdks/anthropic-compatibility"
    publisher: "Fireworks AI"
  - title: "Baseten Model APIs overview"
    url: "https://docs.baseten.co/development/model-apis/overview"
    publisher: "Baseten"
  - title: "Modal pricing"
    url: "https://modal.com/pricing"
    publisher: "Modal"
  - title: "Replicate blog: joining Cloudflare"
    url: "https://replicate.com/blog/replicate-cloudflare"
    publisher: "Replicate"
  - title: "Cloudflare blog: AI Platform"
    url: "https://blog.cloudflare.com/ai-platform/"
    publisher: "Cloudflare"
  - title: "Hugging Face Inference Providers"
    url: "https://huggingface.co/docs/inference-providers/index"
    publisher: "Hugging Face"
  - title: "OpenRouter FAQ"
    url: "https://openrouter.ai/docs/faq"
    publisher: "OpenRouter"
  - title: "AC2 Serving documentation"
    url: "https://docs.appliedcompute.com/platform/serving"
    publisher: "Applied Compute"
  - title: "AC2 Serving models"
    url: "https://docs.appliedcompute.com/platform/serving/models"
    publisher: "Applied Compute"
  - title: "AC2 Routers request reference"
    url: "https://docs.appliedcompute.com/platform/routers/requests"
    publisher: "Applied Compute"
  - title: "Applied Compute hits $100M run rate and raises $350M"
    url: "https://www.appliedcompute.com/company/100m-run-rate-fundraise"
    publisher: "Applied Compute"
  - title: "Training a Wet Lab Protocol Reasoning Model with Benchling"
    url: "https://www.appliedcompute.com/case-studies/benchling"
    publisher: "Applied Compute"
  - title: "Palo Alto Networks to Acquire Applied Compute"
    url: "https://www.paloaltonetworks.com/company/press/2026/palo-alto-networks-to-acquire-applied-compute--bringing-secure-open-weight-ai-to-the-enterprise"
    publisher: "Palo Alto Networks"
related: ["tool:groq", "tool:fal", "tool:cerebras", "tool:together-ai", "tool:fireworks-ai", "tool:applied-compute", "tool:baseten", "tool:modal", "tool:replicate", "tool:openrouter", "guide:llm-api-pricing-2026", "guide:self-host-vs-api-llm", "guide:llm-gateways-compared"]
---

The best LLM inference provider in 2026 depends on the workload you're serving. For the lowest latency on open models, use [Groq](/tools/groq) or [Cerebras](/tools/cerebras); for generative media plus autoscaling custom deployments (including your own vLLM or SGLang Docker server) and dedicated H100 compute, use [fal](/tools/fal); for the broadest managed open-model catalogue with fine-tuning, [Together AI](/tools/together-ai) or [Fireworks AI](/tools/fireworks-ai); for custom AI model training (RL post-training) paired with dedicated Blackwell serving and workload-trained routers, [Applied Compute](/tools/applied-compute); for your own models on dedicated or programmable GPUs, [Baseten](/tools/baseten) or [Modal](/tools/modal); and for long-tail open media models, [Replicate](/tools/replicate), which Cloudflare has owned since December 2025. Most of the LLM hosts speak an OpenAI-compatible API, so you can keep two in play behind a router and switch on speed, price or availability.

Prices change often; each tool page lists current pricing, and the [LLM API pricing guide](/guides/advanced/llm-api-pricing-2026) compares per-token rates across major models.

## The summary table

| Provider | Hardware | Billing model | OpenAI-compatible | Fine-tuning | Best for |
| --- | --- | --- | --- | --- | --- |
| [Groq](/tools/groq) | LPU; NVIDIA hardware planned | Per token; free plan | Mostly | Serves LoRA adapters, enterprise only | Fast GPT-OSS and Whisper |
| [fal](/tools/fal) | NVIDIA GPUs (H100, H200, B200) | Per output (media); per second (Serverless); hourly (Compute) | Only via your own server (vLLM/SGLang) | LoRA training; full SSH training on Compute | Media APIs, autoscaling custom servers, dedicated H100s |
| [Cerebras](/tools/cerebras) | Wafer-scale WSE-3T | Per token; free trial | For common workflows | Enterprise services | Highest published tokens/sec |
| [Together AI](/tools/together-ai) | NVIDIA GPUs | Per token, reserved, dedicated, clusters | Yes | LoRA and full; SFT, DPO | Broad catalogue plus fine-tuning |
| [Fireworks AI](/tools/fireworks-ai) | NVIDIA GPUs | Per token, batch, per GPU-second | Yes, plus Anthropic API | SFT, DPO, RFT | Customized open models at scale |
| [Applied Compute](/tools/applied-compute) | Dedicated NVIDIA Blackwell GPUs; BYOC/VPC | Contract / usage (GPU-hours, tokens, ACUs) | Yes, plus Anthropic API on Routers | GRPO, SFT, OPSD, VLM | Custom AI model training + dedicated serving |
| [Baseten](/tools/baseten) | NVIDIA GPUs | Per-token Model APIs; per-minute GPUs | Yes, plus Anthropic API | Training product | Your own models, autoscaled |
| [Modal](/tools/modal) | NVIDIA GPUs and CPUs | Per-second compute | Only via your own server | You run it | Custom code, batch, sandboxes |
| [Replicate](/tools/replicate) (Cloudflare) | GPUs | Per second of hardware | Not verified | Fine-tunes | The long tail of open models |

## Pick by workload

### Lowest latency: Groq or Cerebras

Both built their own inference silicon and publish per-model speeds; the catch is catalogue size. Choose Cerebras when raw output speed on a large open model is the requirement and your model is one of its two. Choose Groq for a wider production menu, including Whisper and its compound systems, plus a free plan to prototype on.

### Open-model serving and post-training: Together AI, Fireworks AI or Applied Compute

These are the [open-weight](/glossary/open-weights) clouds built around pairing serving with post-training. Choose Together AI for a broad self-serve catalogue, flexible capacity tiers and fine-tunes you can download. Choose Fireworks AI if you want self-serve serverless tokens plus reinforcement fine-tuning or Anthropic-compatible clients. Choose Applied Compute to train, serve and own custom open-weight models — pairing RL post-training (GRPO, OPSD, bring-your-own harness) directly with dedicated Blackwell serving, VPC/BYOC deployments and workload-trained model routers.

### Dedicated or custom deployments: fal, Baseten or Modal

Choose fal when you want to drop an existing vLLM or SGLang Docker server straight onto autoscaling H100, H200 or B200 GPUs with scale-to-zero, or spin up dedicated H100 SXM instances with SSH alongside a media-model stack. Choose Baseten for a managed, SOC 2/HIPAA-compliant production endpoint with per-token Model APIs for popular open models. Choose Modal when the model is one part of a larger Python job and you're happy to deploy the inference server yourself.

### Generative media: fal or Replicate

Choose fal for production image, video, audio and 3D features billed per output. Choose Replicate, part of Cloudflare since December 2025, for the breadth of its catalogue, and watch idle billing on private models.

### Routing across providers

[OpenRouter](/tools/openrouter) isn't a host: it sends your request to a model provider and, per its FAQ, passes provider pricing through with no inference markup, charging a fee when you buy credits instead. [Hugging Face](/tools/hugging-face) Inference Providers works similarly at `https://router.huggingface.co/v1`, with `:fastest`, `:cheapest` and `:preferred` suffixes; its partners include every provider on this page except Applied Compute and Modal, plus DeepInfra, and since November 16, 2026 its chat models route through OpenRouter. For a self-hosted gateway, read [LiteLLM vs OpenRouter](/guides/comparisons/litellm-vs-openrouter) and [LLM gateways compared](/guides/advanced/llm-gateways-compared). DeepInfra and SambaNova, which have no page here, also turn up in evaluations.

## The providers, one at a time

### Groq: LPU speed, now with an NVIDIA partnership

[Groq](/tools/groq) serves open models on its LPU chips through [GroqCloud](https://console.groq.com/docs/models). As of September 2026 its production models are `openai/gpt-oss-120b` (500 tokens per second on its models page), `openai/gpt-oss-20b` (1,000), Whisper Large v3 and v3 Turbo, plus `llama-3.1-8b-instant` and `llama-3.3-70b-versatile`, which are now labeled Enterprise with contact-sales pricing. Qwen, MiniMax and text-to-speech models are in preview as of September 2026, and no Mistral model is listed.

In December 2025 Groq signed a non-exclusive licensing agreement with NVIDIA for its inference technology; founder Jonathan Ross, president Sunny Madra and other team members joined NVIDIA. Groq said it "will continue to operate as an independent company" and that "GroqCloud will continue to operate without interruption." It was a license, not an acquisition. Since then Groq has named a new CEO (Adam Winter, as of June 2026), raised new funding in June and August 2026, become an NVIDIA Cloud Partner (August 2026), and said it will be among the first to deploy NVIDIA Groq 3 LPX, with no date given. How LPU and NVIDIA capacity will mix hasn't been stated.

The API is "mostly compatible" with OpenAI's client libraries at `https://api.groq.com/openai/v1`, minus `logprobs`, `logit_bias`, `top_logprobs`, `messages[].name` and `n` above 1. The free plan is rate-limited per model; the Developer plan adds higher limits plus Batch and Flex processing. Groq doesn't fine-tune: enterprise customers can serve externally trained LoRA adapters on Llama 3.1 8B only.

**Verdict:** a low-friction start for fast inference, especially GPT-OSS and Whisper, with a free plan to prove the latency gain. If you relied on Groq's Llama models, check your plan: they're enterprise-only now.

### fal: generative media, serverless autoscaling, and GPU compute

[fal](https://fal.ai) ([fal profile](/tools/fal)) is best known for generative media, offering 1,000+ image, video, audio and 3D models behind one API with SDKs for Python, JavaScript, Swift, Kotlin/Java and Dart. Model APIs bill per output (per image or per second of video), its homepage says the fal Inference Engine is "up to 10x faster", and the platform also ships LoRA training (such as FLUX LoRA) alongside Agent, Sandbox and Workflows products.

Beyond its media gallery, fal runs two infrastructure tiers for open-weight LLMs and custom models:

- **fal Serverless (custom deployments and autoscaling):** Using Direct Server Mode ([external Docker server docs](https://fal.ai/docs/documentation/development/migrate-external-docker-server)), you can deploy an existing Dockerized **vLLM** or **SGLang** server directly without rewriting your HTTP wrapper — declare `exposed_port = 8000`, `min_concurrency`, `max_concurrency` and `keep_alive` in `pyproject.toml`, then ship with `fal deploy`. Replicas scale down to zero when idle and bill per second of active execution across NVIDIA **H100 SXM** (80 GB), **H200 SXM** (141 GB) and **B200** (192 GB) [machine types](https://fal.ai/docs/documentation/deployment/machine-types), including multi-GPU configurations and automatic GPU fallback lists (for example `["GPU-H200", "GPU-B200"]`). For teams evaluating Blackwell Ultra capacity, fal also offers NVIDIA B300 serverless and reservation allocations via sales — see our comparison in [Where to Rent NVIDIA B300 GPUs in 2026](/guides/comparisons/where-to-rent-nvidia-b300-gpus-2026).
- **fal Compute (dedicated GPUs with SSH):** For persistent serving, long-running fine-tuning or batch pipelines that need predictable dedicated hardware, [fal Compute](https://fal.ai/docs/documentation/compute/index) provisions continuous `1xH100-SXM` (80 GB VRAM, 1 TB SSD) and `8xH100-SXM` (640 GB VRAM, 8 TB SSD) instances with full root SSH access and optional InfiniBand multi-node networking within the same sector, billed at fixed hourly rates.

**Verdict:** the production default for media features and a strong option when you want one platform for both generative media APIs and autoscaling custom vLLM/SGLang or dedicated H100 workloads. Because fal does not currently publish a managed per-token LLM API, treat its LLM path as bring-your-own-server (like Modal) — deploy vLLM or SGLang on fal Serverless or fal Compute for an OpenAI-compatible endpoint, or pair it with a per-token host below if you want managed chat endpoints out of the box.

### Cerebras: wafer-scale speed, small menu

[Cerebras](/tools/cerebras) ([model overview](https://inference-docs.cerebras.ai/models/overview)) describes its WSE-3T processor as "Four trillion transistors. 250 petaflops. One silicon wafer." Each chip holds model weights in 44 GB of on-chip SRAM, which the company credits for its speed. Cerebras Inference lists two production models as of September 2026: `gpt-oss-120b` at about 3,000 tokens per second and `qwen-3.8-27b` at about 1,500. Public endpoints serve "the original, unpruned versions", with weight-only quantization used only in storage.

The company went public on Nasdaq as CBRS in May 2026. In January 2026 it announced that OpenAI will deploy 750 megawatts of Cerebras systems in stages starting in 2026, and since August 2026 it has powered Ultrafast, an OpenAI API tier that runs GPT-5.6 Sol at up to 750 output tokens per second; OpenAI sells that tier, which launched in limited preview in August 2026. Its Q2 2026 results named customers including OpenAI, AWS, Cognition and Figma.

The API is OpenAI-compatible "for many common workflows" at `https://api.cerebras.ai/v1`, but `n` must be 1, images must be base64, and `gpt-oss-120b` rejects `tools` combined with `response_format`. A free trial with credits and tight limits leads to a self-serve Developer tier with 10x the free rate limits, and Enterprise adds custom weights, fine-tuning and dedicated queue priority. It's also sold through AWS Marketplace, OpenRouter, Hugging Face and Vercel.

**Verdict:** the pick when output speed on a large open model is the product requirement, as in latency-bound multi-step agents. If your model isn't on its list, it's not an option outside Enterprise custom weights.

### Together AI: the open-model cloud with the most ways to buy

[Together AI](/tools/together-ai) ([OpenAI API docs](https://docs.together.ai/docs/openai-api-compatibility)) serves open-weight chat, vision, image, audio, video, transcription, embedding, rerank and moderation models on NVIDIA GPUs up to HGX B300 and GB300 NVL72 (compared in [Where to Rent NVIDIA B300 GPUs in 2026](/guides/comparisons/where-to-rent-nvidia-b300-gpus-2026)). It sells capacity four ways: serverless per-token with a Batch API, Provisioned Throughput Units (fixed reserved capacity, priced per unit), Dedicated Inference on single-tenant GPUs, and GPU clusters.

The API is compatible with OpenAI's REST API and SDKs across chat, completions, vision, image generation, text-to-speech and embeddings at `https://api.together.ai/v1`. Fine-tuning covers LoRA (the default) and full fine-tuning with SFT and DPO, and you can deploy the result on a dedicated endpoint or download it. There's no free trial: the platform is prepaid and requires a minimum credit purchase before your first call.

**Verdict:** the best all-rounder if you want to prototype on serverless, fine-tune, and graduate to reserved or dedicated capacity without changing vendors. Downloadable fine-tunes keep you portable.

### Fireworks AI: built for customized open models

[Fireworks AI](/tools/fireworks-ai) ([serverless pricing docs](https://docs.fireworks.ai/serverless/pricing)) lists 100+ supported models across text, vision, audio, image and embeddings. Serverless bills per token across Standard, Priority and Fast tiers, batch at 50% of serverless, and dedicated deployments per GPU second with no charge for start-up time. From September 1, 2026, US-only serverless models carry a 50% premium and on-demand GPU rates went up; region-restricted deployments cost 1.5x.

Fine-tuning is the center of gravity: SFT and DPO priced per training token, reinforcement fine-tuning per GPU hour, and fine-tuned models served at base-model prices. Fireworks says over 95% of the 40 trillion-plus tokens it serves daily come from models specialized on customers' data. The API is an OpenAI drop-in and also supports Anthropic's `/v1/messages` endpoint, streaming included, at `https://api.fireworks.ai/inference` for the Anthropic SDK.

**Verdict:** the pick when you'll fine-tune or reinforcement-train an open model and serve it at scale, and one of the hosts here that accept both OpenAI- and Anthropic-style clients. Read the September 2026 pricing changes before you pin a region.

### Applied Compute: custom AI model training and inference platform

[Applied Compute](https://www.appliedcompute.com) ([Applied Compute profile](/tools/applied-compute)) is a custom AI model training and inference platform that trains open models on a company's own work, serves them, and leaves the customer owning the result. Its **Applied Compute Agent Cloud (AC2)** is a training and inference cloud for open-weight models, unifying post-training, serving, routing and continuous improvement. Founded by former OpenAI researchers Yash Patil, Rhythm Garg and Linden Li, it focuses on enterprises that want to own custom-trained models rather than call static frontier APIs.

As an inference provider for fine-tuned open-weight models, AC2 Inference deploys catalog open-weight models or promoted AC2 checkpoints onto dedicated reserved NVIDIA Blackwell GPUs by default, with fixed or concurrency-autoscaled replicas, speculative decoding for low-latency serving, North America and Europe region locking, 99.9% availability targets with custom SLAs, serverless/VPC/BYOC deployment options and per-deployment zero data retention (`--zdr`, which excludes request and response bodies from telemetry). Deployments serve OpenAI-compatible Chat Completions at `https://inference.appliedcompute.com/v1/chat/completions` using project-qualified `<project>/<name>` serving names. As of December 2026, the serving catalog in AC2's docs lists 9 open-weight models (GLM-5.3, GLM-5.3-Flash, DeepSeek-V4.1-Flash, Nemotron 3 Ultra, Nemotron 3.5 Lightning, GPT-OSS 120B, Qwen3.8-27B, Qwen3.6-35B-A3B, plus Kimi K3 with bring-your-own weights), while AC2 training lists 18 self-serve models across GRPO, SFT, on-policy self-distillation (OPSD) and VLM training, with Bring Your Own Harness (BYOH) and downloadable Hugging Face checkpoints. Separate **AC2 Routers** (in private beta as of December 2026) sit in front of deployments to cut inference costs at scale, with decision-model, custom classifier, weighted or shadow policies, and accept OpenAI (`https://router.appliedcompute.com/v1`) and Anthropic Messages requests (`https://router.appliedcompute.com/anthropic/rtr_<router-id>`, forwarded unchanged to targets that support that API).

On November 2, 2026, Applied Compute announced it had reached a $100 million annualized revenue run rate in under 18 months, with customers including Microsoft, DoorDash, Shopify, Harvey, Cognition and Clay, and that it serves more than 1 trillion tokens a day on AC Inference. It also announced a $350 million raise at a $3.25 billion valuation with NVIDIA participating. Its published case studies report a Benchling model finishing 11 points above the strongest frontier model evaluated, Harvey reaching better quality at less than half the inference cost, and a custom router cutting Clay's inference costs by up to 47 percent, all company-reported figures. On November 18, 2026, Palo Alto Networks announced a definitive agreement to acquire Applied Compute in an all-stock transaction valued at $4.5 billion (subject to adjustments; expected to close in Palo Alto Networks' fiscal Q3 2027), saying Applied Compute will continue serving AI-native and enterprise customers while CEO Yash Patil will become Co-Chief AI Officer upon close.

**Verdict:** Best for AI-native companies and enterprise AI teams that want to train, run and own models that outperform frontier models on their specific task. It pairs RL post-training and bring-your-own harnesses with dedicated Blackwell serving, VPC/BYOC control and SOC 2 / ISO 42001 certifications. There is no self-serve sign-up (AC2 cluster access goes through an Applied Compute contact), and the inference page shows only illustrative list prices, so smaller teams wanting instant pay-as-you-go tokens are better served by Together AI or Fireworks AI, and buyers signing multi-year deals should track the pending Palo Alto Networks acquisition.

### Baseten: your models, run as a production service

[Baseten](/tools/baseten) sells Dedicated Inference for models you bring, [Model APIs](https://docs.baseten.co/development/model-apis/overview) for popular open models, and Training. The Model APIs are OpenAI- and Anthropic-compatible, per token, at `https://inference.baseten.co/v1`. Dedicated deployments bill per minute of GPU time, T4 through B200; you package models with Truss, its open-source (MIT) framework, and deployments autoscale down to zero. New accounts get credits to experiment, and Baseten is SOC 2 Type II certified and HIPAA compliant.

**Verdict:** the managed middle ground between a token API and your own Kubernetes: bring a fine-tuned or custom model and get an autoscaling, compliant endpoint, with Model APIs for everything you don't need to host.

### Modal: programmable GPUs for everything around the model

[Modal](/tools/modal) ([pricing](https://modal.com/pricing)) is serverless compute billed per second, from T4 to B300 GPUs (compared in [Where to Rent NVIDIA B300 GPUs in 2026](/guides/comparisons/where-to-rent-nvidia-b300-gpus-2026)) plus CPU and memory. You declare the container image and GPU in Python, and Modal runs functions, web endpoints, batch jobs and Sandboxes for untrusted code. There's no hosted model catalogue: you deploy an inference server such as vLLM yourself, and the [scaffold-vllm-config](/commands/scaffold/scaffold-vllm-config) command generates a serving config with an OpenAI-compatible endpoint. Plans are Starter (with monthly free credits), Team and Enterprise.

**Verdict:** the choice when the model sits inside a larger Python workload, such as batch embedding, evaluation, RL loops or agent sandboxes, and you want per-second GPUs without Kubernetes. For plain tokens from a popular open model, a per-token host is less work.

### Replicate: the long tail, now part of Cloudflare

[Replicate](/tools/replicate) ([now part of Cloudflare](https://replicate.com/blog/replicate-cloudflare)) runs community and official image, video, audio and language models behind one API; Cloudflare cites 50,000+ models and fine-tunes. You package your own with Cog (Apache-2.0), and billing is per second of hardware, from CPU to H100.

Cloudflare announced the acquisition in November 2025 and closed it on December 1, 2025. Replicate said it would carry on as a distinct brand and that "The API isn't changing." By April 2026 the team had joined Cloudflare's AI Platform team, and Cloudflare is moving Replicate's models onto its own infrastructure and into AI Gateway, with Workers AI deployment promised "soon". Watch private models: most run on dedicated hardware and bill for setup and idle time, except "fast booting fine-tunes".

**Verdict:** the place to try an unusual open model in minutes. For steady private workloads, compare the idle-time bill against Baseten or Modal, and follow the Cloudflare integration if you already use Workers AI.

## OpenAI-compatible endpoints at a glance

| Provider | Base URL | Notes |
| --- | --- | --- |
| Groq | `https://api.groq.com/openai/v1` | Mostly compatible; no logprobs, logit_bias or n above 1 |
| fal Serverless | Your own deployment | Deploy your own vLLM or SGLang Docker server via Direct Server Mode |
| Cerebras | `https://api.cerebras.ai/v1` | n must be 1; base64 images only |
| Together AI | `https://api.together.ai/v1` | Chat, vision, images, TTS, embeddings |
| Fireworks AI | See its docs | Anthropic SDK base: `https://api.fireworks.ai/inference` |
| Applied Compute | `https://inference.appliedcompute.com/v1` | Project-qualified serving names; AC2 Routers (private beta) use `https://router.appliedcompute.com/v1` and pass through Anthropic Messages at `https://router.appliedcompute.com/anthropic/rtr_<router-id>` |
| Baseten Model APIs | `https://inference.baseten.co/v1` | Also Anthropic-compatible |
| Hugging Face router | `https://router.huggingface.co/v1` | Routes to partner providers |
| Modal | Your own deployment | For example, a vLLM server |
| Replicate | Not verified | Per-second hardware billing; OpenAI compatibility unverified |

Compatible rarely means identical: test the parameters your code actually sends, especially tool calling with structured output and image inputs, before you swap a base URL.

## What changed in 2026

- **Groq:** the NVIDIA licensing deal (December 2025), a new CEO by June 2026, new funding in June and August 2026, NVIDIA Cloud Partner status, and Llama models moved to Enterprise.
- **Replicate:** Cloudflare's acquisition closed on December 1, 2025, and the team merged into Cloudflare's AI Platform team by April 2026.
- **Cerebras:** the OpenAI partnership (January 2026), the Nasdaq IPO as CBRS (May 2026), and OpenAI's Ultrafast tier (August 2026).
- **Together AI:** a Series C (July 2026), with Provisioned Throughput Units now on the pricing page.
- **Fireworks AI:** a Series D (July 2026), then a US-only serverless premium and higher on-demand GPU rates from September 1, 2026.
- **Applied Compute:** launched AC2 in private beta (August 2026), reported a $100M annualized run rate and a $350M raise at a $3.25B valuation with NVIDIA participating (November 2, 2026), and agreed to be acquired by Palo Alto Networks for $4.5B in stock (November 18, 2026, expected to close in Palo Alto Networks' fiscal Q3 2027).
- **Baseten:** a Series E (January 2026) and a Series F, with Blaxel joining.
- **Modal:** a Series C (May 2026). **fal:** a Series D (December 2025).

## How to evaluate providers on your own workload

1. **Fix the model and prompts.** Use the same model, prompts and max tokens everywhere, and ask each provider what precision it serves.
2. **Measure under your concurrency:** time to first token, output tokens per second and p95 latency with your real parallelism. Headline speeds don't show tail latency under your load.
3. **Hit the rate limits on purpose.** Groq's free plan allows 30 requests per minute on `openai/gpt-oss-120b` and Cerebras's trial allows 5, so test the tier you'll actually buy.
4. **Send your real request shapes.** Tool calls, JSON output, images and logprobs expose compatibility gaps that a hello-world prompt hides.
5. **Cost per completed task, not per token.** Include cached-token discounts, batch pricing, retries, idle time on dedicated hardware and regional premiums, with rates from each tool page.
6. **Wire a fallback before launch.** The [provider fallback wrapper](/skills/api/provider-fallback-wrapper) skill adds timeouts, bounded retries and an alternate provider, and the [model router designer](/skills/data/model-router-designer) skill sends easy requests to cheaper models behind an eval gate.

## How to choose

- **Latency is the product:** Cerebras if your model is on its list, otherwise Groq.
- **You want open models with fine-tuning or post-training:** Together AI for flexible capacity, Fireworks AI for self-serve reinforcement fine-tuning and Anthropic-compatible clients, or Applied Compute to train, run and own custom open-weight models with RL post-training (GRPO, OPSD, BYOH), dedicated Blackwell serving and VPC/BYOC deployment.
- **You have your own model or vLLM/SGLang container:** fal Serverless for scale-to-zero Docker servers on H100–B200 (or fal Compute for dedicated H100s with SSH), Baseten for a managed endpoint, Modal for Python-first control.
- **You generate images, video or audio:** fal for production, Replicate (Cloudflare-owned since December 2025) for breadth.
- **You want several of them:** a router such as [OpenRouter](/tools/openrouter) or a self-hosted gateway, compared in [LiteLLM vs OpenRouter](/guides/comparisons/litellm-vs-openrouter).

If you're weighing any of these against your own GPUs, read [self-host vs API](/guides/mlops/self-host-vs-api-llm) first, and hand the serving work to the [LLM inference engineer](/agents/data-ai/llm-inference-engineer) agent when you make the move.
