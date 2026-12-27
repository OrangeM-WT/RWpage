import { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  fallbackSubtitle?: string;
  className?: string;
}

export function ResilientImage({
  src,
  alt,
  fallbackTitle,
  fallbackSubtitle,
  className = '',
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#14161B] border border-white/10 p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <svg
          width="36"
          height="36"
          viewBox="0 0 36 36"
          fill="none"
          aria-hidden="true"
          className="mb-3 text-[#8CB4D2]/70"
        >
          <circle cx="18" cy="18" r="16" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />
          <path d="M18 7C14 13 14 23 18 29C22 23 22 13 18 7Z" stroke="currentColor" strokeWidth="1.2" />
        </svg>
        <p className="font-serif text-base text-[#ECEAE4]">{fallbackTitle}</p>
        {fallbackSubtitle && (
          <p className="mt-1 text-xs text-[#9B9EA6]">{fallbackSubtitle}</p>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
