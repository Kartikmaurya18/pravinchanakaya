import React, { useEffect, useRef } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import logo from '../assets/images/logo.webp';
import { BUSINESS_NAME } from '../config/business';
import { PHONE_MAIN } from '../config/contact';
import { useStrings } from '../i18n';
import type { Page } from '../routes';

export function Header({ page, phones }: { page: Page; phones: (typeof PHONE_MAIN)[] }) {
  const t = useStrings();

  // A tap outside the menu closes it without any script (see .nav-mobile in site.css). This adds the Escape key.
  const menu = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape' || !menu.current?.open) return;
      menu.current.open = false;
      menu.current.querySelector('summary')?.focus();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  const links = t.nav.map(({ label, href }) => (
    <a key={href} href={href} aria-current={href === page.path ? 'page' : undefined}>
      {label}
    </a>
  ));

  // A short label keeps the business name roomy; the full name is still read out
  const { label, short, lang, home } = t.otherLang;
  const langLink = (
    <a href={page.alternate ?? home} lang={lang} hrefLang={lang} className="lang-link" aria-label={short === label ? undefined : `${short}, ${label}`}>
      {short}
    </a>
  );

  const phoneButtons = (
    <div className="phones">
      {phones.map((phone) => (
        <a key={phone.href} href={phone.href} className={`button ${phone === PHONE_MAIN ? 'button-brick' : 'button-outline'}`}>
          <Phone aria-hidden="true" />
          {phone.label}
        </a>
      ))}
    </div>
  );

  return (
    <header className="site-header" data-track="header">
      <div className="wrap site-header-row">
        <a href={t.homeHref} className="brand">
          <img src={logo} alt="" width={48} height={48} />
          <span className="brand-name">{BUSINESS_NAME}</span>
        </a>
        <nav className="nav-desktop" aria-label={t.menu}>
          {links}
          {langLink}
          {phoneButtons}
        </nav>
        {/* details/summary opens without JavaScript */}
        <div className="nav-phone">
          {langLink}
          <details className="nav-mobile" ref={menu}>
            <summary aria-label={t.menu}>
              <Menu aria-hidden="true" />
              <X aria-hidden="true" />
            </summary>
            <nav aria-label={t.menu} onClick={() => menu.current?.removeAttribute('open')}>
              {links}
              {phoneButtons}
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
