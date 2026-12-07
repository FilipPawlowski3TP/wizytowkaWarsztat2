import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// Adres kanoniczny i Open Graph:
// - na Cloudflare Pages używany jest automatyczny adres wdrożenia (CF_PAGES_URL),
// - lokalnie można nadpisać zmienną SITE_URL.
const site =
  process.env.SITE_URL ??
  process.env.CF_PAGES_URL ??
  'https://motion-auto-demo.pages.dev';

// https://astro.build/config
export default defineConfig({
  site,
  trailingSlash: 'always',
  build: {
    format: 'directory',
  },
  compressHTML: true,
  integrations: [
    sitemap({
      filter: (page) => !page.includes('404'),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
