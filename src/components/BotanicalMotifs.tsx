import { useState } from 'react';
import { WEDDING_CONFIG } from '../data/weddingConfig';

interface BotanicalSprigDividerProps {
  className?: string;
}

export function BotanicalSprigDivider({ className = '' }: BotanicalSprigDividerProps) {
  return (
    <div
      aria-hidden="true"
      className={`flex items-center justify-center gap-3 ${className}`}
    >
      <span className="h-px w-10 sm:w-14 bg-gradient-to-r from-transparent to-[#C5A276]/80" />
      <svg
        viewBox="0 0 48 18"
        fill="none"
        className="h-4 w-11 text-[#C5A276] shrink-0"
      >
        <path
          d="M4 9C11 9 16 6.5 24 9C32 11.5 37 9 44 9"
          stroke="currentColor"
          strokeWidth="1.15"
          strokeLinecap="round"
        />
        <path
          d="M24 9C21.5 5.2 17.5 3.4 14 4.2C16.2 7.2 19.6 8.8 24 9Z"
          fill="#7A3543"
          fillOpacity="0.22"
          stroke="#7A3543"
          strokeWidth="0.95"
          strokeLinejoin="round"
        />
        <path
          d="M24 9C26.5 5.2 30.5 3.4 34 4.2C31.8 7.2 28.4 8.8 24 9Z"
          fill="#7A3543"
          fillOpacity="0.22"
          stroke="#7A3543"
          strokeWidth="0.95"
          strokeLinejoin="round"
        />
        <path
          d="M24 9C22.4 12.2 20 14 17.5 14.3C19.3 11.8 21.4 10.2 24 9Z"
          fill="currentColor"
          fillOpacity="0.28"
          stroke="currentColor"
          strokeWidth="0.9"
          strokeLinejoin="round"
        />
        <path
          d="M24 9C25.6 12.2 28 14 30.5 14.3C28.7 11.8 26.6 10.2 24 9Z"
          fill="currentColor"
          fillOpacity="0.28"
          stroke="currentColor"
          strokeWidth="0.9"
          strokeLinejoin="round"
        />
        <circle cx="24" cy="9" r="1.5" fill="#7A3543" />
      </svg>
      <span className="h-px w-10 sm:w-14 bg-gradient-to-l from-transparent to-[#C5A276]/80" />
    </div>
  );
}

interface BotanicalWatercolorAccentProps {
  className?: string;
}

export function BotanicalWatercolorAccent({
  className = '',
}: BotanicalWatercolorAccentProps) {
  const [hidden, setHidden] = useState(false);

  if (hidden) return null;

  return (
    <img
      src={WEDDING_CONFIG.images.botanicalCorner}
      alt=""
      aria-hidden="true"
      loading="lazy"
      decoding="async"
      onError={() => setHidden(true)}
      className={`pointer-events-none select-none mix-blend-multiply opacity-85 ${className}`}
    />
  );
}

interface CurvedWaveOverlayProps {
  fillColor?: string;
  variant?: 'arch' | 'swoop' | 'gentle';
  className?: string;
}

const WAVE_PATHS: Record<
  NonNullable<CurvedWaveOverlayProps['variant']>,
  { fill: string; stroke: string }
> = {
  arch: {
    fill: 'M0,38 Q180,-4 360,38 L360,56 L0,56 Z',
    stroke: 'M0,38 Q180,-4 360,38',
  },
  swoop: {
    fill: 'M0,26 C110,54 245,4 360,34 L360,56 L0,56 Z',
    stroke: 'M0,26 C110,54 245,4 360,34',
  },
  gentle: {
    fill: 'M0,34 C120,10 240,48 360,24 L360,56 L0,56 Z',
    stroke: 'M0,34 C120,10 240,48 360,24',
  },
};

export function CurvedWaveOverlay({
  fillColor = '#FBF7F2',
  variant = 'arch',
  className = '',
}: CurvedWaveOverlayProps) {
  const paths = WAVE_PATHS[variant];

  return (
    <svg
      viewBox="0 0 360 56"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`block h-9 sm:h-11 w-full pointer-events-none ${className}`}
    >
      <path d={paths.fill} fill={fillColor} />
      <path
        d={paths.stroke}
        fill="none"
        stroke="#C5A276"
        strokeWidth="1.5"
        strokeOpacity="0.7"
      />
    </svg>
  );
}

interface ResilientWeddingPhotoProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  className?: string;
  loading?: 'eager' | 'lazy';
}

export function ResilientWeddingPhoto({
  src,
  alt,
  fallbackTitle,
  className = '',
  loading = 'lazy',
}: ResilientWeddingPhotoProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#F5ECE6] to-[#EADAD4] px-6 text-center ${className}`}
      >
        <span className="font-display text-2xl sm:text-3xl italic text-[#7A3543]">
          {fallbackTitle}
        </span>
        <BotanicalSprigDivider className="mt-3" />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding="async"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
