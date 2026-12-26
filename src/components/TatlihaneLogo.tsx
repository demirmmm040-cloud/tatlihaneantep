import React from 'react';

interface TatlihaneLogoProps {
  variant?: 'light' | 'dark';
  className?: string;
}

export const TatlihaneLogo: React.FC<TatlihaneLogoProps> = ({
  variant = 'light',
  className = '',
}) => {
  const textColor = variant === 'light' ? 'text-[#F6F0E5]' : 'text-[#063B20]';
  const strokeColor = variant === 'light' ? '#C7A56B' : '#9B7B45';
  const fillAccent = variant === 'light' ? '#D9BD8B' : '#063B20';

  return (
    <span className={`inline-flex items-center gap-3 whitespace-nowrap shrink-0 select-none ${className}`}>
      <svg
        width="34"
        height="34"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="1.5"
          y="1.5"
          width="33"
          height="33"
          rx="4"
          stroke={strokeColor}
          strokeWidth="1.2"
        />
        <rect
          x="4.5"
          y="4.5"
          width="27"
          height="27"
          rx="2.5"
          stroke={strokeColor}
          strokeWidth="0.6"
          strokeOpacity="0.6"
        />
        <path
          d="M11.5 13H24.5M18 13V24.5M15.2 24.5H20.8"
          stroke={fillAccent}
          strokeWidth="1.7"
          strokeLinecap="round"
        />
        <circle cx="18" cy="9.4" r="1.1" fill={strokeColor} />
      </svg>
      <span
        className={`font-serif text-[1.45rem] font-semibold tracking-[0.02em] leading-none ${textColor}`}
      >
        Tatlıhane
      </span>
    </span>
  );
};
