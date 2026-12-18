import React from 'react';
import { ArrowRight, Eye, Factory, FileText, MapPin, Ruler, Truck, Wrench } from 'lucide-react';
import { CallToAction, ContactButtons } from '../components/ContactButtons';
import { Photo } from '../components/Photo';
import { PageHero } from '../components/ProductPage';
import { ADDRESS_LINES, HOURS_LINES } from '../config/business';
import { PHONE_MAIN } from '../config/contact';
import { PHOTO_SIZES } from '../config/photos';
import { products } from '../config/prices';
import { productPages } from '../config/productPages';
import { about } from '../content/about';
import { useLang, useLocalPath } from '../i18n';

const ICONS = { cast: Factory, deliver: Truck, fit: Wrench, see: Eye, measure: Ruler, visit: MapPin, paper: FileText };

export function About() {
  const lang = useLang();
  const local = useLocalPath();
  const t = about[lang];

  return (
    <>
      <PageHero heading={t.heading} intro={t.intro} photo={{ name: 'img13', alt: t.heroAlt }}>
        <ContactButtons />
      </PageHero>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <h2>{t.whatHeading}</h2>
            <p className="lead">{t.whatIntro}</p>
          </div>
          <ol className="process">
            {t.work.map(({ icon, title, text }) => {
              const Icon = ICONS[icon];
              return (
                <li key={title}>
                  <span className="icon-badge" aria-hidden="true">
                    <Icon />
                  </span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <section className="section section-concrete">
        <div className="wrap">
          <h2>{t.makeHeading}</h2>
          <div className="tiles">
            {t.make.map(({ key, photo, text, alt }) => {
              const href = productPages[key];
              if (!href) return null;
              return (
                <article key={key} className="tile">
                  <Photo name={photo} alt={alt} sizes={PHOTO_SIZES.tile} />
                  <div className="tile-body">
                    <h3>
                      <a href={local(href)}>{products[key].name[lang]}</a>
                    </h3>
                    <p>{text}</p>
                    <span className="tile-more" aria-hidden="true">
                      {t.seeMore}
                      <ArrowRight />
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <h2>{t.checkHeading}</h2>
            <p className="lead">{t.checkIntro}</p>
          </div>
          <ol className="checks">
            {t.checks.map(({ icon, title, text }) => {
              const Icon = ICONS[icon];
              return (
                <li key={title}>
                  <span className="icon-badge" aria-hidden="true">
                    <Icon />
                  </span>
                  <div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                </li>
              );
            })}
          </ol>

          <div className="visit">
            <div className="visit-intro">
              <h3>{t.visitHeading}</h3>
              <p>{t.visitText}</p>
              <a href={PHONE_MAIN.href} className="visit-phone">
                {PHONE_MAIN.label}
              </a>
            </div>
            <div>
              <p className="visit-label">{t.address}</p>
              <address>
                {ADDRESS_LINES.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </address>
            </div>
            <div>
              <p className="visit-label">{t.hours}</p>
              {HOURS_LINES[lang].map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
            <a href={local('/contact/')} className="visit-more">
              {t.allContact}
              <ArrowRight aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <CallToAction />
    </>
  );
}
