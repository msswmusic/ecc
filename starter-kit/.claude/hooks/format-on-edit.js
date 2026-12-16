#!/usr/bin/env node
/**
 * PostToolUse hook: formats the edited file with the project's local Prettier.
 * Does nothing if Prettier is not installed. Always exits 0.
 */
'use strict';

const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const FORMATTABLE = new Set([
  '.js', '.cjs', '.mjs', '.jsx', '.ts', '.tsx',
  '.json', '.css', '.scss', '.md', '.html', '.yml', '.yaml',
]);

function readStdin() {
  try {
    return fs.readFileSync(0, 'utf8');
  } catch {
    return '';
  }
}

function main() {
  let input;
  try {
    input = JSON.parse(readStdin() || '{}');
  } catch {
    return;
  }

  const filePath = input && input.tool_input && input.tool_input.file_path;
  if (typeof filePath !== 'string' || !FORMATTABLE.has(path.extname(filePath))) return;

  const projectDir = process.env.CLAUDE_PROJECT_DIR || process.cwd();
  const resolved = path.resolve(projectDir, filePath);
  if (!resolved.startsWith(path.resolve(projectDir) + path.sep)) return;
  if (!fs.existsSync(resolved)) return;

  const bin = process.platform === 'win32' ? 'prettier.cmd' : 'prettier';
  const prettier = path.join(projectDir, 'node_modules', '.bin', bin);
  if (!fs.existsSync(prettier)) return;

  try {
    execFileSync(prettier, ['--write', '--log-level', 'warn', resolved], {
      cwd: projectDir,
      stdio: ['ignore', 'ignore', 'pipe'],
      timeout: 20000,
      shell: process.platform === 'win32',
    });
  } catch (err) {
    process.stderr.write(`[FormatOnEdit] ${err.message.split('\n')[0]}\n`);
  }
}

try {
  main();
} catch (err) {
  process.stderr.write(`[FormatOnEdit] ${err.message}\n`);
}
process.exit(0);
