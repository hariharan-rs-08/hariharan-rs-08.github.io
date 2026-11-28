import { copyFileSync } from 'node:fs';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ command }) => ({
  // Project site lives at /my-portfolio/. The dev server stays at /.
  base: command === 'build' ? '/my-portfolio/' : '/',
  plugins: [
    react(),
    {
      name: 'github-pages-spa',
      closeBundle() {
        // GitHub Pages has no SPA fallback, so a refresh of /resume still loads the app.
        copyFileSync('dist/index.html', 'dist/404.html');
      },
    },
  ],
}));
