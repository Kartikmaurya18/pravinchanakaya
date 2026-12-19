import React, { useRef } from 'react';
import { Languages, Menu, Phone } from 'lucide-react';
import logo from '../assets/images/logo.webp';
import { BUSINESS_NAME } from '../config/business';
import { PHONE_MAIN } from '../config/contact';
import { useStrings } from '../i18n';
import type { Page } from '../routes';

export function Header({ page }: { page: Page }) {
  const t = useStrings();
  const menu = useRef<HTMLDetailsElement>(null);

  const links = t.nav.map(({ label, href }) => (
    <a key={href} href={href} aria-current={href === page.path ? 'page' : undefined}>
      {label}
    </a>
  ));

  // A short label keeps the business name roomy; the full name is still read out
  const { label, short, lang, home } = t.otherLang;
  const langLink = (
    <a href={page.alternate ?? home} lang={lang} hrefLang={lang} className="lang-link" aria-label={short === label ? undefined : `${short}, ${label}`}>
      <Languages aria-hidden="true" />
      {short}
    </a>
  );

  return (
    <header className="site-header" data-track="header">
      <div className="wrap site-header-row">
        <a href={t.homeHref} className="brand">
          <img src={logo} alt="" width={48} height={48} />
          <span>
            <span className="brand-name">{BUSINESS_NAME}</span>
            <span className="brand-tagline">{t.tagline}</span>
          </span>
        </a>
        <nav className="nav-desktop" aria-label={t.menu}>
          {links}
          {langLink}
          <a href={PHONE_MAIN.href} className="button button-brick">
            <Phone aria-hidden="true" />
            {PHONE_MAIN.label}
          </a>
        </nav>
        {/* details/summary opens without JavaScript */}
        <div className="nav-phone">
          {langLink}
          <details className="nav-mobile" ref={menu}>
            <summary aria-label={t.menu}>
              <Menu aria-hidden="true" />
            </summary>
            <nav aria-label={t.menu} onClick={() => menu.current?.removeAttribute('open')}>
              {links}
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
