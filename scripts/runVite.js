import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';

const realRoot = fs.realpathSync(process.cwd());
const viteBin = path.join(realRoot, 'node_modules', 'vite', 'bin', 'vite.js');
const args = process.argv.slice(2);

const child = spawn(process.execPath, [viteBin, ...args], {
  cwd: realRoot,
  stdio: 'inherit'
});

child.on('exit', (code) => process.exit(code ?? 0));
