import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { lstat, readFile } from 'node:fs/promises';
import sharp from 'sharp';

// Search Console expects this exact file at the site root. Astro copies public/ to dist/.
const googleFile = 'googlee6da07330fe54382.html';

async function readVerificationFile(directory, expectedPath) {
  const file = new URL(googleFile, directory);
  try {
    const info = await lstat(file);
    if (!info.isFile()) throw new Error('expected a regular file');
    const content = await readFile(file);
    if (content.length === 0) throw new Error('file is empty');
    return content;
  } catch (error) {
    const reason = error.code === 'ENOENT' ? 'file is missing' : error.message;
    throw new Error(`Google Search Console verification failed for ${expectedPath}: ${reason}.`, { cause: error });
  }
}

export async function verifyGoogleFile(dist, publicDir) {
  const sourcePath = `public/${googleFile}`;
  const artifactPath = `dist/${googleFile}`;
  const actual = await readVerificationFile(dist, artifactPath);
  const source = await readVerificationFile(publicDir, sourcePath);
  if (source.toString('utf8').trim() !== `google-site-verification: ${googleFile}`) {
    throw new Error(`Google Search Console verification failed for ${sourcePath}: invalid verification text.`);
  }
  if (!actual.equals(source)) {
    throw new Error(`Google Search Console verification failed for ${artifactPath}: content differs from ${sourcePath}.`);
  }
}

export function verifySitemap(xml, expectedUrls) {
  const urlset = xml.match(/^<\?xml version="1\.0" encoding="UTF-8"\?>\s*<urlset xmlns="http:\/\/www\.sitemaps\.org\/schemas\/sitemap\/0\.9">([\s\S]*)<\/urlset>\s*$/);
  assert.ok(urlset, 'Expected a UTF-8 sitemap.xml with the Sitemap protocol urlset namespace.');
  const entry = /<url>\s*<loc>([^<]+)<\/loc>\s*<\/url>/g;
  assert.equal(urlset[1].replace(entry, '').trim(), '', 'Unexpected markup in sitemap.xml urlset.');
  const urls = [...urlset[1].matchAll(entry)].map(([, url]) => url);
  assert.deepEqual(urls, expectedUrls, 'sitemap.xml must list the canonical locale URLs once each.');
}

export async function verifyFavicons(dist, publicDir) {
  const brandPath = 'brand/favicon.ico';
  const [root, brand, source] = await Promise.all([
    readFile(new URL('favicon.ico', dist)),
    readFile(new URL(brandPath, dist)),
    readFile(new URL(brandPath, publicDir)),
  ]);

  const label = 'dist/favicon.ico';
  assert.ok(root.length >= 6 && root.readUInt32LE(0) === 0x00010000, `${label}: invalid ICO signature.`);
  const count = root.readUInt16LE(4);
  const directoryEnd = 6 + count * 16;
  assert.ok(count > 0 && directoryEnd < root.length, `${label}: invalid ICO directory.`);
  for (let entry = 6; entry < directoryEnd; entry += 16) {
    const size = root.readUInt32LE(entry + 8);
    const offset = root.readUInt32LE(entry + 12);
    assert.ok(size > 0 && offset >= directoryEnd && offset + size <= root.length, `${label}: invalid ICO frame range.`);
    const frame = root.subarray(offset, offset + size);
    // The existing brand ICO stores PNG frames.
    assert.equal(frame.subarray(0, 8).toString('hex'), '89504e470d0a1a0a', `${label}: expected an embedded PNG frame.`);
    const { info } = await sharp(frame).raw().toBuffer({ resolveWithObject: true });
    assert.deepEqual([info.width, info.height], [root[entry] || 256, root[entry + 1] || 256], `${label}: ICO frame dimensions differ from the directory.`);
  }

  const digest = (buffer) => createHash('sha256').update(buffer).digest('hex');
  assert.equal(digest(root), digest(brand), `${label} must match dist/${brandPath}.`);
  assert.equal(digest(brand), digest(source), `dist/${brandPath} must match public/${brandPath}.`);
}

function structuredNodes(value, inheritedContext) {
  if (Array.isArray(value)) return value.flatMap((entry) => structuredNodes(entry, inheritedContext));
  if (!value || typeof value !== 'object') return [];
  const context = value['@context'] ?? inheritedContext;
  return [{ node: value, context }, ...structuredNodes(value['@graph'], context)];
}

export function verifyStructuredData(html, path, site) {
  const blocks = [...html.matchAll(/<script\b(?=[^>]*\stype\s*=\s*(?:"application\/ld\+json"|'application\/ld\+json'|application\/ld\+json(?=\s|>)))[^>]*>([\s\S]*?)<\/script\s*>/gi)]
    .map(([markup, body]) => {
      let data;
      try {
        data = JSON.parse(body);
      } catch (error) {
        throw new Error(`${path}: invalid JSON-LD.`, { cause: error });
      }
      assert.ok(data && typeof data === 'object', `${path}: JSON-LD must contain an object or array.`);
      return { markup, data };
    });
  const nodes = blocks.flatMap(({ data }) => structuredNodes(data));
  const entities = (type) => nodes.filter(({ node }) => [node['@type']].flat()
    .some((value) => value === type || value === `https://schema.org/${type}` || value === `http://schema.org/${type}`));

  const applications = entities('SoftwareApplication');
  assert.equal(applications.length, 1, `${path}: expected exactly one SoftwareApplication.`);
  const websites = entities('WebSite');
  if (path !== '/') {
    assert.equal(websites.length, 0, `${path}: WebSite belongs only on the root homepage.`);
    return { software: applications[0].node };
  }

  assert.equal(websites.length, 1, `${path}: expected exactly one WebSite.`);
  const { node: website, context } = websites[0];
  assert.equal(context, 'https://schema.org', 'WebSite must use the Schema.org context.');
  assert.equal(website.name, 'ESO Addons Manager', 'WebSite name must match the site brand.');
  assert.equal(website.url, site.href, 'WebSite url must match the canonical root.');
  assert.equal(website['@id'], new URL('#website', site).href, 'WebSite @id must identify the canonical website.');
  const standaloneWebsiteScript = blocks.find(({ data }) => data === website)?.markup;
  return { software: applications[0].node, standaloneWebsiteScript };
}

const namedReferences = new Map([
  ['amp', '&'], ['lt', '<'], ['gt', '>'], ['quot', '"'], ['apos', "'"], ['nbsp', '\u00a0'],
]);

function normalizeMetadata(value) {
  // Decode Astro's escapes in one pass so escaped literal references stay literal.
  return value.replace(/&(?:([a-z]+)|#(\d+)|#[xX]([\da-fA-F]+));/g, (reference, name, decimal, hex) => {
    if (name) return namedReferences.get(name) ?? reference;
    const codePoint = Number.parseInt(hex ?? decimal, hex ? 16 : 10);
    if (codePoint === 0 || codePoint > 0x10ffff || (codePoint >= 0xd800 && codePoint <= 0xdfff)) return '\ufffd';
    return String.fromCodePoint(codePoint);
  }).trim().normalize('NFC');
}

export function verifyHomepageMetadata(pages) {
  const fields = [
    { name: 'Title', pattern: /<title\b[^>]*>([^<]*)<\/title>/i, seen: new Map() },
    { name: 'Meta Description', pattern: /<meta\b(?=[^>]*\sname="description")(?=[^>]*\scontent="([^"]*)")[^>]*>/i, seen: new Map() },
  ];

  for (const { locale, path, html } of pages) {
    const head = html.match(/<head\b[^>]*>([\s\S]*?)<\/head>/i)?.[1] ?? '';
    for (const { name, pattern, seen } of fields) {
      const value = normalizeMetadata(head.match(pattern)?.[1] ?? '');
      if (!value) throw new Error(`SEO validation failed. Missing or blank ${name} for locale ${locale} (${path}).`);
      const previous = seen.get(value);
      if (previous) {
        throw new Error([
          `SEO validation failed. Duplicate ${name} detected. Homepage metadata must be unique across locales.`,
          `Locales: ${previous.locale}, ${locale}`,
          `URLs: ${previous.path}, ${path}`,
          `Value: ${value}`,
        ].join('\n'));
      }
      seen.set(value, { locale, path });
    }
  }
}
