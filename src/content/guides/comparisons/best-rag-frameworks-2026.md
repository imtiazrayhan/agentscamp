---
title: "Best RAG Frameworks in 2027"
description: "The RAG frameworks worth building on in 2027 — LlamaIndex, LangChain, LangGraph, DSPy, Dify and Mastra — plus the retrieval layer that decides quality."
seoTitle: "Best RAG Frameworks in 2027 (LlamaIndex, LangChain, DSPy)"
seoDescription: "LlamaIndex, LangChain, LangGraph, DSPy, Dify and Mastra compared for RAG in 2027, with late-2026 releases, parsing/reranking trade-offs, and verdicts."
author: "Imtiaz Rayhan"
date: 2026-06-17
updated: "2026-12-30"
reviewed: "2026-12-30"
color: "green"
topics: ["rag-retrieval"]
audience: ["developers"]
tags: ["listicle", "rag", "frameworks", "llamaindex", "langchain"]
featured: false
keywords: ["best rag frameworks", "llamaindex vs langchain", "rag framework 2027", "dspy rag", "rag pipeline framework"]
summary: "Start with LlamaIndex if retrieval and documents are the hard part, LangChain when RAG is one piece of a larger agent, DSPy when you would rather optimize the pipeline than hand-tune prompts, Dify when a visual knowledge pipeline beats writing one, and Mastra if your stack is TypeScript. Then spend your real time on parsing, chunking, reranking and evaluation, which move answer quality far more."
keyTakeaways:
  - "LlamaIndex is the data-centric pick, anchored in document intelligence—LlamaParse added the OCRia-1.7 model family (2B/4B) on December 17, 2026 for complex tables, charts, and handwriting alongside open-source LiteParse."
  - "LangChain 1.x is an agent framework first: create_agent runs on LangGraph (v1.3.6, Dec 22, 2026), inheriting durable execution, TranscriptChannel history fixes, and the largest integration ecosystem."
  - "DSPy 3.5.1 (Dec 18, 2026) compiles prompts against a metric using GEPA and MIPROv2, defaulting to XML/reasoning adapters in the 3.5 line and patching its managed Deno runtime floor."
  - "Dify Cloud v1.21.0 (Dec 17, 2026) added real-time collaborative canvas editing, A2A 1.0 connectivity, and a 500/month free Sandbox run cap alongside its self-hostable Knowledge Pipeline."
  - "Mastra added Mastra Workers in December 2026 for crash-resilient TypeScript workflows and atomic Knowledge index contracts, while still expecting you to bring a dedicated PDF parser."
  - "Retrieval quality—parsing, chunking, embeddings, reranking, and filtered vector search (helped by pgvector 1.0's default HNSW iterative scans)—decides RAG outcomes far more than the framework."
  - "Check your evaluation library's pulse: Ragas has been quiet since February 2026, while Apache-2.0 DeepEval crossed 15k GitHub stars in December 2026 with active agentic-RAG evals."
faq:
  - q: "Do I even need a RAG framework in 2027?"
    a: "Not always. A single index, a vector store and a prompt is a few dozen lines written directly against a vector database SDK, and for one corpus that is worth it. Reach for a framework when you need pluggable loaders, several retrieval strategies, reranking, evaluation, or agentic retrieval, which are tedious and error-prone to hand-roll and maintain."
  - q: "LlamaIndex or LangChain for RAG?"
    a: "Choose LlamaIndex when retrieval and messy documents are the core problem, because it has the richest indexing and querying primitives plus LlamaParse (updated with OCRia-1.7 in December 2026). Choose LangChain when RAG is one part of a larger application that also needs agents, tools and orchestration. A common production pattern is LlamaIndex for the retrieval layer with LangChain and LangGraph for orchestration around it."
  - q: "What happened to LangChain in version 1.x?"
    a: "It reorganized around agents. The headline API is create_agent, described by LangChain as a minimal, highly configurable agent harness composed from a model, tools, a prompt and middleware, and agents run on top of LangGraph so they inherit durable execution, persistence and human-in-the-loop control. Retrieval is still first-class through the integration ecosystem, but it is no longer the framing of the library."
  - q: "Where do embeddings and reranking fit in?"
    a: "Every framework here is a thin layer over the same primitives: a parser, a chunker, an embedding model, a vector store and usually a reranker. The framework wires them together but their quality determines your answers, so invest there first. Reranking in particular is the cheapest large improvement most pipelines have not made yet."
  - q: "Which RAG framework should a TypeScript team use?"
    a: "Mastra is the TypeScript-native agent framework, open source under Apache-2.0 for the core with source-available enterprise features, and added Mastra Workers in December 2026 for crash-resilient workflows. Its RAG helpers cover chunking, embeddings, vector stores and reranking, but document loading stops at text, HTML, Markdown and JSON, so plan on bringing your own parser for PDFs. Teams that need heavy Python parsing often keep retrieval behind an API."
howtoSteps:
  - name: "Decide whether retrieval is the hard part"
    text: "Write down which of two problems you have. If the model keeps missing relevant context in messy documents, retrieval is the problem and the framework should be chosen for indexing and parsing depth. If retrieval is basically working and the difficulty is orchestration, tools and state, choose the agent framework instead and treat retrieval as one node inside it."
  - name: "Match the framework to the language your product is in"
    text: "This is a harder constraint than any feature list. LlamaIndex, LangChain and DSPy are Python-first, Mastra is TypeScript-native, and Dify is a platform you configure rather than a library you import. Fighting your runtime to get a marginally better abstraction is a trade that never pays off in maintenance."
  - name: "Fix the parsing layer before comparing frameworks"
    text: "Most bad RAG is bad extraction. Run your ugliest real documents through a dedicated parser and read the output as text before you index anything. If the tables come out scrambled, no retrieval strategy and no framework will rescue the answers downstream."
  - name: "Build a small labelled evaluation set first"
    text: "Collect thirty to fifty real questions with the passages that should be retrieved and the answers you would accept. Without this, every subsequent decision about chunk size, embedding model or reranker is a matter of opinion, and framework comparisons collapse into whichever demo felt nicer."
  - name: "Add reranking before adding cleverness"
    text: "Retrieve generously, then rerank to a small, high-precision context. A cross-encoder reranking pass is usually a larger quality jump than switching frameworks, changing embedding models, or adopting a more elaborate retrieval strategy, and it is a handful of lines in every option here."
  - name: "Only then choose the framework, and keep the seams clean"
    text: "Pick the library that gets out of your way, and keep parser, chunker, embedding model, vector store and reranker behind interfaces you control. Every one of those components will be swapped at least once, and the framework you chose should never be the reason a swap is expensive."
sources:
  - title: "LlamaIndex"
    url: "https://www.llamaindex.ai"
    publisher: "LlamaIndex"
  - title: "LangChain overview (Python, 1.x)"
    url: "https://docs.langchain.com/oss/python/langchain/overview"
    publisher: "LangChain"
  - title: "DSPy"
    url: "https://dspy.ai"
    publisher: "Stanford NLP"
  - title: "Dify"
    url: "https://dify.ai"
    publisher: "Dify"
  - title: "Mastra"
    url: "https://mastra.ai"
    publisher: "Mastra"
  - title: "Cohere Rerank"
    url: "https://cohere.com/rerank"
    publisher: "Cohere"
  - title: "Ragas repository"
    url: "https://github.com/vibrantlabsai/ragas"
    publisher: "Ragas"
related: ["tool:llamaindex", "tool:langchain", "tool:langgraph", "tool:dspy", "tool:dify", "guide:how-rag-works", "guide:langchain-vs-llamaindex", "guide:best-vector-database-2026", "guide:agentic-rag", "guide:choosing-embeddings-2026"]
---

A RAG framework is the wiring between your documents and your model: it loads and [chunks](/glossary/chunking) data, builds an index, retrieves the right context, and hands it to the LLM. You can hand-roll all of that against a [vector database](/glossary/vector-database) and a model SDK, and for a single index it is worth it. Heading into **2027**, frameworks earn their keep once you need multiple retrieval strategies, reranking, evaluation, and [agentic retrieval](/guides/concepts/agentic-rag). If the pattern is new to you, start with [how RAG works](/guides/concepts/how-rag-works). This page describes pricing models rather than volatile prices; the tool pages carry current numbers.

## The summary table (2027)

| Framework | What it's for | Pricing model | Best for |
| --- | --- | --- | --- |
| [LlamaIndex](/tools/llamaindex) | Indexing, querying and document processing | Open source (MIT); paid cloud parsing | Retrieval quality over messy documents |
| [LangChain](/tools/langchain) | Provider-agnostic agents with RAG built in | Open source (MIT) | RAG as one piece of a larger app |
| [LangGraph](/tools/langgraph) | Stateful, durable orchestration under an agent | Open source (MIT) | Multi-step retrieval you need to control |
| [DSPy](/tools/dspy) | Compiling prompts against a metric | Open source (MIT) | Optimizing a pipeline instead of tuning it |
| [Dify](/tools/dify) | Visual knowledge pipelines and agent workflows | Source-available; cloud and enterprise plans | Teams who would rather configure than code |
| [Mastra](/tools/mastra) | TypeScript-native agents, tools and workflows | Open source (Apache-2.0 core) | Keeping the whole stack in TypeScript |

## The frameworks, one at a time

### LlamaIndex — the data framework

**If retrieval quality is what makes or breaks your app, [LlamaIndex](/tools/llamaindex) is still the default.** It remains the toolkit that takes indexing and querying most seriously: pluggable loaders, several index types, query engines, routers, event-driven Workflows, and a deep bench of retrieval strategies beyond plain vector search, all under an MIT licence.

What keeps shifting is where the company puts its weight. LlamaIndex now leads with document intelligence: [LlamaParse](/tools/llamaparse) (the hosted platform formerly called LlamaCloud) added the **OCRia-1.7** model family (2B and 4B) on December 17, 2026 to push complex table parsing, chart understanding, and handwriting recognition higher, while open-source **LiteParse** covers teams that must keep extraction on their own machines. Hosted parsing includes a free monthly credit allowance with paid plans above it.

**Verdict:** choose it when the sentence "the model keeps missing the relevant context" describes your problem, and especially when your corpus is dense PDFs rather than clean text. The trade is adopting an ecosystem whose commercial centre is parsing—great if extraction is your bottleneck, noise if it isn't.

### LangChain — orchestration with retrieval attached

**Reach for [LangChain](/tools/langchain) when RAG is one component of a larger system rather than the whole system.** In 1.x it reorganized around agents: `create_agent` is a minimal, highly configurable harness assembled from a model, tools, a prompt and middleware, and agents run on top of [LangGraph](/tools/langgraph) (`v1.3.6`, December 22, 2026, which tightened `TranscriptChannel` search text and message retention across channel switches), where durable execution, persistence, and human-in-the-loop control live. The integration ecosystem—loaders, vector stores, retrievers—remains the largest in the category and is the honest reason most teams end up here.

**Verdict:** the pragmatic default for applications, not the deepest tool for retrieval. The trade against LlamaIndex is breadth of application against depth of retrieval, worked through in [LangChain versus LlamaIndex](/guides/comparisons/langchain-vs-llamaindex). If your retrieval is multi-step and needs to be inspectable, drop to LangGraph directly rather than fighting the harness.

### DSPy — optimize the pipeline, do not tune prompts

**[DSPy](/tools/dspy) is the answer to "I am tired of hand-tuning prompts in my RAG pipeline."** From the Stanford NLP group and MIT-licensed, it inverts the workflow: declare typed signatures, compose modules such as `Predict`, `ChainOfThought` and `ReAct`, define a metric, and let an optimizer compile the prompts and few-shot examples that maximize it. The current **`v3.5.1`** release (December 18, 2026, removing direct `orjson` dependencies and raising its managed Deno floor to `v2.9.9` for a V8 security fix) builds on the `v3.5` line's default XML/reasoning adapters alongside GEPA (reflective prompt evolution), MIPROv2, and BootstrapFinetune. DSPy's own site names production users including Shopify, Dropbox, AWS, JetBlue, Replit, and Databricks.

**Verdict:** the highest-leverage option when you already have an evaluation metric, and close to useless before you do. It composes with the others rather than replacing them—optimizing a retrieval-and-generation pipeline you built elsewhere is the common pattern.

### Dify — the visual knowledge pipeline

[Dify](/tools/dify) is the option for teams who would rather configure a pipeline than write one. Its Knowledge Pipeline builds repeatable ingestion from files, websites, online documents, and drives—extracting, cleaning, chunking, and indexing before content reaches an agent or workflow. **Dify Cloud `v1.21.0`** (December 17, 2026) added real-time collaborative canvas editing with inline comments, external A2A 1.0 agent connectivity, and updated plan limits (capping free Sandbox app runs at 500/month), alongside December LTS security patches (`v3.13.6` and `v3.9.20`). The Community Edition is source-available under an Apache-2.0-derivative licence and self-hosts with Docker; Dify Enterprise adds SSO/SAML, RBAC, and SOC 2 Type II / ISO 27001 compliance.

**Verdict:** strong when non-engineers need to own the corpus and workflow, and when self-hosting is mandatory. Read the licence before embedding it in a commercial product, since source-available is not the same as open source.

### Mastra — the TypeScript answer

[Mastra](/tools/mastra) is the TypeScript-native framework, Apache-2.0 at the core with source-available enterprise features and free to start with no seat tiers. December 2026 releases introduced **Mastra Workers** for crash-resilient multi-step workflows, atomic Knowledge index contracts, and multimodal (image/PDF) token counting. Its RAG helpers cover chunking, vector stores, and reranking, though document loading still stops at text, HTML, Markdown, and JSON—meaning you bring your own parser for complex PDFs.

**Verdict:** the right call when keeping one language across the product outweighs retrieval depth. Teams that need both often keep a Python retrieval service behind an API and call it from the TypeScript app.

### One name to strike off older shortlists

[Flowise](/tools/flowise), the drag-and-drop builder that appeared on nearly every 2025 RAG shortlist, had its repository archived in August 2026. Treat an inherited Flowise deployment as frozen rather than maintained, and read Dify as the closest live equivalent if a visual builder is what you actually wanted.

## The layer that actually decides your answers

The honest caveat outranks the entire comparison above: **the framework matters less than your retrieval quality.** Four decisions move answer quality more than the library does.

**Parsing.** Most bad RAG is bad extraction. [Unstructured](/tools/unstructured), [Docling](/tools/docling), [Marker](/tools/marker), [Reducto](/tools/reducto), and [LlamaParse](/tools/llamaparse) turn messy PDFs, documents, and images into clean text before anything else happens. Read the output yourself before indexing it, and see [the document parser roundup](/guides/comparisons/best-document-parsers-for-rag-2026) for how they differ.

**Chunking.** Boundaries decide what can be retrieved at all. [Chonkie](/tools/chonkie) is the lightweight, MIT-licensed library for the job if you would rather not write splitters by hand.

**Embeddings.** Model choice is a measurable decision, not a matter of taste—[choosing embeddings](/guides/concepts/choosing-embeddings-2026) covers how to test hosted (OpenAI, Cohere Embed 5, Voyage 4, Gemini Embedding 2) and open-weight options on your own data.

**Reranking.** The cheapest large improvement most pipelines have not made. Retrieve generously, then rerank down to a small, high-precision context with a cross-encoder such as [Cohere Rerank](/tools/cohere-rerank) (Rerank 4 shipped in December 2025) or [Voyage AI](/tools/voyage-ai). [Hybrid search and reranking](/guides/concepts/hybrid-search-reranking) is the pattern to copy.

Underneath all of it sits the store itself—including December 2026's [pgvector](/tools/pgvector) `v1.0.0` enabling iterative HNSW scans by default so filtered RAG queries stop silently dropping recall—covered in [the vector database roundup](/guides/database/best-vector-database-2026).

## Check your evaluation library's pulse

Evaluation is not optional; without it every choice above is opinion. Verify repository health before standardizing: [Ragas](/tools/ragas) changed hands and has had no commits since February 2026, while Apache-2.0 [DeepEval](/tools/deepeval) crossed 15,000 GitHub stars in December 2026 with active agentic-RAG evaluation metrics and refreshed docs. If you are starting fresh in 2027, that maintenance gap matters more than feature checklists—[DeepEval versus Ragas](/guides/comparisons/deepeval-vs-ragas) compares them directly.

## The verdict, by situation

**Retrieval over messy documents is the problem.** LlamaIndex, with a dedicated parser in front of it.

**RAG is a feature inside a larger agent.** LangChain, dropping to LangGraph when the retrieval flow needs explicit control.

**You have a metric and want the pipeline tuned for you.** DSPy (`v3.5.1`), layered on whatever you already built.

**Non-engineers own the corpus, or self-hosting is mandatory.** Dify.

**The product is TypeScript and staying that way.** Mastra, with parsing and retrieval assembled cleanly behind interfaces.

**You are not sure RAG is the right approach.** Weigh it against long context first—[RAG versus long context](/guides/concepts/rag-vs-long-context) is the version of that argument with the numbers in it. Pick the framework that gets out of your way, then spend your real time on the retrieval layer underneath it.
