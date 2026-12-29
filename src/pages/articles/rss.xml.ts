import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { getArticles, getCompany } from '../../lib/site';

export const GET: APIRoute = async ({ site }) => {
  const company = await getCompany();
  const articles = await getArticles();
  return rss({
    title: `${company.name} – Articles`,
    description: company.description,
    site: site!,
    items: articles.map((a) => ({
      title: a.data.title,
      description: a.data.description,
      pubDate: a.data.publishedDate,
      link: `/articles/${a.id}`,
      author: `${company.email} (${a.data.author})`,
    })),
    customData: '<language>en</language>',
  });
};
