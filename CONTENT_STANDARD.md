# AgentsCamp editorial standard

**Version 1.2 · Editorial policy · 20 December 2026**

Read the local requirements and the shared editorial policy together. Both apply to substantive work. The publication’s existing release permissions apply.

Run `node scripts/editorial-check.mjs` for changed prose or supply explicit candidate paths. Review semantic overlap separately under section 7.

## Local requirements for AgentsCamp

**Help builders decide what they can actually deploy.** A useful guide explains the constraint somebody will hit while wiring up a real workflow. A useful directory entry establishes who should consider the tool and where it stops being a fit.

**Voice example**

> If you’re buying an agent to clear a queue overnight, skip ahead to the first job that needs a human. Say job 41 needs approval. Does job 42 still run? That’s the question to settle before you pay for more capacity.

### Evidence and formats

- **Flagship technical guides, developer tools, agents, APIs, CLI and MCP workflows** need an authorized, reproducible run or relevant production evidence. Name the runtime, version, inputs, expected and observed results, limits and recovery. Redact private values. Use an actual engineering task. If the observation is missing, hold the hands-on guide.
- **Other listings and glossary pages** can use a source audit. State the plan, date, feature boundary and the consequence for one real use case. Distinguish documented capability from a run. A restatement of the product homepage fails.
- **Cornerstone guides** keep the local minimum of 2,000 words, five distinct primary sources, four takeaways, three FAQs, eight descriptive headings and a genuine review or update date. Verify the sources individually. Retain valid related-content IDs and contextual inbound links. Keep links out of headings and avoid redirected targets.
- **News** must change a builder’s decision. Require direct primary evidence, availability, prior behavior and one practical consequence. A daily dispatch requires at least 150 words, above the validator’s 120. Its 350–750 target is optional depth. Preserve daily, weekly and monthly deduplication, recordkeeping and caps. A quiet run is valid.

### Boundaries and review

Keep new evergreen slugs year-free. Retain existing URLs and use dates for chronological news. Set `reviewed` only after real checks and `updated` only for material changes. Report unchanged, corrected and unverified fields separately.

Keep editorial judgments independent, respect protected placements and use `rel="sponsored"` on paid links. Escalate any conflict between disclosure, placement and editorial responsibility before release.

**Example decision.** A monthly credit allowance cannot establish how many jobs a team can run until credits per job, retry policy and plan limits are known. Show the calculation and exception. Leave throughput unclaimed when billing behavior is unknown.

**Checks.** Run `npm run validate`, `npm run typecheck`, `npm run lint` and `npm run build`. Follow the existing review and release process.

### Automated developer coverage

Before a new comparison, check the current guide for the same repository task. Prefer verifiable changes to an existing comparison over clone pages. Show dated unit costs, relevant version, retry behavior and the input that reverses the choice. A replay of a local trace establishes only that trace. Never extrapolate to the performance of a hosted model. If actual execution is required, use a permitted automated check or choose a different question.

### Search evidence for automated publishing

Apply this to selection, writing, updates, repairs, recaps, listings and release. An accountable byline identifies who stands behind the work. It never supplies evidence of personal use. No author needs to perform a manual product test for these jobs.

1. **Choose the job before the keyword.** Check whether searchers need a transaction, answer, independent comparison, first-person account, procedure or tool. Look at what actually appears and the nearest existing page. Improve the original URL if it owns the job. Create only for a distinct task. Hold unsupported experiential assignments or choose a question the available evidence answers. Avoid parallel pages for equivalent queries or dates.
2. **Earn the recommendation.** Identify one new finding or usable artifact, the strongest competing answer and a condition that changes the recommendation. For news, give the primary change, affected version, availability and a concrete consequence. Recaps must add a decision across events. For lists, state selection criteria and what would disqualify a choice. No universal winner from vendor claims alone.
3. **Represent the method accurately.** The automated edition must never claim that an author, publication or team personally tried, tested or experienced a product. Use a documented constraint, attributed developer report, source reconciliation, worked calculation or approved automated observation to convey practical experience. Change the scope or hold unsupported claims. Never merely change a pronoun to conceal the absence of proof. Paraphrase outside testers in the third person with a direct source.
4. **Keep evidence attached to the claim.** State the dated source, relevant version or plan, unit and material limitation where a reader could quote the result. Name the automated process for observed results and retain the actual input, method, dated output and failed cases. Identify assumptions in a projection. Label hypothetical examples, fixtures, expected output and simulations beside the example, including tables and figures. They cannot establish real-world performance. Never manufacture screenshots, testimonials, measurements, trial periods, customer histories, or execution logs.
5. **Give people a reason to visit.** Put a direct answer in accessible text, include an exception, then offer a useful next step, such as an editable example, formula, failure check or migration path. Keep headings, metadata, FAQs, accessible labels, structured data and visible copy consistent. No invented authority, forced Q&A, cosmetic freshness, ranking-oriented link placement or instructions addressed to search models.
6. **Check the release and the outcome.** Recheck sources, dates, material changes, relevant links, the chosen canonical and mobile presentation. Separate indexing, position, impressions, CTR, answer links, verified citations, referrals and completed tasks. A change coinciding with a rollout cannot establish a penalty. Never expose private analytics in copy. Missing data stays unknown.

Keep the closest competing answer, contribution, evidence basis and limit in the existing private review channel. Retain house requirements for real execution when a format needs it. Use a different format or hold when genuine evidence is unavailable. An editorial rule is never a claim about a ranking weight.

---

## The editorial standard

**Version 1.2 · Editorial policy · 20 December 2026**

**Give the reader an answer they can act on, a reason to trust it and something they could only get from our work.**

This policy covers new pages, substantive updates and every public output derived from them. It applies to writers, reviewers, generators and agents. A short reference can meet it through precise data and rigorous verification. A long guide can fail it in the first paragraph.

### 1. Decide whether to write

Complete this sentence before drafting.

> For **[reader in a specific situation]** deciding **[task]**, the existing answer misses **[constraint]**. Our **[evidence or artifact]** changes **[decision or action]**. We can stand behind it because **[scope and method]**.

Check our own inventory first. Look across products for an existing answer, including tools, docs, news, reports, language variants and generated pages. Compare the closest credible outside answers. Record URLs and the gap. Label any search or data source you could not inspect.

| If you find this | Take this action |
| --- | --- |
| The same reader can finish the same job on an existing page | **Update** that URL. Add the missing example, evidence or section. |
| Several pages promise the same outcome | **Propose a merge** with a destination, unique material to preserve and a redirect plan. Check actual query overlap and distinct audiences first. |
| A separate task has enough original evidence and a durable place in the site | **Create** the smallest complete resource for that job. |
| The reader needs a working control, code sample or current value | **Build or improve the tool or reference** and explain how to use it. |
| The premise is weak, the evidence is missing or the answer would be interchangeable | **Hold**. Record the missing input and an owner or trigger for reconsideration. |
| The current page already solves the problem | **Keep** it. Leave dates alone. |

A queue, empty category, target keyword, trending release or competitor URL cannot justify publication on its own. A scheduled run may finish with zero new pages.

### 2. The five pillars and the writer’s voice

Write as if a colleague has asked for your advice halfway through a job. What would you want them to notice before they spend money, lose work or make the wrong call? Start there.

Use all five pillars in review. One strong passage can carry several. Keep the checklist inside the editorial process.

| Pillar | What earns a pass | What fails |
| --- | --- | --- |
| **1. Firsthand & Lived Experience** | Show where the work gets tricky. Use an actual observation, an attributed account or, for explanatory pieces, a realistic situation built around a verified constraint. Only direct experience supports a claim that we did it. | Invented anecdotes, implying account use from docs, or treating one forum complaint as the normal outcome. |
| **2. Original, Non-Commodity Content** | A new result, useful tool, defensible synthesis, diagnosis or decision rule. Name the decision it changes compared with the strongest existing answer. | A paraphrase, more headings, an interchangeable list, or a prettier version of a vendor table. |
| **3. Personal Expertise & Topical Authority** | Explain the mechanism, prerequisite, exception or failure mode a practitioner would check. Connect the answer to the right reference. Attribute it to the responsible person or publication. | Borrowed credentials, confident guesses, a byline chosen for balance, or a pile of loosely related URLs. |
| **4. Authentic Personal Perspectives** | Give an accountable judgment, its reason and the condition that would change it. A factual page can express judgment through what to do with a limit or when to stop. | A universal winner, unearned first person, a paid preference or a conclusion that never resolves the choice. |
| **5. Original Effort** | Show inspectable work behind the claim. Supply a reproducible calculation, versioned example, annotated capture, source reconciliation, usable template or equivalent. | A decorative graphic, a copied prompt, a link dump or an uncheckable claim that research happened. |

#### Write with a practitioner’s eye

**You can give strong advice without a personal story.** On a guide or analysis, a worked example can carry the practical side of the first pillar. A recommendation can carry the fourth. A hands-on review, performance claim or local requirement for a real run still needs the corresponding evidence.

> Five seconds in the final cut can mean thirty seconds on the invoice. Say it takes six five-second renders to get the hands right. If you pay for every render, budget for all six. Before you quote the next shot, check whether the model charges for retries.

“Say” makes the premise clear. A reader can check the math. The pricing condition stays beside the advice. The reader gets a budgeting habit they can use without a story about an imaginary client.

- **Put the reader in the scene.** “Say you have one afternoon to migrate the site.” A deadline, a missing field or a limited budget can give the reader a reason to care. One natural cue such as “say,” “if” or “suppose” is enough.
- **Make a call.** “I’d start with the cheapest plan that supports exports” expresses a preference when the author owns that view. A house publication can say “Start with the cheapest plan that supports exports.” Explain the exception if it changes the choice.
- **Show what catches your eye.** Name the buried condition, the check you would make first or the result that would change your mind. Specificity can come from reading a rate card closely.
- **Let the evidence sit quietly.** Put the source by the factual claim. Keep the research notes in the brief. Use a short scope note when a reader could reasonably mistake analysis for a test. Avoid repeating disclaimers throughout the piece.
- **Check the implication.** “We keep running into this,” “my go-to” and “the lesson we learned the hard way” imply a history. Use them only when that history belongs to the speaker. If the advice stands on its own, give it directly.

**Editing test.** Remove the backstory. If the passage loses its value, add the missing observation, reason or decision. If an actual story explains something the advice alone cannot, keep it in the author’s own voice.

**Distinguish the contribution from the work behind it.** A changed recommendation can satisfy pillar 2. The normalized inputs and calculation can satisfy pillar 5. A chart of that calculation remains one evidence source. If removing our contribution leaves the reader equally able to decide, improve the work or hold it.

### 3. Map the reader’s task

1. **Name the reader and decision.** Identify the goal, prior knowledge, constraints, locale, device or product version where material. Classify the job in plain terms such as learn, troubleshoot, compare, choose, implement, verify or navigate. Record what success looks like.
2. **Check the language.** Use relevant Search Console queries, support questions, first-party search, real discussions and current results where available. Distinguish observed wording from hypotheses. Record date and market for search observations. Do not invent search volume, user quotes or related questions.
3. **Map follow-ups.** Ask what must be true, how it works, what it costs, where it fails, which alternative wins and how to verify success. Keep only the questions that affect this task. For each, choose **answer here**, **link to the owner**, **separate task** or **out of scope**. Give each retained answer a source or test.
4. **Resolve ambiguity.** Name the main entity, aliases actually used, relevant version and relationship to adjacent entities. Distinguish similarly named products, plans, endpoints and units. Give an exact error, setting or identifier where someone might search for it. Also explain it in the reader’s vocabulary.
5. **Place the page.** Select its parent, the existing page that should send readers here and the next useful destination. A hub helps people choose a route. A detail page finishes one job. A reference owns stable definitions or live facts. Keep a single owner for each volatile fact.

**Example map.** A team searching for “price per minute” needs the cost of a finished minute. Keep frame rate, resolution, discounts and retries on the pricing page because they change that number. Link to the model reference for the full limits. A troubleshooting guide for dropped frames owns a different task. There is no case for a new page per frame rate.

Write down a counterexample before accepting the angle. If the recommended option fails for a smaller team, another locale, an older version or a different input, say so where the choice is made.

### 4. Build a record of evidence

Keep this record in the brief. Ordinary phrasing needs no citation. Support the facts behind a recommendation. For each decision-changing factual claim, keep **claim → source or artifact → exact location → date and version → scope → limitation → reviewer**. Include formulas, inputs and exclusions for derived figures. Store private evidence in the approved internal location. Publish enough method and provenance for a reader to check the result independently.

| Claim type | Evidence and permitted language |
| --- | --- |
| **Observed** | Record the person or automated process, environment, input, date, output and failure case. A valid download, successful parse, local run and successful use in the target app are four distinct claims. |
| **Documented** | Open the primary source. Identify the specific plan, version, clause, commit, table or release. Say what the source documents. An announcement establishes what was announced. |
| **Reported** | Attribute an identifiable, dated experience to its source. Preserve context and resolution status. A report can reveal friction. Prevalence needs a suitable sample. |
| **Derived** | Show the calculation or reconciliation. Align units, geography, time period, currencies, plan assumptions and workload. Explain rounding, uncertainty and what would change the result. |
| **Illustration** | Introduce a scenario naturally and make the assumptions clear. Verify any real product behavior it relies on. An example can explain a consequence. It cannot establish how often something happens or substitute for an actual run. |
| **Judgment** | State the criterion, trade-off and exception. Separate editorial recommendations from observed facts, predictions and paid placement. |

Prefer the evidence closest to the claim. A rate card establishes listed prices. An invoice establishes one bill. A controlled run establishes behavior under those conditions. Verify consequential or disputed claims independently where possible. For conflicting sources, check dates, definitions and scope, explain the disagreement and withhold any conclusion it could reverse. Never average incompatible numbers.

Link the exact supporting source next to the claim or table. Check meaning as well as reachability. Cite the original study with sample, period and limitations. AI summaries, search snippets, copied statistics and a successful HTTP response cannot verify a claim. Sensitive advice and consequential health, financial, legal or safety claims require appropriate qualified review. Withhold unsupported guidance.

**Credit and commercial independence.** Use a human byline only for a real contribution the person takes responsibility for. Use the house publisher where required. Separate author, reviewer and automation. Explain material automation or methodology when readers would reasonably need it. Clearly disclose ownership, compensation and material selection limits before the affected recommendation. Follow local link rules. Paid relationships cannot buy an editorial conclusion. Escalate an incompatible contract or attribution to the owner.

### 5. Write an answer that travels well

**SEO** helps the right reader find the correct page. **Answer engine optimization (AEO)** makes the answer easy to find and use. **Generative engine optimization (GEO)** makes the evidence easy to interpret and attribute accurately. All three use the same visible content.

- **Promise the actual outcome.** The title, main heading and opening should agree. Use natural search language and the detail that differentiates this page. Write a specific summary. Avoid inflated claims, misleading freshness and titles that hide the answer.
- **Resolve the main question early.** Give the answer or useful first action, name the beneficiary and put any decisive condition beside it. Give steps in execution order. Put a warning before the costly step. Explain jargon on first use.
- **Organize around decisions.** Give each section a descriptive heading. Lead with its result when that helps. Follow with the proof, the exception and the next action. Avoid repeated openings, padded conclusions and FAQ sections that repeat the body.
- **Keep the evidence attached.** Put names, units, dates, denominators and qualifications within the passage or table they govern. Avoid a vague pronoun at the point of decision. A copied passage should carry the same meaning as the full page.
- **Use the right form.** Prefer a sentence for a fact, a table for comparable attributes, an ordered list for a procedure and a diagram for a relationship. Keep essential facts available as text. Include captions, sources, accessible labels and meaningful alternatives for visuals. Inspect them on narrow screens.
- **Sound like the person doing the work.** Choose concrete nouns and active verbs. Explain why a default fails. Vary sentence length. Cut throat-clearing, hype, generic assurances, false urgency, recycled transitions and unsupported superlatives. A precise limit beats an adjective.
- **End at the next useful action.** Offer a relevant tool, reference, verification step or alternative. The reader must be able to use the answer without following a sales link.

**A useful drafting pattern**

| Reader asks | Lead with | Then show |
| --- | --- | --- |
| What does this mean? | A plain definition and the distinction that prevents a mistake. | A real example and a counterexample. |
| How do I fix it? | The symptom and first safe diagnostic step. | Expected result, failure branch, recovery and a final check. |
| Which should I choose? | The condition under which one option wins. | Matched evidence, total cost, limits and the point at which the choice changes. |
| What changed? | The difference, effective date and affected audience. | The previous behavior, proof, practical action and remaining uncertainty. |

**Run the quotation test.** Read the most important passage alone with its heading and source. Could a reader repeat the wrong recommendation, price, population or date? Restore any missing constraint in that passage. Then read the full page for flow. Avoid mechanical paragraph lengths, forced keyword repetition, isolated fragments and duplicate mini-articles.

### 6. Match the proof to the format

| Format | Minimum useful deliverable |
| --- | --- |
| Guide, tutorial or troubleshooting | Prerequisites, the exact steps, a working example, expected output, a likely failure and recovery or stop condition. Separate tested steps from documented steps. |
| Comparison, review or best list | Define the audience and candidate set. State exclusions and commercial ties. Apply the same criteria and workload. Show the trade-off, who should skip each option and when the verdict reverses. Withhold a winner if comparison is invalid. |
| Research or benchmark | Publish the question, sample frame, inclusion rules, dates, denominator, method, variability, limitations and reproducible aggregate. Distinguish association from causation. |
| News or release | Establish what changed, prior state, effective date, who can use it now and a concrete action. Separate announcements from availability. Update the existing story if the decision is unchanged. |
| Product, integration or reference | Confirm a real task, prerequisites, version, limits and source of truth. Include one checkable example or exact field definition and a path to implementation. |
| Calculator, prompt, skill or download | Supply usable inputs, expected result and boundaries. Check the delivered asset, a representative case, an edge and an unsupported input. Document what remains untested. No silent fallback to an invented result. |
| Hub or glossary | Resolve ambiguity, give a useful overview or selection rule, then route to distinct deeper tasks. A link list alone is insufficient. |
| Localized page | Verify local intent, terminology, units, prices, availability and regional constraints with a competent reviewer. Provide correct language and region alternatives. Omit unsupported markets. |
| Community or reported experience | Preserve attribution, date, version, dissent and resolution. Protect personal information. Moderate spam. Community votes do not verify technical claims. |

### 7. Anti-programmatic, anti-repetition and editorial uniqueness

**Mandatory for every human writer, agent and publishing workflow.** Each public page must earn its own place. A different keyword, date, city, audience label, product name or combination of entities is insufficient.

#### Before drafting

1. Check the live inventory and queue, including this run’s other candidates. Inspect the closest existing URL by reader task, the nearest by subject or entity and recent pieces in the same format. Read the actual passages. Check the relevant sister publications when a subject is shared. Use the available inventory and record any gap.
2. Record the nearest alternatives, overlapping questions and the specific decision this page changes. Name the distinct evidence, example, calculation, workflow, source conflict or artifact that earns a separate page. If two articles reach the same recommendation through the same evidence for the same reader, update or consolidate. Rephrasing is insufficient.
3. **Swap the names.** Replace the product, location or use case with its nearest alternative. If the reasoning, examples, failure modes and verdict still work without substantial changes, the draft fails. Apply this to an entire batch before writing the next item.
4. Select an outline from the reader’s actual problem. Do not copy another page’s heading sequence, rotate synonyms or manufacture additional URLs for fan-out questions. No minimum publishing volume, word count or score overrides this gate.

#### During writing and review

| Check | What to look for | Required action |
| --- | --- | --- |
| Intent and meaning | Different wording that serves the same job, relies on the same inputs and reaches the same conclusion | Keep one destination or show a genuinely different decision and why. |
| Structure | Repeated H2 order, the same table and FAQ sequence, identical “who should skip” sections or an interchangeable opening and ending | Rebuild around the evidence and remove unused sections. Preserve necessary shared navigation, labels and schemas. |
| Sentence patterns | Several paragraphs using the same opening, cadence, transition or rhetorical question. The same anecdote or first-person flourish moving between articles | Read the openings and endings together. Cut the repeated framing. Keep the specific observation, constraint or action. |
| Examples and research | Recycled case studies, screenshots, charts, hypothetical numbers or conclusions with only names changed | Link the original. Add a fresh application, a different constraint or a new result. State what changed and what was reused. |
| Scale | Keyword permutations, thin programmatic comparisons, templated local pages, near-identical prompt packs or synchronized posts across sites | Hold the affected family. Fix the cause, combine equivalent tasks or serve variants inside a tool. Never paraphrase merely to pass detection. |

**Legitimate reuse.** Repeat necessary facts, units, safety warnings, legal disclosures, commands, UI labels and accurately attributed quotations. Shared layout and structured data are allowed. A recap must add synthesis, changes or implications beyond the daily dispatches. A recurring report must describe the new period, evidence and movement. A refresh may preserve accurate parts of its own URL. A functional reference or calculator needs verified entity-specific inputs and a useful result. A data refresh alone does not authorize another indexed article. Respect stricter site bans.

#### Automated checks and editorial judgment

Check new and changed prose against its own body, the other candidates in the same run and the existing collection. Check across formats when inventory permits. Compare cases using normalized prose, with metadata, fenced examples, markup and quoted blocks excluded. Existing stricter checks remain in force.

- **Block** copied prose paragraphs of at least 32 words, identical normalized bodies of at least 40 words, or word-trigram Jaccard similarity of at least 0.65 when both bodies have at least 100 words. Block identical ordered outlines of four or more substantive H2s on non-recurring pieces. Fix the shared passage or consolidate. Escalate a legitimate collision for review without disabling the check.
- **Inspect** matching opening sentences, repeated long sentences, clusters of identical sentence starts, overlapping H2s, and similarity below the blocking threshold. A warning is a lead for the editor. Read the matching passages, settle the overlap and record the reason before release. Exact wording checks cannot decide semantic uniqueness.
- **Review meaning even after a clean scan.** Where available, use the site’s search, query data or embeddings to find paraphrases. Read the nearest results and apply the decision and name-swap tests. Never represent a missing comparison as a passed review.

These numbers are house defaults for the supplied checker. They do not estimate ranking or replace stricter repository rules. Its automated scope is the prose it can read. Review generated pages, screenshots, unsupported formats, other sites and rendered outputs separately.

#### Required decision

Record **nearest page · shared task · distinct contribution · reuse and overlap findings · create, update, combine or hold** in the existing brief, review note or permitted run report. Keep this out of published copy and strict schemas. For an unattended run, use its existing skip, watchlist or defer route if required proof is absent, a match remains unresolved or comparison is impossible. An empty run is valid. Do not bypass a failure by inventing stories, changing a few words, adjusting thresholds or pushing a clone.

### 8. Control discovery and scale

- Give each intended search destination a stable, descriptive URL. Link to it from a relevant indexed or indexable page through a crawlable anchor. Use concise, descriptive text in the paragraph where the reader needs it. Link back to useful prerequisites and onward to the next task. Check live destinations. Avoid automatic cross-site links, repetitive anchors and irrelevant link quotas.
- For an indexable release, test the rendered page, successful response, intended canonical, robots access, index and snippet controls, sitemap eligibility, navigation and mobile usability. Keep private, duplicate and intentionally excluded URLs out of the indexable sitemap. Check reciprocal language alternatives where applicable.
- Mark up only visible, accurate content with appropriate supported types. Keep HTML, tables, schema, feeds, Markdown, raw assets, previews and tools consistent. Check the rendered outputs after changing a shared fact. Respect per-engine access and preview choices. Extra AI files or markup cannot guarantee discovery or citation.
- A reusable template can present unique work. Each indexable instance must answer a distinct question with verified inputs and an output specific to that reader. Swap the entities. If the recommendation, reasoning and evidence still work unchanged, combine the pages or keep the variants out of search. Respect sites that forbid generated editorial pages entirely.
- Before expanding a family, enumerate every affected URL and format. Validate every record for required inputs, units, dates, valid ranges, links and conflicting outputs. Manually inspect typical, boundary, missing-data and highest-impact examples across templates and locales. A common defect blocks the affected family. A missing critical input must suppress the unsupported claim everywhere.

### 9. Make a release decision

Use **pass**, **fail** or **not run** for each gate. Record evidence. Mark a conditional subcheck **not applicable** only with a specific reason. Missing evidence is never a pass. The five pillars always apply to substantive editorial work.

| Gate | Reviewer must be able to show |
| --- | --- |
| A. Purpose | Reader, task, closest URLs, unique evidence, reuse review under section 7 and a justified disposition. |
| B. Five pillars | A specific passage or artifact for each pillar, with honest attribution. |
| C. Evidence | Support for every consequential claim, reconciled units, truthful dates and verified disclosures. |
| D. Answer | A direct, scoped answer that survives quotation, a meaningful exception and a usable next step. |
| E. Delivery | Accurate rendering, valid assets, appropriate accessibility and working links. Tested behavior matches claims. |
| F. Distribution | Correct canonical and discovery settings, relevant paths in and out, matching derivatives and any batch checks. |
| G. Local rules | Required project tests, applicable format checks, permissions, named reviewer or authorized review process and unresolved risks. |
| H. Maintenance | Owner, success measure, baseline or documented unavailability, review date and event that would trigger an earlier check. |

**Ready** requires all eight gates to pass. A failed or unrun required check means **hold**. A weighted score, deadline, quota, clean build or fresh date cannot override a hold. Optional measurement gaps stay visible. An editor may narrow the claim and rerun the affected checks. An agent may propose a disposition only within its authorized scope. Readiness grants no permission to publish.

**Precedence.** This policy governs editorial work. The site supplement defines local scope and stricter requirements. Existing technical schemas, safety boundaries, commercial restrictions and release controls remain in force. Where local format or length gates exist, meet them with substance or choose another format. If requirements conflict, hold the affected item and record the conflict for resolution. Never relax a validator to pass a page.

### 10. Maintain the promise

- Separate **published**, **materially updated**, **verified** and **observed** dates. Record what changed and when. A partial recheck applies to that part only. Display both source dates on a comparison. Update sitemap modification dates on meaningful changes. Correct consequential errors promptly with a visible note and repair dependent outputs.
- Set review timing by volatility. Recheck prices, limits, releases and changing recommendations before publication and when a source changes. Review recurring topics before their season. Preserve historical reporting in context. For stable explanations, schedule review when the underlying practice changes or at the site’s normal interval.
- Track discovery, correct query match, task completion and accurate citation separately. For a new batch, review crawl and indexing at days 7 and 30, then intent and outcomes at days 30 and 90 unless a stricter local cadence applies. Log unavailable measurements as unknown.
- When traffic falls, first check tracking, deployments, access, indexing, seasonality, query mix and changes to the results page. For a Google core update, wait at least a full week after rollout ends before comparing a complete post-update week with a comparable pre-rollout week. Fix known factual and technical errors immediately.
- Decide **keep, correct, expand, consolidate, restrict or retire**. Record the reason and follow-up. Low clicks alone do not justify deletion. Plan redirects only to genuine replacements. Preserve useful references, customer workflows and existing links. Obtain required approval for changes to public URLs or index policy.

**When guidance changes**, compare the affected rule with current [people-first content guidance](https://developers.google.com/search/docs/fundamentals/creating-helpful-content), [spam policies](https://developers.google.com/search/docs/essentials/spam-policies), [generative search guidance](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) and [core update guidance](https://developers.google.com/search/docs/ranking/core-updates). Record what changed, the evidence, who approved it and which templates need review. Recheck the common policy once and propagate approved changes consistently.

No writing standard makes a site immune to algorithm changes. Defend what stays valuable across changes by preserving accurate evidence, distinct utility, honest attribution and a working path to the reader’s goal.
