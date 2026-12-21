---
title: "Claude Code Headless Mode: Run claude -p in Scripts and CI"
seoTitle: "Claude Code Headless Mode (claude -p): Flags, Output, Permissions"
description: "Run Claude Code headless with claude -p: --bare security, Manual vs auto permission defaults, JSON output fields, exit-code traps, sessions, and CI patterns."
author: "Imtiaz Rayhan"
date: 2026-11-11
updated: 2026-12-15
reviewed: 2026-12-15
color: "green"
depth: standard
topics: ["workflow-prompting", "devops-infra"]
audience: ["developers", "devops"]
tags: ["claude-code", "headless", "non-interactive", "ci", "automation", "cli"]
keywords: ["Claude Code headless mode", "claude -p", "Claude Code non-interactive mode", "Claude Code output-format json", "Claude Code --bare", "Claude Code in CI"]
summary: "Running claude -p executes Claude Code's full agent loop headlessly and exits, but scripts fail in three predictable ways: -p defaults to manual mode instead of interactive auto mode, omitting --bare executes untrusted repo hooks with no trust prompt, and runtime failures print to stdout. Use --bare, --permission-mode dontAsk, and narrow --allowedTools."
keyTakeaways:
  - "Verified on Claude Code v2.1.340 (Dec 2026): --permission-mode accepts acceptEdits, auto, bypassPermissions, manual, dontAsk, and plan—and claude -p defaults to manual (denying unapproved tool calls) while interactive sessions start in auto."
  - "Always pass --bare on untrusted repos and CI checkouts: plain claude -p runs .claude/settings.json hooks and .mcp.json servers with zero trust dialog. Note that --bare skips user/project/plugin hooks (org managed hooks still run) and disables OAuth/keychain auth."
  - "Check both exit status and stdout JSON: invalid flags print to stderr, SIGTERM exits 143, but in-run errors (such as missing auth) print to stdout—and long subagent commands can let -p exit 0 early unless BASH_DEFAULT_TIMEOUT_MS is raised."
  - "With --output-format json, rely on result, session_id, total_cost_usd (client-side estimate), and structured_output (with --json-schema); read extra SDK result fields like subtype or modelUsage defensively."
  - "Mind the syntax trap in --allowedTools: Bash(git diff *) matches git diff with or without args, whereas missing the space (Bash(git diff*)) accidentally allows git diff-index."
  - "Stay on claude -p for shell/CI glue and non-JS/Python languages; move to the Python or TypeScript Agent SDK once you need programmatic canUseTool approval callbacks."
howtoSteps:
  - name: "Verify the prompt completes in one pass locally"
    text: "Run claude -p \"your task\" on a clean branch first. Any prompt that would ask a clarifying question interactively will either stall or guess wrong in CI."
  - name: "Pick structured output for scripts"
    text: "Use default text for human logs, --output-format json for result/session_id parsing, stream-json --verbose for live CI progress, or --json-schema when downstream code validates the shape."
  - name: "Isolate with --bare and explicit API credentials"
    text: "Pass --bare so untrusted repo hooks, plugins, MCP servers, and CLAUDE.md are skipped, and supply ANTHROPIC_API_KEY or an apiKeyHelper in --settings (bare mode never reads OAuth or keychain tokens)."
  - name: "Lock down tools and fail closed on prompts"
    text: "Combine --permission-mode dontAsk with exact --allowedTools rules such as \"Bash(npm test)\" \"Read\" so unexpected actions deny immediately."
  - name: "Cap turns and spend with headroom"
    text: "Set --max-turns and --max-budget-usd (leaving buffer, since spend can cross the threshold mid-turn)."
  - name: "Check both exit code and output payload"
    text: "Fail the job on non-zero exit AND inspect stdout/JSON for auth or structured-output failures before trusting downstream artifacts."
faq:
  - q: "Is Claude Code headless mode the same as non-interactive mode?"
    a: "Yes. Developers call it headless mode; Anthropic's docs call it non-interactive mode (Run Claude Code programmatically). Both mean running claude -p (--print), which runs the full Agent SDK loop from the CLI, prints the final response, and exits."
  - q: "Why does a prompt that works interactively get denied in claude -p?"
    a: "Because the default permission modes diverge. Interactive terminal sessions start in auto mode, whereas claude -p and Agent SDK runs start in manual mode when no --permission-mode is passed—denying any tool call that would require confirmation unless allowed via --allowedTools, a hook, a callback, or --permission-prompt-tool."
  - q: "Does claude -p load CLAUDE.md, hooks, and MCP servers?"
    a: "Yes unless you pass --bare—and dangerously, without any workspace trust dialog. On a cloned fork or untrusted PR branch, plain claude -p executes .claude/settings.json hooks and connects .mcp.json servers immediately. Pass --bare in CI to skip project/user/plugin hooks, skills, MCP servers, auto memory, and CLAUDE.md (organization managed hooks still run)."
  - q: "What does claude -p --output-format json return?"
    a: "Structured JSON containing result, session_id, total_cost_usd (client-side estimate, not your invoice), per-model cost metadata, and structured_output when --json-schema succeeds. Extra fields documented on the Agent SDK result type (subtype, is_error, num_turns, modelUsage) may appear, so parse them defensively."
  - q: "How do I continue a headless Claude Code session?"
    a: "Capture session_id via jq -r '.session_id' from JSON output and pass --resume \"$session_id\" on the next claude -p call. Using claude -p --continue resumes the most recent run in the directory (including prior -p, SDK, and /loop sessions); add --fork-session to branch without mutating the original."
sources:
  - title: "Run Claude Code programmatically"
    url: "https://code.claude.com/docs/en/headless"
    publisher: "Anthropic"
  - title: "CLI reference"
    url: "https://code.claude.com/docs/en/cli-reference"
    publisher: "Anthropic"
  - title: "Permission modes"
    url: "https://code.claude.com/docs/en/permission-modes"
    publisher: "Anthropic"
  - title: "Configure permissions"
    url: "https://code.claude.com/docs/en/permissions"
    publisher: "Anthropic"
  - title: "Authentication"
    url: "https://code.claude.com/docs/en/authentication"
    publisher: "Anthropic"
  - title: "Best practices for Claude Code"
    url: "https://code.claude.com/docs/en/best-practices"
    publisher: "Anthropic"
  - title: "Agent SDK overview"
    url: "https://code.claude.com/docs/en/agent-sdk/overview"
    publisher: "Anthropic"
  - title: "Agent SDK reference: TypeScript"
    url: "https://code.claude.com/docs/en/agent-sdk/typescript"
    publisher: "Anthropic"
  - title: "Claude Code changelog"
    url: "https://github.com/anthropics/claude-code/blob/main/CHANGELOG.md"
    publisher: "Anthropic"
related: ["guide:claude-code-ci-github-actions", "guide:claude-agent-sdk-tutorial", "tool:claude-agent-sdk", "guide:claude-code-settings-permissions", "guide:claude-code-subagents", "guide:claude-code-with-other-models", "command:setup-claude-ci", "tool:claude-code"]
---

The first time you move a working [Claude Code](/tools/claude-code) prompt into a shell script or GitHub Action with `claude -p`, three surprises usually hit within an hour: commands that ran smoothly in your terminal suddenly get denied silently, a checked-out PR tries to execute its own `.claude/settings.json` hooks with no trust dialog, or the job exits `0` while printing an authentication error to `stdout`.

"Headless mode" (which Anthropic calls **non-interactive mode**—the Agent SDK driven directly through `claude -p` / `--print`) runs the full tool-calling agent loop, writes the final output, and exits. Verified against Claude Code **`v2.1.340`** on December 15, 2026, this guide covers the exact flags, `--bare` isolation, permission defaults, exit-code pitfalls, and CI recipes that hold up in production. For the GitHub Actions wrapper built on top of `-p`, see [Running Claude Code in CI](/guides/advanced/claude-code-ci-github-actions).

## Unix composition and hard input limits

`claude -p` works cleanly in shell pipelines:

```bash
claude -p "Explain the token verification path in src/auth/session.ts"
cat build-error.txt | claude -p "Identify the exact root cause and smallest fix" > diagnosis.txt
```

Four prompt boundaries trip up scripts:
- **Skills work, interactive TUI commands don't:** Include `/skill-name` inside the prompt string to run custom skills or slash commands, but terminal-only built-ins like `/login` are rejected.
- **Flag conflicts:** `-p` rejects `--bg`, and rejects `--cloud` when passed with a task string.
- **10 MB stdin cap:** Piping more than 10 MB into `claude -p` exits immediately with a non-zero code—filter huge logs (`tail -n 500` or `rg`) before piping.

## Output formats and which JSON fields you can trust

| `--output-format` | Output shape | Best for |
| --- | --- | --- |
| `text` (default) | Final response as plain text | Human reading, PR comments, file redirects |
| `json` | Single JSON envelope (`result`, `session_id`, cost metadata) | Shell scripts parsing answers or resuming sessions |
| `stream-json` | NDJSON event stream (pair with `--verbose`) | Long CI jobs, live progress, detecting MCP/plugin startup failures |

Add `--include-partial-messages` alongside `--print --output-format stream-json` for token-by-token events, or `--input-format stream-json --output-format stream-json --verbose` for bidirectional streaming.

For structured machine parsing, combine `--output-format json` with `--json-schema` and guard against missing output (`structured_output` is omitted if schema retries exhaust):

```bash
claude -p "List the exported functions in src/lib/content/loaders.ts" \
  --bare \
  --output-format json \
  --json-schema '{"type":"object","properties":{"functions":{"type":"array","items":{"type":"string"}}},"required":["functions"]}' \
  | jq -e '.structured_output'
```

Fields guaranteed in headless JSON output: `result`, `session_id`, `total_cost_usd` (a **client-side estimate** covering the entire cumulative conversation on `--resume`/`--continue`, not your invoice), per-model cost breakdown, and `structured_output`. Additional Agent SDK result fields (`subtype`, `is_error`, `num_turns`, `duration_ms`, `usage`, `modelUsage`, `permission_denials`) may appear, so read them defensively—and prefer `modelUsage` over `usage` for full token accounting since `usage` covers the main loop only.

In `stream-json`, inspect the opening `system/init` event for non-empty `mcp_server_errors` or `plugin_errors` to fail CI cleanly before the agent wastes turns without its tools; `system/api_retry` tracks retries, and the final line carries the `result` envelope.

## Why `--bare` is mandatory on CI and untrusted repos

Running plain `claude -p` in a repository you did not author is a real security hole: **without `--bare`, Claude Code automatically executes project hooks in `.claude/settings.json` and launches servers in `.mcp.json` with zero workspace trust prompt and zero per-server approval dialog.**

Anthropic recommends `--bare` for all scripted and SDK runs (and plans to make it the default for `-p`). Verified on `v2.1.340`, `--bare`:
- **Skips** user/project settings hooks, installed plugin hooks, skills, custom commands, subagents, `.mcp.json` auto-discovery, auto memory, and `CLAUDE.md` (note: **organization managed hooks still run**).
- **Disables OAuth and keychain credentials completely**—including `CLAUDE_CODE_OAUTH_TOKEN`. You must provide `ANTHROPIC_API_KEY` or an `apiKeyHelper` via `--settings`.
- Lets you opt back into exactly what the script needs via `--settings`, `--mcp-config` + `--strict-mcp-config`, `--append-system-prompt`, or `--agents` (accepts inline JSON or a file path under `--print`; see [subagents reference](/guides/configuration/claude-code-subagents)).

## Essential scripting flags (verified on `v2.1.340`)

| Flag | Operational behavior |
| --- | --- |
| `--bare` | Minimal isolated mode; blocks untrusted repo hooks/`.mcp.json`; requires API key or `apiKeyHelper` |
| `--permission-mode` | Choices: `manual`, `dontAsk`, `acceptEdits`, `auto`, `plan`, `bypassPermissions` |
| `--allowedTools` / `--allowed-tools` | Auto-approved tool rules (e.g., `"Bash(npm test)"`) |
| `--disallowedTools` | Deny rules; bare name removes tool from context, scoped rule (`Bash(rm *)`) blocks matching calls |
| `--tools` | Hard-restrict built-in tools (`""` disables all; `"default"` restores standard set) |
| `--permission-prompts` | With `--print`: `host` (default) or `none` (immediately deny anything that would prompt) |
| `--max-turns` | Caps agentic turns in print mode (unlimited by default; exits non-zero if hit) |
| `--max-budget-usd` | Soft client-side spend ceiling (can overshoot mid-turn—leave headroom) |
| `--model` / `--fallback-model` | Aliases (`sonnet`, `opus`, `haiku`, `fable`) or full IDs, plus overload fallback |
| `--append-system-prompt` / `--system-prompt` | Append rules cleanly, or replace default prompt (replacing drops the git status snapshot) |
| `--mcp-config` / `--strict-mcp-config` | Explicit MCP JSON; strict mode ignores `.mcp.json`; waits up to `MCP_TIMEOUT` (30s default) |
| `--no-session-persistence` | Skip writing `.jsonl` session transcripts to disk (cannot be resumed) |

## Permissions when nobody is there to click Allow

Interactive Claude Code sessions start in `auto` mode, whereas `claude -p` with no `--permission-mode` flag starts in **`manual`** mode—denying every tool call that would prompt unless pre-approved. Always declare your permission posture explicitly:

- **Locked-down CI (recommended default):** Pair `--permission-mode dontAsk` with narrow `--allowedTools`:

  ```bash
  claude --bare -p "Run tests and summarize any failures" \
    --permission-mode dontAsk \
    --allowedTools "Bash(npm test)" "Read"
  ```

- **Scoped git automation:** Pre-approve exact subcommands: `--allowedTools "Bash(git diff *),Bash(git log *),Bash(git status *),Bash(git commit *)"`. **Watch the trailing space before `*`:** `Bash(git diff *)` matches `git diff` with or without args, whereas omitting the space (`Bash(git diff*)`) accidentally allows `git diff-index`. Legacy colon syntax (`Bash(ls:*)`) still works; see [settings and permissions](/guides/configuration/claude-code-settings-permissions).
- **Custom programmatic approval:** Point `--permission-prompt-tool mcp__permissions__approve` at an approval MCP tool, or set `--permission-prompts none` to fail closed.
- **Fully unattended (`--dangerously-skip-permissions` / `bypassPermissions`):** Only inside a disposable container, VM, or OS sandbox running as a non-root user—never on your main laptop shell.

## Auth precedence, exit codes, and silent failure traps

Credential lookup runs top to bottom: cloud provider switches (`CLAUDE_CODE_USE_BEDROCK`, `_VERTEX`, `_FOUNDRY`) → `ANTHROPIC_AUTH_TOKEN` → `ANTHROPIC_API_KEY` → `apiKeyHelper` (5-minute cache via `CLAUDE_CODE_API_KEY_HELPER_TTL_MS`) → `CLAUDE_CODE_OAUTH_TOKEN` (from `claude setup-token`, ignored under `--bare`) → Anthropic profile/federation → `/login` OAuth. For Bedrock/Vertex/third-party proxies, see [using Claude Code with other models](/guides/configuration/claude-code-with-other-models). Note Anthropic's commercial rule: third-party products cannot proxy `claude.ai` consumer logins/rate limits without explicit approval.

For teams deciding whether to authenticate shared CI pipelines with a subscription token, Workload Identity Federation, or an API key under bare mode, our [Claude subscription vs API in CI guide](/guides/advanced/claude-subscription-vs-api-in-ci) models monthly Sonnet 5.5 costs and stop-condition overshoot.

Three exit-code gotchas catch CI engineers off guard:
1. **In-run failures write to `stdout`:** Invalid flags hit `stderr` immediately, and `SIGTERM` exits `143` (use `SIGINT` to stop only the current turn), but runtime errors like missing credentials print inside the `stdout` result—always inspect both `$?` and the parsed output.
2. **Slow subagent commands can let `-p` exit `0` early:** Raise `BASH_DEFAULT_TIMEOUT_MS` when subagents run multi-minute builds or test suites.
3. **10-minute background idle ceiling:** Headless runs wait for background subagents/commands up to 10 minutes of continuous idle time by default; tune or disable with `CLAUDE_CODE_PRINT_BG_WAIT_CEILING_MS` (`0` removes the cap).

Do not branch on specific non-zero exit codes other than `143`; only `0` vs. non-zero is guaranteed.

## Sessions and proven CI loops

Chain multi-step headless workflows cleanly with `--resume` (accepts a session ID, name, or `.jsonl` transcript path) or `--continue` (which under `-p` picks up earlier `-p`, SDK, and `/loop` sessions); add `--fork-session` to branch cleanly. For file rollback inside scripted runs, see the hidden `--rewind-files` command in the [checkpoints guide](/guides/getting-started/claude-code-checkpoints).

```bash
session_id=$(claude --bare -p "Audit src/lib/auth for session fixation risks" --output-format json | jq -r '.session_id')
claude --bare -p "Write minimal regression tests for each finding" --resume "$session_id" \
  --permission-mode dontAsk --allowedTools "Read,Edit,Write,Bash(npm test)"
```

For bulk file migrations, test your prompt on **three files first**, fix edge cases, then fan out in isolated bare loops:

```bash
while IFS= read -r file; do
  claude --bare -p "Migrate $file to the structured logger and commit. Reply OK or FAIL." \
    --allowedTools "Read,Edit,Bash(git add *),Bash(git commit *)" \
    --permission-mode dontAsk \
    --max-turns 20
done < files.txt
```

If you parallelize with worktrees (`claude -p --worktree`), remember headless runs exit without prompting to remove the worktree—clean them up in your script's `trap` handler (see [parallel git worktrees](/guides/advanced/parallel-claude-code-worktrees)). For quick PR diff triage:

```bash
gh pr diff "$PR_NUMBER" | claude --bare -p \
  --append-system-prompt "Review strictly for auth bypass, SQL/command injection, and secret leaks." \
  --output-format json
```

To wire PR reviews directly into GitHub Actions, read [Running Claude Code in CI](/guides/advanced/claude-code-ci-github-actions) or scaffold the workflow with [Setup Claude CI](/commands/workflow/setup-claude-ci).

## CLI `-p` vs. the Claude Agent SDK

Because `claude -p` *is* the Agent SDK under the hood, stay on the CLI for shell pipelines, cron jobs, CI checks, and non-Python/TypeScript stacks (spawn `claude --bare -p --output-format json` as a subprocess). **Switch to the Python or TypeScript [Claude Agent SDK](/tools/claude-agent-sdk)** as soon as you need custom `canUseTool` approval logic in code, typed in-process message streams, or embedded agent loops inside an application—walk through the setup in our [Claude Agent SDK tutorial](/guides/advanced/claude-agent-sdk-tutorial).
