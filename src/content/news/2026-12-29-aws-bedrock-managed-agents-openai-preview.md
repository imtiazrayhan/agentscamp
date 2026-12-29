---
title: "AWS Previews Bedrock Managed Agents for OpenAI Codex Harness"
description: "AWS opens Bedrock Managed Agents for OpenAI (BMA) preview with SigV4 IAM, but no per-user isolation, non-durable failed turns, and 4 regions."
kind: "update"
category: "agents"
date: "2026-12-29"
author: "Imtiaz Rayhan"
topics:
  - "ai-agents-systems"
  - "llm-app-dev"
  - "mlops-ai-infra"
  - "ai-safety-security"
audience:
  - "developers"
  - "ai-engineers"
  - "devops"
  - "security"
tags:
  - "aws"
  - "amazon-bedrock"
  - "openai"
  - "codex"
  - "managed-agents"
  - "mcp"
summary: "AWS launched Amazon Bedrock Managed Agents for OpenAI (BMA) in preview on December 28, 2026, running OpenAI's Codex harness with IAM SigV4 auth and no preview harness fee. Bedrock docs show four Regions (no EU), no per-user isolation, non-durable failed turns, and 16 omitted Agents API features."
keyTakeaways:
  - "BMA runs OpenAI's Codex agent loop on regional Bedrock endpoints (bedrock.<region>.amazonaws.com/openai/v1) across us-east-1, us-east-2, us-west-2, and ap-south-1 with no extra harness fee during preview—only standard Bedrock inference and AWS compute/logging charges."
  - "Tools and shell commands stay out of Bedrock's control plane: callers pick environment.type none, aws_bedrock_agentcore (AgentCore Runtime running Linux ARM64 codex 0.154.0+ exec-server), or self_hosted (outbound TLS exec-server, no inbound ports)."
  - "Migrating from the older bedrock-mantle endpoint (cutover started December 1, 2026) breaks compatibility: existing sessions do not carry over, IAM users and Bedrock API keys are refused (SigV4 IAM role sessions only), and bare model IDs fail without us., in., or global. inference profile prefixes."
  - "Preview operations carry sharp edge cases: failed turns are not stored durably (GET returns idle with error: null unless callers stream SSE beforehand), retries on session creation and events are non-idempotent, and account request quotas are unpublished."
  - "Preview security docs warn there is no per-user isolation—any IAM principal with BMA permissions in an account and Region can inspect or delete every session and saved agent—and commands inside AgentCore Runtime can read Runtime role credentials that outlive session deletion."
sources:
  - title: "Introducing Amazon Bedrock Managed Agents for OpenAI (preview)"
    url: "https://aws.amazon.com/blogs/machine-learning/introducing-amazon-bedrock-managed-agents-for-openai-preview/"
    publisher: "AWS"
  - title: "Amazon Bedrock Managed Agents for OpenAI (BMA) (preview)"
    url: "https://docs.aws.amazon.com/bedrock/latest/userguide/bedrock-managed-agents-openai.html"
    publisher: "AWS"
  - title: "How BMA differs from OpenAI's Agents API"
    url: "https://docs.aws.amazon.com/bedrock/latest/userguide/bedrock-managed-agents-openai-differences.html"
    publisher: "AWS"
  - title: "BMA Security and IAM"
    url: "https://docs.aws.amazon.com/bedrock/latest/userguide/bedrock-managed-agents-openai-security.html"
    publisher: "AWS"
  - title: "BMA Quotas and Limitations"
    url: "https://docs.aws.amazon.com/bedrock/latest/userguide/bedrock-managed-agents-openai-quotas-limitations.html"
    publisher: "AWS"
  - title: "Migrate from the bedrock-mantle endpoint"
    url: "https://docs.aws.amazon.com/bedrock/latest/userguide/bedrock-managed-agents-openai-migrate.html"
    publisher: "AWS"
  - title: "openai-on-aws/bedrock-managed-agents Sample Repository"
    url: "https://github.com/openai-on-aws/bedrock-managed-agents"
    publisher: "AWS / OpenAI"
related:
  - "tool:openai-agents-sdk"
  - "tool:codex-cli"
  - "guide:codex-subagents"
  - "guide:best-mcp-gateways-2026"
  - "guide:sandboxing-ai-generated-code"
  - "glossary:agent-harness"
faq:
  - q: "Does Amazon Bedrock Managed Agents for OpenAI require an OpenAI API key?"
    a: "No. Requests sign with AWS Signature Version 4 (SigV4) using IAM role session credentials against bedrock.<region>.amazonaws.com/openai/v1. IAM users, the root user, and Amazon Bedrock API keys are rejected with HTTP 401."
  - q: "Can multiple users safely share one AWS account and Region on BMA during preview?"
    a: "No. AWS documents no per-user isolation in preview: anyone with IAM access to BMA sessions and agents in an account and Region can view, use, and delete sessions and saved agents created by other callers."
  - q: "Which OpenAI Agents API features are missing from Bedrock Managed Agents?"
    a: "BMA omits app-side custom function calling (requiring STDIO or AgentCore Gateway MCP tools instead), programmatic tool calling, tool search, plugins, automatic tool approval, idempotency keys, webhooks, cross-session memory, PDF/text document uploads, budget controls, and 12-hour prompt caching."
---

AWS announced **Amazon Bedrock Managed Agents for OpenAI (BMA)** in preview on December 28, 2026, hosting OpenAI's Codex [agent harness](/glossary/agent-harness) directly on Amazon Bedrock under `/openai/v1/` with IAM Signature Version 4 (SigV4) authentication and no separate harness fee during preview. Reconciling the launch post against AWS's Bedrock user guide clarifies the real deployment boundary: BMA removes agent-loop plumbing for AWS-native teams, yet ships with four Regions, no per-user session isolation, non-durable failed turns, and 16 omitted OpenAI Agents API features.

## How Bedrock splits the Codex harness from tool compute

BMA manages the agent loop, durable session history (stored in Bedrock until explicitly deleted, encrypted with an AWS-owned or customer KMS key), context compaction, turn steering/cancellation, `SKILL.md` skills, and optional parallel [Codex subagents](/guides/advanced/codex-subagents) (`multi_agent`). Inference and session state stay on Bedrock, while tool execution stays on customer-controlled compute across three `environment.type` modes:

| Environment | Where commands run | Key operational requirement |
| --- | --- | --- |
| `none` | No shell or local files; AgentCore Gateway MCP only | Session create must include initial `input` |
| `aws_bedrock_agentcore` | Per-session container on AgentCore Runtime | ECR image with Linux ARM64 `codex` `0.154.0+` (`codex-aarch64-unknown-linux-musl`) |
| `self_hosted` | Customer host/container running `codex exec-server` | Outbound TLS signed with SigV4 (no inbound ports); customer owns hardening |

BMA adds no harness surcharge in preview (pricing may change at GA). Teams still pay standard Bedrock OpenAI inference rates, AgentCore Runtime/ECR/S3/CloudWatch usage, CloudTrail data-event charges if auditing `AWS::Bedrock::OpenAISession`, and any NAT gateway created by sample stacks.

## Regions, model profiles, and the `bedrock-mantle` cutover

Preview endpoints span **four Regions**—`us-east-1`, `us-east-2`, `us-west-2`, and `ap-south-1` (Mumbai)—with **no European Regions**. Runtime, Gateways, and API calls must stay in the same Region.

Models require system cross-Region inference profile prefixes (`us.`, `in.`, or `global.`, e.g., `global.openai.gpt-5.4` or `global.openai.gpt-5.6-luna`). Bare IDs (`openai.gpt-5.4`) return HTTP 400, application inference profile ARNs are unsupported, and `us.` profiles fail turn 1 in Mumbai (which supports `global.` plus `in.openai.gpt-5.6-terra` and `in.openai.gpt-5.6-luna`). Because BMA skips model validation at create time, invalid IDs fail on turn 1 with `invalid_request`.

The `bedrock-mantle` cutover began December 1, 2026: new features (saved agents, subagents, images, structured outputs, Gateway tools) land only on `bedrock.<region>.amazonaws.com/openai/v1`, old sessions do not transfer, session roles need tag `ManagedAgentsExecutionRole=enabled`, and **IAM users, root, and Bedrock API keys return 401** (ineligible accounts also get 401 `"not available for this account"`).

## OpenAI Agents API gaps and preview failure modes

AWS's differences and quotas docs highlight three sharp runtime constraints:

- **16 omitted Agents API features:** No app-side custom function calling (use STDIO MCP or an [AgentCore Gateway](/guides/comparisons/best-mcp-gateways-2026)), programmatic tool calling, tool search, plugins, automatic tool approval, webhooks, cross-session memory, PDF/text uploads (text plus `data:`/`s3://` images only), budget controls, or 12-hour prompt caching.
- **Failed turns vanish from polling:** Preview does not persist failed turns durably—`GET` on the session resets to `idle` with `error: null` and `GET /items` holds only your input message. Open the SSE stream *before* sending input to catch `agent.session.turn.failed`.
- **Non-idempotent retries and unpublished quotas:** Session creation and event sends lack idempotency keys, multi-event posts do not roll back partial failures, account quotas return 429 without appearing in Service Quotas, and unknown fields like `agent.temperature` fail with HTTP 400.

## Preview security walls: shared sessions and Runtime creds

Two preview security disclosures constrain architecture directly:

1. **No per-user isolation:** Any IAM principal allowed to call BMA in an account and Region can view, drive, and delete every session and saved agent created by any other caller there.
2. **Container metadata credential window:** Any command inside AgentCore Runtime can read temporary execution-role credentials from the container metadata service—and those credentials stay valid until expiry *even after session deletion*. In public network mode, a prompt-injected command can exfiltrate those credentials and workspace files.

AWS advises putting external credentials behind AgentCore Gateway (called as the session role), limiting the Runtime role to `bedrock:RegisterOpenAIEnvironment`, `bedrock:CreateOpenAIEnvironmentConnection`, image pulls, and logs, and setting EC2 IMDSv2 hop limit to `1` on self-hosted hosts.

## Where BMA fits now—and when to stay on OpenAI or self-host

Say a backend team needs a single-tenant internal AWS workflow—nightly repo audits or S3 triage—authenticated with IAM and audited in CloudTrail rather than OpenAI API keys. BMA fits today if you wire SSE failure listeners, single-event retry checks, session cleanup jobs, and Gateway-isolated secrets.

Skip BMA for multi-tenant apps, EU residency, PDF-heavy pipelines, or workflows needing custom callbacks, webhooks, idempotency keys, or 12-hour caching. Until AWS ships per-user isolation, durable turn errors, and published quotas, multi-user products belong on OpenAI's direct API or a self-hosted loop with isolated [agent sandboxes](/guides/advanced/sandboxing-ai-generated-code).
