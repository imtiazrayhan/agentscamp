---
title: "Claude Skills on claude.ai and the API (2027)"
description: "Deploy SKILL.md beyond Claude Code in 2027: claude.ai ZIP upload, GA /v1/skills API, Managed Agents, Agent SDK, MCP Server Skills GA, and portability traps."
author: "Imtiaz Rayhan"
date: 2026-07-18
updated: "2026-12-31"
reviewed: "2026-12-31"
color: "blue"
topics: ["llm-app-dev", "ai-agents-systems"]
tags: ["skills", "claude-api", "claude-ai", "agent-skills", "code-execution"]
featured: false
seoTitle: "Claude Skills on claude.ai and the Claude API (2027)"
seoDescription: "Run SKILL.md on claude.ai, GA /v1/skills API, Managed Agents, Agent SDK & MCP Server Skills GA in 2027—container limits, cache hits, and portability traps."
keywords: ["claude skills api", "claude skills api 2027", "claude ai skills", "v1/skills", "agent skills api", "mcp server skills", "upload skills claude"]
summary: "Updated Dec 31, 2026 for 2027: One SKILL.md travels across Claude Code, claude.ai, GA /v1/skills Messages API, Managed Agents, Agent SDK, and GA MCP Server Skills (default-on Team/Ent Jan 21, 2027)—but execution boundaries differ sharply. Auditing AgentsCamp's 168 skills shows reserved words and networkless container limits break nearly half of raw developer skills unless adapted."
keyTakeaways:
  - "The Skills API and code execution tool are GA (no beta header required); attach skills via the Messages API container parameter, while legacy skills-2025-10-02 headers still return older beta shapes."
  - "December 2026 added a sixth distribution channel: Anthropic promoted MCP Server Skills to GA (default-on for Team/Enterprise Jan 21, 2027), alongside MCP TS SDK 2.6.0 (extensions: [skills]) and Python SDK 2.4.0 (mcp[skills] with SHA-256 verification)."
  - "Real portability audit across AgentsCamp's 168 Claude Code skills (Dec 15, 2026): 0 exceed length/size limits, 1 (claude-settings-auditor) fails the /v1/skills reserved-word ban on 'claude'/'anthropic', and 71 (42.3%) request Bash—requiring review before offline API deployment."
  - "API container hard walls: max 20 skills per request (500 per session on Managed Agents), 30 MB uncompressed per skill, zero internet access, and no runtime pip/npm installs."
  - "Changing the attached skills array invalidates your Messages API prompt cache, and 'latest' mutates silently across your workspace—always pin skver_... version IDs in production."
  - "Sync is strictly one-way and partial: claude.ai skills download into unified Cowork and Claude Code (v2.1.273+) under ~/.claude/skills/synced/, never back up, and the /v1/skills API workspace shares nothing with either."
faq:
  - q: "How do I use Claude Skills with the API?"
    a: "Upload a skill directory or ZIP with POST /v1/skills (client.skills.create in the Python SDK) to get a skill_id and skver_ version ID, then pass it in the Messages API container parameter alongside the code_execution tool. No beta header is needed. Files mount inside the container at /skills/<skill-name>/."
  - q: "Which skills are pre-built on the API and claude.ai?"
    a: "Anthropic includes four Apache-2.0 document skills: pptx, xlsx, docx, and pdf (type: 'anthropic'). They activate automatically on claude.ai when code execution and file creation is enabled; on the API, attach them in container.skills and download generated artifacts through the Files API."
  - q: "Does a claude.ai skill show up in Claude Code?"
    a: "Yes, one-way only. Claude Code v2.1.273+ syncs skills enabled on your claude.ai account down into ~/.claude/skills/synced/ (listed under claude.ai sync in /skills). Local .claude/skills/ files never upload to claude.ai, and the /v1/skills API workspace is completely separate from both."
  - q: "Why do some Claude Code skills fail when uploaded to /v1/skills?"
    a: "Two main causes: reserved words in frontmatter (name cannot contain 'claude' or 'anthropic', which immediately rejects names like claude-settings-auditor) and container isolation (the API sandbox has no internet access and no runtime package installs, breaking any skill that runs curl, gh, npm, or pip install)."
  - q: "Do skills work with the Claude Agent SDK?"
    a: "Yes, straight from disk rather than an upload API. Configure setting_sources=['user', 'project'] to discover ~/.claude/skills/ and .claude/skills/, then pass skills='all' or an explicit allowlist of names."
related: ["guide:what-are-claude-skills", "guide:skill-md-reference", "guide:how-to-install-claude-skills", "guide:claude-code-skills-best-practices", "guide:skills-vs-mcp-servers", "glossary:agent-skills"]
audience: ["developers", "ai-engineers"]
---

Writing a `SKILL.md` that works in Claude Code is easy. Deploying that same skill cleanly to `claude.ai`, the Messages API (`/v1/skills`), Managed Agents, and the Agent SDK is where subtle assumptions break: a skill named `claude-*` gets rejected at upload, a `pip install` or `curl` helper crashes inside an offline sandbox, or swapping one skill in the request array quietly invalidates your prompt cache.

The folder-with-a-`SKILL.md` format really is portable across all five surfaces (new to the format? Start with [What Are Claude Skills?](/guides/skills/what-are-claude-skills)), provided you understand **how each surface deploys files**, **what can execute inside it**, and **where sync stops**.

## Six surfaces, six execution boundaries

| Surface | Delivery mechanism | Sync behavior | Network & package installs | Hard cap |
| --- | --- | --- | --- | --- |
| **Claude Code** | `.claude/skills/` + `~/.claude/skills/` | Pulls one-way from `claude.ai` (`v2.1.273+` → `synced/`) | Full local machine (under your tool rules) | Local disk / context budget |
| **claude.ai** | ZIP upload under Customize > Skills | Pushes down to unified Cowork & Claude Code; never pulls up | Anthropic sandbox (no arbitrary installs) | Workspace / plan caps |
| **Messages API** | `POST /v1/skills` + `container` param | Isolated per API workspace (no sync) | **No internet; no runtime installs** | **20 skills / request** · 30 MB each |
| **Managed Agents** | `skills` field on beta agent object | Isolated API workspace | Session container sandbox | **500 skills / session** |
| **Agent SDK** | Filesystem via `setting_sources` | Git-deployed with your app code | Whatever your agent host permits | Process / context budget |
| **MCP Server Skills** *(GA Dec 2026)* | Exposed by connected MCP server (TS SDK `2.6.0` / Py `2.4.0`) | Live per connected server (default-on Team/Ent Jan 21, 2027) | Server-side / client-verified SHA-256 bundles | Per server & client budget |

## What actually breaks when porting a real skill library to `/v1/skills`

To verify how cleanly real developer skills port from Claude Code to the Claude API, we audited all **168 skills** in AgentsCamp's open-source library (`src/content/skills/`) against Anthropic's `/v1/skills` rules on December 15, 2026:

- **Sizes and lengths passed effortlessly:** 0 of 168 exceeded the 64-character `name` limit, 0 exceeded the 1,024-character `description` cap (longest was 764 characters), and the largest skill file was just **18 KB**—far below the 30 MB uncompressed limit.
- **Reserved-word rejection caught a real skill immediately:** 1 skill (`claude-settings-auditor`) fails `POST /v1/skills` upload validation out of the box because API skill names **cannot contain `claude` or `anthropic`**. Always lint names in CI before batch-publishing a skill repo.
- **Nearly half required shell/tooling review:** **71 of 168 skills (42.3%)** request `Bash` in `allowed-tools`, **70 (41.7%)** are pure read/write/analysis skills with no `Bash`, and **27 (16.1%)** omit `allowed-tools`. Pure file-transform and document skills move straight into `/v1/skills`; any skill that shells out to `npm`, `gh`, `curl`, `pytest` against external services, or `pip install` will fail inside the offline API container unless rewritten around bundled pure-Python helpers and the pre-installed data stack (`pandas`, `numpy`, `scipy`, `scikit-learn`, `matplotlib`, `seaborn`, `openpyxl`, `python-docx`, `python-pptx`, `pypdf`, `reportlab`).

That gives you a clean architectural rule: **skills that transform bundled inputs into output files port across all five surfaces; skills that call networks or local CLIs belong in Claude Code or the Agent SDK.**

## claude.ai: ZIP upload and built-in document skills

On `claude.ai` (web and desktop, supported across Free, Pro, Max, Ultra, Team, and Enterprise):

1. Open **Settings > Capabilities** and enable **Code execution and file creation** (labeled **Create and edit files** in the updated Settings layout). Without it, uploaded skills cannot execute.
2. Zip the skill folder so the folder containing `SKILL.md` sits cleanly at the archive root—not nested inside an extra wrapper directory.
3. Go to **Customize > Skills → `+` → `+ Create skill` → `Upload a skill`**, upload the ZIP, and toggle it on.

On Team plans, skills are enabled by default at the org level; on Enterprise, owners toggle code execution and Skills under **Organization settings > Plugins & skills** and can provision org-wide skills. Anthropic's four built-in document skills—`docx`, `xlsx`, `pptx`, and `pdf` (Apache-2.0 source in `anthropics/skills`)—run automatically whenever code execution is on; see [Claude's Document Skills](/guides/skills/claude-document-skills) for how they structure helper scripts.

## Messages API: GA `/v1/skills` + code execution

Both the Skills API and `code_execution` tool are generally available—no beta header is required. Attach skills in the `container` object alongside the code execution tool, and download generated files via the Files API:

```python
import anthropic

client = anthropic.Anthropic()

response = client.messages.create(
    model="claude-sonnet-5-6",
    max_tokens=4096,
    container={
        "skills": [
            {"type": "anthropic", "skill_id": "xlsx", "version": "latest"},
            {"type": "custom", "skill_id": "skill_01AbCdEfGhIjKlMnOpQrStUv", "version": "skver_01Xz..."},
        ]
    },
    messages=[{"role": "user", "content": "Build a 12-month SaaS unit-economics workbook from the uploaded CSV"}],
    tools=[{"type": "code_execution_20250825", "name": "code_execution"}],
)

for item in response.content:
    if item.type == "bash_code_execution_tool_result":
        result = item.content
        if result.type == "bash_code_execution_result":
            for file in result.content:
                meta = client.files.retrieve_metadata(file_id=file.file_id)
                client.files.download(file_id=file.file_id).write_to_file(meta.filename)
```

*(Note when picking Claude 5.6 models on the Messages API: both `claude-sonnet-5-6` and `claude-opus-5-6` keep adaptive thinking permanently enabled—do not send `thinking: {type: "disabled"}`—and self-serve `claude-opus-5-6` defaults to 30-day abuse-monitoring retention unless your org holds ZDR approval.)*

If legacy code still sends `betas=["code-execution-2025-08-25", "skills-2025-10-02"]` via `client.beta.messages.create`, it continues working **but returns legacy beta response shapes** (epoch timestamps instead of `skver_...` IDs, `display_title` instead of `display_name`). Drop the beta header on new code so you don't parse mixed schemas.

### Managing custom skills and pinning versions

Upload once per workspace via `POST /v1/skills` (directory or ZIP), list with `GET /v1/skills?source=custom`, and publish immutable full snapshots with `POST /v1/skills/{skill_id}/versions`:

```python
from anthropic.lib import files_from_dir

skill = client.skills.create(files=files_from_dir("unit_economics_skill"))
print(skill.id, skill.latest_version_id)

# Publish a full replacement snapshot (not a diff)
version = client.skills.versions.create(
    skill_id=skill.id,
    files=files_from_dir("unit_economics_skill"),
)
```

Two production habits prevent painful incidents:
1. **Never pass `"version": "latest"` in production.** Custom skills are workspace-scoped and any workspace member can publish a new version—pin exact `skver_...` IDs in production and reserve `"latest"` for staging (see [the `SKILL.md` reference](/guides/skills/skill-md-reference) for frontmatter hygiene).
2. **Keep the `container.skills` array stable across requests.** Attaching only the 1–3 skills a workflow needs keeps you under the 20-skill cap and preserves prompt-cache prefix hits—dynamically reshuffling the skills list every call busts your cache.

## Managed Agents and the Claude Agent SDK

### Managed Agents (beta as of December 2026)
In beta as of December 2026 behind the `managed-agents-2026-04-01` header, skills bind directly to the persisted agent definition and load progressively inside the session container (capped at **500 skills per session** across all participating agents):

```python
agent = client.beta.agents.create(
    name="Finance Analyst",
    model="claude-sonnet-5-6",
    system="You produce audited spreadsheet models from raw CSV exports.",
    skills=[
        {"type": "anthropic", "skill_id": "xlsx"},
        {"type": "custom", "skill_id": "skill_01AbCdEfGhIjKlMnOpQrStUv", "version": "skver_01Xz..."},
    ],
)
```

### MCP Server Skills (GA December 2026)

In mid-December 2026, Anthropic promoted **Skills from MCP servers** to general availability (switching to **default-on for Team and Enterprise on January 21, 2027**), letting an MCP server ship workflow skills directly alongside its tools. On the SDK side, **MCP TypeScript SDK `v2.6.0`** (December 17, 2026) registers skills via `new McpServer(info, { extensions: [skills] })` (deprecating `attach()`), and **MCP Python SDK `v2.4.0`** (December 19, 2026) ships the provisional `mcp[skills]` extra where `SkillsClientExtension` checks file sizes and SHA-256 digests on downloaded skill assets. Treat MCP-served skills with the same review rigor as third-party packages—enable only trusted servers before the January 21 org default flip.

### Claude Agent SDK
In the Agent SDK, there is **no upload endpoint**—skills stay versioned files on disk inside `~/.claude/skills/` and `.claude/skills/`, deployed right alongside your app code:

```python
options = ClaudeAgentOptions(
    setting_sources=["user", "project"],  # omitting both disables skill discovery completely
    skills="all",                         # or an explicit list of skill names, or []
)
```

Watch one configuration gotcha: if you set `setting_sources` explicitly and omit `"user"` and `"project"`, zero skills load silently. Tool permissions match Claude Code (`allowed-tools` in frontmatter or `allowed_tools` in query options), with enterprise `allowManagedPermissionRulesOnly` overriding both.

## Treat git as source of truth, every surface as a deploy target

Do not build a workflow assuming automatic cross-surface sync. The only automatic link is **one-way downward**: skills enabled on `claude.ai` download into Cowork and into Claude Code (`v2.1.273+`) under `~/.claude/skills/synced/` when signed into the same account. Claude Code never pushes local skills back up, and `/v1/skills` shares nothing with `claude.ai` or your laptop.

Store every `SKILL.md` in git, validate names (no `claude`/`anthropic` substrings) and offline dependencies in CI, and treat ZIP upload to `claude.ai` and `client.skills.versions.create` as explicit release steps—see the [packaging and sharing skills guide](/guides/skills/packaging-and-sharing-skills) for team distribution patterns.
