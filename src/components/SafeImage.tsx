import { useState } from 'react';
import { CakeSlice } from 'lucide-react';

interface SafeImageProps {
  src: string;
  srcSet?: string;
  sizes?: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
  fallbackLabel?: string;
  loading?: 'lazy' | 'eager';
  decoding?: 'sync' | 'async' | 'auto';
  fetchPriority?: 'high' | 'low' | 'auto';
}

export function SafeImage({
  src,
  srcSet,
  sizes,
  alt,
  width,
  height,
  className = '',
  fallbackLabel,
  loading = 'lazy',
  decoding,
  fetchPriority,
}: SafeImageProps) {
  const [erroredSrc, setErroredSrc] = useState<string | null>(null);
  const hasError = erroredSrc === src;

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2.5 bg-gradient-to-br from-blush via-[#F3EAE2] to-cream text-cocoa p-6 text-center ${className}`}
      >
        <CakeSlice className="w-7 h-7 text-gold" strokeWidth={1.25} aria-hidden="true" />
        <span className="font-display-serif text-xl text-chocolate tracking-tight">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      srcSet={srcSet}
      sizes={sizes}
      alt={alt}
      width={width}
      height={height}
      loading={loading}
      decoding={decoding ?? (loading === 'eager' ? 'sync' : 'async')}
      fetchPriority={fetchPriority}
      referrerPolicy="no-referrer"
      onError={() => setErroredSrc(src)}
      className={className}
    />
  );
}
