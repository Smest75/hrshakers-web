# HR Shakers – website

Static website for HR Shakers (hrshakers.com), built with [Astro](https://astro.build). Content is edited in [Pages CMS](https://pagescms.org) and stored as files in this repository. Every CMS change becomes a Git commit, and Vercel builds and publishes it automatically.

```
Pages CMS / Git commit → GitHub → Vercel build → static site
```

## Development

Requires Node 22.12+.

```sh
npm install
npm run dev       # http://localhost:4321
npm run build     # production build in dist/
npm run preview   # serve dist/
```

The build fails if content does not match the schemas in `src/content.config.ts`, for example an article image without alt text. That check is deliberate.

## Where things live

| Path | What |
|---|---|
| `src/data/home/*.yaml` | Homepage text, one file per section (editable in the CMS as a group of small forms) |
| `src/data/company.yaml` | Company info: footer, contact, structured data (editable in the CMS) |
| `src/content/articles/*.md` | Articles (editable in the CMS). Not linked in the navigation yet. |
| `src/content/pages/*.md` | Simple text pages, e.g. `/privacy` (editable in the CMS) |
| `src/assets/images/` | Images; optimised at build time |
| `src/content.config.ts` | Content schemas and validation |
| `src/pages/` | Routes: homepage, text pages, articles, RSS, sitemap, robots, 404 |
| `src/components/`, `src/layouts/`, `src/styles/` | Design and structure (not editable in the CMS) |
| `src/lib/schema.ts` | JSON-LD, generated from the same data that is shown on the page |
| `.pages.yml` | Pages CMS configuration |

## Decisions

- **English only**, `lang="en"`.
- **One homepage** plus text pages and articles. Service pages can be added later, once each service has enough content of its own.
- **No JavaScript** except the mobile menu toggle. The menu works without JS too.
- **No cookies, analytics or third-party requests.** Fonts are downloaded at build time and served from the site itself.
- **Articles** are built (pages, RSS at `/articles/rss.xml`, JSON-LD) but not linked in the navigation until the first article is published. `/articles` is `noindex` while it is empty.
- **Optional data** (address, VAT, register, LinkedIn, testimonials) is hidden when empty. Never fill it with unconfirmed information.

## Hosting

Built and served by Vercel: framework preset Astro, build command `npm run build`, output `dist`. `vercel.json` serves clean URLs without trailing slashes.

## Content editing

Content is edited in [Pages CMS](https://pagescms.org); its configuration is in `.pages.yml`.

## Licence

Text, images and logo © HR Shakers. All rights reserved.
