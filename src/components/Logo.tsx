interface LogoProps {
  size?: number;
  className?: string;
}

export default function Logo({ size = 36, className = '' }: LogoProps) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      {/* X Motif */}
      <svg
        width={size}
        height={size}
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Outer ring */}
        <circle cx="18" cy="18" r="17" stroke="#58BFFF" strokeWidth="1" strokeOpacity="0.3" />
        {/* X arms */}
        <path
          d="M10 9L17.5 18L10 27H13.5L18 21.5L22.5 27H26L18.5 18L26 9H22.5L18 14.5L13.5 9H10Z"
          fill="#58BFFF"
        />
        {/* Subtle glow dot at center */}
        <circle cx="18" cy="18" r="1.5" fill="#7B6CF6" />
      </svg>
      {/* Wordmark */}
      <div className="flex flex-col leading-none">
        <span
          style={{
            fontFamily: 'Manrope, sans-serif',
            fontWeight: 800,
            fontSize: '1.1rem',
            letterSpacing: '-0.02em',
            color: '#F5F5F5',
            lineHeight: 1,
          }}
        >
          PROJECTION
        </span>
        <span
          style={{
            fontFamily: 'Manrope, sans-serif',
            fontWeight: 300,
            fontSize: '1.1rem',
            letterSpacing: '0.25em',
            color: '#58BFFF',
            lineHeight: 1,
            marginTop: '1px',
          }}
        >
          X
        </span>
      </div>
    </div>
  );
}
