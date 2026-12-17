import React, { useRef } from 'react';
import { Menu, Phone } from 'lucide-react';
import { BUSINESS_NAME } from '../config/business';
import { PHONE_MAIN } from '../config/contact';
import { useStrings } from '../i18n';

export function Header({ path }: { path: string }) {
  const t = useStrings();
  const menu = useRef<HTMLDetailsElement>(null);

  const links = t.nav.map(({ label, href }) => (
    <a key={href} href={href} aria-current={href === path ? 'page' : undefined}>
      {label}
    </a>
  ));

  return (
    <header className="site-header" data-track="header">
      <div className="wrap site-header-row">
        <a href={t.homeHref} className="brand">
          <span className="brand-name">{BUSINESS_NAME}</span>
          <span className="brand-tagline">{t.tagline}</span>
        </a>
        <nav className="nav-desktop" aria-label={t.menu}>
          {links}
          <a href={PHONE_MAIN.href} className="button button-brick">
            <Phone aria-hidden="true" />
            {PHONE_MAIN.label}
          </a>
        </nav>
        {/* details/summary opens without JavaScript */}
        <details className="nav-mobile" ref={menu}>
          <summary aria-label={t.menu}>
            <Menu aria-hidden="true" />
          </summary>
          <nav aria-label={t.menu} onClick={() => menu.current?.removeAttribute('open')}>
            {links}
          </nav>
        </details>
      </div>
    </header>
  );
}
