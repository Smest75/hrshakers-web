// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

// Primary domain. Vercel should redirect hrshakers.com -> www.hrshakers.com.
export default defineConfig({
  site: 'https://www.hrshakers.com',
  trailingSlash: 'never',
  build: { format: 'file' },
  fonts: [
    {
      name: 'Fraunces',
      cssVariable: '--font-serif',
      provider: fontProviders.google(),
      weights: ['300 600'],
      styles: ['normal', 'italic'],
      subsets: ['latin'],
      fallbacks: ['Georgia', 'serif'],
    },
    {
      name: 'Inter',
      cssVariable: '--font-sans',
      provider: fontProviders.google(),
      weights: ['400 700'],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['system-ui', 'sans-serif'],
    },
    {
      name: 'IBM Plex Mono',
      cssVariable: '--font-mono',
      provider: fontProviders.google(),
      weights: [400, 500],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['ui-monospace', 'monospace'],
    },
  ],
});
