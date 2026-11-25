#!/usr/bin/env node
// Installs the rfc skill into the skill directories of the major agent CLIs by
// copying (not symlinking). Re-run after changing the skill to update copies.
// Usage: node install.mjs [--dry-run]
import { cpSync, mkdirSync } from 'node:fs';
import { homedir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const SKILL_SRC = join(dirname(dirname(fileURLToPath(import.meta.url))), 'skill');
const NAME = 'rfc';

const targets = [
  { tool: 'Claude Code', dir: join(homedir(), '.claude', 'skills', NAME) },
  { tool: 'OpenCode', dir: join(homedir(), '.config', 'opencode', 'skills', NAME) },
  { tool: 'Codex', dir: join(homedir(), '.agents', 'skills', NAME) },
];

const dryRun = process.argv.includes('--dry-run');
for (const t of targets) {
  if (dryRun) { console.log(`[dry-run] copy skill/ -> ${t.dir}  (${t.tool})`); continue; }
  mkdirSync(t.dir, { recursive: true });
  cpSync(SKILL_SRC, t.dir, { recursive: true });
  console.log(`installed ${t.tool}: ${t.dir}`);
}
