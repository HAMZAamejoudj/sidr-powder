export function LotusHandsIcon({ size = 22, strokeWidth = 1.5, className, 'aria-hidden': ariaHidden }: {
  size?: number;
  strokeWidth?: number;
  className?: string;
  'aria-hidden'?: boolean;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden={ariaHidden}
    >
      {/* Sparkles / dots */}
      <circle cx="6.5" cy="5.5" r="0.9" />
      <circle cx="12" cy="4" r="0.9" />
      <circle cx="17.5" cy="5.5" r="0.9" />
      {/* Lotus */}
      <path d="M12 7c-1.4 2-1.8 4-1.8 5.5 0 1.3.8 2.2 1.8 2.2s1.8-.9 1.8-2.2C13.8 11 13.4 9 12 7Z" />
      <path d="M10.2 12.2C8.5 10.6 7 9.8 6 9.8c0 2.5 1.5 4.8 4.2 5.4" />
      <path d="M13.8 12.2c1.7-1.6 3.2-2.4 4.2-2.4 0 2.5-1.5 4.8-4.2 5.4" />
      {/* Two cradling hands */}
      <path d="M3.5 11.5v5.2l3.8 3.8" />
      <path d="M6.2 13.5l3 3.2v3.8" />
      <path d="M20.5 11.5v5.2l-3.8 3.8" />
      <path d="M17.8 13.5l-3 3.2v3.8" />
    </svg>
  );
}
