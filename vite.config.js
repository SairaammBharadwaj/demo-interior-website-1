import { readFileSync, readdirSync } from 'node:fs';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { projects, imageUrl, imageWidths, thumbnailWidth } from './src/data/studio.js';
import { searchFiles, structuredData } from './build/search.js';
import { designs, films, filmUrl } from './src/data/media.js';
import { pages } from './build/collections.js';
import { details } from './build/details.js';

// Keep historical photo collections in place locally, outside the release.
function studioAssets() {
  return {
    name: 'studio-assets',
    apply: 'build',
    generateBundle() {
      // Keep every page, poster and gallery image on the static delivery path.
      this.emitFile({
        type: 'asset', fileName: '_routes.json',
        source: JSON.stringify({ version: 1, include: films.map(film => filmUrl(film, 'mp4')), exclude: [] }),
      });
      const files = [
        '/favicon.svg', '/favicon.png', '/favicon.ico',
        '/dream-space-interiors.jpg', '/404.html', '/details.css',
        ...readdirSync('public/assets/fonts').filter(file => /\.(ttf|txt)$/.test(file))
          .map(file => '/assets/fonts/' + file),
        ...films.flatMap(film => [filmUrl(film, 'webp'), filmUrl(film, 'mp4')]),
        ...[...projects, ...designs].flatMap(project => project.views.flatMap(view =>
          [thumbnailWidth, ...imageWidths].map(width => imageUrl(view.id, width))
        )),
      ];
      for (const path of new Set(files)) {
        this.emitFile({ type: 'asset', fileName: path.slice(1), source: readFileSync('public' + path) });
      }
    },
  };
}

// Search engines and link previews must see the same canonical URL before React starts.
function studioMetadata(mode) {
  const env = loadEnv(mode, '.', ['VITE_SITE_URL', 'CF_PAGES_URL', 'VERCEL_URL', 'VERCEL_PROJECT_PRODUCTION_URL']);
  const vercelHost = env.VERCEL_PROJECT_PRODUCTION_URL || env.VERCEL_URL;
  const site = env.VITE_SITE_URL || env.CF_PAGES_URL || (vercelHost && 'https://' + vercelHost);
  if (site && new URL(site).protocol !== 'https:') {
    throw new Error('Use the public HTTPS address for VITE_SITE_URL.');
  }
  return {
    name: 'studio-metadata',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const path = req.url.split('?')[0];
        const page = pages.find(item => item.path === path);
        if (!page) return next();
        res.setHeader('Content-Type', 'text/html; charset=utf-8');
        res.end(details(page, new URL(site || server.resolvedUrls.local[0]).origin));
      });
    },
    generateBundle() {
      if (!site) throw new Error('Set VITE_SITE_URL to the public website address before building.');
      for (const page of pages) {
        this.emitFile({ type: 'asset', fileName: page.path.slice(1) + 'index.html',
          source: details(page, new URL(site).origin) });
      }
      for (const [fileName, source] of Object.entries(searchFiles(new URL(site).origin))) {
        this.emitFile({ type: 'asset', fileName, source });
      }
    },
    transformIndexHtml(html, context) {
      const address = site || context.server?.resolvedUrls?.local[0];
      const origin = address ? new URL(address).origin : '';
      return {
        html: html.replaceAll('__STUDIO_ORIGIN__', origin).replace('<!-- studio-pages -->',
          pages.map(page => `<a href="${page.path}">${page.name}</a>`).join(' · ')),
        tags: [{
          tag: 'script',
          attrs: { type: 'application/ld+json' },
          children: JSON.stringify(structuredData(origin)).replaceAll('<', '\\u003c'),
          injectTo: 'head',
        }],
      };
    },
  };
}

export default defineConfig(({ mode }) => ({
  plugins: [react(), studioAssets(), studioMetadata(mode)],
  build: { copyPublicDir: false },
}));
