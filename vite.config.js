import fs from 'node:fs';
import path from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

function copyPwaFilesPlugin() {
  return {
    name: 'copy-pwa-files',
    closeBundle() {
      const root = process.cwd();
      const dist = path.join(root, 'dist');
      for (const file of ['manifest.json', 'service-worker.js']) {
        const src = path.join(root, file);
        if (fs.existsSync(src)) fs.copyFileSync(src, path.join(dist, file));
      }
      const htmlPath = path.join(dist, 'index.html');
      if (fs.existsSync(htmlPath)) {
        const html = fs.readFileSync(htmlPath, 'utf8')
          .replace(/href="\.\/assets\/manifest-[^"]+\.json"/g, 'href="./manifest.json"');
        fs.writeFileSync(htmlPath, html, 'utf8');
      }
    }
  };
}

export default defineConfig({
  base: './',
  plugins: [react(), copyPwaFilesPlugin()],
  server: { host: true, port: 5173 },
  preview: { host: true, port: 4173 },
  build: {
    outDir: 'dist',
    sourcemap: false,
    rollupOptions: {
      output: { manualChunks: { react: ['react', 'react-dom'] } }
    }
  }
});
