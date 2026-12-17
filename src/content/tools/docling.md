---
name: "Docling"
title: "Docling"
description: "Open-source Python library that parses PDFs, DOCX, PPTX, HTML, and images into structured Markdown and JSON with layout, tables, and reading order for RAG."
url: "https://docling-project.github.io/docling/"
date: 2026-06-19
updated: "2026-12-07"
reviewed: "2026-12-07"
pricing: "open-source"
category: "sdk"
repo: "https://github.com/docling-project/docling"
license: "MIT"
os: ["Linux", "macOS", "Windows"]
sameAs:
  - "https://docling-project.github.io/docling/"
  - "https://github.com/docling-project/docling"
  - "https://pypi.org/project/docling/"
color: "green"
topics: ["rag-retrieval", "data-ml"]
tags: ["document-processing", "pdf", "rag", "ocr", "parsing"]
featured: false
alternativeTo: ["marker", "llamaparse", "reducto", "mistral-ocr", "unstructured", "qwen3-vl", "abbyy-finereader-pdf"]
summary: "Docling is an MIT-licensed Python library that converts PDFs, Office files, HTML, images and audio into structured Markdown or JSON, keeping layout, reading order, tables, formulas and code. It runs locally, was started at IBM Research Zurich, is hosted by the LF AI & Data Foundation, and integrates with LangChain, LlamaIndex, Crew AI and Haystack."
related: ["guide:how-rag-works", "guide:multimodal-rag-images-pdfs", "guide:vlm-ocr-documents", "guide:best-rag-frameworks-2026", "skill:multimodal-document-extractor"]
faq:
  - q: "What is Docling?"
    a: "Docling is an open-source Python library for document parsing. It converts PDFs, DOCX, PPTX, XLSX, HTML, EPUB, and images into a unified DoclingDocument and exports clean Markdown or lossless JSON, capturing page layout, reading order, table structure, formulas, and code so the output is ready for retrieval-augmented generation (RAG) and other LLM pipelines."
  - q: "Is Docling free?"
    a: "Yes. Docling is fully open source under the MIT license and free to self-host. It was started by IBM Research's AI for knowledge team in Zurich and is now hosted as an LF AI & Data Foundation project. There is no paid tier — you install and run it yourself, on your own hardware."
  - q: "How do I use Docling?"
    a: "Run pip install docling (Python 3.10 or higher), then either call the CLI, for example docling https://arxiv.org/pdf/2206.01062, which writes a Markdown file to the current directory, or use DocumentConverter().convert(source) in Python and export the result with export_to_markdown(). Conversion runs locally, so documents stay in your environment."
  - q: "Does Docling need a GPU?"
    a: "No. Docling's models run on PyTorch and work on CPU; the install docs show a CPU-only PyTorch install for Linux. A GPU or Apple Silicon speeds up layout, table and vision-language models on large batches. Intel Macs need an older pinned PyTorch (2.2.2), because newer PyTorch releases no longer ship wheels for them."
audience: ["ai-engineers", "analysts"]
---

Docling is an **open-source Python library for document parsing**, maintained on [GitHub](https://github.com/docling-project/docling), published on [PyPI](https://pypi.org/project/docling/), and documented at the [Docling documentation site](https://docling-project.github.io/docling/). It converts PDFs, DOCX, PPTX, XLSX, HTML, EPUB, images, and media into a unified `DoclingDocument` representation and exports clean **Markdown** or **lossless JSON**, turning messy enterprise files into structured context for RAG and LLM pipelines. The latest release is 2.154.0, published on November 26, 2026, and the repository has about 71,100 GitHub stars as of November 2026.

What sets it apart from naive PDF text extractors is **document understanding rather than flat text dumping**. Docling detects multi-column layout, preserves natural reading order, reconstructs complex table structure, and recognizes mathematical formulas, code blocks, and figures so document semantics survive conversion. It includes OCR for scanned PDFs and images, and can optionally run compact vision-language models (such as IBM's Granite-Docling) for end-to-end document conversion.

Everything runs **locally**, including in air-gapped environments, so regulated contracts, medical records, and financial filings never leave your network — the decisive difference from hosted parsing APIs.

## Highlights

- **Wide format coverage.** PDF, DOCX, PPTX, XLSX, HTML, EPUB, Apple Pages, Numbers and Keynote, OpenDocument files, email (EML, MSG), calendar files, LaTeX, plain text, and images such as PNG, TIFF and JPEG.
- **Audio and video.** WAV and MP3 are transcribed with speech-recognition models, and video files (MP4, AVI, MOV, MKV, WebM) are parsed into a transcript plus representative keyframes.
- **Structured exports.** Markdown, HTML, DocTags, and lossless JSON from a single `DoclingDocument` tree, preserving section hierarchy and bounding boxes for downstream citations.
- **Domain schemas.** Dedicated parsers for USPTO patents, JATS scientific articles, and XBRL financial reports.
- **Chart understanding.** Bar charts, pie charts, and line plots can be converted into structured tables or code alongside descriptions.
- **Ecosystem integrations.** Native loaders for LangChain, LlamaIndex, Crew AI, and Haystack, an MCP server (`docling-mcp`) for agent tool access, and `docling-serve` to expose parsing as an internal HTTP service.

## In an AI-assisted workflow

Install from PyPI and convert a file from the CLI or Python:

```bash
pip install docling
docling https://arxiv.org/pdf/2206.01062      # writes a .md file to the current directory
```

```python
from docling.document_converter import DocumentConverter

source = "https://arxiv.org/pdf/2408.09869"  # local file path or URL
converter = DocumentConverter()
result = converter.convert(source)

# Export clean Markdown for prompt context, or lossless dict for structure-aware chunking
markdown = result.document.export_to_markdown()
doc_dict = result.document.export_to_dict()
```

To hand document parsing directly to a coding or research agent, wire `docling-mcp` into your MCP client config:

```json
{
  "mcpServers": {
    "docling": {
      "command": "uvx",
      "args": ["--from=docling-mcp", "docling-mcp-server"]
    }
  }
}
```

When a corpus leans heavily on dense scans, complex visual layouts, or mixed diagrams, switch the pipeline to a vision-language model by passing `--vlm-model granite_docling` on the CLI. For shared team workloads, run `docling-serve` on a GPU-backed internal container instead of bundling PyTorch weights into every application worker.

> [!TIP]
> Export `DoclingDocument` into section- and table-aware chunks rather than slicing raw Markdown by fixed character count. Keeping Markdown tables intact with their parent heading prevents split-row hallucinations in RAG retrieval.

## When to choose Docling vs. alternatives

- **Pick Docling** when documents must stay inside your VPC or air-gapped environment, when per-page hosted API costs would add up on large corpora, or when you need one local parser spanning PDFs, Office suites, HTML, audio, and scientific formats under a permissive MIT license.
- **Pick [Marker](/tools/marker)** when you only parse PDFs locally and want a focused PDF-to-Markdown converter.
- **Pick [Unstructured](/tools/unstructured)** when you want element-typed JSON output with the option to switch between open-source local runs and a managed enterprise platform.
- **Pick hosted APIs ([LlamaParse](/tools/llamaparse) or [Reducto](/tools/reducto))** when you want zero GPU/PyTorch infrastructure to manage and prefer per-page API billing over operating your own parsing workers. See [Best Document Parsers for RAG (2026)](/guides/comparisons/best-document-parsers-for-rag-2026) for the side-by-side comparison.

## Good to know

Docling is MIT-licensed and free to self-host; individual downloaded model weights carry their own licences. Started by IBM Research Zurich's AI for knowledge team, it is now an [LF AI & Data Foundation](https://lfaidata.foundation/) project. It requires Python 3.10 or higher (3.9 support ended in 2.70.0) and runs on macOS, Linux, and Windows on x86_64 and arm64.

The operational trade-offs follow from running locally: Docling pulls PyTorch and downloads layout/table model weights on first run, so container images are larger than a thin HTTP client, and throughput scales with your CPU/GPU hardware (Apple Silicon or NVIDIA GPUs accelerate batch jobs noticeably; Intel Macs require pinning PyTorch 2.2.2). Releases ship frequently, so pin an exact `docling` version in production ingestion jobs and evaluate sample documents before upgrading.

Docling sits at the ingestion front door of a retrieval stack: see [how RAG works](/guides/concepts/how-rag-works), [multimodal RAG for images and PDFs](/guides/vision/multimodal-rag-images-pdfs), and [best RAG frameworks (2026)](/guides/comparisons/best-rag-frameworks-2026), or pair it with the [multimodal document extractor](/skills/data/multimodal-document-extractor) skill when pages require schema-guided VLM extraction. For side-by-side switching trade-offs, browse [Docling alternatives](/tools/docling/alternatives).
