import { useState } from 'react';
import { SwatchClass } from '../data/catalog';

interface ClothVisualProps {
  image?: string;
  swatchClass?: SwatchClass;
  alt: string;
  className?: string;
  imgClassName?: string;
  label?: string;
}

export function ClothVisual({
  image,
  swatchClass = 'swatch-chalk',
  alt,
  className = '',
  imgClassName = '',
  label,
}: ClothVisualProps) {
  const [failed, setFailed] = useState(false);

  if (image && !failed) {
    return (
      <div className={`relative overflow-hidden bg-[#121212] ${className}`}>
        <img
          src={image}
          alt={alt}
          referrerPolicy="no-referrer"
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
          className={`h-full w-full object-cover ${imgClassName}`}
        />
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden ${swatchClass} ${className}`}
      role="img"
      aria-label={alt}
    >
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-white/5" />
      {label ? (
        <span className="pointer-events-none absolute inset-x-4 bottom-4 font-serif-display text-xs tracking-wide text-white/60">
          {label}
        </span>
      ) : null}
    </div>
  );
}
