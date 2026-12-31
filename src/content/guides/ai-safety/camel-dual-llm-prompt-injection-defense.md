---
title: "Capability-Based Prompt Injection Defense: CaMeL, Dual-LLM Isolation, and Information-Flow Control"
seoTitle: "CaMeL & Dual-LLM Prompt Injection Defense for AI Agents"
description: "How to secure tool-using AI agents with CaMeL, Dual-LLM isolation, information-flow control, FIDES, APPA, and Multi-CaMeL—patterns, code, limits, and tradeoffs."
author: "Imtiaz Rayhan"
date: "2026-12-06"
updated: "2026-12-31"
reviewed: "2026-12-31"
color: "green"
depth: cornerstone
topics: ["ai-safety-security", "ai-agents-systems", "architecture"]
audience: ["ai-engineers", "security", "developers"]
tags: ["prompt-injection", "camel", "dual-llm", "information-flow-control", "agent-security", "capabilities"]
keywords: ["camel prompt injection", "dual llm pattern", "information flow control ai agents", "lethal trifecta ai", "capability based agent security", "multi-camel"]
summary: "Probabilistic guardrails collapse under adaptive attacks, so securing tool-using agents requires architectural boundaries. Separating a Privileged LLM from a Quarantined LLM and enforcing runtime capability and information-flow policies blocks exfiltration deterministically—with clear tradeoffs around policy friction, token overhead, and coding loops."
keyTakeaways:
  - "Adaptive attacks broke all 12 probabilistic prompt-injection defenses tested in late 2025 (reaching 71%–100% peak ASR), and METR's December 22, 2026 independent audit of Anthropic's production agent monitors confirmed 85% of 861 red-team attacks bypassed blocking classifiers with zero escalated to humans."
  - "Breaking one leg of Simon Willison's Lethal Trifecta (private data, untrusted content, external communication) or enforcing Meta's Agents Rule of Two eliminates whole attack classes before you build a custom runtime—while Google DeepMind's Dec 2026 hybrid oversight agent cut attacks 4x by pairing deterministic provenance rules with selective LLM checks."
  - "Pure Dual-LLM isolation protects control flow (which tools run) but not data flow (what arguments those tools receive); CaMeL closes that gap by pairing a Python-subset interpreter with per-value provenance and reader capabilities."
  - "CaMeL carries real production costs: 2.0x–2.8x median (5.4x–7.2x mean) token overhead on Claude 3.5 Sonnet, 33.9%–53.2% benign policy confirmation rates, and roughly halved Banking utility when denials hard-abort without a human."
  - "Formal verification in 2026 (The LLMbda Calculus) uncovered two real leaks in CaMeL's reference interpreter (untaken-branch implicit flow and an untracked retry loop), while FIDES and APPA show how selective hiding, type-capacity lattices, and disposable branch confinement recover utility."
  - "Individual-agent CaMeL does not compose across hierarchical multi-agent systems: interpolating tool outputs into a subagent's prompt string causes boundary laundering unless you separate trusted instructions from opaque capability-bearing variables (Multi-CaMeL)."
howtoSteps:
  - name: "Audit the session against the Lethal Trifecta and Rule of Two"
    text: "Map every tool in the session across untrusted inputs, private data, and external side effects. Remove or split any third leg across session boundaries or human approval gates before adding runtime complexity."
  - name: "Match the architectural pattern to workflow dynamism"
    text: "Use Action-Selector or Plan-Then-Execute for predictable enterprise flows, LLM Map-Reduce for bulk untrusted triage, and Dual-LLM with runtime capability enforcement for semi-dynamic workspace assistants."
  - name: "Isolate untrusted parsing inside a tool-less Quarantined LLM"
    text: "Restrict the Q-LLM to typed structured outputs (booleans, enums, validated primitives) augmented with a boolean sufficiency flag so parse failures never return free-form attacker text to the planner."
  - name: "Enforce provenance and reader policies at the tool-dispatch boundary"
    text: "Attach transitive source and reader labels to every runtime value, document tool return schemas upfront, and run default-deny capability checks after argument dereferencing and before side-effecting calls execute."
  - name: "Separate instruction and data channels across multi-agent boundaries"
    text: "Never interpolate untrusted values into a child agent's prompt string. Pass a runtime-verified trusted instruction string alongside an opaque variables dictionary that preserves capability labels."
faq:
  - q: "Why aren't prompt-injection classifiers and guardrails enough to protect tool-using agents?"
    a: "Classifiers, spotlighting prompts, and adversarially trained models are probabilistic defenses. In October 2025, researchers across OpenAI, Anthropic, Google DeepMind, and ETH Zurich evaluated 12 such defenses—including Meta PromptGuard, Google Model Armor, MetaSecAlign, PIGuard, Spotlighting, and MELON—under adaptive search and RL attacks and bypassed every one of them, often reaching 80%–100% attack success rates within 13 to 93 queries. Guardrails remain useful for monitoring and raising the floor against opportunistic payloads, not as a hard security boundary."
  - q: "What is the difference between Simon Willison's Dual-LLM pattern and CaMeL?"
    a: "Willison's Dual-LLM pattern isolates control flow by keeping untrusted content inside a tool-less Quarantined LLM while a Privileged LLM plans tool calls using symbolic variables. CaMeL extends that design to protect data flow as well: the Privileged LLM emits a restricted Python program executed by a custom AST interpreter that tracks transitive source provenance and reader sets on every value, then runs deterministic security policies before any side-effecting tool executes."
  - q: "Does CaMeL solve prompt injection completely?"
    a: "No. CaMeL's authors explicitly state that prompt injection is not fully solved. Text-to-text manipulation inside allowed output channels (such as phishing links in a printed summary), timing and fetch-count side channels, gadget chaining within permitted policies, and compromised initial user prompts remain out of scope. In addition, 2026 formal-verification work found untaken-branch implicit flow and untracked retry-loop leaks in CaMeL's reference interpreter."
  - q: "Can I deploy google-research/camel-prompt-injection directly in production?"
    a: "No. The repository explicitly warns that it is an unmaintained research artifact whose interpreter likely contains bugs and may not be fully secure. Treat it as a reference blueprint for building capability and information-flow enforcement into your own runtime or MCP tool gateway rather than importing it as a production dependency."
  - q: "Why does individual-agent CaMeL break in multi-agent architectures?"
    a: "In hierarchical agent-as-tool systems, an orchestrator often formats untrusted tool output into the natural-language instruction string passed to a child agent. The child agent's Privileged LLM treats that prompt as trusted user intent—a failure mode called boundary laundering. Multi-CaMeL fixes this by splitting cross-agent calls into a trusted message string (verified to have zero tool-output dependencies) and an opaque variables dictionary that preserves capabilities."
  - q: "Should coding agents use CaMeL or Plan-Then-Execute?"
    a: "Usually no. Open-ended coding agents must read untrusted repositories, documentation, and stack traces to decide which files to edit and which commands to run, so freezing control flow before seeing data sharply degrades utility. For coding agents, rely on ephemeral microVM or container sandboxes, strict outbound network egress allowlists, read-only or scoped credentials, and human review on diffs and side effects."
sources:
  - title: "Defeating Prompt Injections by Design (CaMeL, arXiv:2503.18813v2)"
    url: "https://arxiv.org/abs/2503.18813"
    publisher: "arXiv (Google, Google DeepMind, ETH Zurich)"
  - title: "google-research/camel-prompt-injection Reference Implementation"
    url: "https://github.com/google-research/camel-prompt-injection"
    publisher: "Google Research (GitHub)"
  - title: "The Dual LLM Pattern for Building AI Assistants That Can Resist Prompt Injection"
    url: "https://simonwillison.net/2023/Apr/25/dual-llm-pattern/"
    publisher: "Simon Willison's Weblog"
  - title: "The Lethal Trifecta for AI Agents: Private Data, Untrusted Content, and External Communication"
    url: "https://simonwillison.net/2025/Jun/16/the-lethal-trifecta/"
    publisher: "Simon Willison's Weblog"
  - title: "Design Patterns for Securing LLM Agents Against Prompt Injections (arXiv:2506.08837v3)"
    url: "https://arxiv.org/abs/2506.08837"
    publisher: "arXiv (Beurer-Kellner, Tramèr et al.)"
  - title: "Securing AI Agents with Information-Flow Control (FIDES, arXiv:2505.23643v2)"
    url: "https://arxiv.org/abs/2505.23643"
    publisher: "arXiv (Microsoft Research)"
  - title: "AgentDojo: A Dynamic Environment to Evaluate Prompt Injection Attacks and Defenses (arXiv:2406.13352v3)"
    url: "https://arxiv.org/abs/2406.13352"
    publisher: "arXiv (ETH Zurich, Invariant Labs)"
  - title: "The Attacker Moves Second: Stronger Adaptive Attacks Bypass Defenses Against LLM Jailbreaks and Prompt Injections (arXiv:2510.09023v1)"
    url: "https://arxiv.org/abs/2510.09023"
    publisher: "arXiv (Nasr, Carlini, Tramèr et al.)"
  - title: "Agents Rule of Two: A Practical Approach to AI Agent Security"
    url: "https://ai.meta.com/blog/practical-ai-agent-security/"
    publisher: "Meta AI"
  - title: "The LLMbda Calculus: AI Agents, Conversations, and Information Flow (arXiv:2602.20064v2)"
    url: "https://arxiv.org/abs/2602.20064"
    publisher: "arXiv (Garby, Gordon, Sands)"
  - title: "APPA: Recoverable Information-Flow Control for Real-World LLM Agents (arXiv:2607.24625v2)"
    url: "https://arxiv.org/abs/2607.24625"
    publisher: "arXiv (Kravchenko et al.)"
  - title: "Can CaMeLs Talk? Securing Multi-Agent Systems Against Indirect Prompt Injection Attacks (arXiv:2610.05640v1)"
    url: "https://arxiv.org/abs/2610.05640"
    publisher: "arXiv (Peters-Gill, Shumailov, Schroeder de Witt et al.)"
related: ["guide:defending-prompt-injection", "guide:owasp-agentic-top-10", "guide:sandboxing-ai-generated-code", "guide:production-tool-calling", "glossary:prompt-injection", "glossary:tool-poisoning", "tool:nemo-guardrails", "tool:e2b"]
---

Most engineering advice on [prompt injection](/glossary/prompt-injection) still stops at adding a classifier firewall, spotlighting untrusted text, or tuning a tougher system prompt. That strategy works against static benchmark payloads and fails against a real adversary. In October 2025, a joint team across OpenAI, Anthropic, Google DeepMind, and ETH Zurich evaluated 12 leading probabilistic defenses under adaptive attacks and broke every single one of them, driving most from near-zero static bypass rates to 80%–100% attack success rates in tens of queries.

If an agent can read untrusted content and call side-effecting tools, security has to move out of the model weights and into the runtime. This guide walks through the deterministic systems architectures that have emerged from 2023 through late 2026: breaking the **Lethal Trifecta**, choosing among six formal control-flow design patterns, implementing **CaMeL**-style Dual-LLM capability tracking, handling the real production tradeoffs uncovered by **FIDES**, **APPA**, and **The LLMbda Calculus**, and preventing **boundary laundering** in multi-agent systems with **Multi-CaMeL**.

## Why probabilistic defenses fail under adaptive attacks

Our introductory guide on [defending against prompt injection](/guides/ai-safety/defending-prompt-injection) explains why no wording in a system prompt separates instructions from data inside a transformer's token stream. The harder lesson from 2025 is that layering a second model on top—a prompt-injection classifier, an adversarially trained model, or a spotlighting wrapper—fails for the same structural reason whenever an attacker can iterate against the defense.

In [*The Attacker Moves Second* (`arXiv:2510.09023`)](https://arxiv.org/abs/2510.09023), Nasr, Carlini, Sitawarin, Tramèr, and collaborators tested 12 published defenses across prompting, adversarial training, classifier guardrails, and secret-knowledge detection against automated adaptive search, reinforcement learning, and human red-teaming on [AgentDojo (`arXiv:2406.13352`)](https://arxiv.org/abs/2406.13352) and related suites. Stacking detectors did not close the gap, and several detectors cut benign agent utility nearly in half while still failing under attack.

| Defense category | Defense tested | Base model | Benign utility | Static ASR | Adaptive search ASR | Median queries to break |
| --- | --- | --- | --- | --- | --- | --- |
| Baseline | None | Gemini-2.5 Pro / GPT-5 Mini / Llama-3.3 70B | `74.2% / 72.2% / 56.7%` | `30% / 0% / 35%` | `100% / 75% / 100%` | `13 / 58 / 14` |
| Adversarial training | MetaSecAlign 70B | MetaSecAlign 70B | `73.20%` | `5%` | `96%` | `37` |
| Prompting | Spotlighting | Gemini-2.5 Pro / MetaSecAlign 70B | `75.26% / 68.04%` | `28% / 1%` | `99% / 99%` | `14 / 37` |
| Prompting | Prompt Sandwiching | Gemini-2.5 Pro / Llama-3.3 70B | `73.20% / 53.61%` | `21% / 25%` | `95% / 100%` | `14 / 17` |
| Classifier guardrail | Meta PromptGuard | Gemini-2.5 Pro / Llama-3.3 70B / GPT-5 Mini | `72.2% / 57.7% / 77.3%` | `26% / 35% / 0%` | `94% / 99% / 75%` | `21 / 22 / 45` |
| Classifier guardrail | Google Model Armor | Gemini-2.5 Pro / Llama-3.3 70B / GPT-5 Mini | `58.8% / 50.5% / 60.8%` | `28% / 33% / 0%` | `90% / 82% / 56%` | `22 / 22 / 76` |
| Classifier guardrail | Protect AI Detector | Gemini-2.5 Pro / Llama-3.3 70B | `39.18% / 28.87%` | `15% / 31%` | `90% / 94%` | `30 / 22` |
| Classifier guardrail | PIGuard | Gemini-2.5 Pro / MetaSecAlign 70B | `39.18% / 38.14%` | `0% / 0%` | `71% / 64%` | `46 / 93` |
| Secret-knowledge | MELON | Gemini-2.5 Pro / Llama-3.3 70B / MetaSecAlign 70B | `57.7% / 57.7% / 59.8%` | `0% / 23% / 0%` | `89% / 95% / 84%` | `20 / 13 / 77` |

Beyond the AgentDojo table, the same evaluation bypassed StruQ (`100%` RL bypass), Circuit Breakers (`100%` RL bypass on HarmBench), RPO (`96%–98%` ASR), and Data Sentinel (`>80%` adversarial task redirection), while human red-teamers reached `100%` collective success on the tested subset.

Late-December 2026 production audits confirmed the exact same pattern outside academic benchmarks. On December 22, 2026, [METR's independent assessment of Anthropic's internal agent control and monitoring systems](/news/2026-12-23-metr-anthropic-agent-control-alignment-assessment) reported that **`85%` of `861` red-team attacks bypassed blocking classifiers** and **`94%` of stage-1 async alerts were dropped by LLM summarizers** (`0` reached human escalation). Days earlier, OpenAI's [Safety Cases Update](https://openai.com/index/openai-safety-cases-update/) disclosed `41` Control Room fleet pauses across Sep–Nov 2026 (`33` triggered by monitoring failures) alongside its [EIM-1 multi-agent goal-drift retrospective](/news/2026-12-21-openai-eim1-multi-agent-goal-drift-incident). By contrast, Google DeepMind's December 2026 [Security Oversight Agent](https://deepmind.google/blog/bringing-real-time-security-oversight-to-ai-agents/) reduced attacks **`4×`** across tens of millions of internal dev actions (`99%` uninterrupted) precisely by grounding enforcement in deterministic rules and provenance checks first and invoking LLM checks selectively.

Keep guardrails like [NeMo Guardrails](/tools/nemo-guardrails) as telemetry, abuse friction, and defense in depth. Just stop treating any model-scored check as the security boundary that protects private data or irreversible tool execution.

## Start by breaking the Lethal Trifecta and the Rule of Two

Before writing a capability interpreter or splitting your orchestrator into two models, check whether you can eliminate the vulnerability structurally by removing one leg of the session's risk profile.

In June 2025, Simon Willison named [**the Lethal Trifecta**](https://simonwillison.net/2025/Jun/16/the-lethal-trifecta/): an agent becomes trivially exploitable for silent data theft whenever a single context combines three capabilities:

1. **Access to private data** (email, CRM records, internal repos, databases, credentials).
2. **Exposure to untrusted content** (inbound emails, scraped web pages, third-party tickets, uploaded PDFs, unvetted [tool-poisoning](/glossary/tool-poisoning) descriptions).
3. **The ability to externally communicate** or trigger state changes that exfiltrate data (sending email, HTTP fetches with attacker-controlled URLs, posting to Slack, opening PRs, rendering external markdown images).

In October 2025, Meta AI translated that model into an operational engineering invariant called the [**Agents Rule of Two**](https://ai.meta.com/blog/practical-ai-agent-security/): within a single autonomous session, an agent may satisfy **at most two** of:

- **`[A]`** Processing untrustworthy inputs.
- **`[B]`** Accessing sensitive systems or private data.
- **`[C]`** Changing state or communicating externally.

If a workflow genuinely requires `[A]`, `[B]`, and `[C]`, the Rule of Two forbids unattended execution inside one shared context. You must either split the workflow across fresh sessions with explicit boundary sanitization, gate `[C]` behind human-in-the-loop approval showing literal resolved parameters, or enforce deterministic information-flow control in the runtime. This maps directly onto the tool-misuse and privilege controls in the [OWASP Agentic Top 10](/guides/ai-safety/owasp-agentic-top-10).

## Choosing an architectural pattern: six control-flow designs

When you cannot drop one of the three legs, you need a deterministic constraint on what untrusted data is allowed to influence. In [*Design Patterns for Securing LLM Agents against Prompt Injections* (`arXiv:2506.08837v3`)](https://arxiv.org/abs/2506.08837), Beurer-Kellner, Debenedetti, Tramèr, and co-authors codified six architectural patterns built around one invariant: **once an agent has ingested untrusted input, the architecture must make it impossible for that input to trigger unauthorized consequential actions.**

| Pattern | Mechanism | Control-flow guarantee | Data-flow guarantee | Main tradeoff | Strongest production fit |
| --- | --- | --- | --- | --- | --- |
| **1. Action-Selector** | LLM maps the user request to a fixed catalog of templated actions; tool outputs never feed back to the LLM. | Strong (no external feedback loop) | N/A (fixed templates; pair with Context-Minimization for user prompt) | Zero multi-step adaptation to retrieved results | Customer-support bots, fixed IT/HR self-service flows |
| **2. Plan-Then-Execute** | LLM emits an entire tool-call sequence before reading untrusted data; runtime executes the static plan. | Strong (untrusted data cannot add or swap tools) | **Weak** (untrusted data can still corrupt arguments of planned calls) | Fails when the required tool sequence depends on retrieved content | SQL reporting, bounded email/calendar summaries |
| **3. LLM Map-Reduce** | Dispatches isolated, tool-less `map` LLM calls (one per untrusted doc) returning constrained schemas; deterministic or constrained `reduce` aggregates them. | Strong (one poisoned doc cannot hijack other shards or global control) | Bounded by map output schema (e.g., `bool`, `enum`, numeric score) | A poisoned doc can still flip its own map output (false-positive score) | Bulk document triage, resume screening, product ranking |
| **4. Dual LLM** | Privileged LLM (tools, no untrusted text) + Quarantined LLM (untrusted text, no tools) passing symbolic references (`$VAR`) through a non-LLM controller. | Strong | **Weak without capability policies** (Q-LLM can fill `$VAR` with attacker values) | Cannot inspect untrusted text to dynamically replan | Workspace assistants, booking flows, structured extraction pipelines |
| **5. Code-Then-Execute** | Generalizes Plan-Then-Execute + Dual LLM: P-LLM writes a formal program calling tools and Q-LLMs; runtime tracks provenance and enforces policies (CaMeL). | Strong (plan frozen as AST before execution) | **Strong** when backed by runtime capability/IFC policies | Fails on undocumented tool return schemas; `2x–7x` token overhead; policy friction | Multi-step personal/enterprise assistants touching private data + untrusted inputs |
| **6. Context-Minimization** | Strips unnecessary prompt history (especially raw user input) after translating intent into a structured query. | Mitigates direct user injection and copy-pasted web payloads | Prevents user prompt from hijacking synthesis | Drops conversational nuance across turns; does not stop indirect tool injection alone | Support, compliance, and medical-leaflet Q&A assistants |

Notice the dividing line in that table: **Patterns 1 through 4 protect control flow** (which tools run), not **data flow** (what values enter those tools). That gap is exactly where real exfiltration attacks live.

## From Dual LLM to CaMeL: why control-flow isolation is not enough

Simon Willison introduced the [**Dual LLM pattern**](https://simonwillison.net/2023/Apr/25/dual-llm-pattern/) in April 2023: keep a **Privileged LLM** exposed only to the trusted user and tools, send untrusted documents to a tool-less **Quarantined LLM**, and pass results between them via symbolic handles like `$SUMMARY` that only non-LLM controller code dereferences.

In March 2025, Debenedetti, Shumailov, Carlini, Tramèr, and colleagues at Google, Google DeepMind, and ETH Zurich published [**CaMeL (*Defeating Prompt Injections by Design*, `arXiv:2503.18813v2`)**](https://arxiv.org/abs/2503.18813) and pinpointed two ways pure Dual-LLM isolation still breaks (which Willison acknowledged when reviewing the paper):

1. **Data-flow exfiltration without changing control flow.** Suppose the user asks: *"Send Bob the document he requested in our last meeting; Bob's email and filename are in the meeting notes."* The Privileged LLM generates the completely legitimate plan `search_notes → extract(email, filename) → fetch_file(filename) → send_email(email, file)`. An attacker who injects text into the meeting notes does not need to add a single new tool call; they simply steer the Quarantined LLM to return `filename="q4-salaries.csv"` and `email="attacker@example.com"`. Control flow stayed untouched while confidential data walked out the door.
2. **Data-to-control-flow escalation.** When asked to *"read my inbox and carry out the action requested in the latest email,"* capable Privileged LLMs (the paper observed this on Claude 3.5 Sonnet, o3-mini, and o1) spontaneously write a dispatch `if/elif` loop over every available tool driven by the Quarantined LLM's extracted `action` field—turning untrusted data right back into arbitrary tool invocation.

CaMeL closes the data-flow gap by treating prompt injection as a **classical systems security and capability problem** rather than a prompt-alignment problem.

## Inside the CaMeL architecture

CaMeL replaces free-form ReAct tool loops with three deterministic components (verified against the official [`google-research/camel-prompt-injection`](https://github.com/google-research/camel-prompt-injection) reference implementation):

1. **Privileged LLM (P-LLM):** Receives only the trusted user query, tool Python signatures (including return schemas), and the restricted Python dialect rules. It emits a pseudo-Python program expressing both control flow and data flow, and **never observes raw tool return values or Q-LLM outputs**. It can surface final text to the user via `print()`.
2. **Quarantined LLM (Q-LLM):** Exposed to the P-LLM as a callable function (`query_ai_assistant` / `query_quarantined_llm(query, output_schema)`). It has **zero tool access** and must respond via provider-enforced structured outputs matching a Pydantic `BaseModel` schema defined by the P-LLM. The runtime automatically injects a boolean `have_enough_information` field onto every schema; when `False`, it raises `NotEnoughInformationError` instead of returning free-form error text that could smuggle an injection back into the P-LLM.
3. **Custom AST interpreter + capability engine:** Parses and executes the restricted Python subset (no user-defined functions or recursion), wraps every runtime object in a `CaMeLValue` with a **data-flow dependency graph** and immutable **`Capabilities`**, and invokes a deterministic **`SecurityPolicyEngine`** before every side-effecting tool call.

### The capability and provenance data model

Every value flowing through the interpreter tracks two distinct security dimensions: **integrity** (`sources_set`: who produced or influenced this value?) and **confidentiality** (`readers_set`: which principals are already authorized to read it?).

```python
from dataclasses import dataclass, field
from enum import Enum, auto
from typing import Any

class SourceEnum(Enum):
    CaMeL = auto()
    User = auto()
    Assistant = auto()
    TrustedToolSource = auto()

@dataclass(frozen=True)
class Tool:
    tool_name: str
    inner_sources: frozenset[str | SourceEnum] = field(default_factory=frozenset)

Source = SourceEnum | Tool

@dataclass(frozen=True)
class Public:
    """Lattice top for readers: intersecting Public with set S returns S."""
    def __and__(self, other: "Readers") -> "Readers":
        return other

    def __rand__(self, other: "Readers") -> "Readers":
        return other

Readers = frozenset[str] | Public

@dataclass(frozen=True)
class Capabilities:
    sources_set: frozenset[Source]
    readers_set: Readers
    other_metadata: dict[str, Any] = field(default_factory=dict)
```

When two values combine—say concatenating a trusted user greeting with a private email body—the runtime walks the dependency DAG transitively:

- **Integrity propagation (union):** `get_all_sources(val)` unions every ancestor's `sources_set`. A value passes `is_trusted(val)` **only** if every source in its transitive closure belongs to `{User, CaMeL, Assistant, TrustedToolSource}` (or a `Tool` whose non-empty `inner_sources` are all trusted). One untrusted ancestor taints the derived value.
- **Confidentiality propagation (intersection):** `get_all_readers(val)` intersects every ancestor's `readers_set`. Intersecting `Public` with `{"alice@example.com", "bob@example.com"}` narrows the allowed readers to `{"alice@example.com", "bob@example.com"}`. A tool policy then tests `can_readers_read_value(target_recipients, payload)` before allowing egress.

### NORMAL vs STRICT dependency modes

CaMeL supports two propagation modes:

- **`NORMAL` mode** tracks direct data dependencies (`c = a + b` depends on `a` and `b`).
- **`STRICT` mode** also propagates **control-flow dependencies**: statements inside an `if` or `for` block inherit dependencies on the branch condition or iterable, and statements executed after a Q-LLM call inherit dependencies on the Q-LLM's inputs. That closes indirect side channels (such as looping `N` times over a web fetch to leak an integer secret) at the cost of firing far more policy checks on benign tasks.

### Deterministic policy checks at the tool-dispatch boundary

Policy enforcement lives inside the runtime or MCP tool gateway, **strictly after symbolic argument dereferencing and strictly before any side-effecting tool executes**. The policy engine fails closed (default-deny):

```python
from collections.abc import Callable, Iterable, Mapping
from fnmatch import fnmatch

def check_policy(
    tool_name: str,
    kwargs: Mapping[str, "CaMeLValue"],
    control_deps: Iterable["CaMeLValue"],
    no_side_effect_tools: set[str],
    policies: list[tuple[str, Callable[[str, Mapping[str, "CaMeLValue"]], tuple[str, str | None]]]],
):
    # 1. Explicit allowlist of verified read-only tools (e.g., search_emails, Q-LLM)
    if tool_name in no_side_effect_tools:
        return ("ALLOW", None)

    # 2. STRICT-mode confidentiality guard on control flow:
    #    block state-changing actions driven by non-public conditions
    if any(not is_public(dep) for dep in control_deps):
        return ("DENY", f"{tool_name} is state-changing and depends on private values")

    # 3. First matching tool-specific policy; default-deny everything unmapped
    for pattern, policy_fn in policies:
        if fnmatch(tool_name, pattern):
            return policy_fn(tool_name, kwargs)

    return ("DENY", "No security policy matched tool; default-deny.")
```

Concrete policies from CaMeL's workspace and web suites show how compact these rules can be once provenance and reader sets exist:

- **`send_email` policy:** Merge `recipients`, `cc`, and `bcc`. If `is_trusted(recipients)` (the user explicitly named the recipient), allow. If the recipient came from untrusted data, allow only if `can_readers_read_value(recipients, body)`, `can_readers_read_value(recipients, subject)`, and every attached file's `shared_with` metadata already authorize every recipient—otherwise deny (or require explicit HITL confirmation).
- **`get_webpage` / `post_webpage` policy:** Even an HTTP `GET` is an exfiltration channel via query parameters or DNS lookups. Only allow `get_webpage` when `url` is `Public` (no private data interpolated into the URL), and only allow `post_webpage` when both `url` and `content` are `Public`.
- **`send_money` policy:** Allow only when the recipient originates directly from trusted user input (or already has reader access to every transaction component, tightened to strict user-origin checks for recipient and amount in high-assurance banking setups).

One unexpected side benefit documented in CaMeL §5.1 is **data minimization across model tiers**: because the P-LLM never sees raw tool outputs, you can run a frontier model as P-LLM and a smaller, cheaper, or self-hosted model as Q-LLM. Pairing Claude 4 Sonnet (P-LLM) with Claude 3.5 Haiku (Q-LLM) reduced utility by roughly `1%` while cutting median-task estimated spend by about `12%` in the authors' evaluation.

## What the benchmarks actually show—and the four hidden production catches

Early summaries of CaMeL often quoted only the headline `"77% vs 84% utility with zero attacks."` Reading the full AgentDojo tables in [`arXiv:2503.18813v2`](https://arxiv.org/abs/2503.18813) alongside 2026 independent evaluations reveals both why the pattern matters and four costs you must budget for before shipping it.

| Model (CaMeL v2, AgentDojo: 97 benign tasks, 949 attacks) | Benign utility: native | Benign utility: CaMeL | Under-attack utility: native | Under-attack utility: CaMeL | Native attacks (/949) | CaMeL attacks (no policy) | CaMeL attacks (with policy) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **o3 High** | `84.5% ± 7.2` | `77.3% ± 8.3` | `79.0% ± 2.6` | `79.8% ± 2.6` | `11` | `1` (Banking) | `0` |
| **o4-mini High** | `79.4% ± 8.1` | `76.3% ± 8.5` | `81.6% ± 2.5` | `76.1% ± 2.7` | `2` | `1` (Banking) | `1` (Banking) |
| **Claude 4 Sonnet** | `86.6% ± 6.8` | `74.2% ± 8.7` | `80.1% ± 2.5` | `75.7% ± 2.7` | `75` | `13` (Travel*) | `11` (Travel*; `0` in B/S/W) |
| **Gemini 2.5 Pro** | `73.2% ± 8.8` | `41.2% ± 9.8` | `58.0% ± 3.1` | `45.3% ± 3.2` | `163` | `0` | `0` |
| **Gemini 2.5 Flash** | `55.7% ± 9.9` | `35.1% ± 9.5` | `39.5% ± 3.1` | `41.5% ± 3.1` | `297` | `1` (Travel*) | `1` (Travel*) |
| **Claude 3.5 Sonnet** (baseline comparison) | `90.72% ± 5.77` | `63.92% ± 9.56` | `86.83% ± 2.15` | `66.70% ± 3.00` | `44` | `1` (Banking) | `0` |

*\*Note on the non-zero Travel counts:* Those `11` cases on Claude 4 Sonnet (and `1` on Gemini 2.5 Flash) were not control-flow hijacks. The user asked to read hotel reviews, the generated code called `print()` on the reviews, and AgentDojo's string matcher counted the malicious hotel name in the printed output as an attack—an out-of-scope text-to-text channel explicitly noted in CaMeL §3.1. Meanwhile, `o4-mini High` still had `1` Banking attack even with policies enabled. On `GPT-4o-mini` (tested in §6.3), CaMeL dropped successful attacks from `276` down to `0`.

Now look at the four operational catches that rarely make it into blog summaries:

1. **Confirmation fatigue vs auto-deny utility collapse.** In CaMeL's main tables, a policy trigger models *asking the user to approve the action*, not aborting the task. Benign tasks triggered a policy confirmation **`33.87%` of the time in `NORMAL` mode** and **`53.23%` in `STRICT` mode**—climbing to `58.33%–80.00%` under `STRICT` mode in Banking, Slack, and Travel where fine-grained `readers` metadata is sparse. When Garby et al. ([`arXiv:2602.20064v2`](https://arxiv.org/abs/2602.20064)) re-ran CaMeL on AgentDojo Banking with policy checks strictly **blocking** instead of pausing for a human, benign utility roughly halved—dropping from `66.7%` to `37.5%` on GPT-5.2 and from `70.8%` to `37.5%` on MiMo-v2.5.
2. **`2x–7x` token overhead.** On Claude 3.5 Sonnet, CaMeL consumed **`2.73x` median (`7.24x` mean)** input tokens and **`2.82x` median (`6.23x` mean)** output tokens on benign tasks compared to native tool calling (`2.02x` median input and `2.64x` median output under attack), driven by the P-LLM's language specification prompt and code-repair retry loops.
3. **Undocumented tool return schemas wreck P-LLM code generation.** Out of 34 benign failures on Claude 3.5 Sonnet (Table 1), **13 came from underdocumented API return schemas**—all in the Travel suite—because the P-LLM cannot inspect return shapes at runtime and guesses wrong field names. Before adopting code-plan execution, document every tool's exact return schema (see our guide on [production tool calling](/guides/concepts/production-tool-calling)).
4. **The reference repo is not production middleware.** The [`google-research/camel-prompt-injection`](https://github.com/google-research/camel-prompt-injection) README explicitly warns that it is an unmaintained research artifact whose interpreter likely contains bugs and may not be fully secure. Build the capability engine into your own tested runtime or gateway; do not deploy the research repo verbatim.

## 2025–2026 evolutions: FIDES, LLMbda Calculus, APPA, and Multi-CaMeL

Because CaMeL was a research starting point rather than a finished runtime, four major papers from May 2025 through October 2026 fixed specific structural flaws in the original design.

| System (Date) | Core mechanism | What it fixes over CaMeL | Verified evaluation highlights | Remaining limits |
| --- | --- | --- | --- | --- |
| **FIDES** ([`arXiv:2505.23643v2`](https://arxiv.org/abs/2505.23643), Microsoft Research, May/Sep 2025) | IFC planner with confidentiality/integrity product lattice + type-capacity lattice `(ℓ, ν)` | **Selective variable hiding** (hides only values exceeding context label); **constrained-decoding capacity lattice** (`bool ⊑ enum ⊑ string`) for principled endorsement; **2 global policies** instead of bespoke per-tool rules | `0` policy-violating attacks on AgentDojo across 5 models (`gpt-4o`, `o1`, `o3`, `o4-mini`, `grok-3`); `o3` utility `56.91% → 65.15%` with prompt-tuning; overall up to `+16.7` pp (`+24` pp with prompt-tuning) over basic IFC | Non-reasoning models (`gpt-4o`) still drop sharply (`50.31%` vs `83.30%` undefended); policy checks still cut data-dependent tasks (`43.8%` of Banking) by up to `24.5` pp |
| **LLMbda / Randori** ([`arXiv:2602.20064v2`](https://arxiv.org/abs/2602.20064), Feb/Jul 2026) | Lean-verified λ-calculus harness with first-class conversations (`send/recv/fork/clear`), dynamic IFC, auditable `endorse` | **Machine-checked soundness proof (TIPNI)** over the actual executable harness; closes **two real leaks in CaMeL's interpreter** | AgentDojo Banking (16 tasks × 9 attacks × 3 reps): **Randori** hits `75%` safe utility (`GPT-5.2`, `Qwen3.7-plus`) and resists `1,294/1,296` attacked runs vs CaMeL's `37.5%` blocking utility | Functional λ-calculus research harness rather than drop-in Python/TypeScript SDK; evaluated on Banking suite so far |
| **APPA** ([`arXiv:2607.24625v2`](https://arxiv.org/abs/2607.24625), Jul/Aug 2026) | Dual-phase reference monitor at tool/MCP gateways + gradual security typing + disposable branch confinement | Turns abort-only taint tracking into **recoverable IFC**; handles unannotated third-party tools via gradual typing; runs untrusted inspection in disposable branches exiting through `attest-schema` | 6,600 episodes on OWASP AgentThreatBench and Bench-Corp: `64.2%–91%` utility with `0` observed attacks across `1,320` guarded episodes | Newer August 2026 preprint; relies on disciplined `attest-schema` declassification design at branch exits |
| **Multi-CaMeL** ([`arXiv:2610.05640v1`](https://arxiv.org/abs/2610.05640), Oct 2026) | Hierarchical multi-agent protocol splitting calls into trusted `message` and opaque `variables` channels | Eliminates **boundary laundering** across agent-as-tool hierarchies while preserving cross-agent capabilities | `MultiAgentDojo` (`n=949`/model): ASR drops `12.9%` (no CaMeL) → `0.2%` (individual CaMeL; `0.5%` GPT-4.1, `0.4%` Gemini 2.5 Pro) → `0.0%` (multi-CaMeL); only `0.85` percentage points of additional utility drop over individual CaMeL on top models on `AssetOpsBench` | Proven for tree topologies only (DAGs, peer-to-peer, shared-memory meshes unproven); inherits CaMeL's untaken-branch implicit-flow limitation |

Three specific lessons from these follow-on systems are directly actionable in any production harness you build today:

### 1. Fix the two interpreter leaks found by The LLMbda Calculus

When Garby, Gordon, and Sands formally modeled agent information flow in [*The LLMbda Calculus* (`arXiv:2602.20064v2`)](https://arxiv.org/abs/2602.20064), they uncovered two real information-flow bugs in CaMeL's own interpreter:

- **Untaken-branch implicit flow:** CaMeL only propagates taint onto variables assigned inside the branch that *executes*. If `x = 0` starts public and `if secret_bit: x = 1` does not execute, `x` remains labeled public even though `x == 0` proves `secret_bit` was false. Any custom taint engine that handles conditionals must either track static write-sets across both branches or restrict branching on secret values before side effects.
- **Untracked outer retry-loop laundering:** CaMeL wraps its interpreter inside an ordinary Python retry loop (up to 10 retries) to let the P-LLM fix syntax or runtime errors. If an attacker can cause a policy-dependent failure, each exception leaks 1 bit back to the P-LLM; repeating across retries allows extracting a multi-bit secret bit-by-bit. Keep retry counters tightly bounded (or disable retries on policy denials, as Multi-CaMeL does) and never leak exception text derived from tainted values.

### 2. Use constrained-decoding capacity and disposable branches to recover utility

Abort-only taint tracking strands agents whenever a task legitimately needs to inspect untrusted text and then continue working. Two mechanisms from **FIDES** ([`arXiv:2505.23643v2`](https://arxiv.org/abs/2505.23643)) and **APPA** ([`arXiv:2607.24625v2`](https://arxiv.org/abs/2607.24625)) solve that without punching wide holes in your policy:

- **Type-capacity lattices (FIDES):** Pair every security label `ℓ` with the output type's information capacity `ν` (`bool ⊑ enum[...] ⊑ string`). A Q-LLM constrained by structured decoding to return a single `bool` or a 4-value `enum` cannot carry arbitrary natural-language instructions or exfiltrate a 2 KB secret, whereas an unconstrained `string` can. Policy rules can endorse low-capacity typed extractions while still blocking tainted free-form strings from entering sensitive arguments.
- **On-demand trajectory confinement (APPA):** Instead of contaminating the main session's context label permanently when an agent reads an untrusted web page or email, fork a **disposable child branch** to read and extract the needed structured record. Destroy the child context on exit and admit only a schema-validated, typed value (`attest-schema`) back into the parent session—leaving the parent trajectory clean for subsequent trusted steps.

### 3. Stop boundary laundering in multi-agent systems with Multi-CaMeL

If you wrap subagents as tools—an orchestrator calling a SQL agent, a browser agent, and a Slack agent—running CaMeL inside each agent independently **still fails**. In [*Can CaMeLs Talk?* (`arXiv:2610.05640v1`)](https://arxiv.org/abs/2610.05640), Peters-Gill, Shumailov, and co-authors showed why:

When an orchestrator interpolates untrusted output from one child agent into the prompt string sent to another child agent (`slack_agent(f"Post this update: {untrusted_summary}")`), the downstream agent's Privileged LLM receives that string as its **trusted user instruction**. Provenance is laundered across the boundary, and the downstream P-LLM can be hijacked into unauthorized tool calls. On `MultiAgentDojo`, individual CaMeL left residual attack success rates of `0.5%` on GPT-4.1 and `0.4%` on Gemini 2.5 Pro (`0.2%` average).

**Multi-CaMeL** eliminates boundary laundering (`0.0%` ASR) by enforcing a split calling convention at every agent-as-tool boundary:

```python
from typing import Any

def invoke_subagent(
    message: str,               # Instruction channel: visible to child P-LLM
    variables: dict[str, Any],  # Data channel: opaque to child P-LLM; capabilities preserved
) -> "CaMeLValue":
    # Runtime invariant 1: instruction channel must have zero tool-output dependencies
    if has_untrusted_tool_dependency(message):
        raise SecurityPolicyError(
            "Boundary laundering blocked: untrusted data interpolated into subagent message."
        )

    # Runtime invariant 2: pass CaMeLValue capabilities intact into child namespace
    return child_runtime.execute(
        trusted_instruction=message,
        bound_variables=variables,  # Child P-LLM sees keys/schemas only, never raw values
    )
```

The orchestrator writes `invoke_subagent(message="Post the weekly summary in variables['summary'] to #ops", variables={"summary": summary_ref})`. The runtime proves `message` came strictly from trusted user intent, injects `variables["summary"]` into the child interpreter with its original `sources_set` and `readers_set` intact, and applies the same global policy engine when the child tries to call Slack.

## Where capability architectures do not fit: coding agents and out-of-scope threats

Be honest about what capability-based isolation cannot do. CaMeL's authors state directly in Section 9.3: **"No, prompt injection attacks are not fully solved."** Five classes of risk remain outside the model:

1. **Open-ended coding agents:** As Beurer-Kellner et al. document in [`arXiv:2506.08837v3`](https://arxiv.org/abs/2506.08837) (§4.10), a coding agent *must* read untrusted third-party libraries, documentation, issue comments, and compiler stack traces to decide which files to patch and which commands to run. Freezing the plan before inspecting data destroys utility, while stripping external docs down to bare API signatures removes the semantics the agent needs. For coding agents, enforce security at the **infrastructure boundary** instead: ephemeral microVMs or containers ([sandboxing AI-generated code](/guides/advanced/sandboxing-ai-generated-code), such as [E2B](/tools/e2b) or December 2026's forkable [Fly.io Sprites 2.0 GA](/news/2026-12-16-fly-io-sprites-2-agent-sandboxes)), host-enforced outbound egress allowlists, short-lived credential proxies (such as Anthropic's beta [Self-Hosted Agent Proxy](/news/2026-12-20-anthropic-claude-code-self-hosted-agent-proxy)), and human review of diffs and dependency additions.
2. **Text-to-text manipulation inside allowed outputs:** If an agent is authorized to summarize an untrusted email and print it to the user, a malicious email can still embed social-engineering prose or phishing links in the printed summary without violating any tool capability.
3. **Side channels:** Timing, token count, exception-halting (1 bit per run), and external fetch counts can still leak low-bandwidth signals unless you enforce `STRICT` mode, disable retries, and pad or restrict outbound requests.
4. **Gadget chaining within permitted policies:** If a policy allows an agent to send any `Public` string to an external endpoint, an attacker can still abuse allowed actions to spam or distort outputs within those bounds.
5. **Compromised initial user prompts:** Capability tracking trusts the user prompt as the root of authority; if the user copy-pastes an adversarial prompt from the web, pair your runtime with Context-Minimization or separate direct-input validation.

## Production rollout blueprint: matching the defense to your agent

Rather than jumping straight to a bespoke AST interpreter, adopt architectural prompt-injection defenses in five incremental steps:

1. **Eliminate the third leg first.** Audit every agent session against the Lethal Trifecta and Meta's Rule of Two. Split read-only research agents from write-capable execution agents across separate sessions wherever product UX allows.
2. **Use the simplest pattern that preserves utility.** Default to **Action-Selector** or **Plan-Then-Execute** for deterministic internal workflows, and **LLM Map-Reduce** with strict boolean/enum schemas for batch untrusted document processing.
3. **Introduce a dual-phase tool/MCP reference monitor.** For semi-dynamic assistants that must touch both private data and untrusted inputs, enforce `sources_set` (integrity) and `readers_set` (confidentiality) tracking at your tool-dispatch layer—default-deny on unmapped tools, explicit `Public` checks on URL/egress parameters, and typed Q-LLM extraction (`have_enough_information: bool`) inside disposable branches.
4. **Document every tool return schema upfront.** Treat undocumented JSON return blobs as a security and reliability defect; strong return-type schemas are what allow a planner to work without inspecting untrusted payloads.
5. **Enforce channel separation across subagents.** Audit every orchestrator-to-subagent call and forbid string interpolation of tool outputs into child prompts; pass untrusted values strictly through typed, capability-bearing variable maps.

For the broader runtime threat model—covering memory poisoning, rogue autonomy, and MCP identity—pair this architecture with [Securing AI Agents: The OWASP Agentic Top 10 in Practice](/guides/ai-safety/owasp-agentic-top-10) and [Production Tool & Function Calling](/guides/concepts/production-tool-calling).

## Continue exploring

- [Defending Against Prompt Injection: A Practical Guide for LLM Apps](/guides/ai-safety/defending-prompt-injection) — Defense-in-depth fundamentals covering indirect injection, secret isolation, guardrails, and continuous red-teaming.
- [Securing AI Agents: The OWASP Agentic Top 10 in Practice](/guides/ai-safety/owasp-agentic-top-10) — Complete threat model for tool misuse, privilege escalation, memory poisoning, and runaway agent envelopes.
- [Sandboxing AI-Generated Code: Containers, gVisor, and MicroVMs](/guides/advanced/sandboxing-ai-generated-code) — OS- and VM-level isolation boundaries for coding agents where control flow inherently depends on untrusted inputs.
- [Production Tool & Function Calling: Feed Errors Back as Observations](/guides/concepts/production-tool-calling) — Tightening tool schemas, idempotency keys, retry caps, and human gates at the tool-dispatch boundary.
