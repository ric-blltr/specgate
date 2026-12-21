#!/usr/bin/env node
// Stop hook: at the end of a turn, lint the JS/TS files changed in git.
// Lint command: $LINT_CMD, or the first line of .claude/lint-cmd, or the project's local ESLint.
// It stays silent (exit 0) when: not a git repo, no changed file still exists, or no linter is installed.
// It blocks (exit 2) only when the linter reports real lint errors.
import { readFileSync, existsSync } from 'node:fs';
import path from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';

let data = {};
try { data = JSON.parse(readFileSync(0, 'utf8')); } catch { /* no input: carry on */ }
if (data.stop_hook_active) process.exit(0); // avoid loops

const root = path.resolve(process.env.CLAUDE_PROJECT_DIR || data.cwd || process.cwd());
const git = (args) => {
  try { return execFileSync('git', args, { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }); }
  catch { return null; }
};
if (git(['rev-parse', '--git-dir']) === null) process.exit(0);

const names = new Set();
for (const args of [['diff', '--name-only'], ['diff', '--name-only', '--cached'], ['ls-files', '--others', '--exclude-standard']]) {
  (git(args) || '').split(/\r?\n/).filter(Boolean).forEach((f) => names.add(f));
}
// only files that still exist (deleted files are in the diff but cannot be linted)
const files = [...names].filter((f) => /\.(ts|tsx|js|jsx|mjs|cjs)$/.test(f) && existsSync(path.join(root, f)));
if (!files.length) process.exit(0);

let cmd = (process.env.LINT_CMD || '').trim();
const cmdFile = path.join(root, '.claude', 'lint-cmd');
if (!cmd && existsSync(cmdFile)) cmd = readFileSync(cmdFile, 'utf8').split(/\r?\n/)[0].trim();
const custom = Boolean(cmd);
if (!cmd) {
  const bin = path.join(root, 'node_modules', '.bin', process.platform === 'win32' ? 'eslint.cmd' : 'eslint');
  if (!existsSync(bin)) process.exit(0); // ESLint not installed: nothing to check
  cmd = `"${bin}"`;
}

const quoted = files.map((f) => `"${f.replace(/"/g, '\\"')}"`).join(' ');
const r = spawnSync(`${cmd} ${quoted}`, { cwd: root, shell: true, encoding: 'utf8' });
// ESLint: 0 = clean, 1 = lint errors, 2 = configuration/fatal problem (not the code's fault).
const failed = custom ? r.status !== 0 : r.status === 1;
if (failed) {
  console.error('Lint errors in the files you touched, fix them:');
  console.error(((r.stdout || '') + (r.stderr || '')).split('\n').slice(0, 40).join('\n'));
  process.exit(2);
}
process.exit(0);
