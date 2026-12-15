---
title: "Claude Code Checkpoints: How /rewind Works and What It Can't Undo"
seoTitle: "Claude Code Checkpoints and /rewind: What Gets Restored"
description: "How Claude Code checkpoints work: what /rewind restores, the five menu actions, the Bash and subagent blind spots, retention limits, and when to use git."
author: "Imtiaz Rayhan"
date: 2026-11-19
updated: 2026-12-15
reviewed: 2026-12-15
color: "green"
depth: standard
topics: ["workflow-prompting"]
audience: ["developers"]
tags: ["claude-code", "checkpoints", "rewind", "undo", "git"]
keywords: ["Claude Code checkpoints", "Claude Code rewind", "Claude Code undo", "Claude Code /rewind", "Claude Code restore code", "Claude Code checkpoint vs git"]
summary: "Claude Code snapshots every turn started by a prompt and tracks edits made by its file tools—plus later Bash changes to those same files. Use /rewind (/undo, /checkpoint, or double Esc) to restore code, conversation, or both, but always run git status afterward because Bash-only files and most subagent edits stay behind."
keyTakeaways:
  - "Every prompt that starts a turn creates a checkpoint; open the rewind menu with /rewind, /undo, /checkpoint, or pressing Esc twice on an empty prompt."
  - "Bash tracking is asymmetric: if Claude edited a file with its Edit/Write tool first, /rewind undoes later Bash mutations to that file—but any file created or modified exclusively by Bash is invisible to /rewind."
  - "Most subagent edits (except foreground forked skills), manual edits made in your editor outside Claude Code, and symlinked/hard-linked files are skipped on rewind."
  - "Checkpoints cap at the 100 most recent turns per session, survive --resume, and get swept from disk after ~30 days of inactivity (configurable via cleanupPeriodDays)."
  - "Never treat /rewind as version control: it cannot undo git push, database migrations, or external API calls—commit to git at milestones and use /branch or worktrees to explore alternatives."
howtoSteps:
  - name: "Open the rewind menu"
    text: "Run /rewind, /undo, or /checkpoint—or press Esc twice with an empty prompt input (from NORMAL mode in vim mode)."
  - name: "Pick the target prompt"
    text: "Select the prompt right before the session went sideways. Each user prompt that initiates a turn corresponds to one checkpoint."
  - name: "Choose the narrowest restore action"
    text: "Select Restore code and conversation, Restore code, Restore conversation, or one of the two Summarize actions. Code restore options appear only if tracked files changed after that checkpoint."
  - name: "Audit untracked leftovers with git"
    text: "Run git status and git diff immediately after rewinding. Files created only by Bash generators, most subagent edits, outside edits, and symlinks will still sit in your working tree."
  - name: "Commit good states to git"
    text: "Once a milestone works, commit it. Session snapshots drop after 100 checkpoints and expire under the 30-day cleanup sweep."
faq:
  - q: "Does /rewind undo Bash commands in Claude Code?"
    a: "Only partially. If Claude already modified a file using its native file-editing tools earlier in the session, /rewind reverts subsequent Bash changes to that exact file too. Any file touched exclusively by Bash (such as a generated SQL migration or build artifact) is untracked and remains on disk—and external side effects like API calls or git push can never be rewound."
  - q: "How long does Claude Code keep checkpoints?"
    a: "Up to the 100 most recent checkpoints per session. Snapshots persist alongside the transcript so /rewind still works after --resume, and a background sweep deletes snapshots roughly 30 days after the session last saved one unless you raise cleanupPeriodDays in settings."
  - q: "Is /undo the same as /rewind?"
    a: "Yes. /undo and /checkpoint are direct aliases for /rewind. Pressing Esc twice on an empty prompt opens the same menu (pressing double Esc while text is in the input box clears the draft instead)."
  - q: "Do Claude Code checkpoints replace git?"
    a: "No. Checkpoints are fast local undo inside one session—capped at 100 turns, blind to Bash-only and subagent files, and purged after 30 days. Commit real checkpoints to git before risky refactors or multi-agent work."
  - q: "Are subagent edits included in checkpoints?"
    a: "Usually not. Standard subagent edits are not captured in the parent session's file snapshots (foreground forked skills are the narrow exception). Always check git status after rewinding a session that delegated work to subagents."
sources:
  - title: "Checkpointing"
    url: "https://code.claude.com/docs/en/checkpointing"
    publisher: "Anthropic"
  - title: "Commands reference"
    url: "https://code.claude.com/docs/en/commands"
    publisher: "Anthropic"
  - title: "Settings reference"
    url: "https://code.claude.com/docs/en/settings-reference"
    publisher: "Anthropic"
  - title: "Environment variables"
    url: "https://code.claude.com/docs/en/env-vars"
    publisher: "Anthropic"
  - title: "File checkpointing in the Agent SDK"
    url: "https://code.claude.com/docs/en/agent-sdk/file-checkpointing"
    publisher: "Anthropic"
  - title: "Use Claude Code in VS Code"
    url: "https://code.claude.com/docs/en/vs-code"
    publisher: "Anthropic"
  - title: "Feature availability by provider"
    url: "https://code.claude.com/docs/en/feature-availability"
    publisher: "Anthropic"
  - title: "Claude Code changelog"
    url: "https://github.com/anthropics/claude-code/blob/main/CHANGELOG.md"
    publisher: "Anthropic"
related: ["guide:claude-code-tips", "guide:parallel-claude-code-worktrees", "guide:claude-code-subagents", "guide:claude-code-headless-mode", "guide:claude-code-vscode-extension", "guide:claude-code-slash-commands", "guide:claude-code-memory-context", "tool:claude-code"]
---

Asking a coding agent to "undo what you just did and try another approach" is one of the fastest ways to waste context and accumulate half-reverted edits. [Claude Code](/tools/claude-code) checkpoints solve that by snapshotting tracked files on every turn so `/rewind` puts both your files and your prompt history back to the exact moment before things went off the rails.

The catch is that `/rewind` has three specific blind spots—Bash-only files, subagent edits, and external side effects—that leave dirty working trees behind if you assume checkpoints behave like `git reset --hard`. The [Claude Code tips guide](/guides/getting-started/claude-code-tips) gives the quick shortcut; below is the exact boundary of what gets restored, what stays untouched, and how checkpoints fit alongside git.

## What a checkpoint actually tracks (and the asymmetric Bash rule)

Every user prompt that starts a turn creates a checkpoint across all supported providers (direct Anthropic API, Bedrock, Vertex, and Foundry). Mid-turn queued messages can show up in the menu tagged `No code restore` when no new turn boundary occurred.

Tracking follows one strict boundary: **Claude Code snapshots files touched by its native file-editing tools (`Edit`, `Write`).** Bash sits halfway across that line:
- **Tracked:** If Claude edits `src/lib/rate-limit.ts` with `Edit` and later runs Prettier or a codemod via Bash against that same file, `/rewind` reverts both the tool edit and the Bash rewrite.
- **Untracked:** If a Bash command creates or modifies a file Claude's file tools never touched—like `prisma migrate dev`, `npm install` updating a lockfile, or a scaffolding CLI writing boilerplate—`/rewind` leaves it sitting on disk.

## Opening the rewind menu and picking the right action

Open the menu with `/rewind`, `/undo`, `/checkpoint`, or by pressing `Esc` twice on an **empty** prompt (from `NORMAL` mode in vim mode; double `Esc` with text in the input box clears your draft instead). If you ran `/clear` earlier in the same process, the menu also surfaces a `/resume <session-id> (previous session)` entry to jump back.

| Action | Files on disk | Conversation context | When to pick it |
| --- | --- | --- | --- |
| **Restore code and conversation** | Reverted | Rewound + original prompt loaded into input | The whole approach went sideways—edit the prompt and re-run cleanly |
| **Restore code** | Reverted | Kept intact | Your agreed design is right, but Claude botched the implementation edits |
| **Restore conversation** | Unchanged | Rewound | The code on disk is good, but follow-up turns polluted context |
| **Summarize from here** | Unchanged | Compresses later turns | Early design context matters; later debugging noise can shrink |
| **Summarize up to here** | Unchanged | Compresses earlier turns | Recent edits matter; older exploration can compact |
| **Never mind** | Unchanged | Unchanged | Abort without touching anything |

Code-restore actions appear only when tracked files actually changed after that prompt. Unlike a manual "please undo" prompt, restoring conversation puts your original prompt back into the input field so you can fix the missing constraint instead of burning turns explaining the mistake. The two Summarize actions act like targeted `/compact` operations without reverting code—see [Claude Code memory and context](/guides/configuration/claude-code-memory-context) for when compaction beats rewinding.

## Four blind spots that leave dirty files behind

Assume `/rewind` will **not** clean up:
1. **Files only Bash touched:** Database migrations, generated OpenAPI clients, `package-lock.json` edits from `npm install`, or shell redirects (`>`).
2. **Most subagent edits:** Delegated [subagent](/guides/configuration/claude-code-subagents) writes generally bypass the parent session's checkpoint table (foreground forked skills are the narrow exception).
3. **Outside edits:** Changes you saved in VS Code or ran in a parallel Claude session are untracked unless they hit files this session already edited.
4. **Symlinks and hard links:** Skipped deliberately, triggering a `Restored the code, but skipped N files` warning.

Checkpoints also know nothing about side effects outside your local filesystem—they cannot reverse `git push`, drop a remote table, or unsend a webhook.

### How those rules collide in a real turn sequence

Suppose in turn 1 you ask Claude to add token-bucket rate limiting to `src/app/api/search/route.ts`. Claude edits the route with its `Edit` tool, then runs `npx prettier --write` via Bash on the same file. In turn 2 you ask for persistence and tests: Claude runs a migration generator through Bash creating `migrations/0042_rate_limits.sql` and delegates test authoring to a subagent creating `tests/rate-limit.test.ts`.

You realize you want sliding-window rate limiting instead, run `/rewind`, pick turn 1, and choose **Restore code and conversation**:
- `src/app/api/search/route.ts` reverts cleanly—including the Prettier rewrite—because `Edit` tracked it first.
- `migrations/0042_rate_limits.sql` **stays on disk** (Bash-only creation).
- `tests/rate-limit.test.ts` **most likely stays on disk** (subagent creation).
- Turn 1's prompt reappears in your input box ready to edit.

Build one non-negotiable muscle memory: **run `git status` immediately after every `/rewind` in any session that touched Bash or subagents**, then remove or reset leftover files before trying again.

## Retention limits, disabling checkpoints, and git hygiene

Checkpoints are ephemeral by design:
- **100-checkpoint cap:** Only the 100 most recent checkpoints in a session retain file snapshots. Long refactoring sessions silently evict early snapshots.
- **Survives resume, swept after 30 days:** Snapshots stay attached across `--resume`, then get deleted roughly 30 days after the session's last save unless you raise `cleanupPeriodDays` in settings.
- **Disabling:** Toggle **Rewind code (checkpoints)** (`fileCheckpointingEnabled`) in `/config`, or export `CLAUDE_CODE_DISABLE_FILE_CHECKPOINTING=1` if you want `/rewind` restricted to conversation-only rollback.

| Job | Best tool | Why |
| --- | --- | --- |
| Fast undo mid-task (Edit/Write mistakes) | `/rewind` | Zero git noise; restores your prompt cleanly for an edited retry |
| Explore Plan B without deleting Plan A | `/branch` or `claude --continue --fork-session` | Branches the conversation while keeping the original thread intact |
| Run two implementations in parallel on disk | [Parallel git worktrees](/guides/advanced/parallel-claude-code-worktrees) | Separate working trees prevent cross-session file collisions |
| Permanent rollback before risky Bash/subagent runs | `git commit` | Captures migrations, lockfiles, subagent edits, and survives forever |

## Troubleshooting: why didn't `/rewind` revert my file?

Check in order:
1. **No code-restore options appeared:** Claude didn't modify any tracked files after that turn (only ran read/Bash commands).
2. **File still dirty:** Only Bash, a subagent, or your external editor touched it—clean up with `git status` / `git checkout -- <file>`.
3. **`skipped N files` warning:** The path is a symlink or hard link.
4. **Old turn missing snapshots:** You crossed the 100-checkpoint session ceiling or the 30-day retention sweep ran.
5. **Code restore unavailable everywhere:** Check `fileCheckpointingEnabled` in `/config` and `CLAUDE_CODE_DISABLE_FILE_CHECKPOINTING` in your shell env.

## VS Code, Agent SDK, and headless CLI rewind

The [VS Code extension](/guides/getting-started/claude-code-vscode-extension) exposes the same workflow directly on message cards: **Fork conversation from here**, **Rewind code to here**, and **Fork conversation and rewind code**.

In the Agent SDK, enable `enableFileCheckpointing` and call `rewindFiles()`. In [headless mode](/guides/configuration/claude-code-headless-mode), Anthropic exposes a hidden CLI flag—verified as of December 15, 2026 on Claude Code `v2.1.340` to remain omitted from `claude --help`—so copy the exact invocation:

```bash
CLAUDE_CODE_ENABLE_SDK_FILE_CHECKPOINTING=true claude -p --resume <session-id> --rewind-files <checkpoint-uuid>
```
