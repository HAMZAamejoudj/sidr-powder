export function LotusHandIcon({ size = 22, strokeWidth = 1.5, className, 'aria-hidden': ariaHidden }: {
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
      {/* Lotus flower */}
      <path d="M12 3c-1.5 2-2 4.2-2 6 0 1.2.8 2 2 2s2-.8 2-2c0-1.8-.5-4-2-6Z" />
      <path d="M10 9C8.2 7.5 6.5 6.8 5.5 6.8c.2 2 1.2 3.8 3.2 4.5" />
      <path d="M14 9c1.8-1.5 3.5-2.2 4.5-2.2-.2 2-1.2 3.8-3.2 4.5" />
      <path d="M7.5 11.2C6 11.2 4.5 11.8 4 12.5c1.5.8 3.2 1 5 .5" />
      <path d="M16.5 11.2c1.5 0 3 .6 3.5 1.3-1.5.8-3.2 1-5 .5" />
      {/* Open hand */}
      <path d="M3.5 16.5h4.2l2.3 1.2h4.5c.8 0 1.5.6 1.5 1.3 0 .8-.7 1.3-1.5 1.3H9.5l-4.5-1.5-1.5-2.3Z" />
      <path d="M16 18.8l3.5-1.3c.7-.3 1.5.1 1.7.8.2.6-.1 1.3-.8 1.6l-5.4 2.1H7.5L3.5 20" />
    </svg>
  );
}
