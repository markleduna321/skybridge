/** Placeholder monogram until SkyBridge supplies official logo files. */
export function BrandMark({ className = "size-7" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 32 32" className={className}>
      <rect width="32" height="32" rx="9" fill="#1D4ED8" />
      <path
        d="M6 22c4.5-8.5 15.5-8.5 20 0"
        fill="none"
        stroke="#fff"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M10 22c3-4.6 9-4.6 12 0"
        fill="none"
        stroke="#fff"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity=".6"
      />
      <circle cx="16" cy="10.5" r="2.4" fill="#D4AF37" />
    </svg>
  );
}
