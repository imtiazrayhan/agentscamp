---
title: "The Best LLM Inference Providers in 2027: Groq, Together, Fireworks, Applied Compute, Baseten and More"
description: "2027 LLM inference providers (checked Dec 30, 2026): Groq, fal, Cerebras, Together, Fireworks, Applied Compute, Telnyx, Wafer, Baseten, Modal & Replicate."
seoTitle: "Best LLM Inference Providers (2027): Groq Alternatives Compared"
author: "Imtiaz Rayhan"
date: "2026-09-11"
updated: "2026-12-30"
reviewed: "2026-12-30"
depth: "standard"
color: "green"
topics: ["mlops-ai-infra", "llm-app-dev"]
audience: ["ai-engineers"]
tags: ["comparison", "best-of", "inference", "llm-api", "open-models", "gpu"]
keywords: ["groq alternatives", "groq competitors", "best llm inference providers 2027", "together ai alternatives", "fireworks ai alternatives", "baseten alternatives", "replicate alternatives", "fal alternatives", "applied compute", "best llm inference providers"]
summary: "Checked Dec 30, 2026 for 2027: match inference hosts to your bottleneck. Cerebras and Groq cut agent turn times from ~19s to 0.5–3s on small menus; Together AI, Fireworks, and Applied Compute pair open serving with fine-tuning/RL; fal, Baseten, and Modal run BYO vLLM/SGLang or media; Telnyx & Wafer focus on region pinning/ZDR; Replicate covers long-tail media."
keyTakeaways:
  - "Choose by workload, not leaderboard: raw speed (Groq, Cerebras), generative media plus autoscaling custom servers (fal), catalogue and fine-tuning (Together AI, Fireworks AI), custom AI model training with dedicated serving (Applied Compute), or your own model endpoints (Baseten, Modal)."
  - "Do the latency math before paying for custom silicon: generating a 1,500-token code diff takes ~18.8s at 80 tok/s, ~3.0s on Groq gpt-oss-120b (500 tok/s), and ~0.5s on Cerebras (3,000 tok/s)—transformative for multi-turn voice/coding loops, irrelevant for async batch jobs."
  - "'OpenAI-compatible' rarely means drop-in identical: Groq drops logprobs/logit_bias/n>1, Cerebras gpt-oss-120b rejects tools combined with response_format, Fireworks, Baseten, and Applied Compute's AC2 Routers also speak Anthropic's Messages API, and fal Serverless and Modal expose an endpoint once you deploy your own vLLM or SGLang server."
  - "Ownership and pricing shifted hard in 2025–2026: NVIDIA licensed Groq's inference tech (Dec 2025; Groq Llama models are now Enterprise-only), Cloudflare acquired Replicate (Dec 2025), Cerebras IPO'd (May 2026), Fireworks added a 50% US-only serverless surcharge (Sept 2026), and Palo Alto Networks agreed to acquire Applied Compute for $4.5B (Nov 18, 2026)."
  - "fal is no longer media-only: fal Serverless runs external Dockerized vLLM/SGLang servers with scale-to-zero on H100/H200/B200 GPUs alongside dedicated H100 SSH instances on fal Compute; its per-token LLM access runs mainly through a hosted OpenRouter endpoint."
  - "Watch hidden billing traps: Together AI has no free trial (prepaid minimum required), Fireworks charges 1.5x for US-only region pinning, and Replicate private models bill for hardware idle time unless using fast-booting fine-tunes."
  - "Always put a router or fallback wrapper in front of any open-model host so rate limits, precision drift, or regional surcharges stay a config change."
faq:
  - q: "What are the best Groq alternatives?"
    a: "Cerebras is the closest speed rival—listing ~3,000 tokens/sec on gpt-oss-120b and ~1,500 on qwen-3.8-27b on a two-model public menu. For broad open-weight catalogues and fine-tuning, choose Together AI or Fireworks AI; for deploying your own vLLM or SGLang containers on autoscaling or dedicated GPUs, pick fal Serverless, Baseten, or Modal."
  - q: "When does custom inference silicon (Groq / Cerebras) actually matter?"
    a: "When output generation time dominates interactive UX—voice agents, real-time autocomplete, or 10-step agent loops where waiting 15–20 seconds per turn adds up to minutes. Generating 1,500 tokens at 80 tok/s takes ~18.8 seconds versus 3.0 seconds on Groq (500 tok/s) or 0.5 seconds on Cerebras (3,000 tok/s). For offline batch jobs or long-prefill RAG where TTFT dominates, standard NVIDIA GPU hosts usually win on catalogue and price."
  - q: "What are the best alternatives to Together AI?"
    a: "Fireworks AI is the closest peer—serverless tokens, dedicated GPU-second deployments, SFT/DPO/RFT fine-tuning, and Anthropic Messages compatibility. Enterprise teams pairing custom RL post-training (GRPO, OPSD, BYOH) with dedicated Blackwell serving should evaluate Applied Compute; teams bringing their own vLLM/SGLang servers can run fal Serverless, Baseten, or Modal."
  - q: "Did NVIDIA acquire Groq?"
    a: "No. In December 2025 Groq signed a non-exclusive inference technology licensing agreement with NVIDIA while its founder and several leaders joined NVIDIA. Groq remains an independent company and NVIDIA Cloud Partner running GroqCloud—though its Llama models moved to Enterprise contact-sales tiers."
  - q: "What happened to Replicate?"
    a: "Cloudflare closed its acquisition of Replicate on December 1, 2025 and merged the team into Cloudflare's AI Platform by April 2026. The Replicate brand and API continue while models migrate onto Cloudflare infrastructure and AI Gateway."
  - q: "What are the best alternatives to fal and Replicate?"
    a: "For production generative media (image/video/audio/3D), fal (1,500+ models billed per output) and Replicate (50,000+ community models billed per hardware second) are each other's closest peers. For deploying custom Dockerized vLLM/SGLang servers on autoscaling H100–B200 GPUs, fal Serverless competes directly with Modal and Baseten."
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
  - title: "Telnyx Inference"
    url: "https://telnyx.com/products/inference"
    publisher: "Telnyx"
  - title: "Telnyx Inference models"
    url: "https://developers.telnyx.com/docs/inference/models"
    publisher: "Telnyx"
  - title: "Telnyx Inference API pricing"
    url: "https://telnyx.com/pricing/inference-api"
    publisher: "Telnyx"
  - title: "Telnyx Inference regions and availability"
    url: "https://developers.telnyx.com/docs/inference/models/regions"
    publisher: "Telnyx"
  - title: "Wafer"
    url: "https://www.wafer.ai"
    publisher: "Wafer"
  - title: "Wafer live model catalog"
    url: "https://pass.wafer.ai/v1/models"
    publisher: "Wafer"
  - title: "Wafer published pricing JSON"
    url: "https://www.wafer.ai/pricing.json"
    publisher: "Wafer"
  - title: "Wafer Serverless Zero Data Retention"
    url: "https://docs.wafer.ai/serverless/zero-data-retention.md"
    publisher: "Wafer"
  - title: "Wafer Reserved Throughput"
    url: "https://docs.wafer.ai/serverless/reserved-throughput.md"
    publisher: "Wafer"
  - title: "Auto Routing is now available on AI Gateway"
    url: "https://vercel.com/changelog/auto-routing-now-available-on-ai-gateway"
    publisher: "Vercel"
related: ["tool:groq", "tool:fal", "tool:cerebras", "tool:together-ai", "tool:fireworks-ai", "tool:applied-compute", "tool:baseten", "tool:modal", "tool:replicate", "tool:openrouter", "guide:llm-api-pricing-2026", "guide:self-host-vs-api-llm", "guide:llm-gateways-compared"]
---

Picking an LLM inference host off a tokens-per-second leaderboard is an easy way to paint yourself into a corner. Custom silicon hits jaw-dropping decode speeds—generating a 1,500-token code diff drops from **~18.8 seconds** on an 80 tok/s GPU endpoint down to **3.0 seconds on Groq** (`gpt-oss-120b` at 500 tok/s) and **0.5 seconds on Cerebras** (3,000 tok/s)—until you discover your required model isn't on its two-model menu, or `tools` + `response_format` throws a 400 error.

Split the market entering **2027** (checked **December 30, 2026**) into four actual jobs instead: **ultra-low-latency custom silicon** ([Groq](/tools/groq), [Cerebras](/tools/cerebras)), **managed open-weight clouds** ([Together AI](/tools/together-ai), [Fireworks AI](/tools/fireworks-ai), and [Applied Compute](/tools/applied-compute) with post-training, plus [Telnyx Inference](https://telnyx.com/products/inference) for per-token region-pinned serving and [Wafer](https://www.wafer.ai) for default-ZDR open-weight agent workloads), **bring-your-own-container GPU clouds** ([fal](/tools/fal), [Baseten](/tools/baseten), [Modal](/tools/modal)), and **long-tail media hosting** ([Replicate](/tools/replicate), owned by Cloudflare). Within those groups, pick fal when you need media APIs and autoscaling or dedicated GPUs from one vendor, and Applied Compute when you want custom AI model training (RL post-training) paired with dedicated Blackwell serving and workload-trained routers. For exact per-million-token rates across hosts, cross-reference [LLM API pricing](/guides/advanced/llm-api-pricing-2026).

## Eleven providers compared (2027)

*Checked December 30, 2026 against provider model catalogs, API compatibility docs, and pricing pages.*

| Provider | Hardware | Billing model | API compatibility | Post-training / fine-tuning | Real strength |
| --- | --- | --- | --- | --- | --- |
| [Groq](/tools/groq) | LPU (+ planned NVIDIA) | Per token; rate-limited free tier | OpenAI *(drops `logprobs`, `logit_bias`, `n>1`)* | Enterprise LoRA on Llama 3.1 8B only | Fast GPT-OSS & Whisper |
| [fal](/tools/fal) | NVIDIA H100, H200, B200 (+ B300 via sales) | Per output (media); per sec (Serverless); hourly (Compute) | BYO vLLM/SGLang Docker server | LoRA + full SSH training on Compute | Media APIs, autoscaling custom servers, dedicated H100s |
| [Cerebras](/tools/cerebras) | Wafer-scale WSE-3T | Per token; free trial credits | OpenAI *(`n=1`; no `tools`+`response_format` on 120B)* | Enterprise custom only | Highest raw decode speed |
| [Together AI](/tools/together-ai) | NVIDIA GPUs (up to B300 / GB300) | Serverless, batch, PTUs, dedicated, clusters | Full OpenAI | LoRA, full SFT, DPO *(downloadable)* | Broadest self-serve buying options |
| [Fireworks AI](/tools/fireworks-ai) | NVIDIA GPUs | Serverless, batch (50%), GPU-second dedicated | OpenAI **+ Anthropic `/v1/messages`** | SFT, DPO, reinforcement fine-tuning (RFT) | Customized open models at scale |
| [Applied Compute](/tools/applied-compute) | Dedicated NVIDIA Blackwell; VPC/BYOC | Enterprise contract / GPU-hours / tokens | OpenAI **+ Anthropic** (on AC2 Routers) | GRPO, SFT, OPSD, VLM, BYOH | Custom AI model training + dedicated serving you own |
| [Telnyx Inference](https://telnyx.com/products/inference) | Telnyx-owned GPUs, including NVIDIA B300 | Per token; Flex, Default and Priority tiers | OpenAI **+ Anthropic `/v1/messages`** | Jobs no longer served, per its API docs | Per-token open models with strict region pinning |
| [Wafer](https://www.wafer.ai) | Managed GPUs (Wafer-run deployments) | Per token (prepaid credits); Reserved Throughput (committed TPM); Dedicated replicas | OpenAI Chat + stateless Responses **+ Anthropic `/v1/messages`** | None (inference-only) | Open-weight agent workloads with default ZDR & committed TPM |
| [Baseten](/tools/baseten) | NVIDIA T4–B200 | Per-token Model APIs; per-min dedicated GPUs | OpenAI **+ Anthropic** (Model APIs) | Managed Training | SOC 2/HIPAA managed custom endpoints |
| [Modal](/tools/modal) | NVIDIA T4–B300 + CPUs | Per-second compute; free monthly Starter credits | BYO server (`vLLM`/`SGLang`) | You run it in Python | Programmable GPUs, batch jobs, sandboxes |
| [Replicate](/tools/replicate) *(Cloudflare)* | GPUs (moving onto Cloudflare infra) | Per second of hardware | Custom API (OpenAI compat unverified) | Fine-tunes via Cog | 50,000+ long-tail open media models |

## The eleven providers, one at a time

### Groq: fast GPT-OSS and Whisper, watch the Llama tier move

[Groq](/tools/groq) remains an independent company (and NVIDIA Cloud Partner as of August 2026) following its December 2025 non-exclusive inference licensing agreement with NVIDIA. On [GroqCloud](https://console.groq.com/docs/models), its self-serve production lineup centers on `openai/gpt-oss-120b` (~500 tok/s), `openai/gpt-oss-20b` (~1,000 tok/s), and Whisper Large v3 / v3 Turbo—while `llama-3.1-8b-instant` and `llama-3.3-70b-versatile` moved behind **Enterprise contact-sales** gates, and Qwen/MiniMax/TTS sat in preview as of December 2026.

Check API edge cases before swapping base URLs to `https://api.groq.com/openai/v1`: Groq rejects `logprobs`, `logit_bias`, `top_logprobs`, `messages[].name`, and `n > 1`, and its free plan caps `gpt-oss-120b` at 30 RPM.

**Pick it** for fast voice transcription (Whisper) or low-latency GPT-OSS loops with a clean free prototyping tier. **Skip it** if you need broad frontier open weights (DeepSeek, Qwen4, Kimi), logprobs, or self-serve Llama access.

### fal: generative media, serverless autoscaling, and GPU compute

[fal](https://fal.ai) ([profile](/tools/fal)) owns production generative media: 1,500+ image, video, audio, and 3D models behind one API, billed cleanly per output (per image or per second of video), with clients for Python, JavaScript/TypeScript, Swift, Java, Kotlin, and Dart. Its homepage puts the fal Inference Engine at "up to 10x faster", and the platform also ships LoRA training plus fal Agent, Sandbox, and Workflows products.

What many LLM engineers still miss is that fal runs two infrastructure tiers for open-weight LLMs and custom models:

- **fal Serverless (custom deployments and autoscaling):** With [Direct Server Mode](https://fal.ai/docs/documentation/development/migrate-external-docker-server) you drop an existing Dockerized **vLLM** or **SGLang** server straight on without rewriting your HTTP wrapper: declare `exposed_port`, `min_concurrency`, `max_concurrency`, and `keep_alive` in `pyproject.toml`, then run `fal deploy`. Runners scale down to zero when idle and bill per second across NVIDIA **H100 SXM** (80 GB), **H200 SXM** (141 GB), and **B200** (192 GB) [machine types](https://fal.ai/docs/documentation/deployment/machine-types), including multi-GPU setups and automatic GPU fallback lists like `["GPU-H200", "GPU-B200"]`. fal's own [vLLM and SGLang walkthrough](https://fal.ai/docs/examples/serverless/serve-llm-vllm-sglang) puts an open model behind an OpenAI-compatible API you call with the OpenAI SDK. B300 capacity is also on offer, set up through sales; we price it in [Where to Rent NVIDIA B300 GPUs](/guides/comparisons/where-to-rent-nvidia-b300-gpus).
- **[fal Compute](https://fal.ai/docs/documentation/compute/index) (dedicated GPUs with SSH):** For persistent serving, long fine-tuning runs, or batch pipelines, you get always-on `1xH100-SXM` (80 GB VRAM, 1 TB SSD) and `8xH100-SXM` (640 GB VRAM, 8 TB SSD) instances with SSH access, optional InfiniBand between 8-GPU nodes in the same sector, and fixed hourly rates.

**Pick it** as the production default for media features, and as a strong option when you want one platform for generative media APIs plus autoscaling vLLM/SGLang servers or dedicated H100s. **Skip it** if your main need is a per-token LLM chat catalogue on the provider's own GPUs: fal offers pay-per-token chat through an [OpenRouter endpoint](https://fal.ai/models/openrouter/router), and its own LLM path is bring-your-own-server (like Modal).

### Cerebras: unmatched decode speed on a tiny menu

Publicly traded since May 2026 (Nasdaq: CBRS) and powering OpenAI's Ultrafast tier, [Cerebras](/tools/cerebras) keeps weights inside 44 GB of on-chip SRAM on its WSE-3T wafer—delivering roughly **3,000 tokens/sec on `gpt-oss-120b`** and **1,500 tokens/sec on `qwen-3.8-27b`** on its core public [catalogue](https://inference-docs.cerebras.ai/models/overview) (plus a time-boxed December evaluation window through **January 13, 2027** for Thinking Machines Lab's multimodal `Inkling 2 Small` at ~2,000 tok/s and `$0.19/$1.50` per 1M, alongside disaggregated AMD prefill + CS-3 decode infrastructure).

Two caveats catch engineers fast: the permanent public menu stays tiny (custom weights require Enterprise), and `https://api.cerebras.ai/v1` enforces `n = 1`, base64-only images, and **rejects `tools` combined with `response_format` on `gpt-oss-120b`**. Trial limits are tight (5 RPM), so test on Developer tier (10× limits) or via OpenRouter / AWS Marketplace.

**Pick it** when sub-second decode speed on `gpt-oss-120b` or `qwen-3.8-27b` makes or breaks interactive UX (real-time voice or multi-step code agents). **Skip it** if you rely on structured-output tool calls on `gpt-oss-120b` or need broad permanent open-weight variety.

### Together AI: most flexible capacity ladder, no free trial

[Together AI](/tools/together-ai) gives you the cleanest graduation path without changing vendors: start on serverless per-token + Batch API across a broad catalogue (chat, vision, embeddings, rerank, audio, media—including December 2026 NVFP4 `-fast` and `-spot` serving modes for `DeepSeek-V4.1-Flash-1214` at `$0.24/$0.96` standard and `$0.48/$1.92` fast, plus a GA Organization billing usage API), step up to Provisioned Throughput Units (PTUs), or move to single-tenant Dedicated Inference and HGX B300 / GB300 NVL72 clusters (compared in [Where to Rent NVIDIA B300 GPUs](/guides/comparisons/where-to-rent-nvidia-b300-gpus)). LoRA and full SFT/DPO fine-tunes stay downloadable, preventing lock-in. The small annoyance: **there is no free trial**—you must fund a minimum prepaid balance before your first request.

**Pick it** when you want one OpenAI-compatible host (`https://api.together.ai/v1`) that scales cleanly from serverless prototyping to reserved GPUs with portable fine-tunes. **Skip it** if you need Anthropic `/v1/messages` compatibility or zero-card experimentation.

### Fireworks AI: fine-tuned serving + Anthropic SDK compatibility

[Fireworks AI](/tools/fireworks-ai) hosts 100+ models across Standard, Priority, Ultra-fast preview (added December 2026 for `GLM-5.3-Flash` and `DeepSeek-V4.1-Flash-1214`), 50%-off Batch, and expanded **Spot / Flex** interruptible tiers, plus per-GPU-second dedicated deployments that skip billing for cold-start boot time. Its differentiator is post-training at scale—SFT, DPO, and reinforcement fine-tuning (RFT, now shifted off legacy GLM-5.3 onto GLM-5.3-Flash and DeepSeek-V4.1-Flash) served back at base-model prices—and dual protocol support: it speaks both OpenAI and **Anthropic's `/v1/messages` API** (`https://api.fireworks.ai/inference`), letting Anthropic SDK / Claude-shaped apps route straight to open weights.

Watch one September 1, 2026 pricing trap: **US-only serverless models and region-pinned deployments carry a 50% (1.5×) surcharge**, alongside higher on-demand GPU rates. Check regional compliance cost before committing.

**Pick it** if you plan to run RFT/DPO fine-tunes at production volume or want drop-in Anthropic SDK compatibility on open models. **Skip it** if strict US-only residency blows up your unit economics compared to flat-rate rivals.

### Applied Compute: custom AI model training and inference platform

[Applied Compute](https://www.appliedcompute.com) ([profile](/tools/applied-compute)) trains open models on a company's own work, serves them, and leaves the customer owning the result. Its **Applied Compute Agent Cloud (AC2)** puts post-training, serving, routing, and continuous improvement for open-weight models in one cloud. Founded by former OpenAI researchers Yash Patil, Rhythm Garg, and Linden Li, it's aimed at enterprises that want to own custom-trained models rather than call static frontier APIs.

- **Training:** 26 self-serve entries as of December 2026 (19 models, seven of them with a vision variant, from Qwen3-4B up to Kimi K3.1 Pro) across GRPO, SFT, on-policy self-distillation (OPSD), and VLM training, with Bring Your Own Harness (BYOH) and downloadable Hugging Face checkpoints.
- **Serving (AC2 Inference):** Catalog models or your promoted checkpoints run on dedicated reserved NVIDIA Blackwell GPUs by default, with fixed or concurrency-autoscaled replicas, speculative decoding, North America or Europe region locking, a 99.9% availability target with custom SLAs, VPC/BYOC options, and per-deployment zero data retention (`--zdr`). The [catalog](https://docs.appliedcompute.com/platform/serving/models.md) lists 9 open-weight models: GLM-5.3, GLM-5.3-Flash, DeepSeek-V4.1-Flash, Nemotron 3 Ultra, Nemotron 3.5 Lightning, GPT-OSS 120B, Qwen3.8-27B, Qwen3.6-35B-A3B, and Kimi K3 with bring-your-own weights. You call deployments through OpenAI-compatible Chat Completions with a `<project>/<name>` serving name.
- **Routing (AC2 Routers, private beta):** One stable endpoint in front of several deployments, with decision-model, custom classifier, weighted, or shadow policies to cut inference cost at scale. Routers accept OpenAI Chat Completions and Responses requests, plus Anthropic Messages passed through to targets that support that API.

The published case studies are company-reported but specific: a Benchling model scoring 71.8% on a wet-lab protocol benchmark, 11 points above the strongest frontier model evaluated; a Harvey model that beat frontier models on answer quality for document review at 54.8% lower cost per cell than Claude Sonnet 5; and a custom router that cut Clay's agent inference costs by up to 47%.

On the business side, Applied Compute reported a $100M annualized run rate on November 2, 2026, reached in under 18 months, with customers including Microsoft, Shopify, DoorDash, Harvey, Cognition, and Clay, more than 1 trillion tokens a day on AC Inference, and a $350M raise at a $3.25B valuation with NVIDIA participating. On **November 18, 2026 Palo Alto Networks agreed to acquire it for $4.5B in stock** (expected close: PANW fiscal Q3 2027) and said it will keep serving AI-native and enterprise customers.

**Pick it** if you're an AI-native company or enterprise AI team that wants to train, run, and own models that beat frontier models on your specific task, with RL post-training, dedicated Blackwell serving, VPC/BYOC control, and SOC 2 / ISO 42001 certifications. **Skip it** if you want instant self-serve tokens (access goes through an Applied Compute contact, so use Together or Fireworks) or need multi-year independent-vendor certainty while the Palo Alto Networks acquisition closes.

### Telnyx Inference: open models on GPUs Telnyx owns

[Telnyx Inference](https://telnyx.com/products/inference) serves a short list of open-weight models from its own GPUs, billed per token with no minimum. As of December 2026 that includes GLM-5.3, Kimi K3, MiniMax-M3, DeepSeek V4.1 Flash, Qwen 3.8 27B and Gemma 4 ([full list](https://developers.telnyx.com/docs/inference/models)). It accepts both OpenAI and Anthropic-style requests, so many apps only need a new base URL, key and model name. With the Anthropic SDK, you also have to send your Telnyx key as a Bearer header.

- **You choose speed or cost per request.** Set `service_tier` to Flex, Default or Priority. Only some models offer Flex or Priority, and the [price gap](https://telnyx.com/pricing/inference-api) can be large: in December 2026, Priority costs twice the Default rate for Kimi K2.6 and ten times for GLM-5.3-Flash.
- **You can pin a request to one region.** Telnyx runs models in the US, Europe, Australia and the UAE. By default it aims for the nearest region but doesn't guarantee it. Add `region` and `mode: "strict"`, call that region's own address, and the model either [runs there or the request fails](https://developers.telnyx.com/docs/inference/models/regions). This covers the model run, not logging or billing, and not every model is in every region.
- **Storage depends on the endpoint.** Chat Completions doesn't store prompts or replies. The Responses endpoint stores conversations.

**Pick it** if you want pay-per-token open models with strict region control, or you already use Telnyx for calls or messaging. **Skip it** if you need a broad catalogue (the list is about a dozen chat models) or fine-tuning, which Telnyx's API docs say is no longer served.

### Wafer: open-weight agent inference with default ZDR and Reserved Throughput

[Wafer](https://www.wafer.ai) focuses on serverless and dedicated inference for open-weight models suited to agent loops. As of December 2026, its public catalog at `GET https://pass.wafer.ai/v1/models` (no API key required; list prices published in JSON at `https://www.wafer.ai/pricing.json`) spans 15 model IDs across GLM-5.2/5.3/5.4, Kimi-K3 / Kimi-K3.1-Pro, DeepSeek-V4-Pro / DeepSeek-V4.1-Flash, Qwen3.8-27B / Qwen4-35B-A3B, and Ergo.

- **Three protocols on one host:** OpenAI Chat Completions is the primary API (`https://pass.wafer.ai/v1`), alongside a stateless OpenAI Responses endpoint (`/v1/responses`, which does not store conversations server-side) and an Anthropic Messages endpoint (base URL `https://pass.wafer.ai`, accepting `x-api-key` or `Bearer` for Anthropic SDKs and Claude Code using Wafer model IDs). Note that some models reason by default — set `reasoning_effort: "none"` when you do not want reasoning tokens, since reasoning counts toward `max_tokens` and bills as output.
- **Default Zero Data Retention and compliance:** Every Wafer Serverless request runs with [Zero Data Retention](https://docs.wafer.ai/serverless/zero-data-retention.md) on by default (no header needed), never falls back to third-party providers, and keeps prompt-prefix KV caches strictly in GPU/server memory rather than disk. Sending to `https://us.pass.wafer.ai` restricts serving to US infrastructure. Wafer holds a SOC 2 Type 2 report and signs BAAs for PHI workloads over provisioned direct BAA endpoints (not every serverless model is BAA-eligible).
- **Capacity ladder without managing GPUs:** Serverless bills per token against prepaid credits (returning `402 insufficient_credits` if balance cannot cover a request's maximum possible cost; opt-in dynamic market pricing is also available on select models). Wafer does not publish fixed RPM/TPM caps — busy models shed excess traffic with `429 server_overloaded` and `Retry-After` instead of queueing. For steady workloads, [Reserved Throughput](https://docs.wafer.ai/serverless/reserved-throughput.md) commits per-model `uncached_input_tpm` (cache reads do not count against it) and `output_tpm` on the same serverless API and per-token billing; Dedicated endpoints add autoscaling min/max replica controls under contract.
- **Agent-readable setup surface:** Wafer exposes a keyless docs MCP server (`https://docs.wafer.ai/mcp`), an agent skill (`https://docs.wafer.ai/skill.md`), and `llms.txt` alongside the public model catalog and pricing JSON so coding agents can wire integrations without guessing endpoints or model IDs.

**Pick it** if you run open-weight agent workloads (GLM, Kimi, DeepSeek, Qwen) where prompt caching, default ZDR, dual OpenAI/Anthropic compatibility, and committed TPM without sizing GPUs matter. **Skip it** if you need self-serve fine-tuning or RL post-training, generative image/video models, or fixed published RPM/TPM tiers without reserving throughput.

### Baseten & Modal: managed endpoints vs programmable Python GPUs

- **[Baseten](/tools/baseten)** splits cleanly between **Model APIs** (per-token OpenAI + Anthropic-compatible endpoints at `https://inference.baseten.co/v1`) and **Dedicated Inference** (per-minute T4–B200 autoscaling down to zero via open-source MIT `Truss`), backed by SOC 2 Type II and HIPAA compliance.
- **[Modal](/tools/modal)** bills per-second T4–B300 GPUs and CPUs straight from Python decorators (with free monthly Starter credits), excelling when inference sits inside batch pipelines, eval loops, RL training, or untrusted code sandboxes—use our [scaffold-vllm-config](/commands/scaffold/scaffold-vllm-config) command to stand up an OpenAI-compatible vLLM endpoint fast.

**Pick Baseten** when you want managed SOC 2/HIPAA endpoints for custom weights plus ready-made Model APIs. **Pick Modal** when GPU inference is one step inside a broader Python batch/sandbox codebase.

### Replicate (now Cloudflare): long-tail exploration, watch idle billing

Acquired by [Cloudflare](https://replicate.com/blog/replicate-cloudflare) on December 1, 2025 (team merged into Cloudflare AI Platform by April 2026), [Replicate](/tools/replicate) still leads on sheer breadth—50,000+ community and official models packaged with Apache-2.0 `Cog`, billed per hardware second. Watch private deployments closely: most private models bill for **cold setup and idle hardware time** (outside fast-booting fine-tunes), which quietly inflates spiky workloads compared to fal Serverless or Modal.

**Pick it** to prototype obscure community models in five minutes or consolidate inside a Cloudflare AI Gateway stack. **Skip it** for steady private LLM workloads where idle-hardware billing erodes margins.

## OpenAI-compatible endpoints at a glance

| Provider | Base URL | Notes |
| --- | --- | --- |
| Groq | `https://api.groq.com/openai/v1` | No `logprobs`, `logit_bias`, or `n` above 1 |
| fal Serverless | Your own deployment | Your vLLM or SGLang Docker server through Direct Server Mode |
| Cerebras | `https://api.cerebras.ai/v1` | `n` must be 1; base64 images only |
| Together AI | `https://api.together.ai/v1` | Chat, vision, images, TTS, embeddings |
| Fireworks AI | See its docs | Anthropic SDK base: `https://api.fireworks.ai/inference` |
| Applied Compute | `https://inference.appliedcompute.com/v1` | `<project>/<name>` serving names; AC2 Routers (private beta) use `https://router.appliedcompute.com/v1`, or `https://router.appliedcompute.com/anthropic/rtr_<router-id>` for Anthropic Messages |
| Telnyx Inference | `https://api.telnyx.com/v2/ai/openai` | Anthropic SDK base: `https://api.telnyx.com/v2/ai/anthropic`, with your key as a Bearer header |
| Wafer | `https://pass.wafer.ai/v1` | US-only: `https://us.pass.wafer.ai`; Anthropic SDK base: `https://pass.wafer.ai` (`x-api-key` or `Bearer`); stateless `/v1/responses`; public `/v1/models` |
| Baseten Model APIs | `https://inference.baseten.co/v1` | Also Anthropic-compatible |
| Modal | Your own deployment | For example, a vLLM server |
| Replicate | Custom API | OpenAI compatibility unverified |

Test the parameters your code actually sends, especially tool calling with structured output and image inputs, before you swap a base URL.

## How to choose

- **Latency is the product:** Cerebras if your model is on its list, otherwise Groq.
- **You want open models with fine-tuning or post-training:** Together AI for flexible capacity, Fireworks AI for self-serve reinforcement fine-tuning and Anthropic-compatible clients, or Applied Compute to train, run, and own custom open-weight models with RL post-training (GRPO, OPSD, BYOH), dedicated Blackwell serving, and VPC/BYOC deployment.
- **You want per-token open models that must run in one region:** Telnyx Inference with strict region mode.
- **You want open-weight agent inference with default ZDR, dual OpenAI/Anthropic APIs, and committed TPM:** Wafer (serverless per token, Reserved Throughput, or Dedicated replicas).
- **You have your own model or a vLLM/SGLang container:** fal Serverless for scale-to-zero Docker servers on H100–B200 (or fal Compute for dedicated H100s with SSH), Baseten for a managed endpoint, Modal for Python-first control.
- **You generate images, video, or audio:** fal for production, Replicate for breadth.

## Don't hard-code one provider

Open-model providers change rate limits, precision defaults, and regional premiums faster than frontier labs. Put a thin router or fallback layer in front from day one:

- **Zero-ops routing:** [OpenRouter](/tools/openrouter) (passes provider rates through with a credit-purchase fee), [Hugging Face](/tools/hugging-face) Inference Providers (`https://router.huggingface.co/v1` with `:fastest` / `:cheapest` suffixes; note free HF accounts no longer include monthly credits as of November 2026), or [Vercel AI Gateway Auto Routing (`vercel/auto`)](/news/2026-12-27-vercel-ai-gateway-auto-routing-beta) (public beta December 26, 2026 with cache-preserving session pinning—currently three Google/OpenAI targets, no BYOK or Claude yet).
- **Self-hosted control:** Compare [LiteLLM vs OpenRouter](/guides/comparisons/litellm-vs-openrouter) and [LLM gateways compared](/guides/advanced/llm-gateways-compared). Teams self-hosting custom containers on fal Serverless, Baseten, or Modal should also note **[vLLM `v0.36.0`](/news/2026-12-25-vllm-0-36-0-rust-messages-fa4-fp8-kv)** (December 25, 2026), which adds Rust `/v1/messages` parity with Claude Code prompt-cache fixes and native Hopper FA4 FP8-KV caching.
- **Resilience & routing skills:** Wire bounded timeouts and automatic fallback with [provider-fallback-wrapper](/skills/api/provider-fallback-wrapper) and route easy prompts to cheaper tiers via [model-router-designer](/skills/data/model-router-designer).

Before signing a reserved-capacity commitment, benchmark **your own tool-calling and JSON prompts at real concurrency** (measuring TTFT, output tok/s, p95 tail latency, and regional surcharges), check [self-host vs API](/guides/mlops/self-host-vs-api-llm), or let our [LLM inference engineer](/agents/data-ai/llm-inference-engineer) agent size the deployment.
