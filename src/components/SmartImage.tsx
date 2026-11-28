import { useState } from 'react';

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
}

const FALLBACK_SVG =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#244235"/>
          <stop offset="100%" stop-color="#9F3E24"/>
        </linearGradient>
      </defs>
      <rect width="800" height="600" fill="url(#g)"/>
      <text x="50%" y="48%" text-anchor="middle" fill="#FAF7F2" font-family="Georgia, serif" font-size="36">Restaurante Madurodam</text>
      <text x="50%" y="56%" text-anchor="middle" fill="#F4D394" font-family="sans-serif" font-size="18">Holambra • Desde 1993</text>
    </svg>`
  );

export function SmartImage({
  src,
  alt,
  className,
  loading = 'lazy',
}: SmartImageProps) {
  const [imgSrc, setImgSrc] = useState(src);

  return (
    <img
      src={imgSrc}
      alt={alt}
      className={className}
      loading={loading}
      onError={() => {
        if (imgSrc !== FALLBACK_SVG) setImgSrc(FALLBACK_SVG);
      }}
    />
  );
}
