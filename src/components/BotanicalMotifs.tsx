import { useState } from 'react';
import { WEDDING_CONFIG } from '../data/weddingConfig';

export function BotanicalSprigDivider({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center ${className}`} aria-hidden="true">
      <svg
        width="136"
        height="22"
        viewBox="0 0 136 22"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="text-[#C5A276]"
      >
        <path
          d="M10 11.5C32 10.5 52 11 68 11C84 11 104 10.5 126 11.5"
          stroke="currentColor"
          strokeWidth="1"
          strokeLinecap="round"
        />
        {/* Left leaves */}
        <path
          d="M44 11C41 7.5 36.5 6 33 6.5C35 10 39 11.5 44 11Z"
          fill="currentColor"
          fillOpacity="0.45"
        />
        <path
          d="M52 11.2C49.5 14.5 45.5 16 42 15.5C44 12.2 47.8 10.8 52 11.2Z"
          fill="currentColor"
          fillOpacity="0.45"
        />
        <path
          d="M31 11.2C28 8.2 24 7.5 21 8.3C23 11 26.8 11.8 31 11.2Z"
          fill="currentColor"
          fillOpacity="0.38"
        />
        {/* Center bud */}
        <circle cx="68" cy="11" r="2.2" fill="#8C646B" fillOpacity="0.65" />
        {/* Right leaves */}
        <path
          d="M92 11C95 7.5 99.5 6 103 6.5C101 10 97 11.5 92 11Z"
          fill="currentColor"
          fillOpacity="0.45"
        />
        <path
          d="M84 11.2C86.5 14.5 90.5 16 94 15.5C92 12.2 88.2 10.8 84 11.2Z"
          fill="currentColor"
          fillOpacity="0.45"
        />
        <path
          d="M105 11.2C108 8.2 112 7.5 115 8.3C113 11 109.2 11.8 105 11.2Z"
          fill="currentColor"
          fillOpacity="0.38"
        />
      </svg>
    </div>
  );
}

export function CurvedWaveOverlay({
  fillColor = '#FAF5F2',
  variant = 'arch',
  className = '',
}: {
  fillColor?: string;
  variant?: 'arch' | 'swoop' | 'gentle';
  className?: string;
}) {
  const paths: Record<'arch' | 'swoop' | 'gentle', { fill: string; stroke: string }> = {
    arch: {
      fill: 'M0,44 C95,8 220,2 360,34 C420,48 465,44 500,32 L500,64 L0,64 Z',
      stroke: 'M0,44 C95,8 220,2 360,34 C420,48 465,44 500,32',
    },
    swoop: {
      fill: 'M0,24 C130,56 320,56 500,18 L500,64 L0,64 Z',
      stroke: 'M0,24 C130,56 320,56 500,18',
    },
    gentle: {
      fill: 'M0,38 C145,10 315,54 500,22 L500,64 L0,64 Z',
      stroke: 'M0,38 C145,10 315,54 500,22',
    },
  };

  const current = paths[variant];

  return (
    <svg
      viewBox="0 0 500 64"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`pointer-events-none block w-full h-11 sm:h-14 ${className}`}
    >
      <path d={current.fill} fill={fillColor} />
      <path
        d={current.stroke}
        fill="none"
        stroke="#C5A276"
        strokeWidth="1.75"
        strokeOpacity="0.82"
      />
    </svg>
  );
}

export function BotanicalWatercolorAccent({ className = '' }: { className?: string }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return null;
  }

  return (
    <img
      src={WEDDING_CONFIG.images.botanicalCorner}
      alt=""
      aria-hidden="true"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`pointer-events-none select-none mix-blend-multiply opacity-85 ${className}`}
    />
  );
}

export function ResilientWeddingPhoto({
  src,
  alt,
  className = '',
  fallbackTitle,
  loading = 'lazy',
}: {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle: string;
  loading?: 'eager' | 'lazy';
}) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#F4EAE6] via-[#EFE1DC] to-[#E7D4CD] px-6 text-center ${className}`}
      >
        <span className="font-display text-2xl italic text-[#8C646B]">{fallbackTitle}</span>
        <span className="mt-1 text-xs text-[#6B585B]">December 29, 2026</span>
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
      className={className}
    />
  );
}
