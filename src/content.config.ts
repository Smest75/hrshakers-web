import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const text = z.string().trim().min(1);
const optionalText = z.string().trim().nullish().transform((v) => v ?? '');
// The CMS may save empty optional fields as '' or null: treat those as "not set".
const emptyToUndefined = (v: unknown) => (v === '' || v === null ? undefined : v);
const optionalDate = z.preprocess(emptyToUndefined, z.coerce.date().optional());

/* ---------- Site data (one YAML file per collection) ---------- */

const company = defineCollection({
  loader: glob({ base: './src/data', pattern: 'company.yaml' }),
  schema: z.object({
    name: text,
    description: text,
    email: z.email(),
    phone: optionalText,
    orgNumber: z.string().regex(/^\d{9}$/, 'Organisation number must be 9 digits'),
    vatRegistered: z.boolean().default(false),
    register: optionalText,
    address: z.object({
      street: optionalText,
      postalCode: optionalText,
      city: optionalText,
      country: optionalText,
    }),
    linkedinCompany: z.preprocess((v) => v ?? '', z.url().or(z.literal(''))),
    founder: z.object({
      name: text,
      jobTitle: text,
      linkedin: z.preprocess((v) => v ?? '', z.url().or(z.literal(''))),
    }),
  }),
});

const eyebrowHeading = { eyebrow: text, heading: text };

/* ---------- Homepage: one small YAML file per section (src/data/home/) ---------- */

const section = <S extends Parameters<typeof defineCollection>[0]['schema']>(file: string, schema: S) =>
  defineCollection({ loader: glob({ base: './src/data/home', pattern: `${file}.yaml` }), schema });

const homeSeo = section('seo', z.object({
  title: text.max(70, 'Keep the SEO title under 70 characters'),
  description: text.max(200, 'Keep the meta description under 200 characters'),
}));

const homeHero = section('hero', ({ image }) => z.object({
  eyebrow: text,
  heading: text,
  subheading: text,
  introduction: text,
  secondaryCtaLabel: text,
  primaryCtaLabel: text,
  portrait: image(),
  portraitAlt: text,
}));

const homeChallenges = section('challenges', z.object({
  ...eyebrowHeading,
  introduction: text,
  items: z.array(text).min(1),
  closingLead: optionalText,
  closing: text,
}));

const homeServices = section('services', z.object({
  ...eyebrowHeading,
  items: z
    .array(
      z.object({
        title: text,
        subtitle: text,
        question: text,
        promise: text,
        points: z.array(text).min(1),
      }),
    )
    .min(1),
  closingLead: optionalText,
  closingLinkLabel: text,
  closing: optionalText,
}));

const homeStory = section('story', z.object({
  eyebrow: text,
  quote: text,
  chapters: z.array(z.object({
    heading: optionalText,
    paragraphs: z.array(text).min(1),
  })).min(1),
  question: optionalText,
  signature: optionalText,
}));

const homeFounder = section('founder', ({ image }) => z.object({
  eyebrow: text,
  name: text,
  photo: image(),
  photoAlt: text,
  role: text,
  statValue: text,
  statLabel: text,
  keyPoints: z.array(text),
  resultsHeading: text,
  results: z.array(text),
  personal: optionalText,
  closing: optionalText,
}));

const homeWhy = section('why', z.object({
  ...eyebrowHeading,
  paragraphs: z.array(text),
}));

const homeFaq = section('faq', z.object({
  ...eyebrowHeading,
  items: z.array(z.object({ question: text, answer: text })).nullish().transform((v) => v ?? []),
}));

const homeContact = section('contact', z.object({
  ...eyebrowHeading,
  text: text,
  ctaLabel: text,
  emailSubject: optionalText,
}));

const homeTestimonials = section('testimonials', z.object({
  items: z
    .array(z.object({ quote: text, name: optionalText, role: text }))
    .nullish()
    .transform((v) => v ?? []),
}));

/* ---------- Editorial content ---------- */

const articles = defineCollection({
  loader: glob({ base: './src/content/articles', pattern: '**/*.md' }),
  schema: ({ image }) =>
    z
      .object({
        title: text.max(100),
        description: text.max(200, 'Keep the description under 200 characters'),
        publishedDate: z.coerce.date(),
        modifiedDate: optionalDate,
        author: text.default('Trude Solvang'),
        image: z.preprocess(emptyToUndefined, image().optional()),
        imageAlt: z.string().trim().optional(),
        draft: z.boolean().default(false),
      })
      .refine((a) => !a.image || (a.imageAlt && a.imageAlt.length > 0), {
        message: 'imageAlt is required when an image is set',
        path: ['imageAlt'],
      })
      .refine((a) => !a.modifiedDate || a.modifiedDate >= a.publishedDate, {
        message: 'modifiedDate cannot be before publishedDate',
        path: ['modifiedDate'],
      }),
});

const pages = defineCollection({
  loader: glob({ base: './src/content/pages', pattern: '**/*.md' }),
  schema: z.object({
    title: text,
    description: text.max(200),
    modifiedDate: optionalDate,
  }),
});

export const collections = {
  company,
  homeSeo,
  homeHero,
  homeChallenges,
  homeServices,
  homeStory,
  homeFounder,
  homeWhy,
  homeFaq,
  homeContact,
  homeTestimonials,
  articles,
  pages,
};
