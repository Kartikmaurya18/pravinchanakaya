import React from 'react';
import { DaamCalculator } from '../components/DaamCalculator';
import { IconCards, IconSteps, SectionHead } from '../components/IconCards';
import { PhotoGrid } from '../components/PhotoGrid';
import { ProductPage } from '../components/ProductPage';
import { SendList } from '../components/SendList';
import { products } from '../config/prices';
import { productText } from '../content/products';
import { useLang, useLocalPath } from '../i18n';

export function BoundaryWall() {
  const lang = useLang();
  const t = productText[lang].boundaryWall;
  const local = useLocalPath();
  const [factoryBefore, factoryLink, factoryAfter] = t.factory;
  const [lengthBefore, lengthLink, lengthAfter] = t.length;

  return (
    <ProductPage
      product="boundary-wall"
      calculator={<DaamCalculator />}
      jumps={t.jumps}
      heading={t.heading}
      intro={t.intro}
      photo={{ name: 'img3', alt: t.heroAlt }}
    >
      <section className="section" id="how">
        <div className="wrap">
          <SectionHead heading={t.howHeading} intro={t.howLead} />
          <IconSteps items={t.howSteps} />
          <p className="section-note">{t.howText}</p>
        </div>
      </section>
      <section className="section section-concrete" id="where">
        <div className="wrap">
          <SectionHead heading={t.whereHeading} />
          <IconCards items={t.where} columns={4} />
          <p className="section-note">
            {factoryBefore}
            <a href={local('/products/industrial-wall/')}>{factoryLink}</a>
            {factoryAfter}
          </p>
        </div>
      </section>
      <section className="section" id="compare">
        <div className="wrap">
          <h2>{t.compareHeading}</h2>
          {/* Browsers forget that this is a table when CSS lays it out for phones, so the roles are written out */}
          <table className="compare" role="table">
            <thead role="rowgroup">
              <tr role="row">
                <td role="cell" />
                <th role="columnheader" scope="col">
                  {t.comparePrecast}
                </th>
                <th role="columnheader" scope="col">
                  {t.compareBrick}
                </th>
              </tr>
            </thead>
            <tbody role="rowgroup">
              {t.compare.map(([label, precast, brick]) => (
                <tr role="row" key={label}>
                  <th role="rowheader" scope="row">
                    {label}
                  </th>
                  <td role="cell">{precast}</td>
                  <td role="cell">{brick}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <PhotoGrid id="photos" heading={t.photosHeading} photos={t.photos} brick />
      <section className="section section-concrete">
        <div className="wrap">
          <SendList heading={t.needHeading} items={t.need} product={products['boundary-wall'].name[lang]}>
            <p className="send-note">
              {lengthBefore}
              <a href={local('/boundary-wall-price/')}>{lengthLink}</a>
              {lengthAfter}
            </p>
          </SendList>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <SectionHead heading={t.beforeHeading} />
          <IconCards items={t.before} columns={3} />
        </div>
      </section>
    </ProductPage>
  );
}
