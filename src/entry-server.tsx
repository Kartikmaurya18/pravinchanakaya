// Used only by scripts/build.mjs, which turns every page into a ready HTML file.
import React from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';
import { renderHead } from './head';
import { pages } from './routes';

/** Maps each output file to the parts that go into the index.html template. */
export function renderFiles() {
  return pages.map((page) => ({
    file: `${page.path.slice(1)}index.html`,
    lang: page.lang,
    head: renderHead(page),
    body: renderToString(<App page={page} />)
  }));
}
