---
name: "Adaption"
title: "Adaption"
description: "Training data and custom model platform: Adaptive Data, Invent a Dataset, and AutoScientist for SFT and DPO fine-tuning, with a Python SDK and MCP server."
date: 2026-12-01
updated: "2026-12-17"
reviewed: "2026-12-17"
url: "https://adaptionlabs.ai"
pricing: "freemium"
category: "platform"
os: ["Web"]
color: "purple"
topics: ["mlops-ai-infra", "data-ml"]
audience: ["ai-engineers"]
tags: ["fine-tuning", "synthetic-data", "datasets", "dpo", "mlops", "mcp"]
featured: false
alternativeTo: ["unsloth", "hugging-face", "together-ai", "fireworks-ai"]
sameAs:
  - "https://docs.adaptionlabs.ai"
  - "https://github.com/adaptionlabs"
  - "https://github.com/adaptionlabs/adaption-python"
  - "https://pypi.org/project/adaption/"
related: ["guide:finetune-dataset-prep", "guide:finetune-vs-rag-vs-prompt", "skill:finetune-dataset-builder", "skill:qlora-finetune-runner", "agent:finetuning-engineer", "tool:unsloth", "guide:claude-code-mcp-setup"]
keywords: ["Adaption", "Adaption Labs", "AutoScientist", "Invent a Dataset", "Adaptive Data", "synthetic training data", "automated fine-tuning"]
summary: "Adaption is a hosted platform for building training datasets and fine-tuning custom models. Adaptive Data adapts, cleans, and expands existing data across up to 242 languages; Invent a Dataset generates synthetic SFT or DPO datasets from a prompt; and AutoScientist automates iterative training and outputs downloadable checkpoints, via a web app, Python SDK, and hosted MCP server."
faq:
  - q: "What products does Adaption offer?"
    a: "Adaption combines three core workflows on one platform: Adaptive Data (cleaning, transforming, expanding, translating, and evaluating existing datasets or raw documents), Invent a Dataset (generating synthetic instruction or preference-pair datasets from a prompt with no seed corpus), and AutoScientist (automated iterative SFT and DPO training with downloadable checkpoints). The API also exposes hosted open models and inference stacks through a Responses API."
  - q: "How does Adaption pricing and credit billing work?"
    a: "As of December 2026, Adaption does not publish a public per-tier dollar price list on its site. Jobs are billed in organization credits: monthly allocations add credits on top of your existing balance, and Adaption's FAQ states that unused credits do not expire or reset at the end of a period. Dataset operations — including adapt, invent, augment, translate, localize, and extend_trajectories — accept estimate=True for a pre-run credit estimate, and document extraction provides datasets.get_preprocessing_credits; autoscientist.create has no estimate mode."
  - q: "Can I download models trained with AutoScientist?"
    a: "Yes. After a run succeeds, client.autoscientist.with_streaming_response.download(run.id) streams a compressed tar archive (.tgz) of the best iteration's checkpoint — not necessarily the final iteration — containing LoRA adapter files (adapter_config.json and adapter_model.safetensors) or full weights that you can host yourself or upload to Hugging Face."
  - q: "How do I connect Adaption to Claude Code or another MCP client?"
    a: "Adaption hosts a stateless Streamable HTTP MCP server at https://api.prod.adaptionlabs.ai/api/v1/mcp that signs in with OAuth 2.1 (PKCE and Client ID Metadata Documents) or an API key in an Authorization: Bearer header. For Claude Code, you can also install the MIT-licensed plugin with claude plugin marketplace add adaptionlabs/adaption-claude-plugin followed by claude plugin install adaption@adaption, which configures the server and adds workflow skills."
---

[Adaption](https://adaptionlabs.ai) is a hosted platform for preparing training datasets and fine-tuning custom models, co-founded by Sara Hooker and Sudip Roy. Its three core workflows — **Adaptive Data**, **Invent a Dataset**, and **AutoScientist** — cover turning raw files or existing corpora into instruction or preference-pair datasets, generating synthetic datasets from scratch, and running iterative fine-tuning loops that output checkpoints you can download and host. All three work through a web app, an Apache-2.0 Python SDK, an HTTP API, and a hosted MCP server.

## Highlights

- **Adaptive Data.** Imports structured data (CSV, JSON, JSONL, Parquet) from local uploads, Hugging Face, Kaggle, or public S3 and Cloud Storage object URLs — plus Google Sheets tabs — alongside unstructured documents (PDF, DOCX, PPTX, XLSX, HTML, TXT, ZIP) processed through **Forge**, which extracts and splits files `per_document` or `per_page`. An ordered adaptation pipeline maps columns, optionally caps rows and removes exact duplicates, translates across up to 242 languages or localizes to country-language pairs, optionally rephrases prompts, generates `instruction_dataset` or `preference_pairs` completions with **Blueprint** (`brand_controls.blueprint` system instructions), optional web-search `hallucination_mitigation` on text datasets, optional `reasoning_traces`, and `safety_categories` checks. Separate methods expand rows via curated `domain_rows`, `general_rows`, or generated `similar_rows`, extend multi-turn conversation trajectories, combine datasets, and evaluate before-and-after dataset quality.
- **Invent a Dataset.** Generates a model-ready synthetic dataset from scratch with no seed corpus. You pass at least one of `dataset_prompt` (up to 10,000 characters), `domains`, or qualified `subdomains` discovered from `datasets.invent_domains()`, plus a target `rows` count and `training_type` (`instruction_dataset` or `preference_pairs`). Requests support `translate`, `localize`, `idempotency_key` for safe retries, and `estimate=True` to check indicative credit cost before launching. Finished datasets download as JSONL, JSON, CSV, or Parquet (a `.tar.gz` archive of Parquet shards), or pass straight into AutoScientist.
- **AutoScientist.** Automates the iterative training and alignment loop (`max_iterations` 1 through 5), co-optimizing data augmentation and training hyperparameters until a run hits `target_win_rate` (above `0.5` up to `1`) or completes its iterations. Supports `training_method="instruction"` (SFT) and `training_method="alignment"` (DPO on `preference_pairs` data by default, with `alignment_dpo_fraction` adding an SFT stage first). As of December 2026, the docs list 19 base models (14 text models and 5 multimodal VLMs) spanning Gemma 3 and 4 (4B–31B), Qwen 3.5 and 3.6 (0.8B–122B), Llama 3.3 and 4 Scout (70B–109B), Mistral 7B and Mixtral 8x7B, OpenAI `gpt-oss` (20B and 120B), and NVIDIA Nemotron 3 (30B and 120B), including an in-app Tiny AutoScientist mode for models under 10B parameters (selected by model ID in the SDK). LoRA (`lora_r` 1–64) is available on all models, full fine-tuning on select models, and `warm_start` lets supported models train from your own Hugging Face `.safetensors` checkpoint or LoRA adapter. The best iteration streams out as a `.tgz` archive.
- **Hosted MCP server and agent plugins.** The hosted Streamable HTTP server (`https://api.prod.adaptionlabs.ai/api/v1/mcp`) exposes tools across datasets, Invent, and AutoScientist (`list_datasets`, `run_dataset_adaptation`, `generate_dataset`, `recommend_autoscientist_hyperparameters`, `create_autoscientist_run`, and more) with OAuth 2.1 or API key auth. MIT-licensed plugins for Claude (claude.ai, Desktop, Cowork, and Claude Code), Cursor, and ChatGPT/Codex configure the server and add three workflow skills (`adaption-dataset`, `adaption-invent`, and `adaption-training`); Hermes Agent configures the MCP server and installs its MIT-licensed skills plugin separately.
- **Python SDK and Responses API.** The `adaption` package on PyPI (Apache-2.0, Python 3.9+, sync `Adaption` and async `AsyncAdaption`) wraps the datasets, AutoScientist, and hosted Responses APIs. The hosted Responses API supports inference stacks (`stack:<slug>`) as well as direct calls to open models such as Gemma 4, Qwen 3.5 and 4, DeepSeek V4.1 Flash, GLM 5.2 and 5.3 Flash, and SEA-LION, billed in credits per million tokens.

## In an AI-assisted workflow

Install the Python SDK (`pip install adaption`), set `ADAPTION_API_KEY`, price a synthetic dataset with `estimate=True`, generate it, and hand the `dataset_id` to AutoScientist (adapted from Adaption's Invent a Dataset docs):

```python
from adaption import Adaption

client = Adaption()

estimate = client.datasets.invent(
    dataset_prompt=(
        "A dataset of medical question-answer pairs covering diagnoses, treatments, "
        "drug explanations, and healthcare roles."
    ),
    domains=["medical"],
    subdomains=["medical.symptoms_diagnosis"],
    rows=2000,
    estimate=True,
)
print(f"Estimated credits: {estimate.estimated_credits}")

dataset = client.datasets.invent(
    dataset_prompt=(
        "A dataset of medical question-answer pairs covering diagnoses, treatments, "
        "drug explanations, and healthcare roles."
    ),
    name="Clinical Q&A",
    domains=["medical"],
    subdomains=["medical.symptoms_diagnosis"],
    rows=2000,
    training_type="instruction_dataset",
    idempotency_key="clinical-qa-2026-12-01",
)

# Once client.datasets.get(dataset.id).status == "succeeded":
run = client.autoscientist.create(dataset_id=dataset.id)
```

To drive dataset creation, adaptation, and AutoScientist runs from Claude Code, install the official plugin and authenticate with `/mcp`:

```bash
claude plugin marketplace add adaptionlabs/adaption-claude-plugin
claude plugin install adaption@adaption
```

For clients that connect to remote MCP servers directly with an API key rather than OAuth, point them at `https://api.prod.adaptionlabs.ai/api/v1/mcp` with `Authorization: Bearer YOUR_ADAPTION_API_KEY`. See [adding MCP servers to Claude Code](/guides/mcp/claude-code-mcp-setup) for scopes and debugging.

## Pricing

As of December 2026, Adaption does not publish a public dollar price sheet for its platform tiers on its site; billing runs on organization credits, with monthly allocations adding credits on top of your existing balance. The docs name Free, Builder, and Enterprise plans, which cap an Invent a Dataset request at 5,000, 50,000, and 500,000 rows. Adaption's FAQ states that unused credits do not expire or zero out at the end of a billing period.

Before launching paid dataset work, you can request a pre-run credit estimate with `estimate=True` on `datasets.adapt`, `datasets.invent`, `datasets.augment`, `datasets.translate`, `datasets.localize`, and `datasets.extend_trajectories` (actual usage can still vary with data volume and options), or call `datasets.get_preprocessing_credits` before extracting uploaded documents. AutoScientist's `create` endpoint does not have an estimate mode; the docs recommend calling `autoscientist.recommend_hyperparams` (or the `recommend_autoscientist_hyperparameters` MCP tool) first to review the proposed model and configuration. Hosted models in the Responses API publish per-million-token credit rates in the docs.

## Good to know

- **Row minimums for AutoScientist.** As of December 2026, AutoScientist enforces minimum effective dataset sizes (base rows plus augmentation): at least 1,000 rows for SFT — rising to 10,000 for larger Gemma (26B and up), Qwen (35B and up), and NVIDIA models — and 12,000 rows for DPO alignment across all models. AutoScientist treats 20,000 rows as a recommended quality target. Text datasets can reach the minimum with augmentation, while multimodal datasets cannot currently be augmented and must meet the minimum before training.
- **Training limits and overrides.** Every AutoScientist base model has one valid `batch_size`; leaving `batch_size` at `"max"` is recommended, because passing a different integer fails after job acceptance. Rows longer than a model's training context limit are truncated rather than rejected, and DPO context limits can be shorter than SFT limits.
- **Raw data and warm starts.** Passing `processing_mode="raw"` skips Adaptive Data for tabular CSV, JSON, JSONL, or Parquet inputs with an explicit `column_mapping` (note that Adaption's Create a Dataset guide warns raw mode is local-upload only, while its HTTP API reference and MCP `import_dataset` docs describe raw mode for provider imports as well). `warm_start` requires explicitly naming a supported `model` whose architecture matches your checkpoint's `config.json`, accepts `.safetensors` weights (not pickle `.bin` files) or standard LoRA adapters (not DoRA or other PEFT types), and evaluates each iteration against your starting checkpoint rather than the stock base model.
- **Hosted platform, open client tooling.** The platform itself is hosted-only with no self-hosted edition documented, though the Python SDK is Apache-2.0, the agent plugins are MIT-licensed, and AutoScientist checkpoints download as standard archives you own and can serve anywhere. Adaption's enterprise page states SOC 2 compliance.
- **MCP OAuth detail.** The hosted MCP server supports OAuth 2.1 with PKCE and Client ID Metadata Documents, not dynamic client registration; clients that rely on dynamic registration need an API key instead.

For dataset cleaning, deduplication, and leak-free eval splits before training, see [preparing a fine-tuning dataset](/guides/mlops/finetune-dataset-prep), or check [fine-tuning vs RAG vs prompting](/guides/mlops/finetune-vs-rag-vs-prompt) if you are still deciding whether to train a model at all.
