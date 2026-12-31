---
title: "Claude Skills vs Custom GPTs (2027): Post-Retirement Guide"
description: "Custom GPTs retired Dec 11, 2026 into skill-backed plugins. Entering 2027, see how Claude Skills compare, what stays live until Feb 28, and how to migrate."
author: "Imtiaz Rayhan"
date: 2026-07-18
updated: "2026-12-31"
reviewed: "2026-12-31"
color: "purple"
topics: ["workflow-prompting", "ai-agents-systems"]
tags: ["skills", "custom-gpts", "comparison", "chatgpt", "claude"]
featured: false
seoTitle: "Claude Skills vs Custom GPTs (2027): Post-Retirement Guide"
seoDescription: "Custom GPTs retired Dec 11, 2026 into skill-backed plugins. Compare Claude Skills vs ChatGPT plugins/skills for 2027 on portability, MCP Skills, and APIs."
keywords: ["claude skills vs custom gpts", "claude skills vs gpts", "custom gpt alternative 2027", "agent skills vs gpts", "custom gpts retired"]
summary: "Updated Dec 31, 2026 for 2027: Custom GPTs retired Dec 11, 2026 (Enterprise/FedRAMP deferrals close Feb 28, 2027), migrating into skill-backed ChatGPT plugins. Meanwhile Anthropic shipped GA MCP Server Skills (default-on Team/Ent Jan 21, 2027) and Agent Plugins 1.1 unified portable hooks across Codex, Copilot, Antigravity, Grok Build, and Kiro. Write workflows once in SKILL.md."
keyTakeaways:
  - "Standard Custom GPTs retired on December 11, 2026 and their pages went dark; only FedRAMP workspaces and Enterprise orgs with approved deferrals retain access until February 28, 2027."
  - "Both platforms converged on the exact same open file format: a folder containing SKILL.md (name + trigger description + Markdown instructions) plus reference files—and Dec 17's Agent Plugins 1.1 began standardizing portable hooks.json across Codex, Copilot, Antigravity, Grok Build, and Kiro."
  - "OpenAI's migration converts GPT instructions into a skill inside a private plugin and copies knowledge files—but custom actions do NOT migrate (you must rebuild them as connected apps or MCP servers)."
  - "Claude Skills span claude.ai, Claude Code (with one-way downward sync from claude.ai), the GA /v1/skills Messages API, and newly GA MCP Server Skills (default-on for Team and Enterprise January 21, 2027)."
  - "The one thing Skills still do not replicate is the old public GPT Store link page—skills solve repeatable team reuse, not one-click consumer discovery."
faq:
  - q: "Are Custom GPTs discontinued?"
    a: "Yes. Standard Custom GPTs retired on December 11, 2026, making GPT configurations and store pages inaccessible (past conversations stay in chat history). Only FedRAMP workspaces and Enterprise workspaces with an approved deferral keep existing GPTs running until February 28, 2027."
  - q: "Can I still create a new Custom GPT?"
    a: "No. Personal ChatGPT accounts (Free, Go, Plus, Pro) and affected Enterprise workspaces (since October 26, 2026) cannot create new GPTs. Build reusable workflows as skills or ChatGPT plugins instead."
  - q: "What happens to a GPT's knowledge files and custom actions during migration?"
    a: "On deferred Enterprise workspaces migrating before February 28, 2027, instructions convert into a skill inside a private plugin, knowledge files copy into reference files, and connected apps carry over—but custom actions and selected models do NOT transfer. Custom actions must be rebuilt as connected apps or custom MCP servers."
  - q: "Can I move an old Custom GPT workflow to Claude?"
    a: "Yes. Put the instructions into SKILL.md with a sharp trigger description in YAML frontmatter, place reference files alongside it in a folder, zip it, and upload under Customize > Skills on claude.ai (or commit it to .claude/skills/ in git). Replace any custom API actions with MCP servers or connectors."
  - q: "Did Custom GPTs ever have API access?"
    a: "No—Custom GPTs were locked inside the ChatGPT UI. Claude Skills upload directly to POST /v1/skills and attach to Messages API requests inside a network-isolated code-execution container."
related: ["guide:what-are-claude-skills", "guide:agent-skills-open-standard", "guide:skills-vs-agents-vs-commands", "guide:skills-vs-mcp-servers", "guide:how-to-install-claude-skills", "guide:claude-skills-use-cases"]
audience: ["founders", "marketers"]
sources:
  - title: "Custom GPT retirement and migration FAQ"
    url: "https://help.openai.com/articles/20001519"
    publisher: "OpenAI"
  - title: "Creating and editing GPTs"
    url: "https://help.openai.com/en/articles/8554397-creating-and-editing-gpts"
    publisher: "OpenAI"
  - title: "GPTs in ChatGPT"
    url: "https://help.openai.com/en/articles/8554407-gpts-in-chatgpt"
    publisher: "OpenAI"
  - title: "Plugins in ChatGPT"
    url: "https://help.openai.com/articles/20001256"
    publisher: "OpenAI"
  - title: "Skills in ChatGPT"
    url: "https://help.openai.com/articles/20001066"
    publisher: "OpenAI"
  - title: "Build skills (ChatGPT and Codex)"
    url: "https://developers.openai.com/codex/skills"
    publisher: "OpenAI"
  - title: "Agent Skills overview"
    url: "https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview"
    publisher: "Anthropic"
  - title: "Use Skills in Claude"
    url: "https://support.claude.com/en/articles/12512180-using-skills-in-claude"
    publisher: "Anthropic"
---

OpenAI settled the "Claude Skills vs. Custom GPTs" debate on **December 11, 2026**, when standard Custom GPTs officially retired and migrated creators toward plugins built on **skills** (only FedRAMP workspaces and Enterprise orgs with an approved deferral retain GPTs until **February 28, 2027**).

That convergence changes how you should author reusable workflows today: **both Claude and ChatGPT/Codex now build on the open `SKILL.md` folder standard.** Writing a workflow once as a plain-text skill folder in git gives you an asset that outlives UI builders and runs across both ecosystems.

## The structural shift: a room you entered vs. a procedure your assistant knows

A **Custom GPT** was a separate sandboxed chat room configured through web form fields—instructions, up to 20 knowledge files (512 MB each), capability toggles, and either connected apps or custom OpenAPI actions (never both). You could only run **one GPT per conversation**.

A **Claude Skill** is a [portable folder containing `SKILL.md`](/guides/skills/what-are-claude-skills): YAML frontmatter telling the model *when* the procedure applies, Markdown instructions telling it *how* to execute, and optional scripts or reference docs. You never "open" a skill—Claude loads multiple matching skills automatically inside whatever conversation or coding session you are already running.

## The same weekly workflow, legacy GPT form vs. portable `SKILL.md`

Consider a routine founder or product-marketing workflow: turning weekly engineering release notes into a concise customer changelog without leaking unshipped dates.

Legacy Custom GPT web-form fields (trapped in OpenAI's UI):

```text
Name:                  Weekly Changelog Editor
Description:           Turns merged PR notes into our weekly customer update.
Instructions:          Write in second person under 400 words. Lead with one
                       customer-facing improvement. End with one docs link.
                       Never promise unshipped dates.
Conversation starters: "Draft this week's customer update from my notes"
Knowledge:             style-guide.pdf, past-issues.docx
Capabilities:          Web search off, image generation off
```

Portable `SKILL.md` folder (diffable in git, usable in Claude and ChatGPT/Codex):

```text
weekly-changelog/
├── SKILL.md
└── references/
    ├── style-guide.md
    └── past-issues.md
```

```markdown
---
name: weekly-changelog
description: Drafts the weekly customer changelog from rough PR notes. Use when asked for a customer update email, weekly changelog, or release digest.
---

# Weekly Changelog

1. Read `references/style-guide.md` before drafting.
2. Write in second person and keep the total issue under 400 words.
3. Lead with the single highest-impact user improvement and end with exactly one link.
4. Never promise future ship dates. If raw notes contain one, flag it and omit it from the draft.
5. Match the cadence and section headers of the last two issues in `references/past-issues.md`.
```

Notice the crucial author trap when porting: a GPT's description was human marketing blurb; a skill's YAML `description` is **the routing trigger**. Leave out the user phrases that signal when the skill applies and the assistant silently ignores it.

## Side-by-side comparison entering 2027 (checked Dec 31, 2026)

| Dimension | Claude Skills | Custom GPTs (Retired) | ChatGPT Plugins & Skills (Replacement) |
| --- | --- | --- | --- |
| Status | Active GA (+ MCP Server Skills GA; default-on Team/Ent Jan 21, 2027) | **Retired Dec 11, 2026** (FedRAMP/deferred Ent until Feb 28, 2027) | Active replacement (+ Agent Plugins 1.1 portable `hooks.json`) |
| Unit format | Plain-text folder (`SKILL.md` + files/scripts) | Hosted web form inside ChatGPT | Open `SKILL.md` standard bundled inside plugins |
| Where it runs | [claude.ai](/tools/claude), [Claude Code](/tools/claude-code), Claude `/v1/skills` API | [ChatGPT](/tools/chatgpt) UI only | ChatGPT & Codex CLI |
| Composition | Multiple skills load in one chat automatically | One GPT per conversation | Multiple skills & connected apps per chat |
| External API calls | Bundled scripts + MCP servers / connectors | Custom actions (broken on migration) | Connected apps or custom MCP servers |
| Sync & distribution | One-way `claude.ai` → Cowork / Claude Code (`v2.1.273+`); API workspace isolated; ZIP/git/Team library/MCP Skills | Link & legacy GPT Store (now dark) | Private by default on migration; plugin directory |
| API access | Yes (`POST /v1/skills`, offline container) | Never existed | Codex / API workflows separately |

Unlike older documentation notes, `claude.ai` skills **do** now sync one-way downward into Cowork and Claude Code (`v2.1.273+`, saved under `~/.claude/skills/synced/`), and Anthropic promoted **MCP Server Skills** to GA in late December 2026 (switching to default-on for Team and Enterprise workspaces on **January 21, 2027**—audit third-party MCP servers before enabling). Local `.claude/skills/` still do not push back up to `claude.ai`, and the `/v1/skills` API remains a separate workspace store. Keep git as your single source of truth. Meanwhile, on the OpenAI/cross-agent side, December 17's [Agent Plugins 1.1](/news/2026-12-17-agent-plugins-1-1-portable-hooks) extended plugin portability past `SKILL.md` to standardized `hooks.json` across Codex, GitHub Copilot, Antigravity, Grok Build, and Kiro (with Anthropic remaining on its native hooks schema).

## What OpenAI replaced Custom GPTs with

OpenAI split the old Custom GPT role across three surfaces:
- **ChatGPT Plugins:** Bundle reusable skills, connected apps, and app templates into one shareable package across ChatGPT plans.
- **ChatGPT & Codex Skills:** Follow the exact [open Agent Skills standard](/guides/skills/agent-skills-open-standard) (`SKILL.md` with `name` and `description`) for Business, Enterprise, Healthcare, Edu, and Codex users, auto-loading when relevant.
- **Workspace Agents:** Governed, scheduled cloud agents for Business, Enterprise, and Edu workspaces—aimed at automated team processes rather than lightweight prompt reuse.

## Still on a deferred Enterprise GPT? Finish migration before February 28, 2027

If your organization sits on a FedRAMP or approved Enterprise deferral, do not wait until February:
1. **Capture 3–4 golden test prompts** (including one edge case) before migrating so you can verify output parity.
2. **Publish pending drafts first**—OpenAI's migrator converts only the latest published version and discards unpublished edits.
3. **Run Migrate to plugin** from *My GPTs*—note the resulting plugin starts **private**, drops the GPT's pinned model, and requires re-sharing with users.
4. **Budget engineering time for Custom Actions:** OpenAI does not migrate custom actions. Replace them with a native connected app or a custom MCP server.
5. **Export a portable `SKILL.md` folder to git:** That single folder gives you a backup that loads directly in Claude (see [how to install Claude skills](/guides/skills/how-to-install-claude-skills)) as well as Codex. If a GPT only existed to hold reference files for one ongoing project, move it to a ChatGPT Project instead.

## Where Skills still lose—and when to skip them

- **No public storefront link:** If you relied on a public GPT Store URL that strangers could click with zero install friction, raw `SKILL.md` files do not replace that distribution channel—publish a ChatGPT plugin or wrap a thin web app around the API instead.
- **No live HTTP inside `/v1/skills` API containers:** An API-attached Claude Skill runs in an offline sandbox with zero internet access. Where a legacy Custom GPT called live webhooks via Actions, pair skills with connectors or [MCP servers](/guides/skills/skills-vs-mcp-servers).

**Bottom line:** Write every repeatable internal workflow as a plain-text `SKILL.md` folder in version control—browse non-engineering examples in our [Claude skills use cases guide](/guides/skills/claude-skills-use-cases). You keep full ownership, version diffs, and portability across Claude and OpenAI's post-GPT plugin stack.
