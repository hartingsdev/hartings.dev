import type { APIRoute } from 'astro';
import { routes } from '../i18n';
import { posts } from '../data/posts';

export const GET: APIRoute = ({ site }) => {
  const abs = (path: string) => new URL(path, site).href;
  const pages = Object.values(routes).flatMap((r) =>
    [r.en, r.de].map((path) => `<url><loc>${abs(path)}</loc>` +
      `<xhtml:link rel="alternate" hreflang="de" href="${abs(r.de)}"/>` +
      `<xhtml:link rel="alternate" hreflang="en" href="${abs(r.en)}"/>` +
      `<xhtml:link rel="alternate" hreflang="x-default" href="${abs(r.en)}"/></url>`));
  const blog = [`<url><loc>${abs('/blog')}</loc></url>`, ...posts.map((p) => `<url><loc>${abs(p.url)}</loc><lastmod>${p.date}</lastmod></url>`)];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${[...pages, ...blog].join('\n')}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml' } });
};
