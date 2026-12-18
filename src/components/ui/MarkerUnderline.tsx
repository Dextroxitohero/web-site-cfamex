export function MarkerUnderline({ className, gradientId }: { className: string; gradientId?: string }) {
  return (
    <svg className={className} viewBox="0 0 300 24" preserveAspectRatio="none" aria-hidden="true">
      {gradientId && (
        <defs>
          <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ff172e" />
            <stop offset="100%" stopColor="#ff8a00" />
          </linearGradient>
        </defs>
      )}
      <path pathLength="1" stroke={gradientId ? `url(#${gradientId})` : undefined} d="M4 12 Q104 2 208 5 T296 8 Q215 9 86 19 Q123 14 245 17" />
    </svg>
  );
}
