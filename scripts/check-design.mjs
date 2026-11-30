#!/usr/bin/env node
/**
 * Design guardrails for src/ (see "Design system" in CLAUDE.md).
 *
 * 1. Colors come from tokens: no arbitrary hex color classes like text-[#18181b].
 * 2. UI copy has no em or en dashes (.ts and .tsx). Policy data in
 *    src/data/policies.json is out of scope.
 *
 * Checks git-tracked files only, so local scratch files never fail CI.
 * Usage: node scripts/check-design.mjs. Exit 1 with file:line on failure.
 */

import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';

const rules = [
  {
    message: 'arbitrary hex color class; use a token from globals.css',
    pattern: /\[#/,
    applies: () => true,
  },
  {
    message: 'em or en dash in UI code; use a hyphen, comma, or period',
    pattern: /[–—]/,
    applies: (file) => /\.tsx?$/.test(file),
  },
];

const files = execFileSync('git', ['ls-files', 'src'], { encoding: 'utf8' })
  .split('\n')
  .filter((file) => file && existsSync(file) && !file.endsWith('policies.json'))
  .filter((file) => /\.(tsx?|css|mjs)$/.test(file));

const failures = [];
for (const file of files) {
  const lines = readFileSync(file, 'utf8').split('\n');
  lines.forEach((line, index) => {
    for (const rule of rules) {
      if (rule.applies(file) && rule.pattern.test(line)) {
        failures.push(`${file}:${index + 1}: ${rule.message}\n    ${line.trim()}`);
      }
    }
  });
}

if (failures.length > 0) {
  console.error(`check-design: ${failures.length} problem(s)\n`);
  console.error(failures.join('\n'));
  process.exit(1);
}

console.log(`check-design: ${files.length} files clean`);
