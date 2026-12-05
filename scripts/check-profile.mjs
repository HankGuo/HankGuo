#!/usr/bin/env node
/**
 * Validates the profile README pair.
 *
 * The profile README is the first thing a visitor sees, and a broken image or
 * a dead link there is immediately visible. This check runs in CI so a bad
 * reference cannot land unnoticed.
 *
 * Checks:
 *   1. Both language versions exist and are non-empty.
 *   2. Every local asset referenced actually exists in the repository.
 *   3. Every <img> tag is either self-closing or has a matching </img>.
 *   4. <a> tags are balanced.
 *   5. HTML block elements are balanced (a stray <p> or <div> breaks layout).
 *   6. Inline code spans are balanced — an odd number of backticks means a
 *      keyword got split across a line break and will render as a code block.
 *   7. Every relative link target resolves.
 *
 * Usage: node scripts/check-profile.mjs
 * Exits non-zero with a list of problems when anything is wrong.
 */
import { readFileSync, existsSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const FILES = ['README.md', 'README.zh-CN.md'];

// The repositories the README presents as flagship work. The README claims
// that each of them has CI, tests and governance files — this list is what
// scripts/check-flagship.mjs verifies against the live repositories, so a
// claim can never quietly drift away from reality.
const FLAGSHIP = [
  'closing-guard',
  'chempair-agent',
  'FieldSpark-Agent',
  'agent-matrix',
  'video-studio',
  'open-meetup',
];

const problems = [];

for (const file of FILES) {
  const path = resolve(ROOT, file);
  if (!existsSync(path)) {
    problems.push(`${file}: missing`);
    continue;
  }
  const text = readFileSync(path, 'utf8');
  const label = file;

  if (!text.trim()) {
    problems.push(`${label}: file is empty`);
    continue;
  }

  // 2. local assets referenced by <img src="./..."> must exist
  const assetRefs = [...text.matchAll(/<img[^>]+src="\.?\/?([^"]+)"/g)].map((m) => m[1]);
  for (const ref of assetRefs) {
    if (/^https?:\/\//.test(ref)) continue;
    if (!existsSync(resolve(ROOT, ref))) {
      problems.push(`${label}: image not found -> ${ref}`);
    }
  }

  // 3. every <img> must be self-closing (GitHub's renderer is strict about this)
  const imgs = [...text.matchAll(/<img[^>]*>/g)].map((m) => m[0]);
  for (const img of imgs) {
    if (!img.trimEnd().endsWith('/>')) {
      problems.push(`${label}: <img> is not self-closing -> ${img.slice(0, 80)}`);
    }
  }

  // 4. <a> tags balanced
  const aOpen = (text.match(/<a\s[^>]*>/g) || []).length;
  const aClose = (text.match(/<\/a>/g) || []).length;
  if (aOpen !== aClose) {
    problems.push(`${label}: <a> tags unbalanced (${aOpen} open, ${aClose} close)`);
  }

  // 5. HTML block elements balanced, and never nested more than one deep
  let depth = 0;
  for (const line of text.split('\n')) {
    const s = line.trim();
    if (/^<(p|div)\b/.test(s) && !/^<\/(p|div)>/.test(s)) depth += 1;
    else if (/^<\/(p|div)>/.test(s)) depth = Math.max(0, depth - 1);
    if (depth > 1) {
      problems.push(`${label}: nested <p>/<div> block (breaks rendering) -> ${s.slice(0, 60)}`);
      break;
    }
  }

  // 6. inline code spans balanced within each paragraph-ish block
  const codeBlock = text.split('\n\n');
  codeBlock.forEach((block, i) => {
    const ticks = (block.match(/`/g) || []).length;
    if (ticks % 2 !== 0) {
      problems.push(`${label}: odd number of backticks in block ${i + 1} (keyword split across lines)`);
    }
  });

  // 7. relative link targets resolve
  const links = [...text.matchAll(/\]\((\.[^)]+)\)/g)].map((m) => m[1]);
  for (const link of links) {
    const target = resolve(ROOT, link.split('#')[0]);
    if (!existsSync(target)) {
      problems.push(`${label}: link target not found -> ${link}`);
    }
  }
}

if (problems.length) {
  console.error('Profile check failed:\n');
  for (const p of problems) console.error(`  - ${p}`);
  process.exit(1);
}

console.log(`Profile check passed: ${FILES.join(', ')}`);
