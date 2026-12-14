import {useEffect, useState} from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  fallbackLabel: string;
  className?: string;
  containerClassName?: string;
}

export function ResilientImage({
  src,
  alt,
  fallbackLabel,
  className = 'h-full w-full object-cover',
  containerClassName = '',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (hasError) {
    return (
      <div
        className={`flex h-full w-full flex-col items-center justify-center bg-[#F4F4F5] px-6 text-center text-[#111111] ${containerClassName}`}
        role="img"
        aria-label={alt}
      >
        <svg
          width="32"
          height="32"
          viewBox="0 0 32 32"
          fill="none"
          aria-hidden="true"
          className="mb-3 text-neutral-500"
        >
          <rect x="2" y="2" width="28" height="28" stroke="currentColor" strokeWidth="1.5" />
          <path d="M6 24L13 15L18 21L22 16L26 24" stroke="currentColor" strokeWidth="1.5" />
        </svg>
        <span className="font-display text-sm font-medium tracking-tight text-neutral-700">
          {fallbackLabel}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
