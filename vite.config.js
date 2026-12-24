import { readFileSync, readdirSync } from 'node:fs';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { projects, imageUrl, imageWidths, thumbnailWidth } from './src/data/studio.js';

// Keep historical photo collections in place locally, outside the release.
function studioAssets() {
  return {
    name: 'studio-assets',
    apply: 'build',
    generateBundle() {
      const files = [
        '/favicon.svg', '/dream-space-interiors.jpg',
        ...readdirSync('public/assets/fonts').filter(file => /\.(ttf|txt)$/.test(file))
          .map(file => '/assets/fonts/' + file),
        ...projects.flatMap(project => project.views.flatMap(view =>
          [thumbnailWidth, ...imageWidths].map(width => imageUrl(view.id, width))
        )),
      ];
      for (const path of new Set(files)) {
        this.emitFile({ type: 'asset', fileName: path.slice(1), source: readFileSync('public' + path) });
      }
    },
  };
}

// Link crawlers read the static HTML before React starts.
function sharePreview(mode) {
  const env = loadEnv(mode, '.', ['VITE_SITE_URL', 'CF_PAGES_URL', 'VERCEL_URL', 'VERCEL_PROJECT_PRODUCTION_URL']);
  const vercelHost = env.VERCEL_PROJECT_PRODUCTION_URL || env.VERCEL_URL;
  const site = env.VITE_SITE_URL || env.CF_PAGES_URL || (vercelHost && 'https://' + vercelHost);
  if (site && new URL(site).protocol !== 'https:') {
    throw new Error('Use the public HTTPS address for VITE_SITE_URL.');
  }
  return {
    name: 'studio-share-preview',
    transformIndexHtml(html, context) {
      const address = site || context.server?.resolvedUrls?.local[0];
      return html.replaceAll('__STUDIO_ORIGIN__', address ? new URL(address).origin : '');
    },
  };
}

export default defineConfig(({ mode }) => ({
  plugins: [react(), studioAssets(), sharePreview(mode)],
  build: { copyPublicDir: false },
}));
