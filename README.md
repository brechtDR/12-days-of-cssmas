# The Twelve Days of CSS-mas

A scroll-triggered, scroll-driven, sibling-indexed Christmas card built with Astro and PostCSS. Zero client-side JavaScript.

Live demo: https://brechtdr.github.io/12-days-of-cssmas/

## Setup

Each day lives in its own Astro partial under `src/components/days/` with matching CSS partials in `src/styles/days/`. Styles are bundled with `postcss-import` and minified with `cssnano`.

## Commands

- `npm install` - install dependencies
- `npm run dev` - start local dev server
- `npm run build` - build static site to `dist/`
- `npm run preview` - preview the production build locally
