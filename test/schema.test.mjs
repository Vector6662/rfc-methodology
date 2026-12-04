import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { renderTemplate } from '../scripts/generate-template.mjs';
import { lint, looksLikeRfc } from '../skill/lint.mjs';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const templatePath = join(root, 'skill', 'template.md');

test('committed template.md matches generated output (no schema/template drift)', () => {
  assert.equal(readFileSync(templatePath, 'utf8'), renderTemplate());
});

test('the template itself lints clean', () => {
  assert.deepEqual(lint(readFileSync(templatePath, 'utf8')).errors, []);
});

test('a conforming RFC passes with no errors', () => {
  const good = [
    '# Do X', '',
    '| | |', '|---|---|', '| Status | Accepted |', '| Updated | 2026-11-25 |', '',
    '## 1. Background & Motivation', 'pain', '',
    '## 2. Decisions', '', '### Decision 1: Do X', '**Basis**: a fact (see §4)', '**Rejected alternatives**: none', '',
    '## 3. Scope & Non-goals', '- In scope: x', '',
    '## 4. Facts', '- link', '',
    '## 5. Implementation Status', 'Overall:Implemented', '', '### Phase 1: build', '- Status:Verified', '- Verification: test passes', '',
    '## 6. Open Questions', '- none', '',
  ].join('\n');
  assert.deepEqual(lint(good).errors, []);
});

test('a broken RFC reports errors', () => {
  const bad = '# no metadata, missing sections\n\n## 1. Background & Motivation\nx\n';
  assert.ok(lint(bad).errors.length > 0);
});

test('bad status enum and missing phase fields are caught', () => {
  const r = lint([
    '# t', '| Status | Bogus |',
    '## 1. Background & Motivation', 'x',
    '## 2. Decisions', '### Decision 1: y', '**Basis**: z',
    '## 3. Scope & Non-goals', 'x',
    '## 4. Facts', 'x',
    '## 5. Implementation Status', '### Phase 1: p', '- Status:Nope',
    '## 6. Open Questions', 'x',
  ].join('\n'));
  assert.ok(r.errors.some((e) => e.includes('Status') && e.includes('one of')));
  assert.ok(r.errors.some((e) => e.includes('Verification')));
});

test('looksLikeRfc keys on a Status metadata row, not the filename', () => {
  assert.equal(looksLikeRfc('# t\n\n| Status | Draft |\n'), true);
  assert.equal(looksLikeRfc('# 032 / P1\n| Status | Implemented（…） |\n'), true);
  assert.equal(looksLikeRfc('# Review\n| RFC | rfc-001-x.md |\nStatus legend: OPEN …\n'), false);
  assert.equal(looksLikeRfc('# just notes\nhello\n'), false);
});

test('a missing optional slot (Side effects) does not warn, but Rejected alternatives does', () => {
  const noSideEffects = [
    '# t', '| Status | Accepted |', '| Updated | 2026-12-04 |', '| Related | x |',
    '## 1. x', 'p',
    '## 2. Decisions', '### Decision 1: do x', '**Basis**: f', '**Rejected alternatives**: none',
    '## 3. x', 'x', '## 4. x', 'x',
    '## 5. s', 'Overall:Implemented', '### Phase 1: p', '- Status:Verified', '- Verification: t',
    '## 6. x', 'x',
  ].join('\n');
  assert.deepEqual(lint(noSideEffects).warnings, []);
});
