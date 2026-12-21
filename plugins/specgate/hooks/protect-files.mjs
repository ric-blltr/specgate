#!/usr/bin/env node
// PreToolUse hook: blocks edits to protected files (exit 2 = block, message goes to Claude).
// Patterns live in .claude/protected-files.txt, one per line (defaults if the file is missing).
//   - no "/" in the pattern  -> matched against the file NAME, in any folder:   .env.*   schema.sql
//   - "/" in the pattern     -> matched against the PATH relative to the project: src/types/database.ts
//   - "*" = anything except "/", "**" = anything including "/"
// If the hook cannot understand its input it exits 1 (a visible, non-blocking error):
// it never fails silently.
import { readFileSync, existsSync } from 'node:fs';
import path from 'node:path';

let data;
try {
  data = JSON.parse(readFileSync(0, 'utf8'));
} catch (e) {
  console.error('specgate protect-files: could not read hook input; protection NOT applied: ' + e.message);
  process.exit(1);
}

const input = data.tool_input || {};
const target = input.file_path || input.notebook_path || '';
if (!target) process.exit(0);

const root = path.resolve(process.env.CLAUDE_PROJECT_DIR || data.cwd || process.cwd());
const abs = path.resolve(root, target.replace(/\\/g, '/'));
const rel = path.relative(root, abs).split(path.sep).join('/');
const name = path.basename(abs);
const outside = rel === '..' || rel.startsWith('../') || path.isAbsolute(rel);
const shown = outside ? abs : rel; // a file outside the project: show its real path, not ../../..

const listFile = path.join(root, '.claude', 'protected-files.txt');
let patterns = ['.env', '.env.*', 'schema.sql'];
if (existsSync(listFile)) {
  patterns = readFileSync(listFile, 'utf8')
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith('#'));
}

const toRegExp = (glob) => {
  let re = '';
  for (let i = 0; i < glob.length; i++) {
    const c = glob[i];
    if (c === '*') {
      if (glob[i + 1] === '*') { re += '.*'; i++; } else re += '[^/]*';
    } else if (c === '?') re += '[^/]';
    else re += c.replace(/[.+^${}()|[\]\\]/g, '\\$&');
  }
  return new RegExp('^' + re + '$', process.platform === 'win32' ? 'i' : '');
};

for (const raw of patterns) {
  const p = raw.replace(/\\/g, '/').replace(/^\.\//, '');
  const hit = p.includes('/') ? !outside && toRegExp(p).test(rel) : toRegExp(p).test(name);
  if (hit) {
    console.error(
      `Protected file (${shown}): do not edit it. Ask the human and describe the change in docs/runbooks.md.`
    );
    process.exit(2);
  }
}
process.exit(0);
