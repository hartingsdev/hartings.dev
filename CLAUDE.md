# hartings.dev

Personal website and blog of Robert Hartings. Astro 7, static output, plain CSS. Delivered by a Cloudflare Worker with static assets.

## Commands

```bash
npm run dev             # dev server on http://localhost:4321
npm run build           # static build to dist/
npm run preview:worker  # build and run the real Worker locally (redirects, headers)
```

Astro 7 runs `astro dev` in the background when an agent starts it. Use your own port (`npx astro dev --port 4329`), never `--force`, which would replace a server that is already running, and end it with `npx astro dev stop`.

## Structure

- `src/data/site.ts`: all content of the home and projects pages in German and English. Both languages share one type, so a missing translation is a type error.
- `src/data/posts.ts`: list of blog posts, read from the Markdown files. `format.ts` holds the date format.
- `src/i18n.ts`: routes per language, section anchors, interface texts.
- `src/components/Home.astro`: the home page, used by `src/pages/index.astro` (English, the default) and `src/pages/de/index.astro`. Short on purpose: two projects as teasers. From 1100px on, the career stands next to the projects.
- `src/components/Projects.astro`: all project details, used by `src/pages/projects.astro` and `src/pages/de/projekte.astro`. Details belong here, not on the home page.
- `src/components/`: `Hero` (rotating statements with sketch), `MigrationChart`, `AiReview` (AI suggestion with Robert's correction, a made-up example), `ProjectBlock`, `CareerLog`, `CvDownload`, `KeepPosition` (reading position across a language switch, needs the same headings in both languages), `AskAi`, `Header`, `Footer`.
- `src/styles/global.css`: fonts, colour tokens, base styles, text styles for blog and legal pages. Everything else is scoped in its component.
- `worker/index.js`: canonical host and HTTPS, redirects of old pages, unknown pages to the home page.
- `public/llms.txt`: summary for AI assistants. `public/og-de.png` and `og-en.png`: preview images for shared links (1200 x 630), they repeat the first hero statement.

## Rules

- **No invented content.** Statements about Robert, projects, customers or numbers must be confirmed by him. Customers stay anonymous, also in commit messages.
- **English** is American ("modernize", "toward") and written as English, not translated from the German word by word.
- **Keep in step:** a content change in `site.ts` usually affects both languages and `public/llms.txt`.
- **Colours** only through the tokens in `global.css`. They use `light-dark()`; check both modes. Light is paper, dark is ink blue; the highlighter is the same in both. The highlighter colour `--mark` is a background, never text on a light background. Use `--accent` for lines and small marks.
- **Motion** needs a reason, must respect `prefers-reduced-motion`, and anything that moves by itself needs a way to pause it.
- **Selectors in scripts** must start at the component's own root (`.hero .claim`, not `.claim`). Styles are scoped, `document.querySelector` is not.
- **Privacy policy** (`de/datenschutz.astro` and `privacy.astro`) must match what the site loads and stores. Update both when adding a service.
- New pages in both languages go into `routes` in `src/i18n.ts`; hreflang, language switch and sitemap follow from there.

## Blog

Markdown files in `src/pages/blog/`, in English only:

```md
---
layout: ../../layouts/PostLayout.astro
title: "Title (quote it if it contains a colon)"
date: YYYY-MM-DD
description: One sentence for search results and link previews.
---
```

The home page shows the four newest posts, `/blog` shows all.

## CV

The download button appears once `public/robert-hartings-lebenslauf.pdf` exists. The repository is public: no private address, phone number or date of birth in the file.

## Deployment

Pushing to `main` deploys the Worker `hartings-dev` through Workers Builds. Pushing is publishing: only with Robert's explicit OK. Deploy command: `npx wrangler deploy`.

**Until the domain has moved**, the site is only on its workers.dev address, with `noindex`. The build command points all links at that address:

```bash
node scripts/preview.mjs https://hartings-dev.<account>.workers.dev
```

The old site stays on Cloudflare Pages with automatic deployments turned off, so a push changes nothing there.

**Moving the domain:** change the build command to `npm run build` (live links), deploy, then detach hartings.dev from the Pages project and attach it to the Worker. To go back, attach it to Pages again. Afterwards check status codes, redirects and content on the live site.
