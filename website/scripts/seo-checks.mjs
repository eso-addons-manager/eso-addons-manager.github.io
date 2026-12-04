import { lstat, readFile } from 'node:fs/promises';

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
