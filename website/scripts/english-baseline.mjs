import { createHash } from 'node:crypto';
import { readdir, readFile } from 'node:fs/promises';

export async function englishEditorialDigest() {
  const directory = new URL('../src/content/en/', import.meta.url);
  const paths = (await readdir(directory, { recursive: true }))
    .map((path) => path.replaceAll('\\', '/'))
    .filter((path) => /\.(json|md)$/.test(path))
    .sort();
  const files = await Promise.all(paths.map(async (path) => {
    const text = await readFile(new URL(path, directory), 'utf8');
    return [path, text.replaceAll('\r\n', '\n')];
  }));
  return createHash('sha256').update(JSON.stringify(files)).digest('hex');
}

export function englishPageDigest(html, includeRelease = false) {
  let page = html
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/g, '')
    .replace(/<script\b(?![^>]*type="application\/ld\+json")[^>]*>[\s\S]*?<\/script>/g, '')
    .replace(/\sdata-astro-cid-[a-z\d]+(?:="[^"]*")?/g, '')
    .replace(/<link\b(?=[^>]*\brel="alternate")(?=[^>]*\bhreflang=)[^>]*>/g, '')
    .replace(/<details\b[^>]*\bdata-language-switcher\b[^>]*>[\s\S]*?<\/details>/g, '')
    .replace(/<div class="header-actions">\s*(<nav[\s\S]*?<\/nav>)\s*<\/div>/g, '$1')
    .replace(/© \d{4}(?= ESO Addons Manager website contributors)/g, '© YEAR');

  if (!includeRelease) {
    // The release section starts with static platform notes followed by the live release or fallback.
    page = page
      .replace(/(<ul class="card-grid card-grid--three-sm platform-notes"[^>]*>[\s\S]*?<\/ul>)[\s\S]*?(<\/section>)/, '$1$2')
      .replace(/,"softwareVersion":"[^"]*"/, '');
  }

  return createHash('sha256').update(page.replace(/>\s+</g, '><').trim()).digest('hex');
}
