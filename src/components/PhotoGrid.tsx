import React from 'react';
import { whatsappUrl } from '../config/contact';
import { PHOTO_SIZES } from '../config/photos';
import { useStrings } from '../i18n';
import { Photo } from './Photo';
import { WhatsAppIcon } from './WhatsAppIcon';

interface PhotoGridProps {
  heading: string;
  intro?: string;
  /** Three photos (one wide, two narrow) or two side by side. */
  photos: { name: string; alt: string; caption: string }[];
  brick?: boolean;
  id?: string;
}

/** A section of photos, each with its caption on the photo, and a link to ask for more on WhatsApp. */
export function PhotoGrid({ heading, intro, photos, brick = false, id }: PhotoGridProps) {
  const s = useStrings();
  const three = photos.length === 3;
  const sizes = (index: number) => (three ? (index === 0 ? PHOTO_SIZES.gridFirst : PHOTO_SIZES.gridOther) : PHOTO_SIZES.half);

  return (
    <section className={brick ? 'section section-brick' : 'section'} id={id} data-track="photos">
      <div className="wrap">
        <div className="photos-head">
          <div>
            <h2>{heading}</h2>
            {intro && <p className="lead">{intro}</p>}
          </div>
          <a
            href={whatsappUrl(s.morePhotosMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="button button-outline"
          >
            <WhatsAppIcon />
            {s.morePhotos}
          </a>
        </div>
        <div className={three ? 'photos photos-home' : 'photos photos-2'}>
          {photos.map((item, index) => (
            <figure key={item.name}>
              <Photo name={item.name} alt={item.alt} sizes={sizes(index)} />
              <figcaption>{item.caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
