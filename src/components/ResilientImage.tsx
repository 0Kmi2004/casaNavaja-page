import { useState } from 'react';
import { Scissors } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  className?: string;
}

export function ResilientImage({ src, alt, fallbackTitle, className = '' }: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#EFECE6] via-[#E5E0D6] to-[#D9D2C5] text-[#171614] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Scissors className="w-6 h-6 text-[#8C5E23] mb-3" strokeWidth={1.5} />
        <span className="font-display text-xl font-semibold tracking-tight">{fallbackTitle}</span>
        <span className="text-xs text-stone-600 mt-1">Casa Navaja · Archivo Visual</span>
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
