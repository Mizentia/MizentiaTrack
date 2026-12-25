import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const MAX_LINES = 100;
const CHECK_EXTS = new Set(['.js', '.jsx', '.ts', '.tsx', '.css', '.scss', '.html', '.json']);
const IGNORE_DIRS = new Set(['node_modules', 'dist', '.git']);
const EXEMPT_FILES = new Set(['PROJECT_BLUEPRINT.md', 'package-lock.json']);

function walk(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (IGNORE_DIRS.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(full, out);
    } else if (!EXEMPT_FILES.has(entry.name) && CHECK_EXTS.has(path.extname(entry.name))) {
      out.push(full);
    }
  }
  return out;
}

const files = walk(ROOT);
const violations = [];

for (const file of files) {
  const raw = fs.readFileSync(file, 'utf8');
  const lines = raw === '' ? 0 : raw.replace(/\r\n/g, '\n').replace(/\n$/, '').split('\n').length;
  if (lines > MAX_LINES) {
    violations.push({ file: path.relative(ROOT, file), lines });
  }
}

if (violations.length > 0) {
  console.error(`LINE LIMIT VIOLATIONS (> ${MAX_LINES} lines):`);
  violations.forEach((v) => console.error(`  - ${v.file}: ${v.lines} lines`));
  process.exit(1);
}

console.log(`checkLineLimit OK: ${files.length} files checked, 0 violations (max ${MAX_LINES} lines).`);
