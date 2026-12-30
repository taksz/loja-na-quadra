/** Logo da Quadra: uma quadrinha amarela (linha e círculo do meio) e o nome. */
export function Logo({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 132 32" role="img" aria-label="Quadra">
      <rect x="0.75" y="6.75" width="18.5" height="18.5" rx="2" fill="var(--acento)" stroke="currentColor" strokeWidth="1.5" />
      <path d="M10 6.75v18.5" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="10" cy="16" r="3.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <text x="26" y="25" fill="currentColor" fontFamily="var(--fonte)" fontWeight="600" fontSize="27" letterSpacing="-1">
        quadra
      </text>
    </svg>
  );
}
