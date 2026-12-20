import React from 'react';
import { ArrowRight } from 'lucide-react';
import { CallToAction, ContactButtons } from '../components/ContactButtons';
import { IconCards, IconSteps, SectionHead } from '../components/IconCards';
import { Photo } from '../components/Photo';
import { PageHero } from '../components/ProductPage';
import { ADDRESS_LINES, HOURS_LINES } from '../config/business';
import { PHONE_MAIN, PHONE_SECOND } from '../config/contact';
import { PHOTO_SIZES } from '../config/photos';
import { products } from '../config/prices';
import { productPages } from '../config/productPages';
import { about } from '../content/about';
import { useLang, useLocalPath } from '../i18n';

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
          <SectionHead heading={t.whatHeading} intro={t.whatIntro} />
          <IconSteps items={t.work} />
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
          <SectionHead heading={t.checkHeading} intro={t.checkIntro} />
          <IconCards items={t.checks} columns={2} />

          <div className="visit">
            <div className="visit-intro">
              <h3>{t.visitHeading}</h3>
              <p>{t.visitText}</p>
              {[PHONE_MAIN, PHONE_SECOND].map(({ href, label }) => (
                <a key={href} href={href} className="visit-phone">
                  {label}
                </a>
              ))}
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
