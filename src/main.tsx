import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import '@fontsource/anek-devanagari/800.css';
import '@fontsource/mukta/400.css';
import '@fontsource/mukta/700.css';
import './styles/site.css';
import App from './App';
import { findPage } from './routes';
import { initAnalytics } from './utils/analytics';

initAnalytics();

const root = document.getElementById('root')!;
const app = <App page={findPage(window.location.pathname)} />;

// Built pages already contain their HTML. The dev server starts from an empty page.
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);
