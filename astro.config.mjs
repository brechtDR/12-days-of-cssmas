// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://brechtdr.github.io',
  base: '/12-days-of-cssmas',
  vite: {
    build: {
      // Let PostCSS (postcss-import + cssnano) handle bundling and minification
      // so Vite's LightningCSS pass does not alter bleeding-edge CSS syntax
      // (@function, inline if(), random(), shape(), timeline-trigger, etc.).
      cssMinify: false,
    },
  },
});
