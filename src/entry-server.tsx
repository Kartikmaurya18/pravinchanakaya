// Used only by scripts/build.mjs, which turns every page into a ready HTML file.
import React from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';
import { renderHead } from './head';
import { SITE_URL } from './config/business';
import { notFoundPage, pages } from './routes';

/** Maps each output file to the parts that go into the index.html template. */
export function renderFiles() {
  return [...pages, notFoundPage].map((page) => ({
    file: page === notFoundPage ? '404.html' : `${page.path.slice(1)}index.html`,
    lang: page.lang,
    head: renderHead(page),
    body: renderToString(<App page={page} />)
  }));
}

export function renderSitemap() {
  const urls = pages.map(
    ({ path, updated }) => `  <url>\n    <loc>${SITE_URL}${path}</loc>\n    <lastmod>${updated}</lastmod>\n  </url>`
  );
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls,
    '</urlset>',
    ''
  ].join('\n');
}
