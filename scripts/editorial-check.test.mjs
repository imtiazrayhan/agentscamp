import assert from 'node:assert/strict';
import test from 'node:test';
import { editorialPolicy, inspectEditorial } from './editorial-check.mjs';

const page = (file, raw) => ({file,raw});
const paragraph = (n, stem='word') => Array.from({length:n},(_,i) => stem+i).join(' ');
const first = text => page('new.mdx',text);
const prior = text => page('earlier.md',text);
const compare = (a,b) => inspectEditorial([first(a)],[prior(b)]);

test('the launcher loads the current policy independently of the worktree', () => {
  assert.match(editorialPolicy(),/7\. Anti-programmatic, anti-repetition/);
});
test('an introduction or new metadata cannot conceal a copied paragraph', () => {
  const p = paragraph(32);
  assert.match(compare('---\ntitle: New\n---\nOpening\n\n'+p,'Older\n\n'+p.toUpperCase()).errors[0],/paragraph/);
  assert.equal(compare(paragraph(31),paragraph(31)).errors.length,0);
});
test('detects same-batch and within-page repetition, excludes the current record', () => {
  const p = paragraph(45);
  const batch = inspectEditorial([first(p),prior(p)]);
  assert.match(batch.errors[0],/identical/);
  assert.equal(batch.nearest.length,2);
  assert.match(inspectEditorial([first(p+'\n\n'+p)]).errors[0],/repeated paragraph/);
  assert.deepEqual(inspectEditorial([first(p)],[first(p)]).errors,[]);
});
test('near duplicates fail even when the copy is rewrapped into different paragraphs', () => {
  const p = paragraph(150);
  assert.match(compare(p,p.replace('word19','replacement').replace('word85','\n\nmodified')).errors[0],/trigram/);
});
test('shared quotes, code, tables, figures and required headings are not independent prose', () => {
  const p = paragraph(42);
  const boiler = ['---','title: '+p,'---','## FAQ','> '+p,'~~~js',p,'~~~','| '+p+' |','<pre>'+p+'</pre>','<svg>'+p+'</svg>'].join('\n');
  assert.deepEqual(compare(boiler+'\nOriginal advice.',boiler+'\nDifferent guidance.').errors,[]);
});
test('opening, repeated long sentences and recurring outline are reviewable', () => {
  const p = paragraph(18)+'.';
  const headings = ['Setup','Cost','Troubleshooting','Finish'].map(h=>'## '+h+'\n').join('');
  assert.match(compare(headings+'Text A',headings+'Text B').errors[0],/outline/);
  const report=inspectEditorial([page('weekly-03.md',headings+p+' One effect.')],[prior(headings+p+' Other effect.')]);
  assert.equal(report.errors.length,0);
  assert.match(report.warnings.join(' '),/identical lead.*long sentence.*recurring H2s/);
});
test('a repeated opening is a warning while independent reporting still passes', () => {
  const p=['apples','pears','nuts'].map(s=>'The first step is to separate the '+s+'.').join(' ');
  assert.match(compare(p,'Distinct body').warnings[0],/four-word/);
});
test('matches structured editorial summaries and WordPress paragraphs without counting telemetry', () => {
  const p = paragraph(45);
  const json=page('example.json',JSON.stringify({summary:p,tools:paragraph(80)}));
  assert.match(inspectEditorial([json],[prior('<p>'+p+'</p>')]).errors[0],/identical/);
  assert.deepEqual(inspectEditorial([json],[prior(paragraph(80,'another'))]).errors,[]);
});
