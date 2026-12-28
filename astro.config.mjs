import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

/** Podgląd na GitHub Pages stoi w podkatalogu. Zwykły `npm run build` buduje wersję na OVH. */
const preview = process.env.GITHUB_PAGES === 'true';
const base = preview ? '/gs-design' : '';

export default defineConfig({
  site: preview ? 'https://czesuaww.github.io' : 'https://gsdesign.pl',
  base: base || '/',
  trailingSlash: 'always',
  redirects: { '/': `${base}/pl/` },
  build: { inlineStylesheets: 'always' },
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'pl', locales: { pl: 'pl-PL', en: 'en-US' } },
    }),
  ],
  vite: { plugins: [tailwindcss()] },
});
