import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const ALLOWED_ROOT_CODE = new Set(['vite.config.js', 'service-worker.js']);
const REQUIRED_DIRS = [
  'src/app', 'src/core', 'src/locales/bn', 'src/locales/en', 'src/styles', 'src/shared',
  'src/modules/dashboard', 'src/modules/theory-100', 'src/modules/goals-engine',
  'src/modules/accounts', 'src/modules/personal', 'src/modules/projects',
  'src/modules/family-friends', 'src/modules/categories', 'src/modules/recurring',
  'src/modules/analytics', 'src/modules/notifications', 'src/modules/audit-log',
  'src/modules/settings', 'src/modules/toggles', 'src/modules/modes', 'scripts'
];

const errors = [];

for (const rel of REQUIRED_DIRS) {
  if (!fs.existsSync(path.join(ROOT, rel))) {
    errors.push(`Missing required directory: ${rel}`);
  }
}

for (const entry of fs.readdirSync(ROOT, { withFileTypes: true })) {
  if (!entry.isFile()) continue;
  const ext = path.extname(entry.name);
  if (['.js', '.jsx', '.ts', '.tsx', '.css', '.scss'].includes(ext) && !ALLOWED_ROOT_CODE.has(entry.name)) {
    errors.push(`Disallowed source file in root: ${entry.name}`);
  }
}

function checkImports(dir, forbiddenRegex) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      checkImports(full, forbiddenRegex);
    } else if (/\.(js|jsx)$/.test(entry.name)) {
      const content = fs.readFileSync(full, 'utf8');
      if (forbiddenRegex.test(content)) {
        errors.push(`Forbidden upward import in ${path.relative(ROOT, full)}`);
      }
    }
  }
}

checkImports(path.join(ROOT, 'src/core'), /from\s+['"][^'"]*\/(shared|modules|app)\//);
checkImports(path.join(ROOT, 'src/shared'), /from\s+['"][^'"]*\/(modules|app)\//);

if (errors.length > 0) {
  console.error('FOLDER STRUCTURE VIOLATIONS:');
  errors.forEach((e) => console.error(`  - ${e}`));
  process.exit(1);
}

console.log('verifyFolderStructure OK: organic structure & unidirectional imports verified.');
