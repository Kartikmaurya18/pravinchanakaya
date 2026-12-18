import React from 'react';
import { Block } from '../components/Block';
import { Photo } from '../components/Photo';
import { ProductPage } from '../components/ProductPage';
import { PHOTO_SIZES } from '../config/photos';

export function PrecastRoom() {
  return (
    <ProductPage
      product="room-units"
      heading="Precast rooms"
      intro="Rooms built from precast posts and wall panels. Tell us the size you need, and we will give you a price."
      photo={{ name: 'img10', alt: 'Row of precast rooms with doors and windows' }}
    >
      <section className="section">
        <div className="wrap">
          <Block heading="What a precast room can be used for">
            <ul className="ticks">
              <li>Guard room at a gate</li>
              <li>Store room on a farm or work site</li>
              <li>Site office</li>
              <li>Rooms for workers</li>
            </ul>
          </Block>
          <Block heading="What changes the price">
            <p>There is no single price for a room, because the size and fittings differ each time. These matter most:</p>
            <ul className="ticks">
              <li>Length, width and height</li>
              <li>Number of doors and windows</li>
              <li>Type of roof</li>
              <li>Floor, wiring and plumbing, if you want them</li>
              <li>Distance from our yard</li>
            </ul>
            <p>Ask for a written quotation that says which of these are included.</p>
          </Block>
        </div>
      </section>
      <section className="section section-brick">
        <div className="wrap">
          <h2>Photos</h2>
          <div className="photos photos-2">
            <figure>
              <Photo name="img2" alt="Precast building with a red roof and a precast wall beside it" sizes={PHOTO_SIZES.half} />
              <figcaption>Precast building with a red roof</figcaption>
            </figure>
            <figure>
              <Photo name="img1" alt="Small precast room with a blue roof, a door and a window" sizes={PHOTO_SIZES.half} />
              <figcaption>Small room with a blue roof</figcaption>
            </figure>
          </div>
        </div>
      </section>
    </ProductPage>
  );
}
