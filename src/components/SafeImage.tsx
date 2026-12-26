import React, { useState } from 'react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'lazy' | 'eager';
  objectPosition?: string;
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle = 'Tatlıhane',
  loading = 'lazy',
  objectPosition,
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#063B20] via-[#0A4627] to-[#38251D] text-[#F6F0E5] p-6 text-center ${className}`}
      >
        <svg
          width="32"
          height="32"
          viewBox="0 0 36 36"
          fill="none"
          aria-hidden="true"
          className="mb-3 opacity-80"
        >
          <rect
            x="2"
            y="2"
            width="32"
            height="32"
            rx="4"
            stroke="#C7A56B"
            strokeWidth="1.2"
          />
          <path
            d="M12 13H24M18 13V24"
            stroke="#D9BD8B"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
        <span className="font-serif text-lg tracking-wide text-[#F6F0E5]">
          {fallbackTitle}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      style={objectPosition ? { objectPosition } : undefined}
      className={className}
    />
  );
};
