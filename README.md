# Shihan Wu — Academic Homepage

Personal academic homepage: research, publications, academic service, and awards.

**Live site:** <https://koorye.github.io/home/>

## What's on the page

| Section | Content |
| --- | --- |
| Introduction | Position, research directions, publication and dataset summary |
| News | Media coverage of our work, plus a dated timeline of milestones |
| Experience | BAAI and UESTC, with per-role highlights |
| Publications | Expandable cards: figures, abstract, role, impact figures, links, BibTeX |
| Academic Service | Conference and journal reviewer roles, with venue marks |
| Awards, Skills, Gallery | Scholarships and honours, technical skills, activity photos |

The page is fully bilingual (EN / 中文) and has a light and a dark theme; both are
persisted across visits.

## Stack

- **Vue 3** with `<script setup>`, no UI framework — all styling is hand-written CSS
  built on design tokens in [`src/assets/styles/global.css`](src/assets/styles/global.css)
- **Vite 7** for dev server and builds
- **vue-i18n** for the EN/ZH split, **vue-router** for the single-page route
- **gh-pages** for publishing

## Content lives in the locale files

Every string on the site is in `src/locales/{en,zh}/`, one file per section
(`introduction.js`, `news.js`, `publications.js`, `service.js`, …). The two language
folders mirror each other — edit both, or the language toggle will fall back to English.

**Adding a section** takes three edits:

1. Create the component under `src/components/sections/`.
2. Import and place it in [`src/views/Home.vue`](src/views/Home.vue).
3. Add an entry to the `nav` array in `src/locales/{en,zh}/sections.js`.

The sidebar table of contents and the scroll-spy both read that `nav` array, so no
other wiring is needed.

**Adding a publication** means one object in `src/locales/{en,zh}/publications.js`:
`title`, `date`, `role`, `authors`/`teamSize`, `description`, `tags`, `links`, and an
optional `impact` block (downloads, users, downstream works) and `abstract`.

## Development

Node `^20.19.0 || >=22.12.0` (see `engines` in `package.json`).

```sh
npm install
npm run dev      # http://localhost:5173
npm run preview  # serve the production build locally
npm run build    # → dist/
```

## Deployment

```sh
npm run deploy   # vite build && gh-pages -d dist
```

The built `dist/` is pushed to the `gh-pages` branch, which GitHub Pages serves at
<https://koorye.github.io/home/>. The `main` branch holds the source.

`vite.config.js` sets `base` to `/home/` for builds and `/` for the dev server: the
Pages site is served from a `/home/` subpath, while the dev server's filesystem paths
would otherwise collide with it.

## Assets

- `src/assets/venues/` — conference and journal marks, taken from the official sites
  (`neurips.cc`, `iclr.cc`, `roboticsconference.org`, `bmvc2026.bmva.org`) and the IEEE
  master brand. NeurIPS's lockup was given a `viewBox` so it scales; the RSS and BMVC
  artwork was cropped to drop the year baked into it. These are used nominatively, to
  state which venues I have reviewed for.
- `src/assets/publications/` — per-paper figures and card thumbnails
- `public/` — résumé PDFs, favicon, and the Open Graph cover

## Credits

Started from [academic-homepage-vue-template](https://github.com/Koorye/academic-homepage-vue-template).
