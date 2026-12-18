# hartings.dev

Personal website and blog of Robert Hartings, Senior Engineer at itestra.

Built with [Astro](https://astro.build) and plain CSS, in German and English, with light and dark mode. Served by a [Cloudflare Worker](https://developers.cloudflare.com/workers/static-assets/) with static assets.

## Development

```bash
npm install
npm run dev             # http://localhost:4321
npm run build           # static build to dist/
npm run preview:worker  # build and run with the Worker, including redirects
```

Structure, content rules and deployment are described in [CLAUDE.md](CLAUDE.md).

## Content

- Home page texts: `src/data/site.ts`
- Blog posts: Markdown files in `src/pages/blog/`
