# Lofty Solutions — Coffee Shop Landing Page

A front-end implementation of the Lofty Solutions coffee shop UI design, built with React + TypeScript + Vite and styled with plain CSS.

## Getting started

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (usually `http://localhost:5173`).

## Build for production

```bash
npm run build
npm run preview
```

## Project structure

```
src/
  components/
    Header.tsx / Header.css
    Hero.tsx / Hero.css
    SectionHeading.tsx / SectionHeading.css
    TopCategories.tsx / TopCategories.css
    TopMilkShakes.tsx / TopMilkShakes.css
    LatestBlogs.tsx / LatestBlogs.css
    Footer.tsx / Footer.css
  assets/          <- add your own images here (see assets/README.md)
  App.tsx
  index.css        <- design tokens (colors, fonts, spacing)
  main.tsx
```

## Adding your own images

See `src/assets/README.md` for the exact filenames each component expects. Drop images in with those names, or update the corresponding `import` statement in the component if you use different filenames.

## Tech

- React 19 + TypeScript
- Vite
- Plain CSS (no framework), component-scoped stylesheets
- Fully responsive (mobile, tablet, desktop)
