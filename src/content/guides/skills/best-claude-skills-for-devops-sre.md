---
title: "10 Best Claude Skills for DevOps and SRE"
description: "Audit 10 DevOps and SRE Claude Code skills by allowed-tools risk, unscoped Bash exposure, startup token cost, and settings.json deny rules."
author: "Imtiaz Rayhan"
date: 2026-08-04
updated: 2026-12-26
reviewed: 2026-12-26
depth: "cornerstone"
color: "orange"
topics: ["devops-infra", "workflow-prompting"]
audience: ["developers", "devops"]
tags: ["claude-skills", "devops", "sre", "incident-response", "observability", "ci-cd"]
featured: true
seoTitle: "10 Best Claude Skills for DevOps & SRE: Permissions & Guardrails"
seoDescription: "Compare 10 DevOps & SRE Claude Code skills by real allowed-tools grants, unscoped Bash exposure, startup token cost, failure modes, and deny-rule guardrails."
keywords: ["best claude skills for devops", "claude code devops skills", "claude code sre skills", "claude skills allowed-tools bash", "devops skill.md guardrails", "sre claude code workflow"]
summary: "Start with the five-skill zero-Bash SRE core (slo-definer, alerting-rules-tuner, structured-logging-designer, rollback-plan-writer, incident-postmortem-writer). All ten skills add only 4,119 startup bytes, while dockerfile-optimizer and github-actions-optimizer declare unscoped Bash needing deny rules first."
keyTakeaways:
  - "In Claude Code, allowed-tools pre-approves listed tools without prompting for the invoking turn and does not sandbox other tools; hard blocks require disallowed-tools or permissions.deny in settings.json."
  - "An offline audit of all ten DevOps and SRE SKILL.md files measures only 4,119 startup bytes (~1,030 estimated tokens), so permission surface—not startup context bloat—is the real governance constraint."
  - "The five-skill small-team SRE stack passes a no-unscoped-Bash check (2 read-only, 2 write, 1 edit-only, 0 scoped-Bash, 0 unscoped-Bash), whereas installing all ten fails because dockerfile-optimizer and github-actions-optimizer both declare unscoped Bash."
  - "Structured-logging-designer and distributed-tracing-instrumenter pre-approve Edit without Bash, so you or a PostToolUse hook must run tests and redaction checks after they patch application code."
  - "Incident-postmortem-writer and rollback-plan-writer pre-approve Write without Bash, allowing file creation or overwrites without prompts during that turn; confirm target paths before running."
  - "Use SKILL.md files for repeatable repository procedures and standards, audit community Terraform or Kubernetes skill repos for allowed-tools plus load-time commands before copying them in, and switch to read-only MCP servers whenever Claude needs live cluster or error telemetry."
faq:
  - q: "Which DevOps and SRE Claude skills are safe to install first on a workstation with production credentials?"
    a: "Start with the five-skill zero-Bash SRE core: slo-definer and alerting-rules-tuner (strictly Read, Grep, Glob), rollback-plan-writer and incident-postmortem-writer (Write without Bash), and structured-logging-designer (Edit without Bash). Add dockerfile-optimizer and github-actions-optimizer only after adding settings.json deny rules for destructive CLI commands or narrowing their allowed-tools to scoped Bash prefixes."
  - q: "Does allowed-tools in a SKILL.md restrict Claude Code to only those tools?"
    a: "No. Per Anthropic's Claude Code skills documentation, allowed-tools pre-approves the listed tools so Claude can invoke them without interactive permission prompts during that turn, while unlisted tools remain governed by your normal settings. To remove tools during a skill turn, declare disallowed-tools; to block dangerous commands everywhere, add permissions.deny rules in .claude/settings.json, which evaluate before ask and allow."
  - q: "Can Claude safely execute production deployments or rollbacks using these skills?"
    a: "No. Keep live deployments, rollbacks, DNS changes, credential rotations, and cluster mutations behind explicit human authorization and CI/CD pipelines. Use these skills to draft SLO specs, runbooks, rollback plans, Dockerfiles, and GitHub Actions YAML diffs, then block live mutation commands like kubectl apply, terraform apply, docker push, and git push in .claude/settings.json."
  - q: "What is the difference between a DevOps Claude skill and a DevOps MCP server?"
    a: "A SKILL.md encodes repeatable repository procedures, checklists, and standards loaded into context on demand—such as writing multi-window burn-rate alerts or hardening a Dockerfile. An MCP server provides authenticated live connections to external systems like Sentry stack traces, GitHub Actions runs, or Cloudflare APIs. Use skills for how-to engineering workflows and read-only scoped MCP servers when you need live operational state."
  - q: "When is unscoped Bash in dockerfile-optimizer or github-actions-optimizer acceptable?"
    a: "When Claude Code runs inside a disposable Dev Container, throwaway VM, or isolated CI sandbox that holds no production kubeconfig, cloud IAM credentials, Docker push tokens, or privileged GitHub tokens. In that isolated environment, pre-approved Bash lets the skill run docker build, docker images, and read-only gh profiling commands in one loop without prompt friction."
related: ["guide:best-claude-skills-2026", "guide:best-claude-skills-for-observability", "guide:best-claude-skills-for-release-management", "guide:best-mcp-servers-for-devops", "guide:claude-code-settings-permissions", "guide:skill-md-reference", "guide:are-claude-skills-safe", "skill:incident-postmortem-writer", "skill:rollback-plan-writer", "skill:slo-definer", "skill:alerting-rules-tuner", "skill:canary-release-planner", "skill:dockerfile-optimizer", "skill:github-actions-optimizer", "skill:runbook-writer", "skill:background-job-reliability-auditor", "agent:sre-engineer", "agent:incident-responder"]
sources:
  - title: "Extend Claude with skills"
    url: "https://code.claude.com/docs/en/skills"
    publisher: "Anthropic"
  - title: "Claude Code permissions"
    url: "https://code.claude.com/docs/en/permissions"
    publisher: "Anthropic"
  - title: "Claude Code hooks"
    url: "https://code.claude.com/docs/en/hooks"
    publisher: "Anthropic"
  - title: "Agent Skills Specification"
    url: "https://agentskills.io/specification"
    publisher: "Agent Skills"
  - title: "anthropics/skills (official skills repository)"
    url: "https://github.com/anthropics/skills"
    publisher: "Anthropic"
  - title: "Implementing SLOs (The Site Reliability Workbook, Chapter 2)"
    url: "https://sre.google/workbook/implementing-slos/"
    publisher: "Google SRE"
  - title: "Alerting on SLOs (The Site Reliability Workbook, Chapter 5)"
    url: "https://sre.google/workbook/alerting-on-slos/"
    publisher: "Google SRE"
  - title: "Postmortem Culture: Learning from Failure (SRE Book, Chapter 15)"
    url: "https://sre.google/sre-book/postmortem-culture/"
    publisher: "Google SRE"
  - title: "Context propagation"
    url: "https://opentelemetry.io/docs/concepts/context-propagation/"
    publisher: "OpenTelemetry"
  - title: "W3C Trace Context"
    url: "https://www.w3.org/TR/trace-context/"
    publisher: "W3C"
  - title: "Security hardening for GitHub Actions"
    url: "https://docs.github.com/en/actions/reference/security/secure-use"
    publisher: "GitHub"
  - title: "Docker building best practices"
    url: "https://docs.docker.com/build/building/best-practices/"
    publisher: "Docker"
  - title: "Docker multi-stage builds"
    url: "https://docs.docker.com/build/building/multi-stage/"
    publisher: "Docker"
---

Most DevOps and SRE engineers audit a skill list backward: they check whether it mentions Docker or Kubernetes and skip the `allowed-tools` line in the YAML frontmatter. On an SRE laptop that holds active `kubectl` contexts, AWS profiles, Docker registry logins, and `gh` tokens, that one line decides whether a skill merely drafts a Markdown plan or runs shell commands without pausing for approval.

In [Anthropic's Claude Code skills documentation](https://code.claude.com/docs/en/skills), `allowed-tools` is a **per-turn pre-approval grant, not a sandbox**. Listing a tool skips the interactive permission prompt during the turn that invokes the skill; it does not stop Claude from calling other tools under your default permissions. **Start with the five-skill zero-`Bash` SRE core first, and harden the two `Bash`-enabled build skills with scoped command patterns and `.claude/settings.json` deny rules before installing them on a credentialed workstation.**

Running our offline permission audit over the five-skill small-team SRE stack with unscoped Bash disallowed returns PASS: 5 skills (2 read-only, 2 write, 1 edit-only, 0 scoped-Bash, 0 unscoped-Bash), 2076 startup B (~519 tok), 26587 body B (~6647 tok). Running the same policy across all ten DevOps and SRE skills on disk returns FAIL: 2 unscoped-Bash (dockerfile-optimizer, github-actions-optimizer) in 10 skills (4 read-only, 2 write, 2 edit-only, 0 scoped-Bash), 4119 startup B (~1030 tok).

This offline static audit reads allowed-tools frontmatter and UTF-8 bytes from the ten SKILL.md files on disk and cannot establish live Claude Code auto-trigger accuracy, prompt-injection resistance, load-time shell preprocessing or bundled scripts, Anthropic tokenizer counts, or whether local settings.json rules block shell commands at runtime.

Scope note: the ten installables audited below come from AgentsCamp's open-source `SKILL.md` library (`npx agentscamp add`), authored for [Claude Code's skills format](https://code.claude.com/docs/en/skills) and the open [Agent Skills specification](https://agentskills.io/specification), alongside Anthropic's first-party reference skills at [anthropics/skills](https://github.com/anthropics/skills). Later sections compare them directly against community Terraform/Kubernetes skill repositories and DevOps MCP servers so you can choose the right layer for each job.

## Audited tool permissions and context cost across all 10 skills

Every skill below was audited directly against its on-disk `SKILL.md` frontmatter in AgentsCamp's public repository on December 26, 2026 using Node.js `v26.14.0`. Grouping the ten skills by their actual `allowed-tools` declaration exposes four distinct risk classes that vague labels like "config draft" hide:

| Skill | Pre-approved tools | Permission class | Lines |
| --- | --- | --- | ---: |
| [slo-definer](/skills/observability/slo-definer) | Read, Grep, Glob | Read-only | 52 |
| [alerting-rules-tuner](/skills/observability/alerting-rules-tuner) | Read, Grep, Glob | Read-only | 63 |
| [dashboard-designer](/skills/observability/dashboard-designer) | Read, Grep, Glob | Read-only | 52 |
| [canary-release-planner](/skills/release/canary-release-planner) | Read, Grep, Glob | Read-only | 49 |
| [incident-postmortem-writer](/skills/observability/incident-postmortem-writer) | Read, Grep, Glob, Write | Write (no Bash) | 115 |
| [rollback-plan-writer](/skills/release/rollback-plan-writer) | Read, Grep, Glob, Write | Write (no Bash) | 50 |
| [structured-logging-designer](/skills/observability/structured-logging-designer) | Read, Grep, Glob, Edit | Edit (no Bash) | 56 |
| [distributed-tracing-instrumenter](/skills/observability/distributed-tracing-instrumenter) | Read, Grep, Glob, Edit | Edit (no Bash) | 56 |
| [dockerfile-optimizer](/skills/workflow/dockerfile-optimizer) | Read, Grep, Glob, Edit, Bash | Edit + unscoped Bash | 68 |
| [github-actions-optimizer](/skills/workflow/github-actions-optimizer) | Read, Grep, Glob, Edit, Bash | Edit + unscoped Bash | 54 |

Three structural findings stand out immediately from this audit:

1. **Startup context cost is not the bottleneck.** Under the [Agent Skills specification](https://agentskills.io/specification), Claude Code loads only each skill's `name` (max 64 chars) and `description` (max 1,024 chars) at session startup, keeping the total skill listing within roughly 1% of the context window. Across all ten skills, total startup metadata (`name: description`) measures **`4,119` UTF-8 bytes** (`~1,030` estimated tokens at 4 bytes/token)—and every file sits between `49` and `115` lines, well below Anthropic's 500-line body guideline.
2. **None of the ten files declare `disallowed-tools` or `disable-model-invocation: true`.** Every skill leaves auto-invocation enabled (`user-invocable: true` with no `disable-model-invocation` flag). For read-only planners, auto-invocation is helpful; for `Bash`-enabled skills touching CI pipelines or container builds, unguarded auto-invocation means a routine prompt about a flaky workflow can silently activate an unscoped `Bash` grant for that turn.
3. **Adjacent SRE skills follow the exact same split.** Inside the AgentsCamp library, [runbook-writer](/skills/docs/runbook-writer) (91 lines) declares `Read, Grep, Glob, Write` (Write, no `Bash`), whereas [background-job-reliability-auditor](/skills/observability/background-job-reliability-auditor) (86 lines) declares `Read, Grep, Glob, Bash` (unscoped `Bash` without `Edit`). Apply the exact same static check before adding either file to a team repository.

## How to reproduce the offline skill audit locally

Do not take any skill catalog's safety claims on trust—including ours. A naive one-line regex scanner fails silently on real-world `SKILL.md` files because the [Agent Skills specification](https://agentskills.io/specification) uses space-separated strings (`allowed-tools: Read Grep Glob Bash`), while [Claude Code's skills format](https://code.claude.com/docs/en/skills) also accepts comma-separated strings, YAML block lists, YAML flow arrays (`[Read, Bash]`), single-quoted strings, and multiline folded scalars (`allowed-tools: >-`).

Save the exact zero-dependency Node.js script below as `audit-skills.mjs` (this is the verbatim script executed on Node.js `v26.14.0` to produce every audit measurement on this page). It parses all of those YAML and `allowed-tools` forms, assigns each skill to its highest pre-approved tool tier (`unscoped-Bash > scoped-Bash > edit-only > write > other > read-only`), flags wildcard Bash forms (`Bash`, `Bash(*)`, `Bash(:*)`, `Bash()`), and throws on malformed frontmatter or unbalanced parentheses instead of falling back silently to `read-only`:

```js
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const BLOCK_RE =
  /^[|>](?:[+-]?\d+|\d+[+-]?|[+-])?(?:\s+#.*)?$/;
const UNSCOPED_BASH = /^Bash(?:\([\s*:]*\))?$/;
const SCOPED_BASH = /^Bash\(.+\)$/;
const EDIT_TOOL =
  /^(?:Edit|MultiEdit|NotebookEdit)(?:\(.*\))?$/;
const WRITE_TOOL = /^Write(?:\(.*\))?$/;
const READ_TOOL = /^(?:Read|Grep|Glob)(?:\(.*\))?$/;

function resolveSkillsDir() {
  const rel = "src/content/skills";
  const fromCwd = path.resolve(process.cwd(), rel);
  if (fs.existsSync(fromCwd)) return fromCwd;
  const dir = path.dirname(fileURLToPath(import.meta.url));
  const fromScript = path.resolve(dir, rel);
  if (fs.existsSync(fromScript)) return fromScript;
  throw new Error("Could not locate src/content/skills");
}

function fallbackNameFor(fp) {
  const base = path.basename(fp, ".md");
  return base.toUpperCase() === "SKILL"
    ? path.basename(path.dirname(fp))
    : base;
}

function stripComment(str) {
  let q = null;
  let depth = 0;
  for (let i = 0; i < str.length; i += 1) {
    const ch = str[i];
    if (q === '"') {
      if (ch === "\\") { i += 1; continue; }
      if (ch === '"') q = null;
    } else if (q === "'") {
      if (ch === "'" && str[i + 1] === "'") {
        i += 1;
        continue;
      }
      if (ch === "'") q = null;
    } else if (ch === '"' || ch === "'") q = ch;
    else if (ch === "(") depth += 1;
    else if (ch === ")") depth = Math.max(0, depth - 1);
    else if (
      ch === "#" && depth === 0 &&
      (i === 0 || /\s/.test(str[i - 1]))
    ) return str.slice(0, i).trim();
  }
  return str.trim();
}

function unquote(value) {
  const s = value.trim();
  if (s.startsWith('"') && s.endsWith('"') && s.length >= 2) {
    return s.slice(1, -1).replace(/\\(["\\nt])/g, (_, c) =>
      c === "n" ? "\n" : c === "t" ? "\t" : c
    );
  }
  if (s.startsWith("'") && s.endsWith("'") && s.length >= 2) {
    return s.slice(1, -1).replace(/''/g, "'");
  }
  return s;
}

function readQuoted(lines, idx, rest) {
  const q = rest[0];
  let buf = rest;
  let i = idx;
  for (let p = 1; ; ) {
    while (p < buf.length) {
      const ch = buf[p];
      if (q === '"' && ch === "\\") { p += 2; continue; }
      if (q === "'" && ch === "'" && buf[p + 1] === "'") {
        p += 2;
        continue;
      }
      if (ch === q) {
        return { value: unquote(buf.slice(0, p + 1)), idx: i };
      }
      p += 1;
    }
    if (++i >= lines.length) {
      throw new Error("Unterminated quoted YAML scalar");
    }
    buf += ` ${lines[i].trim()}`;
  }
}

function readFlowArray(lines, idx, rest) {
  const items = [];
  let cur = "";
  let q = null;
  let depth = 0;
  let i = idx;
  let line = rest.slice(1);
  while (true) {
    for (let p = 0; p < line.length; p += 1) {
      const ch = line[p];
      if (q === '"') {
        if (ch === "\\" && p + 1 < line.length) {
          cur += line.slice(p, p + 2);
          p += 1;
          continue;
        }
        if (ch === '"') q = null;
        cur += ch;
      } else if (q === "'") {
        if (ch === "'" && line[p + 1] === "'") {
          cur += "''";
          p += 1;
          continue;
        }
        if (ch === "'") q = null;
        cur += ch;
      } else if (ch === '"' || ch === "'") {
        q = ch;
        cur += ch;
      } else if (
        ch === "#" && depth === 0 &&
        (p === 0 || /\s/.test(line[p - 1]))
      ) {
        break;
      } else if (ch === "(") {
        depth += 1;
        cur += ch;
      } else if (ch === ")") {
        if (--depth < 0) throw new Error("Unbalanced ')'");
        cur += ch;
      } else if (ch === "," && depth === 0) {
        if (cur.trim()) items.push(unquote(cur));
        cur = "";
      } else if (ch === "]" && depth === 0) {
        if (cur.trim()) items.push(unquote(cur));
        return { value: items, idx: i };
      } else {
        cur += ch;
      }
    }
    if (++i >= lines.length) {
      throw new Error("Unterminated YAML flow array");
    }
    if (cur.trim()) cur += " ";
    line = lines[i].trim();
  }
}

function parseFrontmatter(raw) {
  const clean = raw.replace(/^\uFEFF/, "");
  const m = clean.match(
    /^---\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n([\s\S]*)|$)/
  );
  if (!m) throw new Error("Missing YAML frontmatter");
  const lines = m[1].split(/\r?\n/);
  const data = {};

  for (let i = 0; i < lines.length; i += 1) {
    const km = lines[i].match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
    if (!km) continue;
    const [, key, rawRest] = km;
    const rest = rawRest.trim();

    if (BLOCK_RE.test(rest)) {
      const joiner = rest.startsWith("|") ? "\n" : " ";
      const block = [];
      while (
        i + 1 < lines.length &&
        (/^[ \t]+/.test(lines[i + 1]) || !lines[i + 1].trim())
      ) {
        const t = lines[++i].trim();
        if (t) block.push(t);
      }
      data[key] = block.join(joiner);
    } else if (rest === "" || rest.startsWith("#")) {
      const items = [];
      let isList = false;
      while (
        i + 1 < lines.length &&
        (/^[ \t]+/.test(lines[i + 1]) ||
          !lines[i + 1].trim() ||
          lines[i + 1].startsWith("- "))
      ) {
        const t = lines[++i].trim();
        if (!t || t.startsWith("#")) continue;
        if (t.startsWith("- ")) {
          isList = true;
          items.push(unquote(stripComment(t.slice(2))));
        } else if (!isList) {
          items.push(stripComment(t));
        }
      }
      data[key] = isList ? items : items.join(" ");
    } else if (rest.startsWith("[")) {
      const res = readFlowArray(lines, i, rest);
      data[key] = res.value;
      i = res.idx;
    } else if (rest.startsWith('"') || rest.startsWith("'")) {
      const res = readQuoted(lines, i, rest);
      data[key] = res.value;
      i = res.idx;
    } else {
      const first = stripComment(rest);
      const parts = /^(?:null|~)$/i.test(first) ? [] : [first];
      while (
        i + 1 < lines.length &&
        /^[ \t]+\S/.test(lines[i + 1])
      ) {
        const t = stripComment(lines[++i].trim());
        if (t) parts.push(t);
      }
      data[key] = parts.join(" ");
    }
  }
  return { data, body: (m[2] || "").trim() };
}

function parseToolList(rawTools) {
  if (!rawTools) return [];
  const list = Array.isArray(rawTools) ? rawTools : [rawTools];
  const out = [];
  for (const item of list) {
    const text = String(item).trim();
    if (!text) continue;
    let cur = "";
    let depth = 0;
    for (const ch of text) {
      if (ch === "(") { depth += 1; cur += ch; }
      else if (ch === ")") {
        if (--depth < 0) throw new Error("Unbalanced ')'");
        cur += ch;
      } else if (depth === 0 && (ch === "," || /\s/.test(ch))) {
        if (cur.trim()) out.push(cur.trim());
        cur = "";
      } else cur += ch;
    }
    if (depth !== 0) throw new Error("Unbalanced '('");
    if (cur.trim()) out.push(cur.trim());
  }
  return out;
}

function classifySkill(tools) {
  if (tools.some((t) => UNSCOPED_BASH.test(t))) {
    return "unscopedBash";
  }
  if (tools.some((t) => SCOPED_BASH.test(t))) {
    return "scopedBash";
  }
  if (tools.some((t) => EDIT_TOOL.test(t))) return "editOnly";
  if (tools.some((t) => WRITE_TOOL.test(t))) return "writeOnly";
  if (tools.every((t) => READ_TOOL.test(t))) return "readOnly";
  return "other";
}

function auditEntries(entries, allowUnscopedBash) {
  if (entries.length === 0) {
    throw new Error("Provide at least one SKILL.md entry");
  }
  const counts = {
    readOnly: 0, writeOnly: 0, editOnly: 0,
    scopedBash: 0, unscopedBash: 0, other: 0,
  };
  const bad = [];
  let startupBytes = 0;
  let bodyBytes = 0;
  for (const entry of entries) {
    const { data, body } = parseFrontmatter(entry.raw);
    const name = String(data.name || entry.fallbackName);
    const desc = String(data.description || "");
    const tools = parseToolList(data["allowed-tools"]);
    const cls = classifySkill(tools);
    counts[cls] += 1;
    if (cls === "unscopedBash") bad.push(name);
    const head = `${name}: ${desc}`;
    startupBytes += Buffer.byteLength(head, "utf8");
    bodyBytes += Buffer.byteLength(body, "utf8");
  }
  return {
    total: entries.length,
    counts,
    bad,
    startupBytes,
    bodyBytes,
    startupTokens: Math.ceil(startupBytes / 4),
    bodyTokens: Math.ceil(bodyBytes / 4),
    failed: !allowUnscopedBash && bad.length > 0,
  };
}

function formatReport(r) {
  const c = r.counts;
  const extra = c.other ? `, ${c.other} other` : "";
  const base =
    `${c.readOnly} read-only, ${c.writeOnly} write, ` +
    `${c.editOnly} edit-only, ${c.scopedBash} scoped-Bash`;
  if (r.failed) {
    return (
      `FAIL: ${r.bad.length} unscoped-Bash ` +
      `(${r.bad.join(", ")}) in ${r.total} skills ` +
      `(${base}${extra}), ${r.startupBytes} startup B ` +
      `(~${r.startupTokens} tok)`
    );
  }
  return (
    `PASS: ${r.total} skills ` +
    `(${base}, ${c.unscopedBash} unscoped-Bash${extra}), ` +
    `${r.startupBytes} startup B (~${r.startupTokens} tok), ` +
    `${r.bodyBytes} body B (~${r.bodyTokens} tok)`
  );
}

function loadJsonEntries(cfg) {
  const entries = [];
  if (Array.isArray(cfg.skills) && cfg.skills.length > 0) {
    const skillsDir = resolveSkillsDir();
    for (const relId of cfg.skills) {
      const fp = path.resolve(skillsDir, `${relId}.md`);
      if (!fp.startsWith(skillsDir + path.sep)) {
        throw new Error(`Invalid skill path: ${relId}`);
      }
      entries.push({
        fallbackName: fallbackNameFor(fp),
        raw: fs.readFileSync(fp, "utf8"),
      });
    }
  }
  for (const file of cfg.files || []) {
    const fp = path.resolve(file);
    entries.push({
      fallbackName: fallbackNameFor(fp),
      raw: fs.readFileSync(fp, "utf8"),
    });
  }
  for (const item of cfg.inline || []) {
    entries.push({
      fallbackName: String(item.name || "inline-skill"),
      raw: String(item.raw || ""),
    });
  }
  return entries;
}

function main() {
  const args = process.argv.slice(2);
  if (args.length === 1 && args[0].trim().startsWith("{")) {
    const cfg = JSON.parse(args[0]);
    const allow = Boolean(cfg.allowUnscopedBash);
    const r = auditEntries(loadJsonEntries(cfg), allow);
    process.stdout.write(`${formatReport(r)}\n`);
    return;
  }
  if (args.length === 0) {
    throw new Error("Pass SKILL.md file paths or JSON config");
  }
  const entries = args.map((file) => {
    const fp = path.resolve(file);
    return {
      fallbackName: fallbackNameFor(fp),
      raw: fs.readFileSync(fp, "utf8"),
    };
  });
  const r = auditEntries(entries, false);
  process.stdout.write(`${formatReport(r)}\n`);
  if (r.failed) process.exitCode = 1;
}

main();
```

Run it against the five-skill core stack first, then against all ten files in CLI mode (passing file paths directly sets exit code `1` on any policy failure for CI, while JSON mode prints the summary line with exit code `0` for programmatic checks):

```bash
D="src/content/skills"

# Case 1: 5-skill zero-Bash SRE core (exits 0)
node audit-skills.mjs \
  "$D/observability/slo-definer.md" \
  "$D/observability/structured-logging-designer.md" \
  "$D/observability/alerting-rules-tuner.md" \
  "$D/release/rollback-plan-writer.md" \
  "$D/observability/incident-postmortem-writer.md"

# Case 2: All 10 DevOps/SRE skills (exits 1, flags 2)
node audit-skills.mjs \
  "$D/observability/incident-postmortem-writer.md" \
  "$D/release/rollback-plan-writer.md" \
  "$D/observability/slo-definer.md" \
  "$D/observability/alerting-rules-tuner.md" \
  "$D/observability/dashboard-designer.md" \
  "$D/observability/structured-logging-designer.md" \
  "$D/observability/distributed-tracing-instrumenter.md" \
  "$D/workflow/dockerfile-optimizer.md" \
  "$D/workflow/github-actions-optimizer.md" \
  "$D/release/canary-release-planner.md"

# CI check over installed project skills
node audit-skills.mjs .claude/skills/*/SKILL.md
```

Beyond the two on-disk repo runs above, we verified this exact script on Node.js `v26.14.0` against two sets of labeled verification fixtures:

1. **Layer 1 hardened folded YAML:** Replacing bare `Bash` in `dockerfile-optimizer` and `github-actions-optimizer` with the exact multiline `allowed-tools: >-` blocks shown below (paired with the eight unmodified non-`Bash` skills on disk) passes with `4 read-only, 2 write, 2 edit-only, 2 scoped-Bash, 0 unscoped-Bash` and the same `4,119` startup bytes (`~1,030` estimated tokens)—correctly classifying both hardened skills as `scoped-Bash` rather than misreading `>-` as `read-only`.
2. **Spec-valid third-party formats:** Running labeled syntax fixtures covering Agent Skills space-separated lists (`Read Grep Glob Bash`), YAML block sequences (`- Read` / `- Bash`), folded scalars (`>-\n  Read, Bash`), flow arrays (`[Read, Bash]`), multiline flow arrays with comments, single-quoted strings (`'Read, Bash'`), and wildcard `Bash(*)` flags all seven as `unscoped-Bash`, while single-line `"Read, Bash(docker build *)"` lands in `1 scoped-Bash` and `"Read, WebFetch(domain:example.com)"` lands in `1 other`.

Keep the boundary of static frontmatter checking visible in your CI policy: `audit-skills.mjs` verifies declared `allowed-tools` syntax and byte lengths on disk, but it does not inspect whether a third-party skill body contains load-time `` !`command` `` shell preprocessing, registers session `hooks` in frontmatter, ships helper scripts under `scripts/`, or triggers safely under live prompts. Pair it with the manual review steps in [Are Claude Skills Safe?](/guides/ai-safety/are-claude-skills-safe) whenever you evaluate an external repository.

## Hardening unscoped Bash and Write skills before install

Say an on-call engineer opens a production infrastructure repo to trim a slow `.github/workflows/ci.yml` file. Their shell already has `AWS_PROFILE=prod`, a live `kubectl` context, and an authenticated `gh` token. When `github-actions-optimizer` triggers with bare `allowed-tools: "Read, Grep, Glob, Edit, Bash"`, Claude Code pre-approves `Bash` for that entire turn—meaning a mistaken shell command or a prompt injection hidden inside an untrusted pull-request workflow file can execute without prompting unless another control intercepts it.

Recover from that failure mode in three layers grounded in [Claude Code's permissions](https://code.claude.com/docs/en/permissions), [skills](https://code.claude.com/docs/en/skills), and [hooks](https://code.claude.com/docs/en/hooks) documentation:

### Layer 1: Scope frontmatter on the two Bash skills

After installing `dockerfile-optimizer` and `github-actions-optimizer` into `.claude/skills/`, replace bare `Bash` with explicit prefix patterns and add `disable-model-invocation: true` if you want them to run only when you invoke `/dockerfile-optimizer` or `/github-actions-optimizer` manually:

```yaml
# .claude/skills/github-actions-optimizer/SKILL.md (hardened)
allowed-tools: >-
  Read, Grep, Glob, Edit,
  Bash(gh run list *),
  Bash(gh run view *),
  Bash(gh api repos/*)
disable-model-invocation: true
```

```yaml
# .claude/skills/dockerfile-optimizer/SKILL.md (hardened)
allowed-tools: >-
  Read, Grep, Glob, Edit,
  Bash(docker build *),
  Bash(docker images *)
disable-model-invocation: true
```

Watch the trailing space before `*` in `Bash(docker build *)`: per [Claude Code's permission syntax](/guides/configuration/claude-code-settings-permissions), the space enforces a word boundary so `Bash(ls *)` matches `ls -la` without matching `lsof`. For full field behavior—including `disallowed-tools` and `context: fork` to isolate noisy log scans in a subagent—see the [SKILL.md reference](/guides/skills/skill-md-reference).

### Layer 2: Enforce a project-wide deny floor in `.claude/settings.json`

Because [Claude Code evaluates permission rules](https://code.claude.com/docs/en/permissions) in the fixed order **`deny` → `ask` → `allow`** (first match wins across every scope, and a `deny` rule beats any skill or user `allow` rule), commit a repository baseline in `.claude/settings.json` that blocks destructive operational commands and secret reads outright:

```json
{
  "permissions": {
    "deny": [
      "Read(./.env)",
      "Read(./.env.*)",
      "Read(./secrets/**)",
      "Bash(kubectl apply *)",
      "Bash(kubectl delete *)",
      "Bash(terraform apply *)",
      "Bash(terraform destroy *)",
      "Bash(docker push *)",
      "Bash(git push *)",
      "Bash(gh workflow run *)",
      "Bash(rm -rf *)"
    ],
    "ask": [
      "Bash(kubectl *)",
      "Bash(terraform *)",
      "Bash(docker *)"
    ]
  }
}
```

Remember the precedence catch documented in [Claude Code permissions](https://code.claude.com/docs/en/permissions): specificity never overrides evaluation order. If you put a broad `Bash(gh *)` inside `deny`, a narrower `Bash(gh run view *)` inside `allow` will still be blocked. Deny the mutating subcommands (`gh workflow run *`, `kubectl apply *`, `docker push *`) rather than blocking the entire binary if you still want read-only profiling to work.

### Layer 3: Pair Edit-only skills with verification hooks

Because `structured-logging-designer` and `distributed-tracing-instrumenter` omit `Bash` from `allowed-tools`, Claude will patch your code and stop short of running `go test`, `pytest`, or `npm test` unless you approve the shell call or register a [`PostToolUse` hook](https://code.claude.com/docs/en/hooks) that runs fast lint/typecheck checks automatically after every `Edit`. For high-stakes repos, also add a `PreToolUse` hook that inspects `.claude/settings.json` or rejects writes outside designated directories.

## Reliability targets, alerts, and dashboards: the read-only quartet

Four of the ten skills declare strictly `Read, Grep, Glob`. None of them can modify files or execute shell commands on their own—making them the safest group to enable team-wide and the foundation for every operational decision downstream.

### 1. `slo-definer`: anchor every alert and release freeze to user impact

[slo-definer](/skills/observability/slo-definer) (52 lines, `Read, Grep, Glob`) translates vague reliability mandates into four auditable artifacts aligned with [Chapter 2 of Google's Site Reliability Workbook](https://sre.google/workbook/implementing-slos/): user-boundary SLIs (good events divided by valid events, with 4xx and load-test traffic explicitly excluded), rolling-window SLO targets (commonly 28 days rather than calendar months), an error budget (`1 − SLO`, such as ~40 minutes/28 days at 99.9%) with a written release-freeze rule, and multi-window burn-rate thresholds.

Unguided prompts asking for "an API SLO" routinely produce a 100% uptime target (zero error budget, freezing every deploy), average latency targets (which conceal p99 timeouts), or host-level CPU SLIs that users never feel. `slo-definer` rejects all three explicitly and requires checking recent metric history before committing to a target.

**Install it** before writing alert rules or signing a customer SLA (pair with our [SLO and error budget guide](/guides/observability/slo-error-budget-guide)). **Skip it** if you already publish versioned SLO specs in OpenSLO or Sloth and only need PromQL syntax tuning.

### 2. `alerting-rules-tuner`: cut cause-based pages with multi-window burn rates

[alerting-rules-tuner](/skills/observability/alerting-rules-tuner) (63 lines, `Read, Grep, Glob`) reads Prometheus YAML, Grafana JSON, Datadog exports, and Alertmanager routes, classifies every paging rule as a **user-felt symptom** or an **internal cause** (CPU, memory, disk, pod restarts), and demotes causes to dashboards or tickets. Surviving pages require a duration window (`for: 5m`) or [Google SRE Workbook Chapter 5](https://sre.google/workbook/alerting-on-slos/) multi-window, multi-burn-rate pairs—such as **14.4× burn over 1 hour and 5 minutes** (2% of a 30-day budget consumed per hour, resetting within minutes once errors stop) and **6× burn over 6 hours and 30 minutes** (5% budget consumed)—plus Alertmanager `group_by` deduplication, inhibition rules, an owning team, and a `runbook_url`.

Single-window burn-rate alerts linger long after an outage resolves because the long lookback still holds old errors, and bare thresholds without `for:` flap on transient scrape blips. Pairing both long and short windows (1/12th ratio) delivers fast detection and fast reset together.

**Use it** when on-call engineers mute Slack channels or wake up for self-healing CPU spikes. **Hold off** until you define SLIs with `slo-definer` first so your burn-rate math has a real denominator.

### 3. `dashboard-designer`: rank panels by 3am triage order

[dashboard-designer](/skills/observability/dashboard-designer) (52 lines, `Read, Grep, Glob`) replaces 40-panel metric dumps with a top-down layout spec: **RED** (Rate, Errors, Duration) on the top row for request services and **USE** (Utilization, Saturation, Errors) below for queues, worker pools, and databases. Latency is locked to `p50`/`p95`/`p99` percentiles (never averages), every time series carries deploy and incident vertical markers, and the output ends with an explicit "cut list" of panels deliberately left off the main board.

**Reach for it** during on-call onboarding or after a postmortem shows responders could not locate the failing signal fast enough. **Leave it out** for executive business BI dashboards—this skill optimizes strictly for 3am incident triage. For a deeper telemetry-only guide covering load testing and flamegraphs too, see [9 Best Claude Skills for Observability](/guides/skills/best-claude-skills-for-observability).

### 4. `canary-release-planner`: gate progressive rollouts against live stable traffic

[canary-release-planner](/skills/release/canary-release-planner) (49 lines, `Read, Grep, Glob`) specifies staged traffic schedules (`1% → 10% → 50% → 100%`), bake times long enough to surface slow memory or connection leaks, session-affinity keys so users do not bounce between versions mid-flow, and automated promote-or-rollback gates comparing the canary against the **concurrently running stable version** rather than yesterday's off-peak baseline.

Canarying a release that carries a non-backward-compatible database migration breaks either the old or new fleet the moment both query the same database. `canary-release-planner` makes expand-contract schema compatibility a hard prerequisite before any traffic split.

**Add it** when moving off all-at-once deploys for high-risk paths like auth or payments. **Pass on it** for breaking schema changes until you split the migration into expand-contract steps first (see [9 Best Claude Skills for Release Management](/guides/skills/best-claude-skills-for-release-management)).

## Incident recovery and postmortems: the Write-enabled pair

`rollback-plan-writer` and `incident-postmortem-writer` pre-approve `Write` without `Bash`. That lets Claude write Markdown artifacts straight into `docs/runbooks/` or `docs/postmortems/` without prompting—which is convenient, provided you verify the output filename and never let a `Write` skill overwrite an existing signed record blindly.

### 5. `rollback-plan-writer`: prove backward compatibility before deploy

[rollback-plan-writer](/skills/release/rollback-plan-writer) (50 lines, `Read, Grep, Glob, Write`) rejects `"redeploy the previous container"` as a plan. It mines deployment manifests, CI workflows, and scripts to build a bidirectional compatibility matrix (old code against new schema, new code during partial rollout, caches, queues, and secrets), defines objective rollback triggers with decision owners, names the exact **rollback cutoff point** after which forward recovery is safer than reverting, and labels every unverified command as a hypothesis until dry-run in staging.

**Run it** before schema migrations, provider/model cutovers, or config changes where rolling back code could corrupt new writes. **Skip it** for trivial stateless static-copy updates already covered by one-click hosting previews.

### 6. `incident-postmortem-writer`: separate observed facts from inferred causes

[incident-postmortem-writer](/skills/observability/incident-postmortem-writer) (115 lines, `Read, Grep, Glob, Write`) implements the blameless learning discipline in [Chapter 15 of Google's SRE Book](https://sre.google/sre-book/postmortem-culture/). It normalizes five UTC timestamps (impact start, detection, acknowledgement, mitigation, full resolution), tags every timeline row as `observed` (backed by an artifact) or `inferred`, shows explicit arithmetic for user and error-budget impact (`failed / total`), marks missing numbers `"not measured"` instead of inventing precision, and rewrites vague action items ("add monitoring") into verifiable engineering tasks with owners, due dates, and test criteria.

Left without guardrails, general LLM prompts fabricate a tidy single "root cause" story to make the document read cleanly, erasing competing hypotheses and detection gaps. `incident-postmortem-writer` explicitly forces open questions to remain open until evidence closes them.

**Adopt it** after stabilization to turn messy incident channels and deploy logs into a reviewable postmortem. **Avoid using it** during a live outage—pair it with [runbook-writer](/skills/docs/runbook-writer) (91 lines, `Write`, confirm → mitigate → diagnose → escalate → verify) ahead of time so 3am responders have literal copy-pasteable mitigation commands before the page fires.

## Logs and OpenTelemetry traces: the Edit-only telemetry pair

`structured-logging-designer` and `distributed-tracing-instrumenter` pre-approve `Edit` without `Bash`. Because they modify application source code directly while leaving shell commands gated, plan a manual test/build check or a `PostToolUse` linter hook after every run—and inspect every diff carefully for accidental secret logging or high-cardinality label blowups.

### 7. `structured-logging-designer`: queryable JSON records with boundary redaction

[structured-logging-designer](/skills/observability/structured-logging-designer) (56 lines, `Read, Grep, Glob, Edit`) replaces unsearchable interpolated strings (`"user 42 failed"`) with constant `message` keys plus typed JSON fields (`timestamp`, `level`, `service`, `correlation_id`, `tenant_id`). It wires correlation-ID propagation through request-scoped context locals (`AsyncLocalStorage` in Node, `context` in Go, `contextvars` in Python, MDC on the JVM), makes `LOG_LEVEL` runtime-configurable without a redeploy, installs a centralized field-redaction hook (`password`, `token`, `authorization`, `cookie`, `api_key`, `card`) before serialization, and blocks unbounded high-cardinality fields like literal URLs with query strings.

**Enable it** when debugging a single user request requires grepping raw strings across multiple services or when `ERROR` logs fire on routine `404` responses. **Bypass it** if your logging pipeline already enforces a central protobuf/JSON schema via lint rules and you only need cross-service waterfalls.

### 8. `distributed-tracing-instrumenter`: keep W3C `traceparent` alive across queues

[distributed-tracing-instrumenter](/skills/observability/distributed-tracing-instrumenter) (56 lines, `Read, Grep, Glob, Edit`) instruments services against the vendor-neutral OpenTelemetry API and the [W3C Trace Context](https://www.w3.org/TR/trace-context/) `traceparent` wire format (`version-trace-id-parent-id-trace-flags`), leaving backend choice (Tempo, Jaeger, Datadog, Honeycomb) to the Collector exporter. It enables auto-instrumentation first, adds manual spans only at meaningful boundaries (never span-per-function), stamps `trace_id` and `span_id` onto structured logs, enforces trace-wide head or Collector tail sampling, and targets the #1 production tracing bug documented in [OpenTelemetry context propagation](https://opentelemetry.io/docs/concepts/context-propagation/): **dropped context across async queues and background workers**.

Auto-instrumentation handles HTTP and gRPC hops cleanly, then silently starts a brand-new root trace inside Kafka, SQS, or RabbitMQ consumers because in-process context never crossed the broker. `distributed-tracing-instrumenter` explicitly injects `traceparent` into message headers on publish and extracts it as a child span or span link on consume.

**Choose it** when latency spans multiple services or async workers appear as orphaned traces. **Omit it** on a single-process monolith where structured request logs and a database slow-query log already answer every latency question.

## Containers and GitHub Actions: the two Bash-enabled build skills

Our offline audit flags `dockerfile-optimizer` and `github-actions-optimizer` for bare `Bash` in frontmatter. Both request shell access for legitimate engineering reasons—building and sizing Docker images, or querying `gh run list` and resolving action tags to 40-character commit SHAs—which makes them high-leverage once hardened with the Layer 1 and Layer 2 guardrails above.

### 9. `dockerfile-optimizer`: multi-stage builds, cache order, and non-root runtime

[dockerfile-optimizer](/skills/workflow/dockerfile-optimizer) (68 lines, `Read, Grep, Glob, Edit, Bash`) implements [Docker's building best practices](https://docs.docker.com/build/building/best-practices/) and [multi-stage build](https://docs.docker.com/build/building/multi-stage/) guidelines without changing what the container executes. It records a baseline image size (`docker build -t img:before .`), separates compilation toolchains into a `builder` stage, pins base image tags instead of `:latest`, orders manifest `COPY` before application source so dependency layers stay cached across code edits, creates a `.dockerignore` excluding `.git` and `.env`, switches the final runtime stage to a non-root `USER` (using `--chown` on copied artifacts so the non-root user owns what it needs), and verifies before/after image sizes.

**Bring it in** when container images bloat to gigabytes, source-only edits bust dependency caches, or a vulnerability scanner flags containers running as `root`. **Wait on it** on unhardened laptops if you cannot run local `docker build` safely or have not blocked `docker push` in `.claude/settings.json`.

### 10. `github-actions-optimizer`: profile minutes first, then close supply-chain holes

[github-actions-optimizer](/skills/workflow/github-actions-optimizer) (54 lines, `Read, Grep, Glob, Edit, Bash`) refuses to guess why CI is slow. It profiles real job timings via `gh run list` and `gh run view`, identifies the serial `needs:` critical path, adds lockfile-hashed package-store caching (verifying `Cache restored from key` in logs), parallelizes test shards, adds branch `concurrency` cancellation (explicitly **omitting `cancel-in-progress: true` on deploy workflows** so half-finished deploys are never aborted mid-flight), and enforces three rules from [GitHub Actions security hardening](https://docs.github.com/en/actions/reference/security/secure-use):

- Pin third-party actions to full 40-character commit SHAs resolved via `gh api` (preventing mutable-tag compromises).
- Set top-level `permissions: { contents: read }` and elevate per job only where required.
- Quarantine untrusted fork PRs away from `pull_request_target` checkouts so malicious fork scripts cannot exfiltrate repository secrets or write tokens.

**Deploy it** when CI queues stall PRs, Actions minutes spike, or workflows still reference `@v4`/`@main` tags with broad `GITHUB_TOKEN` defaults. **Skip it** when CI overhead is negligible and the real bottleneck is a slow, flaky application test suite—fix the tests first.

## Skills vs. community IaC repos vs. DevOps MCP servers

AgentsCamp's ten skills cover the **operational reliability and delivery loop**—SLOs, alerts, dashboards, logs, traces, Dockerfiles, GitHub Actions, canaries, rollbacks, and postmortems—deliberately omitting heavy cloud-specific IaC generators so startup descriptions stay crisp. Depending on what your team actually ships, compare four distinct layers before piling on more `SKILL.md` files:

| Layer | Best examples | What it owns | What it cannot do |
| --- | --- | --- | --- |
| AgentsCamp SRE loop | 10 audited skills here | Reliability, observability, CI, recovery | Live telemetry queries; Terraform or Helm IaC |
| Community IaC repos | terraform-skill, cc-devops-skills, devops-sre-skills | Terraform, OpenTofu, K8s, Helm, Ansible | Enforce your local settings.json deny rules |
| DevOps MCP servers | Sentry MCP, GitHub MCP, Cloudflare MCP | Live traces, failing runs, cloud APIs | Replace local repo coding standards |
| Isolated subagents | sre-engineer, incident-responder, kubernetes-specialist | Multi-step audits in a clean window | Stay zero-cost on trivial one-file edits |

Several well-known public GitHub repositories complement this ten-skill set when your work centers on cloud IaC, Kubernetes manifests, or broader Claude Code automation:

- [antonbabenko/terraform-skill](https://github.com/antonbabenko/terraform-skill) focuses specifically on Terraform and OpenTofu module structure, cross-cloud design (AWS, Azure, GCP), and CI testing matrices.
- [akin-ozer/cc-devops-skills](https://github.com/akin-ozer/cc-devops-skills) packages broader DevOps generators and validators across Terraform, Ansible, Kubernetes, Helm, Docker, and multiple CI systems.
- [bregman-arie/devops-sre-skills](https://github.com/bregman-arie/devops-sre-skills) collects agent-ready DevOps and SRE `SKILL.md` runbooks, validation routines, and incident or security triage workflows, while [FlorianBruniaux/claude-code-ultimate-guide](https://github.com/FlorianBruniaux/claude-code-ultimate-guide) compiles hooks, subagents, MCP servers, and production workflow templates.

Run `audit-skills.mjs` over *any* third-party repository's `SKILL.md` files before copying them into `.claude/skills/`, and read the skill body plus any bundled `scripts/` for load-time `` !`command` `` preprocessing or frontmatter `hooks`, because Claude Code honors a checked-in project skill's `allowed-tools` grant even during non-interactive `-p` runs.

**Two concrete conditions reverse the core recommendation in this guide:**

1. **Isolated sandbox reversal:** If you run Claude Code exclusively inside a disposable Dev Container or ephemeral CI container with zero production cloud, cluster, or registry credentials mounted, you do not need to withhold `dockerfile-optimizer` or `github-actions-optimizer`—unscoped `Bash` inside that disposable sandbox lets build-and-measure loops finish faster without extra prompt friction.
2. **Live-state reversal:** If your primary bottleneck is pulling live production stack traces, failing GitHub Actions logs, or edge metrics rather than authoring repository configs, skip adding more `SKILL.md` files and connect a read-only scoped MCP server instead—see [Best MCP Servers for DevOps, Cloud & Observability](/guides/mcp/best-mcp-servers-for-devops).

## Rollout order: a phased small-team SRE stack

Avoid installing all ten skills on day one. Roll them out in three phases that match increasing tool privilege:

**Phase 1 — Zero-`Bash` SRE core (passes the offline safety audit out of the box):**

```bash
npx agentscamp add skills/slo-definer
npx agentscamp add skills/alerting-rules-tuner
npx agentscamp add skills/structured-logging-designer
npx agentscamp add skills/rollback-plan-writer
npx agentscamp add skills/incident-postmortem-writer
```

**Phase 2 — Complete telemetry and progressive delivery (still zero `Bash`):**

```bash
npx agentscamp add skills/dashboard-designer
npx agentscamp add skills/distributed-tracing-instrumenter
npx agentscamp add skills/canary-release-planner
npx agentscamp add skills/runbook-writer
```

**Phase 3 — Build and CI automation (only after committing `.claude/settings.json` deny rules and scoping `Bash(...)` prefixes):**

```bash
npx agentscamp add skills/dockerfile-optimizer
npx agentscamp add skills/github-actions-optimizer
```

Before trusting any generated operational command or YAML diff, run `/permissions` in Claude Code to confirm your merged `deny` rules are active, run `audit-skills.mjs` in CI over `.claude/skills/*/SKILL.md` (which exits `0` once Layer 1 scoping is applied and `1` if anyone commits an unscoped `Bash` skill), and verify the target environment, credentials, abort condition, and rollback path yourself. Claude can draft the procedure and tighten your configs; production authorization belongs to the operator.

## Continue exploring

- [Best MCP Servers for DevOps, Cloud & Observability (2026)](/guides/mcp/best-mcp-servers-for-devops) — Connect read-only scoped Sentry, GitHub Actions, Cloudflare, and OTel trace servers when a `SKILL.md` needs live operational data.
- [Claude Code Settings & Permissions: settings.json Explained](/guides/configuration/claude-code-settings-permissions) — Five-layer settings precedence, `deny → ask → allow` evaluation, and Bash wildcard gotchas.
- [Are Claude Skills Safe? A Security Review Checklist](/guides/ai-safety/are-claude-skills-safe) — Manual five-point pre-install review covering bundled scripts, load-time commands, and enterprise managed overrides.
- [9 Best Claude Skills for Observability](/guides/skills/best-claude-skills-for-observability) — Deeper telemetry pairing across logs, traces, load tests, and CPU flamegraphs.
- [9 Best Claude Skills for Release Management](/guides/skills/best-claude-skills-for-release-management) — Sequential release walkthrough from expand-contract migrations to user-facing release notes.
- [Background Job Reliability Auditor](/skills/observability/background-job-reliability-auditor) — Audit queues, workers, idempotency keys, and dead-letter handling (note: declares unscoped `Bash`, so apply the same deny floor).
- [cloud-architect](/agents/infrastructure-devops/cloud-architect) and [kubernetes-specialist](/agents/infrastructure-devops/kubernetes-specialist) — Dedicated subagents for isolated cloud IAM, networking, Helm, and cluster-manifest reviews.
