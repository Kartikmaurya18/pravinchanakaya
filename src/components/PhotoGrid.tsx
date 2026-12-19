import React, { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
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

/**
 * A section of photos, each with its caption on the photo, and a link to ask for more on WhatsApp.
 * A tap opens a photo full screen. On phones three photos are a row to swipe, with dots below.
 */
export function PhotoGrid({ heading, intro, photos, brick = false, id }: PhotoGridProps) {
  const s = useStrings();
  const three = photos.length === 3;
  const sizes = (index: number) => (three ? (index === 0 ? PHOTO_SIZES.gridFirst : PHOTO_SIZES.gridOther) : PHOTO_SIZES.half);

  // Which photo of the swipe row is in view, for the dots
  const strip = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  const onScroll = () => {
    const row = strip.current;
    const first = row?.firstElementChild;
    if (!row || !first) return;
    const step = first.getBoundingClientRect().width + parseFloat(getComputedStyle(row).columnGap || '0');
    setCurrent(Math.min(photos.length - 1, Math.round(row.scrollLeft / step)));
  };

  // The photo shown full screen, if any. The browser's own dialog handles focus and the Back/Escape keys.
  const viewer = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState<number | null>(null);
  useEffect(() => {
    const dialog = viewer.current;
    if (!dialog) return;
    if (open !== null && !dialog.open) dialog.showModal();
    if (open === null && dialog.open) dialog.close();
  }, [open]);
  const shown = open === null ? null : photos[open];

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
        <div className={three ? 'photos photos-home' : 'photos photos-2'} ref={strip} onScroll={three ? onScroll : undefined}>
          {photos.map((item, index) => (
            <figure key={item.name}>
              <button type="button" className="photo-open" aria-label={s.photoOpen(item.caption)} onClick={() => setOpen(index)}>
                <Photo name={item.name} alt={item.alt} sizes={sizes(index)} />
              </button>
              <figcaption>{item.caption}</figcaption>
            </figure>
          ))}
        </div>
        {three && (
          <div className="photo-dots" aria-hidden="true">
            {photos.map((item, index) => (
              <span key={item.name} className={index === current ? 'on' : undefined} />
            ))}
          </div>
        )}
      </div>

      <dialog
        ref={viewer}
        className="photo-viewer"
        aria-label={shown?.caption ?? heading}
        onClose={() => setOpen(null)}
        // A tap on the dark area around the photo closes it
        onClick={(event) => event.target === event.currentTarget && setOpen(null)}
      >
        {shown && (
          <>
            <Photo name={shown.name} alt={shown.alt} sizes="100vw" eager />
            <div className="photo-viewer-bar">
              <p>{shown.caption}</p>
              <button type="button" className="photo-close" onClick={() => setOpen(null)}>
                <X aria-hidden="true" />
                {s.close}
              </button>
            </div>
          </>
        )}
      </dialog>
    </section>
  );
}
