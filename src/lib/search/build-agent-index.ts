import type { ContentItem } from "@/lib/content/types";
import { titleCaseLabel } from "@/lib/format";
import { cliInstallCommand } from "@/lib/seo/artifact";
import {
  tokenize,
  type AgentSearchChunk,
  type AgentSearchDoc,
  type AgentSearchIndex,
} from "./agent-search";

/**
 * Build-time indexer for `/.well-known/search`.
 *
 * Splits each validated ContentItem into heading-aligned Markdown chunks
 * (~1,600 chars max, code-fence aware) and emits a field-weighted BM25 inverted
 * index. Imported ONLY by `scripts/build-search-index.ts` so the runtime route
 * stays free of `src/content/` dependencies.
 */

const MAX_CHUNK_CHARS = 2400;
const MIN_SECTION_CHARS = 500;

interface RawSection {
  heading?: string;
  body: string;
}

/**
 * Split Markdown body on H2/H3 headings while respecting fenced code blocks
 * (so `# comments` inside ```bash/python blocks never split a section).
 */
function splitByHeadings(markdown: string): RawSection[] {
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  const sections: RawSection[] = [];
  let currentHeading: string | undefined;
  let buffer: string[] = [];
  let inFence = false;
  let fenceChar = "";

  const flush = () => {
    const text = buffer.join("\n").trim();
    if (text) sections.push({ heading: currentHeading, body: text });
    buffer = [];
  };

  for (const line of lines) {
    const fenceMatch = line.match(/^\s*(```+|~~~+)/);
    if (fenceMatch) {
      const marker = fenceMatch[1]![0]!;
      if (!inFence) {
        inFence = true;
        fenceChar = marker;
      } else if (marker === fenceChar) {
        inFence = false;
        fenceChar = "";
      }
      buffer.push(line);
      continue;
    }

    if (!inFence) {
      const headingMatch = line.match(/^#{2,3}\s+(.+)$/);
      if (headingMatch) {
        flush();
        currentHeading = headingMatch[1]!.replace(/\s+#+\s*$/, "").trim();
        buffer.push(line);
        continue;
      }
    }
    buffer.push(line);
  }
  flush();
  return sections;
}

function truncateBlock(block: string, maxChars: number): string {
  const sliced = block.slice(0, maxChars).trimEnd();
  // Ensure a truncated fenced code block doesn't leak an unclosed fence into subsequent results
  const fences = sliced.match(/^\s*```/gm);
  const needsClose = fences !== null && fences.length % 2 === 1;
  return needsClose ? `${sliced}\n...\n\`\`\`` : `${sliced}\n...`;
}

/** Split an oversized section into <= MAX_CHUNK_CHARS pieces along paragraph boundaries. */
function splitLongText(text: string, maxChars: number): string[] {
  if (text.length <= maxChars) return [text];

  // Break into paragraphs while keeping fenced code blocks intact
  const lines = text.split("\n");
  const blocks: string[] = [];
  let current: string[] = [];
  let inFence = false;

  for (const line of lines) {
    if (/^\s*(```+|~~~+)/.test(line)) inFence = !inFence;
    if (!inFence && line.trim() === "") {
      if (current.length) {
        blocks.push(current.join("\n"));
        current = [];
      }
    } else {
      current.push(line);
    }
  }
  if (current.length) blocks.push(current.join("\n"));

  const out: string[] = [];
  let acc = "";
  for (const block of blocks) {
    if (!acc) {
      if (block.length <= maxChars) {
        acc = block;
      } else {
        out.push(truncateBlock(block, maxChars));
      }
    } else if (acc.length + 2 + block.length <= maxChars) {
      acc += "\n\n" + block;
    } else {
      out.push(acc);
      acc = block.length <= maxChars ? block : truncateBlock(block, maxChars);
    }
  }
  if (acc) out.push(acc);
  return out;
}

/** Build the compact lead block (title, description, structured facts, summary, takeaways). */
function buildLeadBlock(item: ContentItem): string {
  const parts: string[] = [`# ${item.title}`, "", item.description];

  if (item.type === "tool") {
    const toolMeta = [
      `Category: ${titleCaseLabel(item.category)}`,
      `Pricing: ${titleCaseLabel(item.pricing)}`,
      `Website: ${item.url}`,
    ];
    if (item.repo) toolMeta.push(`Repository: ${item.repo}`);
    parts.push("", toolMeta.join(" | "));
  }

  if (item.summary) parts.push("", item.summary);

  if (item.keyTakeaways.length > 0) {
    parts.push("", "Key takeaways:");
    for (const point of item.keyTakeaways) parts.push(`- ${point}`);
  }

  return parts.join("\n");
}

function buildFaqBlock(item: ContentItem): string | null {
  if (!item.faq.length) return null;
  const lines = ["## Frequently asked questions"];
  for (const entry of item.faq) {
    lines.push("", `### ${entry.q}`, "", entry.a);
  }
  return lines.join("\n");
}

function isInstallable(item: ContentItem): boolean {
  return item.type === "agent" || item.type === "skill" || item.type === "command";
}

function addWeightedTerms(
  tfMap: Map<string, number>,
  text: string | undefined,
  weight: number,
) {
  if (!text) return;
  for (const tok of tokenize(text, { dropStopwords: true })) {
    tfMap.set(tok, (tfMap.get(tok) ?? 0) + weight);
  }
}

export function buildAgentSearchIndex(items: ContentItem[]): AgentSearchIndex {
  const docs: AgentSearchDoc[] = [];
  const chunks: AgentSearchChunk[] = [];
  const postings: Record<string, number[]> = Object.create(null);
  const lastChunkByTerm: Record<string, number> = Object.create(null);

  let totalChunkLen = 0;

  for (const item of items) {
    const docId = docs.length;
    docs.push({
      href: item.href,
      type: item.type,
      category: item.category,
      title: item.title,
      description: item.description,
      ...(isInstallable(item) ? { installCmd: cliInstallCommand(item) } : {}),
    });

    const lead = buildLeadBlock(item);
    const bodySections = item.body ? splitByHeadings(item.body) : [];
    const rawChunks: { heading?: string; text: string; isLead: boolean }[] = [];

    // Merge opening untitled body into lead chunk if it fits cleanly
    let startIdx = 0;
    let leadText = lead;
    if (bodySections.length > 0 && !bodySections[0]!.heading) {
      const intro = bodySections[0]!.body;
      startIdx = 1;
      if (leadText.length + 2 + intro.length <= MAX_CHUNK_CHARS) {
        leadText += "\n\n" + intro;
      } else {
        const introPieces = splitLongText(intro, MAX_CHUNK_CHARS);
        if (leadText.length + 2 + introPieces[0]!.length <= MAX_CHUNK_CHARS) {
          leadText += "\n\n" + introPieces[0]!;
          for (let k = 1; k < introPieces.length; k++) {
            rawChunks.push({ text: introPieces[k]!, isLead: false });
          }
        } else {
          rawChunks.push({ text: leadText, isLead: true });
          leadText = "";
          for (const piece of introPieces) {
            rawChunks.push({ text: piece, isLead: false });
          }
        }
      }
    }
    if (leadText) {
      rawChunks.unshift({ text: leadText, isLead: true });
    }

    // Group remaining H2/H3 sections, merging tiny adjacent sections so chunks stay meaty
    let pendingHeading: string | undefined;
    let pendingText = "";

    const flushPending = () => {
      if (!pendingText) return;
      for (const piece of splitLongText(pendingText, MAX_CHUNK_CHARS)) {
        rawChunks.push({ heading: pendingHeading, text: piece, isLead: false });
      }
      pendingHeading = undefined;
      pendingText = "";
    };

    for (let i = startIdx; i < bodySections.length; i++) {
      const sec = bodySections[i]!;
      if (!pendingText) {
        pendingHeading = sec.heading;
        pendingText = sec.body;
      } else if (
        pendingText.length < MIN_SECTION_CHARS &&
        pendingText.length + 2 + sec.body.length <= MAX_CHUNK_CHARS
      ) {
        pendingText += "\n\n" + sec.body;
      } else {
        flushPending();
        pendingHeading = sec.heading;
        pendingText = sec.body;
      }
    }
    flushPending();

    // Append FAQ chunk(s) when present
    const faqBlock = buildFaqBlock(item);
    if (faqBlock) {
      for (const piece of splitLongText(faqBlock, MAX_CHUNK_CHARS)) {
        rawChunks.push({ heading: "Frequently asked questions", text: piece, isLead: false });
      }
    }

    // Index each chunk with field-weighted term frequencies
    const metaTerms = [
      item.slug.replace(/-/g, " "),
      item.category.replace(/-/g, " "),
      ...item.tags,
      ...item.topics.map((t) => t.replace(/-/g, " ")),
      ...item.keywords,
    ].join(" ");

    for (const rc of rawChunks) {
      const chunkId = chunks.length;
      const tfMap = new Map<string, number>();

      addWeightedTerms(tfMap, item.title, rc.isLead ? 4 : 2);
      if (rc.isLead) {
        addWeightedTerms(tfMap, metaTerms, 3);
        addWeightedTerms(tfMap, item.description, 2);
      }
      if (rc.heading) addWeightedTerms(tfMap, rc.heading, 3);
      addWeightedTerms(tfMap, rc.text, 1);

      let chunkLen = 0;
      for (const [tok, tf] of tfMap) {
        chunkLen += tf;
        const list = postings[tok];
        if (list) {
          const prev = lastChunkByTerm[tok]!;
          list.push(chunkId - prev, tf);
          lastChunkByTerm[tok] = chunkId;
        } else {
          postings[tok] = [chunkId, tf];
          lastChunkByTerm[tok] = chunkId;
        }
      }

      totalChunkLen += chunkLen;
      chunks.push({
        d: docId,
        ...(rc.heading ? { h: rc.heading } : {}),
        t: rc.text,
        l: chunkLen,
      });
    }
  }

  return {
    version: 1,
    generatedAt: new Date().toISOString(),
    avgChunkLen: chunks.length > 0 ? Math.round((totalChunkLen / chunks.length) * 100) / 100 : 1,
    docs,
    chunks,
    postings,
  };
}
