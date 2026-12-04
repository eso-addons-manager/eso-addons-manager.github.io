import assert from 'node:assert/strict';
import { copyFile, mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, sep } from 'node:path';
import { test } from 'node:test';
import { pathToFileURL } from 'node:url';
import { verifyFavicons, verifyGoogleFile, verifyHomepageMetadata, verifySitemap, verifyStructuredData } from '../scripts/seo-checks.mjs';
import { localePath, locales } from '../src/data/locales.ts';

const googleFile = 'googlee6da07330fe54382.html';
const publicDir = new URL('../public/', import.meta.url);
const originalIcon = await readFile(new URL('brand/favicon.ico', publicDir));
const alteredIcon = Buffer.concat([originalIcon, Buffer.from([0])]);

const faviconCases = [
  ['identical copies', originalIcon, originalIcon],
  ['missing root ICO', null, originalIcon, /ENOENT.*favicon\.ico/],
  ['missing brand ICO', originalIcon, null, /ENOENT.*brand[\\/]+favicon\.ico/],
  ['HTML payload', Buffer.from('<!doctype html><title>Not Found</title>'), originalIcon, /invalid ICO signature/],
  ['truncated ICO', originalIcon.subarray(0, -1), originalIcon, /invalid ICO frame range/],
  ['different brand ICO', originalIcon, Buffer.from('different'), /must match dist\/brand\/favicon\.ico/],
  ['both built copies differ from the source', alteredIcon, alteredIcon, /must match public\/brand\/favicon\.ico/],
];

for (const [label, root, brand, expectedError] of faviconCases) {
  test(`build favicon: ${label}`, async (context) => {
    const directory = await mkdtemp(join(tmpdir(), 'eso-build-favicon-'));
    context.after(() => rm(directory, { recursive: true, force: true }));
    const dist = pathToFileURL(`${directory}${sep}`);
    await mkdir(new URL('brand/', dist));
    if (root) await writeFile(new URL('favicon.ico', dist), root);
    if (brand) await writeFile(new URL('brand/favicon.ico', dist), brand);
    if (expectedError) await assert.rejects(verifyFavicons(dist, publicDir), expectedError);
    else await verifyFavicons(dist, publicDir);
  });
}

const site = new URL('https://eso-addons-manager.github.io/');
const canonicalUrls = locales.map((locale) => new URL(localePath(locale), site).href);
const sitemap = (urls) => `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((url) => `  <url><loc>${url}</loc></url>`).join('\n')}
</urlset>`;

test('accepts the canonical locale sitemap', () => {
  verifySitemap(sitemap(canonicalUrls), canonicalUrls);
});

test('rejects a missing sitemap URL', () => {
  assert.throws(() => verifySitemap(sitemap(canonicalUrls.slice(1)), canonicalUrls), /canonical locale URLs/);
});

test('rejects duplicate sitemap URLs', () => {
  const duplicated = [...canonicalUrls.slice(0, -1), canonicalUrls[0]];
  assert.throws(() => verifySitemap(sitemap(duplicated), canonicalUrls), /canonical locale URLs/);
});

test('rejects a sitemap with the wrong namespace or invalid entry nesting', () => {
  const valid = sitemap(canonicalUrls);
  assert.throws(() => verifySitemap(valid.replace('/0.9', '/1.0'), canonicalUrls), /urlset namespace/);
  assert.throws(() => verifySitemap(valid.replace('</loc>', '</link>'), canonicalUrls), /Unexpected markup/);
});

const website = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': new URL('#website', site).href,
  url: site.href,
  name: 'ESO Addons Manager',
};
const software = { '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: 'ESO Addons Manager' };
const script = (value) => `<script type="application/ld+json">${JSON.stringify(value)}</script>`;

test('accepts separate WebSite and SoftwareApplication scripts on the root homepage', () => {
  assert.deepEqual(verifyStructuredData(script(software) + script(website), '/', site), {
    software, standaloneWebsiteScript: script(website),
  });
});

test('finds JSON-LD entities in arrays and graphs with inherited context', () => {
  const siteNode = { ...website };
  delete siteNode['@context'];
  const html = script([{ '@context': 'https://schema.org', '@graph': [siteNode, software] }]);
  assert.deepEqual(verifyStructuredData(html, '/', site).software, software);
});

test('accepts a localized SoftwareApplication without another WebSite', () => {
  assert.deepEqual(verifyStructuredData(script(software), '/fr/', site).software, software);
});

const invalidStructuredData = [
  ['absent WebSite', script(software), '/', /exactly one WebSite/],
  ['wrong name', script(software) + script({ ...website, name: 'GitHub' }), '/', /WebSite name/],
  ['wrong URL', script(software) + script({ ...website, url: new URL('fr/', site).href }), '/', /WebSite url/],
  ['wrong identifier', script(software) + script({ ...website, '@id': 'https://example.com/#website' }), '/', /WebSite @id/],
  ['wrong context', script(software) + script({ ...website, '@context': 'https://example.com' }), '/', /Schema.org context/],
  ['duplicate WebSite', script(website) + script({ '@graph': [{ ...website, '@type': ['Thing', 'https://schema.org/WebSite'] }, software] }), '/', /exactly one WebSite/],
  ['invalid JSON-LD', script(software) + '<script nonce="example" type=\'application/ld+json\'>{broken</script>', '/', /invalid JSON-LD/],
  ['missing SoftwareApplication', script(website), '/', /exactly one SoftwareApplication/],
  ['localized WebSite', script(software) + script(website), '/uk/', /only on the root homepage/],
];

for (const [label, html, path, expectedError] of invalidStructuredData) {
  test(`structured data: rejects ${label}`, () => {
    assert.throws(() => verifyStructuredData(html, path, site), expectedError);
  });
}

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
