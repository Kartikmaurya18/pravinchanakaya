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
