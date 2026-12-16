export function MarkerUnderline({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 300 24" preserveAspectRatio="none" aria-hidden="true">
      <path pathLength="1" d="M4 12 Q104 2 208 5 T296 8 Q215 9 86 19 Q123 14 245 17" />
    </svg>
  );
}
