import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const BN_DIR = path.join(ROOT, 'src/locales/bn');
const EN_DIR = path.join(ROOT, 'src/locales/en');

const bnFiles = fs.readdirSync(BN_DIR).filter((f) => f.endsWith('.json')).sort();
const enFiles = fs.readdirSync(EN_DIR).filter((f) => f.endsWith('.json')).sort();
const errors = [];

for (const f of bnFiles) {
  if (!enFiles.includes(f)) errors.push(`Missing in en/: ${f}`);
}
for (const f of enFiles) {
  if (!bnFiles.includes(f)) errors.push(`Missing in bn/: ${f}`);
}

for (const f of bnFiles) {
  if (!enFiles.includes(f)) continue;
  const bnObj = JSON.parse(fs.readFileSync(path.join(BN_DIR, f), 'utf8'));
  const enObj = JSON.parse(fs.readFileSync(path.join(EN_DIR, f), 'utf8'));
  const bnKeys = Object.keys(bnObj).sort();
  const enKeys = Object.keys(enObj).sort();

  for (const k of bnKeys) {
    if (!enKeys.includes(k)) errors.push(`${f}: key "${k}" missing in en/`);
  }
  for (const k of enKeys) {
    if (!bnKeys.includes(k)) errors.push(`${f}: key "${k}" missing in bn/`);
  }
}

if (errors.length > 0) {
  console.error('LOCALES SYNC VIOLATIONS:');
  errors.forEach((e) => console.error(`  - ${e}`));
  process.exit(1);
}

console.log(`validateLocalesSync OK: ${bnFiles.length} locale namespaces 100% synced.`);
