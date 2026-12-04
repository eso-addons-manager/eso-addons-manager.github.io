import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';
import { parseReleaseSnapshot } from '../src/data/github.ts';
import { defaultLocale, localeInfo, localePath, locales } from '../src/data/locales.ts';
import { englishEditorialDigest, englishPageDigest } from './english-baseline.mjs';
import { verifyFavicons, verifyGoogleFile, verifyHomepageMetadata, verifySitemap, verifyStructuredData } from './seo-checks.mjs';

const dist = new URL('../dist/', import.meta.url);
const site = new URL('https://eso-addons-manager.github.io/');
const read = (path) => readFile(new URL(path, dist), 'utf8');
const publicDir = new URL('../public/', import.meta.url);
await Promise.all([verifyGoogleFile(dist, publicDir), verifyFavicons(dist, publicDir)]);
const [home, notFound, sitemap, robots, releaseData] = await Promise.all([
  read('index.html'), read('404.html'), read('sitemap.xml'), read('robots.txt'), read('_data/releases.json'),
]);

const canonical = [...home.matchAll(/<link\b[^>]*\brel="canonical"[^>]*>/g)]
  .map(([tag]) => tag.match(/\bhref="([^"]+)"/)?.[1]);
assert.deepEqual(canonical, [site.href], 'The homepage must have exactly one canonical root URL.');
assert.match(notFound, /<meta\b[^>]*name="robots"[^>]*content="noindex[, "][^>]*>/);
const urls = locales.map((locale) => new URL(localePath(locale), site).href);
verifySitemap(sitemap, urls);
assert.ok(robots.split(/\r?\n/).includes(`Sitemap: ${new URL('/sitemap.xml', site).href}`));

const snapshot = parseReleaseSnapshot(JSON.parse(releaseData));
if (process.env.GITHUB_SHA) assert.equal(snapshot.siteSha, process.env.GITHUB_SHA, 'Release data must match the build commit.');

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
verifyHomepageMetadata(pages);
const structuredData = new Map(pages.map(({ html, path }) => [path, verifyStructuredData(html, path, site)]));
const { software: defaultSoftware, standaloneWebsiteScript } = structuredData.get('/');

// Compare the rendered baseline on identical editorial input. CMS edits can still ship normally.
const baselineContent = await englishEditorialDigest() === '8f3db6e748b42c17fbb397637232ba48df185d2665d4de412264268df96a76c9';
if (baselineContent) {
  // Keep the original digest of all markup except the separately verified site name script.
  const baselineHome = standaloneWebsiteScript ? home.replace(standaloneWebsiteScript, '') : home;
  assert.equal(englishPageDigest(baselineHome), '5f1e482e8294e9b3dfdaa3f99e71d6c1f8e612089e1f77993940a6e4eb08bf88', 'English homepage differs from Astro SEO Baseline v1.3.');
  assert.equal(englishPageDigest(notFound), 'b86e8cfb681ca1cb6710c6ffb5121f1775a5551fe38c043333dcef92570b0337', 'English 404 differs from Astro SEO Baseline v1.3.');
  if (snapshot.fingerprint === '37e68f40162461019a52b3b7cfcb16039219426e26c6488da08759527475a146') {
    assert.equal(englishPageDigest(baselineHome, true), '9a9143177b3a29bfcc74143cb8d4a75aa3e00447196d74b6354b1631518686a9', 'English release display differs from Astro SEO Baseline v1.3.');
  }
}

const findIds = (html) => [...html.matchAll(/\sid="([^"]+)"/g)].map(([, id]) => id);
const findSections = (html) => [...html.matchAll(/<section\b[^>]*\bid="([^"]+)"/g)].map(([, id]) => id);
const findPackages = (html) => [...html.matchAll(/<a\b(?=[^>]*class="package-link\b)[^>]*\bhref="([^"]+)"/g)].map(([, href]) => href);
const byPath = new Map(pages.map(({ path, html }) => [path, new Set(findIds(html))]));
const languages = [...locales, 'x-default'];
const attributes = (htmlTags, ...names) => htmlTags.map(([tag]) => names.map((name) => tag.match(new RegExp(`\\s${name}="([^"]+)"`))?.[1]));

for (const { locale, path, html, error } of pages) {
  for (const page of [html, error]) assert.match(page, new RegExp(`<html lang="${locale}"`));
  assert.match(error, /<meta\b[^>]*name="robots"[^>]*content="noindex[, "][^>]*>/);
  assert.deepEqual(attributes([...html.matchAll(/<link rel="canonical"[^>]*>/g)], 'href'), [[new URL(path, site).href]]);
  assert.deepEqual(findSections(html), findSections(home), `${locale}: section order and IDs`);
  assert.deepEqual(findPackages(html), findPackages(home), `${locale}: package URLs and order`);
  const meta = (key, name) => [...html.matchAll(new RegExp(`<meta ${key}="${name}"[^>]*>`, 'g'))];
  const social = (name) => attributes(meta('property', name), 'content').flat();
  assert.deepEqual(social('og:site_name'), ['ESO Addons Manager']);
  assert.deepEqual(social('og:locale'), [localeInfo[locale].ogLocale]);
  assert.deepEqual(social('og:locale:alternate'), locales.filter((language) => language !== locale)
    .map((language) => localeInfo[language].ogLocale));
  const imageAlt = social('og:image:alt');
  assert.equal(imageAlt.length, 1);
  assert.ok(imageAlt[0]);
  assert.deepEqual(attributes(meta('name', 'twitter:image:alt'), 'content').flat(), imageAlt);
  const hero = html.match(/<section\b[^>]*\bid="hero"[^>]*>[\s\S]*?<\/section>/)?.[0] ?? '';
  assert.match(hero, /<a\b[^>]*\bhref="#download"/, `${locale}: Hero links to the local download section`);
  assert.doesNotMatch(hero, /\bhref="\/#download"/);
  const { software: data } = structuredData.get(path);
  assert.equal(data.inLanguage, locale);
  assert.equal(data.url, new URL(path, site).href);
  assert.equal(data.softwareVersion, snapshot.release?.tag);

  if (locales.length > 1) {
    const alternates = attributes([...html.matchAll(/<link rel="alternate" hreflang="[^"]+"[^>]*>/g)], 'hreflang', 'href');
    assert.deepEqual(alternates, languages.map((language) => [language, new URL(localePath(language === 'x-default' ? defaultLocale : language), site).href]));
    const links = attributes([...html.matchAll(/<a\b[^>]*\bhreflang="[^"]+"[^>]*>/g)], 'hreflang', 'href', 'lang', 'aria-current');
    assert.deepEqual(links, locales.map((language) => [language, localePath(language), language, language === locale ? 'true' : undefined]));
  }
  if (locale !== defaultLocale) {
    for (const name of ['twitter:title', 'twitter:description', 'og:title', 'og:description']) {
      const key = name.startsWith('og:') ? 'property' : 'name';
      const selector = new RegExp(`<meta ${key}="${name}" content="([^"]+)"`);
      assert.ok(html.match(selector)?.[1] && html.match(selector)?.[1] !== home.match(selector)?.[1], `${locale}: ${name}`);
    }
    assert.notEqual(data.description, defaultSoftware.description);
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
console.log(`Verified ${pages.length * 2} pages, crawler files, favicons, Google Search Console verification file, release data and ${assets.size} referenced static files.`);
console.log(`Verified unique homepage titles and meta descriptions across ${pages.length} locales.`);
console.log('Verified root WebSite and localized SoftwareApplication structured data.');
console.log(baselineContent ? 'Verified English HTML against Astro SEO Baseline v1.3.' : 'English editorial input differs from Astro SEO Baseline v1.3.');
