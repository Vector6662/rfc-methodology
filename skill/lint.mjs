#!/usr/bin/env node
// Zero-dependency structural linter for RFCs following the rfc-methodology schema.
// Usage: node lint.mjs <rfc.md> [more.md ...]
// Exit 1 if any file has ERRORs; WARNs do not fail.
import { readFileSync } from 'node:fs';

const STATUS = ['Draft', 'Accepted', 'Implemented', 'Verified', 'Superseded'];
const SECTIONS = [
  { n: 1, name: '背景与动机' },
  { n: 2, name: '决策' },
  { n: 3, name: '边界与非目标' },
  { n: 4, name: '事实' },
  { n: 5, name: '实现状态' },
  { n: 6, name: '未决问题' },
];

function lintFile(path) {
  const errors = [];
  const warnings = [];
  let text;
  try {
    text = readFileSync(path, 'utf8');
  } catch {
    return { path, errors: ['无法读取文件'], warnings: [] };
  }
  const lines = text.split(/\r?\n/);

  if (!lines.some((l) => /^#\s+\S/.test(l))) errors.push('缺少一级标题 "# <标题>"');

  const statusLine = lines.find((l) => /^\|\s*状态\s*\|/.test(l));
  if (!statusLine) errors.push('缺少元数据行 "| 状态 | … |"');
  else if (!STATUS.some((s) => statusLine.includes(s))) {
    errors.push(`状态必须是 ${STATUS.join(' / ')} 之一`);
  }
  if (!lines.some((l) => /^\|\s*最后更新\s*\|/.test(l))) {
    warnings.push('缺少元数据行 "| 最后更新 | YYYY-MM-DD |"');
  }

  const positions = SECTIONS.map((s) => ({
    ...s,
    idx: lines.findIndex((l) => new RegExp(`^##\\s*${s.n}\\.\\s`).test(l)),
  }));
  for (const s of positions) {
    if (s.idx === -1) errors.push(`缺少第 ${s.n} 节(${s.name})`);
  }
  const present = positions.filter((s) => s.idx !== -1);
  for (let i = 1; i < present.length; i++) {
    if (present[i].idx < present[i - 1].idx) {
      errors.push(`章节顺序错误:第 ${present[i].n} 节出现在第 ${present[i - 1].n} 节之前`);
      break;
    }
  }

  const sectionBody = (n) => {
    const start = positions.find((s) => s.n === n)?.idx ?? -1;
    if (start === -1) return null;
    const next = positions
      .map((s) => s.idx)
      .filter((i) => i > start)
      .sort((a, b) => a - b)[0] ?? lines.length;
    return lines.slice(start + 1, next);
  };

  const blocks = (body, re) => {
    const heads = body
      .map((l, i) => ({ l, i }))
      .filter((x) => re.test(x.l));
    return heads.map((h, k) => ({
      label: body[h.i].trim(),
      text: body.slice(h.i, k + 1 < heads.length ? heads[k + 1].i : body.length).join('\n'),
    }));
  };

  const b2 = sectionBody(2);
  if (b2) {
    const decisions = blocks(b2, /^###\s+Decision\s+/i);
    if (decisions.length === 0) errors.push('第 2 节至少需要一个 "### Decision N: …"');
    for (const d of decisions) {
      if (!/\*\*依据\*\*/.test(d.text)) errors.push(`"${d.label}" 缺少 **依据**`);
      if (!/\*\*否决备选\*\*/.test(d.text)) warnings.push(`"${d.label}" 建议写 **否决备选**(无则写"无")`);
    }
  }

  const b5 = sectionBody(5);
  if (b5) {
    if (!b5.some((l) => /^整体\s*[:：]/.test(l.trim()))) {
      warnings.push('第 5 节建议有 "整体:<状态>" 行');
    }
    const phases = blocks(b5, /^###\s+Phase\s+/i);
    if (phases.length === 0) errors.push('第 5 节至少需要一个 "### Phase N: …"');
    for (const p of phases) {
      const stMatch = p.text.match(/状态\s*[:：]\s*(.+)/);
      if (!stMatch) errors.push(`"${p.label}" 缺少 "状态:"`);
      else if (!STATUS.some((s) => stMatch[1].includes(s))) {
        errors.push(`"${p.label}" 的状态必须是 ${STATUS.join(' / ')} 之一`);
      }
      if (!/验证\s*[:：]/.test(p.text)) errors.push(`"${p.label}" 缺少 "验证:"`);
      if (/\*\*依据\*\*|否决备选|副作用/.test(p.text)) {
        warnings.push(`"${p.label}" 疑似重述决策内容;phase 只写如何实现与验证`);
      }
    }
  }

  if (lines.length > 250) {
    warnings.push(`文档 ${lines.length} 行,超过 250 行预算,检查是否混入了过程 / 重复`);
  }

  return { path, errors, warnings };
}

const files = process.argv.slice(2);
if (files.length === 0) {
  console.error('用法: node lint.mjs <rfc.md> [更多.md ...]');
  process.exit(2);
}
let failed = false;
for (const f of files) {
  const { path, errors, warnings } = lintFile(f);
  if (errors.length) failed = true;
  const mark = errors.length ? '✗' : warnings.length ? '⚠' : '✓';
  console.log(`${mark} ${path}`);
  for (const e of errors) console.log(`  ERROR: ${e}`);
  for (const w of warnings) console.log(`  WARN:  ${w}`);
}
process.exit(failed ? 1 : 0);
