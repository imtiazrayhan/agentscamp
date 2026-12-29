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

export interface AlternativeGroup {
  /** URL anchor slug (e.g. "cloud-mcps"). */
  id: string;
  /** Short category heading (e.g. "Cloud MCPs"). */
  title: string;
  /** One-sentence explanation of when this substitute category applies. */
  description: string;
  /** Ordered tool slugs in this group (each must resolve in `toolAlternativesCollection(slug).items`). */
  slugs: string[];
}

export interface AlternativeFaqEntry {
  q: string;
  a: string;
}

export interface AlternativesEditorial {
  /** Optional custom page/meta description override (70–160 chars recommended). */
  description?: string;
  /** Why developers look beyond this tool — concrete trade-offs, not filler. */
  whySwitch: string;
  /** Ordered quick-pick verdicts rendered above the comparison table. */
  picks: AlternativePick[];
  /** Optional per-alternative switching notes shown in AlternativesList. */
  notes?: Record<string, string>;
  /** Optional substitute-category grouping for multi-job tools (e.g. cloudflare-mcp). */
  groups?: AlternativeGroup[];
  /** Optional FAQ rendered visibly alongside FAQPage JSON-LD (1:1 parity). */
  faq?: AlternativeFaqEntry[];
}

export const ALTERNATIVES_EDITORIAL: Record<string, AlternativesEditorial> = {
  "desktop-commander": {
    description:
      "9 Desktop Commander alternatives for local file and shell access — safer read-only MCPs, LSP symbol editors, native CLI agents, and AI terminals.",
    whySwitch:
      "Desktop Commander gives Claude Desktop local shell execution, search, and diff-based editing over MCP, which also means every command runs with your full user-account permissions. Developers switch for four distinct reasons: removing shell access with a strictly directory-scoped MCP server, upgrading raw text edits to LSP symbol refactoring, dropping the MCP middle layer for a standalone coding agent or open-source MCP desktop app, or working inside an AI-native terminal.",
    groups: [
      {
        id: "file-code-mcp",
        title: "Local file & code MCP servers",
        description:
          "Stay inside Claude Desktop or any MCP client while narrowing blast radius or upgrading from text diffs to LSP symbols.",
        slugs: ["filesystem-mcp", "serena"],
      },
      {
        id: "standalone-agents",
        title: "Standalone local coding & desktop agents",
        description:
          "Native shell, diff, permission, and Git tooling with no MCP bridge required.",
        slugs: [
          "claude-code",
          "goose",
          "codex-cli",
          "opencode",
          "aider",
          "claude-cowork",
        ],
      },
      {
        id: "ai-terminals",
        title: "AI-native terminals",
        description:
          "Keep your shell workflow front and center with integrated agent workflows.",
        slugs: ["warp"],
      },
    ],
    picks: [
      {
        slug: "filesystem-mcp",
        bestFor: "Directory-scoped file access with zero shell execution",
        note: "Official MCP reference server supporting --read-only and per-path --read-only-dir boundaries so an agent cannot escape via bash.",
      },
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
      {
        slug: "goose",
        bestFor: "Open-source MCP-native desktop and CLI agent (Apache-2.0)",
        note: "Runs shell and file workflows locally across 15+ model providers without locking you into Claude Desktop.",
      },
      {
        slug: "claude-cowork",
        bestFor: "Non-coding knowledge work across local folders and browser",
        note: "First-party Anthropic agent merged into Claude for multi-step document and folder workflows without running an npx stdio server.",
      },
    ],
    notes: {
      "filesystem-mcp":
        "Pick Filesystem MCP over Desktop Commander whenever you only need file read/edit access inside Claude Desktop and want server-enforced --read-only or --read-only-dir isolation with no terminal tool. Skip both inside Claude Code or Codex CLI (2,926 redundant upfront o200k tokens).",
      serena:
        "Choose Serena when you want to stay inside an MCP client (like Claude Desktop or Cursor) but need accurate LSP symbol lookup and scoped edits instead of whole-file text reads. Note v2.0 moved Serena's app license to GPL-3.0-or-later.",
      "claude-code":
        "Choose Claude Code if you were only using Desktop Commander to turn Claude Desktop into a local coding agent — native file tools, sandboxing, and Git integration remove the MCP middle layer.",
      goose:
        "Closest open-source desktop-plus-CLI replacement: native shell and file execution, MCP extensions, and Apache-2.0 licensing with 15+ providers including local models.",
      "codex-cli":
        "Strong switch if you run OpenAI models and want OS-level local execution sandboxing plus command approvals built into the binary rather than an unsandboxed stdio MCP server.",
      opencode:
        "MIT-licensed terminal, desktop, and mobile coding agent supporting 200+ model providers when you want built-in shell/edit tools without Claude Desktop.",
      aider:
        "Prefer Aider for deterministic, Git-commit-per-change editing loops, tree-sitter repo maps, and Apache-2.0 scripting in the terminal.",
      "claude-cowork":
        "Skip MCP setup entirely if your work is documents, spreadsheets, and local folders rather than engineering repos — Cowork is built directly into Claude.",
      warp: "Pick Warp if you prefer driving your own terminal directly with agent-assisted commands, blocks, and file edits instead of delegating a shell from a chat window.",
    },
    faq: [
      {
        q: "What is the safest alternative to Desktop Commander for Claude Desktop?",
        a: "The official Filesystem MCP Server (@modelcontextprotocol/server-filesystem) is the narrowest replacement: it omits shell execution entirely and enforces explicit CLI-allowed directories plus --read-only and --read-only-dir flags with symlink resolution.",
      },
      {
        q: "Do I still need Desktop Commander if I use Claude Code or Codex CLI?",
        a: "No. Both already ship native shell execution, file search, and diff-based editing with tighter sandboxing and approval rules. Adding Desktop Commander inside a CLI coding agent duplicates built-in tools and consumes extra startup context tokens.",
      },
      {
        q: "What if I want an open-source Desktop Commander alternative that works with any LLM?",
        a: "Goose (Apache-2.0) and OpenCode (MIT) both ship desktop and CLI interfaces with built-in shell, file, and MCP support across many cloud and local model providers.",
      },
      {
        q: "Why switch from Desktop Commander to Serena?",
        a: "Desktop Commander searches and patches files as plain text. Serena runs local language servers across 40+ languages to jump to definitions, inspect callers, rename symbols, and replace function bodies directly over MCP.",
      },
    ],
  },

  context7: {
    description:
      "7 Context7 alternatives for live library docs and web retrieval — Ref Context MCP, GitMCP, DeepWiki MCP, Firecrawl, Jina Reader, Exa, and Tavily.",
    whySwitch:
      "Context7 solves stale API recall for indexed public libraries over MCP, but teams hit three limits: private-repo docs require a paid tier, niche or brand-new packages may lag behind Upstash's index, and broad web pages, changelogs, or GitHub issues sit outside its scope. Below are only true documentation and web-retrieval substitutes — complementary tools like Serena (your own repo's LSP symbols), Notion MCP (internal workspace notes), and Sequential Thinking MCP are excluded because they do not replace library docs.",
    picks: [
      {
        slug: "ref-tools",
        bestFor: "Private GitHub repos and lean token budgets",
        note: "Uses a search-then-read workflow over both public docs and private repositories, loading far fewer upfront schema tokens than Context7 (172 vs. 1,138 o200k tokens in our benchmark).",
      },
      {
        slug: "gitmcp",
        bestFor: "Free open-source docs straight from any GitHub repo",
        note: "Point it at any public repo or GitHub Pages site for zero-cost docs and code search without waiting for a central index or API key.",
      },
      {
        slug: "deepwiki-mcp",
        bestFor: "Architecture Q&A on unfamiliar open-source repos",
        note: "Adds generated wikis and grounded Q&A when you need to understand how a library works internally, not just its API signature.",
      },
      {
        slug: "firecrawl",
        bestFor: "Crawling arbitrary JS-rendered docs sites into Markdown",
        note: "Handles multi-page scrapes, client-side documentation portals, and changelogs when a library is missing from Context7.",
      },
      {
        slug: "jina-reader",
        bestFor: "Zero-MCP single-URL Markdown extraction",
        note: "Prefix any known documentation URL with r.jina.ai/ when you want clean Markdown with zero persistent MCP schema overhead.",
      },
    ],
    notes: {
      "ref-tools":
        "Best direct replacement if Context7 misses your internal repos or returns more text than your context window needs — in our live MCP benchmark, Ref Context loads 172 upfront o200k tokens vs. Context7's 1,138.",
      gitmcp:
        "Fully Apache-2.0 and free with no API key gate — ideal when the package you need lives on GitHub and is not freshly indexed in Upstash's backend.",
      "deepwiki-mcp":
        "Better than Context7 when onboarding onto an open-source codebase and asking architectural questions rather than pulling a single API signature.",
      firecrawl:
        "Pick Firecrawl when you need reliable scraping and crawling of vendor docs or changelogs that sit behind client-side JavaScript rendering.",
      "jina-reader":
        "Simpler than running an MCP server when you already know the exact doc URL and just want clean Markdown via r.jina.ai/.",
      exa: "Pick Exa when your agent needs semantic web discovery across blog posts, RFCs, issues, and specs rather than version-pinned library docs.",
      tavily:
        "Pick Tavily when you want a general-purpose agent search, extract, and crawl API covering current release announcements and troubleshooting threads beyond official docs.",
    },
    faq: [
      {
        q: "What is the closest free, open-source alternative to Context7?",
        a: "GitMCP (Apache-2.0) is the closest zero-key alternative: point it at any public GitHub repository or GitHub Pages site to pull llms.txt, docs, and code search without waiting for a proprietary central index.",
      },
      {
        q: "Which Context7 alternative uses the fewest upfront MCP tokens?",
        a: "In AgentsCamp's live tools/list benchmark, Ref Context MCP loads 172 upfront o200k tokens compared to Context7's 1,138 (a 966-token saving per session). If you already know the exact doc URL, fetching via Jina Reader (r.jina.ai/) or curl adds zero upfront MCP tokens.",
      },
      {
        q: "Is Serena an alternative to Context7?",
        a: "No — they solve opposite jobs and pair well together. Context7 fetches third-party library documentation; Serena uses language servers to navigate and edit symbols inside your own local repository.",
      },
      {
        q: "What works best when Context7 is missing a library or private SDK?",
        a: "Use Ref Context MCP for private GitHub repositories, GitMCP for unindexed public GitHub repos, or Firecrawl when a vendor's documentation lives on a JS-rendered portal with no public repo.",
      },
    ],
  },

  "cloudflare-mcp": {
    description:
      "14 Cloudflare MCP alternatives grouped into Cloud MCPs, MCP/AI Gateways, and Hosting & Code-Mode — pricing, licenses, and when to switch.",
    whySwitch:
      "Cloudflare MCP combines three distinct jobs under one roof: a hosted control plane for Cloudflare's own cloud (2,500+ endpoints compressed into ~1,000 tokens via Code Mode), governed API/tool access, and a reference pattern for hosting remote MCP servers or running agent-written JavaScript in Dynamic Workers. Complementary stack servers like GitHub MCP, Supabase MCP, and Sentry MCP are not alternatives — you pair them with Cloudflare. Below are the 14 actual substitutes, split by the exact job you are replacing.",
    groups: [
      {
        id: "cloud-mcps",
        title: "Cloud MCPs",
        description:
          "First-party MCP servers for competing cloud and edge-hosting control planes — choose the one that owns your infrastructure.",
        slugs: [
          "aws-mcp",
          "azure-mcp",
          "gcp-mcp",
          "vercel-mcp",
          "netlify-mcp",
        ],
      },
      {
        id: "mcp-ai-gateways",
        title: "MCP / AI Gateways",
        description:
          "Unified routing, OAuth/secret brokerage, container isolation, and guardrails when you want one governed layer in front of many MCP servers or APIs.",
        slugs: ["docker-mcp-toolkit", "composio", "portkey", "litellm"],
      },
      {
        id: "hosting-code-mode",
        title: "Hosting & Code-Mode",
        description:
          "Frameworks and isolated sandbox runtimes for building custom remote MCP servers or executing agent-generated code outside Cloudflare Workers.",
        slugs: ["fastmcp", "modal", "e2b", "daytona", "vercel-sandbox"],
      },
    ],
    picks: [
      {
        slug: "aws-mcp",
        bestFor: "AWS infrastructure with IAM agent condition keys (Cloud MCP)",
        note: "Combines modular awslabs/mcp servers, a managed remote endpoint, and Agent Toolkit for AWS (GA) with CloudTrail/CloudWatch auditing.",
      },
      {
        slug: "azure-mcp",
        bestFor: "Azure stacks needing low-token server modes (Cloud MCP)",
        note: "MIT-licensed single server with single/namespace/all modes, enabledServices allowlists, and built-in read-only mode to control token bloat.",
      },
      {
        slug: "vercel-mcp",
        bestFor: "Closest zero-install hosted edge/frontend UX (Cloud MCP)",
        note: "Hosted OAuth 2.1 endpoint at mcp.vercel.com with project-scoped URLs, build logs, env vars, and analytics for Next.js and frontend teams.",
      },
      {
        slug: "docker-mcp-toolkit",
        bestFor: "Local isolated MCP gateway across 300+ servers (Gateway)",
        note: "Runs third-party MCP servers in isolated containers with centralized OAuth/secrets via Docker's MIT-licensed MCP Gateway.",
      },
      {
        slug: "composio",
        bestFor: "Managed multi-app OAuth and hosted MCP gateway (Gateway)",
        note: "Replaces one-vendor endpoints when your agent needs on-demand OAuth across third-party SaaS apps behind one gateway.",
      },
      {
        slug: "fastmcp",
        bestFor: "Building custom Python MCP servers (Hosting & Code-Mode)",
        note: "Apache-2.0 framework with decorator-based tools, auth, sessionless Streamable HTTP, and MCP Apps when you want to own the server.",
      },
      {
        slug: "e2b",
        bestFor: "Replicating Code Mode sandboxed execution (Hosting & Code-Mode)",
        note: "Isolated cloud sandboxes for running agent-written Python or JS safely when you are not running Dynamic Workers.",
      },
    ],
    notes: {
      "aws-mcp":
        "Pick AWS MCP if your stack runs on AWS instead of Cloudflare. Note that awslabs.aws-api-mcp-server is transitioning into maintenance mode — start production teams on Agent Toolkit for AWS or the managed remote AWS MCP Server behind least-privilege IAM roles.",
      "azure-mcp":
        "Closest single-server Cloud MCP answer to Cloudflare's token-budget problem: leave serverMode on namespace or single (never all) with enabledServices and readOnly: true so Azure does not dump hundreds of tool schemas into context.",
      "gcp-mcp":
        "Closest managed-remote peer for GCP teams (Cloud Run GA, BigQuery, GKE, Cloud SQL, Storage) with IAM and Cloud Audit Logs. Trade-off: separate per-product endpoints instead of one ~1k-token Code Mode API.",
      "vercel-mcp":
        "Best match if you only used Cloudflare MCP for frontend/edge deploys and build logs — mcp.vercel.com adds project-scoped URLs (mcp.vercel.com/<team>/<project>), though it is closed-source and lacks Cloudflare's DNS/R2/Zero Trust surface.",
      "netlify-mcp":
        "Permissive ISC-licensed choice for Netlify sites (requires Node.js 22+). Runs locally via npx @netlify/mcp rather than a hosted OAuth HTTPS URL, covering deploys, env vars, forms, and Agent Runner previews.",
      "docker-mcp-toolkit":
        "Pick Docker MCP Toolkit when you want Cloudflare-style clean governance across many local MCP servers rather than one cloud vendor's API — every server runs containerized with centralized secrets.",
      composio:
        "Pick Composio when your goal is one hosted MCP gateway managing OAuth for third-party SaaS apps rather than operating edge infrastructure.",
      portkey:
        "Enterprise AI gateway (MIT core; now sold by Palo Alto Networks as Prisma AIRS AI Gateway) when you need routing, retries, guardrails, and centralized governance across LLM and MCP traffic.",
      litellm:
        "Self-hosted MIT Python proxy and SDK if you want unified model routing, virtual keys, budgets, and gateway controls on your own infrastructure.",
      fastmcp:
        "Choose FastMCP when you want to author and host your own remote MCP server in Python instead of using Cloudflare's Workers/Agents SDK stack.",
      modal:
        "Serverless Python container and sandbox platform — strong for hosting custom Python MCP servers, GPU-backed tools, and isolated Code Mode-style execution with fast cold starts.",
      e2b: "Dedicated cloud sandbox alternative to Cloudflare Dynamic Workers when your agent writes and executes Python or JavaScript against APIs or user data.",
      daytona:
        "Choose Daytona for fast, stateful cloud workspaces and isolated code execution when building Code Mode agents outside Cloudflare's runtime.",
      "vercel-sandbox":
        "Choose Vercel Sandbox when your app already ships on Vercel and you want ephemeral sandboxed execution paired with Vercel Functions (mcp-handler) for custom MCP hosting.",
    },
    faq: [
      {
        q: "What are the best direct alternatives to Cloudflare MCP?",
        a: "It depends on which of Cloudflare MCP's three jobs you are replacing. For competing cloud control planes, use AWS MCP, Azure MCP Server, Google Cloud MCP, Vercel MCP, or Netlify MCP. For a unified gateway across many tools, use Docker MCP Toolkit, Composio, Portkey, or LiteLLM. For building/hosting custom remote MCP servers or Code Mode sandboxes, use FastMCP, Modal, E2B, Daytona, or Vercel Sandbox.",
      },
      {
        q: "Are GitHub MCP, Supabase MCP, and Sentry MCP alternatives to Cloudflare MCP?",
        a: "No. Those are complementary servers — GitHub covers repos and PRs, Supabase covers Postgres and Edge Functions, and Sentry covers production error triage. None of them replaces a cloud control plane, an MCP gateway, or a sandbox runtime; most teams pair them alongside Cloudflare MCP.",
      },
      {
        q: "Which Cloud MCP keeps token overhead as low as Cloudflare's Code Mode?",
        a: "Cloudflare's Code Mode covers 2,500+ endpoints in roughly 1,000 tokens (versus ~244,000 for per-endpoint minimal schemas). Among competing Cloud MCPs, Azure MCP Server offers single and namespace server modes plus enabledServices allowlists; AWS splits tools into modular servers (or Agent Toolkit skills); and Google Cloud lets you enable managed remote servers per product.",
      },
      {
        q: "What is the best alternative for hosting a custom remote MCP server?",
        a: "Pair FastMCP with Modal for Python teams, use Vercel's mcp-handler on Vercel Functions/Next.js for TypeScript teams, or deploy a stateless Streamable HTTP container to Google Cloud Run (documented in Google Cloud MCP).",
      },
      {
        q: "What replaces Cloudflare's Dynamic Workers for Code Mode execution?",
        a: "E2B, Daytona, Modal, and Vercel Sandbox provide isolated sandboxes where agents can execute generated JavaScript or Python against OpenAPI specs and SDKs without mounting hundreds of per-endpoint MCP tool schemas.",
      },
      {
        q: "Why is Smithery not listed as a Cloudflare MCP gateway alternative?",
        a: "Smithery's hosted runtime, CLI, and API were retired, leaving it primarily as a discovery directory rather than an active gateway or hosting substitute.",
      },
    ],
  },

  serena: {
    description:
      "7 Serena alternatives for codebase navigation and editing — Claude Context, Repomix, Desktop Commander, Claude Code, Aider, Crush, and OpenCode.",
    whySwitch:
      "Serena brings language-server symbol navigation over MCP, which pays off on large repos but requires running local language servers (plus a paid JetBrains plugin for move/inline refactors) and carries a GPL-3.0-or-later license since v2.0. Developers switch when they want semantic vector search over huge monorepos, zero-LSP repo packing, a permissive MIT/Apache-2.0 license, or an integrated coding agent with native tools. Third-party library docs servers like Context7 and reasoning scratchpads like Sequential Thinking MCP are excluded here — they complement Serena rather than replacing it.",
    picks: [
      {
        slug: "claude-context",
        bestFor: "Semantic code search across massive repos (MIT)",
        note: "Indexes code into Milvus or Zilliz Cloud for hybrid vector + BM25 search when exact symbol names are not known up front.",
      },
      {
        slug: "repomix",
        bestFor: "Fast, zero-LSP repo packing (MIT)",
        note: "Packs a repository or subdirectory into one structured file via CLI or MCP without configuring language servers.",
      },
      {
        slug: "crush",
        bestFor: "Native LSP diagnostics without GPL-3.0 or a separate MCP server",
        note: "Terminal coding TUI that keeps LSP diagnostics attached alongside mid-session model switching (source-available FSL-1.1-MIT).",
      },
      {
        slug: "desktop-commander",
        bestFor: "Shell execution alongside text diff editing (MIT)",
        note: "Adds terminal control and process management over MCP when you do not need symbol-level LSP refactoring.",
      },
      {
        slug: "claude-code",
        bestFor: "All-in-one agent without wiring separate MCP tools",
        note: "Handles codebase search, multi-file editing, tests, and Git commits out of the box.",
      },
    ],
    notes: {
      "claude-context":
        "Better than Serena for conceptual queries ('where do we enforce rate limits?') where LSP symbol lookup falls short; MIT-licensed, though read-only (no symbol editing).",
      repomix:
        "Skip LSP setup completely on small-to-medium repos where packing the relevant subtree fits comfortably in context; MIT-licensed and available via CLI or MCP.",
      "desktop-commander":
        "Lighter setup and MIT-licensed, trading Serena's symbol awareness for direct terminal control, search, and diff-based file editing over MCP.",
      "claude-code":
        "Eliminates the extra MCP hop altogether on most day-to-day edits — pair Serena only when you regularly execute cross-repo symbol renames.",
      aider:
        "Standalone Apache-2.0 terminal pair programmer with automatic Git commits and tree-sitter repository maps instead of a persistent LSP MCP server.",
      crush:
        "Strong choice when you specifically want LSP diagnostics in a terminal workflow with instant mid-session provider swaps and no separate Python/uv MCP daemon.",
      opencode:
        "MIT-licensed open-source coding agent (200+ BYOK providers) across TUI, desktop, and mobile when you want permissive licensing and native repo search/edit.",
    },
    faq: [
      {
        q: "What is the best MIT or Apache-2.0 alternative to Serena after the GPL-3.0 license change?",
        a: "Serena 2.0 (October 2026) relicensed its app to GPL-3.0-or-later (SolidLSP stays MIT). For permissive licensing, use Claude Context (MIT) for semantic code search, Repomix (MIT) for repo packing, Desktop Commander (MIT) for file/shell MCP, Aider (Apache-2.0), or OpenCode (MIT). Pre-2.0 Serena releases also remain MIT.",
      },
      {
        q: "Is Context7 an alternative to Serena?",
        a: "No. Context7 pulls up-to-date documentation for third-party libraries (like Next.js or Drizzle), while Serena navigates and edits symbols in your own repository. Most developers run them side by side.",
      },
      {
        q: "Which Serena alternative includes LSP awareness without running an MCP server?",
        a: "Crush keeps native LSP diagnostics attached inside its terminal TUI, and Aider builds automatic tree-sitter repository maps with zero language-server configuration.",
      },
      {
        q: "When should I stick with Serena instead of switching?",
        a: "Keep Serena when you work inside Claude Desktop, Cursor, or Claude Code on large typed multi-file codebases where reference-accurate rename_symbol, find_referencing_symbols, and replace_symbol_body save retries over grep.",
      },
    ],
  },

  opencode: {
    description:
      "7 OpenCode alternatives: free open-source local agents (Goose, Aider, Qwen Code, Codex CLI), Crush for LSP, and first-party Claude Code & Gemini CLI.",
    whySwitch:
      "OpenCode 2 combines MIT licensing with 200+ model providers, bundled free starter models, and auto-detected local Ollama across TUI, desktop, and mobile — but two concrete V2 trade-offs drive developers to compare substitutes. OpenCode 2 dropped V1's built-in language-server (LSP) tools and diagnostics (telling teams to run project lint or typecheck commands instead), and its commands execute under your user account with no built-in OS sandbox. Teams also look elsewhere when they want Anthropic's or OpenAI's first-party harness tuning, commit-per-edit Git workflows, or an Apache-2.0 desktop-and-CLI agent built around broad MCP extensions.",
    picks: [
      {
        slug: "goose",
        bestFor: "Free Apache-2.0 desktop, CLI, and API agent with local models",
        note: "Linux Foundation (AAIF) local agent spanning 15+ providers (including Ollama) and 70+ MCP extensions for coding and non-code automation.",
      },
      {
        slug: "crush",
        bestFor: "Restoring built-in LSP context and mid-session model swaps",
        note: "Charm's terminal TUI keeps built-in LSP context attached and auto-discovers local models (free to use; source-available FSL-1.1-MIT).",
      },
      {
        slug: "codex-cli",
        bestFor: "On-by-default OS command sandboxing (Apache-2.0)",
        note: "OpenAI's Apache-2.0 Rust CLI isolates commands with Seatbelt, bubblewrap, or MXC and network off by default (paid ChatGPT plan or API key for hosted OpenAI models; local weights via --oss).",
      },
      {
        slug: "claude-code",
        bestFor: "First-party Anthropic harness tuning, hooks, and subagents",
        note: "Closed-source CLI, IDE, desktop, and web stack tuned specifically for Claude models with mature permissions, skills, and an opt-in /sandbox mode (paid plan or API required).",
      },
      {
        slug: "aider",
        bestFor: "Deterministic Git-commit-per-edit pair programming",
        note: "Apache-2.0 terminal tool with repository maps and /undo commit rollback across cloud or local models (tagged PyPI releases paused after February 2026).",
      },
    ],
    notes: {
      "claude-code":
        "Switch when your team already pays for Claude plans or Anthropic API/cloud billing and values first-party hooks, skills, subagents, opt-in /sandbox isolation, and IDE/web surfaces over MIT licensing — note there is no free tier and no local-model mode.",
      "codex-cli":
        "Strongest upgrade if OpenCode 2's lack of OS sandboxing is your blocker: OpenAI's Apache-2.0 Rust CLI wraps commands in Seatbelt (macOS), bubblewrap (Linux/WSL2), or MXC (Windows) with network off by default and two-layer approvals. The harness is free and runs local Ollama or LM Studio weights via --oss; hosted OpenAI model access requires a paid ChatGPT plan or OPENAI_API_KEY (Free/Go cover desktop GPT-6 Luna only).",
      "gemini-cli":
        "Apache-2.0 terminal agent for Google Cloud shops that want Gemini 3/2.5's 1M-token context, Google Search grounding, and opt-in shadow-Git /restore checkpoints. Do not pick it expecting a free tier: while the codebase is open source, consumer and Google AI Pro/Ultra access ended June 18, 2026, leaving paid Gemini API keys, Vertex AI, and Gemini Code Assist Standard/Enterprise (and Google notes it is not tuned for Gemini 4).",
      aider:
        "Free Apache-2.0 terminal pair programmer that maps your repo, auto-commits every edit for clean /undo rollback, and runs any API key or local Ollama/LM Studio model (no OS sandbox). Factor in its paused 2026 release cadence: the last PyPI release was 0.86.2 in February 2026, so newer model presets require installing from main or passing explicit provider/model IDs.",
      crush:
        "Closest terminal TUI to OpenCode (continuing the archived opencode-ai/opencode lineage, not Anomaly's anomalyco/opencode) and the direct swap if you miss built-in LSP context. Free with BYOK or auto-discovered local models (Ollama, LM Studio, llama.cpp), adds mid-session provider switching, .claude/skills reading, and Android/BSD binaries — trade-off is source-available FSL-1.1-MIT licensing until each release converts to MIT after two years.",
      "qwen-code":
        "Apache-2.0 agent covering CLI, desktop, VS Code/Zed/JetBrains plugins, and chat channels across four API protocols (OpenAI, Anthropic, Gemini, Qwen) plus Ollama/vLLM, with LSP, sandbox mode, and Agent Arena. Its free Qwen OAuth quota ended April 15, 2026, so bring an API key, an Alibaba Cloud plan, or local weights.",
      goose:
        "Free Apache-2.0 local agent stewarded by the Linux Foundation's Agentic AI Foundation (originally Block), shipping a native desktop app, Rust CLI, and API across 15+ providers (including Ollama, Bedrock, Azure, and OpenRouter) and 70+ MCP extensions. Strong open-source alternative when you want one harness for both coding and non-code automation under vendor-neutral governance, though it is broader than a code-only TUI — keep MCP extension scopes tight and work on a version-controlled branch.",
    },
    faq: [
      {
        q: "Which OpenCode alternatives are actually free and open source with local models?",
        a: "Four Apache-2.0 (OSI open-source) substitutes run at zero harness cost with local models or your own API keys: Goose (desktop, Rust CLI, and API across 15+ providers including Ollama), Aider (terminal CLI for Ollama/LM Studio, though tagged PyPI releases paused after 0.86.2 in February 2026), Qwen Code (CLI/desktop/IDE for Ollama and vLLM; its free Qwen OAuth quota ended April 15, 2026), and Codex CLI (Rust CLI supporting local Ollama or LM Studio via --oss; its paid ChatGPT plan or OPENAI_API_KEY requirement applies to hosted OpenAI model access). Crush is also a free harness for BYOK and auto-discovered local models (plus optional Hyper free credits as of September 2026), but uses source-available FSL-1.1-MIT licensing until each release converts to MIT after two years. Gemini CLI is Apache-2.0 open source as well, but it is Gemini-only (no local-model mode) and requires paid hosted access (Gemini API key, Vertex AI, or Gemini Code Assist Standard/Enterprise) after consumer free access ended June 18, 2026. Claude Code is closed-source, paid-only, and tied to hosted Claude models.",
      },
      {
        q: "Which OpenCode alternative restores built-in LSP support after OpenCode 2 removed it?",
        a: "OpenCode 2 keeps lsp config keys for compatibility but no longer runs language servers, exposes LSP tools, or generates LSP diagnostics, directing developers to project lint and typecheck commands instead. Among its curated alternatives, Crush (Charm's TUI continuing the archived opencode-ai/opencode codebase) keeps built-in LSP context attached alongside mid-session model switching under FSL-1.1-MIT, and Qwen Code (Apache-2.0) also documents LSP support. If you prefer staying on OpenCode 2, pairing it with an external LSP MCP server such as Serena adds symbol-level navigation and refactoring.",
      },
      {
        q: "Which OpenCode alternative adds built-in OS-level command sandboxing?",
        a: "Codex CLI is the primary swap for on-by-default kernel-level isolation. While OpenCode 2 and Aider execute shell commands under your user account without an OS sandbox, Codex CLI enforces OS sandboxing by default — Seatbelt on macOS, bubblewrap on Linux and WSL2, and MXC on Windows — blocking outbound network access and limiting writes to trusted workspaces alongside explicit approval policies (on-request, never, or --approve-for-me). Claude Code relies on permission rules and hooks by default but provides an opt-in OS sandbox via /sandbox (Seatbelt on macOS, bubblewrap on Linux and WSL2) that still respects permission rules unless auto-allow is enabled. Qwen Code also documents a built-in sandbox mode.",
      },
      {
        q: "How do Goose, Aider, and Qwen Code compare as multi-provider Apache-2.0 OpenCode replacements?",
        a: "All three are Apache-2.0 harnesses built around multi-provider APIs and local models (whereas Apache-2.0 Codex CLI is OpenAI-first with --oss as a local option), and they fit distinct workflows. Pick Goose for neutral Linux Foundation (AAIF) governance, a native desktop app alongside a Rust CLI and API, and 70+ MCP extensions covering coding and general automation. Pick Qwen Code for the broadest editor and surface reach (CLI, desktop, VS Code, Zed, JetBrains, chat channels) plus multi-protocol OpenAI/Anthropic/Gemini/Qwen APIs and Agent Arena. Pick Aider if you prefer a minimal, deterministic Git-commit-per-edit terminal loop and do not mind its paused 2026 tagged release cadence.",
      },
    ],
  },

  unsloth: {
    description:
      "10 Unsloth alternatives for LLM fine-tuning — LLaMA-Factory, Axolotl, Hugging Face TRL, MLX-LM, verl, plus managed training platforms.",
    whySwitch:
      "Unsloth cuts VRAM and speeds up single-GPU LoRA/QLoRA fine-tuning, but teams switch for five concrete reasons: avoiding Unsloth Studio's AGPL-3.0 UI license, scaling cleanly across multi-GPU DeepSpeed/FSDP clusters with declarative YAML, getting day-zero Hugging Face model support without waiting for custom Triton kernels, training natively on Apple Silicon Macs without a wrapper, or offloading GPU provisioning and serving to a managed API.",
    groups: [
      {
        id: "open-source-frameworks",
        title: "Open-source fine-tuning & post-training frameworks",
        description:
          "Self-hosted libraries for SFT, LoRA/QLoRA, DPO, and distributed RL when you want full control over weights, recipes, and hardware.",
        slugs: ["llama-factory", "axolotl", "trl", "mlx-lm", "verl"],
      },
      {
        id: "managed-platforms",
        title: "Managed fine-tuning & model platforms",
        description:
          "Hosted services and serverless GPU platforms when you want to upload data, train, and deploy endpoints without babysitting GPUs.",
        slugs: [
          "hugging-face",
          "together-ai",
          "fireworks-ai",
          "modal",
          "adaption",
        ],
      },
    ],
    picks: [
      {
        slug: "llama-factory",
        bestFor: "100+ LLMs/VLMs with an Apache-2.0 web UI (LlamaBoard)",
        note: "Replaces Unsloth Studio's AGPL-3.0 UI with a permissive Apache-2.0 CLI and Gradio UI — and can still toggle Unsloth or Liger kernels on.",
      },
      {
        slug: "axolotl",
        bestFor: "YAML-driven, multi-GPU DeepSpeed and FSDP pipelines",
        note: "Commits the entire SFT, LoRA, QLoRA, DPO, or GRPO run to a reviewable YAML recipe built to scale past one GPU.",
      },
      {
        slug: "trl",
        bestFor: "Day-zero Hugging Face models and custom Python trainers",
        note: "The exact Apache-2.0 library Unsloth wraps — including SFTTrainer, DPOTrainer, GRPOTrainer, and AsyncGRPOTrainer with vLLM rollouts.",
      },
      {
        slug: "mlx-lm",
        bestFor: "Native LoRA/QLoRA on Apple Silicon Macs (MIT)",
        note: "Trains directly on M-series unified memory via Metal without CUDA, Docker, or Unsloth Studio's AGPL-3.0 layer.",
      },
      {
        slug: "verl",
        bestFor: "Large-scale distributed RL post-training (PPO/GRPO)",
        note: "Pairs FSDP/Megatron-LM with vLLM and SGLang rollout engines when reasoning RL throughput across GPU clusters dominates cost.",
      },
      {
        slug: "fireworks-ai",
        bestFor: "Serverless hosting of fine-tuned LoRA adapters",
        note: "Lets you train and serve custom open-weight models behind low-latency serverless endpoints with zero GPU babysitting.",
      },
    ],
    notes: {
      "llama-factory":
        "Best direct open-source substitute when you want a browser UI (LlamaBoard), 100+ model/VLM templates, and full Apache-2.0 licensing — plus optional Unsloth/Liger kernel acceleration.",
      axolotl:
        "Choose Axolotl once your experiments move out of notebooks into version-controlled YAML configs running on multi-GPU DeepSpeed or FSDP clusters (Python 3.12+).",
      trl: "Skip Unsloth's kernel wrapper when a brand-new architecture just landed on Hugging Face or when you want to subclass SFTTrainer/GRPOTrainer directly in plain Python.",
      "mlx-lm":
        "Unsloth's Mac support already delegates to MLX inside AGPL-3.0 Studio; mlx-lm gives you the lean MIT-licensed CLI directly (Apple Silicon only).",
      verl: "Overkill for simple single-GPU LoRA, but far faster than Unsloth for cluster-scale GRPO/PPO/RLOO runs thanks to decoupled vLLM/SGLang rollout engines (Python 3.10–3.12).",
      "hugging-face":
        "Choose the broader Hugging Face platform when you need versioned datasets, Transformers/PEFT/TRL, AutoTrain, and one-click Inference Endpoints in one place.",
      "together-ai":
        "Easier than self-hosting Unsloth when you want hosted multi-GPU fine-tuning jobs billed per token with instant OpenAI-compatible inference.",
      "fireworks-ai":
        "Best fit if your bottleneck is serving fine-tuned LoRA adapters at low latency in production rather than squeezing a run onto one local GPU.",
      modal:
        "Choose Modal when you want to keep your own Python/TRL/Axolotl training code (and even run Unsloth inside a container) on on-demand serverless GPUs without managing a cluster.",
      adaption:
        "Consider Adaption when dataset generation (Adaptive Data / Invent a Dataset) and automated iterative SFT/DPO runs (AutoScientist) are bigger bottlenecks than raw kernel speed.",
    },
    faq: [
      {
        q: "What is the best open-source alternative to Unsloth?",
        a: "LLaMA-Factory is the broadest drop-in alternative (100+ LLMs/VLMs, Apache-2.0 LlamaBoard UI, optional Unsloth kernels). Axolotl is preferred for YAML-driven multi-GPU DeepSpeed/FSDP runs, and Hugging Face TRL is the best choice when you want plain Python trainers with day-zero model support.",
      },
      {
        q: "What happened to PyTorch torchtune as an Unsloth alternative?",
        a: "Meta's PyTorch team stopped active feature development on meta-pytorch/torchtune in July 2025 (it remains unarchived for critical fixes only) in favor of next-generation PyTorch post-training tooling. For active cluster RL today, evaluate verl, TRL, or Axolotl.",
      },
      {
        q: "Which Unsloth alternative works best on a Mac (Apple Silicon)?",
        a: "MLX-LM (ml-explore/mlx-lm) is the cleanest MIT-licensed option on M-series Macs. It leverages Apple's unified memory via Metal for local LoRA/QLoRA fine-tuning without CUDA or Unsloth Studio's AGPL-3.0 wrapper.",
      },
      {
        q: "Can I fine-tune without renting or managing my own GPUs?",
        a: "Yes. Together AI, Fireworks AI, Hugging Face, and Adaption run managed fine-tuning jobs where you supply the dataset and receive hosted inference endpoints or downloadable LoRA checkpoints.",
      },
    ],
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
    description:
      "7 Codex CLI and Codex app alternatives: Claude Code, OpenCode, Goose, Qwen Code, Aider, Crush, and Gemini CLI — desktop apps, models, and sandboxing.",
    whySwitch:
      "Codex spans both the Apache-2.0 Rust terminal CLI and the codex app desktop experience inside ChatGPT Desktop, pairing OpenAI's models with OS-level sandboxing (network off by default) and two-layer command approvals. Developers look elsewhere for four main reasons: avoiding OpenAI's ecosystem and paid ChatGPT CLI requirement, running Claude or 200+ cloud and local models in one harness, swapping codex app for another desktop-plus-CLI agent (OpenCode, Goose, Claude Code, and Qwen Code all ship native desktop apps alongside their CLIs), or preferring lightweight terminal-only workflows like Git-commit-per-edit pair programming.",
    picks: [
      {
        slug: "claude-code",
        bestFor: "Claude models across CLI, IDE, desktop app, and web",
        note: "Closest full-stack commercial rival to Codex CLI and codex app if you prefer Anthropic's models plus hooks, skills, and subagents (paid plan or API required).",
      },
      {
        slug: "opencode",
        bestFor: "Open-source CLI and desktop app with 200+ models and free start",
        note: "MIT-licensed TUI, desktop app (beta as of November 2026), and mobile companion with bundled free starter models, local Ollama, and Copilot or ChatGPT sign-in.",
      },
      {
        slug: "goose",
        bestFor: "Apache-2.0 desktop app and Rust CLI for MCP workflows",
        note: "Linux Foundation (AAIF) local agent spanning 15+ providers including Ollama and 70+ MCP extensions when you want desktop-plus-CLI parity beyond coding.",
      },
      {
        slug: "qwen-code",
        bestFor: "Multi-protocol CLI, desktop app, and IDE plugins (Apache-2.0)",
        note: "Speaks OpenAI, Anthropic, Gemini, and Qwen APIs plus Ollama/vLLM, adding a desktop app, editor plugins, and Agent Arena head-to-heads (BYO key or Alibaba Cloud plan).",
      },
      {
        slug: "aider",
        bestFor: "Git-commit-per-edit terminal pair programming",
        note: "Apache-2.0 Python CLI that auto-commits every change across cloud or local models; note that tagged PyPI releases paused after 0.86.2 in February 2026.",
      },
    ],
    notes: {
      "claude-code":
        "Closest first-party swap for both Codex CLI and codex app if you prefer Claude models: ships a terminal CLI, desktop app, IDE extensions, and web sessions with mature hooks, skills, and subagents, though it is closed source and requires a paid Claude plan or API billing.",
      opencode:
        "Best open-source (MIT) swap when you want both a terminal TUI and a desktop app (beta as of November 2026) without vendor lock-in: covers 200+ providers, bundled free starter models, local Ollama, and ChatGPT or Copilot sign-in, trading away Codex CLI's OS sandbox and V1's built-in LSP.",
      aider:
        "Better fit than Codex CLI when you want explicit file selection and automatic Git commits per edit across cloud or local models (no OS sandbox). Check release status before adopting: tagged PyPI releases paused after 0.86.2 in February 2026, so newer model presets require installing from main or passing full provider/model names.",
      "gemini-cli":
        "Apache-2.0 terminal option with a 1M-token Gemini 3/2.5 window, Google Search grounding, and opt-in shadow-Git /restore checkpoints. Free consumer and Google AI Pro/Ultra access ended June 18, 2026 — it now requires a paid Gemini API key, Vertex AI, or Gemini Code Assist Standard/Enterprise (and is not tuned for Gemini 4).",
      crush:
        "Terminal-only TUI (source-available FSL-1.1-MIT) worth picking over Codex CLI if you want mid-session provider swaps, auto-discovered local models, native LSP diagnostics, and broad OS reach (including Android and BSDs) rather than a desktop app.",
      goose:
        "Apache-2.0 Rust CLI and native desktop app under the Linux Foundation (AAIF) — a strong codex app alternative when you want local-first execution across 15+ cloud or Ollama providers and 70+ MCP extensions for tasks beyond pure coding.",
      "qwen-code":
        "Apache-2.0 agent with both a terminal CLI and a desktop app (plus VS Code, Zed, and JetBrains plugins), speaking OpenAI, Anthropic, Gemini, Qwen, and local Ollama/vLLM endpoints alongside Agent Arena head-to-heads. Note that the free Qwen OAuth tier ended April 15, 2026, so bring an API key, Alibaba Cloud plan, or local model.",
    },
    faq: [
      {
        q: "What is the best alternative to the Codex desktop app (codex app)?",
        a: "Four curated substitutes ship native desktop apps alongside their CLIs: OpenCode (MIT, desktop app labeled beta as of November 2026, 200+ model providers), Goose (Apache-2.0 Rust CLI and desktop app under the Linux Foundation AAIF with 70+ MCP extensions), Qwen Code (Apache-2.0 CLI, desktop app, and IDE plugins across four API protocols), and Claude Code (closed-source CLI, desktop app, IDE, and web for paid Claude plans). Pick OpenCode or Goose for open-source model freedom, or Claude Code if you want Anthropic's first-party desktop-and-terminal stack.",
      },
      {
        q: "Which Codex CLI alternative is genuinely free without a paid ChatGPT plan?",
        a: "OpenCode is the only open-source substitute on this list that lets you start coding at zero model cost out of the box: its MIT client includes bundled free starter models with no account, works with local Ollama models, and can also reuse an existing GitHub Copilot subscription. By contrast, Codex CLI requires a paid ChatGPT plan or an OpenAI API key (ChatGPT Free and Go cover GPT-6 Luna in the desktop app only as of November 2026), Qwen Code ended its free Qwen OAuth quota on April 15, 2026, and Gemini CLI ended free consumer access on June 18, 2026.",
      },
      {
        q: "Which Codex CLI alternatives run local models with Ollama or LM Studio?",
        a: "Codex CLI itself can point at Ollama or LM Studio via its --oss flag, but five of its alternatives are built provider-agnostic from the ground up: OpenCode, Goose, Qwen Code (Ollama and vLLM), Aider (Ollama, LM Studio, or any OpenAI-compatible endpoint), and Crush (auto-discovering Ollama, LM Studio, llama.cpp, omlx, and LiteLLM). Skip Claude Code and Gemini CLI if local weights are a hard requirement — both are tied to their vendor's hosted models.",
      },
      {
        q: "What do you give up in sandboxing when switching away from Codex CLI?",
        a: "Codex CLI isolates shell commands at the OS level — Seatbelt on macOS, bubblewrap on Linux and WSL2, and MXC on Windows — with outbound network disabled by default and writes confined to trusted workspaces. Most alternatives trade that kernel sandbox for permission prompts, read-only plan modes, or rollback tools: OpenCode, Goose, and Aider execute commands directly under your user account (Gemini CLI adds opt-in shadow-Git /restore checkpoints, and Qwen Code documents a built-in sandbox mode), so isolate untrusted repos in a container or VM before running an unsandboxed agent.",
      },
    ],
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
    ],
    notes: {
      fastmcp:
        "Not a visual GUI debugger, but FastMCP's in-process test client replaces repetitive manual Inspector clicks during Python server development.",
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
      tinyfish:
        "Hosted alternative that takes a URL and a plain-English goal over an API or MCP server, with search and page fetching on the same key.",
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
        slug: "whisper",
        bestFor: "Self-hosted, MIT-licensed transcription with zero per-minute fees",
        note: "Open-weights standard when data privacy or high batch audio volume favors running transcription on your own GPUs.",
      },
      {
        slug: "elevenlabs",
        bestFor: "Multilingual Scribe STT paired with expressive TTS",
        note: "Worth comparing when you want high-accuracy multilingual transcription and full-suite voice generation under one vendor.",
      },
    ],
    notes: {
      deepgram:
        "Strongest direct swap for real-time voice agents where streaming latency and combined STT + TTS matter more than post-call analytics.",
      whisper:
        "Choose Whisper when audio cannot leave your infrastructure or batch transcription spend makes self-hosting cheaper.",
      elevenlabs:
        "Pick ElevenLabs when Scribe multilingual transcription pairs with TTS, dubbing, or audio workflows in the same stack.",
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
      tinyfish:
        "Adds web search, browser automation, and remote CDP sessions to free-tier page fetching, so logged-in or interactive pages stay on one key.",
      screenshotrender:
        "Renders each URL in a real browser and can return Markdown, schema-shaped JSON, and a screenshot from the same call.",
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

  void: {
    whySwitch:
      "Void's README declares the editor deprecated and its repository was archived in June 2026, leaving the VS Code fork without upstream security patches or current model presets. Teams and solo developers migrating off Void need either an actively maintained open-source editor or a supported commercial AI IDE.",
    picks: [
      {
        slug: "zed",
        bestFor: "Actively maintained open-source native editor with BYOK & Ollama",
        note: "Replaces Void's open-source, bring-your-own-key ethos in a fast Rust editor with GPU rendering, local models, and external agent integration.",
      },
      {
        slug: "cursor",
        bestFor: "Closest VS Code-fork ergonomics with full agent tooling",
        note: "The actively maintained commercial VS Code fork Void originally mirrored, adding Agents Window, cloud agents, and CLI workflows.",
      },
      {
        slug: "windsurf",
        bestFor: "VS Code-fork IDE with free unlimited Tab completions",
        note: "Now rebranded as Devin Desktop (formerly Windsurf) by Cognition AI, pairing Devin Local with an Agent Command Center for local, cloud, and ACP agents.",
      },
    ],
    notes: {
      zed: "Best open-source replacement for Void: actively maintained, Rust-native, and works with your own API keys or local Ollama without VS Code fork drift.",
      cursor:
        "Closest visual and keybinding match if you are comfortable moving from Void's archived Apache-2.0 fork to a proprietary AI IDE.",
      windsurf:
        "Devin Desktop (formerly Windsurf) keeps VS Code extension compatibility and includes unlimited Tab completions on its free tier.",
      trae: "Worth checking only if you want a VS Code-compatible AI IDE with SOLO agent mode and its regional model availability fits your stack.",
    },
  },

  llamaparse: {
    whySwitch:
      "LlamaParse is a closed-source hosted service whose top Agentic Plus accuracy burns 25x the credits of Fast mode, with unused monthly credits expiring and BYOC, HIPAA, and SSO gated to Enterprise. Teams switch when they need open-source local parsing, block-level citation bounding boxes, or flat per-page pricing.",
    picks: [
      {
        slug: "docling",
        bestFor: "MIT-licensed local parsing inside your own VPC or air-gapped infra",
        note: "Maintained under the LF AI & Data Foundation, parsing PDFs, Office files, HTML, images, and audio locally with zero per-page fees.",
      },
      {
        slug: "reducto",
        bestFor: "Hosted accuracy rival with bounding boxes on every parsed block",
        note: "Closest commercial accuracy peer, returning per-block coordinates for clickable RAG citations alongside Parse, Extract, Split, and Classify.",
      },
      {
        slug: "mistral-ocr",
        bestFor: "Flat per-page OCR API without multi-tier credit multipliers",
        note: "Returns per-page Markdown plus structured JSON layout blocks, bounding boxes, and confidence scores with straightforward per-page and batch billing.",
      },
      {
        slug: "marker",
        bestFor: "Fast self-hosted PDF-to-Markdown on your own GPUs",
        note: "Open-source pipeline with optional LLM augmentation for tough pages (note modified Open Rail-M weights require a commercial license above revenue caps).",
      },
    ],
    notes: {
      docling:
        "Default open-source replacement when compliance or volume makes per-page SaaS parsing impractical — MIT licensed with no commercial weight caps.",
      reducto:
        "Choose Reducto over LlamaParse when verifiable UI citations (bounding boxes on every chunk) and a unified document pipeline matter most.",
      "mistral-ocr":
        "Simpler cost model than LlamaParse's 1–25 credit tier spread, with native Markdown + JSON layout extraction and Enterprise single-container self-hosting.",
      marker:
        "Strong local GPU alternative for Markdown conversion; check its Open Rail-M commercial threshold before deploying at large company scale.",
      unstructured:
        "Pairs an Apache-2.0 local library with hosted connector ETL pipelines — note Unstructured's own guidance focuses active investment on hosted Transform over the OSS library.",
      "abbyy-finereader-pdf":
        "Desktop Windows/Mac OCR editor rather than a RAG API — choose only when analysts manually review and correct low-confidence scans.",
    },
  },

  fal: {
    whySwitch:
      "fal is built around a proprietary generative-media cloud for image, video, audio, and 3D models rather than full-lifecycle LLM fine-tuning or general Python serverless infrastructure. Teams switch when they need programmable Python GPU compute, open-weight LLM serving and training, or broader community model registries.",
    picks: [
      {
        slug: "modal",
        bestFor: "Pure-Python serverless GPU compute, batch jobs, and agent sandboxes",
        note: "Declares GPU containers, distributed Volumes, and code Sandboxes directly in Python with per-second billing and broader scope than media inference.",
      },
      {
        slug: "baseten",
        bestFor: "Production custom ML and TensorRT-LLM serving with multi-cloud failover",
        note: "Packages custom checkpoints via MIT-licensed Truss with dedicated replicas, Chains orchestration, and failover across 20+ clouds.",
      },
      {
        slug: "together-ai",
        bestFor: "Full open-weight LLM lifecycle: serverless, batch, fine-tuning, and clusters",
        note: "Covers 100+ open-weight LLMs, managed SFT/DPO fine-tuning, and raw GPU clusters under one account rather than focusing on media diffusion.",
      },
      {
        slug: "replicate",
        bestFor: "Broad community model catalog with open-source Cog packaging",
        note: "Now part of Cloudflare, offering one-line APIs across thousands of community models beyond generative media.",
      },
    ],
    notes: {
      modal:
        "Best move when you outgrow hosted media endpoints and want programmable Python serverless GPUs, scheduled pipelines, and sandboxes.",
      baseten:
        "Choose Baseten over fal when serving latency-sensitive custom or fine-tuned LLMs with TensorRT-LLM builds and multi-cloud redundancy.",
      "together-ai":
        "Stronger fit for open-weight text LLM workloads that combine serverless inference, batch jobs, and managed fine-tuning.",
      "fireworks-ai":
        "LLM-first inference cloud adding Priority, Fast, Batch, and Spot SLAs plus OpenAI- and Anthropic-compatible endpoints.",
      replicate:
        "Closest catalog peer if you want Cog container packaging and broad community models backed by Cloudflare.",
      "hugging-face":
        "Better when you want Git-hosted model/dataset collaboration alongside zero-markup pass-through Inference Providers and dedicated Endpoints.",
    },
  },

  dspy: {
    whySwitch:
      "DSPy's prompt and weight optimizers only pay off when you have a real evaluation metric, labeled examples, and tolerance for Python-only batch compilation tied to a target model. Teams switch when they want multi-language structured outputs or production agent frameworks without compilation ceremony.",
    picks: [
      {
        slug: "pydantic-ai",
        bestFor: "Type-safe Python agent applications with durable execution",
        note: "Brings FastAPI-style dependency injection, validated Pydantic outputs, MCP/AG-UI, and Temporal/DBOS durability for general agent systems.",
      },
      {
        slug: "baml",
        bestFor: "Multi-language schema-enforced LLM functions without prompt compilation",
        note: "Apache-2.0 DSL compiling typed LLM functions to Python, TypeScript, Go, Ruby, Rust, and Elixir with resilient schema parsing.",
      },
      {
        slug: "langchain",
        bestFor: "Broad Python & TypeScript connector ecosystem on LangGraph",
        note: "Standardizes on `create_agent` with middleware hooks and hundreds of integrations when you need tool ecosystems over metric compilation.",
      },
    ],
    notes: {
      "pydantic-ai":
        "Choose Pydantic AI over DSPy when you are building stateful, tool-using Python agents rather than compiling multi-stage prompt pipelines.",
      baml: "Clear winner when your team ships in TypeScript, Go, or Rust — or just wants deterministic typed extraction without labeled optimizer sets.",
      langchain:
        "Better fit when you want pre-built integrations and LangGraph durability across Python or JavaScript without writing custom optimizers.",
    },
  },

  "pydantic-ai": {
    whySwitch:
      "Pydantic AI is strictly Python-only (3.11+), focuses on code-first agent loops rather than visual builders or bundled RAG stacks, and ships fast minor versions that require pinning. Teams switch for TypeScript/multi-language SDKs, visual role-based orchestration, or first-party Claude/OpenAI harness primitives.",
    picks: [
      {
        slug: "google-adk",
        bestFor: "Multi-language code-first agents and graph workflows",
        note: "Apache-2.0 ADK 2.0 covers Python, Java, Go, Kotlin, and TypeScript with direct deploy paths to Cloud Run, GKE, or Google Agent Runtime.",
      },
      {
        slug: "agno",
        bestFor: "Batteries-included Python agents with an open-source AgentOS runtime",
        note: "Pairs Apache-2.0 Agents, Teams, and Workflows with an out-of-the-box API server, MCP server, scheduling, and tracing.",
      },
      {
        slug: "langchain",
        bestFor: "Largest Python + JS integration ecosystem over LangGraph",
        note: "Post-1.0 LangChain runs `create_agent` on LangGraph's durable runtime with middleware and broad model/tool connectors.",
      },
      {
        slug: "claude-agent-sdk",
        bestFor: "Embedding Claude Code's built-in file, shell, and hook loop",
        note: "Ships Anthropic's production agent harness directly in Python or TypeScript when you are standardized on Claude models.",
      },
    ],
    notes: {
      "google-adk":
        "Pick ADK 2.0 when Python-only is a blocker and you need Java, Go, Kotlin, or TypeScript agents with graph workflows.",
      agno: "Saves boilerplate over Pydantic AI if you want an open-source runtime server, scheduler, and tracing bundled from day one.",
      langchain:
        "Choose LangChain when you need both Python and JavaScript SDKs plus mature third-party tool and retriever integrations.",
      "claude-agent-sdk":
        "Best shortcut when your agent needs battle-tested file editing, shell permissions, subagents, and hooks on Claude.",
      crewai:
        "Easier fit for teams preferring role/goal/backstory crews, Flows, and a hosted visual Studio over explicit Python wiring.",
      "openai-agents-sdk":
        "Lighter minimal loop tightly paired with OpenAI's Responses API and realtime voice — note non-OpenAI adapters are labeled best-effort beta.",
      dspy: "Choose DSPy when the bottleneck is systematically optimizing prompt accuracy against a labeled metric rather than agent plumbing.",
    },
  },

  tavily: {
    whySwitch:
      "Tavily bundles search, extract, crawl, and research under one credit pool without disclosing an independent index, and advanced/research multipliers (up to 250x) can burn quotas fast. Teams switch for an independent web index, deeper semantic ranking, self-hostable JS crawling, or lower-cost keyless URL extraction.",
    picks: [
      {
        slug: "exa",
        bestFor: "Specialist semantic and neural search on its own index",
        note: "Purpose-built neural search index with Lite/Auto/Deep modes, inline highlights, Exa Agent, and keyless hosted MCP search/fetch.",
      },
      {
        slug: "firecrawl",
        bestFor: "Heavy JS-rendered scraping, whole-site crawls, and AGPL self-hosting",
        note: "Handles dynamic pages, live browser actions (`Interact`), and full-site crawling with an AGPL-3.0 self-hostable core.",
      },
      {
        slug: "brave-search-api",
        bestFor: "Independent 30B+ page web index with classic & LLM Context modes",
        note: "Owns its own independent search index (not Google/Bing scraping) delivering ranked results, LLM Context grounding, and cited Answers.",
      },
      {
        slug: "parallel",
        bestFor: "Independent-index agent search, async cited research, and monitors",
        note: "Built natively for agents on its own index with objective-based Search, Extract, Task research, FindAll, and web Monitors.",
      },
    ],
    notes: {
      exa: "Choose Exa over Tavily when semantic recall (finding niche papers, companies, or docs by meaning) beats generic keyword search.",
      firecrawl:
        "Stronger choice for multi-page site crawls, JS-heavy rendering, or teams requiring a self-hostable scraping engine.",
      "brave-search-api":
        "Best fit when you want verified index independence and predictable per-1k request pricing without credit-multiplier surprises.",
      parallel:
        "Closest agent-native peer with its own index and web Monitors — note monthly API free credits require a card, though Search MCP is keyless.",
      "jina-reader":
        "Simplest zero-SDK swap when you already know the URLs and just need clean Markdown via `https://r.jina.ai/<url>` or Apache-2.0 self-hosting.",
      keenable:
        "Independent crawler and index with keyless access and a generous monthly free request tier for citable Search excerpts and Markdown Fetch.",
      "context-dev":
        "Combines search, scraping, crawling, and cited Answers with built-in brand, company, and people enrichment on one API key.",
      tinyfish:
        "Closest one-key swap when the agent also has to drive a browser: search and fetch sit beside goal-driven browser automation and CDP sessions.",
      screenshotrender:
        "Returns search results with each page already scraped to Markdown or JSON in one call, plus document parsing and screenshots on the same key.",
    },
  },

  jan: {
    whySwitch:
      "Jan is a single-user Apache-2.0 desktop app that dropped local-model support on Intel Macs in v0.8.5 and does not include multi-user RBAC, headless server orchestration, or a turnkey team RAG workspace. Users switch for CLI/server runtimes, polished desktop model controls, or multi-user self-hosted chat.",
    picks: [
      {
        slug: "ollama",
        bestFor: "Headless CLI runtime and localhost API for scripts & editors",
        note: "MIT-licensed `ollama run` exposes Ollama, OpenAI, and Anthropic-compatible APIs on port 11434 with zero desktop UI overhead.",
      },
      {
        slug: "lm-studio",
        bestFor: "Polished desktop GUI with granular llama.cpp & MLX controls",
        note: "Closed-source but free for home and work local use, offering finer model-loading controls, MCP support, and the separate Bionic agent app.",
      },
      {
        slug: "open-webui",
        bestFor: "Multi-user self-hosted browser workspace with RBAC and RAG",
        note: "Replaces a single-machine desktop app with a team ChatGPT-style server, admin roles, document RAG, and agents over Ollama or any OpenAI API.",
      },
      {
        slug: "anythingllm",
        bestFor: "MIT-licensed turnkey document RAG and no-code MCP agents",
        note: "Ships both a desktop app and multi-user Docker server with built-in private document workspaces across local or cloud LLMs.",
      },
    ],
    notes: {
      ollama:
        "Default swap if you mainly use Jan as a local model backend for coding agents, scripts, or server processes.",
      "lm-studio":
        "Stronger desktop UI and Apple Silicon MLX / parameter-tuning workflow if closed-source packaging is acceptable.",
      "open-webui":
        "Clear upgrade when multiple teammates need shared browser access, RBAC, and RAG over a central GPU box (note its branding clause).",
      anythingllm:
        "Best MIT alternative when private document RAG and no-code MCP agents are the primary reason you run local models.",
    },
  },

  base44: {
    whySwitch:
      "Base44's managed all-in-one backend locks projects into its proprietary runtime (migrating out means re-platforming), gates GitHub sync and ZIP export behind Builder+, and splits usage across message and integration credits. Builders switch for portable standard-stack code, immediate Git sync, or portals over existing databases.",
    picks: [
      {
        slug: "lovable",
        bestFor: "Portable React/Vite/Supabase stack with two-way Git sync on Free",
        note: "Generates standard React/Tailwind/shadcn code backed by Lovable Cloud or your own Supabase, with GitHub/GitLab/Bitbucket sync unlocked early.",
      },
      {
        slug: "emergent",
        bestFor: "Agentic full-stack web & mobile apps in standard portable repos",
        note: "Outputs mainstream React/Next.js/FastAPI/MongoDB web apps and Expo React Native mobile apps with GitHub ownership from day one.",
      },
      {
        slug: "bolt",
        bestFor: "In-browser Node.js WebContainer with live terminal debugging",
        note: "Runs code, dependencies, and dev servers inside the browser so the agent inspects real runtime errors and fixes them in-loop.",
      },
      {
        slug: "softr",
        bestFor: "Permissioned client portals & internal apps over existing data",
        note: "Builds apps directly on top of Airtable, Sheets, Notion, Supabase, or Postgres without migrating data into a new managed backend.",
      },
    ],
    notes: {
      lovable:
        "Best move if you want Base44's fast prompt-to-app feel without gating GitHub sync or locking your backend into a proprietary runtime.",
      emergent:
        "Choose Emergent when you want portable Next.js/FastAPI web apps or native Expo mobile output that your team can take over directly.",
      bolt: "Stronger fit for developer-leaning prototyping where an in-browser Node.js terminal and npm ecosystem beat a black-box backend.",
      softr:
        "Better choice than rebuilding tables in Base44 when your real business data already lives in Airtable, Postgres, Supabase, or Notion.",
    },
  },

  turbopuffer: {
    whySwitch:
      "turbopuffer is a closed-source, paid-only SaaS with monthly minimums, no self-hosting, and an object-storage cold-read penalty on uncached namespaces. Teams switch when they need a perpetual free tier, open-source self-hosting, predictable hot-RAM latency, or keeping vectors inside existing Postgres.",
    picks: [
      {
        slug: "lancedb",
        bestFor: "Open-source Apache-2.0 vector search directly over S3/GCS/Azure",
        note: "Closest object-storage architecture in open source — runs embedded in-process with zero server to operate over local disk or cloud buckets.",
      },
      {
        slug: "qdrant",
        bestFor: "High-speed Apache-2.0 self-hosted or free-tier cloud vector search",
        note: "Rust engine with rich JSON payload filtering, dense+sparse hybrid queries, quantization, and an always-free single-node Cloud tier.",
      },
      {
        slug: "pinecone",
        bestFor: "Zero-ops managed serverless with a perpetual free Starter tier",
        note: "Avoids cold-namespace warming and monthly minimums while bundling hosted embeddings and reranking in one closed-source service.",
      },
      {
        slug: "pgvector",
        bestFor: "Keeping embeddings inside your existing Postgres database",
        note: "Eliminates operating a second data store altogether with standard SQL joins and transactions when corpus size fits Postgres.",
      },
    ],
    notes: {
      lancedb:
        "Best open-source match for turbopuffer's object-storage economics without SaaS lock-in or monthly minimums.",
      qdrant:
        "Choose Qdrant when predictable low-latency reads, complex metadata filtering, and full Apache-2.0 self-hosting outweigh cold-storage savings.",
      pinecone:
        "Easier managed starting point if you want a perpetual free Starter tier and built-in embeddings/reranking without warming namespaces.",
      pgvector:
        "Simplest architectural choice for small-to-medium workloads already running on Postgres (watch the 2,000-dim index limit).",
      weaviate:
        "Good fit if you want built-in BM25+vector fusion and integrated vectorizer modules — note v1.40+ bundles commercial Enterprise code in `wl/` alongside BSD-3-Clause CE.",
    },
  },

  baseten: {
    whySwitch:
      "Baseten bills dedicated GPU replicas per active minute (including scale-down windows), requires custom TensorRT-LLM build orchestration, and locks Truss deployments to its proprietary cloud. Teams switch for pure-Python per-second serverless GPUs, instant per-token open-model APIs, or turnkey media/ultra-fast silicon.",
    picks: [
      {
        slug: "modal",
        bestFor: "Pure-Python serverless GPUs with per-second billing and Sandboxes",
        note: "Replaces Truss YAML and per-minute replica billing with Python decorators, fast cold starts, batch pipelines, and agent code Sandboxes.",
      },
      {
        slug: "fireworks-ai",
        bestFor: "Instant per-token serverless LLMs with Priority/Fast/Batch SLAs",
        note: "Skips custom container packaging when you want tuned open-weight LLM endpoints, OpenAI/Anthropic API parity, and integrated training.",
      },
      {
        slug: "together-ai",
        bestFor: "Broad 100+ open-weight catalog, managed fine-tuning, and clusters",
        note: "Covers serverless models, batch discounts, SFT/DPO fine-tuning, and raw GPU clusters without maintaining Truss deployments.",
      },
      {
        slug: "fal",
        bestFor: "Turnkey generative media models (image, video, audio, 3D)",
        note: "Offers 1,000+ ready-to-call media endpoints plus Docker/vLLM serverless containers and SSH H100 compute with pay-per-use billing.",
      },
    ],
    notes: {
      modal:
        "Closest developer-first rival — switch when per-second billing, pure-Python workflows, or batch/sandbox compute beat Baseten's per-minute replicas.",
      "fireworks-ai":
        "Better fit for standard open-weight LLMs where per-token serverless tiers and built-in training save you from managing dedicated GPUs.",
      "together-ai":
        "Stronger breadth if you want 100+ ready-made open LLMs and managed fine-tuning under one prepaid account (no free trial).",
      fal: "Default move for diffusion, video, and audio workloads where fal's pre-optimized media catalog beats custom Truss packaging.",
      replicate:
        "Simpler one-line API over thousands of community models packaged with open-source Cog and backed by Cloudflare.",
      groq: "Choose Groq when ultra-low latency on a narrow LPU catalog (GPT-OSS, Whisper, select open models) matters more than custom checkpoints.",
      cerebras:
        "Worth testing for raw wafer-scale token generation speed if one of its two public hosted models matches your task.",
      "applied-compute":
        "Enterprise-only sales-led option for custom RL post-training and reserved Blackwell serving where you own the resulting weights.",
    },
  },

  modal: {
    whySwitch:
      "Modal is a proprietary, non-self-hostable platform whose app definitions are strictly Python-first (other languages are callers only). Teams switch for open-source or multi-language agent sandboxes, dedicated TensorRT-LLM serving, or turnkey per-output media and model catalogs.",
    picks: [
      {
        slug: "e2b",
        bestFor: "Open-source Firecracker microVMs built specifically for agent sandboxes",
        note: "Adds stateful code-interpreter ergonomics, live forking/pause-resume, GUI Desktop Sandboxes, and an Apache-2.0 self-hostable runtime.",
      },
      {
        slug: "baseten",
        bestFor: "Steady high-throughput custom ML & TensorRT-LLM serving",
        note: "Specializes in production inference with Truss packaging, TensorRT-LLM builds, and multi-cloud failover across 20+ providers.",
      },
      {
        slug: "vercel-sandbox",
        bestFor: "Firecracker microVMs native to TypeScript/Next.js Vercel stacks",
        note: "Provides persistent-by-default stop/resume filesystems with unified Vercel billing and an Apache-2.0 SDK.",
      },
      {
        slug: "daytona",
        bestFor: "Multi-language, multi-OS agent sandboxes with sub-90ms starts",
        note: "Covers Linux containers/VMs, Windows, macOS, and GPU sandboxes with SDKs in five languages (note: self-hosted AGPL repo archived June 2026).",
      },
    ],
    notes: {
      e2b: "Best swap if you primarily use Modal Sandboxes and want an open-source Apache-2.0 Firecracker runtime with stateful code-interpreter ergonomics.",
      baseten:
        "Stronger fit when your workload is 24/7 production LLM inference needing TensorRT-LLM optimization and multi-cloud failover.",
      "vercel-sandbox":
        "Easiest sandbox choice for TypeScript teams already deploying and billing on Vercel without introducing Python infra.",
      daytona:
        "Fast multi-OS sandbox cloud with five language SDKs — note Daytona's self-hosted AGPL repo was archived in June 2026, making it cloud-only.",
      fal: "Better fit when you want 1,000+ turnkey image/video/audio models without writing Python serving decorators.",
      replicate:
        "Simpler community catalog and Cog container hosting (now backed by Cloudflare) for quick API consumption.",
      "hugging-face":
        "Choose Hugging Face when you need a model/dataset registry and zero-markup multi-provider serverless routing instead of custom Python infra.",
      "applied-compute":
        "Sales-led enterprise alternative for custom RL post-training and reserved Blackwell serving rather than DIY serverless functions.",
    },
  },

  "together-ai": {
    whySwitch:
      "Together AI has no free tier or trial, offers best-effort serverless inference without throughput SLAs, bills dedicated replicas while idle, and rotates catalog models regularly. Teams switch for free starter tiers, multi-provider failover routing, custom container serving, or local open-source fine-tuning.",
    picks: [
      {
        slug: "fireworks-ai",
        bestFor: "Closest open-model peer with Priority/Fast/Spot SLA tiers",
        note: "Adds a starter credit, Anthropic + OpenAI API compatibility, and tunable serverless speed/SLA tiers alongside dedicated GPUs and training.",
      },
      {
        slug: "openrouter",
        bestFor: "Multi-provider failover across 600+ open & frontier models + free tier",
        note: "Routes across 80+ providers (including free models) with automatic fallback so one provider's 429/503 spike doesn't break your app.",
      },
      {
        slug: "baseten",
        bestFor: "Custom fine-tuned checkpoint serving with multi-cloud failover",
        note: "Stronger fit when you deploy proprietary weights via MIT Truss with TensorRT-LLM optimization and automatic cross-cloud redundancy.",
      },
      {
        slug: "unsloth",
        bestFor: "Free self-hosted LoRA/QLoRA fine-tuning on your own GPU",
        note: "Replaces Together's paid fine-tuning with an Apache-2.0 library (~2x faster, ~70% less VRAM) and direct GGUF export.",
      },
    ],
    notes: {
      "fireworks-ai":
        "Most direct drop-in competitor when you need SLA-backed Priority/Fast serverless modes or an Anthropic-compatible endpoint.",
      openrouter:
        "Best move to eliminate single-provider throttling and gain access to frontier closed models alongside open weights (includes a free tier).",
      baseten:
        "Choose Baseten over Together dedicated endpoints when custom model packaging (Truss) and multi-cloud failover matter most.",
      unsloth:
        "Replaces Together's managed fine-tuning whenever you have a single local or rented GPU and want to keep training data in-house.",
      groq: "Pick Groq for ultra-low-latency LPU token speed and a free tier if its compact hosted model list covers your needs.",
      cerebras:
        "Worth testing purely for wafer-scale generation speed on its small two-model public catalog.",
      fal: "Default choice for generative image, video, audio, and 3D models rather than text-first LLM hosting.",
      replicate:
        "Easier pay-as-you-go catalog (no upfront credit minimum) for multimodal and niche community models packaged with Cog.",
      "hugging-face":
        "Zero-markup pass-through Inference Providers plus Git-based model/dataset collaboration and dedicated Endpoints.",
      adaption:
        "Specialized platform for synthetic/multilingual dataset generation and automated iterative training producing downloadable weights.",
      "applied-compute":
        "Enterprise-only custom RL post-training and reserved Blackwell serving where your organization owns the resulting weights.",
    },
  },

  "playwright-mcp": {
    whySwitch:
      "Playwright MCP runs locally (leaving browser installation and OS sandboxing up to you) and intentionally skips deep Chrome DevTools profiling, cloud browser concurrency, and vision-based workflow resilience. Teams switch for DevTools diagnostics, managed cloud fleets, or standalone browser-agent SDKs.",
    picks: [
      {
        slug: "chrome-devtools-mcp",
        bestFor: "Deep Chrome performance traces, Lighthouse, CrUX, and heap debugging",
        note: "Google's Apache-2.0 MCP server adds real DevTools profiling, source-mapped console/network inspection, and memory snapshots Playwright MCP lacks.",
      },
      {
        slug: "browserbase",
        bestFor: "Managed cloud browser fleet with stealth, proxies, and concurrency",
        note: "Eliminates local browser maintenance and host exposure when running dozens of parallel or anti-bot-sensitive sessions.",
      },
      {
        slug: "stagehand",
        bestFor: "Embeddable MIT SDK blending deterministic code with AI `act()`/`extract()`",
        note: "Lets your application own repeatable TypeScript, Python, or Go browser workflows instead of delegating every step through an MCP host.",
      },
      {
        slug: "skyvern",
        bestFor: "Vision-driven RPA workflows with login, 2FA, and CAPTCHA handling",
        note: "Resists UI redesigns that break scripted or accessibility-tree flows, adding a no-code workflow builder and AGPL self-hosting.",
      },
    ],
    notes: {
      "chrome-devtools-mcp":
        "Best complement or swap when debugging Core Web Vitals, network waterfalls, and memory leaks in Chrome (many teams run both).",
      browserbase:
        "Clear upgrade once local headless browsers hit concurrency limits, CAPTCHAs, or security-boundary requirements.",
      stagehand:
        "Choose Stagehand when building browser automation into a production product rather than steering a browser from a coding agent.",
      skyvern:
        "Stronger fit for complex multi-step back-office workflows across changing external sites (note AGPL-3.0 copyleft for self-hosting).",
      "browser-use":
        "MIT Python agent framework (v1.0 REPL over raw CDP) for standalone autonomous web agents you embed in Python apps.",
    },
  },

  goose: {
    whySwitch:
      "Goose executes shell commands directly on your host machine without built-in OS sandboxing or cloud VM isolation, and as a model-agnostic harness it lacks first-party model-to-agent co-tuning. Teams switch for built-in sandboxing, tighter coding-IDE ergonomics, or unattended cloud PR agents.",
    picks: [
      {
        slug: "opencode",
        bestFor: "MIT open-source coding TUI across 200+ providers with parallel sessions",
        note: "Focuses tightly on developer coding ergonomics across terminal, desktop, and mobile with 200+ BYOK providers and zero vendor lock-in.",
      },
      {
        slug: "codex-cli",
        bestFor: "Open-source terminal agent with built-in OS-level sandboxing",
        note: "Apache-2.0 CLI adding workspace-scoped write sandboxes and network-off defaults out of the box (pairs with OpenAI plans/keys or local `--oss`).",
      },
      {
        slug: "claude-code",
        bestFor: "Deepest model-to-harness tuning, skills, hooks, and IDE surfaces",
        note: "First-party Anthropic agent spanning terminal, VS Code, JetBrains, desktop, and web when paid Claude billing fits your budget.",
      },
      {
        slug: "devin",
        bestFor: "Autonomous unattended tasks in isolated cloud VMs",
        note: "Offloads multi-hour ticket execution off your laptop into sandboxed cloud VMs with their own shell, editor, and browser.",
      },
    ],
    notes: {
      opencode:
        "Best open-source drop-in if you want Goose's BYOK freedom in a faster, more coding-focused MIT terminal and desktop experience.",
      "codex-cli":
        "Choose Codex CLI over Goose when built-in OS sandboxing and approval boundaries matter more than general MCP desktop automation.",
      "claude-code":
        "Strongest daily coding reliability if you're happy committing to Anthropic's ecosystem for native hooks, skills, and subagents.",
      devin:
        "Right move when you want fire-and-forget cloud VMs triggered from Slack or Linear instead of running commands on your local machine.",
      amp: "Opinionated frontier CLI + web/Mac/iOS agent featuring parallel subagents, an Oracle second-opinion model, and shareable team threads.",
      aider:
        "Lighter git-commit-per-edit terminal pairing when you don't need MCP extensions — note Aider's release pace slowed after Feb 2026.",
      "gemini-cli":
        "Only for teams with paid Gemini Code Assist licenses or API keys (Google removed its free tier in June 2026 and steers individuals to Antigravity CLI).",
    },
  },

  "notion-mcp": {
    whySwitch:
      "Notion MCP is proprietary, hosted-only (its open-source server repo is no longer actively maintained), loads ~70 tool schemas into context, blocks guest accounts, and gates bearer tokens and advanced queries behind Business/Enterprise tiers. Teams switch when engineering context actually lives in Confluence/Jira, Linear, GitHub, Slack, or public library docs.",
    picks: [
      {
        slug: "atlassian-mcp",
        bestFor: "Teams whose specs and tickets live in Confluence and Jira",
        note: "Official hosted server (formerly Rovo MCP) connecting Confluence, Jira, Bitbucket, JSM, and Loom directly to your agent.",
      },
      {
        slug: "linear-mcp",
        bestFor: "Structured engineering issues, cycles, and project tracking",
        note: "Official Linear hosted MCP server — cleaner and tighter scoped when work lives in Linear tickets rather than free-form Notion pages.",
      },
    ],
    notes: {
      "atlassian-mcp":
        "Direct equivalent for Atlassian Cloud shops — note retrieval and insight calls consume Rovo credits.",
      "linear-mcp":
        "Better signal-to-noise than Notion MCP when your agent needs issue state, cycles, and engineering backlogs.",
    },
  },

  tabnine: {
    whySwitch:
      "Tabnine has no free tier, requires sales-quoted annual seat minimums plus a 5% handling charge on Tabnine-supplied model tokens, skips official Xcode and Neovim support, and gates its Context Engine and MCP agents to the higher Agentic tier. Teams switch for self-serve pricing, broader IDE coverage, or Sourcegraph multi-repo search.",
    picks: [
      {
        slug: "github-copilot",
        bestFor: "Self-serve cloud IDE assistant with the widest editor support",
        note: "Adds a Free tier, transparent individual/org plans, Xcode and Neovim support, Copilot Fusion multi-model routing, agent mode, and CLI.",
      },
      {
        slug: "cody",
        bestFor: "Sourcegraph Enterprise organizations needing multi-repo code graph",
        note: "Strong enterprise code-search context in VS Code and JetBrains (Enterprise-only since Free and Pro were discontinued in July 2025).",
      },
      {
        slug: "tabby",
        bestFor: "Self-hosted single-server completion on consumer GPUs (caveat: stalled)",
        note: "Supports VS Code, JetBrains, and Neovim on your own hardware, though repo activity stalled in mid-2026 so treat it as self-maintained.",
      },
    ],
    notes: {
      "github-copilot":
        "Default alternative for teams that don't require air-gapped on-prem hosting and want self-serve pricing across every major editor.",
      cody: "Viable only for Sourcegraph Enterprise contracts (Free and Pro were retired in July 2025); strong when cross-repo code-graph context is the priority.",
      tabby:
        "Only self-hosted open-source completion server in this group, but development stalled in mid-2026 and its web/admin UI sits under proprietary `ee/LICENSE`.",
      continue:
        "Acquired by Cursor and now read-only/unmaintained after v2.0.0 (June 2026) — avoid adopting Continue for new team rollouts despite its zero-telemetry Apache-2.0 BYOK build.",
    },
  },

  "deepwiki-mcp": {
    whySwitch:
      "DeepWiki MCP is a closed-source Cognition service limited to public GitHub repos (private repos require paid Devin MCP), with undocumented rate limits and pre-generated wiki summaries rather than exact versioned API docs or live repo operations. Developers switch for open-source transparency, exact library docs, or authenticated private-repo access.",
    picks: [
      {
        slug: "gitmcp",
        bestFor: "Apache-2.0 open-source public-repo docs & live code search",
        note: "Closest free keyless sibling: reads the repo's actual docs (preferring `llms.txt`) and runs live GitHub code search instead of a closed generated wiki.",
      },
      {
        slug: "context7",
        bestFor: "Version-pinned library API docs and verified code snippets",
        note: "Better than architectural wiki overviews when you need exact method signatures and current framework syntax.",
      },
      {
        slug: "github-mcp-server",
        bestFor: "Authenticated private repos, raw files, PRs, issues, and Actions",
        note: "Official MIT GitHub server covering private codebases and full read/write workflows beyond read-only Q&A.",
      },
    ],
    notes: {
      gitmcp:
        "Best swap if you want keyless public-repo lookup without relying on Cognition's closed wiki summaries — Apache-2.0 end to end.",
      context7:
        "Choose Context7 over DeepWiki MCP when preventing hallucinated SDK APIs matters more than high-level repository architecture summaries.",
      "github-mcp-server":
        "Required once you need private repositories, exact file reads, issue/PR context, or write operations.",
    },
  },

  "databricks-genie": {
    whySwitch:
      "Databricks Genie is locked to data governed inside Databricks Unity Catalog (with a 30-table/view cap per Genie Agent) and bills on Databricks SQL warehouse compute. Analytics teams switch when data lives across Snowflake, BigQuery, or Postgres, or when they need full SQL/Python notebooks or governed standalone BI.",
    picks: [
      {
        slug: "hex",
        bestFor: "Warehouse-agnostic SQL + Python notebooks, apps, and conversational Threads",
        note: "Connects across major warehouses with multiplayer notebooks, Notebook Agent, Context Studio, and a free Community tier.",
      },
      {
        slug: "thoughtspot-spotter",
        bestFor: "Governed agentic BI across external warehouses with auditable search tokens",
        note: "Translates business questions into inspectable semantic-layer queries rather than raw SQL over Unity Catalog alone.",
      },
      {
        slug: "vanna",
        bestFor: "Embeddable Python text-to-SQL over Postgres/Snowflake/BigQuery (OSS archived)",
        note: "MIT `<vanna-chat>` SDK works across SQL warehouses, though its open-source repo was archived read-only in March 2026 (Vanna Cloud remains live).",
      },
    ],
    notes: {
      hex: "Strongest fit for data teams working across Snowflake, BigQuery, or Postgres who want both conversational analytics and full Python/SQL notebooks.",
      "thoughtspot-spotter":
        "Choose Spotter when non-technical business stakeholders need governed self-serve BI outside the Databricks ecosystem.",
      vanna:
        "Only consider Vanna for custom-embedded text-to-SQL apps if you're comfortable with Vanna Cloud or maintaining a fork of its archived March 2026 OSS repo.",
    },
  },

  cartesia: {
    whySwitch:
      "Cartesia focuses tightly on low-latency voice (no dubbing, music, or SFX), bars commercial use on its Free tier, covers only 5 languages in stable Ink 2 STT while billing for silence, and is sunsetting its code-first Line SDK hosting on January 1, 2027. Teams switch for broader audio suites, stronger multilingual STT, or vendor-agnostic voice orchestration.",
    picks: [
      {
        slug: "deepgram",
        bestFor: "Broad multilingual STT + Aura-2 TTS with clean per-minute billing",
        note: "Pairs Nova-3 and Flux STT (native turn detection) with TTS and a unified Voice Agent API without multi-tier credit complexity.",
      },
      {
        slug: "elevenlabs",
        bestFor: "90+ language expressive TTS, Scribe STT, dubbing, music, and SFX",
        note: "Much wider creative and multilingual voice catalog than Cartesia when expressiveness and full-suite audio matter more than raw TTS latency.",
      },
      {
        slug: "vapi",
        bestFor: "Vendor-agnostic voice-agent orchestration across any STT/LLM/TTS",
        note: "Replaces Cartesia Managed Agents when you want telephony and turn-taking while freely swapping STT, LLM, and TTS providers (including Cartesia).",
      },
    ],
    notes: {
      deepgram:
        "Best swap when Cartesia's 5-language stable STT or silence billing becomes a bottleneck in production voice pipelines.",
      elevenlabs:
        "Choose ElevenLabs when you need 90+ languages, dubbing, sound effects, or music alongside streaming TTS (note Free tier is also non-commercial).",
      vapi: "Right move if Cartesia's Line SDK sunset pushes you toward a dedicated voice-orchestration layer without provider lock-in.",
    },
  },

  "chrome-devtools-mcp": {
    whySwitch:
      "Chrome DevTools MCP officially supports only Google Chrome, loads up to 63 tool schemas into agent context unless trimmed (`--slim`), runs locally without a hard OS sandbox, and uses opt-out telemetry/CrUX reporting. Teams switch for cross-browser testing, managed cloud browser fleets, or app-embedded automation SDKs.",
    picks: [
      {
        slug: "playwright-mcp",
        bestFor: "Cross-browser automation via compact accessibility-tree snapshots",
        note: "Microsoft's Apache-2.0 server drives Chromium, Firefox, and WebKit with modular capabilities — ideal for testing flows (many teams pair both).",
      },
      {
        slug: "browserbase",
        bestFor: "Managed cloud Chromium fleet with isolation, stealth, and concurrency",
        note: "Moves browser execution off your laptop into scalable cloud sessions with proxies and CAPTCHA handling.",
      },
      {
        slug: "stagehand",
        bestFor: "Repeatable hybrid code + AI browser workflows embedded in your app",
        note: "MIT SDK (TS/Python/Go) mixing Playwright-style deterministic steps with `act()`, `extract()`, and `observe()`.",
      },
      {
        slug: "browser-use",
        bestFor: "Standalone Python autonomous web agents over raw CDP",
        note: "MIT framework for building independent Python browser agents rather than interactively debugging a frontend from your coding IDE.",
      },
    ],
    notes: {
      "playwright-mcp":
        "Default swap when you need Firefox/WebKit coverage or lighter accessibility-tree automation without DevTools profiling overhead.",
      browserbase:
        "Choose Browserbase once you need isolated cloud execution, parallel browser fleets, or anti-bot stealth beyond local Chrome.",
      stagehand:
        "Better fit when shipping repeatable browser automation inside application code rather than driving Chrome via MCP.",
      "browser-use":
        "Pick Browser Use when building an autonomous Python web-task agent (locally or on Browser Use Cloud) rather than debugging local UIs.",
    },
  },

  "supabase-mcp": {
    whySwitch:
      "Supabase MCP is tied strictly to Supabase projects, ships pre-1.0 with shifting tool names, limits local/self-hosted setups to a subset of tools without OAuth 2.1, and lets notebooks run SQL even when database groups are off. Teams switch when running non-Supabase Postgres, enforcing reviewable zero-downtime migrations without live DB credentials, or connecting adjacent repo/edge layers.",
    picks: [
      {
        slug: "postgres-mcp",
        bestFor: "Any Postgres database with query plans and index tuning",
        note: "MIT-licensed MCP server connecting to any Postgres instance with `explain_query`, hypothetical indexes (`hypopg`), and DB health diagnostics.",
      },
      {
        slug: "pgroll",
        bestFor: "Safe, reversible zero-downtime Postgres schema migrations",
        note: "Apache-2.0 CLI running expand-contract migrations via versioned views from reviewed files without handing an agent live DB credentials.",
      },
    ],
    notes: {
      "postgres-mcp":
        "Direct replacement when you run self-hosted Postgres, RDS, or Neon instead of Supabase — note packaging has lagged behind commits since v0.3.0.",
      pgroll:
        "Safer production pattern than letting an agent run ad-hoc DDL over MCP: versioned zero-downtime migrations with clean rollback.",
    },
  },

  repomix: {
    whySwitch:
      "Repomix is read-only and snapshot-based: packing whole repositories burns context on large monorepos, lacks symbol-graph or semantic search precision, and offers no code-editing tools or hosted MCP endpoint. Developers switch for compiler-accurate symbol navigation, persistent semantic search, or a native full coding agent.",
    picks: [
      {
        slug: "serena",
        bestFor: "LSP-accurate symbol lookup, reference tracing, and scoped edits",
        note: "Uses real language servers across 40+ languages to inspect and edit exact symbols without dumping whole repositories into context.",
      },
      {
        slug: "claude-context",
        bestFor: "Persistent AST-chunked hybrid semantic code search over large repos",
        note: "Replaces flat file packing with BM25 + dense vector search (`search_code`) when you need conceptual lookup across huge codebases.",
      },
      {
        slug: "claude-code",
        bestFor: "End-to-end reading, editing, and shell execution without a separate packer",
        note: "Explores, greps, edits, and verifies code directly in terminal, IDE, desktop, or web without pre-packing repo snapshots.",
      },
    ],
    notes: {
      serena:
        "Biggest token-efficiency upgrade over Repomix on large typed codebases — note Serena relicensed from MIT to GPL-3.0-or-later in v2.0 (SolidLSP stays MIT).",
      "claude-context":
        "Choose Claude Context when conceptual semantic queries beat grep, though it requires an embedding provider plus Milvus/Zilliz and has seen slower commits since mid-2026.",
      "claude-code":
        "Skip standalone repo packing altogether if a first-party coding agent already handles exploration and edits natively.",
    },
  },

  "claude-context": {
    whySwitch:
      "Claude Context requires provisioning an embedding API and Milvus or Zilliz Cloud, runs explicit indexing steps, stays read-only over local stdio, and has seen slower release cadence since mid-2026. Teams switch for zero-infrastructure repo packing, compiler-accurate LSP navigation and editing, or native coding-agent exploration.",
    picks: [
      {
        slug: "serena",
        bestFor: "Zero-vector-DB symbol navigation and editing across 40+ languages",
        note: "Replaces embeddings and Milvus with real language servers for exact symbol references and scoped refactors (GPL-3.0-or-later since v2.0).",
      },
      {
        slug: "repomix",
        bestFor: "Zero-setup MIT repo snapshots and sliced grep with no database",
        note: "Packs local or remote GitHub repos with optional Tree-sitter compression and zero external embedding APIs or vector infrastructure.",
      },
      {
        slug: "claude-code",
        bestFor: "Native agentic code search, editing, hooks, and subagents out of the box",
        note: "Removes the need to operate an external semantic-search MCP server for everyday coding and refactoring workflows.",
      },
    ],
    notes: {
      serena:
        "Strongest technical swap: compiler-accurate definitions, callers, and symbol edits with no embedding spend or vector index drift.",
      repomix:
        "Simplest lightweight replacement on small-to-medium repos where standing up Milvus/Zilliz is overkill.",
      "claude-code":
        "Practical default when native agentic grep, file reads, and subagent search already find what you need without maintaining an index.",
    },
  },

  parallel: {
    whySwitch:
      "Parallel is a closed commercial API that requires a credit card even for monthly expiring API credits (only the Search MCP is keyless), keeps FindAll and Chat in beta, and lacks a whole-site crawl/map endpoint. Teams switch for no-card free API tiers, whole-site JS crawling, or high-quota keyless search.",
    picks: [
      {
        slug: "exa",
        bestFor: "Independent neural search index with no-card Starter credits & Websets",
        note: "Closest own-index peer offering Lite/Auto/Deep search, inline highlights, Exa Agent, Websets, Monitors, and keyless hosted MCP.",
      },
      {
        slug: "firecrawl",
        bestFor: "Whole-site Crawl, Map, live browser Interact, and AGPL self-hosting",
        note: "Adds multi-page domain crawling and interactive scraping that Parallel omits, plus a no-card free tier and self-hostable core.",
      },
      {
        slug: "keenable",
        bestFor: "Independent index with keyless REST/MCP/CLI and generous free quota",
        note: "Delivers citable Search excerpts and Markdown Fetch on its own index with no card required to start and non-expiring prepaid credits.",
      },
      {
        slug: "tavily",
        bestFor: "Single credit pool combining Search, Extract, Crawl, Map, and Research",
        note: "No-card monthly Researcher tier spanning search, crawling, and deep research on one key (watch credit multipliers on advanced/research calls).",
      },
    ],
    notes: {
      exa: "Most natural like-for-like move if you want an independent semantic index without Parallel's card-on-file API requirement.",
      firecrawl:
        "Clear pick when you need to map or crawl an entire documentation domain or self-host an AGPL-3.0 scraping stack.",
      keenable:
        "Strong low-friction alternative for high free-tier volume and keyless access across REST, MCP, and CLI.",
      tavily:
        "Convenient all-in-one bundle with a no-card free tier when you want Crawl and Map alongside agent search.",
      "context-dev":
        "Choose Context.dev when your agent also needs brand, company, and people enrichment alongside search, scraping, and crawling.",
      tinyfish:
        "Switch when the agent must act on pages as well as read them: search and fetch share a key with browser automation and CDP sessions.",
    },
  },

  warp: {
    whySwitch:
      "Warp centers on a full AGPL-3.0 AI terminal app with credit-budgeted cloud and agent plans rather than a lightweight CLI inside your existing terminal. Developers switch for pure MIT/Apache open-source terminal agents, first-party vendor CLIs, or an account-free BYOK workspace terminal.",
    picks: [
      {
        slug: "opencode",
        bestFor: "MIT open-source coding TUI across 200+ providers in any terminal",
        note: "Runs cleanly inside whatever terminal you already prefer (plus desktop/mobile apps) with parallel sessions and zero terminal lock-in.",
      },
      {
        slug: "claude-code",
        bestFor: "First-party Anthropic coding agent inside any terminal or IDE",
        note: "Brings deep `CLAUDE.md`, skills, hooks, subagents, and MCP directly to your existing shell, VS Code, or JetBrains setup.",
      },
      {
        slug: "codex-cli",
        bestFor: "Apache-2.0 OpenAI CLI with built-in OS sandboxing",
        note: "Runs in any terminal with workspace-scoped write sandboxes and granular approval policies using a ChatGPT plan, OpenAI key, or local `--oss`.",
      },
      {
        slug: "wave-terminal",
        bestFor: "Apache-2.0 account-free visual workspace terminal with BYOK",
        note: "Tiles shells, editor, previews, and BYOK/local AI chat — note Wave AI can read output and edit files, but cannot execute shell commands yet.",
      },
    ],
    notes: {
      opencode:
        "Best provider-agnostic swap if you want an MIT terminal coding agent without replacing your terminal emulator or buying Warp credits.",
      "claude-code":
        "Strongest everyday coding harness when you want Anthropic's first-party agent inside your current terminal and IDE.",
      "codex-cli":
        "Choose Codex CLI over Warp for Apache-2.0 licensing and strict OS-level command sandboxing inside any shell.",
      "wave-terminal":
        "Closest open-source visual terminal peer with zero account requirement, though its AI does not run shell commands or support native Anthropic yet.",
      "gemini-cli":
        "Relevant only for enterprise Gemini Code Assist or paid Gemini API users (Google retired its free tier in June 2026 and steers individuals to Antigravity CLI).",
    },
  },

  vllm: {
    whySwitch:
      "vLLM is Linux/NVIDIA GPU serving infrastructure (requiring CUDA 13.0 on recent wheels, hosting one model per process with no built-in auth, and needing WSL on Windows) — heavy overkill for a single developer running models on a laptop or CPU. Teams switch for prefix-caching throughput peers, one-command local runtimes, or a multi-model routing gateway.",
    picks: [
      {
        slug: "sglang",
        bestFor: "Closest production GPU-serving peer with RadixAttention prefix caching",
        note: "Apache-2.0 server excelling on multi-turn agentic/RL prefix reuse, native Anthropic `/v1/messages` support, and diffusion serving.",
      },
      {
        slug: "ollama",
        bestFor: "One-command local model runner on laptops and dev machines",
        note: "MIT CLI (`ollama run`) exposing OpenAI- and Anthropic-compatible localhost APIs without managing CUDA clusters or tensor parallelism.",
      },
      {
        slug: "llama-cpp",
        bestFor: "Lightweight CPU, Apple Silicon, and GGUF serving with low-level control",
        note: "MIT C/C++ engine running quantized GGUF checkpoints across laptops, Macs, and heterogeneous GPUs where vLLM doesn't fit.",
      },
      {
        slug: "mlx-lm",
        bestFor: "Native Apple Silicon serving and quantization on unified memory",
        note: "MIT-licensed Metal runtime and OpenAI-compatible server for M-series Macs where CUDA-only vLLM does not fit.",
      },
    ],
    notes: {
      sglang:
        "Primary server-side rival to benchmark against vLLM for heavy prompt-prefix reuse, agent loops, or native Anthropic API compatibility.",
      ollama:
        "Default swap for single-developer local work on macOS, Windows, or Linux without GPU-cluster ops.",
      "llama-cpp":
        "Best choice when running quantized GGUF models on CPUs, Apple Silicon, or tight consumer VRAM with exact offload control.",
      "lm-studio":
        "Closed-source visual desktop GUI (free at home and work) for exploring local GGUF and MLX models with MCP and a localhost server.",
      "mlx-lm":
        "Cleanest MIT Python runtime for Apple Silicon Macs using unified memory via Metal, with mlx_lm.server for local serving and LoRA support.",
    },
  },

  browserbase: {
    whySwitch:
      "Browserbase is closed-source SaaS with no self-host path, meters costs across both browser-hours and proxy bandwidth (media-heavy pages add up fast), and supplies raw cloud browser infrastructure rather than an autonomous agent loop. Teams switch for free local MCP/SDK automation, full Firecracker OS sandboxes, or turnkey vision workflows.",
    picks: [
      {
        slug: "playwright-mcp",
        bestFor: "Free Apache-2.0 local browser MCP via accessibility-tree snapshots",
        note: "Microsoft's server drives local or Docker Chromium, Firefox, and WebKit for coding agents with zero cloud browser-hour billing.",
      },
      {
        slug: "stagehand",
        bestFor: "Free local MIT SDK before paying for cloud browser hosting",
        note: "Browserbase's own open-source SDK (`act()`, `extract()`, `observe()`) runs free on local Chromium in TS, Python, or Go until you actually need cloud scale.",
      },
      {
        slug: "e2b",
        bestFor: "Open-source Firecracker Linux microVMs + full GUI Desktop Sandboxes",
        note: "Apache-2.0 self-hostable sandboxes for agents that need untrusted code execution, OS access, live forking, and desktop apps beyond a browser.",
      },
      {
        slug: "skyvern",
        bestFor: "Full vision + LLM workflow automation with no-code UI & 2FA handling",
        note: "Replaces DIY browser scripting with an AGPL-3.0 self-hostable (or cloud) autonomous RPA platform resilient to site redesigns.",
      },
    ],
    notes: {
      "playwright-mcp":
        "Best zero-cost replacement for dev, QA, and coding-agent browsing when you don't need cloud proxies or anti-bot stealth.",
      stagehand:
        "Run Stagehand locally first to avoid Browserbase hosting bills during development, then connect Browserbase only if concurrency demands it.",
      e2b: "Choose E2B when your agent needs a full Linux VM, terminal, code execution, or GUI desktop rather than CDP browser sessions alone.",
      skyvern:
        "Higher-level alternative when you want built-in vision navigation, stored logins/2FA, and workflow UI instead of writing CDP scripts.",
      "browser-use":
        "MIT Python agent framework (v1.0 REPL over CDP) that handles autonomous step planning locally or on its own usage-based cloud.",
      "chrome-devtools-mcp":
        "Google's free local MCP server for deep Chrome performance traces, Lighthouse, and network debugging rather than cloud fleet execution.",
      tinyfish:
        "Pairs remote Chromium over CDP with built-in web search, page fetching, and a goal-driven browser agent under one key and hosted MCP server.",
    },
  },

  skyvern: {
    whySwitch:
      "Skyvern's vision-first LLM loops are slower and costlier per action than deterministic DOM scripts on stable sites, its Cloud has no permanent free tier (14-day card trial), and self-hosting falls under AGPL-3.0 copyleft. Teams switch for permissive MIT code SDKs, faster hybrid scripting, managed raw browsers, or lightweight local MCP.",
    picks: [
      {
        slug: "stagehand",
        bestFor: "Fast hybrid Playwright code + targeted AI steps under MIT",
        note: "Uses deterministic code where markup is stable and reserves `act()`/`extract()`/`observe()` for brittle steps across TS, Python, and Go.",
      },
      {
        slug: "browser-use",
        bestFor: "MIT Python autonomous browser agent without AGPL or RPA UI",
        note: "Code-first v1.0 Python agent framework over raw CDP for developers embedding autonomous browsing directly in Python apps.",
      },
      {
        slug: "playwright-mcp",
        bestFor: "Free Apache-2.0 accessibility-tree browser control for coding agents",
        note: "Skips vision-model costs entirely when driving local or trusted web apps from an MCP coding agent.",
      },
      {
        slug: "browserbase",
        bestFor: "Managed cloud browser infrastructure for your own scripts",
        note: "Supplies scalable CDP browsers, proxies, stealth, and replays with a free tier when you prefer owning the automation code.",
      },
    ],
    notes: {
      stagehand:
        "Biggest speed and cost win over Skyvern on repeatable workflows where most steps can stay deterministic Playwright code.",
      "browser-use":
        "Best move when Skyvern's AGPL-3.0 copyleft or workflow-builder overhead gets in the way of a pure MIT Python agent.",
      "playwright-mcp":
        "Lighter, free Apache-2.0 option for developer and QA browsing without paying per vision action.",
      browserbase:
        "Choose Browserbase when you want raw managed Chromium infrastructure with a free starter tier to run Playwright, Puppeteer, or Stagehand.",
      "claude-for-chrome":
        "Zero-setup Chrome extension (included on paid Claude plans) for interactive personal browsing inside your already-logged-in tabs.",
    },
  },

  "augment-code": {
    whySwitch:
      "Augment Code has no free tier, adds a 40% service markup over public model API rates on self-serve plans, closed off BYOK/local models, and retired inline completions and Next Edit for self-serve users in March 2026 (keeping them Enterprise-only). Teams switch for free tiers, unlimited inline completions, or transparent pricing.",
    picks: [
      {
        slug: "github-copilot",
        bestFor: "Widest IDE support + unlimited inline completions on paid plans",
        note: "Restores a Free tier, inline completions across VS Code, JetBrains, Visual Studio, Xcode, and Neovim, plus Copilot Fusion and CLI.",
      },
      {
        slug: "cursor",
        bestFor: "Full AI-first VS Code IDE with Tab completions & Agents Window",
        note: "Combines fast Tab completions, inline edits, parallel agents, and cloud agents for developers willing to switch editors.",
      },
      {
        slug: "windsurf",
        bestFor: "AI IDE with free unlimited Tab completions and Agent Command Center",
        note: "Now rebranded as Devin Desktop (formerly Windsurf), offering free unlimited inline edits/Tab alongside Devin Local and ACP agents.",
      },
      {
        slug: "cody",
        bestFor: "Enterprise multi-repo code-graph search on Sourcegraph",
        note: "Worth comparing only for Sourcegraph Enterprise orgs (Free and Pro were discontinued in July 2025; solo users are pointed to Amp).",
      },
    ],
    notes: {
      "github-copilot":
        "Easiest switch if Augment's self-serve autocomplete removal or 40% API markup broke your workflow while staying in stock IDEs.",
      cursor:
        "Stronger full-editor experience if you want tight Tab completions and parallel agents inside a dedicated VS Code fork.",
      windsurf:
        "Devin Desktop (formerly Windsurf) keeps free unlimited Tab completions and inline edits — note its JetBrains plugin is in maintenance mode.",
      cody: "Strictly an Enterprise-contract alternative for organizations already running Sourcegraph's multi-repo code graph.",
      continue:
        "Acquired by Cursor and frozen read-only after v2.0.0 (June 2026) — do not adopt Continue for new team deployments.",
    },
  },

  aider: {
    whySwitch:
      "Aider stays intentionally focused on human-in-the-loop terminal pair programming with manual context management (`/add`/`/drop`), no OS sandbox, no native MCP/subagent/hooks ecosystem, and slowed tagged releases since February 2026. Developers switch for autonomous multi-step agents, MCP extensibility, built-in sandboxing, or IDE workflows.",
    picks: [
      {
        slug: "opencode",
        bestFor: "Actively maintained MIT terminal TUI across 200+ BYOK providers",
        note: "Closest open-source terminal successor to Aider's provider-agnostic ethos, adding parallel sessions, plugins, and desktop/mobile apps.",
      },
      {
        slug: "claude-code",
        bestFor: "Autonomous multi-surface agent with hooks, skills, subagents & MCP",
        note: "Handles codebase exploration, edits, and tests automatically without manual `/add` curation across terminal, IDE, desktop, and web.",
      },
      {
        slug: "codex-cli",
        bestFor: "Apache-2.0 terminal agent with built-in OS-level sandboxing",
        note: "Adds workspace-scoped sandboxes and approval policies Aider lacks, running on ChatGPT plans, OpenAI API keys, or local `--oss` models.",
      },
      {
        slug: "cline",
        bestFor: "Open-source Plan/Act agent inside VS Code, CLI, and desktop + MCP",
        note: "Moves from terminal-only diffs to visual IDE diffs, checkpoints, MCP marketplace, and CLI worktrees with BYOK or local models.",
      },
    ],
    notes: {
      opencode:
        "Top MIT drop-in for Aider users who want active maintenance, 200+ providers, and modern agent ergonomics without vendor lock-in.",
      "claude-code":
        "Major autonomy jump over Aider if you are ready for paid Anthropic billing in exchange for hooks, skills, subagents, and auto-context.",
      "codex-cli":
        "Choose Codex CLI over Aider when OS-level command sandboxing and active OpenAI-maintained releases matter.",
      cline:
        "Best move if you want Apache-2.0 BYOK control with visual VS Code diffs, checkpoints, and MCP tools (note JetBrains plugin is Enterprise-only).",
      crush:
        "Charm's polished multi-platform TUI coding agent with mid-session model switching, LSP context, and OAuth MCP (FSL-1.1-MIT).",
      goose:
        "Apache-2.0 Rust CLI and desktop agent with 70+ MCP extensions when you want broader workflow automation beyond Git code edits.",
      "qwen-code":
        "Apache-2.0 multi-protocol CLI supporting OpenAI/Anthropic/Gemini/Qwen APIs and local Ollama with subagents, hooks, and MCP.",
      "swe-agent":
        "Research-oriented MIT issue-to-patch CLI (maintainers now recommend simpler `mini-swe-agent`) for scripted GitHub issue automation.",
      "gemini-cli":
        "Only for paid Gemini Code Assist or Gemini API setups (free tier ended June 2026; individuals are steered to Antigravity CLI).",
      continue:
        "Acquired by Cursor and frozen read-only after v2.0.0 (June 2026) — avoid adopting Continue for active projects.",
    },
  },

  cline: {
    whySwitch:
      "Cline's agent loops resend conversation context on every step (so BYOK frontier-model bills can climb faster than flat subscriptions), its JetBrains plugin is closed-source and gated to Enterprise, ClinePass excludes Claude/GPT/Gemini, and it lacks built-in inline Tab autocomplete. Developers switch for MIT multi-agent JetBrains access, flat-rate subscriptions, or full AI IDEs.",
    picks: [
      {
        slug: "kilo-code",
        bestFor: "MIT multi-agent extension in VS Code, JetBrains & CLI without Enterprise gate",
        note: "Rebuilt on OpenCode in v7 with Code/Plan/Ask/Debug agents, parallel Agent Manager, inline autocomplete, and open JetBrains support.",
      },
      {
        slug: "claude-code",
        bestFor: "Predictable flat-rate Claude subscriptions + deep native hooks & skills",
        note: "Eliminates per-step BYOK token anxiety for heavy Anthropic users while adding terminal, desktop, web, and IDE surfaces.",
      },
      {
        slug: "cursor",
        bestFor: "Full AI-first IDE with fast inline Tab completions & parallel agents",
        note: "Goes beyond a VS Code sidebar with integrated Tab autocomplete, Agents Window, and cloud VMs.",
      },
      {
        slug: "aider",
        bestFor: "Lower-token terminal pair programming with tight manual context",
        note: "Apache-2.0 CLI that avoids runaway context resends via explicit `/add`/`/drop` file lists (note slowed release cadence since Feb 2026).",
      },
    ],
    notes: {
      "kilo-code":
        "Closest open-source peer — MIT licensed with specialized agents, inline autocomplete, and JetBrains access without Enterprise pricing.",
      "claude-code":
        "Best switch when BYOK API bills in Cline exceed a flat Claude Pro/Max/Ultra subscription and you primarily use Claude.",
      cursor:
        "Choose Cursor when you want first-class inline Tab autocomplete and a native multi-agent editor instead of an extension sidebar.",
      aider:
        "Lighter terminal workflow with lower token churn if you prefer manual file control and automatic per-edit Git commits.",
      continue:
        "Acquired by Cursor and frozen read-only after v2.0.0 (June 2026) — no longer a safe active replacement for Cline.",
      "roo-code":
        "Deprecated and shut down on May 15, 2026 (repository archived at v3.54.0); Roo Code's own README directs users to Cline or community fork ZooCode.",
    },
  },

  coderabbit: {
    whySwitch:
      "CodeRabbit offers no permanent free tier for private repos, bills per PR-creator seat (which scales linearly even for occasional contributors), locks self-hosting to Enterprise, and puts multi-repo analysis and merge blocking in higher tiers with usage add-ons. Teams switch for seat-free credit billing, deep cross-file dependency graphs, or bundled Copilot PR reviews.",
    picks: [
      {
        slug: "greptile",
        bestFor: "No per-seat fees + full-repo dependency-graph PR reviews",
        note: "Builds a whole-codebase dependency graph to catch cross-file contract breaks and bills purely per shared review credit on Pro (plus a Free 1-dev Starter).",
      },
      {
        slug: "github-copilot",
        bestFor: "Consolidating PR review into your existing GitHub Copilot plan",
        note: "Eliminates a separate review vendor when teams already pay for Copilot completions, agent mode, and CLI across GitHub.",
      },
      {
        slug: "qodo",
        bestFor: "Pooled workspace credits across GitHub, GitLab, Bitbucket & Azure DevOps",
        note: "Multi-agent PR review and rules engine without per-seat pricing (note Qodo retired its IDE plugin in Oct 2026 and has no permanent free tier).",
      },
    ],
    notes: {
      greptile:
        "Strongest direct swap for teams with many infrequent PR authors who resent per-seat fees and want deep cross-file caller checks.",
      "github-copilot":
        "Most cost-effective move if you already hold Copilot seats and want native GitHub PR review without another vendor contract.",
      qodo: "Worth evaluating for multi-git-host enterprises wanting pooled workspace credits — note there is only a 14-day trial and no IDE plugin anymore.",
    },
  },

  devin: {
    whySwitch:
      "Devin is proprietary and cloud-VM-first (self-hosted Outposts require Enterprise), and loosely scoped tickets can burn through quotas and prepaid credits quickly. Teams switch for MIT open-source self-hosting, local BYOK execution, tighter interactive terminal/IDE steering, or free-tier async GitHub PR agents.",
    picks: [
      {
        slug: "openhands",
        bestFor: "MIT open-source, model-agnostic, self-hostable Devin equivalent",
        note: "Runs locally, in Docker, or on your own servers (plus a free single-user cloud) and even orchestrates Claude Code, Codex, or Gemini CLI.",
      },
      {
        slug: "claude-code",
        bestFor: "Hands-on interactive steering across terminal, IDE, desktop, and web",
        note: "Better fit when you want tight human-in-the-loop control, hooks, skills, and subagents instead of fire-and-forget cloud VMs.",
      },
      {
        slug: "factory",
        bestFor: "Enterprise Droids bridging CLI, IDE, web, Jira, and Slack",
        note: "Meets engineers inside existing terminals and IDEs while pulling organizational ticket and Slack context across repos.",
      },
      {
        slug: "jules",
        bestFor: "Lightweight async GitHub PR agent with a generous free daily quota",
        note: "Google Labs cloud PR agent with an upfront plan-approval step before coding (note Jules remains labeled experimental).",
      },
    ],
    notes: {
      openhands:
        "Clear default if you want Devin's autonomous architecture under an MIT license with full self-hosting and BYOK model freedom.",
      "claude-code":
        "Choose Claude Code when interactive iteration beats delegating vague tickets to a remote cloud VM.",
      factory:
        "Strong commercial rival for teams wanting Droids across CLI, IDE, and web integrated with GitHub, Jira, and Slack (no free tier).",
      jules:
        "Easiest zero-cost async PR trial on GitHub repos, though Google still marks it experimental.",
      amp: "Interactive multi-surface coding agent (CLI, web, Mac, iOS) with subagents, Oracle reasoning, and shareable threads plus a free Hobby BYOK tier.",
      goose:
        "Apache-2.0 local Rust CLI and desktop agent with 70+ MCP extensions when you want zero cloud VM costs.",
      "swe-agent":
        "Minimal MIT issue-to-patch CLI (maintainers now point to `mini-swe-agent`) with container sandboxes and strict per-issue cost caps.",
      "replit-agent":
        "Better suited to greenfield full-stack app building inside Replit's hosted IDE than maintaining existing repos (free Starter tier ended Nov 2026).",
    },
  },

  v0: {
    whySwitch:
      "v0 is tightly coupled to Next.js, React, Tailwind, shadcn/ui, and Vercel, gives new Free signups only one-time non-renewing credits (capped at 7 messages/day), and gates default training opt-out to Business. Builders switch for full-stack apps with built-in backends/auth, recurring free credits, non-Next.js stacks, or Figma/design-system workflows.",
    picks: [
      {
        slug: "lovable",
        bestFor: "Full-stack React/Vite apps with built-in DB, Stripe & two-way Git sync",
        note: "Adds Lovable Cloud (or external Supabase), recurring daily/monthly free credits, and full GitHub/GitLab/Bitbucket sync with no per-seat fees.",
      },
      {
        slug: "bolt",
        bestFor: "In-browser Node.js WebContainer across broader JS frameworks",
        note: "Executes code and fixes live runtime errors inside the browser without tying output exclusively to Next.js and Vercel.",
      },
      {
        slug: "figma-make",
        bestFor: "Code-backed prototypes living directly inside Figma Design files",
        note: "Uses Make kits (npm React design systems) right beside your Figma library for product design teams.",
      },
      {
        slug: "cursor",
        bestFor: "Scaling generated UI into real multi-file production codebases",
        note: "Once a prototype outgrows chat prompts, a full AI IDE gives you real architecture, tests, and multi-repo refactoring.",
      },
    ],
    notes: {
      lovable:
        "Best upgrade from v0 when you need working auth, database, payments, and recurring free credits instead of frontend-only Next.js scaffolds.",
      bolt: "Choose Bolt when you want an interactive browser Node.js terminal and framework flexibility beyond Vercel's stack.",
      "figma-make":
        "Natural choice for design teams anchored in Figma (requires a paid Full seat to share and meters in AI credits).",
      cursor:
        "Move to Cursor as soon as UI generation turns into real engineering across backend APIs, state, and tests.",
      "claude-design":
        "Available on every Claude plan including Free for design-system prototypes, slide decks, and landing pages exported to HTML, PDF, PPTX, or Canva.",
      "replit-agent":
        "Full polyglot cloud/desktop IDE with bundled DB, auth, and hosting — note Replit retired its free Starter tier in Nov 2026.",
      relume:
        "Designer-maintained sitemap → wireframe → Figma/Webflow/React marketing site workflow rather than free-form LLM code generation.",
      stitch:
        "Google Labs Gemini canvas for rapid multi-screen design concepts exporting to Figma, Antigravity, and Netlify.",
    },
  },

  qdrant: {
    whySwitch:
      "Qdrant uses provisioned cluster sizing rather than true serverless (Qdrant Serverless remains waitlisted), leaves its Free Cloud tier single-node without replication, and omits built-in embedding generation when self-hosted. Teams switch for zero-ops serverless, existing-Postgres simplicity, embedded object-storage economics, or massive disaggregated clusters.",
    picks: [
      {
        slug: "pgvector",
        bestFor: "Staying inside your existing Postgres with SQL joins & ACID transactions",
        note: "Avoids operating a separate vector database altogether until selective post-filtering or >2,000-dim scale forces a dedicated engine.",
      },
      {
        slug: "pinecone",
        bestFor: "True zero-ops managed serverless with built-in embeddings & reranking",
        note: "Removes cluster sizing completely with a perpetual free Starter tier (trade-off: closed-source, and Pinecone Local emulator reached EOL Oct 2026).",
      },
      {
        slug: "lancedb",
        bestFor: "Apache-2.0 embedded vector/hybrid search directly over S3/GCS/Azure",
        note: "Runs in-process with zero database server to manage while storing columnar indexes directly on local disk or object storage.",
      },
      {
        slug: "milvus",
        bestFor: "Massive distributed scale with disaggregated compute, GPU & DiskANN",
        note: "Apache-2.0 architecture scaling query, data, and index nodes independently when datasets outgrow single-architecture clusters.",
      },
    ],
    notes: {
      pgvector:
        "Simplest operational choice if your app already runs Postgres and vector counts are modest.",
      pinecone:
        "Choose Pinecone when you want fully hands-off serverless scaling and integrated embeddings rather than sizing Qdrant Cloud nodes.",
      lancedb:
        "Best open-source option to eliminate running a dedicated database server while keeping object-storage cost efficiency.",
      milvus:
        "Stronger fit for billion-scale deployments needing GPU indexing or disaggregated nodes (heavier ops footprint than Qdrant).",
      weaviate:
        "Adds built-in vectorizer modules and native BM25+vector fusion — note v1.40+ bundles commercial Enterprise code (`wl/`) alongside BSD-3-Clause CE.",
      turbopuffer:
        "Closed-source paid-only SaaS on object storage + NVMe cache cutting storage costs ~10x for huge multi-tenant cold corpora.",
      chroma:
        "Fastest Apache-2.0 embedded starter for Python/JS prototypes with a built-in default embedder (single-node RAM-bound HNSW).",
    },
  },

  crewai: {
    whySwitch:
      "CrewAI's role-playing crew metaphor trades away deterministic state control unless you drop into Flows, stays Python-only, enables anonymous telemetry by default, and jumps on CrewAI AMP straight from a 50-run/month free tier to sales-gated Enterprise. Teams switch for explicit state graphs, TypeScript/multi-language SDKs, or self-hosted production runtimes.",
    picks: [
      {
        slug: "langgraph",
        bestFor: "Explicit deterministic state graphs, durable checkpoints & HITL",
        note: "MIT runtime in Python and JavaScript giving you fine-grained branching, pause/resume interrupts, and full state control.",
      },
      {
        slug: "pydantic-ai",
        bestFor: "Type-safe Python agents with validated outputs & durable execution",
        note: "Replaces role/backstory ceremony with FastAPI-style dependency injection, Pydantic validation, MCP/AG-UI, and Temporal/DBOS durability.",
      },
      {
        slug: "mastra",
        bestFor: "TypeScript-native agents, graph workflows, RAG, and memory",
        note: "Apache-2.0 core framework built from scratch for JS/TS engineering teams that don't want a Python agent stack.",
      },
      {
        slug: "agno",
        bestFor: "Apache-2.0 Python agents + open-source AgentOS server without run caps",
        note: "Bundles Agents, Teams, Workflows, API server, MCP server, scheduling, and tracing in your own infra with no 50-run hosted cap.",
      },
    ],
    notes: {
      langgraph:
        "Default upgrade when CrewAI's role-playing loops behave unpredictably in production and you need explicit checkpointed state machines.",
      "pydantic-ai":
        "Cleaner, strictly typed Python engineering experience with native Pydantic validation and durable execution integrations.",
      mastra:
        "Top choice when CrewAI's Python-only constraint clashes with a TypeScript product codebase.",
      agno: "Replaces both CrewAI's SDK and AMP runtime limits with an open-source Apache-2.0 AgentOS server you deploy anywhere.",
      "google-adk":
        "Apache-2.0 ADK 2.0 spans Python, Java, Go, Kotlin, and TypeScript with multi-model support and native Cloud Run/GKE deployment.",
      "claude-agent-sdk":
        "Embeds Claude Code's production file, shell, hook, and subagent harness directly in Python or TypeScript apps billed at Claude API rates.",
      "openai-agents-sdk":
        "Minimal MIT handoff and guardrails loop tightly wired to OpenAI's Responses API and realtime voice (non-OpenAI adapters are beta).",
      langchain:
        "Standard `create_agent` loop on LangGraph with middleware and broad integrations in Python and JS for simpler single-agent stacks.",
      autogen:
        "Microsoft archived `microsoft/autogen` (no security/bug fixes) and directs new builds to Microsoft Agent Framework — avoid starting greenfield projects on AutoGen.",
    },
  },

  langsmith: {
    whySwitch:
      "LangSmith is closed-source (self-hosting and VPC deployment require annual Enterprise contracts), charges per seat on Plus even at low trace volume, and defaults to 14-day base-trace retention. Teams switch for OSI open-source self-hosting, unlimited-seat usage billing, eval-first CI workflows, or OpenTelemetry-native tracing.",
    picks: [
      {
        slug: "langfuse",
        bestFor: "MIT open-source tracing, evals, and prompt management with unlimited seats",
        note: "Now backed by ClickHouse, offering free self-hosting (Postgres + ClickHouse + Redis) and usage-based Cloud plans without per-seat fees.",
      },
      {
        slug: "opik",
        bestFor: "100% Apache-2.0 observability & evals with no gated commercial `ee/` tier",
        note: "Comet's fully open-source platform matches its hosted cloud (which includes a generous 10-member, 60-day Free tier) plus test suites and an agent optimizer.",
      },
      {
        slug: "braintrust",
        bestFor: "Eval-first commercial platform with unlimited seats & CI experiments",
        note: "Drops LangSmith's per-seat Plus tax in favor of platform + usage pricing, strong Autoevals, prompt playground, and its Loop trace investigator.",
      },
      {
        slug: "arize-phoenix",
        bestFor: "One-command local OpenTelemetry/OpenInference tracing with zero seat fees",
        note: "Source-available (Elastic License 2.0) local/self-hosted tracing and evals with no feature gates or cloud account required.",
      },
    ],
    notes: {
      langfuse:
        "Most direct open-source rival to LangSmith — eliminates per-seat fees on Cloud and unlocks MIT self-hosting without an Enterprise contract.",
      opik: "Best choice if you want full OSI Apache-2.0 parity with zero commercial `ee/` exclusions and 60-day free cloud retention.",
      braintrust:
        "Choose Braintrust when systematic offline/CI evaluation and unlimited team seats matter more than open-source self-hosting.",
      "arize-phoenix":
        "Fastest local OTel tracing setup with zero SaaS lock-in (note ELv2 is source-available, not OSI open source).",
      weave:
        "Apache-2.0 OTel tracing and scorers for teams already in W&B/CoreWeave — note CoreWeave docs name Agent Lens as its successor.",
      helicone:
        "Known for one-line proxy logging, but Mintlify placed it in maintenance mode in March 2026 and its ownership/roadmap under Experiential Labs remains unsettled (stale Docker images).",
    },
  },

  promptfoo: {
    whySwitch:
      "promptfoo is a YAML-first Node.js CLI (requiring Node 22.22+) rather than a native Python unit-testing library, gates team dashboards behind paid Enterprise, and joined OpenAI in March 2026 — which some teams weigh when benchmarking OpenAI against rivals. Teams switch for pytest-native Python suites or specialized RAG retrieval diagnostics.",
    picks: [
      {
        slug: "deepeval",
        bestFor: "Apache-2.0 pytest-style Python evals covering RAG, agents, chat & voice",
        note: "Lets Python engineers write `LLMTestCase` assertions (`deepeval test run`) with G-Eval, agent/MCP metrics, and zero YAML or account required.",
      },
      {
        slug: "ragas",
        bestFor: "Dedicated Apache-2.0 Python diagnostics separating retrieval vs generation",
        note: "Pinpoints whether RAG failures come from context recall/precision or faithfulness, with reference-free scoring and synthetic dataset generation.",
      },
    ],
    notes: {
      deepeval:
        "Best all-around swap for Python teams that prefer pytest code assertions and agent/voice metrics over YAML configs (Confident AI cloud is strictly optional).",
      ragas:
        "Pick Ragas when your primary job is diagnosing retrieval vs. generation failures in a Python RAG pipeline.",
    },
  },

  "roo-code": {
    whySwitch:
      "Roo Code is deprecated: the VS Code extension shut down on May 15, 2026, its GitHub repository is archived read-only at v3.54.0, and no security or model updates are coming. Existing Roo users need a maintained drop-in replacement — either a multi-agent descendant with a migration guide, the upstream project Roo forked, or a modern AI IDE.",
    picks: [
      {
        slug: "kilo-code",
        bestFor: "Closest multi-agent fit for Roo users with a published migration guide",
        note: "MIT-licensed extension (rebuilt on OpenCode in v7) with Code/Plan/Ask/Debug agents, parallel Agent Manager, and a file-by-file Roo migration guide.",
      },
      {
        slug: "cline",
        bestFor: "The actively maintained upstream Apache-2.0 project Roo forked from",
        note: "Named directly in Roo Code's archived README, offering Plan/Act modes, checkpoints, MCP marketplace, CLI, desktop app, and SDK.",
      },
      {
        slug: "cursor",
        bestFor: "Moving off extensions entirely to a full AI-first VS Code IDE",
        note: "Combines inline Tab completions, parallel Agents Window, and cloud agents if you don't need an open-source BYOK extension.",
      },
    ],
    notes: {
      "kilo-code":
        "Smoothest exit from Roo Code — maps `.roorules`, custom modes, and MCP configs directly (note v7 was rebuilt on OpenCode, not the archived legacy fork).",
      cline:
        "Default open-source alternative if you prefer Apache-2.0 governance, wide adoption, and CLI/desktop surfaces over multi-mode presets.",
      cursor:
        "Best commercial move if Roo's shutdown is your cue to adopt an all-in-one AI editor with Tab autocomplete and cloud agents.",
      continue:
        "Do not migrate from Roo Code to Continue: Cursor acquired Continue and froze the repo read-only after v2.0.0 (June 2026).",
    },
  },

  gitmcp: {
    whySwitch:
      "GitMCP only indexes public GitHub repositories and Pages sites (no private repos), offers no documented version pinning for library docs, and its repository has been quiet since May 2026 with occasional tool-name drift against the README. Teams switch for version-pinned library docs, private-repo indexing, or authenticated GitHub write access.",
    picks: [
      {
        slug: "context7",
        bestFor: "Version-specific library documentation and private-repo Pro indexing",
        note: "Two-tool hosted MCP (`resolve-library-id`, `query-docs`) returning current, version-pinned docs across thousands of libraries — plus private repos on Pro.",
      },
      {
        slug: "deepwiki-mcp",
        bestFor: "Pre-built architectural wikis and natural-language Q&A on public repos",
        note: "Keyless hosted MCP (`mcp.deepwiki.com/mcp`) in just 256 schema tokens for structured repo architecture synthesis rather than raw file search.",
      },
      {
        slug: "ref-tools",
        bestFor: "Ultra-light token footprint with private GitHub repos and PDFs",
        note: "Trimmed ~5k-token docs slices in 172 schema tokens across public docs, private repos, and uploaded PDFs (credit-billed; requires an API key).",
      },
      {
        slug: "github-mcp-server",
        bestFor: "Full authenticated repository, PR, issue, and Actions access",
        note: "GitHub's official MIT server handles private repos, diffs, issues, and read-only or Lockdown-scoped workflows beyond documentation lookup.",
      },
    ],
    notes: {
      context7:
        "Default upgrade when your coding agent needs exact library version docs rather than whatever sits on a repo's default branch.",
      "deepwiki-mcp":
        "Better fit when onboarding to an unfamiliar public codebase where a synthesized architecture wiki beats grep-style code search.",
      "ref-tools":
        "Choose Ref Context when private repository docs or PDFs are mandatory and minimizing MCP schema token overhead matters.",
      "github-mcp-server":
        "Required once your workflow crosses from reading public docs into private repositories, PR reviews, or issue triage.",
    },
  },

  "ref-tools": {
    whySwitch:
      "Ref Context has no anonymous mode (every client needs an API key), its Free plan is capped at 200 one-time credits that do not reset monthly, and ongoing use jumps to $50/month Pro. Teams switch for free public-library docs, zero-auth repo Q&A, or clean Markdown fetching of arbitrary web pages.",
    picks: [
      {
        slug: "context7",
        bestFor: "Broadest version-pinned library docs catalog with a generous free tier",
        note: "Most-adopted docs MCP (~66k stars) covering major frameworks and SDKs out of the box without burning per-call paid credits on public docs.",
      },
      {
        slug: "gitmcp",
        bestFor: "Zero-auth, free Apache-2.0 access to any public GitHub repo's docs",
        note: "Point any client at `gitmcp.io/{owner}/{repo}` with no signup or API key — reads `llms.txt`, docs, and READMEs directly.",
      },
      {
        slug: "jina-reader",
        bestFor: "Turning any public URL or PDF into clean Markdown on demand",
        note: "Apache-2.0 reader with 10M free tokens and hosted `mcp.jina.ai` when you already know the target URL and do not need a managed docs index.",
      },
    ],
    notes: {
      context7:
        "Clear default for public framework and library docs — note Context7 uses 1,138 schema tokens versus Ref's 172, so check `/context` on tight budgets.",
      gitmcp:
        "Best zero-cost replacement when you only query public GitHub repositories and want zero key management.",
      "jina-reader":
        "Better fit for fetching arbitrary web docs or PDFs by URL without maintaining a Ref workspace or paying $50/mo.",
    },
  },

  "github-mcp-server": {
    whySwitch:
      "GitHub MCP Server exposes 25 toolsets that quickly inflate prompt token budgets unless manually trimmed via `X-MCP-Toolsets`, requires OAuth or a PAT even for public-repo lookups, and only covers GitHub — not issue trackers, docs wikis, error monitoring, or infrastructure outside GitHub.",
    picks: [
      {
        slug: "linear-mcp",
        bestFor: "Product and engineering teams tracking issues in Linear instead of GitHub",
        note: "Hosted OAuth 2.1 server (`mcp.linear.app/mcp`) with a strict `/readonly` mode and team-scoped permissions at sign-in.",
      },
      {
        slug: "atlassian-mcp",
        bestFor: "Enterprise teams running Jira, Confluence, and Bitbucket Cloud",
        note: "Single hosted v2 endpoint (`mcp.atlassian.com/v2/mcp`) with on-demand tool discovery across Jira, Confluence, JSM, Bitbucket, and Loom.",
      },
      {
        slug: "deepwiki-mcp",
        bestFor: "Zero-auth read-only architecture Q&A on public GitHub repos",
        note: "Skip PATs and large schemas completely: 3 keyless tools in 256 schema tokens for exploring public repositories.",
      },
      {
        slug: "gitmcp",
        bestFor: "Keyless `llms.txt` and code search on any public GitHub repo",
        note: "Apache-2.0 hosted endpoint (`gitmcp.io/{owner}/{repo}`) that drops straight into a project with zero credentials.",
      },
    ],
    notes: {
      "linear-mcp":
        "Replace GitHub Issues tools with Linear MCP when sprint planning and issue context live in Linear.",
      "atlassian-mcp":
        "Standard choice for organizations anchored on Jira, Confluence, and Bitbucket Cloud rather than GitHub Issues.",
      "deepwiki-mcp":
        "Much lighter and keyless when you only need to understand a third-party public GitHub repository.",
      gitmcp:
        "Zero-auth alternative for public-repo documentation and code search without mounting GitHub's full toolset.",
    },
  },

  "atlassian-mcp": {
    whySwitch:
      "Atlassian MCP Server is closed source, hosted-only for Atlassian Cloud, meters data and Teamwork Graph calls against Rovo credits under unpublished rate limits, and ties agent workflows to Jira/Confluence administration. Teams switch when their specs or issues live in Linear, Notion, or GitHub.",
    picks: [
      {
        slug: "linear-mcp",
        bestFor: "Fast, uncluttered issue and project tracking without Rovo credit meters",
        note: "Free hosted OAuth 2.1 server with team scoping at sign-in and a dedicated `/mcp/readonly` endpoint for safe triage.",
      },
      {
        slug: "notion-mcp",
        bestFor: "Wiki-first teams replacing Confluence PRDs and spec databases",
        note: "Markdown-optimized hosted MCP with database SQL queries, reviewable suggested edits, and page version rollback.",
      },
      {
        slug: "github-mcp-server",
        bestFor: "Code-native teams keeping issues, PRs, and CI next to the repository",
        note: "Open-source MIT server with 25 selectable toolsets, `/readonly`, and `--lockdown-mode` for untrusted public issues.",
      },
    ],
    notes: {
      "github-mcp-server":
        "Best fit when your engineering loop already centers on GitHub repositories, Issues, and Actions instead of Bitbucket and Jira.",
      "linear-mcp":
        "Lighter, faster issue-tracker MCP with predictable workspace access and zero Rovo credit metering.",
      "notion-mcp":
        "Strongest replacement for Confluence knowledge bases when specs and project tables live in Notion.",
    },
  },

  "linear-mcp": {
    whySwitch:
      "Linear MCP is hosted-only (no self-hosted option), binds one workspace per auth context, enables write access by default unless you switch to `/mcp/readonly`, and only reaches Linear. Teams switch or pair it when issues, docs, errors, or discussions live in GitHub, Jira, Notion, Sentry, or Slack.",
    picks: [
      {
        slug: "github-mcp-server",
        bestFor: "Keeping issue tracking, PRs, and code reviews in one GitHub loop",
        note: "Official MIT server with selective toolsets, `/readonly`, and Docker self-hosting alongside the hosted endpoint.",
      },
      {
        slug: "atlassian-mcp",
        bestFor: "Larger orgs standardized on Jira, Confluence, and JSM",
        note: "Unifies Jira tickets, Confluence specs, Bitbucket, and Loom behind one OAuth 2.1 endpoint with on-demand tool discovery.",
      },
      {
        slug: "notion-mcp",
        bestFor: "Teams managing roadmaps, PRDs, and tasks inside Notion databases",
        note: "Adds SQL database queries, Markdown reads, and suggested-edit proposals rather than ticket-only fields.",
      },
    ],
    notes: {
      "github-mcp-server":
        "Cleanest consolidation if your team already tracks bugs and milestones in GitHub Issues alongside PRs.",
      "notion-mcp":
        "Choose Notion MCP when specs, meeting notes, and sprint trackers live together in Notion.",
      "atlassian-mcp":
        "Direct hosted counterpart for enterprises standardized on Jira Cloud and Confluence.",
    },
  },

  "sentry-mcp": {
    whySwitch:
      "Sentry MCP is source-available (FSL-1.1, not OSI open source), drops Seer root-cause analysis on self-hosted Sentry without your own LLM key, and fronts Sentry's application error telemetry. AgentsCamp does not yet profile competing APM MCP servers (such as Datadog, Grafana, or Honeycomb); below are the closest observability MCPs in our catalog, all focused on LLM/agent traces rather than traditional application stack traces.",
    picks: [
      {
        slug: "arize-phoenix",
        bestFor: "Self-hosted OpenTelemetry LLM and agent trace MCP",
        note: "Exposes remote /mcp on every Phoenix instance for querying OpenInference spans, datasets, and failed agent runs.",
      },
      {
        slug: "opik",
        bestFor: "Apache-2.0 LLM observability, evals, and cost tracking over MCP",
        note: "Inspects failed LLM traces and evaluation scores via hosted or self-hosted MCP (`uvx opik mcp configure`).",
      },
      {
        slug: "braintrust",
        bestFor: "Hosted trace logs, experiments, and automated RCA",
        note: "Official MCP server connecting coding agents to Braintrust trace logs, experiment diffs, and AI-assisted Loop triage.",
      },
    ],
    notes: {
      "arize-phoenix":
        "Closest open-source peer when the failures you are debugging happen inside LLM spans and tool calls rather than web-app stack traces.",
      opik: "Apache-2.0 option (unlike Sentry's FSL-1.1) for tracing failed LLM calls, running evaluators, and checking agent token spend.",
      braintrust:
        "Hosted alternative when tracing LLM/agent quality regressions and experiment diffs matters more than traditional APM exceptions.",
    },
  },

  composio: {
    whySwitch:
      "Composio Cloud holds custody of OAuth tokens by default, gates VPC/Helm self-hosting behind Enterprise contracts, keeps Composio Connect and its gateway closed source, and marks its Windows CLI experimental. Teams switch for local container isolation under their own secrets, unified LLM+MCP enterprise governance, or no-code automation.",
    picks: [
      {
        slug: "docker-mcp-toolkit",
        bestFor: "Running 300+ catalog MCP servers locally inside isolated containers",
        note: "MIT Docker MCP Gateway isolates each server in a 1-CPU/2-GB container with local secret custody, profiles, and per-tool allowlists.",
      },
      {
        slug: "portkey",
        bestFor: "Unified enterprise LLM + MCP gateway with guardrails and observability",
        note: "MIT-core gateway (now Palo Alto Networks Prisma AIRS AI Gateway) combining provider routing, caching, fallbacks, and MCP governance.",
      },
      {
        slug: "zapier-agents",
        bestFor: "Non-technical teams building no-code automations across Zapier's catalog",
        note: "Replaces SDK/MCP wiring with point-and-click agent triggers and actions over Zapier's 7,000+ app connectors.",
      },
    ],
    notes: {
      "docker-mcp-toolkit":
        "Strongest choice when you want credentials and execution to stay on your own developer workstation or Docker host instead of a cloud broker.",
      portkey:
        "Better fit for platform teams consolidating LLM API routing, fallbacks, guardrails, and MCP governance in one enterprise proxy.",
      "zapier-agents":
        "Pick Zapier Agents when operations or business users want no-code SaaS workflows without writing agent SDK code.",
    },
  },

  "docker-mcp-toolkit": {
    whySwitch:
      "Docker MCP Toolkit remains beta/prerelease software with shifting commands, ties larger commercial teams to paid Docker Desktop licenses ($9–$24/user/month), and runs servers locally rather than brokering multi-tenant per-user SaaS OAuth for end-user agent products. Teams switch for managed cloud OAuth or enterprise API gateways.",
    picks: [
      {
        slug: "composio",
        bestFor: "Hosted per-user OAuth across 1,000+ SaaS apps in a single MCP endpoint",
        note: "Composio Connect exposes 7 meta-tools with on-demand browser OAuth, MIT SDKs, and team SAML/SCIM gateways without local Docker.",
      },
      {
        slug: "portkey",
        bestFor: "Centralized enterprise AI + MCP gateway with routing and compliance",
        note: "Combines LLM model routing, caching, guardrails, and MCP server governance under Palo Alto Networks Prisma AIRS.",
      },
      {
        slug: "litellm",
        bestFor: "Self-hosted MIT proxy with virtual keys and spend budgets",
        note: "Open-source Python gateway for routing models and centralizing API keys, fallbacks, and usage limits without Docker Desktop.",
      },
    ],
    notes: {
      composio:
        "Best swap when your agent product needs managed end-user SaaS OAuth tokens in the cloud rather than local developer containers.",
      portkey:
        "Right fit for platform/SRE teams managing production LLM + MCP traffic centrally rather than per-laptop Docker Desktop setups.",
      litellm:
        "Pick LiteLLM when you want an MIT self-hosted proxy for virtual keys, spend caps, and multi-provider routing on your own servers.",
    },
  },

  "gemini-cli": {
    whySwitch:
      "Google ended Gemini CLI's free personal and Google AI Pro/Ultra tiers on June 18, 2026 (requiring paid Gemini API, Vertex AI, or Gemini Code Assist Standard/Enterprise licenses), and its own README warns it is not optimized for Gemini 4. Developers are switching to Google's Antigravity replacement or multi-model terminal agents.",
    picks: [
      {
        slug: "antigravity",
        bestFor: "Google's official successor for individual Gemini developers",
        note: "Google's own transition path from Gemini CLI with current Gemini 4 support (note: closed source, unlike Gemini CLI's Apache-2.0 repo).",
      },
      {
        slug: "claude-code",
        bestFor: "Deepest agentic terminal coding loop, hooks, skills, and MCP ecosystem",
        note: "Anthropic's flagship CLI included in Claude Pro/Max/Ultra plans with mature subagents, worktrees, and broad third-party MCP support.",
      },
      {
        slug: "opencode",
        bestFor: "Open-source multi-provider terminal coding agent with BYOK freedom",
        note: "MIT-licensed TUI supporting 75+ model providers, local models, native ACP, and LSP integration without single-vendor lock-in.",
      },
      {
        slug: "qwen-code",
        bestFor: "Apache-2.0 Gemini CLI fork with generous free OAuth quota & multi-model BYOK",
        note: "Forked directly from Gemini CLI's architecture — familiar commands and UX, paired with Qwen models or any OpenAI-compatible key.",
      },
    ],
    notes: {
      antigravity:
        "Official Google replacement if you want to stay on current Gemini models — trade-off is moving from Apache-2.0 to closed source.",
      "claude-code":
        "Top commercial move for long-horizon refactoring, native skills/subagents, and predictable flat-rate Claude subscription billing.",
      "codex-cli":
        "Strongest Apache-2.0 Rust alternative if you want OpenAI GPT-6 models, OS-level sandboxing, and native `--oss` local model support.",
      opencode:
        "Best open-source multi-provider terminal swap if losing Gemini CLI's free tier made you avoid single-vendor CLIs altogether.",
      "qwen-code":
        "Lowest-friction drop-in migration because Qwen Code shares Gemini CLI's lineage while adding multi-provider flexibility.",
      aider:
        "Battle-tested Apache-2.0 git-native pair programmer when you want surgical, model-agnostic commits over autonomous agent loops.",
      goose:
        "Linux Foundation AAIF Apache-2.0 agent with both CLI and desktop app plus rich MCP extensions across any model provider.",
      crush:
        "Charm's polished Go multi-model terminal agent for developers who want a fast TUI with LSP and MCP support across providers.",
      warp: "Best choice if you want AI coding agents embedded inside a full GPU-accelerated terminal rather than a standalone CLI.",
    },
  },

  amp: {
    whySwitch:
      "Amp retired its IDE extensions and closed Amp Free to new users in February 2026, stays closed source with an explicit 'no backward compatibility' posture, and resets included Megawatt usage monthly without rollover. Developers switch for open-source CLIs, full AI IDEs, or flat-rate Claude/OpenAI subscriptions.",
    picks: [
      {
        slug: "claude-code",
        bestFor: "Mature terminal + IDE + web coding agent included with Claude plans",
        note: "Matches Amp's subagents, review workflows, and MCP depth while bundling usage into Claude Pro, Max, or Ultra subscriptions.",
      },
      {
        slug: "codex-cli",
        bestFor: "Apache-2.0 open-source CLI with strict sandbox & approval controls",
        note: "Rust-based OpenAI CLI with OS sandboxing, `codex exec` CI mode, and local `--oss` support under an open license.",
      },
      {
        slug: "cursor",
        bestFor: "Developers who miss Amp's retired IDE extensions and inline completions",
        note: "Full AI-first editor combining Tab autocomplete, parallel Agents Window, and cloud agents across frontier models.",
      },
      {
        slug: "devin",
        bestFor: "Fully autonomous cloud sessions with Slack/Linear/PR handoffs",
        note: "Purpose-built cloud engineering environment for delegating complete tickets end-to-end rather than interactive CLI sessions.",
      },
    ],
    notes: {
      "claude-code":
        "Closest daily-driver peer for CLI-first frontier coding with first-class subagents, hooks, and skills.",
      "codex-cli":
        "Best open-source alternative when Amp's closed-source license or breaking-change velocity is a blocker.",
      cursor:
        "Clear pick if you want editor-native inline diffs and Tab autocomplete that Amp dropped when retiring its IDE extensions.",
      devin:
        "Stronger fit for asynchronous ticket-to-PR cloud delegation when you want persistent remote VMs over local CLI loops.",
      factory:
        "Closest enterprise competitor combining multi-model Droids across CLI, IDE, and web with on-prem/air-gapped deployment options.",
      cody: "Sourcegraph's enterprise IDE assistant (Amp's former parent) if you need deep multi-repo enterprise search inside existing editors.",
      goose:
        "Open-source AAIF agent with BYOK freedom and both CLI and desktop interfaces.",
    },
  },

  jules: {
    whySwitch:
      "Google Labs' Jules remains labeled experimental, has had a quiet release cadence since March 2026, works only on GitHub repos with Gemini models, and requires a Google AI Pro or Ultra subscription for higher quotas with no standalone plan. Teams switch for production cloud agents or interactive local CLIs.",
    picks: [
      {
        slug: "devin",
        bestFor: "Production-grade asynchronous cloud engineering from Slack or Linear",
        note: "Dedicated cloud sandboxes, persistent repo knowledge, interactive takeover, and team plans beyond experimental task caps.",
      },
      {
        slug: "claude-code",
        bestFor: "Interactive terminal, IDE, and web coding with cloud tasks & CI",
        note: "Pairs deep local repo control with remote web/CI sessions, hooks, MCP, and Claude Opus/Sonnet/Fable models.",
      },
      {
        slug: "codex-cli",
        bestFor: "Combining local Apache-2.0 CLI work with OpenAI cloud Codex tasks",
        note: "Covers both sandboxed local edits and asynchronous GitHub PR tasks on GPT-6 models.",
      },
      {
        slug: "factory",
        bestFor: "Multi-model enterprise Droids across GitHub, GitLab, Jira, and Slack",
        note: "Supports Claude, GPT, and Gemini across cloud or local execution with SaaS, hybrid, and on-prem deployments.",
      },
    ],
    notes: {
      devin:
        "Most mature direct swap for delegating GitHub issues to an autonomous cloud VM that opens tested PRs.",
      factory:
        "Best enterprise upgrade when you need multi-model flexibility (not Gemini-only) plus GitLab, Jira, and PagerDuty integration.",
      antigravity:
        "Google's active mainstream agentic IDE/CLI if you want to stay inside Google's Gemini ecosystem with active development.",
      "claude-code":
        "Stronger everyday fit when you want tight interactive control alongside automated GitHub Actions PR fixes.",
      "codex-cli":
        "Clean swap for OpenAI/ChatGPT subscribers wanting both local CLI speed and cloud task delegation.",
      "github-copilot":
        "Simplest native GitHub upgrade for teams already licensed on Copilot wanting built-in Coding Agent PR workflows.",
    },
  },

  factory: {
    whySwitch:
      "Factory is closed source with no free tier (Pro $20/mo, Plus $100/mo, Max $200/mo; Teams $60/mo plus $40/seat/mo), which adds steep per-seat overhead for smaller teams. Developers switch for BYOK/free-tier flexibility, open-source CLIs, or native Claude/OpenAI subscriptions.",
    picks: [
      {
        slug: "claude-code",
        bestFor: "Deep agentic coding bundled directly into Claude subscriptions",
        note: "Eliminates a separate agent platform bill if your team already pays for Claude Pro, Max, Ultra, or Team.",
      },
      {
        slug: "amp",
        bestFor: "BYOK Hobby tier ($0) plus pay-as-you-go cloud orbs with no token markup",
        note: "Links existing model keys or subscriptions for free on Hobby, with subagents, Oracle reasoning, and shareable threads.",
      },
      {
        slug: "codex-cli",
        bestFor: "Open-source Apache-2.0 CLI + CI automation with zero platform lock-in",
        note: "Runs locally or headless in CI with OS sandboxing, GPT-6 models, and `--oss` open-weight fallback.",
      },
      {
        slug: "cursor",
        bestFor: "All-in-one AI IDE with Tab autocomplete and parallel cloud agents",
        note: "Better value if most of your team codes interactively inside an editor rather than orchestrating org-wide Droids.",
      },
    ],
    notes: {
      amp: "Closest CLI-and-orb competitor with a free BYOK Hobby plan and zero per-token platform markup.",
      devin:
        "Direct peer for autonomous cloud ticket-to-PR workflows with deep Slack and Linear integration.",
      "claude-code":
        "Default alternative for solo and engineering teams standardized on Anthropic models and flat-rate Claude tiers.",
      "codex-cli":
        "Best open-source replacement if proprietary SaaS lock-in or Factory's team base fee is the blocker.",
      cursor:
        "Stronger interactive IDE experience when Tab completions and visual diffs matter alongside background agents.",
      jules:
        "Zero-cost Google Labs option (15 tasks/day free) for lightweight async GitHub PR tasks on Gemini.",
    },
  },

  junie: {
    whySwitch:
      "JetBrains is retiring the standalone Junie IDE plugin (disabled in 2026.3 and stopping December 3, 2026 on 2026.2) as it moves agent work into JetBrains Air, and paid AI plans carry tight monthly credit caps that do not roll over. Developers leaving the plugin or JetBrains IDEs switch to standalone CLIs or VS Code-based AI editors.",
    picks: [
      {
        slug: "claude-code",
        bestFor: "Staying in any JetBrains IDE while running a best-in-class terminal/ACP agent",
        note: "Works right inside IntelliJ/WebStorm terminals or over JetBrains' ACP integration, with higher usage ceilings on Max/Ultra.",
      },
      {
        slug: "cursor",
        bestFor: "Moving to a dedicated AI-first editor with Tab autocomplete & parallel agents",
        note: "Flagship VS Code-based IDE combining fast Tab edits, multi-file Agents Window, and background cloud runs.",
      },
      {
        slug: "github-copilot",
        bestFor: "Native JetBrains plugin support with predictable enterprise seats",
        note: "Maintains first-class JetBrains IDE integration alongside VS Code, inline completions, chat, and GitHub Coding Agent.",
      },
      {
        slug: "windsurf",
        bestFor: "AI IDE with Cascade multi-file edits and JetBrains plugin option",
        note: "Offers both a full standalone AI IDE and editor plugins at competitive individual and team tiers.",
      },
    ],
    notes: {
      "claude-code":
        "Easiest way to keep your JetBrains IDE while upgrading to a far deeper agentic coding loop (or via JetBrains ACP).",
      cursor:
        "Top choice if retiring the Junie plugin is your trigger to switch editors completely for Tab + multi-agent UX.",
      "github-copilot":
        "Lowest-friction enterprise replacement inside JetBrains IDEs with org SSO, IP indemnity, and GitHub PR integration.",
      windsurf:
        "Strong mid-priced AI IDE alternative with Cascade codebase indexing and lower entry tiers.",
    },
  },

  "spec-kit": {
    whySwitch:
      "GitHub's Spec Kit requires Python 3.11+/`uv`, imposes a heavy multi-step ceremony (constitution → specify → plan → tasks → implement) that slows down small or iterative changes, and ships fast-breaking template updates. Developers switch for lighter task planners or native Plan Mode inside their coding agent.",
    picks: [
      {
        slug: "taskmaster",
        bestFor: "Lightweight PRD-to-task breakdown with dependency tracking via CLI or MCP",
        note: "Turns a single PRD into ordered tasks and subtasks without enforcing a six-stage spec pipeline (set `TASK_MASTER_TOOLS=core` to limit tokens).",
      },
      {
        slug: "claude-code",
        bestFor: "Built-in Plan Mode, subagents, and lightweight repo skills with zero extra CLI",
        note: "Handles architecture planning, task checklists, and implementation directly inside one session using `CLAUDE.md` and custom skills.",
      },
      {
        slug: "codex-cli",
        bestFor: "Structured `AGENTS.md` planning and sandboxed execution in one binary",
        note: "Reads `AGENTS.md` instructions directly with explicit approval policies and zero external Python scaffolding.",
      },
      {
        slug: "opencode",
        bestFor: "Open-source multi-model Plan/Build workflow without external spec ceremony",
        note: "Separates read-only Plan mode from Build edits natively across 75+ providers in a single MIT terminal tool.",
      },
    ],
    notes: {
      taskmaster:
        "Closest dedicated planning peer when you want structured task dependency graphs from a PRD without Spec Kit's full constitution workflow.",
      "claude-code":
        "Replaces Spec Kit's ceremony for most teams by pairing native Plan Mode with lightweight project skills.",
      "codex-cli":
        "Better fit when you want `AGENTS.md` plus tight sandbox approvals without maintaining separate spec templates.",
      opencode:
        "Ideal open-source alternative with built-in Plan vs. Build agent modes across any LLM provider.",
      aider:
        "Use Aider's architect/editor two-model mode when you want lightweight planning straight into clean git commits.",
    },
  },

  trae: {
    whySwitch:
      "Trae is a proprietary ByteDance editor whose Free tier gives a one-time usage balance that never resets, omits built-in Claude models in its model list (requiring BYOK), and splits regional Terms of Service (including US operation via TikTok USDS Joint Venture LLC). Developers switch for native Claude access, open-source transparency, or non-ByteDance AI IDEs.",
    picks: [
      {
        slug: "cursor",
        bestFor: "Full-featured AI IDE with native Claude/GPT/Grok access and Agents Window",
        note: "Matches Trae's parallel Agent Window and autocomplete while offering native frontier models and broad enterprise adoption.",
      },
      {
        slug: "windsurf",
        bestFor: "Polished AI IDE with monthly renewing free credits and Cascade agent",
        note: "Direct VS Code-fork rival offering multi-file Cascade workflows, built-in Claude/GPT access, and straightforward pricing.",
      },
      {
        slug: "zed",
        bestFor: "Native Rust speed, open-source core, and built-in ACP agent registry",
        note: "Replaces Electron overhead with a fast native editor that plugs into Claude Code, Codex, and 45+ ACP coding agents.",
      },
      {
        slug: "kilo-code",
        bestFor: "Open-source MIT multi-agent extension inside stock VS Code with BYOK",
        note: "Keeps your standard VS Code install and extensions intact while running Code/Plan/Ask/Debug agents on your own keys.",
      },
    ],
    notes: {
      cursor:
        "Most direct commercial upgrade if you like Trae's dual IDE/Agents layout but want built-in Claude models and stronger ecosystem polish.",
      windsurf:
        "Strong alternative with renewing monthly usage allowances and native access to Anthropic and OpenAI models.",
      zed: "Best move if you want native performance, open-source governance, and zero editor-vendor lock-in via ACP.",
      "kilo-code":
        "Top open-source option to stay on vanilla VS Code with full model choice and transparent token billing.",
      void: "Do not switch to Void: the open-source VS Code fork is deprecated and no longer actively maintained.",
    },
  },

  stagehand: {
    whySwitch:
      "Stagehand v4 removed the autonomous `agent()` primitive (focusing strictly on code-driven `act`/`extract`/`observe`), incurs an LLM call on every uncached step, and lacks built-in proxies or CAPTCHA solving locally without paid Browserbase plans. Teams switch for autonomous browser agents, zero-extra-LLM MCP control, or vision-driven RPA.",
    picks: [
      {
        slug: "browser-use",
        bestFor: "Autonomous open-source browser agents driven from a single task prompt",
        note: "Directly fills the autonomous agent gap Stagehand v4 dropped, with Python REPL execution, CLI, and Claude/Codex skills.",
      },
      {
        slug: "playwright-mcp",
        bestFor: "Connecting a coding agent directly to browsers with zero extra model calls",
        note: "Microsoft's Apache-2.0 MCP server exposes deterministic accessibility-tree tools straight to Claude Code or Cursor.",
      },
      {
        slug: "skyvern",
        bestFor: "Vision-based workflow automation on hostile sites with logins and 2FA",
        note: "Handles changing layouts, CAPTCHAs, TOTP/2FA, and residential proxies with cached-action replay (AGPL-3.0 or cloud).",
      },
      {
        slug: "chrome-devtools-mcp",
        bestFor: "Deep Chrome debugging, console/network inspection, and Lighthouse traces",
        note: "Google's official Apache-2.0 DevTools server for inspecting real frontend runtime state, CSS, performance, and memory leaks.",
      },
    ],
    notes: {
      "browser-use":
        "Natural replacement if you relied on Stagehand v3's autonomous `agent()` loop rather than writing step-by-step Playwright scripts.",
      "playwright-mcp":
        "Eliminates Stagehand's extra LLM layer when an outer coding agent (Claude Code, Cursor, Codex) is already reasoning over the page.",
      skyvern:
        "Stronger fit for unattended production RPA across third-party portals that require logins, 2FA, and visual resilience.",
      browserbase:
        "Browserbase is the managed headless-browser cloud underneath Stagehand — pair it directly with raw Playwright/Puppeteer if you do not want Stagehand's AI wrappers.",
      "chrome-devtools-mcp":
        "Choose Chrome DevTools MCP over Stagehand when the goal is frontend debugging, network tracing, or Core Web Vitals profiling.",
    },
  },

  daytona: {
    whySwitch:
      "Daytona archived its AGPL-3.0 open-source repository in June 2026 (moving core development private with no further OSS fixes or releases), ties SDK 2.x to Daytona Cloud, and bills per-second compute on idle sandboxes unless explicitly stopped. Teams switch for actively maintained open-source sandboxes, Vercel-native microVMs, or serverless GPUs.",
    picks: [
      {
        slug: "e2b",
        bestFor: "Actively maintained Apache-2.0 Firecracker microVM sandboxes & code interpreter",
        note: "Open-source infrastructure you can self-host or run on E2B Cloud, built specifically for AI agent code execution and desktop sandboxes.",
      },
      {
        slug: "vercel-sandbox",
        bestFor: "Millisecond Firecracker microVMs tightly integrated with Vercel apps",
        note: "Apache-2.0 SDK with dedicated Linux kernels, persistent snapshots on stop, 19 regions, and a generous Hobby free tier.",
      },
      {
        slug: "modal",
        bestFor: "High-scale Python/GPU sandboxes and bursty ML workloads billed per second",
        note: "Unmatched cold-start GPU scaling (T4 through B200/H100) and containerized Sandboxes with scale-to-zero economics.",
      },
    ],
    notes: {
      e2b: "Top replacement if Daytona's June 2026 OSS archival matters — E2B keeps its core Firecracker sandbox infrastructure open under Apache-2.0.",
      modal:
        "Stronger choice for GPU-heavy code execution, ML evals, or massive parallel fan-outs that scale cleanly to zero.",
      "vercel-sandbox":
        "Cleanest drop-in for teams already deploying agents on Vercel who want shared OIDC auth, billing, and microVM isolation (CPU-only).",
    },
  },

  "vercel-sandbox": {
    whySwitch:
      "Vercel Sandbox requires a Vercel project and OIDC/token auth, offers no GPU instances, bills wall-clock memory even while idle, charges storage for default stop-time snapshots, and rate-limits vCPU creation bursts starting at 150/min on Pro. Teams switch for open-source self-hosting, GPU support, or multi-OS sandboxes.",
    picks: [
      {
        slug: "e2b",
        bestFor: "Vendor-neutral Apache-2.0 Firecracker sandboxes with code-interpreter SDK",
        note: "Runs independently of Vercel with open-source self-hosting, custom templates, and deep coding-agent ecosystem support.",
      },
      {
        slug: "daytona",
        bestFor: "Sub-90ms containers plus Windows, macOS (Apple silicon), and GPU classes",
        note: "Adds multi-OS sandboxes, Git/LSP SDK helpers, and preemptible/dedicated GPUs (note: core OSS repo was archived June 2026).",
      },
      {
        slug: "modal",
        bestFor: "Serverless GPU sandboxes and heavy Python/ML workloads",
        note: "Scales to thousands of concurrent CPU or GPU containers without Vercel's 150 vCPU/min ramp limit or CPU-only ceiling.",
      },
    ],
    notes: {
      e2b: "Best standalone swap when you want Firecracker microVMs outside Vercel with an Apache-2.0 self-hostable stack.",
      daytona:
        "Choose Daytona when your agents need sub-90ms container boots, Windows/macOS targets, or GPU sandboxes alongside BYOC.",
      modal:
        "Clear winner whenever sandboxed code needs GPUs, custom ML images, or massive burst concurrency.",
    },
  },

  "claude-agent-sdk": {
    whySwitch:
      "Claude Agent SDK is locked exclusively to Claude models (API, Bedrock, Vertex, or Foundry), spawns a bundled local `claude` CLI subprocess per session (adding container/filesystem state overhead), and ships official SDKs only for Python and TypeScript. Teams switch for model-agnostic orchestration or explicit state-graph control.",
    picks: [
      {
        slug: "pydantic-ai",
        bestFor: "Type-safe, model-agnostic Python agents without subprocess overhead",
        note: "Runs natively in-process across Anthropic, OpenAI, Gemini, and open models with Pydantic validation, dependency injection, and OTel.",
      },
      {
        slug: "langgraph",
        bestFor: "Explicit stateful graphs, durable checkpoints, and human-in-the-loop interrupts",
        note: "MIT runtime for deterministic branching, replayable state persistence, and multi-provider orchestration in Python or TypeScript.",
      },
      {
        slug: "openai-agents-sdk",
        bestFor: "Lightweight OpenAI-native multi-agent handoffs, guardrails, and realtime voice",
        note: "MIT Python/TS SDK tightly paired with OpenAI's Responses API, built-in tracing, and sandbox/voice agent primitives.",
      },
      {
        slug: "crewai",
        bestFor: "Role-based multi-agent crews and event-driven Flows across any model",
        note: "Faster ramp for teams structuring agents by role/goal with a visual Studio option and broad LLM provider support.",
      },
    ],
    notes: {
      "pydantic-ai":
        "Cleanest in-process Python swap when you need model portability and typed tool schemas without hosting a CLI subprocess.",
      langgraph:
        "Choose LangGraph when you need explicit graph control flow, durable checkpointing, and provider freedom over Claude Code's prebuilt loop.",
      "openai-agents-sdk":
        "Direct counterpart if your stack centers on OpenAI GPT-6 models, realtime voice, and lightweight handoffs.",
      crewai:
        "Good fit for teams wanting higher-level role/task abstractions and Flows across multiple LLM vendors.",
      autogen:
        "Note before adopting: Microsoft archived AutoGen in favor of Microsoft Agent Framework (community work continues under the AG2 fork).",
    },
  },

  ragas: {
    whySwitch:
      "RAGAS is a code-only Python library with no built-in experiment-tracking UI, has seen breaking API shifts across releases, incurs variable LLM-judge costs on large batches, and enables telemetry by default (`RAGAS_DO_NOT_TRACK=true` to opt out). Teams switch for broader pytest suites, CI YAML red-teaming, or hosted trace-plus-eval dashboards.",
    picks: [
      {
        slug: "deepeval",
        bestFor: "Broader Apache-2.0 pytest-native evals spanning RAG, agents, chat & voice",
        note: "Wraps 40+ metrics (including G-Eval, MCP, and multi-turn agent checks) in standard `pytest` assertions with optional Confident AI cloud.",
      },
      {
        slug: "promptfoo",
        bestFor: "Declarative YAML CI gates, side-by-side prompt matrices, and red-teaming",
        note: "Fast Node.js CLI for comparing prompts/models in CI and running automated security red-teaming without writing Python harnesses.",
      },
      {
        slug: "braintrust",
        bestFor: "Hosted experiment UI, live production trace scoring, and Loop root-cause analysis",
        note: "Replaces bare Python score scripts with side-by-side regression diffs, datasets, prompt playgrounds, and an MCP server.",
      },
      {
        slug: "arize-phoenix",
        bestFor: "Local self-hosted OpenTelemetry tracing paired with RAG & agent evals",
        note: "Gives you an immediate visual trace-and-experiment UI on localhost or Docker (Elastic-2.0 source-available).",
      },
    ],
    notes: {
      deepeval:
        "Most direct Python upgrade when your test suite expands beyond RAG retrieval/faithfulness into tool calls, voice, or multi-turn agents.",
      promptfoo:
        "Better fit for TypeScript/polyglot teams wanting declarative YAML evals and adversarial red-teaming directly in CI.",
      braintrust:
        "Choose Braintrust when you outgrow local score scripts and want a hosted team UI tying offline evals to live traces.",
      "arize-phoenix":
        "Best self-hosted companion or replacement when you need OpenTelemetry trace visibility alongside RAG evaluation.",
    },
  },

  runway: {
    description:
      "Runway alternatives for AI video: Higgsfield, Kling, Luma, VEED, and Descript compared on models, clip length, editing, and commercial terms.",
    whySwitch:
      "Runway pairs its own Gen-4.5 and Aleph 2.0 models with a large hosted catalog, but Gen-4.5 clips top out at 10 seconds through the API and its terms allow inputs and outputs to be used for training. Teams switch for longer single takes, a different mix of hosted models under one subscription, HDR and EXR output for VFX, or an editor built around footage they already have.",
    picks: [
      {
        slug: "higgsfield",
        bestFor: "Many video models plus a directing workspace on one plan",
        note: "Hosts Seedance, Kling, Veo, Wan, and others beside its own Cinema Studio 4.0, with an OAuth MCP server and an MIT-licensed CLI for coding agents.",
      },
      {
        slug: "kling",
        bestFor: "Longer single takes from one model vendor",
        note: "Kling 4.0 generates clips up to 30 seconds with audio, and the 3.0 series outputs native 4K; read the commercial-use clauses before client work.",
      },
      {
        slug: "luma",
        bestFor: "HDR and EXR frames for grading and compositing",
        note: "Ray3.2 covers text-to-video, image-to-video, Modify Video, and Reframe, with 16-bit EXR export and up to 16 keyframes in a clip.",
      },
      {
        slug: "veed",
        bestFor: "Subtitling and finishing footage in the browser",
        note: "A timeline editor first, with auto subtitles, translation, dubbing, and generated clips that draw on plan credits.",
      },
    ],
    notes: {
      higgsfield:
        "The closest match if you use Runway mainly for its third-party models: pick a model per shot, then keep characters and locations consistent in Cinema Studio.",
      kling:
        "Go direct when one long take matters more than breadth; Runway also hosts Kling 3.0, so compare inside Runway before adding a second subscription.",
      luma: "The other agent-style creative platform with its own and hosted models; plan for separate audio, since Ray3.2 text- and image-to-video clips are silent.",
      veed: "Better when the job is captions, cuts, and translations for footage you already shot rather than new scenes.",
      descript:
        "Edits recorded video by editing its transcript, which suits webinars and podcasts far better than a generation studio does.",
    },
  },

  kling: {
    description:
      "Kling AI alternatives: Runway, Higgsfield, Luma, VEED, and fal compared on model choice, clip length, API access, and commercial-use terms.",
    whySwitch:
      "Kling is one vendor's model family, its API plans did not cover Kling 4.0 as of October 2026, and its terms attach branding and written-permission conditions to commercial use outside paid-plan benefits. Teams switch for simpler output rights, several models under one account, stronger editing of existing footage, or pay-per-use API access.",
    picks: [
      {
        slug: "runway",
        bestFor: "Editing existing footage and Adobe workflows",
        note: "Aleph 2.0 changes a whole clip from one edited frame, Act-Two captures performance, and plugins run inside Premiere Pro and After Effects.",
      },
      {
        slug: "higgsfield",
        bestFor: "Keeping Kling while adding other models beside it",
        note: "Lists Kling 4.0 and 3.0 next to Seedance, Veo, and Wan under one subscription, with Cinema Studio 4.0 for camera, lens, and cast control.",
      },
      {
        slug: "luma",
        bestFor: "HDR output and clear ownership wording",
        note: "Ray3.2 exports HDR and 16-bit EXR, and Luma's terms say the customer owns the output; Luma Agents also host Kling 4.0.",
      },
      {
        slug: "fal",
        bestFor: "Developers who want video models behind one API",
        note: "Calls hosted video, image, and audio models by ID with per-output billing and no subscription.",
      },
    ],
    notes: {
      runway:
        "Shorter native clips from Gen-4.5, but a broader platform whose terms say it does not restrict commercial use of your outputs.",
      higgsfield:
        "The easiest move if you like Kling's output but want a fallback model for the shots it misses, without a second bill.",
      luma: "Worth it for color-managed post-production; add audio separately, because Ray3.2 text- and image-to-video clips are silent.",
      veed: "An editor rather than a Kling-style generator: use it to caption, trim, and translate the clips you keep.",
      fal: "Best fit inside an app or pipeline, where you swap models by changing an endpoint instead of moving to another studio.",
    },
  },

  luma: {
    description:
      "Luma AI (Dream Machine) alternatives: Runway, Higgsfield, Kling, VEED, and fal compared on clip length, native audio, editing, and API access.",
    whySwitch:
      "Luma AI, formerly known for Dream Machine, has no free plan listed, its Ray3.2 text- and image-to-video clips run 5 or 10 seconds without native audio, and 1080p renders cost far more credits than drafts. Teams switch for sound generated with the picture, longer takes, a free tier to test on, or pay-per-use API access.",
    picks: [
      {
        slug: "runway",
        bestFor: "Closest like-for-like creative platform",
        note: "Also mixes its own and hosted models, with native audio in Gen-4.5, Aleph 2.0 footage editing, Adobe plugins, and a free tier.",
      },
      {
        slug: "higgsfield",
        bestFor: "Native audio with film-style camera controls",
        note: "Cinema Studio 4.0 generates synchronized audio with the shot and sits beside hosted Kling, Veo, Seedance, and Wan models.",
      },
      {
        slug: "kling",
        bestFor: "30-second takes with audio from one vendor",
        note: "Kling 4.0 extends single clips well past Ray3.2's 10 seconds; Luma also hosts Kling 4.0 if you only need it occasionally.",
      },
      {
        slug: "fal",
        bestFor: "Pay-per-output API access without a subscription",
        note: "Runs many hosted video models through one client library, billed per output.",
      },
    ],
    notes: {
      runway:
        "The natural first stop for a studio workflow; check its training clause before uploading confidential footage.",
      higgsfield:
        "Covers the same pick-a-model-per-shot habit and adds talking avatars, a hosted MCP server, and a CLI for coding agents.",
      kling:
        "Choose it when the longest possible single take decides the project, and read its branding and commercial-use clauses first.",
      veed: "Handles the finishing work Luma leaves open: subtitles, trims, voice tracks, and dubbing in a browser timeline.",
      fal: "Suits developers who would rather call models from code than work in a creative canvas.",
    },
  },

  heygen: {
    description:
      "HeyGen alternatives for AI avatar video: Synthesia, Higgsfield, VEED, Descript, and Runway compared on presenters, dubbing, training, and editing.",
    whySwitch:
      "HeyGen covers avatars, video translation, and an API in one product, but its free plan stops at three watermarked videos a month as of November 2026, the v1 and v2 APIs were sunset in October 2026, and real-time avatars moved to a separate product. Teams switch for stricter training and consent controls, a choice of lip-sync models, or an editor that treats avatars as one feature among many.",
    picks: [
      {
        slug: "synthesia",
        bestFor: "Enterprise training with consent and SCORM controls",
        note: "Live consent recordings for personal avatars, moderation on every video, EU data storage, and SCORM export with all translated versions.",
      },
      {
        slug: "higgsfield",
        bestFor: "Choosing the lip-sync model per take",
        note: "AI Talking Avatar turns a script or audio track plus a portrait into a presenter, with several lip-sync models and full scene generation on the same plan.",
      },
      {
        slug: "veed",
        bestFor: "Avatars inside a browser video editor",
        note: "Adds AI avatars, voice cloning, and dubbing to a timeline editor best known for automatic subtitles.",
      },
      {
        slug: "descript",
        bestFor: "Fixing real recordings instead of generating a presenter",
        note: "Edits footage through its transcript, with voice clones, Eye Contact correction, and dubbing for videos you filmed yourself.",
      },
    ],
    notes: {
      synthesia:
        "The closest rival for learning teams; HeyGen still lists more translation languages and a command-line tool.",
      higgsfield:
        "Fits marketers who need a presenter and product or cinematic shots in one project, with an MCP server and CLI for agent-run batches.",
      veed: "Pick it when most of your videos are filmed and an avatar only fills the odd gap.",
      descript:
        "Better when you have a person on camera and need cleaner takes rather than a synthetic stand-in.",
      runway:
        "Relevant for real-time characters and performance capture, not for script-to-presenter training videos.",
    },
  },
};
