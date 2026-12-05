#!/usr/bin/env node
/**
 * Verifies the README's flagship claims against the live repositories.
 *
 * The profile README states that each flagship project "has CI, tests and
 * governance files". That is a claim about six OTHER repositories, so nothing
 * in this repository can enforce it — until now. This script asks the GitHub
 * API whether each flagship really has:
 *
 *   - at least one GitHub Actions workflow
 *   - at least one test file
 *   - SECURITY.md, CONTRIBUTING.md and CODE_OF_CONDUCT.md
 *   - a reachable llms.txt (the README also promises one per flagship)
 *
 * It also checks that both README versions actually present the same set of
 * flagship projects, so the English and Chinese versions cannot drift apart.
 *
 * Usage: node scripts/check-flagship.mjs
 * Exits non-zero with a list of problems when anything is wrong.
 *
 * The GitHub API is rate-limited for anonymous requests. Set GITHUB_TOKEN to
 * raise the limit; without it the script still works, just less comfortably.
 */
import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const OWNER = 'HankGuo';
const BRANCH = 'main';

const FILES = ['README.md', 'README.zh-CN.md'];

const FLAGSHIP = [
  'closing-guard',
  'chempair-agent',
  'FieldSpark-Agent',
  'agent-matrix',
  'video-studio',
  'open-meetup',
];

const GOVERNANCE = ['SECURITY.md', 'CONTRIBUTING.md', 'CODE_OF_CONDUCT.md'];

const problems = [];
const headers = {
  Accept: 'application/vnd.github+json',
  'X-GitHub-Api-Version': '2022-11-28',
  'User-Agent': 'hankguo-profile-check',
};
if (process.env.GITHUB_TOKEN) {
  headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
}

async function api(path) {
  const res = await fetch(`https://api.github.com${path}`, { headers });
  if (res.status === 404) return null;
  if (!res.ok) {
    problems.push(`GitHub API ${res.status} for ${path}`);
    return null;
  }
  return res.json();
}

async function listFiles(repo) {
  const tree = await api(`/repos/${OWNER}/${repo}/git/trees/${BRANCH}?recursive=1`);
  if (!tree) {
    problems.push(`${repo}: could not read the file tree`);
    return null;
  }
  return tree.tree.filter((n) => n.type === 'blob').map((n) => n.path);
}

// A file counts as a test when it is recognisably a test file by name, in
// any of the layouts these projects use:
//   core/eval/test_rules_unit.py   (python, not under a tests/ directory)
//   api_test.go / auth_test.go      (go)
//   test/tasks.test.js              (js)
//   server/test/room-manager.test.js
//   app/src/test/java/...Test.kt    (android)
const TEST_PATTERNS = [
  /(^|\/)test_[^/]*\.py$/,
  /(^|\/)[^/]*_test\.go$/,
  /(^|\/)[^/]*\.test\.[jt]sx?$/,
  /(^|\/)[^/]*\.spec\.[jt]sx?$/,
  /(^|\/)test\/[^/]+\.js$/,
  /(^|\/)tests?\/[^/]+\.[jt]sx?$/,
  /(^|\/)src\/test\/.*Test\.kt$/,
  /(^|\/)src\/androidTest\/.*Test\.kt$/,
];

const isTestFile = (p) => TEST_PATTERNS.some((re) => re.test(p));

for (const repo of FLAGSHIP) {
  const files = await listFiles(repo);
  if (!files) continue;

  const hasWorkflow = files.some((p) => p.startsWith('.github/workflows/') && p.endsWith('.yml'));
  if (!hasWorkflow) problems.push(`${repo}: no GitHub Actions workflow, but the README claims CI`);

  if (!files.some(isTestFile)) {
    problems.push(`${repo}: no test file found, but the README claims tests`);
  }

  for (const doc of GOVERNANCE) {
    if (!files.includes(doc)) {
      problems.push(`${repo}: missing ${doc}, but the README claims governance files`);
    }
  }

  if (!files.includes('llms.txt')) {
    problems.push(`${repo}: missing llms.txt, but the README promises one per flagship`);
  }
}

// Both README versions must present the same flagship set.
for (const file of FILES) {
  const text = readFileSync(resolve(ROOT, file), 'utf8');
  for (const repo of FLAGSHIP) {
    if (!text.includes(`github.com/${OWNER}/${repo}`)) {
      problems.push(`${file}: flagship ${repo} is not presented`);
    }
  }
  // The flagship section must not exceed the six projects GitHub can pin.
  const section = text.split(/##\s+(?:More Repositories|更多仓库)/)[0];
  const presented = [...section.matchAll(new RegExp(`github\\.com/${OWNER}/([A-Za-z0-9._-]+)`, 'g'))].map(
    (m) => m[1],
  );
  const unique = [...new Set(presented)];
  if (unique.length > 6) {
    problems.push(`${file}: the flagship section presents ${unique.length} projects, GitHub pins at most 6`);
  }
  for (const repo of unique) {
    if (!FLAGSHIP.includes(repo)) {
      problems.push(`${file}: ${repo} is presented as flagship but is not on the checked list`);
    }
  }
}

if (problems.length) {
  console.error('Flagship check failed:\n');
  for (const p of problems) console.error(`  - ${p}`);
  process.exit(1);
}

console.log(`Flagship check passed: ${FLAGSHIP.length} projects verified (${FILES.join(', ')})`);
