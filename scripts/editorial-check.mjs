// Editorial standard 1.2. This file runs from the trusted launcher checkout.
// Scan the target worktree, which can be an older, detached copy without private rules.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const config = {"up": "..", "standard": "CONTENT_STANDARD.md", "dirs": ["src/content"]};
const here = fileURLToPath(import.meta.url);
const home = config && path.resolve(path.dirname(here), config.up);
// Screening for unattended publications. Review evidence separately, including implied claims.
export function claimIssues(raw) {
  const text = raw.normalize('NFKC')
    .replace(/(?:&#0*39;|&#x0*27;|&apos;|[’‘])/gi, "'")
    .replace(/[\u200B-\u200D\uFEFF*_~\x60]/g, '')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/<\/?(?:strong|em|span|b|i|u|mark)\b[^>]*>/gi, '')
    .replace(/&nbsp;|&#160;|\s+/gi, ' ');
  const issues = [];
  // State what an automated check did in its own name. Attribute external work indirectly.
  if (/\b(?:i|we|imtiaz(?: rayhan)?|(?:our|the) (?:editors?|team|reviewers?|testers?|staff|author)|agentscamp|backlinkcamp|framesfield|sureprompts(?: team)?|axorail)(?:'ve|'d| (?:have|had|has))?(?: (?:also|actually|personally|independently|extensively|recently|directly|manually|thoroughly|first|just|already|each|both|repeatedly)){0,3} (?:test(?:ed|ing)|tried|benchmarked|field[- ]tested|hand[- ]tested|road[- ]tested|experimented with|went hands[- ]on|got hands[- ]on|put .{1,55}? to the test|ran (?:a |our |the )?(?:live |real |own )?(?:test|benchmark)s?|spent (?:a|an|one|two|several|\d+) (?:hours?|days?|weeks?|months?) (?:using|running|testing|with))\b/i.test(text))
    issues.push('personal test claim');
  if (/\b(?:(?:my|our) (?:own |real |personal |live |independent )?(?:hands[- ]on|real[- ]world (?:test|trial)s?|benchmarks?|testing (?:showed|revealed|found)|test results?|first[- ]hand experience|experience (?:with|using))|(?:as |from )?(?:my|our) tests? (?:show|found|confirm|reveal)\w*|(?:i|we) (?:saw|observed|experienced) .{0,75}?first[- ]hand|(?:tested|benchmarked|tried) (?:personally )?by (?:us|me|imtiaz(?: rayhan)?|our team)|hands[- ]on (?:review|test|verdict|experience) (?:of|with|by))\b/i.test(text))
    issues.push('implied hands-on evidence');
  if (/\b(?:i|we)(?:'ve| have| had)? (?:personally |actually )?(?:used|installed|deployed|ran|bought|subscribed to|signed up for|paid for|relied on) [^.!?\n]{0,80}?(?:in production|on (?:my|our) (?:account|machine|laptop|team|client)|for (?:\d+|one|two|three|several|a|an) (?:hours?|days?|weeks?|months?|years?))\b/i.test(text))
    issues.push('personal usage history');
  return issues;
}

export function editorialPolicy() {
  const policy = fs.readFileSync(path.join(home, config.standard), 'utf8').trim();
  if (!policy.includes('Version 1.2 · Editorial policy') ||
      !policy.includes('### Search evidence for automated publishing') ||
      !policy.includes('## 7. Anti-programmatic, anti-repetition and editorial uniqueness') ||
      !policy.includes('## 10. Maintain the promise')) {
    throw new Error('Missing or incomplete editorial standard. Hold this run.');
  }
  return [
    'Mandatory publishing policy. It governs editorial decisions in this task, including repairs and recaps.',
    'Use only the files, tools, scope and output format allowed by the task. The host owns release actions.',
    'Apply section 7 before selecting and again before delivery. Compare the closest prior and queued pieces, including this batch.',
    'Check repeated framing, examples, meaning and conclusions. Keep the nearest URL, distinct contribution and decision in an allowed review note or summary. Never add schema keys or public boilerplate.',
    'Hold or defer unresolved overlap via the existing no-output route. Do not fill a quota, embellish a byline, or disguise a duplicate with paraphrasing.',
    policy,
    'End editorial policy. Follow the task below within those constraints.',
  ].join('\n\n');
}

const words = s => s.normalize('NFKC').toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? [];
const normalize = s => words(s).join(' ');
const trigrams = tokens => new Set(tokens.slice(2).map((word, i) => tokens[i] + ' ' + tokens[i + 1] + ' ' + word));
const SIZE = 32;
const repeated = file => /(?:^|[/_-])(?:daily|weekly|monthly|recap|digest|report)(?:[./_-]|$)/i.test(file);

function prose(raw, file) {
  if (/\.json$/i.test(file)) {
    const data = JSON.parse(raw) ?? {};
    // Never treat registry metadata, prices, sources or boilerplate probe labels as editorial copy.
    raw = [data.summary, data.tldr, data.verdict, ...[data.skipIf, data.reportedPros, data.reportedCons,
      data.knownIssues].flat().map(v => typeof v === 'string' ? v : v?.text)].filter(Boolean).join('\n\n');
  }
  const headings = [];
  const chunks = [];
  let fence = null;
  const cleaned = raw.replace(/\r\n?/g, '\n').replace(/^\uFEFF?---[ \t]*\n[\s\S]*?\n---[ \t]*(?:\n|$)/, '')
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<(pre|code|style|script|blockquote|svg|table)\b[^>]*>[\s\S]*?<\/\1\s*>/gi, '\n\n')
    .replace(/<h2\b[^>]*>([\s\S]*?)<\/h2>/gi, '\n## $1\n')
    .replace(/<\/(?:p|div|li|h[1-6])>/gi, '\n\n');
  for (const line of cleaned.split('\n')) {
    if (fence) {
      if (line.trim().startsWith(fence) && !line.trim().slice(fence.length).replaceAll(fence[0], '')) fence = null;
      continue;
    }
    const opening = line.match(/^\s*(\x60{3,}|~{3,})/);
    if (opening) { fence = opening[1]; chunks.push(''); continue; }
    if (/^\s*(?:>|\||import\s|export\s|!\[)/.test(line)) { chunks.push(''); continue; }
    const text = line.replace(/<[^>]*>/g, ' ').replace(/\x60[^\x60]*\x60/g, ' ')
      .replace(/!?\[([^\]]*)\]\([^)]+\)/g, '$1').replace(/https?:\/\/\S+/g, ' ')
      .replace(/&(?:[a-z]+|#\d+);/gi, ' ').trim();
    if (/^#{1,6}\s/.test(text)) {
      const label = normalize(text);
      if (/^##\s/.test(text) && label && !/^(?:faq[s]?|frequently asked questions|sources|references|related (?:posts|guides)|further reading|disclosures?)$/.test(label)) {
        headings.push(label);
      }
      chunks.push('');
    } else chunks.push(text);
  }
  return { headings, paragraphs: chunks.join('\n').split(/\n\s*\n+/).map(p => p.trim()).filter(Boolean) };
}

function describe({file, raw}) {
  const {headings, paragraphs} = prose(raw, file);
  const tokens = words(paragraphs.join(' '));
  const sentences = paragraphs.flatMap(p => p.split(/(?<=[.!?])\s+/)).map(words).filter(w => w.length);
  return {
    file, headings, size: tokens.length, body: tokens.join(' '), grams: trigrams(tokens),
    paragraphs: paragraphs.map(words).filter(w => w.length >= SIZE).map(w => w.join(' ')),
    lead: sentences[0]?.length >= 12 ? sentences[0].join(' ') : '',
    sentences: sentences.filter(w => w.length >= 18).map(w => w.join(' ')),
    starts: sentences.filter(w => w.length >= 7).map(w => w.slice(0, 4).join(' ')),
  };
}

function duplicate(list, count = 2) {
  const totals = new Map();
  for (const item of list) {
    totals.set(item, (totals.get(item) ?? 0) + 1);
    if (totals.get(item) >= count) return true;
  }
  return false;
}

function intersection(a, b) {
  if (a.size > b.size) return intersection(b, a);
  let n = 0;
  for (const item of a) if (b.has(item)) n++;
  return n;
}

function similarity(a, b) {
  const n = intersection(a, b);
  return n / Math.max(1, a.size + b.size - n);
}

// Drafts and existing records are separate so changed URLs never match their own earlier copy.
export function inspectEditorial(drafts, records = []) {
  const errors = [], warnings = [], nearest = [];
  for (const {file, raw} of drafts) {
    for (const reason of claimIssues(raw)) errors.push(file + ' · evidence hold: ' + reason + '. Attribute the source or narrow the claim.');
  }
  const candidates = drafts.map(describe);
  function compare(a,b) {
    if (a.file === b.file || !a.size || !b.size) return;
    const pair = a.file + ' ↔ ' + b.file;
    const score = similarity(a.grams, b.grams);
    if (score > (a.closest?.score ?? 0)) a.closest = { file: b.file, score };
    if (score > (b.closest?.score ?? 0)) b.closest = { file: a.file, score };
    if (a.size >= 40 && a.body === b.body) errors.push(pair + ' · identical normalized body');
    else if (a.paragraphs.some(p => b.paragraphs.includes(p))) errors.push(pair + ' · copied paragraph (32+ words)');
    else if (Math.min(a.size,b.size) >= 100 && score >= 0.65) errors.push(pair + ' · trigram overlap ' + score.toFixed(3));
    else if (Math.min(a.size,b.size) >= 100 && score >= 0.32) warnings.push(pair + ' · similar prose ' + score.toFixed(3));
    if (a.lead && a.lead === b.lead) warnings.push(pair + ' · identical lead');
    if (a.sentences.some(s => b.sentences.includes(s))) warnings.push(pair + ' · reused long sentence');
    if (Math.min(a.headings.length,b.headings.length) < 4) return;
    if (a.headings.join('\n') === b.headings.join('\n') && !repeated(a.file) && !repeated(b.file)) {
      errors.push(pair + ' · identical ordered H2 outline');
    } else if (similarity(new Set(a.headings),new Set(b.headings)) >= 0.5) {
      warnings.push(pair + ' · recurring H2s');
    }
  }
  for (const [index,a] of candidates.entries()) {
    if (!a.size) warnings.push(a.file + ' · no readable prose, review the rendered result separately');
    if (duplicate(a.paragraphs)) errors.push(a.file + ' · repeated paragraph (32+ words)');
    if (duplicate(a.sentences)) warnings.push(a.file + ' · repeated long sentence');
    if (duplicate(a.starts,3)) warnings.push(a.file + ' · repeated four-word sentence opening');
    for (const b of candidates.slice(0,index)) compare(a,b);
  }
  let scanned = 0;
  for (const record of records) {
    const prior = describe(record);
    if (!prior.size) continue;
    scanned++;
    for (const a of candidates) compare(a,prior);
  }
  for (const a of candidates) if (a.closest) nearest.push({draft:a.file,...a.closest});
  return {errors,warnings,nearest,scanned};
}

export function requireUnique(drafts, records) {
  const report = inspectEditorial(drafts, records);
  for (const match of report.nearest) console.error('[editorial] nearest', match.draft, '→', match.file, match.score.toFixed(3));
  for (const warning of report.warnings) console.error('[editorial] review:', warning);
  if (report.errors.length) throw new Error('Editorial hold. Resolve evidence or overlap before publishing.\n' + report.errors.join('\n'));
  console.error('[editorial]',drafts.length,'candidate(s),',report.scanned,'prior items. Text checks only. Section 7 editorial review still applies.');
  return report;
}

const readable = file => /\.(mdx?|html?|json)$/i.test(file);
function* inventory(root, dirs, excluded) {
  for (const dir of dirs) {
    const base = path.join(root,dir);
    if (!fs.existsSync(base)) continue;
    for (const entry of fs.readdirSync(base,{withFileTypes:true})) {
      const file = path.join(dir,entry.name);
      if (entry.isDirectory()) yield* inventory(root,[file],excluded);
      else if (entry.isFile() && readable(file) && !/^readme\.md$/i.test(entry.name) && !excluded.has(file)) {
        yield {file,raw:fs.readFileSync(path.join(root,file),'utf8')};
      }
    }
  }
}

export function checkFiles(root, files) {
  editorialPolicy();
  const selected = new Set(files.map(f => path.relative(root,path.resolve(root,f))));
  if (!selected.size) return;
  const drafts = [];
  for (const file of selected) {
    const full = path.join(root,file);
    if (file === '..' || file.startsWith('../') || !readable(file) || !fs.lstatSync(full).isFile()) {
      throw new Error('Invalid editorial candidate: ' + file);
    }
    drafts.push({file,raw:fs.readFileSync(full,'utf8')});
  }
  return requireUnique(drafts,inventory(root,config.dirs,selected));
}

function main(args) {
  if (args[0] === '--prompt') {
    process.stdout.write(editorialPolicy());
    return;
  }
  const root = args[0] === '--root' ? path.resolve(args.splice(0,2)[1]) : home;
  const base = args[0] === '--base' ? args.splice(0,2)[1] : 'HEAD';
  const git = argv => execFileSync('git',argv,{cwd:root,encoding:'utf8'}).split('\0').filter(readable);
  if (args.length) checkFiles(root,args);
  else {
    const changed = git(['diff','--name-only','--diff-filter=ACMRT','-z',base,'--',...config.dirs]);
    const added = git(['ls-files','--others','--exclude-standard','-z','--',...config.dirs]);
    if (!changed.length && !added.length) {
      editorialPolicy();
      console.error('[editorial] No changed prose files in the configured collections.');
      return;
    }
    checkFiles(root,[...changed,...added]);
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === here) {
  try { main(process.argv.slice(2)); }
  catch (error) { console.error(error.message); process.exitCode = 1; }
}
