'use client';

import { useState } from 'react';
import Image, { type ImageProps } from 'next/image';

const FALLBACK_SVG =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500">
      <defs>
        <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#EAF4ED"/>
          <stop offset="100%" stop-color="#F7F6EF"/>
        </linearGradient>
      </defs>
      <rect width="800" height="500" fill="url(#g)"/>
      <path d="M0 380 Q200 300 400 360 T800 330 L800 500 L0 500 Z" fill="#176B45" opacity="0.12"/>
      <path d="M0 420 Q250 360 500 410 T800 390 L800 500 L0 500 Z" fill="#2D8A5D" opacity="0.16"/>
      <circle cx="400" cy="210" r="36" fill="#176B45" opacity="0.15"/>
    </svg>`
  );

export function ImageWithFallback({ src, alt, ...props }: ImageProps) {
  const [imgSrc, setImgSrc] = useState(src);

  return (
    <Image
      {...props}
      src={imgSrc}
      alt={alt}
      onError={() => {
        if (imgSrc !== FALLBACK_SVG) {
          setImgSrc(FALLBACK_SVG);
        }
      }}
    />
  );
}
