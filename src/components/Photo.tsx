import React from 'react';
import { photo } from '../config/photos';

interface PhotoProps {
  name: string;
  alt: string;
  /** How wide the photo is shown, so the browser can pick the right file. */
  sizes: string;
  /** Set for the one photo visible when the page opens. */
  eager?: boolean;
}

export function Photo({ name, alt, sizes, eager = false }: PhotoProps) {
  const { src, srcSet } = photo(name);
  return (
    <img
      // React 18 only passes fetchpriority through in lowercase
      {...(eager ? { fetchpriority: 'high' } : {})}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      sizes={sizes}
      srcSet={srcSet}
      src={src}
      alt={alt}
      width={1200}
      height={800}
    />
  );
}
