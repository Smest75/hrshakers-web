import { getCollection, getEntry } from 'astro:content';

export async function getCompany() {
  const entry = await getEntry('company', 'company');
  if (!entry) throw new Error('Missing src/data/company.yaml');
  return entry.data;
}

/** The homepage, assembled from one YAML file per section in src/data/home/. */
export async function getHomepage() {
  const [seo, hero, challenges, services, story, founder, why, faq, contact, testimonials] = await Promise.all([
    getEntry('homeSeo', 'seo'),
    getEntry('homeHero', 'hero'),
    getEntry('homeChallenges', 'challenges'),
    getEntry('homeServices', 'services'),
    getEntry('homeStory', 'story'),
    getEntry('homeFounder', 'founder'),
    getEntry('homeWhy', 'why'),
    getEntry('homeFaq', 'faq'),
    getEntry('homeContact', 'contact'),
    getEntry('homeTestimonials', 'testimonials'),
  ]);
  const need = <T,>(e: { data: T } | undefined, file: string) => {
    if (!e) throw new Error(`Missing src/data/home/${file}.yaml`);
    return e.data;
  };
  return {
    seo: need(seo, 'seo'),
    hero: need(hero, 'hero'),
    challenges: need(challenges, 'challenges'),
    services: need(services, 'services'),
    story: need(story, 'story'),
    founder: need(founder, 'founder'),
    why: need(why, 'why'),
    faq: need(faq, 'faq'),
    contact: need(contact, 'contact'),
    testimonials: need(testimonials, 'testimonials').items,
  };
}

export type Homepage = Awaited<ReturnType<typeof getHomepage>>;

/** Published articles, newest first. Drafts are only included in dev. */
export async function getArticles() {
  const all = await getCollection('articles', (a) => import.meta.env.DEV || !a.data.draft);
  return all.sort((a, b) => b.data.publishedDate.getTime() - a.data.publishedDate.getTime());
}

const escapeHtml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Escapes text and turns *word* into <em>word</em>. Used for short editable strings. */
export function inlineEmphasis(s: string) {
  return escapeHtml(s).replace(/\*([^*]+)\*/g, '<em>$1</em>');
}

export function stripEmphasis(s: string) {
  return s.replace(/\*([^*]+)\*/g, '$1');
}

export function formatOrgNumber(n: string) {
  return n.replace(/^(\d{3})(\d{3})(\d{3})$/, '$1 $2 $3');
}

export function formatDate(d: Date) {
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
}

export function absoluteUrl(path: string, site: URL | undefined) {
  return new URL(path, site).toString();
}

/** Clean path for a page: strips ".html" and "/index" produced by build.format = 'file'. */
export function cleanPath(pathname: string) {
  const p = pathname.replace(/\.html$/, '').replace(/\/index$/, '/').replace(/(.)\/$/, '$1');
  return p === '' ? '/' : p;
}
