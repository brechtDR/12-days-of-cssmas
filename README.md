# The Twelve Days of CSS-mas

A scroll-triggered, scroll-driven, sibling-indexed Christmas card built with **Astro 7** and **PostCSS** — zero client-side JavaScript.

## Project Structure

```text
src/
├── layouts/
│   └── Layout.astro            # Document shell & stylesheet entrypoint
├── pages/
│   └── index.astro             # Main page composing all 12 days
├── components/
│   ├── SvgDefs.astro           # Shared SVG <symbol> sprite definitions
│   ├── Snow.astro              # Pure CSS falling snow backdrop
│   ├── Cover.astro             # 3D scroll-driven opening holiday card
│   ├── Tracker.astro           # Sticky scroll-state day navigation
│   ├── SupportBar.astro        # Reusable browser support & Baseline card
│   ├── Finale.astro            # Scroll-triggered closing counter & wish
│   └── days/
│       └── Day01.astro … Day12.astro
└── styles/
    ├── main.css                # PostCSS entry (@import bundle)
    ├── layers.css              # Cascade @layer order declaration
    ├── properties.css          # @property custom property registrations
    ├── functions.css           # Native CSS @function helpers
    ├── reset.css
    ├── theme.css               # Design tokens, easing curves & shapes
    ├── base.css
    ├── layout.css
    ├── components/             # Cover, day-card, support-bar, finale, animations
    └── days/
        └── day-01.css … day-12.css
```

## CSS Pipeline

Styles are authored in modular partials under `src/styles/` and processed through PostCSS (`postcss.config.mjs`):

- **`postcss-import`** resolves and bundles all partials in cascade-layer order.
- **`cssnano`** minifies the production stylesheet while preserving modern CSS syntax (`@function`, inline `if()`, `random()`, `shape()`, typed `attr()`, `corner-shape`, `timeline-trigger`, and intentional custom property fallbacks).

## Commands

| Command | Action |
| :--- | :--- |
| `npm install` | Install dependencies |
| `npm run dev` | Start local dev server (`http://localhost:4321`) |
| `npm run build` | Build production static site to `./dist/` |
| `npm run preview` | Preview the production build locally |
