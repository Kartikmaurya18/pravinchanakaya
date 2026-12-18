// WebP copies of the photos in src/assets/images, named "<photo>-<width>.webp".
const files = import.meta.glob('../assets/images/webp/*.webp', {
  eager: true,
  query: '?url',
  import: 'default'
}) as Record<string, string>;

/** Returns src and srcSet for a photo, for example photo('img3'). */
export const photo = (name: string) => {
  const sizes = Object.entries(files)
    .map(([path, url]) => {
      const match = path.match(/([^/]+)-(\d+)\.webp$/);
      return { name: match?.[1], width: Number(match?.[2]), url };
    })
    .filter((file) => file.name === name)
    .sort((a, b) => a.width - b.width);

  return {
    src: (sizes.find((file) => file.width >= 800) ?? sizes[0]).url,
    srcSet: sizes.map((file) => `${file.url} ${file.width}w`).join(', ')
  };
};

/**
 * How wide each photo is drawn, for the sizes attribute, so a phone loads the
 * 400 px file for a small picture instead of the 1200 px one. Measured from the
 * layout in site.css: change these if the grid or card layout changes.
 */
export const PHOTO_SIZES = {
  /** The large product card on the homepage */
  cardMain: '(min-width: 1366px) 633px, (min-width: 900px) 51vw, calc(100vw - 40px)',
  /** The two smaller product cards */
  cardSide: '(min-width: 1366px) 250px, (min-width: 900px) 20vw, (min-width: 768px) calc(100vw - 40px), 34vw',
  /** The first, wide photo in a three-photo grid. On phones the three are a row to swipe. */
  gridFirst: '(min-width: 1366px) 483px, (min-width: 768px) 38vw, 80vw',
  /** The other photos in a three-photo grid */
  gridOther: '(min-width: 1366px) 390px, (min-width: 768px) 30vw, 80vw',
  /** Product tiles on the About page: three across, or beside their text on phones */
  tile: '(min-width: 1366px) 390px, (min-width: 768px) 31vw, 38vw',
  /** Two photos side by side */
  half: '(min-width: 1366px) 592px, 46vw'
};
