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
  /** The large product card on the homepage: half its card on tablets */
  cardMain: '(min-width: 1366px) 646px, (min-width: 900px) 51vw, (min-width: 700px) 47vw, 92vw',
  /** The two smaller product cards: beside their text, except on tablets */
  cardSide: '(min-width: 1366px) 255px, (min-width: 900px) 20vw, (min-width: 700px) 46vw, 34vw',
  /** The first, wide photo in a row of three. On phones every photo is most of the screen wide. */
  gridFirst: '(min-width: 1366px) 483px, (min-width: 700px) 38vw, 84vw',
  /** The other photos in a row of three */
  gridOther: '(min-width: 1366px) 390px, (min-width: 700px) 30vw, 84vw',
  /** Product tiles on the About page: three across, or beside their text on phones */
  tile: '(min-width: 1366px) 390px, (min-width: 700px) 31vw, 36vw',
  /** Two photos side by side */
  half: '(min-width: 1366px) 592px, (min-width: 700px) 46vw, 84vw'
};
