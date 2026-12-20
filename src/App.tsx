import React from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { MobileContactBar } from './components/MobileContactBar';
import { phonesOn } from './config/contact';
import { strings } from './content/strings';
import { LangProvider } from './i18n';
import type { Page } from './routes';

export default function App({ page }: { page: Page }) {
  const t = strings[page.lang];
  const phones = phonesOn(page.path === t.homeHref);
  return (
    <LangProvider value={page.lang}>
      <a href="#main" className="skip-link">
        {t.skip}
      </a>
      <Header page={page} phones={phones} />
      <main id="main">
        {page.crumb && (
          <div className="crumbs">
            <nav className="wrap breadcrumb" aria-label={t.breadcrumb}>
              <a href={t.homeHref}>{t.home}</a>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{page.crumb}</span>
            </nav>
          </div>
        )}
        <page.Component />
      </main>
      <Footer phones={phones} />
      <MobileContactBar path={page.path} />
    </LangProvider>
  );
}
