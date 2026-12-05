import { useState } from 'react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackIcon?: string;
  fallbackLabel?: string;
  fallbackTone?: 'dark' | 'light';
  loading?: 'eager' | 'lazy';
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackIcon = 'directions_car',
  fallbackLabel,
  fallbackTone = 'light',
  loading = 'lazy',
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    const toneClasses =
      fallbackTone === 'dark'
        ? 'bg-gradient-to-br from-deep-navy via-primary-10 to-premium-dark text-primary-80'
        : 'bg-gradient-to-br from-light-primary-container via-light-surface-container to-light-surface-variant text-light-primary';

    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 p-4 text-center ${toneClasses} ${className}`}
      >
        <span className="material-symbols-outlined text-headline-md opacity-80" aria-hidden="true">
          {fallbackIcon}
        </span>
        {fallbackLabel && (
          <span className="font-label text-label-sm opacity-90 max-w-[16rem] truncate">
            {fallbackLabel}
          </span>
        )}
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
