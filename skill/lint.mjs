#!/usr/bin/env node
// Generic structural linter for RFCs. All rules come from ./schema.mjs
// (the single source of truth); this file is just the interpreter + CLI.
// Usage: node lint.mjs <rfc.md> [more.md ...]   Exit 1 if any ERROR.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { schema } from './schema.mjs';

export function lint(text) {
  const errors = [];
  const warnings = [];
  const push = (sev, msg) => (sev === 'warn' ? warnings : errors).push(msg);
  const lines = text.split(/\r?\n/);

  if (schema.titleRequired && !lines.some((l) => /^#\s+\S/.test(l))) {
    errors.push('Missing H1 title "# <title>"');
  }

  for (const m of schema.meta) {
    const row = lines.find((l) => new RegExp(`^\\|\\s*${m.key}\\s*\\|`).test(l));
    if (!row) { push(m.required ? 'error' : 'warn', `Missing metadata row "| ${m.key} | … |"`); continue; }
    if (m.enum && !m.enum.some((v) => row.includes(v))) {
      errors.push(`"${m.key}" must be one of ${m.enum.join(' / ')}`);
    }
  }

  const positions = schema.sections.map((s) => ({
    ...s, idx: lines.findIndex((l) => new RegExp(`^##\\s*${s.n}\\.\\s`).test(l)),
  }));
  for (const s of positions) if (s.idx === -1) errors.push(`Missing section ${s.n} (${s.name})`);
  const present = positions.filter((s) => s.idx !== -1);
  for (let i = 1; i < present.length; i++) {
    if (present[i].idx < present[i - 1].idx) {
      errors.push(`Section order wrong: section ${present[i].n} appears before ${present[i - 1].n}`);
      break;
    }
  }

  const bodyOf = (n) => {
    const s = positions.find((p) => p.n === n);
    if (!s || s.idx === -1) return null;
    const next = positions.map((p) => p.idx).filter((i) => i > s.idx).sort((a, b) => a - b)[0] ?? lines.length;
    return lines.slice(s.idx + 1, next);
  };
  const blocksOf = (body, heading) => {
    const re = new RegExp(`^###\\s+${heading}\\s+`, 'i');
    const heads = body.map((l, i) => ({ l, i })).filter((x) => re.test(x.l));
    return heads.map((h, k) => ({
      label: body[h.i].trim(),
      text: body.slice(h.i, k + 1 < heads.length ? heads[k + 1].i : body.length).join('\n'),
    }));
  };

  for (const s of schema.sections) {
    const body = bodyOf(s.n);
    if (!body) continue;

    for (const p of (s.pre ?? [])) {
      const line = body.find((l) => new RegExp(`^${p.label}\\s*[:：]`).test(l.trim()));
      if (!line) push(p.severity || 'error', `Section ${s.n}: missing "${p.label}:" line`);
      else if (p.enum && !p.enum.some((v) => line.includes(v))) {
        errors.push(`Section ${s.n} "${p.label}" must be one of ${p.enum.join(' / ')}`);
      }
    }

    const r = s.repeat;
    if (!r) continue;
    const blocks = blocksOf(body, r.heading);
    if (blocks.length < (r.minCount ?? 0)) {
      errors.push(`Section ${s.n} needs at least ${r.minCount} "### ${r.heading} N: …"`);
    }
    for (const b of blocks) {
      for (const slot of (r.slots ?? [])) {
        if (new RegExp(`\\*\\*${slot.label}\\*\\*`).test(b.text)) continue;
        if (slot.required) push('error', `"${b.label}" missing **${slot.label}**`);
        else if (slot.severity === 'warn') push('warn', `"${b.label}" missing **${slot.label}**`);
        // Truly optional slot (not required, no warn severity) → silent when absent.
      }
      for (const f of (r.fields ?? [])) {
        const mt = b.text.match(new RegExp(`${f.label}\\s*[:：]\\s*(.+)`));
        if (!mt) push(f.required ? 'error' : 'warn', `"${b.label}" missing "${f.label}:"`);
        else if (f.enum && !f.enum.some((v) => mt[1].includes(v))) {
          errors.push(`"${b.label}" "${f.label}" must be one of ${f.enum.join(' / ')}`);
        }
      }
      for (const tok of (r.forbidTokens ?? [])) {
        if (b.text.includes(tok)) { warnings.push(`"${b.label}" looks like it restates a decision (found "${tok}")`); break; }
      }
    }
  }

  if (schema.maxLines && lines.length > schema.maxLines) {
    warnings.push(`${lines.length} lines, over the ${schema.maxLines}-line budget — check for process/duplication`);
  }

  return { errors, warnings };
}

// An RFC is identified by content — a Status metadata row — not by filename, so
// phase / sub-docs with an established name still validate. Reviews, overviews
// and drafts have no such row and are skipped.
export function looksLikeRfc(text) {
  return /^\|\s*Status\s*\|/m.test(text);
}

export function lintFile(path) {
  let text;
  try { text = readFileSync(path, 'utf8'); } catch { return { path, errors: ['cannot read file'], warnings: [] }; }
  if (!looksLikeRfc(text)) return { path, skipped: true };
  return { path, ...lint(text) };
}

function main(argv) {
  const files = argv.slice(2);
  if (files.length === 0) { console.error('usage: node lint.mjs <rfc.md> [more.md ...]'); process.exit(2); }
  let failed = false;
  for (const f of files) {
    const res = lintFile(f);
    if (res.skipped) { console.log(`⊘ ${res.path} — skipped (no "| Status | … |" row; not an RFC)`); continue; }
    const { path, errors, warnings } = res;
    if (errors.length) failed = true;
    console.log(`${errors.length ? '✗' : warnings.length ? '⚠' : '✓'} ${path}`);
    for (const e of errors) console.log(`  ERROR: ${e}`);
    for (const w of warnings) console.log(`  WARN:  ${w}`);
  }
  process.exit(failed ? 1 : 0);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) main(process.argv);
