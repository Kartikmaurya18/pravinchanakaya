import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import './styles/fonts.css';
import './styles/site.css';
import App from './App';
import { findPage } from './routes';
import { initAnalytics } from './utils/analytics';

initAnalytics();

const root = document.getElementById('root')!;
const page = findPage(window.location.pathname);
const app = <App page={page} />;

// Built pages already contain their HTML, language and title. The dev server starts from an empty page.
if (root.firstElementChild) hydrateRoot(root, app);
else {
  document.documentElement.lang = page.lang;
  document.title = page.title;
  createRoot(root).render(app);
}
