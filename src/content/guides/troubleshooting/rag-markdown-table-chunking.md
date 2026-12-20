---
title: "How to Verify Markdown Table Citations in RAG"
description: "Catch a clipped table row even when all the right words appear. Replay a real RAG chunking failure and see which citations survive a two-result limit."
author: "AgentsCamp"
date: 2026-12-20
reviewed: 2026-12-20
depth: "cornerstone"
color: "green"
topics: ["rag-retrieval", "llm-evals"]
audience: ["ai-engineers", "developers"]
tags: ["rag", "markdown", "tables", "chunking", "retrieval", "citations"]
summary: "Check the cell and its heading in the passage your app uses. If the row ends early, read the full source before citing it."
keyTakeaways:
  - "The clipped passage contained both the right answer and a plausible wrong one. All three occurrences of “accuracy” belonged to other rows."
  - "Our parser counted 16 data rows before and after truncation. Three periods occupied the place of the last row."
  - "Grouping complete rows with their headers preserved all 365 rows in 35 oversized tables. Two previously successful queries lost their first-place match."
  - "On 16 test queries, the grouped index returned the exact row in the first two hits 13 times. Keeping just the first passage per URL cut that to six."
faq:
  - q: "What if the source cell was supposed to be blank?"
    a: "Compare the original Markdown at the indexed revision. A pair of delimiters with no value between them can represent an intentional blank. A short row can look identical after rendering. If the source gives no meaning for that blank, leave the value unknown. A zero or a value carried down from the previous row needs its own support."
  - q: "Can I accept a citation if the source has changed since indexing?"
    a: "For a historical claim, find the cited version or an archived copy with the same content. For a current claim, verify the new source directly and cite that version. If only the new copy exists, you cannot use it to establish what an older passage contained."
  - q: "How do I verify a total across several table chunks?"
    a: "Read the complete table at one revision, identify the rows that count and calculate from those records. Check for repeated headers, subtotals and duplicate IDs. Keep the filter and the included row IDs with the calculation so a reviewer can reproduce it. A handful of ranked passages cannot establish that every qualifying row was included."
sources:
  - title: "Benchmark table at the tested revision, lines 82–99"
    url: "https://github.com/imtiazrayhan/agentscamp/blob/006334eb9f4bdb417da5cfbdab40786c0d18408f/src/content/guides/evaluation/llm-benchmarks-explained-2026.md?plain=1#L82-L99"
    publisher: "AgentsCamp"
  - title: "BrowseComp performance table"
    url: "https://openai.com/index/browsecomp/"
    publisher: "OpenAI"
  - title: "GitHub Flavored Markdown tables, section 4.10"
    url: "https://github.github.com/gfm/#tables-extension-"
    publisher: "GitHub"
  - title: "Table parsing with remark-gfm"
    url: "https://github.com/remarkjs/remark-gfm"
    publisher: "remark collective"
  - title: "Search indexes for browsers and agents"
    url: "https://github.com/imtiazrayhan/agentscamp/blob/006334eb9f4bdb417da5cfbdab40786c0d18408f/scripts/build-search-index.ts#L1-L24"
    publisher: "AgentsCamp"
  - title: "Splitting and truncating oversized blocks"
    url: "https://github.com/imtiazrayhan/agentscamp/blob/006334eb9f4bdb417da5cfbdab40786c0d18408f/src/lib/search/build-agent-index.ts#L76-L123"
    publisher: "AgentsCamp"
  - title: "Search results and score normalization"
    url: "https://github.com/imtiazrayhan/agentscamp/blob/006334eb9f4bdb417da5cfbdab40786c0d18408f/src/lib/search/agent-search.ts#L282-L311"
    publisher: "AgentsCamp"
  - title: "JavaScript string length and UTF-16"
    url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/length"
    publisher: "MDN Web Docs"
related: ["guide:rag-debugging-checklist", "guide:llm-benchmarks-explained-2026", "guide:hybrid-search-reranking", "guide:multimodal-rag-images-pdfs", "skill:chunking-strategy-optimizer"]
---

The last two lines of our best search result for `BrowseComp score type` looked like this.

```text
| BrowseComp | hard-to
...
```

The result scored **1.000**. It came from the right guide, under the right heading. Even the word `accuracy` was in the passage, three times. Would you accept it as a citation?

Try looking for a different answer in the same passage. You’ll also find `execution-based success rate`, the score type for OSWorld-Verified on the preceding line. **The BrowseComp row ends in the middle of column two. Its score type belongs in column four.**

If this is the passage your retrieval-augmented generation (RAG) system gave the model, set it aside as evidence for that claim. Follow the result to the full document and check the cell. You can do that for one answer without touching your index.

## Recover the fourth cell from the source

Open [the benchmark table in the original Markdown](https://github.com/imtiazrayhan/agentscamp/blob/006334eb9f4bdb417da5cfbdab40786c0d18408f/src/content/guides/evaluation/llm-benchmarks-explained-2026.md?plain=1#L82-L99). On line 82 the fourth heading reads “Score type”. Follow the BrowseComp row across line 98, past the 1,266 tasks. The fourth field says **accuracy**. [OpenAI’s original BrowseComp results](https://openai.com/index/browsecomp/) report accuracy as a percentage.

For a question about what [our benchmark guide](/guides/evaluation/llm-benchmarks-explained-2026) says, cite the intact table. For a question about how OpenAI reported its results, the original results table is the more direct citation. The clipped passage helped locate the document in either case.

Make that distinction in your application, too. If the search response is a preview, follow its document link with the reader’s access rights. Find the table at the indexed revision, match the row, and include its heading, value and any relevant units or conditions in the answer context. If your app can only read the preview, leave this field unanswered until you have a source that establishes it.

## How three periods kept the row count at 16

On December 20, 2026, we requested one guide from our `/.well-known/search` endpoint. The Markdown response showed the score above. The JSON response supplied the same passage in `content` and a link to the intact [full Markdown document](/guides/evaluation/llm-benchmarks-explained-2026.md) in `markdownUrl`. This endpoint and the browser search box use [separate indexes](https://github.com/imtiazrayhan/agentscamp/blob/006334eb9f4bdb417da5cfbdab40786c0d18408f/scripts/build-search-index.ts#L1-L24).

The [agent search ranker](https://github.com/imtiazrayhan/agentscamp/blob/006334eb9f4bdb417da5cfbdab40786c0d18408f/src/lib/search/agent-search.ts#L282-L311) divides each raw score by the highest raw score for that query. Our first hit earned 11.904 divided by 11.904. That calculation has no input for whether a particular cell survived.

The [index builder](https://github.com/imtiazrayhan/agentscamp/blob/006334eb9f4bdb417da5cfbdab40786c0d18408f/src/lib/search/build-agent-index.ts#L76-L123) groups text under headings and splits long sections at blank lines. The table has no internal blank line, so the whole thing arrived as one oversized block. The builder took a prefix, trimmed trailing space and appended a line break and three periods. It discarded the rest of the block.

The [limit in the code](https://github.com/imtiazrayhan/agentscamp/blob/006334eb9f4bdb417da5cfbdab40786c0d18408f/src/lib/search/build-agent-index.ts#L12-L21) was 2,400, despite a nearby comment about 1,600. Those are [JavaScript string units](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/length), each one a UTF-16 code unit. The original table measured 2,589 with line feeds between rows and no final newline. The returned table measured 2,404 because the marker went on after the cut.

We parsed both strings with [remark-gfm](https://github.com/remarkjs/remark-gfm). Fourteen data rows survived intact. The parser read the fragment of BrowseComp as a row with two cells and the three periods as another row with one cell. Those two took the places of the original BrowseComp and MMMU rows. A test comparing the number of rows passed.

[GitHub Flavored Markdown, example 204](https://github.github.com/gfm/#tables-extension-), allows body rows with fewer cells than the header. The rendered table can even show empty cells where the source text ran out. Here, all three occurrences of `accuracy` in the search result belonged to earlier entries for GPQA Diamond, Humanity’s Last Exam and MMLU-Pro.

## Test the cell against a wrong answer

You can reproduce the failure from the public code and data. Use a fresh directory with Git, Node and npm. We ran this locally on macOS arm64 with Node 26.14.0, npm 11.21.3, tsx 4.22.4 and remark-gfm 4.0.1 on December 20. The exact revision matters because adding a guide, including this one, can change the ranking.

```bash
git clone https://github.com/imtiazrayhan/agentscamp.git
cd agentscamp
git checkout --detach 006334eb9f4bdb417da5cfbdab40786c0d18408f
npm ci --ignore-scripts --no-audit --no-fund
```

Save the next JavaScript block as `table-replay.cjs` at the repository root. Run `node --import tsx table-replay.cjs`. You can stop after this block to see the missing cell, or append the next two JavaScript blocks in order and run the same command again for the full comparison. This is a local experiment. The script builds both indexes in memory, leaves the public index untouched and makes no model calls.

```js
const assert = require('node:assert/strict')
const { getAllContent } = require('./src/lib/content/index.ts')
const { buildAgentSearchIndex: build } =
  require('./src/lib/search/build-agent-index.ts')
const { searchAgentIndex: search } =
  require('./src/lib/search/agent-search.ts')
const { toString: read } = require('mdast-util-to-string')
const md = require('unified').unified()
  .use(require('remark-parse').default)
  .use(require('remark-gfm').default)

function cells(text) {
  const tables = md.parse(text).children.filter(n => n.type === 'table')
  assert.equal(tables.length, 1)
  return tables[0].children.map(r => r.children.map(c => read(c)))
}

function scoreType(text) {
  const [names, ...rows] = cells(text)
  const matches = rows.filter(r => r[0] === 'BrowseComp')
  assert.equal(matches.length, 1)
  assert.equal(names[3], 'Score type')
  return matches[0][3]
}

const docs = getAllContent()
const source = docs.find(d => d.slug === 'llm-benchmarks-explained-2026')
const original = build(docs)
const query = 'BrowseComp score type'
const first = index => search(index, query, { type: 'guide', limit: 1 })
  .results[0]
const hit = first(original)
assert.equal(hit.href, source.href)
const hasWords = value => ['BrowseComp', 'Score type', value]
  .every(s => hit.content.includes(s))
assert(hasWords('accuracy'))
assert(hasWords('execution-based success rate'))
assert.equal(scoreType(source.body), 'accuracy')
assert.equal(scoreType(hit.content), undefined)
console.log(cells(hit.content).slice(-2))
console.log(hit.score.toFixed(3), scoreType(hit.content))
```

The first run prints the last two rows and the top score beside the missing field.

```text
[ [ 'BrowseComp', 'hard-to' ], [ '...' ] ]
1.000 undefined
```

Notice what `hasWords` lets through. It accepts the expected answer and the value borrowed from the row above. The second check requires exactly one table, exactly one row matching BrowseComp and the right header at position four. A missing field comes back as `undefined`. That’s the failure we wanted the test to catch.

These checks assume a known layout. If a document contains several tables, select the right one by section and table identifier first. If two rows share a label, include the date, edition or other key that separates them. Picking the first match would quietly bring back the same problem.

## Reserve space for the header before adding a row

If you own ingestion, keep a small table together. For this larger one, we tried filling each group with as many complete rows as would fit after the header. Each group needed the column names, the line of dashes beneath them and a line feed before every data row. A blank line between groups gave the existing splitter a place to break.

Append this second block to `table-replay.cjs`. It finds top-level tables in guide bodies using the Markdown parser, then works backward through each document so that replacing a later table leaves earlier offsets valid. It preserves the original row text. Splitting arbitrary Markdown on pipe characters would also split [escaped pipes inside cells](https://github.github.com/gfm/#tables-extension-).

```js
function pack(head, rows, cap = 2400) {
  let part = head
  const parts = []
  for (const row of rows) {
    const need = head.length + 1 + row.length
    if (need > cap) throw new RangeError('needs ' + need)
    if (part.length + 1 + row.length > cap) {
      parts.push(part)
      part = head
    }
    part += '\n' + row
  }
  return [...parts, part]
}

const large = []
let tables = 0
const revised = docs.map((doc, d) => {
  if (doc.type !== 'guide') return doc
  let text = doc.body
  for (const n of md.parse(text).children.reverse()) {
    if (n.type !== 'table') continue
    tables++
    const a = n.position.start.offset
    const b = n.position.end.offset
    const raw = text.slice(a, b)
    if (raw.length <= 2400) continue
    const [labels, rule, ...rows] = raw.split('\n')
    const head = labels + '\n' + rule
    assert.equal(rows.length, n.children.length - 1)
    assert.equal(new Set(rows).size, rows.length)
    const parts = pack(head, rows)
    assert.deepEqual(parts.flatMap(p => p.split('\n').slice(2)), rows)
    large.push({ d, raw, head, rows, parts })
    text = text.slice(0, a) + parts.join('\n\n') + text.slice(b)
  }
  return { ...doc, body: text }
})

const target = large.find(t => docs[t.d] === source)
const sizes = cap => pack(target.head, target.rows, cap).map(p => p.length)
assert.throws(() => sizes(300), /needs 303/)
console.log(tables, large.length, new Set(large.map(t => t.d)).size)
console.log(sizes(2589), sizes(2588), sizes(2400))
```

The first line counts the tables in scope, the oversized ones and the guides containing those oversized tables. The next line shows the group lengths for the benchmark table alone at three different limits.

```text
437 35 30
[ 2589 ] [ 2475, 234 ] [ 2377, 332 ]
```

At 2,589 the table fits exactly. Lower the limit by one and you have to move the entire final row. At the indexer’s 2,400 limit, the first 14 rows take 2,377 units with the header. There’s room to start the next row, which is how the original result got as far as `hard-to`. The new group takes both remaining rows and measures 332.

The two groups total 2,709 units. Subtract the intact table’s 2,589 and you get 120 units for the extra header. Comparing against the clipped 2,404 instead would charge the header for recovering the missing text. This calculation excludes the blank line between groups, metadata and anything your application wraps around a passage.

For a model with a token budget, measure the final serialized context with the appropriate tokenizer. A passage can clear this JavaScript limit and still run out of room after your application adds instructions, document titles and citations.

### When a single row cannot fit

The assertion at 300 exercises a hard stop. Terminal-Bench 4.0 on line 88 needs 303 units with its header. Raising the allowance to 303 would get past that row and fail two rows later. The ARC-AGI entry needs 348. The helper throws before returning any groups for that table.

Route the oversized row to a structured lookup if you have one. For a narrow question like this, you can return just the benchmark name and score type if you also keep the source identity and any qualifications needed to interpret that field. Otherwise fetch the complete source under the same permissions or increase the allowance and check the assembled input again. Dropping a long cell to get under budget can remove the exception the reader was asking about.

## What survived the rebuild across 332 guides

We loaded 1,142 items at the pinned revision. Only the 332 guides were candidates for changing tables. The scan covered top-level GitHub Flavored Markdown tables in their bodies. It says nothing about tables nested in lists, HTML tables or a PDF conversion that already lost columns. For that earlier problem, [check the extraction against the original page](/guides/vision/multimodal-rag-images-pdfs).

Of the 437 tables, 35 exceeded the limit. We checked every data row in those 35 against the index. To count as intact, a row had to occur as a complete, unchanged line in a passage from its own document with the same two-line header. The script checks that each source table has unique row lines. That matters because a simple presence test could count one copy twice.

| Check on the pinned documents | Original | Grouped |
| --- | ---: | ---: |
| Intact rows in the 35 large tables | 272 of 365 | 365 of 365 |
| Search passages across all content | 7,835 | 7,848 |

Eight of the 35 truncated tables still parsed with their original data row count. The missing 93 complete lines measure a failure to preserve text. Some of those lines may have lost only a trailing field, and prose elsewhere may support the same answer. For a system designed to extract selected columns, compare those fields, their row keys and their qualifications against the source. Requiring every unrelated column to survive would reject useful extracts.

## The two rows that lost first place

We tried different query wordings while investigating BrowseComp. For a repeatable comparison, we then took **all 16 first-column labels** in the benchmark table and appended ` score type` to each, including the leading space. These are diagnostic queries built from the table. We did not sample reader traffic or set aside unseen questions.

We searched both indexes with the same guide filter and a limit of 20. A qualifying hit had to come from the benchmark guide and contain the table header and the requested full row together. The [ranker limits results from one document](https://github.com/imtiazrayhan/agentscamp/blob/006334eb9f4bdb417da5cfbdab40786c0d18408f/src/lib/search/agent-search.ts#L159-L175) to two, so even a result set of 20 gives this particular guide very few chances.

| Where the exact row appeared | Original | Grouped |
| --- | ---: | ---: |
| First hit | 6 of 16 | 6 of 16 |
| Either of the first two hits | 11 of 16 | 13 of 16 |
| First two, keeping only the first passage per URL | 6 of 16 | 6 of 16 |

BrowseComp and the combined MMMU, MMMU-Pro row went from absent in the returned set to first place. SWE-bench and SWE-bench Pro slipped from first to second. The unchanged first-place total hid four changes in which questions a one-result client could support with an intact row.

Look at the grouped result for `SWE-bench score type`. **The winner was the 332-unit group containing only BrowseComp and MMMU, MMMU-Pro.** The 2,377-unit group with SWE-bench came second. Both had exactly the same page address and section title.

How could a passage without SWE-bench in its body win? The benchmark guide names SWE-bench in its title. The [builder gives every passage terms from the page title](https://github.com/imtiazrayhan/agentscamp/blob/006334eb9f4bdb417da5cfbdab40786c0d18408f/src/lib/search/build-agent-index.ts#L265-L305), and [BM25 scoring takes passage length into account](https://github.com/imtiazrayhan/agentscamp/blob/006334eb9f4bdb417da5cfbdab40786c0d18408f/src/lib/search/agent-search.ts#L181-L203). Both groups also contain “Score type” in the repeated heading. The short passage could compete on all the search terms without carrying the row.

The last line in the results table simulates an application that takes two hits and drops the second if its URL matches the first. All seven second-place successes in the grouped index disappeared. If you want a tidy list of references, combine the links for display **after** selecting the evidence. Keep the passages separate until you know which rows you need.

### Replay the ranking and the URL filter

Append this final block and rerun `node --import tsx table-replay.cjs`. It checks the order of the two SWE-bench passages and tests the URL filter separately from the index rebuild.

```js
const grouped = build(revised)
assert.equal(first(grouped).href, source.href)
assert.equal(scoreType(first(grouped).content), 'accuracy')
console.log(first(grouped).score.toFixed(3), scoreType(first(grouped).content))
const labels = cells(target.raw).slice(1).map(r => r[0])

for (const index of [original, grouped]) {
  let found = 0, total = 0, same = 0
  for (const { d, raw, head, rows, parts } of large) {
    const chunks = index.chunks
      .filter(c => c.d === d && c.t.includes(head + '\n'))
      .map(c => c.t)
    if (index === original) {
      assert.deepEqual(chunks, [raw.slice(0, 2400).trimEnd() + '\n...'])
      if (cells(chunks[0]).length - 1 === rows.length) same++
    } else {
      assert.equal(chunks.length, parts.length)
      parts.forEach((p, i) => {
        assert(p.length <= 2400 && chunks[i].split('\n\n').includes(p))
      })
    }
    total += rows.length
    found += rows.filter(r => chunks.some(c => c.split('\n').includes(r))).length
  }
  let kept = 0
  const ranks = target.rows.map((row, i) => {
    const q = labels[i] + ' score type'
    const hits = search(index, q, { type: 'guide', limit: 20 }).results
    const supports = h => h.href === source.href &&
      h.content.includes(target.head) && h.content.split('\n').includes(row)
    const pair = hits.slice(0, 2)
    if (pair.filter((h, j) => !j || h.href !== pair[0].href).some(supports)) kept++
    if (index === grouped && labels[i] === 'SWE-bench') {
      assert.deepEqual(pair.map(h => h.content), [...target.parts].reverse())
      assert.equal(pair[0].href, pair[1].href)
      assert.equal(pair[0].section, pair[1].section)
    }
    return 1 + hits.findIndex(supports)
  })
  console.log('chunks, rows, total', index.chunks.length, found, total)
  if (index === original) console.log('same count', same)
  console.log(ranks.join(' '))
  console.log('top 1, top 2, after URL filter', ranks.filter(r => r === 1).length,
    ranks.filter(r => r > 0 && r <= 2).length, kept)
}
```

The additional output starts with the recovered BrowseComp field. The two lines of ranks follow the original row order from lines 84 through 99. A zero means the exact row and header were absent from the returned set.

```text
1.000 accuracy
chunks, rows, total 7835 272 365
same count 8
1 1 1 1 0 0 2 2 0 2 2 2 1 1 0 0
top 1, top 2, after URL filter 6 11 6
chunks, rows, total 7848 365 365
2 1 1 2 0 0 2 2 0 2 2 2 1 1 1 1
top 1, top 2, after URL filter 6 13 6
```

Terminal-Bench 4.0, Arena and Humanity’s Last Exam all stayed at zero. Each row was intact in the rebuilt index. For those queries, investigate [ranking and candidate selection](/guides/concepts/hybrid-search-reranking) before spending more time adjusting the table split. This replay measured passages. It cannot tell you how often a model would answer correctly.

## What to save with a table citation

For the recovered BrowseComp entry, save the source file and revision, the header range **82–83**, the row **98** and the column **Score type**. If you store the entire second group, its data spans lines **98–99**. A continuous range from 82 through 99 would include 14 rows that never went into that group. The line numbers refer to the repository file, whose frontmatter differs from the exported Markdown page.

Keep one test case near the end of a large table and another near the beginning. Ask for both fields through your real client. Capture the indexed passage, the ranked results and the exact text that reaches the model after filtering and trimming. Try a plausible value from the next row as a negative control. A check that accepts that value still cannot tell whose answer it found.

For an app that reads only the first passage, we’d hold this splitter change until the SWE-bench regressions are resolved or a verified source lookup can recover those rows. For a client that opens the parent document, test that lookup first. You may already have the evidence you need. Once the correct field reaches the model, the [RAG debugging checklist](/guides/troubleshooting/rag-debugging-checklist) can help you trace what happened between the supplied evidence and the final answer.
