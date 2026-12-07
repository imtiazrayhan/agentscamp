/**
 * Tool-specific switching editorial for top-performing `/tools/[slug]/alternatives`
 * pages. Replaces the generic frontmatter-only intro with concrete reasons
 * developers switch, quick-pick verdicts, and per-alternative comparison notes.
 *
 * Every key and referenced alternative slug is checked in `scripts/validate-content.ts`
 * against `toolAlternativesCollection(toolSlug).items`, so stale or mismatched
 * slugs fail the build loudly. Keep claims grounded in each tool's profile (no
 * undated dollar figures or unverified benchmarks).
 */

export interface AlternativePick {
  /** Alternative tool slug (must appear in `toolAlternativesCollection(toolSlug).items`). */
  slug: string;
  /** Short decision cue rendered in bold, e.g. "IDE-grade symbol editing via LSP". */
  bestFor: string;
  /** One-sentence switching rationale relative to the target tool. */
  note: string;
}

export interface AlternativesEditorial {
  /** Why developers look beyond this tool — concrete trade-offs, not filler. */
  whySwitch: string;
  /** Ordered quick-pick verdicts rendered above the comparison table. */
  picks: AlternativePick[];
  /** Optional per-alternative switching notes shown in AlternativesList. */
  notes?: Record<string, string>;
}

export const ALTERNATIVES_EDITORIAL: Record<string, AlternativesEditorial> = {
  "desktop-commander": {
    whySwitch:
      "Desktop Commander is great for giving Claude Desktop local shell and diff-editing access over MCP, but it edits files as raw text and depends on an external MCP client. Developers switch when they want symbol-aware refactoring backed by language servers or a standalone terminal coding agent that handles permissions, Git workflows, and multi-file runs natively.",
    picks: [
      {
        slug: "serena",
        bestFor: "Symbol-level editing in large repos over MCP",
        note: "Replaces grep-and-patch file edits with language-server navigation and symbol edits across 40+ languages, cutting context bloat.",
      },
      {
        slug: "claude-code",
        bestFor: "Native agentic coding without MCP plumbing",
        note: "Gives you built-in shell execution, diff approvals, checkpoints, hooks, and subagents directly in the terminal, IDE, desktop, or web.",
      },
    ],
    notes: {
      serena:
        "Choose Serena over Desktop Commander when you want to stay inside an MCP client (like Claude Desktop or Cursor) but need accurate symbol lookup and scoped edits instead of whole-file reads.",
      "claude-code":
        "Choose Claude Code if you were only using Desktop Commander to turn Claude Desktop into a local coding agent — native file tools, sandboxing, and Git integration remove the MCP middle layer.",
    },
  },

  context7: {
    whySwitch:
      "Context7 solves stale API recall for popular libraries over MCP, but teams look for alternatives when they need private-repo documentation, arbitrary web pages and changelogs, zero-config GitHub repo wikis, or broader live web search beyond indexed library docs.",
    picks: [
      {
        slug: "ref-tools",
        bestFor: "Private GitHub repos and lean token budgets",
        note: "Uses a search-then-read workflow over both public docs and private repositories, returning smaller doc slices than broad fetches.",
      },
      {
        slug: "gitmcp",
        bestFor: "Free open-source docs straight from any GitHub repo",
        note: "Point it at any public repo or GitHub Pages site for zero-cost docs and code search without waiting for a central index.",
      },
      {
        slug: "deepwiki-mcp",
        bestFor: "Architecture Q&A on unfamiliar open-source repos",
        note: "Adds generated wikis and grounded Q&A when you need to understand how a library works internally, not just its API signature.",
      },
      {
        slug: "firecrawl",
        bestFor: "Crawling arbitrary docs sites into clean Markdown",
        note: "Handles JS-rendered documentation portals, changelogs, and multi-page scrapes when a library is missing from Context7.",
      },
    ],
    notes: {
      "ref-tools":
        "Best direct replacement if Context7 misses your internal repos or returns more text than your agent's context window needs.",
      gitmcp:
        "Fully Apache-2.0 and free with no API key gate — ideal when the package you need lives on GitHub and isn't freshly indexed elsewhere.",
      "deepwiki-mcp":
        "Better than Context7 when you are onboarding onto an open-source codebase and want architectural explanations rather than API snippets.",
      exa: "Pick Exa when your agent needs semantic web discovery across blog posts, issues, and specs rather than version-pinned library docs.",
      firecrawl:
        "Pick Firecrawl when you need reliable scraping and crawling of vendor docs that sit behind client-side rendering.",
      "jina-reader":
        "Simpler than running an MCP server when you already know the exact doc URL and just want clean Markdown via r.jina.ai/.",
    },
  },

  "cloudflare-mcp": {
    whySwitch:
      "Cloudflare's MCP servers are built specifically around Cloudflare's platform (Code Mode API coverage, Workers, containers, browser rendering, and docs). Developers look at alternatives either to connect agents to the rest of their engineering stack (repos, databases, errors) or to discover third-party MCP servers across other vendors.",
    picks: [
      {
        slug: "github-mcp-server",
        bestFor: "Repo, PR, Actions, and security workflows",
        note: "Official MIT-licensed server for automating GitHub operations alongside or instead of infrastructure-side Cloudflare tools.",
      },
      {
        slug: "supabase-mcp",
        bestFor: "Database schema, SQL, migrations, and Edge Functions",
        note: "Covers the Postgres and backend data layer that Cloudflare's platform servers do not own.",
      },
      {
        slug: "sentry-mcp",
        bestFor: "Production error triage and trace inspection",
        note: "Pulls live issues, stack traces, and releases straight into coding agents for root-cause debugging.",
      },
    ],
    notes: {
      "github-mcp-server":
        "Pair or swap in when your agent's work centers on code review, issues, and CI runs rather than edge infrastructure.",
      "supabase-mcp":
        "The natural counterpart if your backend runs on Postgres/Supabase instead of Cloudflare D1 and Workers.",
      "sentry-mcp":
        "Focuses strictly on observability and incident triage — stronger than raw Workers logs when debugging application exceptions.",
      smithery:
        "Use Smithery only as a discovery directory to find servers for other SaaS tools — note its hosted runtime, CLI, and API were retired.",
    },
  },

  serena: {
    whySwitch:
      "Serena brings language-server symbol navigation over MCP, which requires running local language servers and carries a GPL-3.0-or-later license. Developers switch when they want semantic vector search over huge monorepos, zero-LSP whole-repo packing, a permissive MIT/Apache-2.0 license, or an integrated coding agent.",
    picks: [
      {
        slug: "claude-context",
        bestFor: "Semantic code search across massive repos (MIT)",
        note: "Indexes code into Milvus or Zilliz Cloud for hybrid vector + BM25 search when exact symbol names aren't known up front.",
      },
      {
        slug: "repomix",
        bestFor: "Fast, zero-LSP repo packing (MIT)",
        note: "Packs a repository or subdirectory into one structured file via CLI or MCP without configuring language servers.",
      },
      {
        slug: "desktop-commander",
        bestFor: "Shell execution alongside file search (MIT)",
        note: "Adds terminal control and process management that Serena deliberately leaves to the host agent.",
      },
      {
        slug: "claude-code",
        bestFor: "All-in-one agent without wiring separate MCP tools",
        note: "Handles codebase search, multi-file editing, tests, and Git commits out of the box.",
      },
    ],
    notes: {
      "claude-context":
        "Better than Serena for conceptual queries ('where do we enforce rate limits?') where LSP symbol lookup falls short; also MIT-licensed.",
      repomix:
        "Skip LSP setup completely on small-to-medium repos where packing the relevant subtree fits comfortably in context.",
      "desktop-commander":
        "Lighter setup and MIT-licensed, trading Serena's symbol awareness for direct terminal and filesystem control.",
      aider:
        "If you prefer a standalone Apache-2.0 terminal pair programmer with automatic Git commits and tree-sitter repo maps instead of an MCP toolkit.",
    },
  },

  opencode: {
    whySwitch:
      "OpenCode stands out for supporting 200+ model providers under an MIT license across TUI, desktop, and mobile, but some teams prefer Anthropic's or OpenAI's first-party harness tuning, Git-native auto-commits, built-in sandboxing, or an AI-native terminal.",
    picks: [
      {
        slug: "claude-code",
        bestFor: "Deepest Anthropic model tuning, hooks, and subagents",
        note: "First-party harness for Claude models with mature permissions, checkpoints, skills, and multi-agent workflows.",
      },
      {
        slug: "codex-cli",
        bestFor: "OpenAI models with built-in OS sandboxing",
        note: "Pairs OpenAI's coding models with two-layer command approval and local execution sandboxing.",
      },
      {
        slug: "aider",
        bestFor: "Scriptable Git-first pair programming",
        note: "Mature Apache-2.0 CLI that maps repos with tree-sitter and creates clean, atomic Git commits per edit.",
      },
      {
        slug: "crush",
        bestFor: "Mid-session model switching with LSP context",
        note: "Charm's polished TUI lets you swap cloud and local models mid-thread while keeping LSP diagnostics attached.",
      },
    ],
    notes: {
      "claude-code":
        "Switch when you standardize on Claude models and want Anthropic's first-party hooks, skills, and subagent orchestration rather than multi-provider flexibility.",
      "codex-cli":
        "Better default if you run OpenAI models and want opinionated sandboxed shell execution out of the box.",
      "gemini-cli":
        "Strong choice when large 1M-token context windows and Apache-2.0 open-source licensing with Gemini models matter most.",
      aider:
        "Prefer Aider for deterministic, Git-commit-per-change editing loops and CI/headless scripting without a heavy TUI.",
      crush:
        "Closest TUI feel to OpenCode, adding native LSP integration and instant mid-session provider swaps (source-available FSL-1.1-MIT).",
      "qwen-code":
        "Apache-2.0 alternative supporting Qwen, OpenAI, Anthropic, Gemini, and local models across terminal, IDE, and desktop.",
    },
  },

  unsloth: {
    whySwitch:
      "Unsloth dramatically cuts VRAM usage and speeds up single-GPU LoRA/QLoRA fine-tuning, but you still manage GPUs, training runs, and model serving yourself. Teams switch when they want managed fine-tuning APIs, turnkey deployment of custom weights, or dataset curation pipelines.",
    picks: [
      {
        slug: "hugging-face",
        bestFor: "End-to-end open-model hub, datasets, and managed endpoints",
        note: "Combines dataset hosting, Transformers/PEFT/TRL tooling, and one-click Inference Endpoints without stitching infrastructure together.",
      },
      {
        slug: "fireworks-ai",
        bestFor: "Serverless hosting of fine-tuned LoRA adapters",
        note: "Lets you train and serve custom open-weight models behind low-latency serverless endpoints with zero GPU babysitting.",
      },
      {
        slug: "together-ai",
        bestFor: "Managed cloud fine-tuning and OpenAI-compatible serving",
        note: "Handles multi-GPU fine-tuning jobs and immediate deployment for Llama, DeepSeek, and Qwen families.",
      },
    ],
    notes: {
      "hugging-face":
        "Choose Hugging Face when you need the broader PEFT/TRL ecosystem, versioned datasets, and hosted inference in one place.",
      "fireworks-ai":
        "Best fit if your bottleneck is serving fine-tuned models at low latency in production rather than squeezing a run onto one local GPU.",
      "together-ai":
        "Easier than self-hosting Unsloth when you want hosted fine-tuning jobs billed per token with instant OpenAI-compatible inference.",
      adaption:
        "Consider Adaption when dataset generation and SFT/DPO iteration are bigger bottlenecks than raw kernel speed.",
    },
  },

  docling: {
    whySwitch:
      "Docling gives you an MIT-licensed local Python pipeline for PDFs, Office docs, and tables, but heavy layouts, complex handwritten scans, and high-throughput ingestion require managing local CPU/GPU compute. Teams switch for faster GPU pipelines, managed OCR APIs with bounding boxes, or end-to-end multimodal VLMs.",
    picks: [
      {
        slug: "marker",
        bestFor: "High-speed local open-source PDF-to-Markdown",
        note: "Apache-2.0 local pipeline focused on fast layout, equations, and table conversion when you want to self-host.",
      },
      {
        slug: "reducto",
        bestFor: "Managed RAG parsing with exact bounding boxes",
        note: "Hosted API built specifically for messy tables, spreadsheets, slides, and citation-ready chunk coordinates.",
      },
      {
        slug: "llamaparse",
        bestFor: "Managed parsing across multiple accuracy tiers",
        note: "Hosted platform from LlamaIndex that scales without local GPUs and plugs directly into RAG pipelines.",
      },
      {
        slug: "mistral-ocr",
        bestFor: "Simple hosted OCR API for scans and PDFs",
        note: "Dedicated document-understanding endpoint returning per-page Markdown and structured outputs without running local models.",
      },
    ],
    notes: {
      marker:
        "Closest local open-source rival to Docling — test both on your ugliest PDFs (multi-column tables, math) before standardizing.",
      reducto:
        "Pick Reducto when you need visual bounding boxes for grounded citations and don't want to operate local parsing workers.",
      llamaparse:
        "Easier operational path than self-hosted Docling if your team wants hosted tiers tuned from fast text extraction up to agentic layout parsing.",
      unstructured:
        "Wider file-format connector ecosystem with both an Apache-2.0 library and hosted Transform API.",
      "mistral-ocr":
        "Cleaner API integration when most inputs are scanned PDFs or images and you prefer paying per page over hosting GPU inference.",
      "qwen3-vl":
        "Reach for an open-weights VLM when charts, diagrams, or handwritten forms break traditional layout parsers.",
    },
  },

  "qwen-code": {
    whySwitch:
      "Qwen Code gives you an Apache-2.0 agent wired cleanly for Qwen and OpenAI-compatible APIs, but developers compare alternatives for stronger first-party Claude or OpenAI harness integration, broader multi-provider plugin ecosystems, or stricter Git-first workflows.",
    picks: [
      {
        slug: "opencode",
        bestFor: "Broadest open-source provider support (200+ models)",
        note: "MIT-licensed agent with parallel sessions, plugins, MCP, and TUI/desktop/mobile surfaces.",
      },
      {
        slug: "claude-code",
        bestFor: "Best-in-class Claude workflow depth",
        note: "Adds hooks, skills, checkpoints, and subagents tuned specifically around Anthropic's models.",
      },
      {
        slug: "codex-cli",
        bestFor: "OpenAI models with sandboxed shell execution",
        note: "First-party OpenAI CLI with two-layer command approvals and local sandboxing.",
      },
      {
        slug: "aider",
        bestFor: "Git-native pair programming with any model",
        note: "Battle-tested Apache-2.0 terminal tool that keeps every edit isolated in clean Git commits.",
      },
    ],
    notes: {
      opencode:
        "Stronger plugin and provider ecosystem if you switch frequently across cloud and local models beyond Qwen.",
      "claude-code":
        "Worth moving to if Anthropic models are your primary driver and you rely on skills, hooks, and subagent delegation.",
      "codex-cli":
        "Best swap when standardizing on OpenAI models and local command sandboxing.",
      "gemini-cli":
        "Apache-2.0 peer with native Gemini 1M-token context support and built-in web/file tools.",
      aider:
        "Simpler, predictable Git-commit loop if you want fine-grained control over every file added to context.",
    },
  },

  "claude-for-chrome": {
    whySwitch:
      "Claude in Chrome runs inside your signed-in browser as a paid Anthropic extension, which is convenient for interactive tasks but not designed for headless CI automation, reproducible scripts, or model-agnostic browsing. Users switch when they need programmatic browser agents or a free AI-native Chromium browser.",
    picks: [
      {
        slug: "browser-use",
        bestFor: "Open-source programmatic browser agents (MIT)",
        note: "Drives a real browser from Python with any LLM — built for repeatable automated workflows rather than manual sidebar clicks.",
      },
      {
        slug: "skyvern",
        bestFor: "Vision-driven browser automation workflows",
        note: "Uses LLMs plus computer vision instead of brittle CSS selectors, with a workflow builder for recurring ops tasks.",
      },
      {
        slug: "perplexity-comet",
        bestFor: "Free AI browser with cross-tab assistant",
        note: "Replaces the extension with a dedicated Chromium browser that reads pages and acts across open tabs.",
      },
    ],
    notes: {
      "browser-use":
        "Choose Browser Use when you need code-controlled, headless, or scheduled browser automation instead of a human-in-the-loop Chrome extension.",
      skyvern:
        "Better suited for recurring form-filling and back-office portal workflows where DOM selectors break often.",
      "perplexity-comet":
        "Free Chromium alternative if you want built-in page reading and tab actions without tying your browser assistant to a paid Claude plan.",
      "dia-browser":
        "Worth comparing if you want an everyday AI-first Chromium browser from The Browser Company (Atlassian) focused on tab chat and personal workflows.",
    },
  },

  kiro: {
    whySwitch:
      "Kiro enforces a structured spec-first workflow (requirements → design → tasks → property-based checks) inside an AWS-backed IDE and CLI. Developers switch when they want faster ad-hoc editing, broader model/editor choice, terminal-first speed, or a standalone task planner that works with any coding agent.",
    picks: [
      {
        slug: "cursor",
        bestFor: "Fastest full-featured VS Code AI IDE",
        note: "Trades Kiro's strict spec pipeline for rapid inline edits, parallel agents, cloud agents, and broad model choice.",
      },
      {
        slug: "claude-code",
        bestFor: "Terminal-first agentic execution and custom skills",
        note: "Lets you pair lightweight specs or markdown plans with deep terminal automation, hooks, and subagents.",
      },
      {
        slug: "antigravity",
        bestFor: "Parallel Gemini-powered agents across IDE and CLI",
        note: "Google's agentic platform spans desktop, IDE, extensions, CLI, and Python SDK without locking you into AWS's spec flow.",
      },
      {
        slug: "taskmaster",
        bestFor: "Spec-to-task planning inside your existing editor",
        note: "Gives you PRD-to-subtask tracking without switching away from Cursor, Claude Code, or VS Code.",
      },
    ],
    notes: {
      cursor:
        "Better fit when Kiro's requirements/design ceremony slows down quick refactors and day-to-day feature work.",
      "claude-code":
        "Stronger when you prefer keeping specs in plain Git-tracked Markdown and letting a terminal agent drive tests and commits.",
      antigravity:
        "Direct platform rival if you want multi-agent orchestration across IDE, CLI, and SDK backed by Gemini models.",
      windsurf:
        "Now Devin Desktop from Cognition AI — worth testing if you want multi-step IDE flows without Kiro's AWS ecosystem ties.",
      taskmaster:
        "Keep your current IDE and bolt on PRD-driven dependency task tracking instead of adopting a new editor.",
    },
  },

  "figma-mcp": {
    whySwitch:
      "Figma MCP bridges existing Figma design systems (variables, frames, Code Connect) into a coding agent, which assumes your team maintains polished Figma files first. Teams switch when they want to skip Figma entirely and jump straight from prompt to working UI code or rapid prototypes.",
    picks: [
      {
        slug: "claude-design",
        bestFor: "Prototypes and decks directly with Claude",
        note: "Anthropic Labs tool that generates interactive prototypes and layouts grounded in your design system without round-tripping through Figma.",
      },
      {
        slug: "lovable",
        bestFor: "Prompt-to-full-stack web apps without a Figma step",
        note: "Best when founders or product teams want live, deployable full-stack apps rather than static mockups.",
      },
      {
        slug: "bolt",
        bestFor: "In-browser UI prototyping and live execution",
        note: "Builds, runs, and deploys full-stack web apps inside a WebContainer directly from prompts.",
      },
    ],
    notes: {
      "claude-design":
        "Closest alternative for design-system-aware prototypes when you want Claude to iterate visually without managing Figma MCP setup.",
      lovable:
        "Choose Lovable when the goal is shipping a working web app fast rather than maintaining Figma frames as the source of truth.",
      bolt: "Best for rapid interactive frontend/full-stack experiments in the browser with immediate live previews.",
    },
  },

  continue: {
    whySwitch:
      "Continue is a flexible Apache-2.0 IDE extension for wiring custom models into autocomplete and chat, but it takes more manual configuration for heavy multi-file autonomy. Developers switch for stronger agentic Plan/Act execution, deeper enterprise codebase indexing, or turnkey managed completions.",
    picks: [
      {
        slug: "cline",
        bestFor: "Open-source autonomous Plan & Act coding agent",
        note: "Apache-2.0 peer with far stronger multi-file editing, terminal execution, and explicit approval checkpoints across VS Code, JetBrains, and CLI.",
      },
      {
        slug: "github-copilot",
        bestFor: "Zero-config completions and GitHub integration",
        note: "Simpler team rollout with tight PR, IDE, and enterprise policy integration out of the box.",
      },
      {
        slug: "augment-code",
        bestFor: "Deep indexing on large, complex enterprise repos",
        note: "Purpose-built Context Engine that outperforms generic RAG indexing on sprawling production codebases.",
      },
      {
        slug: "tabnine",
        bestFor: "Air-gapped enterprise privacy and compliance",
        note: "Commercial self-hosted alternative with formal enterprise support and strict data-residency guarantees.",
      },
    ],
    notes: {
      cline:
        "Upgrade to Cline if you want to stay open-source (Apache-2.0) and BYO-model but need full agentic execution rather than chat + autocomplete.",
      "github-copilot":
        "Less tinkering than Continue — better when an engineering org wants one managed billing and policy surface.",
      "augment-code":
        "Worth paying for when Continue's local context retrieval struggles on multi-million-line repositories.",
      tabnine:
        "Stronger commercial governance if security teams require air-gapped self-hosting with an enterprise SLA.",
      aider:
        "Prefer Aider if you'd rather work in the terminal with Git-native auto-commits than inside an IDE sidebar.",
      tabby:
        "Note that Tabby's open-source development has stalled since early 2026 — evaluate Continue, Cline, or Tabnine before starting a new self-hosted rollout.",
    },
  },

  antigravity: {
    whySwitch:
      "Google Antigravity centers on Gemini-powered parallel agents across desktop, IDE, CLI, and Python SDK. Developers compare alternatives when they want a VS Code fork with multi-vendor models, native Rust editor speed, AWS spec-driven checks, or a lightweight terminal-only Gemini harness.",
    picks: [
      {
        slug: "cursor",
        bestFor: "Multi-model VS Code IDE with mature ecosystem",
        note: "Brings parallel agents, cloud agents, CLI, and frontier models across providers inside a familiar VS Code fork.",
      },
      {
        slug: "gemini-cli",
        bestFor: "Open-source terminal-only Gemini agent",
        note: "Stays in Google's Gemini ecosystem with a 1M-token window but drops the desktop/IDE wrapper for pure CLI speed.",
      },
      {
        slug: "kiro",
        bestFor: "Spec-driven requirements and property-based checks",
        note: "Enforces explicit requirements, design docs, and task checklists before writing code.",
      },
      {
        slug: "zed",
        bestFor: "Native Rust editor performance and multiplayer editing",
        note: "Open-source editor that skips Electron overhead while still offering built-in AI agent threads.",
      },
    ],
    notes: {
      cursor:
        "Best choice if you rely on non-Gemini models or VS Code extensions and want mature inline diff workflows.",
      "gemini-cli":
        "Pick Gemini CLI if you love Gemini's context window and speed but want an open-source terminal tool rather than a full platform.",
      windsurf:
        "Now Devin Desktop from Cognition AI — compare if you want agentic IDE flows tied into Cognition's broader engineering ecosystem.",
      kiro: "Stronger fit when teams want formal spec artifacts and task tracking built directly into the IDE.",
      jules:
        "Also from Google, but focused strictly on asynchronous GitHub PR execution in cloud VMs rather than interactive local IDE work.",
    },
  },

  "codex-cli": {
    whySwitch:
      "Codex CLI pairs OpenAI's models with strong local OS sandboxing and two-layer approvals, but it is built around OpenAI's ecosystem. Developers switch when they want Anthropic's Claude models, multi-provider freedom across 200+ models, Git-native auto-commits, or a full AI IDE.",
    picks: [
      {
        slug: "claude-code",
        bestFor: "Anthropic models, hooks, skills, and subagents",
        note: "The strongest direct rival if you prefer Claude models and programmable lifecycle hooks, slash commands, and subagents.",
      },
      {
        slug: "opencode",
        bestFor: "Open-source multi-provider freedom (200+ models)",
        note: "MIT-licensed TUI, desktop, and mobile agent when you refuse to lock your CLI to a single model vendor.",
      },
      {
        slug: "gemini-cli",
        bestFor: "Open-source CLI with 1M-token Gemini context",
        note: "Strong Apache-2.0 alternative for sprawling repos that benefit from very large context windows.",
      },
      {
        slug: "aider",
        bestFor: "Deterministic Git-commit workflows with any LLM",
        note: "Auto-commits every change cleanly and works reliably with cloud APIs or local Ollama/vLLM endpoints.",
      },
    ],
    notes: {
      "claude-code":
        "Choose Claude Code if you get better results from Claude on complex multi-file refactors or want mature skills/hooks/MCP ergonomics.",
      opencode:
        "Switch to OpenCode to mix OpenAI, Anthropic, Gemini, and local models inside one MIT-licensed CLI.",
      "gemini-cli":
        "Best swap when you want open-source terminal execution paired with Gemini's 1M context window.",
      aider:
        "Cleaner Git history and easier scripting when you prefer explicit file context over autonomous shell loops.",
      crush:
        "Strong option if you want to swap between OpenAI and local models mid-conversation with LSP diagnostics attached.",
      goose:
        "MCP-native open-source local agent (Agentic AI Foundation) when you want provider-neutral automation beyond coding.",
    },
  },

  "lm-studio": {
    whySwitch:
      "LM Studio makes local GGUF and MLX models effortless via a polished desktop UI, but it is not open-source and targets single-user workstations. Developers switch for fully open-source licensing, one-command CLI automation, multi-user team chat UIs, or high-throughput production GPU serving.",
    picks: [
      {
        slug: "ollama",
        bestFor: "One-command CLI local models and tool ecosystem",
        note: "MIT-licensed CLI and background server supported out of the box by almost every coding agent and framework.",
      },
      {
        slug: "jan",
        bestFor: "Open-source desktop GUI alternative to LM Studio",
        note: "Apache-2.0 offline desktop app running llama.cpp and MLX with MCP tools and cloud fallback.",
      },
      {
        slug: "vllm",
        bestFor: "Production multi-user GPU serving and throughput",
        note: "Replaces desktop runners with PagedAttention and continuous batching when serving concurrent traffic.",
      },
      {
        slug: "llama-cpp",
        bestFor: "Maximum control over flags, quantization, and backends",
        note: "The underlying MIT C/C++ engine when you want raw server control without a desktop wrapper.",
      },
    ],
    notes: {
      ollama:
        "Default swap for developers: simpler CLI pulls, scriptable Modelfiles, MIT license, and native Anthropic + OpenAI API compatibility.",
      jan: "Closest desktop UI replacement if you want a visual app like LM Studio under a true Apache-2.0 license.",
      "llama-cpp":
        "Go straight to llama-server when you need day-zero model support or fine-grained KV-cache and GPU offload flags.",
      vllm: "LM Studio isn't built for concurrent production API traffic — move to vLLM as soon as multiple users or services hit one GPU.",
      "open-webui":
        "Pair Open WebUI with Ollama or vLLM when you need a self-hosted multi-user team chat workspace with RAG and RBAC.",
    },
  },

  mastra: {
    whySwitch:
      "Mastra gives TypeScript teams an opinionated all-in-one stack (agents, workflows, RAG, memory, observability), but some teams want a lighter AI primitive library without framework lock-in, Python's deeper AI/ML ecosystem, or explicit graph-based state machines.",
    picks: [
      {
        slug: "vercel-ai-sdk",
        bestFor: "Lightweight TypeScript primitives without full-framework lock-in",
        note: "Apache-2.0 toolkit for unified model calls, streaming, structured outputs, and tool loops inside Next.js or Node apps.",
      },
      {
        slug: "openai-agents-sdk",
        bestFor: "Minimal multi-agent handoffs in TypeScript or Python",
        note: "MIT-licensed SDK focused cleanly on agents, handoffs, guardrails, and sessions with far less boilerplate.",
      },
      {
        slug: "langgraph",
        bestFor: "Low-level durable stateful agent graphs",
        note: "Best when complex branching, checkpointing, and human-in-the-loop pause/resume matter more than all-in-one convenience.",
      },
      {
        slug: "crewai",
        bestFor: "Role-based multi-agent crews in Python",
        note: "MIT-licensed Python option when your team prefers Python and event-driven Flows over TypeScript.",
      },
    ],
    notes: {
      "vercel-ai-sdk":
        "Best TypeScript alternative when Mastra feels heavier than you need — compose your own workflows on top of clean streaming and tool-calling primitives.",
      "openai-agents-sdk":
        "Lighter MIT framework if you want first-class agent handoffs and guardrails in TypeScript (or Python) without adopting Mastra's full platform.",
      langgraph:
        "Choose LangGraph when deterministic state transitions, time-travel checkpointing, and durable execution are core requirements.",
      langchain:
        "Post-1.0 LangChain sits on LangGraph with a standard create_agent loop and huge integration catalog, especially strong in Python.",
      crewai:
        "Pick CrewAI if your engineering stack is Python-first and you want role-based multi-agent orchestration.",
    },
  },

  "mcp-inspector": {
    whySwitch:
      "MCP Inspector is the official visual and CLI debugger for probing live MCP servers, not a framework for building servers or a directory for finding them. Developers look at related tools when they want faster Python server scaffolding with built-in test clients or a catalog of existing servers.",
    picks: [
      {
        slug: "fastmcp",
        bestFor: "Building and unit-testing Python MCP servers quickly",
        note: "Decorator-based Apache-2.0 framework with an in-memory client so you can run automated pytest suites without launching Inspector manually.",
      },
      {
        slug: "smithery",
        bestFor: "Discovering existing public MCP servers",
        note: "Public directory (now powered by Arcade.dev) for browsing community servers before building your own — note its hosting and CLI shut down.",
      },
    ],
    notes: {
      fastmcp:
        "Not a visual GUI debugger, but FastMCP's in-process test client replaces repetitive manual Inspector clicks during Python server development.",
      smithery:
        "Useful only as a lookup directory to check whether a server already exists; use MCP Inspector itself for actual protocol debugging.",
    },
  },

  "kilo-code": {
    whySwitch:
      "Kilo Code combines MIT open-source licensing with 500+ models at provider rates across VS Code, JetBrains, and CLI, but developers still compare alternatives for Cline's mature Plan/Act governance, Cursor's deeper editor-level UX, or ByteDance's standalone AI IDE.",
    picks: [
      {
        slug: "cline",
        bestFor: "Battle-tested open-source Plan & Act workflow",
        note: "The original Apache-2.0 VS Code/JetBrains/CLI coding agent with granular per-action approval controls and broad enterprise adoption.",
      },
      {
        slug: "cursor",
        bestFor: "Tightly integrated AI IDE with tab autocomplete & cloud agents",
        note: "Full VS Code fork delivering low-latency tab completions, inline edits, and parallel background agents beyond an extension panel.",
      },
      {
        slug: "trae",
        bestFor: "Standalone AI IDE with autonomous SOLO mode",
        note: "Full editor alternative pairing CUE autocomplete with parallel agent windows.",
      },
    ],
    notes: {
      cline:
        "Closest open-source extension peer — choose Cline if you prefer its established Plan/Act UX and Apache-2.0 governance over Kilo Code's OpenCode-based architecture.",
      cursor:
        "Move from an extension to Cursor when you want first-class tab autocomplete, multi-agent worktrees, and cloud execution tightly integrated into the editor.",
      trae: "Worth evaluating if you want a full standalone IDE rather than a VS Code sidebar extension.",
      "roo-code":
        "Discontinued on May 15, 2026 — Kilo Code itself began as a Roo Code fork, so do not migrate to Roo Code for new work.",
    },
  },

  zed: {
    whySwitch:
      "Zed delivers unmatched Rust-native speed and multiplayer collaboration, but its extension ecosystem is smaller than VS Code's and its AI workflows are less opinionated than dedicated agentic IDEs. Developers switch when they need full VS Code plugin compatibility, cloud agents, or spec-driven workflows.",
    picks: [
      {
        slug: "cursor",
        bestFor: "Full VS Code extension compatibility and mature AI workflows",
        note: "Keeps every VS Code plugin working while adding parallel agents, cloud agents, and tuned tab completions.",
      },
      {
        slug: "windsurf",
        bestFor: "Multi-step agentic flows in a VS Code-compatible IDE",
        note: "Now Devin Desktop from Cognition AI — built around end-to-end codebase flows rather than editor-first minimalism.",
      },
      {
        slug: "antigravity",
        bestFor: "Parallel Gemini agents across desktop, IDE, and CLI",
        note: "Google's agentic platform if you want coordinated multi-agent execution and Python SDK control.",
      },
    ],
    notes: {
      cursor:
        "The standard move if you miss VS Code extensions or want more mature inline diff and parallel-agent features than Zed offers.",
      windsurf:
        "Better fit when you want deeply integrated multi-step agent flows inside a VS Code-based workspace.",
      antigravity:
        "Strong choice for Gemini-first developers wanting parallel agent orchestration across IDE and CLI.",
      trae: "Another VS Code-derived AI IDE with autonomous SOLO mode and CUE autocomplete.",
      void: "Deprecated open-source VS Code fork — skip Void for new adoption and look at Cursor, Zed, or Cline instead.",
    },
  },

  e2b: {
    whySwitch:
      "E2B gives agents isolated Firecracker microVMs with pause/resume and desktop VMs, but teams look at alternatives for sub-100ms container startups, GPU workloads in pure Python, native Vercel deployment billing, or managed headless browsers.",
    picks: [
      {
        slug: "daytona",
        bestFor: "Sub-90ms startup and multi-OS/GPU sandboxes",
        note: "Offers fast Linux containers by default alongside Linux VMs, Windows, macOS, and GPU compute.",
      },
      {
        slug: "modal",
        bestFor: "Python-first sandboxes plus serverless GPUs",
        note: "Ideal when your agent code runs alongside custom Python ML inference or batch GPU jobs in one platform.",
      },
      {
        slug: "vercel-sandbox",
        bestFor: "Firecracker microVMs natively inside Vercel apps",
        note: "Zero extra vendor overhead if your AI app already deploys on Vercel and runs Node or Python agent code.",
      },
      {
        slug: "browserbase",
        bestFor: "Browser automation rather than shell code execution",
        note: "Skip full desktop VMs when your agent only needs managed stealth cloud browsers.",
      },
    ],
    notes: {
      daytona:
        "Strongest direct rival to E2B when cold-start latency (<90ms) or non-Linux/GPU environments matter.",
      modal:
        "Better unified stack for Python AI teams that need both untrusted code sandboxes and scalable GPU functions.",
      "vercel-sandbox":
        "Same Firecracker isolation model as E2B, streamlined for TypeScript/Next.js teams already on Vercel.",
      browserbase:
        "Choose Browserbase instead of E2B's desktop VMs whenever the agent's job is pure web browsing and DOM automation.",
    },
  },

  "google-adk": {
    whySwitch:
      "Google ADK shines for multi-language teams (Python, Java, Go, Kotlin, TypeScript) wanting code-first evaluation and Google Cloud alignment, but many Python teams prefer lighter type-safe schemas, explicit durable graph runtimes, or smaller agent SDKs.",
    picks: [
      {
        slug: "pydantic-ai",
        bestFor: "Type-safe Python agents with validated structured outputs",
        note: "Brings Pydantic validation, clean dependency injection, and durable execution with minimal framework ceremony.",
      },
      {
        slug: "langgraph",
        bestFor: "Complex stateful graphs, checkpointing, and human-in-the-loop",
        note: "Gives fine-grained control over cycles, branching, persistence, and interrupts in production.",
      },
      {
        slug: "openai-agents-sdk",
        bestFor: "Minimalist agent handoffs and guardrails",
        note: "Light MIT SDK in Python and TypeScript when you want clean primitives without Google ADK's broader surface.",
      },
      {
        slug: "crewai",
        bestFor: "Role-based multi-agent crews and event Flows",
        note: "Faster high-level setup when modeling teams of specialized agents in Python.",
      },
    ],
    notes: {
      "pydantic-ai":
        "Best swap for Python engineers who want strict static typing, validated tool outputs, and model-agnostic ergonomics.",
      langgraph:
        "Stronger fit when you need low-level graph state control and battle-tested checkpoint persistence.",
      "openai-agents-sdk":
        "Simpler learning curve for multi-agent handoffs, guardrails, and built-in session management.",
      crewai:
        "More batteries-included for role-driven agent orchestration than Google ADK's lower-level code primitives.",
      autogen:
        "Note that Microsoft archived AutoGen in favor of Microsoft Agent Framework (with AG2 as the community fork) — factor that in before migrating.",
    },
  },

  tabby: {
    whySwitch:
      "Tabby's open-source development has stalled since early 2026, making migration a practical necessity for teams running self-hosted IDE assistants. The right replacement depends on whether you want an active open-source extension, commercial air-gapped hosting, or a managed enterprise assistant.",
    picks: [
      {
        slug: "continue",
        bestFor: "Actively maintained Apache-2.0 self-hosted IDE extension",
        note: "Direct open-source replacement that connects VS Code and JetBrains to your own vLLM, Ollama, or internal model endpoints.",
      },
      {
        slug: "tabnine",
        bestFor: "Commercial air-gapped and self-hosted enterprise support",
        note: "Purpose-built for strict privacy, VPC/on-prem deployments, and enterprise SLAs without maintaining OSS servers.",
      },
      {
        slug: "github-copilot",
        bestFor: "Managed enterprise autocomplete and agent mode",
        note: "Best move if self-hosting is no longer a hard requirement and you want turnkey IDE + GitHub integration.",
      },
    ],
    notes: {
      continue:
        "Closest open-source migration path from Tabby: keep your self-hosted inference servers (vLLM/Ollama) and swap the IDE layer to Continue.",
      tabnine:
        "Choose Tabnine if compliance requires on-prem or air-gapped deployment backed by a commercial vendor rather than a community project.",
      "github-copilot":
        "Lowest maintenance burden if your organization can use cloud-hosted models with zero-retention enterprise terms.",
      cody: "Consider Sourcegraph Cody if deep multi-repo code search across an enterprise codebase is the main goal.",
    },
  },

  deepeval: {
    whySwitch:
      "DeepEval works cleanly for Python teams wanting pytest-style unit tests for LLM apps, but non-Python teams, prompt-comparison workflows, red-teaming pipelines, and RAG-specific retrieval diagnostics often fit better in a dedicated CLI or RAG eval library.",
    picks: [
      {
        slug: "promptfoo",
        bestFor: "Language-agnostic CLI evals, model matrices, and red-teaming",
        note: "MIT-licensed CLI driven by YAML configs — ideal for comparing prompts/models side by side and running automated security red-teaming in CI.",
      },
      {
        slug: "ragas",
        bestFor: "Dedicated RAG retrieval vs. generation metrics in Python",
        note: "Apache-2.0 library laser-focused on separating context precision/recall failures from faithfulness issues in RAG pipelines.",
      },
    ],
    notes: {
      promptfoo:
        "Better than DeepEval when your app isn't Python, when you want visual side-by-side prompt/model comparison matrices, or when red-teaming is a priority.",
      ragas:
        "Prefer RAGAS when you primarily need specialized RAG evaluation metrics and synthetic testset generation without DeepEval's broader test runner.",
    },
  },

  dify: {
    whySwitch:
      "Dify bundles visual LLM workflows, RAG pipelines, and LLMOps under a modified open-source license, but teams switch when they need 1,500+ SaaS business integrations, cleaner code-first version control, or a lighter drag-and-drop LangChain canvas.",
    picks: [
      {
        slug: "n8n",
        bestFor: "AI workflows wired into 1,500+ business apps",
        note: "Far stronger SaaS connector ecosystem and webhook/schedule triggers alongside native AI agent nodes.",
      },
      {
        slug: "langchain",
        bestFor: "Full code-first control, Git review, and custom logic",
        note: "Eliminates visual-canvas ceilings when workflows need automated unit tests, code review, and LangGraph durability.",
      },
      {
        slug: "flowise",
        bestFor: "Lightweight open-source visual LLM prototyping",
        note: "Simpler Apache-2.0 Community Edition canvas for assembling chains and agents quickly without Dify's heavier platform footprint.",
      },
    ],
    notes: {
      n8n: "Switch to n8n when your workflow touches CRMs, Slack, databases, and email — Dify is AI-first, while n8n is automation-first with AI built in.",
      langchain:
        "Move to code when visual graphs become hard to diff, test, and deploy cleanly through CI/CD.",
      flowise:
        "Lighter self-hosted canvas if you want quick drag-and-drop agent experiments on Apache-2.0 Community Edition.",
    },
  },

  "browser-use": {
    whySwitch:
      "Browser Use gives Python agents flexible open-ended browser control, which can be non-deterministic and token-heavy on routine flows. Teams switch for hybrid Playwright + natural-language code, lightweight MCP browser control inside coding agents, vision-first workflows, or managed stealth browsers.",
    picks: [
      {
        slug: "stagehand",
        bestFor: "Deterministic Playwright code mixed with AI act/extract",
        note: "MIT SDK that lets you write reliable Playwright steps for stable parts of a flow and invoke AI only where pages change.",
      },
      {
        slug: "playwright-mcp",
        bestFor: "Connecting coding agents to a browser over MCP",
        note: "Microsoft's accessibility-tree MCP server uses far fewer tokens than screenshot-heavy loops for QA and UI debugging.",
      },
      {
        slug: "skyvern",
        bestFor: "Vision-driven back-office workflows without brittle selectors",
        note: "Adds a structured workflow builder and computer-vision element targeting for messy enterprise portals.",
      },
      {
        slug: "browserbase",
        bestFor: "Managed serverless cloud browsers with stealth",
        note: "Solves CAPTCHA, proxy, and browser-fleet scaling (often paired underneath Browser Use or Stagehand in production).",
      },
    ],
    notes: {
      stagehand:
        "Choose Stagehand when Browser Use feels too unpredictable — mix deterministic Playwright actions with targeted AI fallbacks.",
      "playwright-mcp":
        "Faster and cheaper when a coding agent (like Claude Code) just needs structured DOM inspection and clicks during development.",
      "chrome-devtools-mcp":
        "Google's official Apache-2.0 server — better than Browser Use when you need live DevTools network, console, and performance traces.",
      skyvern:
        "Better fit for repeatable multi-step portal automation where a visual workflow builder beats raw Python scripts.",
      firecrawl:
        "Skip driving a browser agent completely if your actual goal is extracting clean Markdown or JSON from web pages.",
    },
  },

  assemblyai: {
    whySwitch:
      "AssemblyAI excels at recorded transcription and speech-understanding add-ons, but real-time voice-agent builders often look at alternatives for ultra-low-latency streaming TTS/STT turn-taking, bundled voice-agent APIs, or zero-API-cost self-hosted transcription.",
    picks: [
      {
        slug: "deepgram",
        bestFor: "Low-latency streaming STT/TTS and bundled voice agents",
        note: "Pairs Nova-3 and Flux speech-to-text with Aura-2 TTS and a unified Voice Agent API for conversational latency budgets.",
      },
      {
        slug: "cartesia",
        bestFor: "Real-time multilingual streaming TTS and turn detection",
        note: "Built specifically around Sonic streaming TTS across 44 languages and Ink STT with native turn-taking.",
      },
      {
        slug: "whisper",
        bestFor: "Self-hosted, MIT-licensed transcription with zero per-minute fees",
        note: "Open-weights standard when data privacy or high batch audio volume favors running transcription on your own GPUs.",
      },
    ],
    notes: {
      deepgram:
        "Strongest direct swap for real-time voice agents where streaming latency and combined STT + TTS matter more than post-call analytics.",
      cartesia:
        "Pick Cartesia when expressive, ultra-low-latency streaming voice synthesis across many languages is the top priority.",
      whisper:
        "Choose Whisper when audio cannot leave your infrastructure or batch transcription spend makes self-hosting cheaper.",
    },
  },

  lancedb: {
    whySwitch:
      "LanceDB's embedded columnar design on local disk or S3 avoids operating a separate database cluster, which is ideal for lightweight deployments — but teams switch when they already run Postgres, need a dedicated Rust vector server with rich filtering, or want fully managed serverless object-storage scaling.",
    picks: [
      {
        slug: "pgvector",
        bestFor: "Teams already running PostgreSQL",
        note: "Keeps vectors transactional beside your relational tables, joins, backups, and permissions with zero extra database to operate.",
      },
      {
        slug: "qdrant",
        bestFor: "High-throughput dedicated vector server with rich payload filtering",
        note: "Rust engine offering hybrid search, quantization, and fast filtered ANN queries self-hosted or in managed cloud.",
      },
      {
        slug: "turbopuffer",
        bestFor: "Managed serverless vector + full-text search on object storage",
        note: "Similar object-storage economics to LanceDB without operating your own storage/query layer.",
      },
      {
        slug: "chroma",
        bestFor: "Quick Python in-process prototypes",
        note: "Simple `pip install chromadb` developer experience for small local RAG experiments and single-node deployments.",
      },
    ],
    notes: {
      pgvector:
        "Default alternative whenever your app already uses Postgres — avoids synchronizing metadata and permissions across two databases.",
      qdrant:
        "Upgrade to Qdrant when you need low-latency concurrent queries, complex metadata filters, and memory-saving quantization at scale.",
      turbopuffer:
        "Closest architectural cousin (object-storage-backed vector + FTS) delivered as a managed usage-based service.",
      chroma:
        "Comparable in-process Python start, though LanceDB generally scales better to larger disk/object-storage corpora.",
    },
  },

  ollama: {
    whySwitch:
      "Ollama is the easiest one-command local model runner, but its simplified abstraction hides engine knobs and caps concurrent throughput. Developers switch for a polished desktop GUI, raw llama.cpp control, high-concurrency GPU serving, or cloud serverless inference.",
    picks: [
      {
        slug: "vllm",
        bestFor: "Multi-user production inference and max GPU throughput",
        note: "Adds PagedAttention and continuous batching for concurrent API workloads where Ollama bottlenecks.",
      },
      {
        slug: "lm-studio",
        bestFor: "Visual desktop chat, model inspection, and MLX/llama.cpp tuning",
        note: "Richer local GUI for comparing quantizations, inspecting context usage, and running an OpenAI-compatible daemon.",
      },
      {
        slug: "llama-cpp",
        bestFor: "Day-zero model support and exact engine flags",
        note: "Direct MIT C/C++ runtime behind Ollama when you want full control over GGUF quantization, context, and GPU layers.",
      },
      {
        slug: "jan",
        bestFor: "Open-source offline desktop app with MCP tools",
        note: "Apache-2.0 desktop chat client running llama.cpp/MLX locally alongside optional cloud providers.",
      },
    ],
    notes: {
      vllm: "Mandatory upgrade once you move from single-developer local testing to serving concurrent production requests on GPUs.",
      "lm-studio":
        "Better local developer UX if you prefer clicking through model variants, hardware offload sliders, and chat presets.",
      "llama-cpp":
        "Use llama-server directly when Ollama lags behind new model architectures or hides a runtime flag you need.",
      jan: "Best choice if you want a desktop interface like LM Studio while keeping a strict Apache-2.0 open-source license.",
      "hugging-face":
        "Skip local hardware completely when you want serverless Inference Providers or dedicated endpoints for models too large for your machine.",
    },
  },

  crush: {
    whySwitch:
      "Crush pairs Charm's polished TUI with LSP context and mid-session model switching under a source-available FSL-1.1-MIT license. Developers switch for pure OSI open-source licensing (MIT/Apache-2.0), deeper first-party Claude or OpenAI harness capabilities, or Git-commit-first workflows.",
    picks: [
      {
        slug: "opencode",
        bestFor: "MIT-licensed multi-provider TUI, desktop, and mobile agent",
        note: "Closest TUI peer with true MIT licensing, 200+ providers, parallel sessions, and a rich plugin ecosystem.",
      },
      {
        slug: "claude-code",
        bestFor: "First-party Claude hooks, skills, and subagent orchestration",
        note: "Deepest workflow tooling if your team runs primarily on Anthropic's models.",
      },
      {
        slug: "codex-cli",
        bestFor: "OpenAI models with two-layer sandboxed approvals",
        note: "Purpose-built local sandbox and approval model for OpenAI coding workflows.",
      },
      {
        slug: "aider",
        bestFor: "Apache-2.0 Git-native pair programming",
        note: "Auto-commits each logical change cleanly and stays scriptable for automated CLI runs.",
      },
    ],
    notes: {
      opencode:
        "Most direct drop-in swap if Crush's source-available FSL license is a blocker or you want desktop/mobile companions.",
      "claude-code":
        "Switch when Anthropic-specific features (skills, hooks, checkpoints, subagents) matter more than switching models mid-thread.",
      "codex-cli":
        "Better default if you standardize on OpenAI models and OS-level shell sandboxing.",
      "gemini-cli":
        "Apache-2.0 peer centered on Gemini's 1M-token context window.",
      aider:
        "Lighter, predictable Git-commit workflow without an interactive TUI.",
    },
  },

  "jina-reader": {
    whySwitch:
      "Jina Reader's `r.jina.ai/` prefix is hard to beat for one-off URL-to-Markdown fetches, but production agents often need full multi-page site crawling, structured JSON extraction, dedicated semantic web search APIs, or version-pinned library docs over MCP.",
    picks: [
      {
        slug: "firecrawl",
        bestFor: "Full-site crawling, JS rendering, and structured extraction",
        note: "Handles multi-page crawls, sitemaps, and schema-validated JSON output beyond single-URL Markdown conversion.",
      },
      {
        slug: "tavily",
        bestFor: "All-in-one LLM search, extract, crawl, and research APIs",
        note: "Purpose-built agent web layer combining ranked search results with clean page extraction behind one SDK.",
      },
      {
        slug: "exa",
        bestFor: "Semantic/neural web discovery and monitoring",
        note: "Stronger than simple search wrappers when finding niche technical sources, Websets, or monitoring topics over time.",
      },
      {
        slug: "context7",
        bestFor: "Version-specific library documentation inside coding agents",
        note: "Better than scraping arbitrary URLs when your coding agent just needs accurate SDK and framework docs via MCP.",
      },
    ],
    notes: {
      firecrawl:
        "Upgrade to Firecrawl when you need reliable multi-page site crawls, interactive actions, or structured JSON schemas rather than single-page Markdown.",
      tavily:
        "Stronger fit when your agent starts from a search query rather than a known URL and needs compact, citation-ready snippets.",
      exa: "Choose Exa for high-precision semantic web search and content retrieval across research-heavy agent pipelines.",
      "context-dev":
        "Direct API peer offering URL-to-Markdown/JSON scraping alongside search, crawl, and map endpoints.",
      keenable:
        "Worth testing if you want a search-plus-fetch API backed by an independent web index with realtime mode.",
      "ref-tools":
        "Better suited than general web scrapers when retrieving targeted chunks from public docs and private GitHub repos.",
    },
  },

  "claude-code": {
    whySwitch:
      "Claude Code is tightly integrated around Anthropic's models and paid plans. Teams evaluate alternatives when they need multi-provider or local open-weight models, an open-source CLI, a full visual VS Code IDE with inline tab completions, or asynchronous cloud PR agents.",
    picks: [
      {
        slug: "opencode",
        bestFor: "MIT open-source terminal agent with 200+ model providers",
        note: "Best drop-in CLI alternative when you want Claude Code's terminal ergonomics without Anthropic model lock-in.",
      },
      {
        slug: "codex-cli",
        bestFor: "OpenAI models with OS-level command sandboxing",
        note: "OpenAI's open-source terminal agent with built-in sandboxing and two-layer approval prompts.",
      },
      {
        slug: "cursor",
        bestFor: "Visual VS Code IDE with inline diffs, tab autocomplete, and cloud agents",
        note: "Better fit when you want a visual editor, low-latency tab completions, and parallel UI panes rather than a pure terminal.",
      },
      {
        slug: "aider",
        bestFor: "Git-native, model-agnostic CLI pair programming",
        note: "Apache-2.0 terminal tool that works with any cloud or local model and creates clean auto-commits per change.",
      },
      {
        slug: "cline",
        bestFor: "Open-source Plan/Act agent inside VS Code or JetBrains",
        note: "Keep your existing editor and API keys while getting transparent file-by-file approvals.",
      },
    ],
    notes: {
      opencode:
        "Closest open-source terminal rival — switch here if you want multi-provider routing (including local models) under MIT.",
      "codex-cli":
        "Natural counterpart for teams standardized on OpenAI subscriptions or API keys.",
      "gemini-cli":
        "Apache-2.0 CLI alternative when Gemini's 1M-token context window fits large monorepos better.",
      cursor:
        "Choose Cursor when you prefer reviewing visual inline diffs and using tab autocomplete alongside parallel agents.",
      aider:
        "Stronger for deterministic, scriptable Git workflows where you control exact files in context.",
      cline:
        "Best open-source choice if you want Claude Code-like autonomy inside VS Code or JetBrains with BYO API keys.",
      devin:
        "Pick Devin (or Jules) when you want asynchronous cloud VMs opening PRs in the background instead of an interactive local CLI.",
    },
  },

  cursor: {
    whySwitch:
      "Cursor is a proprietary VS Code fork with its own pricing and model routing (part of SpaceX since August 2026). Developers switch when they prefer staying in stock VS Code or JetBrains, working terminal-first with an agentic CLI, using an open-source editor, or bringing their own API keys.",
    picks: [
      {
        slug: "claude-code",
        bestFor: "Terminal-first autonomous coding and custom workflows",
        note: "Pairs with any editor (VS Code, Neovim, JetBrains, Zed) and leads on multi-file terminal execution, hooks, and skills.",
      },
      {
        slug: "cline",
        bestFor: "Open-source BYO-key agent inside stock VS Code or JetBrains",
        note: "No editor fork required — keep your exact IDE setup and pay model providers directly.",
      },
      {
        slug: "github-copilot",
        bestFor: "Enterprise governance inside stock VS Code and JetBrains",
        note: "Native GitHub billing, IP indemnity, and admin policy controls without migrating editors.",
      },
      {
        slug: "windsurf",
        bestFor: "Direct AI-IDE rival with multi-step flows",
        note: "Now Devin Desktop from Cognition AI — built around end-to-end codebase flows in a VS Code-compatible workspace.",
      },
      {
        slug: "zed",
        bestFor: "Open-source native Rust speed without Electron",
        note: "Dramatically snappier startup and editing with built-in AI threads and multiplayer collaboration.",
      },
    ],
    notes: {
      "claude-code":
        "Many teams pair or replace Cursor's Composer with Claude Code for heavier architectural refactors and CLI test loops.",
      cline:
        "Best switch if you refuse to move off stock VS Code/JetBrains or want transparent token costs via your own API keys.",
      "kilo-code":
        "MIT-licensed extension rival to Cursor supporting 500+ models at provider rates across VS Code, JetBrains, and CLI.",
      "github-copilot":
        "Easiest enterprise approval path when IT won't greenlight a forked editor.",
      antigravity:
        "Google's full agentic IDE + CLI + SDK platform if your stack leans toward Gemini models and parallel agent runs.",
      kiro: "Consider Kiro when you want formal requirements-and-design specs checked before code lands.",
      zed: "Choose Zed if Electron editor lag bothers you more than losing VS Code extensions.",
    },
  },

  windsurf: {
    whySwitch:
      "Windsurf's transition into Devin Desktop under Cognition AI has pushed teams to re-evaluate their IDE options — looking for a more established VS Code fork, stock-editor extensions, open-source speed, or tighter Google/AWS/GitHub platform alignment.",
    picks: [
      {
        slug: "cursor",
        bestFor: "Most mature VS Code-fork AI IDE",
        note: "Closest day-to-day feel with parallel agents, cloud agents, CLI, and fast inline tab completions.",
      },
      {
        slug: "antigravity",
        bestFor: "Parallel Gemini agents across IDE, desktop, and CLI",
        note: "Google's agentic platform if you want coordinated multi-agent execution and Python SDK control.",
      },
      {
        slug: "github-copilot",
        bestFor: "Stock VS Code / JetBrains without an IDE fork",
        note: "Keeps your standard editor and ties inline completions plus agent mode directly into GitHub.",
      },
      {
        slug: "kiro",
        bestFor: "Spec-driven development with property-based checks",
        note: "AWS's IDE and CLI for teams that want explicit requirements, design, and task artifacts.",
      },
    ],
    notes: {
      cursor:
        "Easiest one-to-one swap from Windsurf/Devin Desktop with nearly identical VS Code ergonomics and mature multi-agent tooling.",
      antigravity:
        "Strong platform alternative if you prefer Google's Gemini ecosystem and CLI/SDK extensibility.",
      "github-copilot":
        "Best move if you want to return to stock VS Code or JetBrains with simplified enterprise licensing.",
      "augment-code":
        "Worth testing over Windsurf on massive monorepos where deep whole-codebase context indexing beats flow-based edits.",
      zed: "Choose Zed if you want an open-source, non-Electron native editor with built-in AI assistance.",
    },
  },

  llamaindex: {
    whySwitch:
      "LlamaIndex remains a strong MIT Python library for RAG and data agents, though its parent company's commercial focus has shifted heavily toward the hosted LlamaParse platform. Teams switch when they want a broader general-purpose agent runtime or a lightweight, standalone chunking library without framework overhead.",
    picks: [
      {
        slug: "langchain",
        bestFor: "General-purpose agent loops on the LangGraph runtime",
        note: "Post-1.0 LangChain standardizes on `create_agent` over LangGraph with middleware, broad tool integrations, and durable state.",
      },
      {
        slug: "chonkie",
        bestFor: "Fast, dependency-light RAG chunking without a full framework",
        note: "Replaces LlamaIndex's ingestion stack when all you actually need is clean, fast text splitting inside your own Python code.",
      },
    ],
    notes: {
      langchain:
        "Choose LangChain when your app is evolving beyond document retrieval into complex stateful multi-step agents backed by LangGraph.",
      chonkie:
        "Choose Chonkie if you were only pulling in LlamaIndex for text splitters — far fewer dependencies and faster chunking across strategies.",
    },
  },

  n8n: {
    whySwitch:
      "n8n is a powerhouse for self-hosted workflow automation across 1,500+ apps, but its fair-code Sustainable Use License limits commercial SaaS embedding and its AI features sit inside a general automation canvas. Teams switch for AI-native RAG/LLMOps platforms, permissive Apache-2.0 builders, or zero-setup cloud AI agents.",
    picks: [
      {
        slug: "dify",
        bestFor: "AI-native RAG pipelines, prompt management, and LLMOps",
        note: "Purpose-built for LLM applications with built-in knowledge bases, model evals, and sandboxed agents over Docker Compose.",
      },
      {
        slug: "flowise",
        bestFor: "Apache-2.0 Community Edition visual LLM prototyping",
        note: "Lighter open-source drag-and-drop builder specifically focused on chaining prompts, tools, and vector stores.",
      },
      {
        slug: "zapier-agents",
        bestFor: "No-code cloud agents across 9,000+ apps with zero hosting",
        note: "Replaces self-hosted n8n maintenance when non-technical teams just want plain-English instructions running on a schedule.",
      },
      {
        slug: "lindy",
        bestFor: "Turnkey AI teammate for Slack, email, and meetings",
        note: "Skip wiring workflow nodes entirely if you want a managed business assistant with reusable skills.",
      },
    ],
    notes: {
      dify: "Choose Dify over n8n when your core workload is RAG, prompt iteration, and LLM app hosting rather than stitching dozens of non-AI SaaS webhooks.",
      flowise:
        "Better fit if n8n's fair-code license blocks your use case and you only need an Apache-2.0 Community visual LLM builder.",
      "zapier-agents":
        "Worth the move for non-engineering teams that value 9,000+ managed integrations and natural-language setup over self-hosting.",
      lindy:
        "Pick Lindy when you want an out-of-the-box Slack and meeting teammate instead of maintaining workflow graphs.",
    },
  },
};
