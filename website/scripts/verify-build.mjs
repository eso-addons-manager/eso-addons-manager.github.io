import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';
import { parseReleaseSnapshot } from '../src/data/github.ts';
import { defaultLocale, localeInfo, localePath, locales } from '../src/data/locales.ts';
import { englishEditorialDigest, englishPageDigest } from './english-baseline.mjs';

const dist = new URL('../dist/', import.meta.url);
const site = new URL('https://eso-addons-manager.github.io/');
const read = (path) => readFile(new URL(path, dist), 'utf8');
const [home, notFound, sitemap, robots, releaseData] = await Promise.all([
  read('index.html'), read('404.html'), read('sitemap.xml'), read('robots.txt'), read('_data/releases.json'),
]);

const canonical = [...home.matchAll(/<link\b[^>]*\brel="canonical"[^>]*>/g)]
  .map(([tag]) => tag.match(/\bhref="([^"]+)"/)?.[1]);
assert.deepEqual(canonical, [site.href], 'The homepage must have exactly one canonical root URL.');
assert.match(notFound, /<meta\b[^>]*name="robots"[^>]*content="noindex[, "][^>]*>/);
const urls = locales.map((locale) => new URL(localePath(locale), site).href);
assert.deepEqual([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => url), urls);
assert.ok(robots.split(/\r?\n/).includes(`Sitemap: ${new URL('/sitemap.xml', site).href}`));

const snapshot = parseReleaseSnapshot(JSON.parse(releaseData));
if (process.env.GITHUB_SHA) assert.equal(snapshot.siteSha, process.env.GITHUB_SHA, 'Release data must match the build commit.');

// Compare the rendered baseline on identical editorial input. CMS edits can still ship normally.
const baselineContent = await englishEditorialDigest() === 'f41cd104b614e6f3893e88282a572356fcd7d4917f79fae06bb8112cfd59ac2c';
if (baselineContent) {
  assert.equal(englishPageDigest(home), '0f6534ddec698889f4402be9b8f51dcadc6973d42244b6aeef6a23d221191ffa', 'English homepage differs from Astro Content Baseline v1.1.');
  assert.equal(englishPageDigest(notFound), 'b86e8cfb681ca1cb6710c6ffb5121f1775a5551fe38c043333dcef92570b0337', 'English 404 differs from Astro Content Baseline v1.1.');
  if (snapshot.fingerprint === '37e68f40162461019a52b3b7cfcb16039219426e26c6488da08759527475a146') {
    assert.equal(englishPageDigest(home, true), '2a2fd551c70bd651368a1f30a42e8b2f2f1ca38a99f0160fe583559f7c0de81b', 'English release display differs from Astro Content Baseline v1.1.');
  }
}

const pages = await Promise.all(locales.map(async (locale) => {
  const path = localePath(locale);
  const prefix = path.slice(1);
  return {
    locale,
    path,
    html: prefix ? await read(`${prefix}index.html`) : home,
    error: prefix ? await read(`${prefix}404/index.html`) : notFound,
  };
}));

const findIds = (html) => [...html.matchAll(/\sid="([^"]+)"/g)].map(([, id]) => id);
const findSections = (html) => [...html.matchAll(/<section\b[^>]*\bid="([^"]+)"/g)].map(([, id]) => id);
const findPackages = (html) => [...html.matchAll(/<a\b(?=[^>]*class="package-link\b)[^>]*\bhref="([^"]+)"/g)].map(([, href]) => href);
const structuredData = (html) => JSON.parse(html.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)[1]);
const byPath = new Map(pages.map(({ path, html }) => [path, new Set(findIds(html))]));
const languages = [...locales, 'x-default'];
const attributes = (htmlTags, ...names) => htmlTags.map(([tag]) => names.map((name) => tag.match(new RegExp(`\\s${name}="([^"]+)"`))?.[1]));

for (const { locale, path, html, error } of pages) {
  for (const page of [html, error]) assert.match(page, new RegExp(`<html lang="${locale}"`));
  assert.match(error, /<meta\b[^>]*name="robots"[^>]*content="noindex[, "][^>]*>/);
  assert.deepEqual(attributes([...html.matchAll(/<link rel="canonical"[^>]*>/g)], 'href'), [[new URL(path, site).href]]);
  assert.deepEqual(findSections(html), findSections(home), `${locale}: section order and IDs`);
  assert.deepEqual(findPackages(html), findPackages(home), `${locale}: package URLs and order`);

  if (locales.length > 1) {
    const alternates = attributes([...html.matchAll(/<link rel="alternate" hreflang="[^"]+"[^>]*>/g)], 'hreflang', 'href');
    assert.deepEqual(alternates, languages.map((language) => [language, new URL(localePath(language === 'x-default' ? defaultLocale : language), site).href]));
    const links = attributes([...html.matchAll(/<a\b[^>]*\bhreflang="[^"]+"[^>]*>/g)], 'hreflang', 'href', 'lang', 'aria-current');
    assert.deepEqual(links, locales.map((language) => [language, localePath(language), language, language === locale ? 'true' : undefined]));
  }
  if (locale !== defaultLocale) {
    assert.match(html, new RegExp(`<meta property="og:locale" content="${localeInfo[locale].ogLocale}"`));
    assert.notEqual(html.match(/<title>([^<]+)<\/title>/)?.[1], home.match(/<title>([^<]+)<\/title>/)?.[1], `${locale}: page title`);
    for (const name of ['description', 'twitter:title', 'twitter:description', 'og:title', 'og:description']) {
      const key = name.startsWith('og:') ? 'property' : 'name';
      const selector = new RegExp(`<meta ${key}="${name}" content="([^"]+)"`);
      assert.ok(html.match(selector)?.[1] && html.match(selector)?.[1] !== home.match(selector)?.[1], `${locale}: ${name}`);
    }
    const data = structuredData(html);
    assert.equal(data.inLanguage, locale);
    assert.equal(data.url, new URL(path, site).href);
    assert.notEqual(data.description, structuredData(home).description);
  }
}

const assets = new Set();
for (const { path: pagePath, html: homePage, error } of pages) for (const html of [homePage, error]) {
  const candidates = [...html.matchAll(/\s(?:href|src)="([/#][^"\s]*)"/g)].map(([, path]) => path);
  for (const [, srcset] of html.matchAll(/\ssrcset="([^"]+)"/g)) {
    candidates.push(...srcset.split(',').map((source) => source.trim().split(/\s+/, 1)[0]));
  }
  for (const path of candidates) {
    const url = new URL(path, new URL(pagePath, site));
    assert.equal(url.origin, site.origin, `Expected a local artifact path: ${path}`);
    if (url.hash) {
      const ids = path.startsWith('#') ? new Set(findIds(html)) : byPath.get(url.pathname);
      assert.ok(ids?.has(decodeURIComponent(url.hash.slice(1))), `Missing anchor for ${pagePath}: ${path}`);
    } else if (!byPath.has(url.pathname)) {
      assets.add(url.pathname.slice(1));
    }
  }
}

await Promise.all([...assets].map(async (path) => {
  assert.ok((await stat(new URL(path, dist))).isFile(), `Missing static artifact file: ${path}`);
}));
console.log(`Verified ${pages.length * 2} pages, crawler files, release data and ${assets.size} referenced static files.`);
console.log(baselineContent ? 'Verified English HTML against Astro Content Baseline v1.1.' : 'English editorial input differs from Astro Content Baseline v1.1.');
