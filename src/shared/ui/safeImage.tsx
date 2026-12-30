'use client';

import { useState, useEffect } from 'react';
import Image, { ImageProps } from 'next/image';

interface SafeImageProps extends Omit<ImageProps, 'src'> {
  src: string | null | undefined;
  fallbackSrc?: string;
}

function getValidImageUrl(url: string | null | undefined, fallback: string): string {
  if (!url || url.includes('example.com')) {
    return fallback;
  }
  return url;
}

export function SafeImage({
  src,
  fallbackSrc = '/images.png',
  alt,
  ...props
}: SafeImageProps) {
  const [imgSrc, setImgSrc] = useState<string>(() => getValidImageUrl(src, fallbackSrc));

  useEffect(() => {
    setImgSrc(getValidImageUrl(src, fallbackSrc));
  }, [src, fallbackSrc]);

  return (
    <Image
      {...props}
      src={imgSrc}
      alt={alt}
      onError={() => {
        if (imgSrc !== fallbackSrc) {
          setImgSrc(fallbackSrc);
        }
      }}
    />
  );
}
