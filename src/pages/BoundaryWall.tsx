import React from 'react';
import { Block } from '../components/Block';
import { DaamCalculator } from '../components/DaamCalculator';
import { Photo } from '../components/Photo';
import { ProductPage } from '../components/ProductPage';
import { PHOTO_SIZES } from '../config/photos';

export function BoundaryWall() {
  return (
    <ProductPage
      product="boundary-wall"
      calculator={<DaamCalculator />}
      heading="Precast RCC boundary wall"
      intro="Concrete posts and panels, made at our yard near Varanasi and fitted on your plot. Some people call it a compound wall or a readymade boundary wall. It is the same wall."
      photo={{ name: 'img3', alt: 'Precast boundary wall running along a green field' }}
    >
      <section className="section">
        <div className="wrap">
          <Block heading="How the wall is built">
            <p className="lead">
              RCC means concrete with steel inside it. The posts stand in a footing in the ground. The panels slide into
              grooves in the posts, one on top of another, until the wall reaches the height you want.
            </p>
            <p>
              The posts and panels are already cast when they reach you. Most of the work on your plot is the footing,
              setting the posts straight, and placing the panels.
            </p>
          </Block>
          <Block heading="Where people use it">
            <ul className="ticks">
              <li>Around a new plot, to mark and protect the boundary</li>
              <li>Around houses and farmhouses</li>
              <li>Around farms and orchards</li>
              <li>Around schools, godowns and other open ground</li>
            </ul>
            <p>
              For a factory or another large site, see the <a href="/products/industrial-wall/">industrial wall page</a>.
            </p>
          </Block>
        </div>
      </section>
      <section className="section section-brick">
        <div className="wrap">
          <h2>Photos</h2>
          <div className="photos photos-home">
            <figure>
              <Photo name="img8" alt="Precast wall panels with a wave-shaped top" sizes={PHOTO_SIZES.gridFirst} />
              <figcaption>Panels with a wave-shaped top</figcaption>
            </figure>
            <figure>
              <Photo name="img12" alt="Precast posts standing in a brick footing" sizes={PHOTO_SIZES.gridOther} />
              <figcaption>Posts set in a brick footing</figcaption>
            </figure>
            <figure>
              <Photo name="img4" alt="Precast boundary wall turning a corner" sizes={PHOTO_SIZES.gridOther} />
              <figcaption>Wall turning a corner</figcaption>
            </figure>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <Block heading="What we need to give you a price">
            <ul className="ticks">
              <li>Total length of the wall in feet</li>
              <li>Height you want</li>
              <li>Village or district</li>
              <li>How many gates, and how wide</li>
              <li>A photo of the plot, if you have one</li>
            </ul>
            <p>
              Not sure of the length? Add up all the sides of the plot, then take away the gate. The{' '}
              <a href="/boundary-wall-price/">price page</a> shows how, with an example.
            </p>
          </Block>
          <Block heading="Before work starts">
            <p>
              Agree the boundary line with your neighbours and mark it clearly. Keep a way open for the truck to reach
              the plot. Tell us if the ground is soft or fills with water, because that changes the footing.
            </p>
          </Block>
        </div>
      </section>
    </ProductPage>
  );
}
