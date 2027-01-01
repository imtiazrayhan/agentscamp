# Tier-1 Coding/Model Guides Refresh, Safari #418 Fix & Inbox Triage — 2026-12-15 — DONE, pushed to master

Goal: triage `agentscamp.com` Resend inbox & sync `docs/paid-placements-log.md`, smoke-test the Paper & Ink redesign (`907d27d`) and fix lingering iOS Safari React #418 hydration risk, and refresh the 6 Nov 25–27 Tier-1 coding and model guides against verified December 2026 primary sources.

## Done
- **Inbox triage & placement ledger (`docs/paid-placements-log.md`, gitignored):** Audited `agentscamp.com` Resend history; logged newly confirmed paid orders for **SEOmonitor** ($126 net, confirmed Dec 15 `10:49Z`, due within 48h) and **Depot Sandboxes** ($249, confirmed Dec 15 `04:19Z`, draft due within 24–48h), **TinyFish** ($349 draft sent Dec 15 `01:52Z`), **ScreenshotRender** / **AgentRun** / **AnythingMCP** live, and **eroq** / **Thordata** / **Ethane** closed.
- **Post-redesign live QA & Safari mobile React #418 fix (`src/app/layout.tsx`):** Headless Chrome check (`de-DE` locale) across desktop (`1440px`) and mobile (`390px`) confirmed 0 console errors, 0 broken images, and 0 horizontal overflow across tested live templates. Added `formatDetection` (`telephone`/`date`/`email`/`address`: `false`) to `RootLayout` metadata to stop iOS Safari auto-linking SSR DOM nodes before hydration.
- **Refreshed 6 Tier-1 coding/model guides to `2026-12-15` (with primary-source verification across vendor docs, GitHub API, and PyPI):**
  - `src/content/guides/prompting/ai-coding-agents-cli-2026.md`: updated OpenCode 2 (`v2.5.1`, ~233k stars, 200+ providers, bundled free starter models, dropped V1 LSP → Serena MCP), Codex CLI (`rust-v0.177.4`, GPT-6.3 Astra default, paid ChatGPT/API requirement), Gemini CLI (`v0.73.0`, not tuned for Gemini 4), Crush (`v1.0.0`), Qwen Code (`v0.30.2`), Goose (`v1.63.0`), Cline/Kilo Code, added comparison table + 7 verified `sources`.
  - `src/content/guides/prompting/claude-vs-gpt-vs-gemini-coding.md`: updated GPT-6.3 Astra + Artificial Analysis cost-per-task data (Terminal-Bench 4.1), o-series Oct 23 shutdown, Claude Async Tools GA + Risk Report delay, Gemini 4 Carbon/Neon/Hydrogen (Argon deprecated, 3.8/3.6 Flash, AI Ultra 30-day pilot), DeepSeek-V4.1-Flash-1214, added 3-family matrix + 8 verified `sources`.
  - `src/content/guides/advanced/llm-context-windows-compared.md`: updated GPT-6.3 Astra, Gemini 4 active/deprecated tiers, DeepSeek-V4.1-Flash-1214, Grok 4.7, open-weight 1M peers, linked table rows + added 6 verified `sources`.
  - `src/content/guides/prompting/cursor-vs-claude-code-vs-copilot-vs-windsurf-2026.md`: updated Cursor/Grok Build (`@build`, weekly native pool vs prepaid 3rd-party credits), Copilot desktop/CLI/cloud GA/GPT-6.3 Astra/programmatic tool calling/BYOK across IDEs/AI Credits, Devin Desktop (`devin.ai/pricing`), Claude Code Fable 5.2 & Cloud/Self-Hosted beta, added comparison table + 8 verified `sources`.
  - `src/content/guides/comparisons/best-claude-code-alternatives-2026.md`: fixed false Codex CLI Free/Go claim (requires Plus+ or API key), marked Google Jules as read-only Nov 11 / permanently shutting down Dec 31, updated OpenCode 2, Amp (134-model selector + Orbs), Factory ($0 Free BYOK tier), Kiro (Claude Fable 5.2/Opus 5.5/Sonnet 5.5 + GPT-5.6), Crush `v1.0.0`, and extended 2026 changelog through Dec 14.
  - `src/content/guides/comparisons/best-github-copilot-alternatives-2026.md`: fixed false Codex CLI Free/Go claim, marked `TabbyML/tabby` archived, noted Tricentis acquisition of Tabnine (July 30, 2026), updated Copilot Oct–Dec releases & multi-IDE BYOK, added OpenCode 2 free terminal pick, linked all 9 rows of the Privacy & Compliance table, and refreshed changelog.
- **Verification:** `npm run validate` (1,113 valid, 0 warnings), `npm run typecheck`, `npm run lint`, `npm run build` (1,577/1,577 static pages), and `check-external-links.ts` (`OK` across 1,557 pages / 19,017 off-site anchors / 1,742 citations). No CLI republish needed (guides-only).

---

# AI News Series (`/news`) & Scheduled `launchd` Automation — 2026-12-11 — DONE, pushed to master

Goal: launch a dedicated AI News series on AgentsCamp (focused standalone articles for high-signal updates plus weekly & monthly recaps compiled from daily monitoring) powered by local macOS `launchd` jobs invoking headless `agy -p`.

## Done
- **Dedicated `/news` content type & UI:** Added flat `ContentTypeId: "news"` (`/news/[slug]`, `NewsArticle` JSON-LD, `indigo` accent tokens + palette mirror, `/news/feed.xml`, `/news/llms.txt`, Markdown twins, cadence + topic filters in `ListingView`/`TypeListing`, `NewsDetail.tsx`, 12-col homepage bento + Latest AI news section, nav/footer/search/IndexNow/mirror integration).
- **Validator & link-policy hardening (`scripts/validate-content.ts`, `scripts/check-external-links.ts`):** Required >=1 canonical primary source per news post (`sources.min(1)`), blocked Google grounding redirect URLs (`vertexaisearch.cloud.google.com` / `grounding-api-redirect`), enforced >=120-word body minimum, exempted chronological news dispatches from the inbound-body-link orphan gate, and extended dofollow citation checks to `news` sources.
- **Local automation pipeline (gitignored under `scripts/news/` and `data/news-ledger/`):**
  - `scripts/news/sources.ts` + `scripts/news/collect.ts`: deterministic 30-source primary collector (official lab RSS/Atom, Anthropic/Mistral/Cursor news pages, coding-agent/SDK/MCP/inference GitHub Releases, HN AI top stories) with 60-day URL deduplication and prerelease noise filtering.
  - `scripts/news/ledger.ts`: Zod-validated persistent daily findings ledger (`data/news-ledger/YYYY-MM-DD.json`) + weekly/monthly window compiler + idempotency markers.
  - `scripts/news/run.sh` + `scripts/news/prompts/{daily,weekly,monthly}.md`: headless `agy -p` runner with wake-DNS retry, staggered lockfile serialization, isolated git worktree (`~/.cache/agentscamp-news/worktree`), strict path allowlist (`src/content/news/*.md` only), bare `validate` + `typecheck` + `eslint` + `build` gates, rebase-safe push to `origin/master`, and macOS notifications.
- **macOS `launchd` agents installed & loaded:** `com.agentscamp.news-daily` (08:30 daily), `com.agentscamp.news-weekly` (10:00 Sundays), `com.agentscamp.news-monthly` (10:30 1st of month).
- **Inaugural 2026-12-11 daily run:** Collected 74 candidates from 30/30 sources (+2 supplemental), logged 22 vetted findings to `data/news-ledger/2026-12-11.json` (2 `publish`, 20 `recap-only`), and published `src/content/news/2026-12-11-google-gemini-transcribe-1.md` and `src/content/news/2026-12-11-google-ai-ultra-coding-agents-pilot.md`.
- **Verification:** `npm run validate` (0 errors, 0 warnings across 1,090 items), `npm run typecheck`, `npx eslint src scripts`, and `npm run build` (`1,553/1,553` static pages + external-link policy OK across 1,533 pages / 1,540 citations).

---

# Abacus AI Agent Paid Placement in Best AI Agents 2026 — 2026-12-08 — DONE, pushed to master

Goal: fulfill Abacus.AI Option 1 paid placement (full entry in `best-ai-agents-2026`) under the 2026-12-08 `rel="sponsored"` + on-page disclosure policy without affecting the legacy ChatLLM placement.

## Done
- **Fact-checked 17 primary Abacus.AI documentation URLs** via 3 parallel research subagents (product/SuperComputer sandbox, desktop/enterprise/connector permissions, and billing/credit limits), keeping cloud Agent, SuperComputer VM (`2 vCPU, 8 GB RAM`), Abacus AI Desktop/CLI (`Auto`/`Supervise`/`Accept edits`/`Plan`/`Unsupervised`/`Don't ask`), `abacusai-bot`, and Enterprise admin console controls strictly separated.
- **Scoped `rel="sponsored"` policy (`src/lib/utils.ts`):** Added `"abacus.ai"` to `SPONSORED_DOMAINS` with explicit legacy carve-outs (`chatllm.abacus.ai` host and `https://abacus.ai/privacy-policy`) so all new Abacus AI Agent links and citations carry `rel="noopener noreferrer sponsored"` while `/tools/chatllm` and `best-chatgpt-alternatives-2026` remain untouched.
- **Updated `src/content/guides/comparisons/best-ai-agents-2026.md`:**
  - Updated `updated`/`reviewed` to `2026-12-08`, updated `summary`, `keywords`, `keyTakeaways`, `faq` (Q3), `related` (`tool:chatllm`), and 9 canonical Abacus.AI `sources` (no top-of-page disclosure box per owner preference; `rel="sponsored"` on links only).
  - Added intro mention, summary table row, dedicated `## Abacus AI Agent and SuperComputer` section (linking `https://agent.abacus.ai/` and `/tools/chatllm`), `Cloud VM or your browser` mention, `How to choose` bullet, and `Continue exploring` link to `/tools/chatllm`.
  - Balanced inline primary-source citations for all 9 existing entries from the guide's verified `sources`.
- **Removed top-of-page disclosure box sitewide:** Removed `disclosure` frontmatter from `src/content/tools/optimizecamp.md` and `src/content/guides/comparisons/best-ai-visibility-tools-2026.md` (preserving their in-content DotCamp ownership disclosures), removed the `disclosure` primitive from `GuideDetail.tsx`, `ArtifactDetail.tsx`, `schemas.ts`, `types.ts`, and `loaders.ts`, and aligned `/about` and `/sponsor` copy to `rel="sponsored"` links + in-content notes for sibling DotCamp products.
- **Verification:** `npm run validate` (**0 errors, 0 warnings** across 1,088 items), `npm run typecheck`, `npx eslint src/ scripts/`, `npm run build` (`1,548/1,548` static pages + `postbuild` `check-external-links.ts` OK across 1,530 pages / 14,815 anchors / 16 sponsored / 1,534 citations), and direct HTML assertions on `best-ai-agents-2026.html`, `tools/chatllm.html`, `best-chatgpt-alternatives-2026.html`, `tools/optimizecamp.html`, and `best-ai-visibility-tools-2026.html`.

---

# Crawl-Budget Hygiene & Thin Unindexed Content Upgrades — 2026-12-07 — DONE, pushed to master

Goal: focus Googlebot crawl budget on canonical HTML pages instead of duplicate raw-Markdown/agent-export twins, and deepen/cite the 7 genuinely thin guides and tools that remained in `Crawled - currently not indexed`.

## Done
- **Googlebot-only duplicate crawl guard (`src/app/robots.ts`):** Added a `User-Agent: Googlebot` rule disallowing `/*.md`, `/*.cursor.mdc`, `/raw/`, and `/export/` while keeping `Allow: /` for `*`, all 15 welcomed AI retrieval/training crawlers (including `Google-Extended`), `/_next/static/*`, and `/opengraph-image`. Verified zero sitemap URLs match any disallow rule.
- **Deepened & cited 7 thin unindexed guides and tools (all stamped `updated`/`reviewed: "2026-12-07"` for fresh sitemap `<lastmod>`):**
  - `src/content/guides/troubleshooting/debugging-ai-agents.md` (`495w → 1,477w`, +4 verified primary sources from Anthropic & MCP spec, failure-signature matrix, JSON error/verification/triage patterns)
  - `src/content/guides/concepts/web-data-for-ai-agents.md` (`539w → 1,006w`, +1 primary source → 6 total, inline doc citations, composition/caching/injection boundaries)
  - `src/content/tools/docling.md` (`573w → 806w`, added `os` & `sameAs`, local vs hosted trade-offs, structure-aware RAG chunking guidance)
  - `src/content/tools/browserbase.md` (`523w → 765w`, structured Pricing breakdown, Browserbase vs local Playwright vs data APIs, safe session teardown)
  - `src/content/tools/fastmcp.md` (`455w → 745w`, FastMCP 4.x vs official MCP Python SDK comparison, Streamable HTTP + testing guidance)
  - `src/content/tools/goose.md` (`495w → 696w`, added `license`, `os`, `sameAs`, Goose vs Claude Code/Codex CLI/Aider trade-offs)
  - `src/content/tools/flowise.md` (`490w → 647w`, set `deprecated: true` matching the August 2026 repo archive, added migration paths to Dify/n8n/LangGraph)
- **Verification:** `npm run validate` (**0 errors, 0 warnings** across 1,088 items), `npx tsc --noEmit`, `npx eslint src/ scripts/`, `npm run build` (`1,548/1,548` static pages + `postbuild` `check-external-links.ts` OK across 1,530 pages / 14,794 anchors / 1,525 citations), and built `robots.txt` / `sitemap.xml` / HTML assertions passed.

---

# Commercial Disclosure Primitive, Ownership Transparency & Comparison Link Parity — 2026-12-07 — DONE, pushed to master

Goal: add a clean frontmatter `disclosure` primitive for on-page ownership/sponsorship notes, align `/about` and `/sponsor` commercial disclosure standards, disclose DotCamp ownership of OptimizeCamp and neutralize its self-ranked placement, and balance inline primary-source citations across all 8 comparison guides.

## Done
- **Frontmatter `disclosure` primitive:** Added optional `disclosure: z.string().max(320).optional()` to `siteFields` in `src/lib/content/schemas.ts` (stripped from installable artifacts by `buildArtifact`), wired through `types.ts`, `loaders.ts`, `GuideDetail.tsx`, and `ArtifactDetail.tsx`.
- **Policy alignment:** Updated `/about` (`src/app/about/page.tsx`), `/sponsor` (`src/app/sponsor/page.tsx`), and `SPONSORED_DOMAINS` documentation in `src/lib/utils.ts` so new paid placements default to `rel="sponsored"` + on-page disclosure and sibling DotCamp products are explicitly disclosed on-page.
- **OptimizeCamp ownership disclosure:** Added `disclosure` frontmatter and prose ownership disclosure to `src/content/tools/optimizecamp.md` and `src/content/guides/comparisons/best-ai-visibility-tools-2026.md`, reordered `best-ai-visibility-tools-2026.md` so neutral market leaders (`Profound`, `Peec AI`) lead ahead of `OptimizeCamp`, aligned `updated`/`reviewed` (`2026-12-07`), and removed the `"fictional example"` artifact from `tools/optimizecamp.md`.
- **Comparison inline citation parity:** Added inline primary-source links (from each guide's existing verified `sources:` frontmatter) for unpaid compared tools across all 8 comparison guides (`best-ai-visibility-tools-2026`, `best-ai-meeting-note-takers-2026`, `best-web-search-apis-for-ai-agents-2026`, `best-llm-inference-providers-2026`, `best-ai-video-generators-2026`, `best-ai-avatar-video-generators-2026`, `best-chatgpt-alternatives-2026`, `best-llm-observability-tools-2026`).
- **Verification:** `npm run validate` (**0 errors, 0 warnings** across 1,088 items), `npx tsc --noEmit`, `npx eslint src/ scripts/`, `npm run build` (`1548/1548` pages + `check-external-links.ts` OK across 1,530 pages / 14,764 anchors / 1,520 citations), and built-HTML assertions passed.

---

# SEO Index Hygiene, Alternatives Editorial & Skill Roundup Citations — 2026-12-08 — DONE, pushed to master

Goal: tighten search index quality and sitemap footprint, harden non-HTML crawl surfaces, fix schema/template parity, enrich top `/tools/[slug]/alternatives` pages with switching guidance, and add upfront scope disclosures plus primary-source citations across all 24 `best-claude-skills-*` guides.

## Done
- **Single-source indexability policy (`src/lib/seo/indexability.ts`):** Added `MIN_INDEXABLE = 5`, `MIN_GLOSSARY_INDEXABLE_WORDS = 350`, `INDEXABLE_GLOSSARY_SLUGS`, and `INDEXABLE_ALTERNATIVE_SLUGS` (74 gated alternatives pages).
- **Frontmatter `noindex` primitive:** Added optional `noindex: z.boolean().default(false)` to `siteFields` in `src/lib/content/schemas.ts` (stripped from installable artifacts by `buildArtifact`), wired through `types.ts`, `loaders.ts`, `metadata.ts`, and `sitemap.ts`.
- **Non-HTML crawl controls:** Added `X-Robots-Tag: noindex` on `/llms.txt`, `/llms-full.txt`, and `/llms-index/[type]`; added `rel="nofollow"` to `View as Markdown` (`InstallActions.tsx`) and third-party agent export download links (`AgentExport.tsx`), keeping `Link: rel="canonical"` clean on `/raw/*` & `/export/*`.
- **Schema & template fixes:** Fixed page-1 `ItemList` render parity in `TypeListing.tsx` (24 items matching SSR cards); defined `#imtiaz-rayhan` `Person` node + `BreadcrumbList` + visible bio/profiles on `/about`; removed redundant `summary` rendering on glossary detail pages (`ArtifactDetail.tsx`).
- **Taxonomy, pagination & facet pruning:** Marked `noindex, follow` and dropped from `sitemap.xml` all 36 `/[base]/page/[n]` archive routes, `/topics` + 15 `/topics/[slug]` pages, 5 `/tools/pricing/*` facets, and categories/tool-categories below 5 indexable items (`collections.ts`, `jsonld.ts`, `sitemap.ts`, `TypeListing.tsx`).
- **Thin/off-niche quarantine:** Marked 107 low-signal/off-niche entries `noindex: true` in frontmatter (without bumping `updated` dates), preserving internal link integrity and 13 rewritten/clean entries.
- **Bespoke `/tools/[slug]/alternatives` editorial (`src/lib/seo/alternatives-editorial.ts`):** Added hand-written `whySwitch` framing, quick-pick verdicts, and per-alternative `"Compared to [Tool]:"` notes for the top 35 tools, wired into `AlternativesTable.tsx`, `AlternativesList.tsx`, and `tools/[slug]/alternatives/page.tsx`, upgraded fallback intros, and enforced slug validation in `scripts/validate-content.ts`.
- **Skill roundups (`best-claude-skills*.md`, 24 guides):** Added upfront library scope disclosures, 56/56 HTTP-200 verified primary external `sources:` (+119 citations: `1,401 → 1,520`), and domain-specific external documentation links in prose.
- **Verification:** `npm run validate` (0 errors, 1,088 valid), `npx tsc --noEmit`, `npx eslint src/ scripts/`, `npx tsx scripts/audit-links.ts`, `npm run build` (1,548/1,548 static pages + `postbuild` external-link gate OK across 1,530 pages / 14,706 anchors / 1,520 citations), and built-HTML assertions (`sitemap.xml`: `1,507 → 1,011` URLs, −496 / −32.9%).

---

# Wave H — Production Agent Execution, Security & Inference Systems (Guides-Only) — 2026-12-06 — DONE, pushed to master

Goal: finish #9–#10 from the underserved advanced AI workflows shortlist (browser/computer-use reliability & deterministic-first ACI tool architecture) and pull forward two high-leverage cornerstone guides from `MANIFEST.md` (Wave B MCP OAuth 2.1 + vetting, Wave D Disaggregated P/D KV-cache routing) under the 2026-12-04 guides-only rule (0 net-new `/tools/<slug>` pages).

## Done
- 4 parallel primary-source research packs (`docs/advanced-ai-waves-2026-12/wave-h-deep-workflows/research/*.md`, gitignored), 65/65 cited primary URLs live HTTP-200 verified with 100% bidirectional inline parity.
- 4 new cornerstone guides (`1,083 → 1,087` total items; `314 → 318` guides):
  1. `src/content/guides/advanced/browser-computer-use-agent-reliability.md` (3,380 words, 12 headings, 16 sources)
  2. `src/content/guides/concepts/deterministic-first-agent-architecture-aci.md` (3,032 words, 11 headings, 16 sources)
  3. `src/content/guides/ai-safety/mcp-oauth-2-1-and-vetting-mcp-servers.md` (2,633 words, 11 headings, 17 sources)
  4. `src/content/guides/mlops/disaggregated-prefill-decode-kv-cache-routing.md` (2,681 words, 11 headings, 16 sources)
- 8 existing anchor guides updated with contextual inbound body links (`how-computer-use-agents-work`, `browser-agents-compared-2026`, `production-tool-calling`, `building-multi-step-workflows`, `govern-mcp-servers`, `deploy-remote-mcp-server`, `self-host-vs-api-llm`, `llm-cost-latency-engineering`).
- Independent adversarial fact-check pass (46/46 `DO NOT CLAIM` compliance) caught and resolved 13 technical/code/CLI/hygiene defects + 19 polish items; all 6 Python blocks verified with edge-case unit tests.
- Verified clean: `npm run validate` (0 errors, 0 Wave H warnings), `npm run freshness` (0/0/0 hygiene), `npm run typecheck`, `npm run build` (1,547/1,547 static pages), and `scripts/check-external-links.ts` (OK across 1,529 pages, 14,381 off-site anchors, 1,384 citations). No CLI republish needed (guides-only).

---

# Wave G — Underserved Advanced AI Workflows #5–#8 (Guides-Only) — 2026-12-06 — DONE, pushed to master

Goal: continue the underserved late-2026 advanced AI workflows series (#5–#8 from the 10-topic shortlist) under the 2026-12-04 guides-only rule (0 net-new `/tools/<slug>` pages), shipping 4 primary-source-grounded cornerstone guides across `mlops-ai-infra`, `llm-app-dev`, `ai-agents-systems`, `review-qa`, `architecture`, and `data-ml`.

## Done
- 4 parallel primary-source research packs (`docs/advanced-ai-waves-2026-12/wave-g-deep-workflows/research/*.md`, gitignored), 48/48 cited primary URLs live HTTP-200 verified with 100% inline body parity.
- 4 new cornerstone guides (`1,079 → 1,083` total items; `310 → 314` guides):
  1. `src/content/guides/mlops/production-llm-model-migration-drift-playbook.md` (3,214 words, 10 headings, 12 sources)
  2. `src/content/guides/advanced/reasoning-effort-test-time-compute-budgeting.md` (3,028 words, 13 headings, 12 sources)
  3. `src/content/guides/workflow/ai-legacy-codebase-modernization-characterization-strangler.md` (2,648 words, 11 headings, 12 sources)
  4. `src/content/guides/mlops/frontier-to-small-model-distillation-synthetic-flywheel.md` (2,778 words, 12 headings, 12 sources)
- 8 existing anchor guides updated with contextual inbound body links (`deploying-llms-to-production`, `llm-observability-production`, `choosing-the-right-model`, `production-model-routing`, `testing-ai-generated-code`, `tdd-with-ai-agents`, `finetune-dataset-prep`, `finetune-vs-rag-vs-prompt`).
- Independent adversarial fact-check pass caught and resolved 8 technical/code/attribution defects + 10 polish items; extracted Python blocks and YAML configs verified with automated edge-case tests.
- Verified clean: `npm run validate` (0 errors, 0 Wave G warnings), `npm run freshness` (0/0/0 hygiene), `npm run typecheck`, `npm run build` (1,543/1,543 static pages), and `scripts/check-external-links.ts` (OK across 1,525 pages, 14,190 off-site anchors, 1,319 citations). No CLI republish needed (guides-only).

---

# Wave F — Underserved Advanced AI Workflows (Guides-Only) — 2026-12-06 — DONE, pushed to master

Goal: research genuine late-2026 underserved advanced AI workflows online (outside the 306 existing guides and 17 pending guides in `docs/advanced-ai-waves-2026-12/MANIFEST.md`) and publish 4 cornerstone technical guides strengthening AgentsCamp's thinnest clusters (`ai-safety-security`, `llm-evals`, `mlops-ai-infra`, `rag-retrieval`, `architecture`) under the 2026-12-04 guides-only rule.

## Done
- 4 parallel primary-source research packs (`docs/advanced-ai-waves-2026-12/wave-f-deep-workflows/research/*.md`), 48/48 cited primary URLs live HTTP-200 verified.
- 4 new cornerstone guides (`1,075 → 1,079` total items; `306 → 310` guides):
  1. `src/content/guides/ai-safety/camel-dual-llm-prompt-injection-defense.md` (~4,860 words, 12 sources)
  2. `src/content/guides/advanced/prompt-caching-kv-cache-agent-loops.md` (~4,040 words, 12 sources)
  3. `src/content/guides/ai-safety/permission-aware-rag-rebac-openfga-spicedb.md` (~3,510 words, 12 sources)
  4. `src/content/guides/evaluation/statistical-agent-reliability-pass-k-trace-error-analysis.md` (~3,070 words, 12 sources)
- 8 existing anchor guides updated with contextual inbound body links (`defending-prompt-injection`, `owasp-agentic-top-10`, `llm-cost-latency-engineering`, `context-engineering`, `hybrid-search-reranking`, `data-privacy-for-llm-apps`, `write-llm-evals`, `llm-evaluation-metrics-explained`).
- Independent adversarial fact-check pass caught and resolved 10 technical/code/math defects + 9 polish items; verified Python snippets execute cleanly.
- Verified clean: `npm run validate` (0 errors, 0 Wave F warnings), `npm run freshness` (0/0/0 hygiene), `npm run typecheck`, `npm run build` (1,538/1,538 static pages), and `scripts/check-external-links.ts` (OK). No CLI republish needed (guides-only).

---

# Light-Only Mode & Direct Sponsor Banner Slots — 2026-12-04 — DONE, pushed to master

Goal: remove Google AdSense (pushed earlier as `2e2bf64`), remove dark mode completely so the site is light-only, and add a non-invasive 5-slot direct sponsorship system (hybrid native cards + optional static banner graphics, quiet house fallbacks, `/sponsor` page, and `/contact?topic=listing` pre-selection).

## Owner decisions (2026-12-04)
- No Google AdSense (removed in `2e2bf64`).
- Light mode only: completely remove dark mode (`next-themes`, `ThemeToggle`, `.dark` CSS tokens, dual-theme Shiki CSS vars). Keep static dark-ground OG social cards and existing guide PNG charts as-is; update `manifest.ts` colors to `#f5f5f4`.
- All 5 direct sponsor slots enabled:
  1. Sticky Right-Rail Card (`288px` desktop rail on Guides, Tools, Installables, Glossary).
  2. Alternatives Spotlight Strip (between `<AlternativesTable />` and `<AlternativesList />` on `/tools/[slug]/alternatives`).
  3. Top Sponsor Bar (Home + listing pages via `PromoBar`, per-campaign pre-paint dismissal key, FramesField fallback).
  4. Category Listing Banner (above the card grid on category/topic/pricing/role collections; paid-only on top-level `TypeListing` indexes).
  5. End-of-Article Spotlight (`656px` reading-width horizontal card after `FiledUnder` on Guides, Tools, Installables, Glossary — covers mobile readers).
- Unsold slots show quiet house promos (FramesField / OptimizeCamp / GritShip + `"Advertise"` / `"Sponsor this spot"` link to `/sponsor`, split so no two slots on the same page repeat).
- Hybrid creative support: native editorial `<Panel>` cards by default, with optional approved static banner image (`banner` + optional `imageOnly`).
- Add `/sponsor` page linked from Footer, MobileNav, and sitemap, routing to `/contact?topic=listing`.

## Done
- Dark mode removed: uninstalled `next-themes`, deleted `src/components/theme-provider.tsx` and `src/components/layout/ThemeToggle.tsx`, cleaned `layout.tsx` (kept `suppressHydrationWarning` for the pre-paint `data-promo` script), `Nav.tsx`, `NavLinks.tsx`, `globals.css` (added `color-scheme: light`, kept Layer 1 ramps for `checkPaletteMirror`), `Markdown.tsx` (single `"github-light-high-contrast"` Shiki theme), `prose.ts`, and `manifest.ts`.
- Sponsor system: `src/lib/sponsors/index.ts` (client-safe registry, `SPONSOR_SLOTS`, `PAID_CAMPAIGNS`, `HOUSE_CAMPAIGNS`, deterministic `resolveSponsor` with precedence `paid > house` and `path > slug > category > topic > type > site-wide`, OR-array match rules, UTC date windows) + `src/lib/sponsors/schema.ts` wired into `scripts/validate-content.ts`.
- Link policy & tracking: `externalLinkProps(href, { sponsored })` in `src/lib/utils.ts`, Rule 6 updated in `scripts/check-external-links.ts` to verify `data-sponsor-paid="true"` anchors carry `rel="sponsored"`, first-party TrimStats `sponsor_click` events via `SponsorLink.tsx`.
- Components & routes: `SponsorLink.tsx`, `SponsorSlot.tsx`, updated `PromoBar.tsx` / `PromoDismiss.tsx` / `layout.tsx`, `GuideDetail.tsx` (rail widened `15rem` → `18rem`), `ArtifactDetail.tsx` + `DetailRail.tsx` (desktop-only rail added for glossary without empty spec sheet), `CollectionView.tsx` + `TypeListing.tsx` + 9 collection route pages, `src/app/sponsor/page.tsx`, `Footer.tsx`, `MobileNav.tsx`, `sitemap.ts`, and `ContactForm.tsx` (`?topic=` prefill).
- Verified: `npm run validate`, `npm run typecheck`, `npx eslint` on all changed files, zero new hits in `scripts/check-design-system.sh`, `npx next build` (1,527/1,527 static pages), `npx tsx scripts/check-external-links.ts` (1,509 pages, 13,652 off-site anchors, OK), plus HTML/manifest/resolver assertions.

---

# Design Treatment (unslop-anything `treat`) — 2026-12-03 — DONE, pushed to master (17/24 → 22/24)

Goal: fix the review's Noticeable and Minor findings and the three Ask-first items the owner approved, on the home page and the comparison-guide template, then verify with lint, typecheck, `npx next build` (never `npm run build`: postbuild pings IndexNow), the review's Playwright probes, axe and the detector.

## Owner decisions (2026-12-03)
- Header: inline nav from `lg` (1024px); the drawer covers everything narrower.
- Comparison table links: left as they are (owner's call). CSS table fix only, cell wording untouched.
- Delete all 37 hand-written `*Last reviewed: …*` lines; the header date and frontmatter `reviewed` are the only source.
- Ask first, all approved: Skills icon Sparkles → Puzzle; SurePrompts promo bar on home and listing pages only; type-accent identity pass (accent edge in place of tinted icon squares, Geist Mono sentence-case labels in place of tracked caps, drop subtitles that restate headings).

## Done
- Diagnosis reused: `8b2f4bc` unchanged since the review; the review's probe scripts and before shots are in the review session's scratchpad.
- Tokens: `label` (typography.ts) is Geist Mono, sentence case; `AccentClasses.chip` replaced by `edge` (3px left rule in the type's base accent).
- Identity pass: edge on ContentCard, Related rows (now with a type label instead of the tinted square), /search cards and the home bento (square removed); home section subtitles dropped; palette group headings use the label style; Skills icon Sparkles → Puzzle.
- Fixes: search error state + Retry (palette and /search), focus returns to the opener, no-results block renders, aria-label count formatted; NavMenu chevron disclosure (aria-expanded, Escape incl. hover, links out of tab order when closed); inline nav from `lg`; prose table rules (14px/1.5, tighter cells, balanced headers, sticky first column) + focusable named scroll region; role count copy; CLI strip link contrast; promo bar on home + listings only.
- Content: 37 review lines removed (32 whole lines, 5 prefixes on intro paragraphs).
- FOUND: the review's premise was wrong. `AS_OF` in `src/lib/content/freshness.ts` accepts "last reviewed Month 20XX" as the as-of date, so 2 guides lost dating for beta/early-access claims. Owner chose to date the claims: "as of November 2026" added in code-review-tools (TREX) and image-generators (Ideogram Layerize), backed by `reviewed` 2026-11-27 / 2026-11-30.
- Verified so far: typecheck clean; eslint clean on changed files (full-repo lint noise is all under `.claude/worktrees/`); `npm run validate` 1 warning (pre-existing); freshness hygiene 0/0/0; search index + agent index regenerate byte-identical; first `npx next build` exit 0.

- Second `npx next build` exit 0 (1,526 pages, same as the 03:09 build). Served on 3001; probes in the session scratchpad (`verify.js`, plus the review's `shoot.js` and `axe-dark.js`; one shoot.js selector repointed to the drawer's "Open menu" button because the new hidden "Start here menu" chevron matched first).
- Verified: header overflow 0 at 768–1280 (was 128px at 768); Search is tab stop 13 (was 24), 0 menu links in the tab order; menu Enter/Tab/Escape/focus-out/hover+Escape all behave; focus returns to the header button, the home box and a TOC link, not after picking a result; no-results block renders with no duplicate row; blocked index shows the error + Retry in the palette and on /search, and Retry recovers; table 1,249px tall at 1280 (was ~1,750), 14px, sticky first column + keyboard scroll at 375 in light and dark; promo bar on home + 15 listing routes, absent on 8 detail/utility routes; 12 type edges on home and they hold on hover; labels Geist Mono 12px; Skills icon `lucide-puzzle`.
- axe WCAG 2.2 AA: 0 violations, home and guide, light and dark (was 1, light home). Lighthouse 13.5 mobile, same blocked patterns: perf 0.93 both (unchanged), a11y home 0.96 → 1.0, guide 1.0; CLS 0; +1 KB JS per page.
- Detector: 11 → 6 hits; the 6 left are the review's triaged false positives.
- `/for` description trimmed to 156 chars (adding "sales" made it 161).

- Fresh-context look (sub-agent, after shots + one-line description only): 10 findings. Acted on 6 in one batch:
  - The home search box said "1,069 guides, tools and terms", but the count includes installables. It now says "1,069 resources".
  - The type edge shows only on mixed-type grids (`showType`).
  - Card footers are pinned to the bottom.
  - Related descriptions get 2 lines.
  - The no-results button reads "Open full search".
  - Byline separators stay with the next item.
- Measured and rejected a phone min-width for table columns: on the video table, 1,438 → 1,165px. But the pricing guide's 5–6 column numeric tables went from 5–60px to 172–279px of sideways scroll.
- The rest are owner decisions or layout and editorial calls, recorded as suggestions in the visit report.
- Third `npx next build` exit 0; all probes re-run green (table, menu, search, promo, edges incl. 90 on a mixed topic page and 0 on /guides, byline wrap at 375); axe 0 in light and dark; overflow 0; CLS 0.

- Confirming fresh look: 5 of 6 fixes resolved and nothing newly broken. The byline is partly resolved: on a phone, a wrapped line now starts with "·". That and two other nits are logged as Still open; the fix budget was spent.
- Visit report saved: `.unslop-anything/visits/2026-12-03-0543-home-comparison-guide.md` (score, measurements, self-check, suggestions, not checked), with 21 before/after screenshots in the matching folder.
- Owner's local review rejected the coloured left stripes ("pure AI slop").
  - Removed from the bento, ContentCard, Related and /search, and `AccentClasses.edge` deleted.
  - Typecheck and eslint clean; 4th `npx next build` exit 0.
  - No left border of 2px or more remains on home, the guide, the topic page or /search, apart from the TOC scrollspy marker.
  - Report and memory updated. The owner checked the production build locally.
- Committed (code, content and this log as separate commits) and pushed to master after the owner's local check.

## Next
- Owner calls still open:
  - palette (stock stone/emerald; three similar greens)
  - home section order and bento grid
  - answer repeated 3× above guide tables
  - desktop table cell length
  - table link rule
  - the left borders that predate this work (callouts, blockquotes, the TOC rail)
- Optional: `chart` to record brand and accepted exceptions in `.unslop-anything/chart.md`.

# Design Review (unslop-anything `review`) — 2026-12-03 — DONE (report saved, no product edits)

Goal: score the home page and the top landing template (`/guides/comparisons/best-ai-video-generators-2026`) on task path, truth, native fit, states, access and specificity, review only and no product edits, with the report saved to `.unslop-anything/visits/`.

## Done
- Scope set from TrimStats (Nov 29–Dec 3: 610 visitors, 82% desktop, guides are the top landing pages; 192 dead clicks and 38 rage clicks, mostly on `td`/`p`/`span`).
- Layout loads TrimStats and AdSense Auto ads (no manual slots). Lab runs block third-party scripts so they don't create invalid ad traffic.

- Lab pass done against the local production build (`.next` from 03:09, author box present), with 53 screenshots at 375, 768, 1280 and 1920, in light and dark and at 200% zoom, plus a keyboard walk, Lighthouse 13.5 (mobile) and axe (light and dark).
- Confirmed: header overflow at 768–895px (`NavLinks.tsx:13`); 13 hover-menu links ahead of Search in tab order, and Escape doesn't close the menu (`NavMenu.tsx:44`); search close drops focus to `<body>`; "Eight curated paths" shown above 9 cards (`RoleStrip.tsx:24`); 7 comparison guides whose body "Last reviewed" contradicts the header date; the comparison table is squeezed into the prose column, and only some tool names are linked.
- Detector: 11 hits, triaged.

- Report: 17/24 Outpatient (Task path 3, Truth 3, Native fit 3, States 3, Access 3, Specificity 2). The code survey also turned up a search index failure that shows "0 results" and an empty state that never renders. Saved to `.unslop-anything/visits/2026-12-03-0441-home-comparison-guide.md` (untracked).

## Next
- Owner: choose which findings to treat (a `treat` session), and decide the Ask-first items (visual identity, the Skills icon, promo bar scope). Check AdSense Auto ads formats by hand.

# Guides & Tools Surgical Content Refresh (40 Pages) — 2026-11-30 — PUSHED (28efd7d)

Goal: refresh the stalest high-churn guides and tools (2 overdue June Tier-2 guides, 16 Sept Tier-2 guides, 6 June tools, 13 Sept dev/app-builder/research tools, plus Dec 1 pricing & Cyber Monday deal flips) with verified late-November 2026 primary-source facts without rewriting pages.

## Done
- **6 parallel read-only primary-source research passes** verified live vendor pricing pages, official docs, GitHub API, npm registry, PyPI, and Google Search Central as of 2026-11-30 UTC.
- **21 guides updated (`updated: 2026-11-30`, `reviewed: 2026-11-30`):**
  - Overdue June Tier-2 cleared: `finetune-vs-rag-vs-prompt` (OpenAI Dec 15 self-serve fine-tuning wind-down, 95% prompt caching), `ai-engineer-roadmap-2026` (AAIF MCP + Agent Skills standards, prompt caching economics).
  - Coding agents & pricing: `llm-api-pricing-2026` (Gemini 4 Argon/Carbon $4/$20 effective Dec 1, GPT-6.2 Astra $8/$40 exact, GPT-5.6 Sol Nov 30 promo end, Gemini Flash-Lite 3.5/3.1/2.5 split, Codestral Nov 30 deprecation, live Together/Fireworks host rates), `claude-code-vs-codex-cli`, `codex-sandbox-and-approvals` (`0.172.0`, Windows MXC sandbox, `codex exec --trust`, resume permission persistence), `cline-vs-kilo-code-vs-roo-code` (`v4.1.28`/`v7.8.40` stats, ClinePass $9.99/mo, Kilo pricing/Desktop GA, Cline CLI/Desktop-only subagents).
  - App builders & image gen: `best-ai-app-builders-2026`, `base44-vs-lovable`, `lovable-vs-claude-code` (Replit Starter retired -> 3-day Core trial, Lovable GitLab/Bitbucket sync + admin publish-blocking, Base44 Base Code + security scans, Claude Code v2.1.283+ auto-mode default & Ultra), `best-ai-image-generators-2026` (Ideogram 4.5, Recraft V4.1, Midjourney V8.2, Canva Business, FLUX 3/Klein, GPT Image 2.5/2.6, Nano Banana 2.1/Pro).
  - Browser, frameworks & search: `browser-agents-compared-2026` (Browser Use v1.0 & ~122.4k stars, Playwright/DevTools CLI+Skills, Browserbase platform), `mastra-vs-langchain` (`@mastra/core@1.86.0`, Mastra EE License v2.0 Sep 22, paid Starter $25/mo, Mastra Gateway/Factory, LangChain `@langchain/mcp-adapters`), `exa-vs-tavily` (Exa `lite` $4/1k replacing legacy `instant`, Monitors $2/1k, Tavily 4 depths).
  - Analytics & SQL: `claude-for-data-analysis`, `chatgpt-vs-claude-for-data-analysis` (Claude Ultra, Sep 16 Cowork merge, Claude Data/Sheets/Google Workspace beta, ChatGPT custom MCP + Snowflake/BigQuery/Power BI plugins + Codex Excel + Dec 11 custom GPT retirement), `best-text-to-sql-tools-2026` (Vanna Cloud shut down, Databricks Genie Agents 50-table limit + 150 DBU free Genie Code allowance, Hex 4.0 beta, Spotter Snowflake/dbt semantics).
  - Marketing, GTM & Cyber Monday deals: `clay-vs-apollo` (Clay Sequencer, `api.clay.com/v3/mcp`, Apollo GTM Harness/Builder Studio/Waterfall), `surfer-vs-clearscope` (Clearscope Claude tracking + Discover/Track/Write/Monitor + public Docs/Word add-ins, fixed 404 Surfer source URL -> `surfer.ai`), `ai-content-and-search-2026` (Oct/Nov Search Central updates, deceptive authorship warning, Search Console generative AI control, Nov/Dec Core & Sep Spam updates), `ai-black-friday-deals` & `ai-video-voice-black-friday-deals` (Cyber Monday recheck: Framer, Surfer, Runway, Pika live; Otter `BANCM26...` codes; Descript Nov 30 credit bonus; VEED Dec 2; Copilot Fusion extended to Dec 31; Gemini early-access banner removed).
- **19 tools updated (`updated: 2026-11-30`, `reviewed: 2026-11-30`):**
  - All 6 June tools: `playwright-mcp` (`v0.0.86`, 7 `--caps`, `--extension`, HTTP/Docker, `playwright-cli` note), `github-mcp-server` (`v2.3.0`, 25 toolsets, Lockdown Mode, Insiders skills, local Docker OAuth), `stripe-mcp` (local `@stripe/mcp` & `@stripe/agent-toolkit` deprecated Nov 4 -> hosted-only `mcp.stripe.com`, 4 dynamic API meta-tools, Jan 11 2027 key cutoff, Dashboard Human Confirmation), `fastmcp` (`v4.2.6`, MCP SDK v2 `MCPServer` rename, 2026-07-28 sessionless protocol, MCP Apps/Skills), `turbopuffer` (native embeddings, v3 engine, Launch $16 / Scale $256 / Enterprise $4,096+ pricing), `pgroll` (ClickHouse acquired Xata Nov 9 2026, `v0.16.3`, PG 14–18).
  - 13 Sept tools: `codex-cli`, `github-copilot`, `coderabbit` (Agent `$1/credit`, Deep Scan, API/MCP), `browser-use` (v1.0 REPL, cloud default, `$1` credit, `$0.06/hr`), `browserbase`, `e2b` (`e2b-dev/runtime`, Enterprise `$2,000/mo`, snapshots/forking/`e2b-desktop`), `mastra`, `lovable`, `base44` (AI model selection starts on Builder, Base Code, Business tier), `bolt` (Bolt Cloud, 2-mo rollover), `v0` (new Free `$5` one-time credits, ChatGPT linking, DeepSec), `replit-agent` (`pricing: "paid"`, Starter retired -> 3-day Core trial, Pro 2-mo rollover, Missions/Desktop), `perplexity` (10,000-file Projects, Enterprise Max $325/seat, Org File Repo retired Oct 1, Sonar -> Agent API, Model Council).

## Verified
- `npm run validate`: 1,067 items valid, 0 errors, 0 warnings on refreshed files (1 pre-existing warning on untouched `guide/best-ai-visibility-tools-2026`).
- `npm run freshness`: 0 overdue Tier-1 or Tier-2 items; 0 hygiene flags across 233 derived-pool items.
- `npm run build`: 4,100/4,100 static pages built cleanly, search index & agent BM25 index rebuilt (`public/search-index.json`, `data/agent-search-index.json.gz`), `check-external-links.ts` OK (1,503 pages, 12,258 off-site anchors, 264 tool pages, 1,137 citations).

## Next / open
- Working tree left uncommitted on `master` per user preference for review.
- Note: `src/content/tools/vanna.md` (currently dated 2026-09-10) should also get the Vanna Cloud shutdown update in the next tool refresh batch.
- Remaining Sept priced tools (`apollo`, `attio`, `bubble`, `clay`, `clearscope`, `close`, `copy-ai`, `deepnote`, `descript`, `emergent`, `factory`, `flowise`, `gamma`, `glide`, `hex`, `vanna`, etc.) are next up in `npm run freshness`.

# Search for Agents (`/.well-known/search` + Discovery) — 2026-11-30 — VERIFIED

Goal: implement Cloudflare's Search for Agents discovery & retrieval convention natively on Vercel without DNS/proxy migration or extra runtime dependencies.

## Done
- **Discovery metadata (`src/lib/seo/agent-search.ts`):** single source of truth for `<meta name="agent:*">` tags (wired into `src/app/layout.tsx` `metadata.other`), YAML `agent:` frontmatter helper, and `/llms.txt` `## Search` section (`src/lib/seo/llms.ts`).
- **Homepage & editorial `Accept: text/markdown`:** added static `src/app/raw/route.ts` + `beforeFiles` rewrite for `/` in `next.config.ts` so `Accept: text/markdown` on `/` returns the site index with YAML `agent:` frontmatter. Editorial `.md` twins (`guide`, `tool`, `glossary`) now include YAML `agent:` frontmatter via `src/app/raw/[...path]/route.ts`; installables (`agent`, `skill`, `command`) and `/llms-full.txt` remain untouched.
- **Chunked BM25 search index (`src/lib/search/build-agent-index.ts`, `src/lib/search/agent-search.ts`, `scripts/build-search-index.ts`):** prebuild splits all 1,066 items into 6,917 code-fence-aware heading chunks (16,775 terms) and writes `data/agent-search-index.json.gz` (3,773 KiB gz, gitignored). Runtime BM25 query engine is decoupled from `src/lib/content/index.ts` and traced explicitly via `outputFileTracingIncludes` in `next.config.ts`.
- **Endpoint (`src/app/.well-known/search/route.ts`):** dynamic `GET` (and `POST` JSON/plain-text fallback since Next.js 16 lacks RFC 10008 `QUERY`) returning retrieved Markdown chunks with canonical URLs, `.md` twins, normalized scores, optional `type`/`limit` filters, CLI install commands for installables, and optional `Accept: application/json`.

## Verified
- `npm run validate` (1,066 items, 0 warnings), `npm run lint`, `npm run typecheck`, `npm run build` (4,096 routes, external-link policy OK).
- `.next/server/app/.well-known/search/route.js.nft.json` includes `data/agent-search-index.json.gz` and 0 `src/content/` files.
- 14 live HTTP checks against `next start` passed (meta tags, homepage + editorial + skill Markdown negotiation, `/llms.txt`, `/llms-full.txt`, 400 validation, BM25 rankings ~10ms warm / ~80ms cold, JSON negotiation, POST fallback, zero-match fallback, prototype-property safety).

## Next / open
- Deploy to Vercel and verify live `https://agentscamp.com/.well-known/search?q=mcp+token+overhead` and `curl -H "Accept: text/markdown" https://agentscamp.com/`.
- Optional follow-ups: upgrade `/search` + `⌘K` to use chunked search, or draft a guide/skill covering `/.well-known/search`.

# Content Quality Audit & Improvement Wave (403 Pages) — 2026-11-28 — VERIFIED (uncommitted)

Goal: audit all 1,066 content files for thin, weak, stale or wrong pages, then fix them with facts re-verified against primary sources.

## Done
- **Audit:** metrics on every file plus a blind full read of 387 pages (flagged pages mixed with random controls). Report and per-page CSV in `docs/content-audit-2026-11-28.md` / `.csv`.
- **Improvement wave (27 writer batches, each in its own worktree):** 100 thin June tool pages rebuilt to the current standard (dated pricing, install steps, limits, alternatives), 40 confirmed thin/stale guides deepened or corrected, 36 unrevised June guides freshness-checked, 6 workflow-essay tool pages rewritten as product profiles, 7 glossary entries rewritten as real definitions, 13 commands/skills/agents made concrete, 37 family installables given proper summaries and when-to-use framing, tool-grant mismatches fixed.
- **Consistency pass (5 agents):** stale facts the writers found on other pages were re-verified at the source and propagated to 91 more pages. No writer report was found false.
- **Hygiene:** all 63 `summary == description` duplicates replaced with real summaries.
- Medians on changed pages: tools 459 → 927 words, guides 1,018 → 1,562. Tool pages under 600 words: 145 → 35.

## Verified
- `npm run validate`: 1,066 items, 0 errors, 0 warnings. `npm run lint`: clean. `npm run build`: passes; external-link policy OK.
- Code snippets were assembled from vendor docs and not executed.

## Next / open
- Not committed. After commit: bump and publish the CLI (66 installables changed), re-run `npm run mirror:build`.
- Owner checks listed in `docs/content-audit-2026-11-28/handoffs/` (LanceDB Cloud status, Cohere Rerank prices, ~20 pages still listing Claude plans without Ultra, `src/content/tools/claude.md` loading as `CLAUDE.md` on case-insensitive disks).
- ~70 unread "evidence-ledger" family pages left as is by owner decision.

# Freshness Sweep (47 → 0 Warnings), 5 Thin Guides & 3 Single-Guide Categories — 2026-11-25 — VERIFIED

Goal: clear all 47 content-validator freshness/hygiene warnings with genuinely verified November 2026 facts, deepen the next 5 thin comparison guides, and unlock the 3 single-guide `noindex` guide categories (`api`, `observability`, `performance`).

## Done
- **Freshness & Hygiene Sweep (47 → 0 warnings across 44 files):**
  - Refreshed all 18 overdue Tier-1 money pages + 6 `reviewed < updated` roundups against live November 2026 vendor pricing, model releases, and ecosystem changes:
    - `llm-api-pricing-2026` & `llm-context-windows-compared`: updated to Claude 5.5 / Fable 5.2 (1M flat across Fable/Opus/Sonnet, Haiku 5.5 at $0.10/$0.50 ≤100K), OpenAI GPT-6 (6.2 Astra/Sol, 6.1 Terra, 6 Luna, 1.05M ctx), Google Gemini 4 (Argon/Carbon/Neon/Hydrogen) + 3.8/3.7 Flash, DeepSeek V4.1 Flash, Mistral Large 4 ($0.70/$2.10), Grok 4.6.
    - `claude-plans-compared-2026`, `claude-cowork-guide`, `claude-knowledge-work-plugins`, `best-ai-tools-for-{founders,designers,marketers,data-analysts}-2026`, `best-ai-sales-tools-2026`: updated for Claude Ultra ($200/mo, formerly Max 20x), Sep 16 Cowork-into-Claude merge, Claude Design Free+in-chat availability, Clari→Salesloft consolidation, and Salesforce Claudeforce mid-Sep beta (37 sales skills).
    - `cursor-vs-claude-code-vs-copilot-vs-windsurf-2026`, `best-claude-code-alternatives-2026`, `best-github-copilot-alternatives-2026`, `ai-coding-agents-cli-2026`, `claude-vs-gpt-vs-gemini-coding`: updated for Cursor X Subscription tiers, GitHub Copilot Sep 28 unified experience + lifetime chat retention, OpenCode Go/PayGo tiers, and GPT-6/Claude 5.5/Gemini 4 coding lineups.
    - `ai-coding-statistics-2026`, `mcp-ecosystem-statistics`, `best-mcp-servers-2026`, `best-open-source-llms-2026`, `best-web-search-apis-for-ai-agents-2026`, `best-llm-inference-providers-2026`, `best-llm-observability-tools-2026`, `best-chatgpt-alternatives-2026`: added Stack Overflow 2026, GitHub Octoverse 2026, DORA 2026 findings; official MCP Registry 65k+ listings & Smithery Oct 31 proxy shutdown; Mistral Large 4 late-Oct open weights release; Perplexity Sonar Sep 27 retirement → Agent API (preserving Context.dev #1, ChatLLM, and fal placements).
  - Cleared all 21 remaining hygiene warnings (`updated === date` → `reviewed` on 4 cornerstones; month-dated 4 vague as-of dates including `tool/qodo`; dated 8 beta/preview claims; backticked/dated 7 dollar figures).
- **Deepened 5 Thin Comparison Guides (`updated: 2026-11-25`):** `v0-vs-lovable` (1,322w total), `litellm-vs-openrouter` (1,266w), `langchain-vs-llamaindex` (1,300w), `ollama-vs-lm-studio` (1,289w), `best-claude-code-agents-skills` (1,200w).
- **Unlocked 3 Single-Guide `noindex` Categories (`guides/api`, `guides/observability`, `guides/performance`):** added 3 evergreen companion guides (`api-rate-limiting-design.md`, `distributed-tracing-opentelemetry.md`, `core-web-vitals-optimization-guide.md`) with bidirectional links from their sibling guides (`idempotency-keys-api-design`, `slo-error-budget-guide`, `web-performance-budgets`).

## Verified
- `npm run validate`: 1,065 items valid, **0 error(s), 0 warning(s)** (down from 47 warnings).
- `npm run lint` & `npm run typecheck`: clean.
- `scripts/build-search-index.ts`: wrote 1,065 records to `public/search-index.json`.
- `npx next build`: 4,091/4,091 static pages built cleanly.
- `npx tsx scripts/check-external-links.ts`: 1,499 pages, 11,988 off-site anchors, OK.
- Built HTML & `sitemap.xml` (1,478 URLs, +6): confirmed `/guides/api`, `/guides/observability`, `/guides/performance` all have `noindex: false` and appear in sitemap alongside all 3 new companion guides; refreshed Tier-1 guides emit `2026-11-25` + `lastReviewed` in JSON-LD.

# Flagship Guide Charts & Architecture Diagrams — 2026-11-25 — VERIFIED

Goal: add publication-grade editorial visuals (0 → 5 original charts/diagrams + 2× shareable PNGs) to the MCP Token Overhead Benchmark and top cornerstone guides.

## Done
- `scripts/generate-charts.ts`: renders all 5 editorial visuals directly to 2× retina PNGs in `public/images/guides/` (`mcp-token-overhead-benchmark.png`, `mcp-stack-comparison.png`, `skills-vs-agents-vs-commands.png`, `how-rag-works-architecture.png`, `multi-agent-orchestration-patterns.png`) aligned with `src/lib/palette.ts`. Data-driven MCP chart reads directly from `docs/benchmarks/mcp-token-overhead-2026-11.json`.
- Embedded PNG visuals (for Google Discover, multimodal AI ingestion, OS-consistent typography, and copy-image shareability) and wired `image:` frontmatter for JSON-LD `TechArticle.image` across `mcp-server-token-overhead-benchmark.md`, `skills-vs-agents-vs-commands.md`, `how-rag-works.md`, and `multi-agent-orchestration.md`.
- Visually inspected all 5 rendered 2× PNGs via headless Chrome; fixed median-line layering, card text wrapping, and track-label spacing before final verification.

# Study #1: MCP Server Token Overhead Benchmark + CLI v0.12.0 & Mirror Sync — 2026-11-25 — PUSHED

Goal: run and publish AgentsCamp's first reproducible link-magnet benchmark study, bump `agentscamp` CLI to `0.12.0`, and sync the `awesome-agentscamp` mirror repo (`agentscamp-library`).

## Done
- `scripts/benchmark-mcp-tokens.ts`: zero-dep MCP JSON-RPC 2.0 (`initialize` → `tools/list`) probe over stdio (`npx`/`uvx`) and Streamable HTTP + exact `tiktoken` (`o200k_base` & `cl100k_base`) tokenization.
- Measured **16 live MCP servers** (183 tools total, 2026-11-25) and archived raw data to `docs/benchmarks/mcp-token-overhead-2026-11.json` (41.5× spread: Ref Context 172 tokens → Supabase MCP 7,143 tokens; median 1,295 tokens/server; 5-server stack = 21,272 tokens / 10.6% of 200K; top 10 individual tools = 6,698 tokens).
- Published cornerstone guide `src/content/guides/mcp/mcp-server-token-overhead-benchmark.md` (with `howtoSteps`, 5 FAQs, 6 takeaways, 6 primary sources, full 16-server table, top-10 tool table, stack math, and reproducible methodology), cross-linked from `best-mcp-servers-2026.md`, `claude-code-mcp-setup.md`, `README.md`, and `scripts/build-mirror-repo.ts`.
- Bumped `cli/package.json` to `0.12.0` (345 bundled installables) and rebuilt `mirror/` (`agentscamp-library`, 1,062 items).

## Verified
- `npm run prebuild` (1,062 valid items, 0 errors, 0 new warnings), `npm run lint`, `npm run typecheck`, `npm run cli:build` (`verify-bundle: OK`, 345 items), `npm run mirror:build` (1,062 items), `npx next build` (4,082/4,082 static pages).
- Verified built HTML, `TechArticle` + `FAQPage` + `HowTo` JSON-LD, enriched `.md` twin, and `sitemap.xml` entry.

# Off-Site Distribution Surfaces & Playbook (#2) — 2026-11-25 — PUSHED

Goal: refresh AgentsCamp's third-party distribution surfaces (GitHub README, npmjs.com CLI README, `awesome-agentscamp` mirror generator) and document the concrete off-site authority, benchmark, outreach, and `@agentscamp` X launch plan.

## Done
- `cli/README.md`: updated stale catalog counts (263 / 58-90-50 / 65-130-61 → **345 installables**: 89 agents, 168 skills, 88 commands) and added flagship guide + `/tools` + `/llms.txt` links for npmjs.com distribution.
- `README.md`: added live counts across all 1,061 resources, a "Popular starting points" block, `Accept: text/markdown` note, and `@agentscamp` X link.
- `scripts/build-mirror-repo.ts`: added flagship guides, `/for`, `/llms.txt`, `/feed.xml`, and `@agentscamp` X link to the generated `awesome-agentscamp` mirror README.
- `docs/offsite-distribution-playbook.md` (local-only): complete playbook covering npm v0.12.0 publish + `awesome-*` PRs, 3 reproducible link-magnet benchmark studies (MCP token overhead, AI search domain citations via `ai-visibility.ts`, web search API benchmark), 20 indie/MCP maintainer outreach targets + template, and a 2-week `@agentscamp` X / Reddit / Show HN / Dev.to canonical syndication calendar.

## Verified
- `npm run lint`, `npm run cli:build`, `cli/scripts/verify-bundle.mjs`, and `npm run mirror:build` all passed cleanly.

# SEO/GEO Growth Wave: Alternatives, Thin Guides, Tool Links & IndexNow — 2026-11-25 — PUSHED

Goal: unlock high-intent `/tools/[slug]/alternatives` pages, deepen the thinnest flagship guides, add contextual body links to all 25 zero-link flagship tools, and fix IndexNow deploy coverage.

## Done
- **#3 Tool Alternatives (`src/content/tools/*.md`, 25 files):** wired verified, same-job `alternativeTo` links across 25 tools (`abbyy-finereader-pdf`, `adobe-podcast`, `boords`, `chrome-devtools-mcp`, `claude-for-excel`, `deepl`, `dovetail`, `elicit`, `glean`, `gong`, `magicschool`, `miro`, `napkin-ai`, `opus-clip`, `pandasai`, `qwen3-vl`, `ragas`, `relume`, `remnote`, plus 1:1 sibling pairs `argilla`/`label-studio`, `dedupe`/`tamr`, `surveymonkey`/`typeform`), flipping **19** `/tools/[slug]/alternatives` pages from `noindex` into the index and sitemap (225 → 244 indexable alternatives pages; sitemap = 1,471 URLs).
- **#4 Thin Guides & Internal Linking (`src/content/guides/**` + `src/content/tools/*.md`):**
  - Deepened the 5 thinnest flagship guides (`best-tts-apis-2026` 776w, `qdrant-vs-pinecone` 855w, `best-stt-apis-2026` 789w, `rag-vs-long-context` 698w, `vllm-vs-ollama` 781w) with concrete architecture trade-offs, decision matrices, failure modes, and `updated: 2026-11-25`.
  - Added tailored contextual in-body internal links to all **25** flagship tools that previously had 0 body links (`aider`, `amp`, `baseten`, `cline`, `coderabbit`, `cody`, `continue`, `figma-mcp`, `gemini-cli`, `goose`, `kilo-code`, `lovable`, `marker`, `openhands`, `playwright-mcp`, `replit-agent`, `swe-agent`, `tabby`, `tabnine`, `v0`, `void`, `warp`, `wave-terminal`, `windsurf`, `zed`) — bringing 0-body-link tools from 25 down to 0.
- **#5 IndexNow Automation (`scripts/submit-indexnow.ts`):** added `/about`, `/contact`, `/topics`, `/for`, `/glossary` to static route tracking; included `/tools/[slug]/alternatives` whenever a tool changes; added `/guides/feed.xml` and `/llms.txt` to discovery endpoints; and added hub-URL refresh when sitewide SEO/layout/site files change.

## Verified
- `npm run validate` (1,061 items, 0 errors, 47 pre-existing warnings), `npm run lint` (0 errors), `npx next build` (4,079/4,079 static pages).
- Built HTML & `sitemap.xml` confirmed all 19 unlocked `/alternatives` pages are indexable and in the sitemap, all 5 deepened guides carry `updated: 2026-11-25`, and `npm run indexnow -- --dry-run` tracks changed tools, alternatives, guides, feeds, and hubs.

# GEO & SEO Quick Wins (Markdown twins, Schema, Hubs, Entity Signals) — 2026-11-25 — PUSHED

Goal: close the highest-impact technical SEO & AI-discoverability leaks left after the 2026-11-24 structure pass.

## Done
- `src/lib/seo/artifact.ts`: enriched `toMarkdownFile()` for editorial types (`guide`, `tool`, `glossary`) with author/dates, tool metadata (`Category`, `Pricing`, `Website`, `Repository`, `License`), `## Key takeaways`, `## Steps at a glance`, and `## Frequently asked questions`, keeping installable `.md` twins unchanged as valid drop-in artifacts.
- `src/lib/seo/jsonld.ts`: mapped non-developer tool categories to Google-supported `SoftwareApplication.applicationCategory` values (`DesignApplication`, `BusinessApplication`, `BrowserApplication`, `MultimediaApplication`, `UtilitiesApplication`; dev tools remain `DeveloperApplication`).
- `src/lib/seo/collections.ts`: filled `TOPIC_OVERRIDES` for all 15 `/topics/[slug]` hubs (110–160 chars), added missing `sales`/`comparisons`/`deals` category overrides and `sales`/`voice` tool-category overrides, broadened default guide category fallback, and updated `toolPricingCollection` (`"{Pricing} AI Tools"`) + `toolAlternativesCollection` (`"AI tools"` instead of `"AI coding tools"`).
- `src/lib/site.ts`, `src/app/layout.tsx`, `src/lib/seo/metadata.ts`, `src/components/layout/Footer.tsx`, `src/app/about/page.tsx`: wired `xHandle: "@agentscamp"` (`twitter:site` across layout/detail/collection metadata), added `https://x.com/agentscamp` and `https://www.npmjs.com/package/agentscamp` to `site.sameAs`, linked X visibly in the footer and `/about`, fixed stale `"official profile linked below"` copy on `/about`, and aligned `authorMetadata.url` with `/about#who-writes-this`.

## Verified
- `npm run validate` (1,061 items, 0 errors), `npm run lint` (0 errors), `npx next build` (4,079/4,079 static pages).
- Built-HTML/body verification: editorial `.md` twins include metadata + takeaways + steps + FAQ while installable `.md` files remain valid YAML artifacts; `llms-full.txt` = 7.23 MB; all 262 tools emit category-matched `applicationCategory`; all checked topic/pricing/sales/voice/alternatives descriptions are 110–160 chars with 0 stale "AI coding" copy; `sameAs`, `twitter:site=@agentscamp`, and `/about` links verified.

# SEO/AEO/GEO structure fixes (code + layout audit) — 2026-11-24 — PUSHED

Audit of templates, metadata/JSON-LD, crawl surface and built HTML. Branch
`seo-structure-fixes`, one commit per group. Owner decisions: numbered listing page URLs;
glossary `<title>` = "What Is {Term}?".

## Done
- A: glossary eyebrow no longer links the 404 `/glossary/term` (157 pages); body `# `
  renders as h2 (3 skills had two h1s); TOC ids slug the rendered heading text (link syntax
  stripped); links moved out of 11 headings in 3 guides (nested `<a>`) + validator error for
  links in headings; `jsonLdHtml()` escapes `<` in all 11 JSON-LD emitters.

- B: numbered listing pages `/<type>/page/N` (34 pages: guides 12, tools 10, skills 6,
  agents 3, commands 3), self-canonical, page-1-only intro/FAQ; pagination renders real
  links while browsing unfiltered (filter/sort keeps client `?page=`); in sitemap.
  Verified in build: every item appears exactly once across its type's pages.
- C: `metaDescription()` fits installables' long artifact `description` to 110–160 chars
  (whole sentences, else word cut) — 211 pages, 0 over 160; titles over 57 chars drop the
  brand suffix (127 pages); glossary `<title>` = "What Is {Term}?" with 55 `seoTitle`
  grammar overrides (a/an, "What Are", casing) — 0 duplicate titles; `/for`, `/tools`,
  `/commands` descriptions under 160. Left for owner: 16 guide titles over 70 on their own,
  16 short (<110) descriptions (see docs/seo-aeo-geo-audit-2026-11.md).
- D: every detail entity's JSON-LD carries `image` (its opengraph-image route; curl'd
  200 image/png without the ?hash for all 6 types); WebPage `lastReviewed` from
  `reviewed`; pages say "Published" unless `updated` is set, plus "Reviewed" when newer
  (`pageDates()` in lib/format); byline + Person url → /about#who-writes-this; breadcrumbs
  drop single-item category crumbs for every type (was tools only).
- E: /glossary uses `listingSeo.glossary` (description, intro, visible FAQ + FAQPage);
  h2 above the card grids (collections + listings); home canonical moved from the layout
  to the home page (404 no longer canonicalizes to /); robots.ts /raw comment corrected.
- Verification fix-ups: TOC now built from the remark parse (a regex fence toggle had
  desynced it); `packaging-and-sharing-skills` had a nested ``` fence that rendered four
  sections as code — outer fence now ````; 4 short command/agent category descriptions
  expanded to 110–160; collection titles over 57 chars also drop the brand suffix.

## Verified
- validate, lint, `next build` pass. Built-HTML check over 1,493 pages: 0 broken internal
  links, exactly one h1 everywhere, 0 nested anchors, 0 TOC ids without a target, every
  JSON-LD block parses, all 1,061 detail entities have `image`, 223 `lastReviewed`, 0
  descriptions over 160, 0 duplicate titles, 404 has no canonical.
- Chrome (playwright-core): /tools page links + Back/Forward, filter on /tools/page/2
  (client paging, clear returns to page 2), sort uses ?sort&page, /guides/page/13 renders
  9 cards; no console errors or hydration warnings.

## Owner follow-ups
- After deploy: Rich Results Test on a guide, a tool, and a glossary page; resubmit the
  sitemap in GSC (34 new /<type>/page/N URLs).
- Author `sameAs` profile URLs.

## Owner follow-ups done (2026-11-24)
- `seo-structure-fixes` fast-forwarded into master and pushed (d4f4e56..1090dc5).
- `seoTitle` on the 16 guides whose titles passed 70 chars (now 49–65; 0 pages over 70).
- `author: Imtiaz Rayhan` on the 29 author-less guides (297/297 guides bylined).
- Miro `seoDescription` rewritten (96 → 156 chars). Rebuilt + HTML checks clean.

# Contact form (/contact) via Resend — 2026-11-23 — LIVE

Goal: a /contact page whose form emails contact@agentscamp.com (a Resend inbox) through the
Resend API, with the submitter's address as Reply-To.

## Plan
- Server Action (src/app/contact/actions.ts) validates with zod, drops honeypot hits, POSTs
  to https://api.resend.com/emails with plain fetch (no SDK dependency). Needs
  RESEND_API_KEY; sender defaults to noreply@agentscamp.com (CONTACT_FROM_EMAIL overrides).
- Client form with useActionState; inline success state; per-field errors.
- Link it: footer, sitemap, About page's Contact section (replaces the personal Gmail).

## Done
- src/app/contact/{page.tsx,ContactForm.tsx,actions.ts,topics.ts}; site.contactEmail in
  src/lib/site.ts; Contact link in the footer; /contact in the sitemap; About's Contact
  section now points to the form and contact@ instead of the personal Gmail.
- Verified: typecheck, eslint, `next build` (/contact prerendered static). On `next start`,
  no-JS form POSTs: bad input → per-field errors with the input kept; honeypot → success
  screen, nothing sent; valid input with a fake key → reached Resend, logged
  `401 API key is invalid`, showed the retry/email fallback message.

## Blocked / next
- Owner added RESEND_API_KEY to Vercel (2026-11-23). Sender is noreply@agentscamp.com, so
  agentscamp.com must be a verified sending domain in Resend; otherwise set
  CONTACT_FROM_EMAIL to an address on a verified domain.
- Deployed (81652b8, live ~9 min after push). A no-JS submit on agentscamp.com/contact
  showed the success screen, which only happens when Resend accepts the send (2xx), so the
  key and sender domain work. Owner to confirm the "Deploy check" email reached the inbox.
- Not tested: the in-browser (JS) submit path (same Server Action).

# Markdown for agents: content negotiation + split llms.txt — 2026-11-22 — DONE

Found: Claude Code's fetch sends `Accept: text/markdown, text/html, */*` (UA
`Claude-User`), but item URLs returned HTML; llms.txt was 313 KB (too big for one fetch).

## Done
- next.config.ts beforeFiles rewrites (bases derived from src/lib/content/paths.ts): an item
  URL requested with `Accept: text/markdown` serves its /raw Markdown twin. `[^./]+` slug
  params keep `.md`, export suffixes, and `/<base>/llms.txt` out. The /raw response adds
  `Vary: Accept` so shared caches can't serve Markdown to browsers.
- llms.txt is now a short map (313 KB → 13 KB): per type, a link to the full per-type index
  plus up to 6 featured items. Per-type indexes at /<base>/llms.txt (22–84 KB, grouped by
  category; no heading when a type has one category), served by src/app/llms-index/[type]
  via an afterFiles rewrite. llms-full.txt unchanged. how-to-use copy updated.
- Verified locally (next start): all 6 types negotiate (Markdown body identical to the .md
  twin); a browser Accept header gets HTML; listings, /alternatives, `.md`, `.agent.md`,
  `.cursor.mdc`, and all llms.txt files are unchanged; unknown slugs 404.
- Built in worktree ../agentscamp-md (branch md-for-agents), because another session was
  working in the main folder at the same time.

# AI-recommendation playbook (Ramp-style) — 2026-11-22 — CODE DONE, awaiting owner keys + review

User shared a summary of Ramp's "get AI to recommend you" experiment. Decided: skip the
AI-only hidden content (user-agent cloaking: against Google spam policy, AdSense risk);
do the open equivalents. Plan: ~/.claude/plans/users-imtiazrayhan-desktop-sc-bright-hopper-of-*.md

## Done
- Part 1, install line in the Markdown copies: `cliInstallCommand(item)` in
  src/lib/seo/artifact.ts (also used by InstallActions.tsx). `toMarkdownFile` adds
  `_Install: \`npx agentscamp add <type>/<slug>\` …_` under the `_Source:_` line for
  agents, skills and commands only. Verified on the built site: 345/345 installables have it
  in their `.md` and in llms-full.txt; guide `.md` unchanged; HTML command unchanged.
  The CLI bundle, mirror and download button use `buildArtifact`, so they're untouched.
- Part 2, `npm run ai-visibility` (scripts/ai-visibility.ts + ai-visibility-questions.json,
  15 starter questions): Claude (SDK, claude-opus-5-5, web_search_20260209, fallbacks
  "default"), OpenAI (Responses API, gpt-6.2-astra, web_search), Perplexity (Agent API
  /v1/agent, effort "fast"; Sonar is now legacy). Deterministic scoring (mentioned / cited
  / cited pages / top domains). Writes docs/ai-visibility/<UTC timestamp>.json (gitignored).
  @anthropic-ai/sdk ^1.12.0 added as a devDependency.
  Verified: typecheck, lint, validate and build pass; no keys → all skipped loudly, exit 1;
  fake keys → each engine stops on 401, error recorded, exit 1.

## Next (owner)
- Add ANTHROPIC_API_KEY / OPENAI_API_KEY / PERPLEXITY_API_KEY to .env.local, then
  `npm run ai-visibility -- --limit 2` (smoke), spot-check one answer, then a full run.
  Use the printed token and search usage to choose daily or weekly.
- Publish CLI 0.11.0 (`cd cli && npm publish`): on 0.10.0, November-wave items fail
  (verified: `skills/model-card-writer` "not found"; `agents/analysis-reviewer` installs fine).
- Part 3: check Vercel Observability / Firewall for AI-bot requests by path (`*.md`,
  llms.txt). If it doesn't show bot × path, next step is a UA-matched proxy.ts → GA4 event.
- Edit the question list to match real GSC queries.

## Blocked
- Real tracker runs need the owner's API keys (none on this machine).

# Content wave 2026-11-22 (50 items, all six types) — COMPLETE LOCALLY, awaiting owner review

User: "let's create more content for the site on all categories." Owner chose ~50 items
(same shape as the October wave). Slate, briefs, packs, handoffs, fact-check logs:
docs/content-wave-2026-11-22/ (gitignored).

## Done
- Hub 1,007 → **1,057 items** (+50): 14 tools (deepseek, grok, mistral-vibe, hugging-face,
  manus, weave, junie, heygen, synthesia, luma, composio, docker-mcp-toolkit, atlassian-mcp,
  taskmaster), 13 guides (5 roundups: best-chatgpt-alternatives-2026 [cornerstone, tier1],
  best-ai-agents-2026, best-ai-avatar-video-generators-2026, best-mcp-gateways-2026,
  best-spec-driven-development-tools-2026; 4 best-claude-skills-for-{observability,
  mcp-development, system-design, codebase-onboarding}; 4 Claude Code guides: headless-mode,
  with-other-models, subagents, checkpoints), 13 glossary terms, 10 installables (skills
  model-card-writer, tts-script-preparer, mcp-server-tester, avatar-video-script-writer,
  spec-writer; agents open-model-scout, spec-implementer; commands model-card,
  test-mcp-server, spec).
- Gap check dropped planned duplicates (best MCP servers / vector DB / eval tools, agent
  frameworks, hooks/plugins guides, role "claude skills for X" guides already existed).
- Research (R1–R6) changed the slate: Le Chat → Mistral Vibe (renamed 2026-05-28); SpaceX
  owns xAI; Manus independent again (assistant category); ChatGPT agent gone (ChatGPT Work);
  Cowork merged into Claude; Junie plugin retiring into JetBrains Air; Luma → "Luma AI"/Luma
  Agents; Hour One history-only; Smithery hosting shut 2026-10-31 (directory only, Arcade.dev);
  Tessl/MetaMCP dropped; Taskmaster MIT+Commons Clause; MCP spec 2026-07-28 stateless +
  Inspector/SDK v2; Claude Code /agents menu removed, `fable` alias.
- Corrections pass: 248 handoff proposals → 222 applied, 7 merged, 14 skipped (log:
  integration-edits-log.md); 110 existing files edited, 36 with `updated: 2026-11-22`
  (incl. smithery.md rewrite, mcp-inspector license Apache-2.0/MIT transition).
- Adversarial fact-check (6 checkers barred from packs): 1,638 claims checked, ~71 fixed
  (FC1 381, FC2 278, FC3 246, FC4 292, FC5 277, FC6 164; logs in factcheck/). Cross-file
  follow-through applied (D-ID consent in ai-avatar glossary).
- Dates: spread 2026-11-09…11-21; W1 pages re-dated to 11-20/21 (cite later-Nov facts);
  `reviewed: 2026-11-22` on all 27 new tools/guides. Luma category → marketing (matches
  runway/kling). docker-mcp-toolkit alternativeTo + portkey (alternatives page indexable).
- Gates: validate 1,057 items, 0 errors, 33 warnings (29 baseline + 4 accurate "reviewed
  predates updated" on pages that got targeted fixes, incl. founders tier-1 kept on its
  09-10 clock); lint + tsc clean; build exit 0 (4,023 static pages, search index 1,057,
  external-link policy OK); all 50 routes + 14 alternatives pages rendered.
- CLI: bundle regenerated (89 agents/168 skills/88 commands = 345, verify OK); 0.10.0 is
  already on npm (2026-11-11), so cli/package.json + lock bumped to **0.11.0**.
- All 8 worktrees removed after copy verification.

## Next (owner)
- Review, then commit/push (public scope = 50 new files + ~110 edited existing files +
  public/search-index.json + cli/package.json + cli/package-lock.json; no AI trailers;
  PROGRESS.md/AGENTS.md/docs stay out unless wanted).
- `cd cli && npm publish` (0.11.0), then `npm run mirror:build` + push the mirror.
- Freshness run is overdue: 6 tier-1 pages 52 days past cadence + 4 "reviewed predates
  updated" pages; skipped items for it: llm-api-pricing-2026 DeepSeek/Grok rows,
  mcp-ecosystem-statistics Smithery count, ElevenLabs "70+ languages" (now 90+).
- Owner decisions: smithery still listed in alternativeTo of mcp-inspector/fastmcp (it is a
  directory now); site schema `modelEnum` lacks Claude Code's new `fable` alias; existing
  installables flagged by FC5: commands/docs/explain-code has no allowed-tools (its
  "never edits" isn't enforced), slo-definer slow-burn rule (3x/6h ticket) differs from the
  SRE workbook (6x/6h page).

## Blocked
- None.

---

# Demand wave for SEO/AEO/GEO (2026-10-21) — COMPLETE LOCALLY, awaiting owner review

User: "create some new content on all sides to bring more seo, aeo, geo traffic".
Decision: demand-first slate chosen from the formats Search Console proved
(tool `/alternatives` pages = 54% of clicks; "best Claude skills for X" = 1.0
clicks/page), not the paused doubling targets. No newer GSC export was on disk.

## Done
- Hub 952 → **1,007 items** (+55): 15 tools (new `browser` tool category),
  14 guides (6 roundups, 4 skills roundups, 4 intent/GEO), 13 glossary terms,
  13 installables (6 skills, 3 agents, 4 commands). Every new tool joins a live
  alternativeTo cluster; every roundup is tagged `comparison` with all covered
  tools in `related`, so the alternatives→guide handoff fires (verified in the
  rendered HTML for comet and granola).
- ~45 existing pages received anchored contextual inbound links (applied from
  the seven writer handoffs with assert-based edits); claude-for-chrome renamed
  "Claude in Chrome" (updated 2026-10-21); stale `#` memory note fixed in
  claude-code-troubleshooting; open-weights glossary parenthetical refreshed;
  `browser` category intro added in src/lib/seo/collections.ts.
- Research (4 agents, primary sources, exact quotes) found slate changes that
  were applied: ChatGPT Atlas retired Aug 9 2026 (page dropped), Sora
  discontinued, Meta → "Muse" models, Qwen3.7-Plus hosted-only, Terminal-Bench
  4.0, LMArena → Arena, Claude Code reads AGENTS.md natively (2.1.277), `#`
  shortcut removed (2.0.70), Cursor dropped .cursorrules from docs, Fathom →
  fathom.ai, SGLang steward RadixArk, ElevenLabs "ElevenAgents".
- Fact checks: every dollar figure sits in an "as of October 2026" sentence
  (build gate); all tool prices/star counts grep-matched to the packs; every
  numeric table token in the two GEO guides matched the pack (one derived sum);
  one unsourced inferred sentence removed (sglang→opik).
- Gates: `npm run validate` = 1,007 items, 0 errors, 23 unchanged baseline
  warnings; lint + typecheck clean; `VERCEL_ENV=development npm run build`
  exit 0 (3,849 static routes; external-link policy OK over 1,389 pages / 246
  tool pages / 820 citations; IndexNow skipped); all 55 new URLs rendered, all
  15 new alternatives pages indexable, sitemap + search index (1,007) updated;
  FAQ/Question JSON-LD present on sampled pages. CLI bundle rebuilt (87/163/85
  = 335 items, verify-bundle OK) and three temporary installs checked.
- Titles added to installables whose slugs contain acronyms (SEO/MCP/llms.txt)
  after the build showed "Seo Technical Auditor"; validate re-run clean.
- All seven authoring worktrees removed after copy verification; research
  packs, manifest and handoffs preserved in docs/demand-wave-2026-10-21/
  (gitignored). Memory: demand-wave-2026-10.md.

## Next (owner)
- Review and commit/push (public scope = 55 new files + edited existing pages
  + collections.ts + public/search-index.json; no AI trailers). PROGRESS.md and
  AGENTS.md stay out unless the owner wants them in.
- `cd cli && npm publish` (bundle current at 335 items), then
  `npm run mirror:build` + push the mirror.
- Freshness: tool pages dated October 2026 enter the derived pool automatically;
  Mistral Large 4 weights and DeepSeek V4.1-Pro were "not downloadable as of
  October 2026" in best-open-source-llms-2026 and need a one-line edit if they
  ship. GSC checkpoint for this wave ~2026-12-01.
- Deferred candidates with demand: Composio, Docker MCP Toolkit, Atlassian
  MCP, Taskmaster, Manus, DeepSeek, Grok, HeyGen/Synthesia, Luma.

## Blocked
- None.

---

# Double all content types — PAUSED (verified through wave 03)

Fixed baseline: 832 entries at master `bca9841`. Target: 1,664, doubling each
original type. Three verified waves added 120 entries. Current: 952; 712 remain.
Do not reset the baseline to 952 or mark the goal complete at this checkpoint.

## Commit and push — 2026-10-08

User authorized committing and pushing the completed content to master.
Content expansion remains paused after the user’s stop request.

- Current master and origin inspected; fetched origin/master.
- Exact scope is 140 public paths: 120 new content files, 19 contextual-link
  edits, and search index. All 120 hashes and 952 search records rechecked.
- Internal AGENTS, docs, and PROGRESS stay unstaged.
- Fresh validation passed at 952 entries (23 unchanged warnings); cumulative
  rendered/artifact checks passed 120 pages, 50 installs and 458 links.
- Staged exactly 140 public paths; index bytes match verified source files.
- Committed exactly 140 public paths as `9fd0d6f`; committed bytes
  match verified source files and commit message has no attribution trailer.
- Pushed `9fd0d6f` to origin/master; direct remote SHA equals local HEAD.
- Only local PROGRESS and untracked AGENTS remain outside the commit.
- Commit/push task complete; content expansion remains paused.


| Type | Start | Current | Target | Remaining |
|---|---:|---:|---:|---:|
| Agents | 69 | 84 | 138 | 54 |
| Skills | 137 | 157 | 274 | 117 |
| Commands | 66 | 81 | 132 | 51 |
| Guides | 242 | 268 | 484 | 216 |
| Tools | 207 | 231 | 414 | 183 |
| Glossary | 111 | 131 | 222 | 91 |
| Total | 832 | 952 | 1664 | 712 |

## Done

- This wave added 48: 3 agents, 8 skills, 3 commands, 14 guides, 12 tools, 8 terms.
  Topics: survey routing, source-grounded visuals, asset catalogs, annotation,
  entity matching, image descriptions, and AI 3D review. Distinct intents and
  original worked examples were checked against the current 952 inventory.
- Cumulative public scope: 120 new Markdown files, 19 existing files with 20
  exact inbound paragraphs,and generated search index (140 public paths).
  No app/schema/CLI implementation,package-version,commit,push or deployment.
- User steering:publication dates are backdated/varied. The120 new entries
  have 53 dates from 2026-08-08 through 2026-10-06; reviewed stays 2026-10-07,
  the actual verification day. Previous 72 changes have date-only byte proofs.
- Research/authoring/review used separate worktrees and clean report inputs.
  Independent final review approves all 48 new bodies and 8 exact inverse
  insertions. Removed 76 repeated W3C-derived words in 5 repairs across 4 files;
  all 30 source caps pass (highest totals190/200 and187/200 including research).
- Final production build passed after repairs: 952 valid entries, 23 unchanged
  baseline warnings,TypeScript, 3,653 static routes and external-link policy
  (1318 pages,231 tools,702 citations). IndexNow skipped with
  `VERCEL_ENV=development`. Root lint and whitespace checks passed.
- Cumulative rendered/output verifier passed all 120 added pages,visible
  summaries/takeaways,canonical/meta,source+FAQ JSON-LD,search/sitemap,exact
  Markdown twins,assigned dates,and 458 contextual edges. CLI build/bundle
  verifier passed 322 artifacts; 50 exact temporary CLI installs passed.
- Root ran 70 literal fixtures from final command blocks on each of Python 3.9
  and 3.12 (140 cases),with unchanged sources. Owner also verified 7 command
  examples and 2 skill examples on each runtime. Previous wave executable
  evidence remains valid; command source hashes are unchanged by prose fixes.
- Resolved private-harness failures:graph inventory used the wrong ID format;
  oldmanifest metadata was optional ; YAML Date needed JSON normalization;
  one sentence-removal guard needed paragraph-ending whitespace. Final gates
  pass. No public implementation changed to accommodate harnesses.
- All120 final hashes and48 independently reviewed hashes were checked.
  Five completed task worktrees were archived thenremoved; only main remains.
  Archived JS/TS files have .txt suffixes to avoidcompiler/lint inputs.

## Evidence

Ignored docs contain the immutable ledger, cumulative manifest/verifier,
final build log, independent review/source counts, both-runtime command
proofs,date-only proofs,integration inverse proofs,source repairs andcleanup.
Key files:`content-doubling-2026-10-07.json`,
`content-doubling-wave-03-manifest.json`,
`content-doubling-wave-03-verification.json`,
`doubling-wave-03-independent-review.json`,
`content-doubling-date-adjustments.json`,and
`doubling-wave-03-final-build.log`. Prior-wave evidence is retained.

## Next

Continue toward every fixed target;712 additions remain. Prioritize remaining
counts proportionally and teach distinct tasks rather than padding.
User's varied-backdate preference persists; do not give every new entry today's
publication date. Review dates must reflect actual source verification.

For >5 files or >2 sources,research via a subagent in an isolated worktree;
start clean authoring from its structured report. HEAD is now 9fd0d6f and includes the complete 952 snapshot.
Use that current commit for any future worktree; the immutable doubling
baseline remains bca9841 (832 entries). Preserve root edits and actual `.claude` formats
and `inherit` model. Do not change taxonomy/architecture. Extend cumulative
120-entry proofs on new waves. Builds use VERCEL_ENV=development to avoid IndexNow.
Keep AGENTS/docs/PROGRESS local. Writing is authorized; release/deploy is separate.

## Blocked

None. Goal remains active because 712 required additions remain.

---

# All content types wave (2026-10-06) — PUSHED TO MASTER

User: create more content on all fronts, not just guides. Continue broader
AI users/teams coverage alongside the coding-agent niche. Target 18 distinct
additions: 3 guides, 3 tools, 3 glossary terms, 3 agents, 3 skills, 3 commands,
subject to actual coverage gaps. No new schema/taxonomy or publishing.

## Done
- Read checkpoints and current workspace: master `3c6dd45`, 814 items;
  only local PROGRESS and AGENTS files differ from pushed content.
- Defined gates: nonduplicative intent, primary product sources, working links,
  real installable/artifact validation, production build and CLI bundle checks.
- Created isolated research worktree; clean authoring follows its report.
- Actual schemas/CLI use Claude Code artifacts (.claude, inherit/sonnet/etc),
  contradicting Codex wording in AGENTS. User informed; preserve actual
  accepted contract, no migration.
- Provisional clusters: customer feedback (Dovetail/thematic analysis), human
  project handoffs (Glean/data lineage), literature workflow (Elicit/evidence
  synthesis). New installables cover distinct review/extraction/count jobs.
- Root CLI dependency check succeeds (own esbuild/typescript present); no
  npm install needed. Final bundle build will use the existing lock/toolchain.
- Thematic authors' site 502 and university repository 403 are excluded as
  fact sources. Research uses reachable narrower primary material.
- Prepare two clean writers with separate worktrees: editorial 9 additions
  plus scoped old links; installables 9 new files only. Root validates combined
  references after both halves are integrated (no temporary stub content).

- Research reports and planned manifest delivered: 18 schema-valid templates,
  explicit ownership, source caps, exact graph and independent fixtures.
- Created isolated editorial and installables authoring worktrees.

- Three guides and all nine installable files drafted in isolated worktrees.
- Root prepared independent rendered/SEO/link/search/sitemap/export/install
  verification runner in ignored docs; published command fixtures running.

- Both writers finalized drafts and direct schema/metadata/graph checks.
- Integrated exactly 18 new files plus 5 contextual paragraphs into master;
  existing content was clean and exact baseline bytes verified before copy.
- Installable writer reports 40 executable normal/failure fixture checks.

- Integrated validate passed: 832 items and 23 unchanged warnings.
- CLI build and verify-bundle passed: 272 items, dist present.
- Root independently executed published commands 12 times; arithmetic,
  duplicates/conflicts, hashes/scoping, structural evidence errors/statuses,
  output guards and source byte preservation passed. Results saved in docs.
- Site compilation and TypeScript passed; static generation running.

- Production build and TypeScript passed: 3,191 static pages; external-link
  policy passed for 1,171 pages / 632 guide citations. IndexNow skipped.
- All 18 pages and exact Markdown twins pass rendered canonical/metadata/
  structured-data/source/sitemap/search checks; 18 contextual edges present.
- Exact 9 CLI bundle artifacts and temporary project installs passed.
- Local verification runner first expected generic Article/object citations;
  inspected actual valid TechArticle/string citations and corrected checker.
  Complete rerun passes; no public markup or architecture fix required.
- Final inventory and evidence: docs/content-wave-2026-10-06-all-fronts-handoff.md.
- Verified integrated bytes match final writers; removed task-only worktrees
  after preserving reports/results. Root content and local notes remain.
- No commit/push/deployment/npm release/mirror changes in this new wave.

- User authorized commit and push to master on 2026-10-07.
- Existing completed validation/build/install evidence reviewed; exact public
  scope confirmed. Internal AGENTS, docs and PROGRESS remain excluded.

- Commit created and pushed: `bca984158e06d427db81c9483c4974f8b8a4dd69`
  (`feat(content): expand workplace AI content across all formats`).
- Exact 24-path commit scope verified: 18 new items, 5 contextual paragraphs
  and generated index. No internal files or AI attribution trailers.
- Remote refs/heads/master verified at exact SHA; local/remote divergence 0/0.
- Only local PROGRESS and untracked AGENTS remain outside published content.

## Next
- Git publication complete. CLI npm release remains separate from this request.

## Blocked
- None. Actual search/citation gains remain unmeasured until publication.

---

# Publish workplace batch + write next batch (2026-10-06) — BOTH BATCHES PUSHED

User authorized committing/pushing the completed guides to master, then
creating more content for broader AI users and teams.

## Done
- Created a scoped content commit containing only 3 guides and 6 inbound links.
- Cherry-picked onto master without merging pending freshness/2026-10.
- Preserved local progress; internal AGENTS/docs remain excluded from commits.

- Master build passed: 811 content records, 3,110 static routes, 23 existing
  warnings (master baseline differs from pending freshness branch).
- Search index adds exactly 3 guides and changes no existing records.
- Added generated index to commit and pushed master: `469fad0`. Remote
  `refs/heads/master` verified as `469fad084595a973f68651f0dc7691d468a4a64d`.
- Created isolated second-batch research worktree from pushed master.
- Second-batch provisional slate: Microsoft 365 Copilot vs ChatGPT for work;
  report-to-presentation workflow; long email thread to reviewed reply.
  Research found distinct gaps; query demand is still hypothetical.
- Official-source caveats under review: current Copilot naming and scope,
  partial app-context features versus broader work grounding, and separate
  PowerPoint creation routes rather than universal file-reference support.

- Second-batch research completed and schema/metadata/hrefs verified.
  Handoff: `docs/content-wave-2026-10-06-batch2-research.md` (10 new official
  source pages, 3 exact article paths, 6 inbound links in 5 existing files).
- Clean authoring worktree created from pushed master `469fad0`.

- Second-batch drafts completed (~1,383 / 1,408 / 1,395 visible body words).
- Root reviewed new guides and all six surgical inbound paragraphs. Existing
  frontmatter unchanged; no false freshness/review-date changes.
- Authoring validation passes: 814 items, 239 guides, 23 unchanged warnings.
  Metadata, source budgets, links and source arrays verified.
- Integrated all eight scoped content files into main workspace.

- Second-batch local production build passes: 3,119 static routes, 814 content
  records, and rendered external-link policy. IndexNow submission skipped.
- Generated index adds exactly 3 new records; no existing records changed.
- Root rendered-output assertions pass: all three titles/descriptions and
  canonicals, visible summaries/fictional examples/tables/prompts, source
  citations, FAQ and HowTo JSON-LD, sitemap/search, and Markdown exports.
- All six inbound anchors and illustrative 75%/70% arithmetic verified.
- User explicitly authorized committing and pushing the second batch.
- Publishing scope reviewed: 3 guides, 6 inbound links in 5 existing files,
  and generated search index. Prior build/render gates pass unchanged.
- Remote fetched before commit; master and origin/master were synchronized.
- Staged exactly 9 public files: 3 new guides, 5 existing pages with 6
  contextual links, and search index. Internal files excluded.
- Committed and pushed second batch: `3c6dd45`. Remote master verified as
  `3c6dd45cfe4edfee1d9be0e8c627c267bbe76a80`; local/remote divergence 0/0.
- No content changed since the passing production build/render checks.
  Existing warnings remain 23; no repeated build was necessary.

## Next
- Both completed content batches are committed and pushed to master.
  No CLI publish needed (guides only). Research and measurement notes are in
  `docs/content-wave-2026-10-06-batch2-research.md`.
- Existing Microsoft Copilot card has a stale license-only warning; report
  flags it for a separate scoped freshness pass. No adjacent facts rewritten.

## Blocked
- None. Query demand remains hypothetical without current Search Console.

---

# New search and AI citation content batch (2026-10-06) — COMPLETE LOCALLY

Scope: first batch of three practical, source-backed guides. User selected
**broader AI users and teams**; prioritize workplace intent and existing gaps.
Use demonstrated historical search demand where relevant. No publishing,
CLI release, architecture changes, or claims of guaranteed traffic.

## Done
- Read project instructions and prior checkpoints. Existing September GSC wave
  says alternatives pages and role-specific skills guides earned clicks.
- Defined gates: real coverage gaps, primary-source verification, working
  internal links, valid metadata, content validation, and production build.
- Baseline `npm run validate` passes: 808 items including 233 guides;
  22 existing warnings. No Search Console connector is available.
- Research agent is auditing coverage and current official sources in its
  isolated worktree; clean authoring will start from its report.
- User selected broader AI users and teams; research redirected to practical
  workplace queries rather than the coding-agent niche.
- Preliminary gaps: ChatGPT Projects versus Claude Projects, verifiable
  document research, and meeting transcripts to decisions/action items.
  Demand for these specific queries is a hypothesis, not measured volume.
- Created isolated research/authoring worktree at
  `/Users/imtiazrayhan/agentscamp-content-wave-20261006` (HEAD 4d652eb).

- Research completed: `docs/content-wave-2026-10-06-research.md` contains
  three exact article paths, verified primary fact packs, source budgets,
  metadata, examples, inbound links, and an optional measurement plan.
- Created separate clean authoring worktree at
  `/Users/imtiazrayhan/agentscamp-content-authoring-20261006`.

- Three guides written and reviewed: ~1,386 / 1,496 / 1,532 visible body
  words, with decision tables, fictional examples, and reusable templates.
- Integrated the three guides and six surgical contextual inbound links.
- Authoring validation passes: 811 items, 22 unchanged warnings. Metadata,
  body hrefs, inline citations, and per-source derivation budgets checked.
- Root typecheck and lint pass. Two temporary freshness warnings were fixed
  before integration (explicit as-of date; no false review-date update).

- `VERCEL_ENV=development npm run build` passes: 3,110 static routes,
  811 search records, and rendered external-link policy checks pass.
  IndexNow explicitly skipped submission; no publish/push/deploy performed.
- One-off rendered-output assertions pass for all three pages: SEO title and
  description, canonical, visible summaries/examples/tables/templates, source
  and FAQ structured data, sitemap/search inclusion, and Markdown exports.
- All six contextual inbound links verified in generated HTML.
- Root review confirmed source-backed claims and clearly fictional examples.

## Next
- Publishing/review is outside this writing task. The three guides and six
  inbound-link edits are in the main workspace; regenerated search index is
  included. No CLI publish is needed (guides-only batch).
- After publication, use the research report's four-week measurement plan
  to record GSC query/page performance and observed AI citations/referrals.
  Current demand estimates remain editorial hypotheses.

## Blocked
- None. Current Search Console analytics unavailable; recorded historical
  evidence is dated and new query opportunities are explicitly hypotheses.

---

# Tier-1 freshness refresh (2026-10-01, unattended) — PR OPEN

Scope: the 18 pages declaring `freshness: "tier1"` (the 8 original money pages
plus the role roundups, the two coding-alternatives cornerstones and the three
Claude plan/Cowork guides). `npm run freshness` was permission-blocked in the
headless run, so scope was read straight from frontmatter; the script's
`hygiene` list was not available (the `npm run validate` warnings stood in).

## Done
- Eight read-only research agents against primary sources; every figure that
  went on a page was then re-read from the raw vendor page or API in the main
  session, because the agents' fetch tool summarises pages and miscounts lists.
- All 18 pages changed and carry `reviewed: 2026-10-01`. Validate (22 warnings,
  one fewer than before) and build green; PR from `freshness/2026-10`.
- Biggest corrections: all three big vendors replaced their flagships in
  September — Claude Fable 5.1 (Sep 1), Opus 5.5 at $4/$20 (Sep 22), Sonnet 5.5
  (Sep 28); GPT-6 Astra / 6.1 Sol / Luna; Gemini 3.8 Flash. DeepSeek V4.1 Flash
  with a price cut (Sep 10), Grok 4.7 (Sep 21), three Fireworks host cells no
  longer serverless, Qwen 3.7 Plus is not open weights. Claude plans: Fable now
  on Team Premium seats, context "up to 1M" on every plan, dead source URL.
  Cowork merging into chat (Sep 16) and moving Pro/Max tasks to the cloud
  (Oct 6). Plugins repo: 121 marketplace entries, sales rebuilt to 36 skills,
  small-business to 44. Devin Desktop removed Cascade (Sep 8); OpenAI's
  proposed Nov 12 cut-off of Cursor is now primary-sourced; Tricentis owns
  Tabnine; clari.com redirects to Salesloft; Salesforce in Claude is in beta.
  Stats: npm MCP SDK 228M, Smithery 17,990, PulseMCP 21,765, JetBrains 2026 and
  Stack Overflow pulse-survey agent numbers.
- Left untouched and flagged in the PR: PyPI figures (pypistats down all day —
  kept with their September 1 label), mcp.so (403), Lovable $600M run-rate
  (press only), Claude Design on Free (Anthropic's own pages disagree),
  HubSpot Breeze → Agent Hub naming, Microsoft 365 Copilot tier renames, the
  11x prices on the sales roundup (verified, but a roundup-price exception).

## Next
- Owner reviews/merges the PR. Next tier-1 run 2026-11-01.
- Watch: Stack Overflow 2026 survey (due "in the next days" per its Sep 30
  post), GPT-5.5 leaving ChatGPT/Codex Oct 14, Copilot default-enablement
  policy Oct 22, Stripe MCP key change Oct 31, OpenAI–Cursor shutoff Nov 12,
  GPT-5.6 Sol promo Nov 21, Sonnet 4.5 retirement Nov 30, Gemini Flash intro
  pricing Dec 31, DeepSeek V4.1 Pro, Zapier Agents shut-off date.
- Tool pages outside tier 1 that this run showed are stale:
  `tools/github-mcp-server` (says 17 toolsets, now 22), `tools/sentry-mcp`
  (repo now resolves to getsentry/toolkit), `tools/tabnine` (Tricentis).

---

# GSC demand wave (2026-09-11) — SHIPPED

30 items plus one template change, chosen from Search Console (Jun 2 → Sep 7).
Tool `/alternatives` pages are the format that wins clicks (over half of all
clicks), followed by the "best Claude skills for X" listicles; head-term
roundups rank but rarely win the click. This wave writes what searchers already
ask us and we answer badly.

## Slate
- 4 intent-fix guides: Jina Reader API reference, Codex CLI sandbox and
  approvals, updating Claude Code, Claude Code slash commands.
- 8 roundups / versus: best Claude Code alternatives (cornerstone), best GitHub
  Copilot alternatives (cornerstone), document parsers for RAG, LLM inference
  providers, LLM observability, web search APIs for agents, Cline vs Kilo Code
  vs Roo Code, Mastra vs LangChain.
- 4 "best Claude skills for X": debugging, refactoring, git, RAG.
- 14 tool pages: 6 coding-context MCP servers (docfork, ref-tools, gitmcp,
  deepwiki-mcp, claude-context, repomix), 4 coding agents (kiro, jules,
  qwen-code, crush), 4 roundup dependencies (brave-search-api, parallel,
  mistral-ocr, cerebras).
- Template: each alternatives page links the comparison guide that covers the
  most of its alternatives (only when it covers two or more).

## Status
- [x] 0. Plan and manifest frozen (local-only `docs/content-roadmap-phase4.md`).
- [x] 1. Research fact packs: all 8 are in. They cover ~82k words of dated,
  primary-sourced facts, each fact labelled PRIMARY, SECONDARY or UNCONFIRMED.
- [~] 2. Authoring: 16 of 30 pages are integrated into the repo:
  - the 4 skills listicles;
  - Cline vs Kilo Code vs Roo Code;
  - 6 MCP tool pages;
  - 4 coding-agent tool pages;
  - Brave Search API and Parallel.

  Still writing: the 3 intent guides, the 2 cornerstones, 4 infrastructure
  roundups, Mastra vs LangChain, the Jina guide, and Mistral OCR and Cerebras.
- [~] Integration: 24 of 30 new pages are in the repo, including the Codex,
  update-Claude-Code, slash-command, observability and Mastra guides. 16
  established pages link to the new ones.
- [~] Corrections: three of four batches reviewed as diffs and applied, 29
  existing pages in all:
  - parsers and inference: 9
  - MCP and observability: 13
  - web search: 7

  Direct fixes:
  - `claude-code-vs-codex-cli`: the retired `untrusted` policy, the
    trust-dependent default, and local models via `--oss`.
  - `ai-coding-agents-cli-2026` (tier 1): Roo's shutdown, Kilo, and Cline
    inference.
  - `mastra`: LangGraph's 1.0 release, which shipped Python and JS together.
  - `llm-cost-latency-engineering`: Helicone's maintenance mode.
  - Exa: an unverified "most-used" claim.
  - A mislinked glossary term.
- [x] 3. Integration complete: all 30 new pages are in (hub 778 → 808), and 55
  existing pages are corrected or relinked. `npm run validate` passes with 0
  errors and 23 warnings (baseline 25). Every new page has inbound body links
  and a 110–160 character meta description.
- Alternatives-page handoff is live. Each alternatives page links the
  comparison that covers the most of its alternatives:

  | Alternatives page | Links to | Covers |
  |---|---|---|
  | `/tools/claude-code/alternatives` | Claude Code cornerstone | 15 of 21 |
  | `/tools/github-copilot/alternatives` | Copilot cornerstone | 8 of 10 |
  | groq, llamaparse, docling, langfuse, tavily, mastra, kilo-code | their new roundups | — |

  Context7's alternatives grew from 6 to 9 and Serena's from 5 to 8.
- Gates on the integrated state all pass:
  - typecheck, lint, design-system checks;
  - `next build`: 3,101 static pages;
  - external-link policy: 1,144 pages.
- The built output was checked with a script:
  - handoffs render on the Claude Code, Copilot and Groq alternatives pages;
  - the Context7 and Serena alternatives pages list the new MCP servers;
  - FAQPage and HowTo JSON-LD are emitted;
  - the sitemap holds all 30 new URLs;
  - the search index has 808 records.
- Note: postbuild runs IndexNow in "changed since HEAD~1" mode even locally.
  Do the final local build before committing, and let Vercel's deploy
  submit the URLs.
- [x] 4. Adversarial fact-check, done. Ten checkers were barred from the
  research packs and the briefs, and re-verified every claim against primary
  sources they fetched themselves:
  - 3,108 claims checked;
  - about 176 corrected, of which 28 were outright false;
  - every corrected copy diff-reviewed and guard-checked before it was
    applied.

  The most consequential catches:
  - Kilo Code has no built-in "Review" agent. Its README says it does, but
    its docs and source code say it doesn't.
  - Devin has no concurrent-session limit.
  - npm installs of Claude Code do auto-update.
  - Mastra has built-in chunking and reranking, and `@mastra/langsmith`
    exists.
  - Together AI offers no free credits.
  - Exa's Research API was retired; Exa Agent is a separate product.
  - Continue's config example used the wrong secrets syntax.
  - Roo Code's table was missing its Orchestrator and checkpoints.
- Corrections D swapped some dollar figures for words, e.g. "four dollars" in
  langfuse-vs-langsmith. A stale fee claim moved to the "fee on credits"
  wording, and exa-vs-tavily no longer quotes prices because its old Exa
  figure was wrong.
- [x] Template change: alternatives pages link the widest-covering comparison
  guide. Typecheck, lint and the design-system gates pass.
- [~] Corrections pass (added mid-wave): research found about 35 existing pages
  that contradict current primary sources. Two editors are making surgical,
  pack-verified fixes, each marked with `updated`. Scope details:
  - Examples: Roo Code shut down (2026-05-15); Kilo rebuilt on OpenCode;
    Continue acquired by Cursor; Amp spun out of Sourcegraph; Codex removed
    `--full-auto` and the `untrusted` policy; Langfuse acquired by ClickHouse;
    Context7's auth header and free tier changed.
  - Why: several of these pages would contradict the new roundups.
- [ ] 3. Integration, inbound links, gates.
- [ ] 4. Adversarial fact-check.
- [x] 5. Shipped in five commits to master:
  - 99aa7b4: the alternatives-page handoff
  - f7e35a7: the 14 new tools
  - 7082fa0: the 16 new guides
  - 8ab3e6c: the corrections to existing pages
  - this log

  Vercel deploys and submits the changed URLs to IndexNow. The mirror sync
  runs after the push. There's no CLI publish, because this wave has no
  installables.

## Swaps
- Docfork → desktop-commander. Docfork shut down on 2026-06-14 and its repo is
  archived.

## Next
**GSC checkpoint around 2026-10-23.** Track the 12 targeted query families.
Success means:
- "claude code alternatives" and "copilot alternatives" reach position 30 or
  better.
- At least half of the families reach position 20 or better.
- Clicks per day are still trending up.

If a family misses, adjust titles and seoTitles only; don't widen the scope.

**CLI republish needed.** These installable fixes ship only through the npm
bundle:
- Skills whose `allowed-tools` don't match what they do: extract-module,
  circular-dependency-breaker, feature-flag-retirer, dead-code-finder, and
  several debugging skills.
- Stale "latest model" references: agent-trajectory-evaluator,
  scaffold-rag-pipeline, hallucination-evaluator.
- changelog-from-prs: missing frontmatter.
- create-slash-command: overstates what `allowed-tools` does.
- Tools mentioned without their current status:
  - Helicone, which is in maintenance mode: set-perf-budget,
    llm-cost-optimizer, prompt-cache-optimizer.
  - AgentOps, whose development has stalled: agent-reliability-reviewer.
  - Phoenix, which is ELv2 rather than open source: llm-observability-engineer.

**Content follow-ups**
- Deepen the thin pages already on page 1: `sandboxing-ai-generated-code`,
  `cursor-vs-windsurf`, `best-tts-apis-2026`.
- Tag `best-rag-frameworks-2026` as a `comparison` and add `tool:` entries to
  its `related`, so it earns the alternatives-page handoff.
- The alternatives meta template (`collections.ts:271`) says "AI coding tools"
  for every category.
- Most skills, agents and commands have no outbound internal body links; they
  would benefit from a related-guides pass.
- The local `scripts/audit-links.ts` is stale. It resolves `related` by bare
  slug and doesn't know `/for/*`. Rely on `npm run validate`.

**Owner action carried over from the sales wave:** CLI `agentscamp@0.9.0` is
still staged. Run `cd cli && npm publish`.

---

# Sales & revenue role path (2026-09-10) — SHIPPED

Two commits. The ninth `/for/<role>` path and the first of the five remaining
Anthropic knowledge-work plugin roles we did not cover. Hub **748 -> 778**.
Six authors wrote in parallel into a scratchpad against a frozen manifest; a
separate adversarial fact-checker then tried to falsify every product claim.

## Shipped
6 guides in `guides/sales` (one cornerstone pillar at 4,079 words), a tier-1
roundup and a versus in `guides/comparisons`, 10 tool pages in a new `sales`
category, 4 skills + 2 commands + 1 agent, 5 glossary terms, 25 existing items
back-tagged. `/for/sales` renders 50 curated items.

## The angle is the Claude surface, not the sales framing
All ten tools ship a first-party MCP server and nine carry a Connectors
Directory listing. No page-one competitor organises around that, and it is what
lets a developer byline carry a sales page without writing sales strategy. The
second wedge is freshness: every listicle ranking today still lists Qualified,
Common Room and Clari as independent going concerns, and all three changed
ownership in 2026.

## The planned installables all cloned Anthropic's plugin — caught and replaced
The approved sketch (prospect-researcher, battlecard-builder,
discovery-call-prepper, outreach-sequence-writer, deal-review-checklist,
prep-call, pipeline-reviewer) duplicated `account-research`,
`competitive-intelligence`, `call-prep`, `draft-outreach` and `pipeline-review`
— shipped free by Anthropic. Replaced with the complement: verify and audit
rather than research and draft (`outreach-claim-checker`,
`cold-email-deliverability-auditor`, `crm-export-auditor`,
`security-questionnaire-responder`, `/check-outreach`, `/audit-crm`,
`agent:sales-engineer`). Max description overlap against 265 existing artifacts
plus Anthropic's nine: 0.18 Jaccard. Four skills, not five — the gate allows
3-5 and a forced fifth collided with `command:seed-data`.

## Four planned tools dropped on verifiable grounds
- **11x** — its own Alice pricing page contradicts itself by $9,000/yr; no MCP.
- **Regie.ai** — no MCP server, no developer docs site at all.
- **Clari** — clari.com carries a banner saying it redirects 2026-09-15.
- **Qualified / Common Room** — acquired by Salesforce and Zoom in 2026.
Replaced with **Unify** and **Nooks**. `outreach.io` now 301s to `outreach.ai`,
so the planned URL would have shipped a redirect on day one.

## The fact-check produced 29 corrections, all applied
The ones that mattered:
- **Close's tool count** was "99 tools, 54 read / 17 safe-write / 28 destructive"
  in ten places, sourced to nothing. Its catalogue lists 117 (67/16/34) and
  Anthropic's directory lists 55. The internal consistency of 54+17+28=99 is
  what made a fabricated number look verified.
- **Clay's endpoint** — we told readers a URL claiming to be it "did not come
  from Clay". Anthropic publishes it in two first-party places.
- **The verification badges ARE machine-readable** (`aria-label="Verified"`), so
  our stated reason for not repeating them was false in ten places. The
  editorial conclusion survives on Anthropic's own disclaimer instead.
- Attio 21 -> 23 (directory) and 50+ -> 41 (docs); Apollo 230M -> 240M+;
  Apollo/Pocus is dated March 2026 on both vendors' pages; Gong's 55% was
  quarterly growth, not ARR growth; Gong's MCP docs are 27 Aug, not 5 Jul;
  ZoomInfo's GTM Studio and Copilot launched May 2025, not 2026.

## Process notes
- **My own brief contradicted the spec on prices.** I told the roundup author to
  include Clay's and Apollo's figures; house precedent is that all three
  existing tier-1 roundups carry zero dollar figures. Stripped, with the insight
  kept and the dated numbers left on the tool pages. Versus guides are mixed
  (`exa-vs-tavily` carries four), so those may keep prices.
- **Never re-invent the validator's regexes.** My pre-integration checker was
  stricter than the repo and produced four false errors on tool pages; the real
  `prose()` strips fenced and inline code before `PRICE`/`AS_OF` run.
- A cornerstone guide needs `reviewed` when `updated` is absent
  (`validate-content.ts:266`) — the only legal route for new content.
- Nested double quotes inside a double-quoted YAML scalar break the loader; that
  and a 400-char summary overrun were the only two self-inflicted build breaks.

## Next
CLI `agentscamp@0.9.0` is staged (263 installables, verify-bundle OK) and
awaits the owner's `cd cli && npm publish`. Mirror synced and pushed.
Remaining uncovered plugin roles: customer support, product management,
finance, legal. Engineering leaders remains the strongest non-plugin candidate.

---

# Engineering sub-paths: /for/ai-engineers, /for/devops, /for/security (2026-09-10) — SHIPPED

One commit, no new content. `/for/developers` carried **547 of 748 items (73%)**
because `scripts/backfill-audience.ts` had tagged every untagged file
`["developers"]` — one indexable audience hub standing in for four distinct
reader personas. Split into three sub-paths that already had the material.

## What went where
- **`ai-engineers` carves** — those items leave `developers`, because a general
  Claude Code user is not the reader for `chunking-strategy-optimizer` or
  `voyage-ai`: `guides/{concepts,evaluation,mlops,vision,voice}`,
  `agents/data-ai`, `skills/data`, every `sdk`/`platform`/`evaluation`/`voice`/
  `observability` tool page, and 29 deep-ML glossary terms. Overlaid (kept on
  both paths): `guides/{advanced,mcp,prompting,api}`, coding-agent tools, and
  28 general AI terms a working developer still gets asked about.
- **`devops` and `security` overlay only** — cross-cutting concerns a working
  developer still wants on their own path, so nothing was taken from them.

Counts after: developers 386 · ai-engineers 258 · devops 52 · security 32.
Founders 71 · marketers 72 · designers 52 · analysts 54 unchanged.

## Notes
- **Adding a role is a registry edit.** Appending an `AudienceDef` to
  `audiences` propagated to nav, footer, `/for`, the homepage strip, sitemap,
  llms.txt, the command palette, static params and the zod enum with no other
  code. The mirror generator and the npm CLI have no audience concept and
  needed nothing; the search index deliberately does not index `audience`, so
  it is byte-identical.
- **`devops` is the first role whose `startHere` is not all guides.** Only two
  guides live in `observability`/`performance`, so it opens
  `skill:github-actions-optimizer` and `agent:sre-engineer`. The type always
  allowed it; nothing had used it.
- **`AudienceDef` gained an optional `title`.** The derived `AI for ${label}`
  read as "AI for AI engineers"; that page is now titled "AI engineering".
  Every other role still derives its title.
- `scripts/tag-audience.ts` applied the 320 frontmatter edits — same textual
  single-line rewrite as `backfill-audience.ts` so gray-matter never
  re-serialises, `--dry-run` first, idempotent (a second run changes nothing).
  A carve never strips a tag an overlay in the same run just granted, which is
  what keeps `sandboxing-ai-generated-code` on all four engineering paths.
- Copy that hardcoded "five" fixed in `RoleStrip`, `/for`, `/how-to-use`,
  `/about`. The homepage filler card stays — 8 roles + filler is a clean 3x3.
- `npm run validate` 0 errors (25 pre-existing freshness warnings), build green,
  lint clean, all eight `/for/*` routes prerender.

## Next
Sales & revenue is the next full role wave (~30 items against the Phase-3 ship
gate) — the first of the five remaining Anthropic knowledge-work plugin roles
we do not cover. Deferred: engineering leaders (best byline fit, needs ~20 new
items), QA (overlaps developers), customer support, finance.

---

# Full UI redesign against the Refactoring UI principles (2026-09-10) — SHIPPED

Twelve commits. The colour rebuild four commits earlier had done the hard part
correctly and then stopped: the token layer ended at colour, so everything
above it was hand-rolled — 26 card-shell strings, 6 h1 recipes, 11 h2 strings,
5 pill shapes, 4 button shapes, 4 reading measures. Audited against all ten
Refactoring UI skills; nine failed.

## What the audit actually found (with numbers, since most of it read as design)
- **Opacity as a palette.** `--primary` had one shade and derived every state
  with /90, /10, /30, /50; the six accents had two and used /5, /10, /30. Two
  measured AA failures fell straight out of it: the footer counts at
  `text-muted-foreground/70` = **3.52:1**, the category counts at `opacity-60`
  = **2.83:1**. A tint also composites differently over a card than over the
  page, so one token rendered as two colours.
- **Elevation was dead.** `--card` over `--background` measured **1.04:1**, so
  the hairline carried all of it and every surface read as a box.
- **No focus indicator on any `<Button>`.** The base class set
  `focus-visible:outline-none` and no variant added a ring, so it suppressed the
  global `:focus-visible` outline. WCAG 2.4.7, on pagination and install.
- **The primary action rendered as tertiary.** On every agent/skill/command page
  the copy-file control was 12px muted text beside a real outline Button,
  because CopyButton had one hard-coded recipe and InstallActions faked a height
  with `className="h-10 px-4"`.
- **15+ hairlines on one guide page.** ContentCard's internal divider alone
  repeated ~24x per listing.
- **Four spacings for one relationship** in the article foot: mt-12/pt-8,
  mt-10/pt-8, mt-10/pt-6, mt-8/pt-6.
- Three dead-end empty states; `/search` stranded people on a lowercase
  `no results for "q"`.

## Done
- **Palette is two layers.** Eight full 50–950 ramps in `:root`, absolute and
  never redefined in `.dark`; ~40 semantic aliases that point at ramp steps and
  are the only thing components touch or dark mode remaps. The old values were
  already sampled from these same Tailwind ramps two steps at a time, so no hue
  changed. 84 foreground/surface pairs verified in both themes.
- Page moves to stone-100 so white can lift (1.04 → **1.09:1**), and
  `--secondary` becomes a real recessed ground at **1.26:1** below the card —
  which is what made the border removal viable. Deleted `--accent`,
  `--destructive`, `--success` (byte-identical to `--primary`) and two radii.
- **New primitives:** `Panel` (26 surfaces), `Eyebrow` + `typography.ts` (two
  heading styles, replacing 11 h2 strings), `PageHeader` (6 h1 + 6 lead
  recipes), extended `Badge` (5 pill shapes), `ContentGrid` with `cols`.
  Deleted `card.tsx`, `skeleton.tsx`, `tooltip.tsx` — all with zero importers —
  and the Radix tooltip dep.
- **Rhythm is a clean doubling:** 16 within a group, 32 between groups, 64
  between regions. NOTE: the first rhythm commit used mt-10/mt-14/py-7/gap-14,
  none of which are on the scale it claimed; the gates caught it afterwards.
- **OG cards** finally left the terminal theme, and `src/lib/palette.ts` is now
  the single source for the literal hex Satori needs.
  `scripts/validate-content.ts` parses globals.css and fails the build if the
  two drift — verified by breaking a value on purpose (exits 1, names both
  sides).
- **`scripts/check-design-system.sh`** — eleven grep gates, every allowance
  numbered with its reason.

## Verification
typecheck + lint + build green; `npm run validate` green at 748 items.
**Link graph identical: 6,654 unique hrefs across 1,051 pages, before and
after, zero non-asset diffs** — the constraint that matters on an
organic-search site. Screenshotted in a real browser in both themes: home,
guides, a guide, an agent detail, the search empty state, the 404.

## Lessons
- Writing the gates found four things the pass had missed, two of them my own
  rhythm contradicting the scale I had just documented. Gates before the
  victory lap.
- A stale `next-server` from 00:17 was holding port 3001, so the first
  screenshot run rendered a CSS-less page against old HTML. Check what owns the
  port before believing a screenshot.

## Not done (deliberate)
- `/glossary` still does not use ContentCard. ~100 terms exist to be scanned
  for one word; card padding would roughly triple the page height. Its real
  inconsistencies were fixed instead.
- The `>|` prompt-cursor logo and mono wordmark stay. Terminal-era, but a brand
  decision rather than a UI-system one.
- Nothing pushed. Deploy, then mirror:build, are the owner's call.

---

# Post-role-paths: recover, fix, fortify, deepen (2026-09-10) — SHIPPED

Seven commits. Everything that did not depend on the October Search Console
checkpoint: the silently broken surfaces, the freshness program, the unfinished
half of the audience layer, and content depth.

## The recovery that mattered most
The monthly freshness job never failed in September. It succeeded, opened
PR #8, and told nobody, because line 27 of the local runner assigned
`status=$?` and `status` is a read-only special variable in zsh, so the shell
died after the work was done but before the notification. That PR sat unmerged
for nine days while tier-1 pages looked 71 days stale. Rebased and merged;
conflicts resolved by keeping master's byline and publish date and recording
the refresh as `updated`, per the /about convention.

## Done
- **Open Graph:** 301 of 1,051 built pages emitted `twitter:card=summary_large_image`
  with no image, including all five role hubs and all 133 alternatives pages.
  Next merges file-convention images per segment and `buildPageMetadata` declared
  an openGraph object with no images key, so nothing was inherited. Collection
  pages now default to the site card; alternatives pages use their parent tool's
  own card. Detail pages keep their per-item generators, which was the
  regression to avoid. Down to one page: Next's internal error boundary.
- **IndexNow** derives from `sitemap()` itself now, so the two cannot drift.
  757 URLs became 1,029, which is the sitemap plus the feed. A changed content
  file also re-pings its category landing.
- Seven one-item category landings noindexed; sitemap 1,035 to 1,028.
- **CI exists**: validate, lint, typecheck, build on push and PR, about 3 minutes.
  Deliberately no gate on search-index.json drift, which regenerates on deploy.
- **Freshness is real.** `freshness` and `reviewed` frontmatter keys;
  `src/lib/content/freshness.ts` holds the shared predicates;
  `npm run freshness` is the tracked queue with `--json` for the local runner
  and `--check-urls` for renames. Tier 1 is declared (15 pages, not derivable:
  all 8 money pages have a year in the title and so do 56 other guides);
  the derived pool is 110 priced tools and year-titled guides, worked
  stalest-first. The gate lives in validate-content.ts because that is the only
  thing that runs on every build: a tool cannot quote an undated price, and a
  tier-1 page 90 days past cadence fails the build, which is how a dead
  scheduler becomes visible next time.
- **All 26 undated tool prices re-verified against the vendor and dated.**
  Real drift found: Flowise archived Aug 13; Amp replaced its entire free-credit
  model; CodeRabbit renamed and repriced every tier and dropped free private
  repos; Greptile added a free tier; Lovable moved to credit tiers with
  expiring rollover; Warp's free tier no longer bundles AI credits; Cartesia's
  phone and SIP left beta. Where a vendor blocked automated reading (Devin 429,
  Tabnine 403, Tavily animates its price) the figure was removed rather than
  re-dated.
- **Audience layer finished:** role pills on detail pages with matching
  schema.org audience, role paths reachable from the command palette, shared
  audience weighted in getRelated, per-role reading orders in llms-full.txt,
  and 486 engineering items back-tagged onto /for/developers behind a 30-per-
  type cap so the page stays a curated entry point.
- **Content depth:** the 5 legacy roundups went from ~534 words to 1,228-1,375
  with tables, verdicts, how-to-choose steps and primary sources; all 81
  glossary terms missing a summary have one, restoring 100% coverage; the last
  16 items with an empty related array now link out. Continue, Ragas and
  Chonkie were exposed as stale by that pass and corrected.

## Deliberately not done
- `reviewed` was NOT backfilled from in-prose as-of dates. Of the 74 items with
  a parseable one, 72 already agree with `updated ?? date`, and the two that
  differ cite a source's date, so writing them would report those pages as
  staler than they are.
- Audience is not a search-index field: it would return 547 flat hits against a
  limit of 12 with nothing to rank them by.
- No new URLs, per the owner's call to favour depth until the checkpoint.

## Next
- The October Search Console checkpoint: per-role query families in
  docs/content-roadmap-phase3.md, plus the GA4 role_select event.
- 22 of 29 head-to-head comparison guides are still under 700 words. That is
  the obvious next depth pass.
- The glossary has no OpenAPI or REST term, which left one skill without a
  glossary link.
- 8 guides still warn on undated dollar figures. They are funding rounds rather
  than prices, so they warn by design, but dating them would clear the noise.

---

# Role paths Wave 2: designers + analysts + tag pass (2026-09-10) — SHIPPED

The audience program is complete. All five role paths are live, the hub stands
at 748 items, and the mirror and CLI bundle are in sync.

## Done (four commits on master)
- **Designers (31):** cornerstone pillar on Claude Design plus guides on Claude
  Code for designers, Figma-to-code through the Figma MCP server, Anthropic's
  design plugin, design-system upkeep, skills and plan choice; a tools roundup,
  an image-generator roundup, and Claude Design versus Figma Make. Tools
  figma-make, framer-ai, canva, midjourney, recraft, ideogram, relume, stitch.
  Five skills, two commands, a design-systems-librarian agent, five glossary
  terms. Uizard was deliberately skipped: no site activity since 2024.
- **Analysts (31):** cornerstone pillar mapping the four Claude surfaces, plus
  Claude for Excel, Claude Code against notebooks and warehouses, a read-only
  Postgres text-to-SQL setup, the data plugin, how to check an AI analysis,
  skills and plan choice; two roundups and a ChatGPT comparison. Tools julius,
  hex, databricks-genie, thoughtspot-spotter, deepnote, pandasai, vanna. Five
  skills, two commands, an analysis-reviewer agent, five glossary terms.
- **Tag pass:** 91 audience tags added to existing guides, tools, glossary
  terms, skills, commands and agents. Role paths now carry 61 items for
  developers, 71 founders, 72 marketers, 52 designers, 54 analysts.
- **Two adversarial fact-check passes** over all four clusters. Real errors
  caught: Surfer's AI tracker does not cover Claude; Copy.ai bundles seats per
  plan; Google's dedicated AI-search reports reached all sites Aug 31 2026, so
  the "aggregate only" line was stale; three Google quotes were not verbatim;
  Vanna's OSS repo was archived Mar 29 2026 and 2.0 replaced train() with agent
  memory; Databricks Genie and peers are consumption-billed; Claude's code
  sandbox has network on by default for Free/Pro/Max; Recraft's free tier grants
  no commercial use. Both plugin pillars had cited stale READMEs (the design
  folder has 7 skills, the data folder 10, neither has a commands directory).
- Mirror rebuilt and pushed (748 items / 256 installable). CLI bundle
  regenerated and verified; cli/README counts updated to 65/130/61.

## Blocked (owner action)
- **`agentscamp@0.8.0` is staged but NOT published.** Run `cd cli && npm publish`
  and complete the npm 2FA one-time password. The version bump, README counts and
  bundle are already committed; prepublishOnly regenerates and verifies.

## Next
- GSC checkpoint in 4 to 6 weeks: watch the per-role query families listed in
  docs/content-roadmap-phase3.md, plus the GA4 role_select event.
- Two vendor claims could not be machine-verified because the pages block
  automated reading (Midjourney's revenue threshold for asset ownership, Canva's
  output terms). Both are attributed to the vendor terms URL rather than stated
  flatly; a manual browser read would harden them.
- The tools freshness tier (open since June) matters more now: 180 tool pages
  carry pricing, and the new consumer-plan page is tier-1 monthly.

---

# Role paths Wave 1: foundation + founders + marketers (2026-09-10) — SHIPPED

79 new items across three commits, taking the hub from 607 to 686. Every role
hub renders from `audience` frontmatter plus a registered start-here sequence.

## Done (three commits on master)
- **Foundation (16):** tool pages for the products every non-dev role compares
  (claude.ai, Claude Cowork, Claude Design, Claude for Excel, Claude in Chrome,
  ChatGPT, Gemini, Perplexity, Gemini Notebook, Microsoft 365 Copilot); guides
  claude-cowork-guide, claude-knowledge-work-plugins, claude-plans-compared-2026
  (the ONLY page that states consumer plan prices, tier-1 monthly, as-of dated);
  glossary claude-cowork, claude-plugins, ai-connectors.
- **Founders (30):** cornerstone pillar claude-code-for-non-developers plus six
  guides, a tools roundup and two versus guides; tools base44, emergent, rork,
  softr, glide, bubble, zapier-agents, lindy; skills/commands/agents under a new
  `product` category; four glossary terms. Lovable, Bolt, v0 and Replit Agent
  moved from `platform` to the new `app-builder` tool category.
- **Marketers (33):** cornerstone pillar claude-code-for-marketers plus seven
  guides, two roundups and two versus guides; tools jasper, copy-ai, surfer,
  clearscope, hubspot-breeze, gamma, descript, opus-clip; five skills, two
  commands and a content-editor agent under `marketing`; five glossary terms
  (GEO, AEO, AI Overviews, llms.txt, brand voice).
- Category landing copy added for every new guide/skill/command/agent category
  and for the assistant, app-builder, automation, design, marketing and
  analytics tool categories (the old template assumed an AI-coding stack).
- An adversarial fact-check pass reconciled cross-file conflicts: plugin count
  (launched with 11 on Jan 30 2026, 17 today), Cowork platforms and plan gating,
  Claude Design research-preview vs beta, Claude in Chrome availability (an
  unverifiable attack-rate stat was replaced with the GA post's figures),
  the NotebookLM to Gemini Notebook rename, Rork's Swift/Kotlin switch, Fable
  availability per plan, Projects on Free (help center vs pricing page both
  cited), Base44 GitHub tier, and Glide credit counts.

## Method that worked
Parallel authors each write into a scratchpad directory against a shared
authoring spec (frontmatter caps, link allowlist, inbound-link rule, "no figure
from memory"), then a lint script checks lengths and schema before anything is
copied into the repo, then one reviewer agent fact-checks the integrated set.
Spec and scripts live in the session scratchpad; the route index generated from
src/content is what keeps cross-batch links from 404ing.

## Next
- Wave 2a designers (32) and 2b analysts (32), then the cross-role tag pass.
- After Wave 2: rebuild the mirror, bump the CLI (new installables in product,
  marketing, design and analytics categories) and republish.
- The marketers fact-check ran as mechanical consistency checks only (the
  reviewer agent hit a rate limit); a full adversarial pass over the marketing
  cluster is still worth running.

---

# Role paths: audience taxonomy + /for/<role> (2026-09-10) — WAVE 0 SHIPPED

Owner direction: position the hub so every role — developers, founders,
marketers, designers, analysts — lands on a relevant page and finds a path to
the guides, tools, skills, agents, and commands that fit their work. Decision:
role paths are curated (not filters), new non-dev content is anchored to the
Claude ecosystem per role plus tool-agnostic roundups, all four non-dev roles
ship in two waves, no new "models" content type, and each role gets a small
set of installables usable on claude.ai, Claude Code, and Cowork.

## Done (one commit on master)
- Content model: `audience: [...]` site field (zod enum sourced from the new
  `audiences` registry entry; unknown slugs fail at load time); `getByAudience`;
  `audienceCollection` (ordered `startHere` sequence + remaining tagged items
  grouped by type, featured-first then newest); `audienceParams`.
- Routes: `/for` (role index, CollectionPage + ItemList via the generalized
  `hubGraph`, which also now serves `/topics`) and `/for/[role]`
  (`CollectionView` + new `RolePath` list slot). A role renders only once it
  has tagged items, like topics.
- Entry points: homepage "Who are you?" `RoleStrip` (GA4 `role_select`), hero
  "start here" now points at `/for`, nav "Start here" (lg+ only — seven links
  wrap at md), how-to-use FAQ answers by role, about copy broadened.
- Sitemap includes `/for` + rendered roles; llms.txt gains a "By role" section
  and a non-dev-assuming intro line.
- Validator: every `startHere` ref must exist, be unique, and carry the tag;
  `/for*` added to valid link routes; empty roles warn.
- Registry: new topic `ai-at-work` (inert until content lands).
- Developers path curated: 49 items tagged (33 guides across getting-started,
  configuration, mcp, skills, troubleshooting, claude-code comparisons; 6 tools;
  4 agents, 4 skills, 2 commands). Validate 0 errors; build green (2,372 pages);
  JSON-LD ItemList order = start-here first; nav screenshot-checked at 768/1024.

## Next
- Wave 1a Foundation (16): tool pages for claude.ai, Claude Cowork, Claude Design,
  Claude for Excel/Chrome, ChatGPT, Gemini app, Perplexity, NotebookLM, M365
  Copilot; guides claude-cowork-guide, claude-knowledge-work-plugins,
  claude-plans-compared-2026 (the one page with plan facts, tier-1); 3 glossary.
  Gates every role roundup (tool-coverage rule now includes claude.ai/ChatGPT).
- Wave 1b Founders (30) → 1c Marketers (33) → mirror sync + CLI 0.8.0.
- Wave 2 Designers (32) → Analysts (32) → cross-role tag pass (~75 edits).
- Full item tables, gates, and query families: docs/content-roadmap-phase3.md
  (local) / the approved plan.
- Dev server on :3001 was running during the production build and now 500s on
  its CSS chunk — restart `npm run dev`.

---

# Alternatives pages deepened, data-only (2026-09-10) — SHIPPED

Assessment: the 133 indexable `/tools/*/alternatives` pages ranked on the
title match alone — two template sentences, a half-empty table (~43% of
license and ~47% of platform cells were "—"), and one clamped-description
card per alternative. Nothing said why a tool was an alternative, and none of
the 35 comparison guides were linked from the pages whose tools they compare.
Owner chose data-only deepening: no schema change, no new copy.

## Done (one commit on master)
- Ranking: direct alternatives (in the tool's own `alternativeTo`) before
  reverse matches, same category first within each; JSON-LD ItemList follows.
- Per-alternative detail list replaces the card grid on this route only
  (`CollectionView` gained an optional `list` slot): full `summary`, pricing,
  license/platforms when present, profile link.
- Head-to-head links: a guide qualifies when it carries the `comparison` tag
  and its `related` names both tools; pairwise guides sort before roundups,
  then guides whose slug names the alternative. 79 pages get links
  (246 of 599 entries).
- "Free and open-source alternatives to X" block only when the page mixes
  free and paid alternatives (83 pages).
- Cline page went from ~200 to ~540 main-content words; Claude Code to ~1,170.
  No FAQPage node (a templated FAQ would be boilerplate).

## Next
- The 4-week GSC re-check should now also watch CTR and average position on
  alternatives pages against the 2026-09-07 baseline.
- Data gap still open: 60 tools lack `license`, 66 lack `os`; a backfill wave
  would fill the table dashes (verify against primary sources).

# Content-first repositioning + audience foundations (2026-09-09) — SHIPPED

Owner decision: AgentsCamp is a content site first (guides, tool directory,
glossary); the npm CLI is a secondary addition. Backed by Search Console
(2026-06-02 → 2026-09-07): content pages earn ~87% of clicks, installables ~2%,
and the best-performing format is the programmatic tool "alternatives" page.

## Done (three commits on master)
- Repositioning: guides lead the type order (nav, footer, bento, palette,
  llms.txt); the hero and homepage route readers to guides and topics instead
  of an install command; detail pages show the summary before install actions
  with the CLI as the last row; `/how-to-use` opens with the guides and ends
  with an optional `#cli` section; the README leads with the site.
- Audience foundations: Imtiaz Rayhan byline on all 163 guides (Person JSON-LD
  → `/about#who-writes-this`), share row on guides (X, LinkedIn, copy link),
  footer follow links (X, GitHub) + npm link + guides-only `/guides/feed.xml`,
  publish dates on guide cards, `track()` GA4 helper wired to copy and share.
  Fixed two latent bugs: RSS autodiscovery only existed on `/` (metadata
  builders replaced `alternates`), and `formatDate` had no timezone (would
  have caused hydration mismatches west of UTC once cards showed dates).
- GSC follow-ups: alternatives pages open with an intro + pricing/license/
  platform comparison table; agents and skills listings hand off to their
  pillar guides; query-led `seoTitle`/`seoDescription` on 10 pages ranking
  7–12 with near-zero CTR (cursor-vs-windsurf, llm-gateways-compared,
  claude-code-settings-permissions, codex-mcp-setup, llm-api-pricing-2026,
  sandboxing-ai-generated-code, codex-troubleshooting,
  ai-coding-agents-cli-2026, baseten, windsurf).
- Deliberately deferred: newsletter/email capture (owner: bring audience and
  make them return first).

## Next
- Push master and the rebuilt mirror (`mirror/` has README + manifest order
  changes staged locally). No CLI republish needed (no installable changes).
- Re-check GSC in ~4 weeks: CTR on the 10 rewritten pages, clicks on
  alternatives pages, and whether `what-are-claude-skills` starts taking the
  "claude skills" impressions from `/skills`.
- Candidate next steps: extend the comparison table pattern to tool category
  pages; a "compare" surface for the versus guides; newsletter once return
  visits are measurable.

# Tier-1 freshness refresh (2026-09-01, unattended) — MERGED 2026-09-10

Scope: the 8 tier-1 pages (pricing, context windows, coding stats, MCP stats,
best MCP servers, CLI agents, Claude/GPT/Gemini, big-4 comparison). No August
run landed, so this covers July 1 → September 1.

## Done
- 5 primary-source research agents (vendor pricing/docs pages, registry and
  GitHub APIs, SEC filings, earnings transcripts, vendor changelogs). All 8
  pages changed; validate + build green; shipped as PR from `freshness/2026-09`.
- Biggest corrections: Sonnet 5 $2/$10 made permanent (Aug 10); Claude Opus 5
  (Jul 24) replaces Opus 4.8 (legacy); GPT-5.6 Sol/Terra/Luna (Jul 9, cut
  twice); OpenAI Priority → Fast mode; OpenAI >272K long-context surcharge
  (was missing); DeepSeek peak/off-peak pricing (Aug 16, big list increase);
  Gemini 3.6/3.7 Flash + 3.5 Flash-Lite; Grok 4.5/4.6 + xAI ≥200K tier;
  hosts (Kimi K3, GLM-5.3, DeepSeek V4 Pro 0813); Mistral Medium 3.5 is
  open-weights not "premium". Stats: Copilot 50M users (Jul 29), SpaceX–Cursor
  closed Aug 14 (8-K), Codex 5M weekly (Jun 2) + 25M "active" (exec post),
  Lovable $500M ARR / $13.3B Series C, Cursor $4B is Forbes not Bloomberg,
  METR Feb-2026 CIs cross zero. MCP: npm 204M / PyPI 319M / Smithery 11,245 /
  PulseMCP 21,982 / AAIF 247 (Aug 13) / GitHub MCP 21 toolsets (not 17).
  Tools: Cursor 3.18 + SpaceX company; Continue joined Cursor (repo
  read-only — was already true July 1, missed); Devin Desktop's Cascade NOT
  retired (our FAQ was wrong); Goose → aaif-goose/goose; o-series legacy,
  dedicated Codex models retired Jul 23; Antigravity no longer "preview".
- Left untouched + flagged: mcp.so ~23k (site 403s automated checks; kept
  with July label); SO 2026 / DORA 2026 not yet published (aggregator "2026"
  numbers are relabeled 2025 — avoided); OpenAI ending Cursor model access
  Nov 12 (CNBC/Bloomberg headlines only, body 403 — not added); Devin Desktop
  BYO keys (no current doc — softened to Cursor-only); Grok 4.3 max output.
- Note: `public/search-index.json` was byte-identical after the build (index
  fields didn't change), so nothing to stage there.

## Next
- Owner reviews/merges the PR. Next tier-1 run 2026-10-01; quarterly "2026"
  sweep is due (last was not run) — consider `/freshness-refresh quarterly`.
- Watch: Haiku 4.5 retirement floor Oct 15, 2026; Sonnet 4.5 Sep 29 (no
  deprecation notice yet); GPT-5.6 Sol promo through Nov 21; Gemini 3.6/3.7
  Flash intro pricing through Dec 31; DeepSeek peak/off-peak windows.

---

# SEO/AEO/GEO audit and content-depth pass (2026-08-07) — IN PROGRESS

## Done
- Inventoried 607 content pages (61 agents, 110 skills, 163 guides, 139 tools,
  53 commands, 81 glossary entries) and the existing metadata, canonical,
  JSON-LD, sitemap, RSS, IndexNow, Markdown-twin, and llms.txt infrastructure.
- Reviewed current first-party guidance from Google Search Central, Bing
  Webmaster, OpenAI, and Perplexity plus the original KDD 2024 GEO paper.
- Confirmed the main opportunity is editorial: guides average ~840 body words,
  no guide reaches 2,500 body words, and only 13/163 guides cite an external
  source. Technical coverage is already strong.
- Shipped the provenance layer (2026-08-25): `/about` editorial-standards page,
  guide `depth` + `sources` frontmatter, a rendered "Sources and further
  reading" section (also in the .md twin), `citation` /
  `publishingPrinciples` / `abstract` in JSON-LD, explicit googlebot robots
  directives, and cornerstone validation gates. Verified via validate + lint +
  build and by inspecting the generated HTML.

## Next
- Cornerstone tier SHIPPED (2026-08-25). Four guides now carry
  `depth: cornerstone`, each with 5 primary sources:

  | Guide | Words (was) |
  |---|---|
  | writing-your-first-skill | 3,007 (1,703) |
  | skills-vs-agents-vs-commands | 2,992 (1,225) |
  | multi-agent-orchestration | 2,969 (1,261) |
  | what-are-claude-skills | 2,146 (913) |

- Gates rebalanced toward verification: 2,000 words (was 2,500) and 5 sources
  (was 3), on the reasoning that word count is the weakest proxy for depth.
- Corrections made during research (all against first-party docs):
  `allowed-tools` is scoped to the invoking turn, not "while active"; the
  skills library count was stale (90+ -> 110); the "December 2025" open-standard
  date was unverifiable against agentskills.io and has been dropped.
- NOTE: the CLI bundles only agents/skills/commands (`build-cli-content.ts`),
  so a guides-only wave needs NO CLI republish. The roadmap's blanket
  "republish after each content wave" should be read as "after each
  installables wave".
- Remaining: mirror sync + push (outward-facing, awaiting owner go-ahead).
- Next candidates if the tier expands: skill-md-reference,
  building-multi-step-workflows, claude-code-skills-best-practices. Keep the
  tier scarce — it is a head-term tier, not a migration target.

---

# Meta description fix: Bing "short description" flags (2026-07-31) — SHIPPED (33ce91d)

Bing Site Scan CSV (12 URLs) was a sample; real scope = every meta description <100 chars.
Threshold inferred at 100 (all flagged pages 67-98; keep new copy 110-160).

## Done
- 4 template strings in src/lib/seo/collections.ts enriched (category, tool-category,
  pricing, alternatives) → all 202 listing pages now 113-158 chars (verified by executing
  the collection fns). Alternatives template shortened so longest tool title (Void, 48ch) fits ≤160.
- 46 detail pages got bespoke `seoDescription` frontmatter (24 commands, 18 tools, 4 guides);
  inserted after the description line, all 100-160 length-gated by script. `description`
  untouched — it IS the installable artifact description; buildArtifact allowlist confirms
  seoDescription never ships in artifacts/CLI.
- npm run validate green (561 items); full npm run build green (785 pages); built HTML spot-checked
  for 7 of the originally flagged pages.

## Next
- Commit + push (deploy), then mirror:build + push mirror, then request Bing re-scan /
  IndexNow resubmit of the 12 flagged URLs.
- If Bing's next scan still flags stragglers sitting at exactly 100-110 chars, nudge those.

---

# Content wave: "claude skills" keyword (2026-07-18) — SHIPPED (waves 1+2)

## Wave 2 (same day) — SHIPPED, commit "SEO: 'claude skills' cluster wave 2…" (ee1fd29)
6 long-tail guides: troubleshooting/claude-skills-not-working, skills/claude-document-skills,
skills/claude-skills-use-cases, ai-safety/are-claude-skills-safe,
skills/agent-skills-open-standard, comparisons/claude-skills-vs-custom-gpts.
Hub at 561; validated first pass, build green, pushed, mirror synced (1793588).
No CLI republish needed (guides aren't bundled).
Web-verified facts used: Workspace Agents = GPTs successor (Apr 22 2026, org plans; NO published
individual-GPT sunset; do NOT cite the "Aug 26" date or pricing); Codex supports Agent Skills
standard (first-party docs); agentskills.io showcase = 44 clients ("40+" citable); verified load
paths Copilot/VS Code/Cursor/Gemini CLI/Codex; .agents/skills = neutral dir; claude.ai skills on
ALL plans incl. Free; anthropics/skills now 17 skills incl. skill-creator; doc skills in Claude
Code (beta) + M365 add-ins; mobile support UNVERIFIED (avoided the claim).

## Done
- 6 new guides in src/content/guides/skills/: what-are-claude-skills (pillar, featured),
  skill-md-reference, how-to-install-claude-skills, claude-skills-on-claude-ai-and-api,
  claude-skills-examples, best-claude-skills-2026
- New skill: src/content/skills/workflow/skill-auditor.md (skipped skill-creator — create-skill command exists)
- New glossary: src/content/glossary/agent-skills.md
- Interlinks: pillar added to related[] of all 6 pre-existing skills guides
- Facts verified against official docs (claude-code-guide agent + claude-api reference):
  no `version` field in spec; full field set incl. when_to_use/paths/context: fork;
  agentskills.io open standard (Dec 2025); API betas + /v1/skills; surfaces don't sync
- validate + full build green (555 items); search index rebuilt
- Committed ("SEO: 'claude skills' cluster…") + pushed master → deploy
- Mirror rebuilt (mirror:build) + committed + pushed (agentscamp-library main)
- Local-only scripts/audit-links.ts: fixed tsc error (item.body possibly undefined) that broke next build

## Blocked (owner action)
- (none — CLI 0.7.2 published to npm 2026-07-31; version bump committed as 1d2149b)

## Next session
- Watch Search Console for the cluster; consider a follow-up "claude skills not working" troubleshooting
  page if impressions warrant (testing-and-debugging-skills partially covers it).

## December 29, 2026 • Claude Plan Picker

- Updated the existing picker and guide. Both standalone links retain the reader's billing, workload, spending and seat choices. Figures travel in URL fragments.
- Checked pricing and API credit eligibility on December 29. The guide keeps December 25 as its last full review date.
- Verified the guide's examples and 528 monthly totals, all seven calculator tests, both guide links, legacy URLs, keyboard input and responsive layouts. Validation, editorial checks, type checking, lint and the local production build passed.

## January 1, 2027 • Daytona v2 sandboxing correction

- Replaced v0 container defaults at three existing URLs. The four-provider guide covers safe execution and cleanup, the profile covers setup and on-demand rates, and the ten-provider comparison covers hardware and idle costs. The two comparisons retain their previous full-review dates.
- Checked virtualization, migration, network policy, timers, persistence, hardware availability and billing against Daytona's documentation. The default Linux guarantees at the on-demand AMD Zen 3 rates total $0.0667 per running hour.
- Checked the published Python example locally with CPython 3.12.14 and daytona 2.24.0 using simulated responses. Success, failure and a queued start each triggered deletion. The client rejected a zero lifetime before sending a request. Hosted execution was outside this test.
- Editorial review, content validation, type checking, lint, the production build with locked dependencies and external-link checks passed. Two search descriptions changed. Verified all three pages at 390 and 1440 pixels, their Markdown versions, canonical URLs, FAQs and sitemap dates locally.
