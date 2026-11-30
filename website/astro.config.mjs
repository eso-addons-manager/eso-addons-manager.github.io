import { defineConfig } from 'astro/config';
import { satteri } from '@astrojs/markdown-satteri';
import { editorialMarkdown } from './src/data/content-policy.ts';
import { defaultLocale, locales } from './src/data/locales.ts';

export default defineConfig({
  site: 'https://eso-addons-manager.github.io',
  output: 'static',
  i18n: {
    defaultLocale,
    locales: [...locales],
    routing: { prefixDefaultLocale: false },
  },
  build: { inlineStylesheets: 'always' },
  markdown: {
    processor: satteri({
      features: { rawHtml: false },
      hastPlugins: [editorialMarkdown(new URL('./public/', import.meta.url))],
    }),
  },
  vite: {
    css: {
      // Keep the PostCSS plugin list explicit for a consistent build.
      postcss: { plugins: [] },
    },
  },
});
