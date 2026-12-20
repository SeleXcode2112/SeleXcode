import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

/**
 * Injects preload/prefetch hints for the hero banner and about portrait directly
 * into dist/index.html so browsers start fetching them before JS finishes executing.
 */
function preloadVisualAssets() {
  return {
    name: 'preload-visual-assets',
    enforce: 'post',
    transformIndexHtml(html, ctx) {
      const bundle = ctx?.bundle;
      if (!bundle) return html;

      const tags = [];
      for (const fileName of Object.keys(bundle)) {
        if (/^assets\/hero-banner-.*\.webp$/i.test(fileName)) {
          tags.push({
            tag: 'link',
            attrs: {
              rel: 'preload',
              as: 'image',
              type: 'image/webp',
              href: `/${fileName}`,
              fetchpriority: 'high',
            },
            injectTo: 'head',
          });
        } else if (/^assets\/profile-.*\.webp$/i.test(fileName)) {
          tags.push({
            tag: 'link',
            attrs: {
              rel: 'prefetch',
              as: 'image',
              type: 'image/webp',
              href: `/${fileName}`,
            },
            injectTo: 'head',
          });
        }
      }
      return tags;
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  devtools: {
    apply: 'serve',
  },
  plugins: [react(), tailwindcss(), preloadVisualAssets()],
});
