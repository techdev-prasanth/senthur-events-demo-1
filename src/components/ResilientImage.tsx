import { useState } from 'react';
import { KuthuVilakkuIcon } from './TamilMotifs';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'lazy' | 'eager';
  titleFallback?: string;
}

export function ResilientImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  loading = 'lazy',
  titleFallback,
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#C8E6C9]/60 via-[#EDF5EE] to-[#E8DDC8]/70 p-6 text-center text-[#244C3A] ${className}`}
        role="img"
        aria-label={alt}
      >
        <KuthuVilakkuIcon className="mb-3 h-10 w-7 text-[#6F9674]" />
        <p className="font-display text-lg font-semibold leading-snug">
          {titleFallback || alt}
        </p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
