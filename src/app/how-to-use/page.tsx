import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  BookText,
  FileCode2,
  Terminal,
  Wrench,
} from "lucide-react";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { faqPageGraph, jsonLdHtml } from "@/lib/seo/jsonld";
import { FaqSection } from "@/components/content/FaqSection";
import { Breadcrumbs } from "@/components/content/Breadcrumbs";
import { CopyButton } from "@/components/content/CopyButton";
import { Panel } from "@/components/ui/panel";
import { Eyebrow } from "@/components/ui/eyebrow";
import { sectionHeading } from "@/components/ui/typography";

export const metadata: Metadata = buildPageMetadata({
  title: "How to use",
  description:
    "How to use AgentsCamp: start with the guides, tool directory, and glossary, then copy, download, or install agents, skills, and slash commands into Claude Code.",
  path: "/how-to-use",
});

const faq = [
  {
    q: "Are AgentsCamp agents and skills free to use?",
    a: "Yes. Everything on AgentsCamp is free to read, copy, download, and install. Agents, skills, and commands are plain Markdown files you drop into your .claude directory.",
  },
  {
    q: "Where should I start on AgentsCamp?",
    a: "Pick your role on the Start here page — developer, AI engineer, DevOps, security, sales, founder, marketer, designer, or analyst — for a short reading order followed by the tools, skills, and agents curated for that work. Developers new to coding agents begin with What Is Claude Code? and Installing Claude Code. Use the tools directory to compare products and the glossary to decode terms.",
  },
  {
    q: "What is the difference between an agent, a skill, and a slash command?",
    a: "Agents are specialized subagents with their own system prompt and isolated context window. Skills are capabilities Claude loads on demand via progressive disclosure. Slash commands are reusable prompts you invoke with /name.",
  },
  {
    q: "Can I use AgentsCamp content with tools other than Claude Code?",
    a: "The agents, skills, and commands follow Claude Code's file format, so they install directly into Claude Code. The guides and the tools directory are useful for any AI-assisted coding workflow.",
  },
  {
    q: "Does AgentsCamp offer machine-readable content for LLMs and agents?",
    a: "Yes. Every content page has a clean Markdown version at the same URL with a .md suffix, and agents that request a page with Accept: text/markdown get that version automatically. The catalog is indexed at /llms.txt (which links a full index per content type, such as /agents/llms.txt), and /llms-full.txt has every page concatenated.",
  },
  {
    q: "How do I install a Claude Code agent?",
    a: "Copy or download the agent's Markdown file from its page into .claude/agents/ (project) or ~/.claude/agents/ (personal). Claude Code delegates to it automatically based on its description, or you can invoke it explicitly. If you prefer the terminal, npx agentscamp add agents/<name> does the same (add -g for ~/.claude).",
  },
  {
    q: "Can I install AgentsCamp content from the command line?",
    a: "Yes. The agentscamp npm package bundles the full catalog. Run npx agentscamp to pick what to install interactively, npx agentscamp --all to install everything into ~/.claude, or npx agentscamp add <type>/<name> to install specific items into your project. npx agentscamp list and search explore the catalog offline.",
  },
];

const PILLARS = [
  {
    icon: BookOpen,
    title: "Start with the guides",
    body: "Deep-dives, side-by-side comparisons, and practical workflows — each opening with a bottom-line summary, steps at a glance, and primary sources.",
    href: "/guides",
    cta: "Browse guides",
  },
  {
    icon: Wrench,
    title: "Compare AI tools",
    body: "Evaluated profiles of editors, CLIs, MCP servers, SDKs, and platforms with pricing tiers, platforms, licenses, and alternatives tables.",
    href: "/tools",
    cta: "Open tool directory",
  },
  {
    icon: BookText,
    title: "Decode AI terms",
    body: "Plain-language, answer-first definitions of AI and LLM engineering terms, each linking out to the deeper comparison or implementation guide.",
    href: "/glossary",
    cta: "Open A–Z glossary",
  },
  {
    icon: Terminal,
    title: "Install into Claude Code",
    body: "Every agent, skill, and slash command ships in Claude Code's real Markdown format — copy directly, download, or install via npx.",
    href: "/for/developers",
    cta: "Developer path",
  },
];

const ARTIFACT_PATHS = [
  {
    kind: "Agents",
    href: "/agents",
    projectPath: ".claude/agents/<name>.md",
    personalPath: "~/.claude/agents/<name>.md",
    how: "Subagents with isolated context windows; Claude delegates automatically from the description or on explicit request.",
  },
  {
    kind: "Skills",
    href: "/skills",
    projectPath: ".claude/skills/<name>/SKILL.md",
    personalPath: "~/.claude/skills/<name>/SKILL.md",
    how: "Loaded on demand via progressive disclosure so they only consume context when relevant; multi-file skills bundle extra resources.",
  },
  {
    kind: "Slash commands",
    href: "/commands",
    projectPath: ".claude/commands/<name>.md",
    personalPath: "~/.claude/commands/<name>.md",
    how: "Reusable prompts invoked explicitly with /<name>; accept parameters via $ARGUMENTS.",
  },
];

const CLI_EXAMPLES = [
  {
    title: "Open the interactive picker",
    command: "npx agentscamp",
    label: "Copy picker command",
  },
  {
    title: "Install the full catalog globally in ~/.claude/",
    command: "npx agentscamp --all",
    label: "Copy full catalog command",
  },
  {
    title: "Install all agents globally",
    command: "npx agentscamp install agents",
    label: "Copy all agents command",
  },
  {
    title: "Add a skill and a command to this project",
    command: "npx agentscamp add skills/dependency-audit commands/plan-feature",
    label: "Copy add command",
  },
  {
    title: "Search the catalog",
    command: 'npx agentscamp search "code review"',
    label: "Copy search command",
  },
];

export default function Page() {
  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdHtml(faqPageGraph("/how-to-use", faq)),
        }}
      />
      <Breadcrumbs
        items={[{ label: "Home", href: "/" }, { label: "How to use" }]}
      />

      <header className="mb-12 border-b-2 border-foreground pb-8">
        <Eyebrow className="mb-3 text-primary">Guide to the hub</Eyebrow>
        <h1 className="max-w-4xl text-3xl font-bold leading-[1.06] tracking-[-0.032em] text-foreground sm:text-4xl lg:text-5xl">
          How to use AgentsCamp
        </h1>
        <p className="measure mt-4 text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
          A reading-first hub: start with the guides, use the tool directory to
          compare options, and use the glossary to decode terms. When you are
          ready to build, copy or CLI-install Claude Code agents, skills, and
          commands directly into your repo.
        </p>
      </header>

      {/* 4-column hub workflow cards */}
      <section aria-label="How the hub fits together" className="mb-12">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((p) => {
            const Icon = p.icon;
            return (
              <Panel
                key={p.title}
                variant="interactive"
                padding="md"
                asChild
              >
                <Link href={p.href} className="group flex h-full flex-col">
                  <Icon className="size-5 text-primary" aria-hidden />
                  <h2 className="mt-4 text-lg font-semibold leading-snug tracking-[-0.02em] text-foreground transition-colors group-hover:text-primary">
                    {p.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {p.body}
                  </p>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-medium text-primary">
                    {p.cta}
                    <ArrowRight
                      className="size-3.5 transition-transform group-hover:translate-x-0.5"
                      aria-hidden
                    />
                  </span>
                </Link>
              </Panel>
            );
          })}
        </div>
      </section>

      {/* Where Claude Code files live */}
      <section aria-labelledby="install-paths" className="mb-12">
        <div className="mb-6 border-b border-border pb-4">
          <h2 id="install-paths" className={sectionHeading}>
            Installing Claude Code artifacts
          </h2>
          <p className="measure mt-1.5 text-sm text-muted-foreground sm:text-base">
            Project files commit cleanly to git for your whole team; personal
            files under <code className="font-mono text-xs">~/.claude/</code>{" "}
            apply across every repo.
          </p>
        </div>

        <div className="overflow-x-auto rounded-lg border border-border bg-card shadow-card">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="border-b border-border bg-secondary font-mono text-xs text-muted-foreground">
              <tr>
                <th className="px-4 py-3 font-medium">Type</th>
                <th className="px-4 py-3 font-medium">Project scope</th>
                <th className="px-4 py-3 font-medium">Personal scope</th>
                <th className="px-4 py-3 font-medium">How Claude uses it</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {ARTIFACT_PATHS.map((row) => (
                <tr key={row.kind}>
                  <td className="px-4 py-3 align-top font-semibold">
                    <Link
                      href={row.href}
                      className="text-primary hover:underline"
                    >
                      {row.kind}
                    </Link>
                  </td>
                  <td className="px-4 py-3 align-top font-mono text-xs text-foreground">
                    {row.projectPath}
                  </td>
                  <td className="px-4 py-3 align-top font-mono text-xs text-muted-foreground">
                    {row.personalPath}
                  </td>
                  <td className="px-4 py-3 align-top text-muted-foreground">
                    {row.how}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* CLI + Machine-readable endpoints side by side */}
      <section
        id="cli"
        aria-labelledby="cli-heading"
        className="mb-12 scroll-mt-24 grid grid-cols-1 gap-6 lg:grid-cols-12"
      >
        <Panel
          variant="raised"
          padding="none"
          className="overflow-hidden shadow-raised lg:col-span-7"
        >
          <div className="flex items-center gap-2 border-b border-border bg-secondary px-6 py-4">
            <Terminal className="size-4 text-primary" aria-hidden />
            <h2
              id="cli-heading"
              className="font-mono text-xs font-semibold text-foreground"
            >
              Optional: install with the CLI
            </h2>
          </div>
          <div className="p-6">
            <p className="text-sm leading-relaxed text-muted-foreground">
              The <code className="font-mono text-xs text-foreground">agentscamp</code>{" "}
              npm package bundles the full catalog with zero runtime
              dependencies. Bulk installs default to{" "}
              <code className="font-mono text-xs text-foreground">~/.claude/</code>;
              targeted <code className="font-mono text-xs text-foreground">add</code>{" "}
              writes to your current project&apos;s{" "}
              <code className="font-mono text-xs text-foreground">.claude/</code>{" "}
              (pass <code className="font-mono text-xs text-foreground">-g</code>{" "}
              or <code className="font-mono text-xs text-foreground">--project</code>{" "}
              to override).
            </p>
            <ul className="mt-4 divide-y divide-border border-t border-border">
              {CLI_EXAMPLES.map(({ title, command, label }) => (
                <li key={command} className="py-3 last:pb-0">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-sm font-medium">{title}</span>
                    <CopyButton
                      text={command}
                      label={label}
                      eventLabel="how_to_use:cli"
                    />
                  </div>
                  <code className="mt-1 block break-words font-mono text-xs leading-relaxed text-foreground">
                    {command}
                  </code>
                </li>
              ))}
            </ul>
          </div>
        </Panel>

        <Panel variant="recessed" padding="md" className="flex flex-col lg:col-span-5">
          <div className="flex items-center gap-2">
            <FileCode2 className="size-4 text-primary" aria-hidden />
            <Eyebrow as="h2" className="text-primary">
              For AI agents &amp; LLMs
            </Eyebrow>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            Every content page has a clean Markdown twin at the same URL plus a{" "}
            <code className="font-mono text-xs text-foreground">.md</code>{" "}
            suffix, and requests carrying{" "}
            <code className="font-mono text-xs text-foreground">
              Accept: text/markdown
            </code>{" "}
            receive it automatically.
          </p>
          <ul className="mt-4 divide-y divide-border border-t border-border text-sm">
            <li className="flex items-center justify-between py-2.5">
              <a
                href="/llms.txt"
                className="font-mono text-xs font-medium text-primary hover:underline"
              >
                /llms.txt
              </a>
              <span className="text-xs text-muted-foreground">
                Catalog overview
              </span>
            </li>
            <li className="flex items-center justify-between py-2.5">
              <a
                href="/agents/llms.txt"
                className="font-mono text-xs font-medium text-primary hover:underline"
              >
                /agents/llms.txt
              </a>
              <span className="text-xs text-muted-foreground">
                Per-type index
              </span>
            </li>
            <li className="flex items-center justify-between py-2.5">
              <a
                href="/llms-full.txt"
                className="font-mono text-xs font-medium text-primary hover:underline"
              >
                /llms-full.txt
              </a>
              <span className="text-xs text-muted-foreground">
                Full Markdown corpus
              </span>
            </li>
          </ul>
          <p className="mt-auto pt-4 text-xs text-muted-foreground">
            New to Claude Code? Start with{" "}
            <Link
              href="/guides/getting-started/what-is-claude-code"
              className="font-medium text-primary hover:underline"
            >
              What Is Claude Code?
            </Link>{" "}
            or pick your role on{" "}
            <Link href="/for" className="font-medium text-primary hover:underline">
              Start here
            </Link>
            .
          </p>
        </Panel>
      </section>

      <div className="measure">
        <FaqSection faq={faq} />
      </div>
    </div>
  );
}
