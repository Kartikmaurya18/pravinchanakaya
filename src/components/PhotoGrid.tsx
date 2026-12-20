import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { whatsappUrl } from '../config/contact';
import { PHOTO_SIZES } from '../config/photos';
import { useStrings } from '../i18n';
import { Photo } from './Photo';
import { WhatsAppIcon } from './WhatsAppIcon';

/** A row to swipe sideways: which item is in view, and a way to move to another. */
function useSwipeRow(count: number) {
  const row = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  /** From the start of one item to the start of the next */
  const step = () => {
    const [first, second] = [...(row.current?.children ?? [])].map((item) => item.getBoundingClientRect().left);
    return second === undefined ? 1 : second - first;
  };
  const onScroll = () => row.current && setCurrent(Math.max(0, Math.min(count - 1, Math.round(row.current.scrollLeft / step()))));
  const go = (index: number, behavior: ScrollBehavior) => {
    // A row that is already there sends no scroll event
    if (behavior === 'instant') setCurrent(index);
    row.current?.scrollTo({ left: index * step(), behavior });
  };
  return { row, current, onScroll, go };
}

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
 * On phones the photos are a row to swipe, with dots below. A tap opens them full screen, to swipe through there.
 */
export function PhotoGrid({ heading, intro, photos, brick = false, id }: PhotoGridProps) {
  const s = useStrings();
  const three = photos.length === 3;
  const sizes = (index: number) => (three ? (index === 0 ? PHOTO_SIZES.gridFirst : PHOTO_SIZES.gridOther) : PHOTO_SIZES.half);
  const strip = useSwipeRow(photos.length);

  // The photo opened full screen, if any. The browser's own dialog handles focus and the Back and Escape keys.
  const viewer = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState<number | null>(null);
  const slides = useSwipeRow(photos.length);
  const close = () => setOpen(null);
  useEffect(() => {
    const dialog = viewer.current;
    if (!dialog) return;
    if (open === null) {
      if (dialog.open) dialog.close();
      return;
    }
    if (!dialog.open) dialog.showModal();
    slides.go(open, 'instant');
  }, [open]);

  const move = (by: number) => slides.go(Math.max(0, Math.min(photos.length - 1, slides.current + by)), 'smooth');
  const onKey = (event: React.KeyboardEvent) => {
    const by = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
    if (!by) return;
    event.preventDefault();
    move(by);
  };

  return (
    <section className={brick ? 'section section-brick' : 'section'} id={id} data-track="photos">
      <div className="wrap photos-wrap">
        <div className="photos-head">
          <h2>{heading}</h2>
          {intro && <p className="lead">{intro}</p>}
        </div>
        <div className={three ? 'photos photos-3' : 'photos photos-2'} ref={strip.row} onScroll={strip.onScroll}>
          {photos.map((item, index) => (
            <figure key={item.name}>
              <button type="button" className="photo-open" aria-label={s.photoOpen(item.caption)} onClick={() => setOpen(index)}>
                <Photo name={item.name} alt={item.alt} sizes={sizes(index)} />
              </button>
              <figcaption>{item.caption}</figcaption>
            </figure>
          ))}
        </div>
        <div className="photo-dots" aria-hidden="true">
          {photos.map((item, index) => (
            <span key={item.name} className={index === strip.current ? 'on' : undefined} />
          ))}
        </div>
        <a href={whatsappUrl(s.morePhotosMessage)} target="_blank" rel="noopener noreferrer" className="button button-outline photos-more">
          <WhatsAppIcon />
          {s.morePhotos}
        </a>
      </div>

      <dialog ref={viewer} className="viewer" aria-label={heading} onClose={close} onKeyDown={onKey}>
        {open !== null && (
          <>
            {/* A tap beside a photo closes the viewer */}
            <div
              className="viewer-row"
              ref={slides.row}
              onScroll={slides.onScroll}
              onClick={(event) => !(event.target instanceof HTMLImageElement) && close()}
            >
              {photos.map((item, index) => (
                <figure key={item.name}>
                  <Photo name={item.name} alt={item.alt} sizes="100vw" eager={index === open} />
                </figure>
              ))}
            </div>
            <div className="viewer-bar">
              <p aria-live="polite">
                {photos[slides.current].caption}
                <span>{`${slides.current + 1} / ${photos.length}`}</span>
              </p>
              <button type="button" aria-label={s.previousPhoto} disabled={slides.current === 0} onClick={() => move(-1)}>
                <ChevronLeft aria-hidden="true" />
              </button>
              <button type="button" aria-label={s.nextPhoto} disabled={slides.current === photos.length - 1} onClick={() => move(1)}>
                <ChevronRight aria-hidden="true" />
              </button>
              <button type="button" aria-label={s.close} className="viewer-close" onClick={close}>
                <X aria-hidden="true" />
              </button>
            </div>
          </>
        )}
      </dialog>
    </section>
  );
}
