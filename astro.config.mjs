// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://brechtdr.github.io',
  base: '/12-days-of-cssmas',
  vite: {
    build: {
      // Minify with PostCSS (cssnano) instead of LightningCSS
      cssMinify: false,
    },
  },
});
