#!/usr/bin/env node
// Generates skill/template.md from the single source of truth skill/schema.mjs.
// Run after editing the schema. A test asserts the committed template matches
// this output, so the template and linter can never drift apart.
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { schema } from '../skill/schema.mjs';

export function renderTemplate(s = schema) {
  const L = [];

  L.push('<!--');
  L.push('RFC authoring rules (delete this block once filled):');
  for (const r of s.foldingRules) L.push(`- ${r}`);
  L.push(`Status machine: ${s.statusMachine}`);
  L.push('Validate: node <this skill dir>/lint.mjs <this file>');
  L.push('-->');
  L.push('');
  L.push('# <one-line title: problem + solution>');
  L.push('');
  L.push('| | |');
  L.push('|---|---|');
  for (const m of s.meta) L.push(`| ${m.key} | ${m.enum ? m.enum[0] : (m.placeholder ?? '')} |`);
  L.push('');

  for (const sec of s.sections) {
    L.push(`## ${sec.n}. ${sec.name}`);
    L.push('');
    if (sec.hint) { L.push(`<!-- ${sec.hint} -->`); L.push(''); }
    for (const p of (sec.pre ?? [])) L.push(`${p.label}:${p.enum ? p.enum[0] : ''}`);
    if (sec.pre) L.push('');

    const r = sec.repeat;
    if (r) {
      L.push(`### ${r.heading} 1: <...>`);
      L.push('');
      for (const slot of (r.slots ?? [])) L.push(`**${slot.label}**:<${slot.hint ?? ''}>`);
      for (const f of (r.fields ?? [])) L.push(`- ${f.label}:${f.enum ? f.enum[0] : `<${f.hint ?? ''}>`}`);
      L.push('');
    } else if (!sec.pre) {
      L.push('<...>');
      L.push('');
    }
  }

  return `${L.join('\n').replace(/\n+$/, '')}\n`;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const root = dirname(dirname(fileURLToPath(import.meta.url)));
  writeFileSync(join(root, 'skill', 'template.md'), renderTemplate());
  console.log('wrote skill/template.md');
}
