import { useState } from 'react';
import { Layers } from 'lucide-react';

interface ResilientImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackLabel,
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-blue-950 to-cyan-950 text-white/90 ${className}`}
        role="img"
        aria-label={alt}
      >
        <Layers className="h-8 w-8 text-cyan-400/80 mb-2" aria-hidden="true" />
        {fallbackLabel && (
          <span className="px-4 text-center text-xs font-medium tracking-wide text-slate-200/90">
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
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
      loading="lazy"
    />
  );
}
