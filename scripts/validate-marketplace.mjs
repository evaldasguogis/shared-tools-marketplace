#!/usr/bin/env node
// Validates the marketplace is well-formed. No dependencies — run anywhere with:
//   node scripts/validate-marketplace.mjs
import { readFileSync, existsSync, statSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const errors = [];
const fail = (m) => errors.push(m);
const rel = (p) => p.slice(root.length + 1).replaceAll('\\', '/');

function readJson(relPath) {
  const p = join(root, relPath);
  if (!existsSync(p)) { fail(`missing file: ${relPath}`); return null; }
  try { return JSON.parse(readFileSync(p, 'utf8')); }
  catch (e) { fail(`invalid JSON in ${relPath}: ${e.message}`); return null; }
}

// 1. Every *.json in the repo must parse.
function walkJson(dir) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    if (e.name === '.git' || e.name === 'node_modules') continue;
    const full = join(dir, e.name);
    if (e.isDirectory()) walkJson(full);
    else if (e.name.endsWith('.json')) {
      try { JSON.parse(readFileSync(full, 'utf8')); }
      catch (e2) { fail(`invalid JSON in ${rel(full)}: ${e2.message}`); }
    }
  }
}
walkJson(root);

// 2. marketplace.json structure + every plugin source resolves to a real manifest.
const mkt = readJson('.claude-plugin/marketplace.json');
if (mkt) {
  if (typeof mkt.name !== 'string') fail('marketplace.json: "name" must be a string');
  if (!mkt.owner || typeof mkt.owner.name !== 'string') fail('marketplace.json: "owner.name" must be a string');
  if (!Array.isArray(mkt.plugins) || mkt.plugins.length === 0) {
    fail('marketplace.json: "plugins" must be a non-empty array');
  } else {
    for (const p of mkt.plugins) {
      if (typeof p.name !== 'string') { fail('marketplace.json: a plugin entry is missing a string "name"'); continue; }
      if (typeof p.source !== 'string' || !p.source.startsWith('./')) {
        fail(`plugin "${p.name}": "source" must be a string starting with "./"`); continue;
      }
      const pdir = join(root, p.source);
      if (!existsSync(pdir) || !statSync(pdir).isDirectory()) {
        fail(`plugin "${p.name}": source directory not found: ${p.source}`); continue;
      }
      const manifest = readJson(join(p.source, '.claude-plugin', 'plugin.json'));
      if (manifest && typeof manifest.name !== 'string') {
        fail(`${p.source}/.claude-plugin/plugin.json: "name" must be a string`);
      }
    }
  }
}

// 3. Every SKILL.md has frontmatter with a non-empty description.
function findSkills(dir) {
  const out = [];
  if (!existsSync(dir)) return out;
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, e.name);
    if (e.isDirectory()) out.push(...findSkills(full));
    else if (e.name === 'SKILL.md') out.push(full);
  }
  return out;
}
for (const skill of findSkills(join(root, 'plugins'))) {
  const m = readFileSync(skill, 'utf8').match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!m) { fail(`${rel(skill)}: missing YAML frontmatter`); continue; }
  if (!/^description:\s*\S/m.test(m[1])) fail(`${rel(skill)}: frontmatter needs a non-empty "description"`);
}

if (errors.length) {
  console.error(`✗ marketplace validation failed (${errors.length}):`);
  for (const e of errors) console.error('  - ' + e);
  process.exit(1);
}
console.log('✓ marketplace validation passed');
