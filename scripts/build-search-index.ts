/**
 * Emits two search artifacts from the REAL loaders (no parallel parser -> no drift):
 *   1. public/search-index.json — lightweight display records (no body) for client
 *      FlexSearch on /search and the command palette.
 *   2. data/agent-search-index.json.gz — heading-chunked BM25 inverted index for
 *      the server-side `/.well-known/search` endpoint (Search for Agents).
 */
import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
import { buildSearchRecords, getAllContent } from "../src/lib/content/index";
import { AGENT_INDEX_REL_PATH } from "../src/lib/search/agent-search";
import { buildAgentSearchIndex } from "../src/lib/search/build-agent-index";

const records = buildSearchRecords();
const publicDir = path.join(process.cwd(), "public");
fs.mkdirSync(publicDir, { recursive: true });
const outFile = path.join(publicDir, "search-index.json");
fs.writeFileSync(outFile, JSON.stringify(records));
console.log(`Wrote ${records.length} records -> ${path.relative(process.cwd(), outFile)}`);

const agentIndex = buildAgentSearchIndex(getAllContent());
const agentOutFile = path.join(process.cwd(), AGENT_INDEX_REL_PATH);
fs.mkdirSync(path.dirname(agentOutFile), { recursive: true });
const gz = zlib.gzipSync(JSON.stringify(agentIndex), { level: 9 });
fs.writeFileSync(agentOutFile, gz);
const vocabSize = Object.keys(agentIndex.postings).length;
console.log(
  `Wrote ${agentIndex.chunks.length} chunks (${agentIndex.docs.length} docs, ${vocabSize} terms, ${(gz.length / 1024).toFixed(0)} KiB gz) -> ${path.relative(process.cwd(), agentOutFile)}`,
);
