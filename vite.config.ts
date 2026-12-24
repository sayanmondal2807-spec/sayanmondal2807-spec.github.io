import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import react from '@vitejs/plugin-react';
import type { Plugin } from 'vite';
import { defineConfig } from 'vitest/config';

/**
 * Fills in the asset list in src/service-worker.js and emits it as /sw.js, so
 * the whole site is available offline after the first visit.
 */
function serviceWorker(): Plugin {
  return {
    name: 'portfolio-service-worker',
    apply: 'build',
    generateBundle(_, bundle) {
      const assets = Object.keys(bundle)
        .filter((file) => file.startsWith('assets/'))
        .map((file) => `./${file}`);
      const source = readFileSync('src/service-worker.js', 'utf8');
      const version = createHash('sha256')
        .update(source + assets.join())
        .digest('hex')
        .slice(0, 10);

      this.emitFile({
        type: 'asset',
        fileName: 'sw.js',
        source: source
          .replace("'__VERSION__'", JSON.stringify(version))
          .replace("['__ASSETS__']", JSON.stringify(assets)),
      });
    },
  };
}

export default defineConfig({
  // Relative URLs, so the build works at a domain root or in a sub-folder.
  base: './',
  plugins: [react(), serviceWorker()],
  // The deploy workflow publishes this folder.
  build: { outDir: 'build' },
  test: { environment: 'jsdom', setupFiles: './src/test-setup.ts' },
});
