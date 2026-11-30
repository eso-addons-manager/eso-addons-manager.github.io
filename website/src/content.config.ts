import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { gettingStartedStepSchema } from './data/content-schema';
import { defaultLocale, locales } from './data/locales';

export const collections = {
  gettingStarted: defineCollection({
    loader: glob({ base: './src/content/en/getting-started', pattern: '*.md' }),
    schema: gettingStartedStepSchema,
  }),
  localizedGettingStarted: defineCollection({
    loader: glob({
      base: './src/content',
      pattern: locales.filter((locale) => locale !== defaultLocale).map((locale) => `${locale}/getting-started/*.md`),
      generateId: ({ entry }) => entry.replace(/\.md$/, ''),
    }),
    schema: gettingStartedStepSchema,
  }),
};
