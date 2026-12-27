import { useState } from 'react';

interface WorkArtworkProps {
  src: string;
  alt: string;
  title: string;
  catalogNumber: string;
  genre: string;
  fit?: 'cover' | 'framed-square';
  className?: string;
}

export function WorkArtwork({
  src,
  alt,
  title,
  catalogNumber,
  genre,
  fit = 'cover',
  className = '',
}: WorkArtworkProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        className={`relative flex flex-col justify-between overflow-hidden bg-[#F4EFE9] p-6 select-none ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="flex items-center justify-between text-xs text-[#68625C]">
          <span className="font-catalog font-medium text-[#FF5A1F]">
            {catalogNumber}
          </span>
          <span>{genre}</span>
        </div>

        <div className="my-auto flex flex-col items-start gap-2.5">
          <p className="font-display text-xl font-bold leading-snug text-[#181619] line-clamp-2">
            {title}
          </p>
        </div>

        <div className="border-t border-[#E6DFD6] pt-3 text-xs text-[#8C837A]">
          오렝지 마멀레이드
        </div>
      </div>
    );
  }

  if (fit === 'framed-square') {
    return (
      <div className={`relative flex items-center justify-center overflow-hidden bg-[#181619] ${className}`}>
        <img
          src={src}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="pointer-events-none absolute inset-0 h-full w-full scale-115 object-cover opacity-55 blur-xl"
        />
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className="relative z-10 h-full w-full object-contain"
          loading="lazy"
        />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={`object-cover object-top ${className}`}
      loading="lazy"
    />
  );
}
