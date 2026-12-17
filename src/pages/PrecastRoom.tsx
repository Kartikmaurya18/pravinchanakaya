import React from 'react';
import { Photo } from '../components/Photo';
import { ProductPage } from '../components/ProductPage';

const HALF = '(min-width: 768px) 550px, 50vw';

export function PrecastRoom() {
  return (
    <ProductPage
      product="room-units"
      heading="Precast rooms"
      intro="Rooms built from precast posts and wall panels. Tell us the size you need, and we will give you a price."
      hero={{ name: 'img10', alt: 'Row of precast rooms with doors and windows' }}
    >
      <section className="section section-white">
        <div className="wrap narrow">
          <h2>What a precast room can be used for</h2>
          <ul>
            <li>Guard room at a gate</li>
            <li>Store room on a farm or work site</li>
            <li>Site office</li>
            <li>Rooms for workers</li>
          </ul>
          <h2>What changes the price</h2>
          <p>There is no single price for a room, because the size and fittings differ each time. These matter most:</p>
          <ul>
            <li>Length, width and height</li>
            <li>Number of doors and windows</li>
            <li>Type of roof</li>
            <li>Floor, wiring and plumbing, if you want them</li>
            <li>Distance from our yard</li>
          </ul>
          <p>Ask for a written quotation that says which of these are included.</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <h2>Photos</h2>
          <div className="photos photos-2">
            <figure>
              <Photo name="img2" alt="Precast building with a red roof and a precast wall beside it" sizes={HALF} />
              <figcaption>Precast building with a red roof</figcaption>
            </figure>
            <figure>
              <Photo name="img1" alt="Small precast room with a blue roof, a door and a window" sizes={HALF} />
              <figcaption>Small room with a blue roof</figcaption>
            </figure>
          </div>
        </div>
      </section>
    </ProductPage>
  );
}
