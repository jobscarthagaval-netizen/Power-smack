import { useState } from 'react';
import { BrandMark } from './BrandMark';

interface StudioImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  objectPosition?: string;
  eager?: boolean;
  fallbackTitle?: string;
}

export function StudioImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  objectPosition = 'object-center',
  eager = false,
  fallbackTitle = 'Power Smack Fitness Studio',
}: StudioImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center bg-[#141414] border border-[#292929] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <BrandMark className="w-10 h-10 mb-3 opacity-80" />
        <p className="font-display text-xl tracking-wider text-[#F5F5F5]">
          {fallbackTitle}
        </p>
        <p className="text-xs text-[#A3A3A3] mt-1 max-w-xs">{alt}</p>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#141414] ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding={eager ? 'sync' : 'async'}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={`w-full h-full object-cover ${objectPosition} ${imgClassName}`}
      />
    </div>
  );
}
