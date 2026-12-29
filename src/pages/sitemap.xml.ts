import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { getArticles } from '../lib/site';

// Small hand-written sitemap: the site has few URLs, so no integration is needed.
export const GET: APIRoute = async ({ site }) => {
  const pages = await getCollection('pages');
  const articles = await getArticles();
  const day = (d: Date) => d.toISOString().slice(0, 10);

  const urls: { loc: string; lastmod?: string }[] = [
    { loc: '/' },
    ...pages.map((p) => ({ loc: `/${p.id}`, lastmod: p.data.modifiedDate && day(p.data.modifiedDate) })),
    ...(articles.length ? [{ loc: '/articles' }] : []),
    ...articles.map((a) => ({ loc: `/articles/${a.id}`, lastmod: day(a.data.modifiedDate ?? a.data.publishedDate) })),
  ];

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map((u) => `  <url><loc>${new URL(u.loc, site)}</loc>${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ''}</url>`)
  .join('\n')}
</urlset>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
