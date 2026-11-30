import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { test } from 'node:test';
import { editorialContentSchema, siteUiSchema } from '../src/data/content-schema.ts';
import { defaultLocale, localePath, locales } from '../src/data/locales.ts';
import { formatDate, formatFileSize } from '../src/data/releases.ts';

const content = new URL('../src/content/', import.meta.url);

async function readEditorial(locale) {
  const folder = new URL(`${locale}/`, content);
  const files = (await readdir(folder)).filter((file) => file.endsWith('.json'));
  const entries = await Promise.all(files.map(async (file) => [
    file.slice(0, -5),
    JSON.parse(await readFile(new URL(file, folder), 'utf8')),
  ]));
  return Object.fromEntries(entries);
}

const english = await readEditorial(defaultLocale);
const sharedValues = new Set(['ESO Addons Manager', 'AppImage', 'RPM']);
const sharedFields = new Set(['icon', 'src', 'url', 'status', 'architecture', 'detail', 'name']);
const sharedTranslations = {
  fr: { 'screenshots.items.0.title': 'Catalogue' },
  de: { 'navigation.nav.faq': 'FAQ' },
};

function checkTranslation(source, translated, locale, path = []) {
  if (typeof source === 'string' && typeof translated === 'string' && source === translated) {
    const field = path.join('.');
    assert.ok(
      sharedFields.has(path.at(-1)) || sharedValues.has(source) || sharedTranslations[locale]?.[field] === source,
      `${locale}/${field}: unexpected English text ${source}`,
    );
  } else if (source && translated && typeof source === 'object' && typeof translated === 'object') {
    for (const [key, value] of Object.entries(source)) checkTranslation(value, translated[key], locale, [...path, key]);
  }
}

test('the site exposes the five expected locales and keeps English at the root', () => {
  assert.equal(defaultLocale, 'en');
  assert.deepEqual(locales, ['en', 'fr', 'de', 'es', 'uk']);
  assert.deepEqual(locales.map(localePath), ['/', '/fr/', '/de/', '/es/', '/uk/']);
});

for (const locale of locales.filter((locale) => locale !== defaultLocale)) {
  test(`${locale}: editorial files and UI strings are complete and translated`, async () => {
    const { ui, ...editorial } = await readEditorial(locale);
    editorialContentSchema.parse(editorial);
    siteUiSchema.parse(ui);
    checkTranslation(english, editorial, locale);

    const steps = new URL(`${locale}/getting-started/`, content);
    const stepFiles = (await readdir(steps)).filter((file) => file.endsWith('.md'));
    assert.ok(stepFiles.length > 0, `${locale}: missing setup steps`);
    await Promise.all(stepFiles.map(async (file) => {
      const step = await readFile(new URL(file, steps), 'utf8');
      const body = step.split(/^---\s*$/m)[2]?.trim();
      assert.ok(body, `${locale}/${file}: missing setup instructions`);
      const original = new URL(`en/getting-started/${file}`, content);
      const enStep = await readFile(original, 'utf8').catch((error) => {
        if (error.code !== 'ENOENT') throw error;
      });
      assert.notEqual(body, enStep?.split(/^---\s*$/m)[2]?.trim(), `${locale}/${file}: English setup instructions`);
    }));
  });
}

test('schemas reject missing, blank and unknown translation keys', () => {
  const missing = structuredClone(english);
  delete missing.navigation.nav.download;
  assert.equal(editorialContentSchema.safeParse(missing).success, false);
  const blank = structuredClone(english);
  blank.downloads.noReleaseAvailable = ' ';
  assert.equal(editorialContentSchema.safeParse(blank).success, false);
  const unknown = structuredClone(english);
  unknown.features.items[0].extra = 'Unexpected key';
  assert.equal(editorialContentSchema.safeParse(unknown).success, false);
  assert.equal(siteUiSchema.safeParse({ languageLabel: 'A language label' }).success, false);
});

test('release dates and sizes use the display language', () => {
  const date = '2026-11-27T18:21:57Z';
  const bytes = 1.5 * 1024 ** 2;
  const expected = [
    ['November 27, 2026', '1.5 MB'],
    ['27 novembre 2026', '1,5 Mo'],
    ['27. November 2026', '1,5 MB'],
    ['27 de noviembre de 2026', '1,5 MB'],
    ['27 листопада 2026 р.', '1,5 МБ'],
  ];
  assert.deepEqual(locales.map((locale) => [
    formatDate(date, locale).replace(/\s+/g, ' '),
    formatFileSize(bytes, locale).replace(/\s+/g, ' '),
  ]), expected);
});
