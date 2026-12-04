import assert from 'node:assert/strict';
import { copyFile, mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, sep } from 'node:path';
import { test } from 'node:test';
import { pathToFileURL } from 'node:url';
import { verifyGoogleFile, verifyHomepageMetadata } from '../scripts/seo-checks.mjs';
import { localePath, locales } from '../src/data/locales.ts';

const googleFile = 'googlee6da07330fe54382.html';
const publicDir = new URL('../public/', import.meta.url);

const verificationCases = [
  ['valid root file', (file) => copyFile(new URL(googleFile, publicDir), file)],
  ['missing root file', () => {}, /file is missing/],
  ['empty root file', (file) => writeFile(file, ''), /file is empty/],
  ['wrong verification text', (file) => writeFile(file, 'google-site-verification: wrong.html'), /content differs/],
  ['homepage in place of the file', (file) => writeFile(file, '<!doctype html><title>Home</title>'), /content differs/],
  ['file only under brand/', async (file) => {
    await mkdir(new URL('brand/', file));
    await copyFile(new URL(googleFile, publicDir), new URL(`brand/${googleFile}`, file));
  }, /file is missing/],
  ['directory in place of the file', (file) => mkdir(file), /expected a regular file/],
  ['renamed file', (file) => copyFile(new URL(googleFile, publicDir), new URL('renamed.html', file)), /file is missing/],
];

for (const [label, prepare, expectedError] of verificationCases) {
  test(`Google verification: ${label}`, async (context) => {
    const directory = await mkdtemp(join(tmpdir(), 'eso-google-verification-'));
    context.after(() => rm(directory, { recursive: true, force: true }));
    const dist = pathToFileURL(`${directory}${sep}`);
    await prepare(new URL(googleFile, dist));
    if (expectedError) {
      await assert.rejects(verifyGoogleFile(dist, publicDir), (error) => {
        assert.ok(error.message.includes(`dist/${googleFile}`));
        assert.match(error.message, expectedError);
        return true;
      });
    } else {
      await verifyGoogleFile(dist, publicDir);
    }
  });
}

const metadata = {
  en: { title: 'ESO Addons Manager for players', description: 'Manage your ESO addons.' },
  fr: { title: 'ESO Addons Manager pour les joueurs', description: 'Gérez vos extensions.' },
  de: { title: 'ESO Addons Manager für Spieler', description: 'Verwalte deine Erweiterungen.' },
  es: { title: 'ESO Addons Manager para jugadores', description: 'Gestiona tus complementos en español.' },
  uk: { title: 'ESO Addons Manager для гравців', description: 'Керуйте своїми доповненнями.' },
};

function verifyMetadata(values) {
  verifyHomepageMetadata(Object.entries(values).map(([locale, { title, description }]) => ({
    locale,
    path: localePath(locale),
    html: `<html><head><title>${title}</title><meta name="description" content="${description}"></head></html>`,
  })));
}

function duplicateDiagnostic(field, first, second, value) {
  return (error) => {
    assert.ok(error.message.includes(`Duplicate ${field} detected`));
    assert.ok(error.message.includes(`Locales: ${first}, ${second}`));
    assert.ok(error.message.includes(`URLs: ${localePath(first)}, ${localePath(second)}`));
    assert.ok(error.message.includes(`Value: ${value}`));
    return true;
  };
}

test('five locales accept unique titles and descriptions with the same brand and Unicode', () => {
  verifyMetadata(metadata);
});

for (const [key, field] of [['title', 'Title'], ['description', 'Meta Description']]) {
  for (const [index, first] of locales.entries()) {
    for (const second of locales.slice(index + 1)) {
      test(`rejects duplicate ${field} for ${first}/${second}`, () => {
        const value = metadata[first][key];
        const duplicate = { ...metadata, [second]: { ...metadata[second], [key]: value } };
        assert.throws(() => verifyMetadata(duplicate), duplicateDiagnostic(field, first, second, value));
      });
    }
  }

  test(`rejects blank required ${field} for English`, () => {
    const blank = { ...metadata, en: { ...metadata.en, [key]: ' \t&nbsp; ' } };
    assert.throws(() => verifyMetadata(blank), new RegExp(`Missing or blank ${field} for locale en`));
  });
}

test('ignores surrounding whitespace when comparing metadata', () => {
  const title = metadata.fr.title;
  const duplicate = { ...metadata, es: { ...metadata.es, title: ` \n${title}\t ` } };
  assert.throws(() => verifyMetadata(duplicate), duplicateDiagnostic('Title', 'fr', 'es', title));
});

test('compares HTML character references and canonically equivalent Unicode', () => {
  const values = {
    ...metadata,
    fr: { ...metadata.fr, description: '  Addons &amp; café  ' },
    de: { ...metadata.de, description: 'Addons &#x26; cafe&#769;' },
  };
  assert.throws(() => verifyMetadata(values), duplicateDiagnostic('Meta Description', 'fr', 'de', 'Addons & café'));
});

test('keeps diacritics, case, punctuation and literal ampersand references in comparisons', () => {
  verifyMetadata({
    en: { ...metadata.en, title: 'Café &amp; Addons' },
    fr: { ...metadata.fr, title: 'Cafe &amp; Addons' },
    de: { ...metadata.de, title: 'café &amp; Addons' },
    es: { ...metadata.es, title: 'Café &amp; Addons!' },
    uk: { ...metadata.uk, title: 'Café &amp;amp; Addons' },
  });
});

const italian = { title: 'ESO Addons Manager per giocatori', description: 'Gestisci le tue estensioni.' };

test('accepts an additional locale with unique homepage metadata', () => {
  verifyMetadata({ ...metadata, it: italian });
});

test('checks an additional locale for metadata duplicates', () => {
  const description = metadata.uk.description;
  assert.throws(
    () => verifyMetadata({ ...metadata, it: { ...italian, description } }),
    duplicateDiagnostic('Meta Description', 'uk', 'it', description),
  );
});
