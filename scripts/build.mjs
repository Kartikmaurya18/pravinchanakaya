// Builds the site, then writes one ready HTML file for every page in src/routes.ts, and the sitemap.
// Usage: node scripts/build.mjs [output folder, default "dist"]
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'vite';

const outDir = resolve(process.argv[2] ?? 'dist');
const serverDir = resolve('node_modules', '.prerender', String(process.pid));

await build({ build: { outDir, emptyOutDir: true } });
await build({
  logLevel: 'warn',
  build: {
    ssr: 'src/entry-server.tsx',
    outDir: serverDir,
    copyPublicDir: false,
    rollupOptions: { output: { entryFileNames: 'entry.mjs' } }
  },
  ssr: { noExternal: ['@emailjs/browser', 'lucide-react'] }
});

try {
  const { renderFiles, renderSitemap } = await import(pathToFileURL(join(serverDir, 'entry.mjs')).href);
  const template = await readFile(join(outDir, 'index.html'), 'utf8');
  for (const marker of ['<html lang="en">', '<!--head-->', '<!--app-->']) {
    if (!template.includes(marker)) throw new Error(`index.html has lost its ${marker} marker`);
  }

  const files = renderFiles();
  for (const { file, lang, head, body } of files) {
    // Replacer functions, so "$" in page text is never treated as a pattern
    const html = template
      .replace('<html lang="en">', () => `<html lang="${lang}">`)
      .replace('<!--head-->', () => head)
      .replace('<!--app-->', () => body);
    const path = join(outDir, file);
    await mkdir(dirname(path), { recursive: true });
    await writeFile(path, html);
  }
  await writeFile(join(outDir, 'sitemap.xml'), renderSitemap());
  console.log(`Wrote ${files.length} pages to ${outDir}`);
} finally {
  await rm(serverDir, { recursive: true, force: true });
}
