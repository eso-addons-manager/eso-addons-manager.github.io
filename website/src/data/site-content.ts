import { publicDir } from 'astro:config/server';
import { getCollection, render } from 'astro:content';
import { editorialContentSchema, siteUiSchema } from './content-schema';
import { publicImageExists } from './content-policy';
import { defaultLocale, type Locale } from './locales';

const jsonFiles = import.meta.glob('../content/*/*.json', { eager: true, import: 'default' });
const englishUi = {
  languageLabel: 'Site language',
  notFoundTitle: 'Page not found',
  notFoundDescription: 'The requested page could not be found on the {brand} website.',
  notFoundHome: 'Back to homepage',
};

export async function loadSiteContent(locale: Locale = defaultLocale) {
  const directory = `../content/${locale}/`;
  const {
    ui,
    ...editorial
  } = Object.fromEntries(Object.entries(jsonFiles).filter(([path]) => path.startsWith(directory))
    .map(([path, value]) => [path.slice(directory.length, -'.json'.length), value]));
  const result = editorialContentSchema.safeParse(editorial);

  if (!result.success) {
    const messages = result.error.issues.map(({ path, message }) => {
      const [file, ...field] = path.map(String);
      return `src/content/${locale}/${file}.json (${field.join('.')}): ${message}`;
    });
    throw new Error(`Invalid website content\n${messages.join('\n')}`);
  }

  const content = result.data;
  const images = [
    ['homepage.json (hero.screenshot.src)', content.homepage.hero.screenshot.src],
    ['seo.json (socialImage.src)', content.seo.socialImage.src],
    ...content.screenshots.items.map(({ src }, index) => [`screenshots.json (items.${index}.src)`, src] as const),
  ] as const;
  for (const [field, src] of images) {
    if (!publicImageExists(src, publicDir)) {
      throw new Error(`src/content/${locale}/${field}: public image does not exist: ${src}`);
    }
  }

  const entries = locale === defaultLocale
    ? await getCollection('gettingStarted')
    : await getCollection('localizedGettingStarted', (entry) => entry.id.startsWith(`${locale}/`));
  if (entries.length === 0) throw new Error(`${locale}: Getting Started requires at least one Markdown step.`);

  const stepOrders = new Map<number, string>();
  for (const entry of entries) {
    const { order } = entry.data;
    const previous = stepOrders.get(order);
    if (previous) throw new Error(`Duplicate Getting Started order ${order}: ${previous}, ${entry.id}`);
    if (!entry.body?.trim()) throw new Error(`Getting Started step ${entry.id} has an empty Markdown body.`);
    stepOrders.set(order, entry.id);
  }

  const steps = await Promise.all(entries.sort((a, b) => a.data.order - b.data.order).map(async (entry) => {
    const { Content } = await render(entry);
    const { title, icon, emphasis } = entry.data;
    return { title, icon, emphasis, Content };
  }));

  return {
    ui: siteUiSchema.parse(locale === defaultLocale ? englishUi : ui),
    ...content.navigation,
    ...content.homepage,
    hero: { ...content.homepage.hero, platforms: content.downloads.platforms },
    meta: content.seo,
    download: content.downloads,
    features: content.features,
    screenshots: content.screenshots,
    gettingStarted: { ...content['getting-started'], steps },
    roadmap: content.roadmap,
    faq: content.faq,
    support: content.support,
    footer: content.footer,
  };
}
