interface AdflectLogoProps {
  variant?: 'light' | 'dark';
  showWordmark?: boolean;
  className?: string;
}

export function AdflectLogo({
  variant = 'dark',
  showWordmark = true,
  className = '',
}: AdflectLogoProps) {
  const textColor = variant === 'light' ? 'text-white' : 'text-slate-950';

  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}>
      <svg
        width="32"
        height="32"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <defs>
          <linearGradient id="adflect-grad-primary" x1="4" y1="30" x2="26" y2="4" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1E3A8A" />
            <stop offset="55%" stopColor="#2563EB" />
            <stop offset="100%" stopColor="#06B6D4" />
          </linearGradient>
          <linearGradient id="adflect-grad-accent" x1="18" y1="6" x2="32" y2="30" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#22D3EE" />
            <stop offset="100%" stopColor="#1D4ED8" />
          </linearGradient>
        </defs>
        <rect
          width="36"
          height="36"
          rx="9"
          fill={variant === 'light' ? '#0B1630' : '#060B16'}
        />
        {/* Left upward facet of geometric 'A' / prism */}
        <path
          d="M9 27L18 7.5L21.5 15.2L15.4 27H9Z"
          fill="url(#adflect-grad-primary)"
        />
        {/* Right deflected cyan-to-royal beam */}
        <path
          d="M19.8 11.4L27.5 27H21.2L17.4 18.6L19.8 11.4Z"
          fill="url(#adflect-grad-accent)"
        />
        {/* Sharp geometric crossbar prism */}
        <path
          d="M14.2 21.5H23.6L21.9 25H12.5L14.2 21.5Z"
          fill="#FFFFFF"
          fillOpacity="0.92"
        />
      </svg>
      {showWordmark && (
        <span
          className={`font-display text-lg font-bold tracking-[0.06em] leading-none ${textColor}`}
        >
          ADFLECT
        </span>
      )}
    </span>
  );
}
