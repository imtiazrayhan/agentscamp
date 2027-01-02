---
title: "SpaceXSI to Allow Competing AI Builds on Grok, But Live Terms Still Ban It"
description: "SpaceXSI says updated terms will let Grok models build rival AI products, but live AUP, Enterprise, and Grok Build rules still ban it with no date."
kind: "update"
category: "industry"
date: "2027-01-02"
author: "Imtiaz Rayhan"
topics:
  - "ai-safety-security"
  - "ai-agents-systems"
  - "llm-app-dev"
audience:
  - "developers"
  - "ai-engineers"
  - "founders"
  - "security"
tags:
  - "spacexsi"
  - "grok"
  - "grok-build"
  - "terms-of-service"
  - "acceptable-use-policy"
  - "data-privacy"
summary: "On January 2, 2027 (01:01 UTC), SpaceX Super Intelligence said it will revise its terms so developers can use Grok models in the Grok app, Grok Build, and the API to build AI models and products—with no effective date. Six live SpaceXSI and Anysphere contracts still ban that work, while Consumer terms retain a broad input license."
keyTakeaways:
  - "SpaceXSI's January 2 UTC post promises developers will be able to use Grok models in the Grok app, Grok Build, and the API to build AI models and products, while explicitly retaining bans on model distillation/extraction, Grok Bot, and third-party models inside Grok Build."
  - "No effective date was announced, and live legal pages still forbid competing AI development as of January 2: SpaceXSI's Acceptable Use Policy (Aug 14, 2026), Enterprise FAQ, X-Subscription Consumer Terms (Dec 21, 2026), and Anysphere's Grok Build Terms (Sept 3, 2026) and AUP (Aug 11, 2026)."
  - "Both SpaceXSI Consumer Terms Section 15 and Enterprise Terms Section 13.10 exclude informal employee or representative statements, meaning the X announcement does not override the written contracts until amended text is published."
  - "Enterprise Terms Section 3.2(i) assigns Output ownership to customers yet still bars using any Output to train AI models without an Order Form—a restriction SpaceXSI's announcement did not address."
  - "Separate from competing-AI rules, SpaceXSI Consumer Terms Section 4 (Oct 27, 2026) grants an irrevocable, perpetual, sublicensable license over submitted code, files, and folders 'for any purpose,' whereas Enterprise Terms prohibit training on customer content and delete data within 30 days (or <=1 hour on ZDR-Enabled API)."
sources:
  - title: "SpaceX Super Intelligence Announcement on Clarifying Grok Terms for AI Development"
    url: "https://x.com/SpaceXSI/status/2139165034978718117"
    publisher: "SpaceX Super Intelligence"
  - title: "SpaceX Super Intelligence Acceptable Use Policy (Effective August 14, 2026)"
    url: "https://spacexsi.com/legal/acceptable-use-policy"
    publisher: "SpaceX Super Intelligence"
  - title: "SpaceX Super Intelligence Terms of Service — Enterprise (Last Updated October 27, 2026)"
    url: "https://spacexsi.com/legal/terms-of-service-enterprise"
    publisher: "SpaceX Super Intelligence"
  - title: "SpaceX Super Intelligence Terms of Service — Consumer (Last Updated October 27, 2026)"
    url: "https://spacexsi.com/legal/terms-of-service"
    publisher: "SpaceX Super Intelligence"
  - title: "Anysphere (Cursor / Grok Build) Terms of Service (Last Updated September 3, 2026)"
    url: "https://cursor.com/terms-of-service"
    publisher: "Anysphere, Inc."
  - title: "Anysphere Grok API Service Terms (Last Updated October 22, 2026)"
    url: "https://cursor.com/terms/grok-api"
    publisher: "Anysphere, Inc."
related:
  - "tool:grok"
  - "tool:cursor"
  - "guide:data-privacy-for-llm-apps"
  - "news:2027-01-01-spacexsi-grok-5-beta-looped-transformer"
  - "news:2026-12-19-anthropic-llm-pretraining-research-blocks"
faq:
  - q: "Can engineering teams legally use Grok 5 or Grok Build to develop competing AI models today?"
    a: "Not under the published agreements live on January 2, 2027. SpaceXSI's Acceptable Use Policy, Enterprise Terms, X-Subscription Terms, and Anysphere's Cursor/Grok Build Terms all still prohibit developing competing ML models or AI products, and both SpaceXSI Consumer Section 15 and Enterprise Section 13.10 exclude statements outside the written agreement."
  - q: "Once the revised terms go live, will third-party models inside Grok Build or Grok Bot also allow competing AI work?"
    a: "No. SpaceXSI's January 2 UTC post explicitly keeps the competing-product ban on Grok Bot and on third-party models accessed inside Grok Build because SpaceXSI must honor upstream model providers' terms, and keeps prohibitions on distilling or extracting SpaceXSI models."
  - q: "Does opting out of model training in consumer Grok revoke SpaceXSI's broad license over uploaded code and files?"
    a: "No. SpaceXSI Consumer Terms Section 4 lets logged-in users opt out of product-development and model-training use, but its separate license grant over Inputs—explicitly covering code, files, folders, and drives—remains perpetual, irrevocable, and sublicensable. Commercial teams needing no-training and deletion guarantees should use SpaceXSI Enterprise Terms (Section 3.1/3.4) or ZDR-Enabled API endpoints."
---

SpaceX Super Intelligence announced at `01:01 UTC` on January 2, 2027 (`8:01 p.m. ET` January 1) that it will revise its terms so developers can use [Grok](/tools/grok) models in the Grok app, Grok Build, and the API to build their own AI models and products. Arriving two weeks after [Anthropic's LLM pretraining research blocks](/news/2026-12-19-anthropic-llm-pretraining-research-blocks) and a day after [Grok 5 Beta](/news/2027-01-01-spacexsi-grok-5-beta-looped-transformer) opened, the post sets **no effective date**—and six published SpaceXSI and Anysphere contracts still prohibit competing AI builds as of January 2.

## What SpaceXSI announced—and what stays off-limits

In its [official X post](https://x.com/SpaceXSI/status/2139165034978718117) (reposted by Elon Musk), SpaceXSI stated that developers will be able to use Grok models across the Grok app, Grok Build, and the API to build AI models and products, promising to announce when updated terms go live. Two limits remain permanent:

- **No distillation or extraction:** Distilling or extracting SpaceXSI models stays banned.
- **No exception for Grok Bot or third-party models:** Competing-product bans remain on **Grok Bot** and on **third-party models selected inside Grok Build** (formerly [Cursor](/tools/cursor)), because SpaceXSI must honor upstream model providers' terms.

## Six live contracts still prohibit competing AI builds

As of January 2, 2027, none of the governing legal pages reflect the revision—and amending SpaceXSI's AUP alone will not clear Grok Build or synthetic-data workflows:

| Live Document (Jan 2, 2027) | Updated | Active Restriction |
| --- | --- | --- |
| [SpaceXSI AUP](https://spacexsi.com/legal/acceptable-use-policy) | Aug 14, 2026 | Bans using Service or Output to build competing ML models or products; bans distillation. |
| [SpaceXSI Enterprise ToS](https://spacexsi.com/legal/terms-of-service-enterprise) | Oct 27, 2026 | Incorporates AUP (§2); **§3.2(i)** bans training *any* AI model on Output without an Order Form. |
| [X-Subscription Consumer ToS](https://spacexsi.com/legal/x-subscription-terms-of-service) | Dec 21, 2026 | **§3(v)** bans developing competitive models and waives opposition to injunctive relief. |
| [Anysphere / Grok Build ToS](https://cursor.com/terms-of-service) | Sept 3, 2026 | **§1.5(v)** bars using Service or Suggestions to develop or train competitive models. |
| [Anysphere AUP](https://cursor.com/acceptable-use-policy) | Aug 11, 2026 | Bars competing ML/AI development against Anysphere or upstream Model Providers. |
| [Anysphere Grok API Terms](https://cursor.com/terms/grok-api) | Oct 22, 2026 | **§4.1** applies both AUPs; *"the more restrictive provision will apply."* |

Two legal gaps hold even after an AUP edit:

1. **Social posts carry no contractual weight:** SpaceXSI Consumer Terms **Section 15** excludes statements by employees or representatives, and Enterprise Terms **Section 13.10** requires written amendments signed by authorized representatives. SpaceXSI's [Enterprise FAQ](https://spacexsi.com/legal/faq-enterprise) also still answers *"No"* on running a competing API service.
2. **Synthetic training stays blocked under Enterprise §3.2(i):** Enterprise customers own Outputs, yet Section 3.2(i) bans using Output to train *any* foundation model, LLM, or AI system absent an Order Form—blocking synthetic dataset generation even for non-competing domain models unless SpaceXSI amends that clause too.

## Consumer input rights vs. Enterprise API boundaries

Simultaneously, developer scrutiny hit SpaceXSI's [Consumer Terms of Service](https://spacexsi.com/legal/terms-of-service) (unchanged since October 12 and October 27, 2026). **Section 4** grants SpaceXSI an *"irrevocable, perpetual, transferable, sublicensable, royalty-free, and worldwide right"* over Inputs—explicitly naming **code, files, folders, and drives**—to reproduce, publish, display in public forums, make derivative works of, and distribute *"for any purpose."* Opting out of model training in settings stops training and product-development use, but does not revoke that underlying license.

By contrast, SpaceXSI's **Enterprise Terms** (§3.1, §3.2, §3.4, §11.2) restrict processing to service delivery, security, and compliance, ban training on customer content, and delete data within **30 days**—or within **one hour** or response delivery on **ZDR-Enabled API** endpoints (mandatory for Personal Data under §11.2). Anysphere's ToS (§1.3) similarly commits not to train on Content without opt-in.

## Compliance checks before routing AI R&D through Grok

Teams weighing Grok against Opus 5.6 for model engineering and [LLM data privacy](/guides/ai-safety/data-privacy-for-llm-apps) should hold migrations until written terms match the announcement:

- **Verify date-stamped diffs across both domains:** Check `spacexsi.com/legal/acceptable-use-policy`, `terms-of-service-enterprise`, and—for Grok Build—`cursor.com/terms-of-service` and `cursor.com/acceptable-use-policy`; Anysphere's §4.1 *"more restrictive provision"* rule keeps Grok Build restricted if only SpaceXSI updates its AUP.
- **Keep proprietary code off consumer Grok:** Do not paste unpublished code or research into consumer `grok.com` while Section 4's perpetual *"any purpose"* grant remains; use Enterprise API (with ZDR for personal data) or an Anysphere MSA.
- **Pin models in Grok Build once live:** Disable third-party models and Grok Bot in workspace settings so model fallback cannot silently re-impose a competitor-model ban, and keep Grok outputs out of training sets unless Enterprise §3.2(i) is explicitly amended or waived.
