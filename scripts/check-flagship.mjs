#!/usr/bin/env node
/**
 * Validates that both profile READMEs give the same six projects the same
 * placement. An optional repository inventory checks for:
 *
 *   - at least one GitHub Actions workflow
 *   - at least one test file
 *   - SECURITY.md, CONTRIBUTING.md and CODE_OF_CONDUCT.md
 *   - an llms.txt file
 *
 * File presence is maintenance evidence, not proof that tests pass.
 *
 * Usage:
 *   node scripts/check-flagship.mjs                      # local profile structure
 *   node scripts/check-flagship.mjs --live               # GitHub repository trees
 *   node scripts/check-flagship.mjs --checkout-root PATH # repository trees at origin/main
 * Exits non-zero with a list of problems when anything is wrong.
 *
 * The GitHub API is rate-limited for anonymous requests. Set GITHUB_TOKEN to
 * raise the limit; without it the script still works, just less comfortably.
 */
import { readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const OWNER = 'HankGuo';
const BRANCH = 'main';

const FILES = [
  ['README.md', 'Selected Work', 'More Repositories'],
  ['README.zh-CN.md', '代表项目', '更多仓库'],
];
const FLAGSHIP = [
  'handoffproof', 'agent-matrix', 'open-meetup',
  'closing-guard', 'FieldSpark-Agent', 'chempair-agent',
];

const INVENTORY = [...FLAGSHIP, 'video-studio'];

const GOVERNANCE = ['SECURITY.md', 'CONTRIBUTING.md', 'CODE_OF_CONDUCT.md'];

const problems = [];
const args = process.argv.slice(2);
const live = args.length === 1 && args[0] === '--live';
const checkoutRoot = args.length === 2 && args[0] === '--checkout-root' ? resolve(args[1]) : null;
if (args.length && !live && !checkoutRoot) {
  console.error('Use --live or --checkout-root PATH, or run with no options for local profile checks.');
  process.exit(2);
}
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
  if (checkoutRoot) {
    try {
      const output = execFileSync('git', ['ls-tree', '-r', '--name-only', '-z', `origin/${BRANCH}`], {
        cwd: resolve(checkoutRoot, repo),
        encoding: 'utf8',
      });
      return output.split('\0').filter(Boolean);
    } catch (error) {
      problems.push(`${repo}: could not read origin/${BRANCH} from the local checkout (${error.message})`);
      return null;
    }
  }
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
  /(^|\/)test_[^/]*\.m?js$/,
  /(^|\/)[^/]*_test\.go$/,
  /(^|\/)[^/]*\.test\.[jt]sx?$/,
  /(^|\/)[^/]*\.spec\.[jt]sx?$/,
  /(^|\/)test\/[^/]+\.js$/,
  /(^|\/)tests?\/[^/]+\.[jt]sx?$/,
  /(^|\/)src\/test\/.*Test\.kt$/,
  /(^|\/)src\/androidTest\/.*Test\.kt$/,
];

const isTestFile = (p) => TEST_PATTERNS.some((re) => re.test(p));

const trees = new Map();
if (live || checkoutRoot) {
  for (const repo of INVENTORY) {
    const files = await listFiles(repo);
    if (!files) continue;
    trees.set(repo, new Set(files));

    const hasWorkflow = files.some((p) => /^\.github\/workflows\/.+\.ya?ml$/.test(p));
    if (!hasWorkflow) problems.push(`${repo}: no GitHub Actions workflow found`);

    if (!files.some(isTestFile)) problems.push(`${repo}: no test file found`);

    for (const doc of GOVERNANCE) {
      if (!files.includes(doc)) problems.push(`${repo}: missing ${doc}`);
    }

    if (!files.includes('llms.txt')) problems.push(`${repo}: missing llms.txt`);
  }
}

for (const [file, heading, nextHeading] of FILES) {
  const text = readFileSync(resolve(ROOT, file), 'utf8');
  for (const [, repo, kind, ref, path = ''] of text.matchAll(
    /https:\/\/github\.com\/HankGuo\/([\w.-]+)\/(blob|tree)\/([\w.-]+)(?:\/([^\s)#]+))?/g,
  )) {
    if (ref !== BRANCH) {
      problems.push(`${file}: ${repo} uses ${ref}; profile links must use ${BRANCH}`);
      continue;
    }
    const files = trees.get(repo);
    if (files && path) {
      const exists = kind === 'blob' ? files.has(path) : [...files].some((f) => f.startsWith(path + '/'));
      if (!exists) problems.push(`${file}: ${repo}/${path} not found on ${BRANCH}`);
    }
  }
  const first = text.indexOf(`\n## ${heading}\n`);
  const last = text.indexOf(`\n## ${nextHeading}\n`);
  if (first < 0 || last <= first) {
    problems.push(`${file}: selected-work section is missing or out of order`);
    continue;
  }
  const section = text.slice(first, last);
  const names = [...section.matchAll(new RegExp(`\\]\\(https://github\\.com/${OWNER}/([A-Za-z0-9._-]+)\\)`, 'g'))];
  const presented = names.map((match) => match[1]);
  if (JSON.stringify(presented) !== JSON.stringify(FLAGSHIP)) {
    problems.push(`${file}: flagship order differs (found: ${presented.join(', ')})`);
  }
}

if (problems.length) {
  console.error('Flagship check failed:\n');
  for (const p of problems) console.error(`  - ${p}`);
  process.exit(1);
}

const mode = live ? 'GitHub file inventory' : checkoutRoot ? 'local file inventory' : 'profile structure';
console.log(`Flagship check passed: ${FLAGSHIP.length} projects (${mode})`);
