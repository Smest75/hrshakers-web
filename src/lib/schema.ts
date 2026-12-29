// JSON-LD builders. Everything is generated from the same data that is rendered on the page.
import type { CollectionEntry } from 'astro:content';
import type { Homepage } from './site';

type Company = CollectionEntry<'company'>['data'];
type Home = Homepage;

const id = (site: URL, frag: string) => new URL(`/#${frag}`, site).toString();

export function organization(company: Company, site: URL, logoUrl: string) {
  const a = company.address;
  const hasAddress = Boolean(a.street && a.city);
  const sameAs = [company.linkedinCompany].filter(Boolean);
  return {
    '@type': 'Organization',
    '@id': id(site, 'organization'),
    name: company.name,
    url: site.toString(),
    logo: logoUrl,
    description: company.description,
    email: company.email,
    ...(company.phone && { telephone: company.phone }),
    identifier: {
      '@type': 'PropertyValue',
      propertyID: 'Organisasjonsnummer (Brønnøysundregistrene)',
      value: company.orgNumber,
    },
    founder: { '@id': id(site, 'founder') },
    knowsLanguage: ['en', 'nb'],
    ...(hasAddress && {
      address: {
        '@type': 'PostalAddress',
        streetAddress: a.street,
        postalCode: a.postalCode,
        addressLocality: a.city,
        addressCountry: 'NO',
      },
    }),
    ...(sameAs.length && { sameAs }),
  };
}

export function founder(company: Company, site: URL, imageUrl?: string, description?: string) {
  const sameAs = [company.founder.linkedin].filter(Boolean);
  return {
    '@type': 'Person',
    '@id': id(site, 'founder'),
    name: company.founder.name,
    jobTitle: company.founder.jobTitle,
    worksFor: { '@id': id(site, 'organization') },
    url: new URL('/#founder', site).toString(),
    ...(imageUrl && { image: imageUrl }),
    ...(description && { description }),
    ...(sameAs.length && { sameAs }),
  };
}

export function website(company: Company, site: URL) {
  return {
    '@type': 'WebSite',
    '@id': id(site, 'website'),
    name: company.name,
    url: site.toString(),
    inLanguage: 'en',
    publisher: { '@id': id(site, 'organization') },
  };
}

export function webPage(opts: { url: string; title: string; description: string; site: URL; type?: string }) {
  return {
    '@type': opts.type ?? 'WebPage',
    '@id': `${opts.url}#webpage`,
    url: opts.url,
    name: opts.title,
    description: opts.description,
    inLanguage: 'en',
    isPartOf: { '@id': id(opts.site, 'website') },
  };
}

export function services(home: Home, site: URL) {
  return home.services.items.map((s, i) => ({
    '@type': 'Service',
    '@id': id(site, `service-${i + 1}`),
    name: `${s.title}: ${s.subtitle}`,
    description: s.promise,
    provider: { '@id': id(site, 'organization') },
    url: new URL('/#work', site).toString(),
  }));
}

export function faqPage(home: Home, url: string) {
  return {
    '@type': 'FAQPage',
    '@id': `${url}#faq`,
    mainEntity: home.faq.items.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  };
}

export function breadcrumbs(items: { name: string; url: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: it.url })),
  };
}

export function graph(nodes: object[]) {
  return { '@context': 'https://schema.org', '@graph': nodes };
}
