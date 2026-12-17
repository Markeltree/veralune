/** Veralune wordmark: a crescent cradling a small brilliant, then the name in spaced serif caps. */
export function Mark({ size = 26 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path
        d="M21.5 4.6A12 12 0 1 0 27.4 22a9.6 9.6 0 1 1-5.9-17.4Z"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <path d="M19 12.2h6l1.6 2.3L22 20.6l-4.6-6.1 1.6-2.3Z" stroke="currentColor" strokeWidth="1.1" strokeLinejoin="round" />
      <path d="M17.4 14.5h9.2M20.4 12.2l1.6 8.4 1.6-8.4" stroke="currentColor" strokeWidth=".8" />
    </svg>
  );
}

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`logo ${className}`} aria-label="Veralune">
      <Mark />
      <span className="logo-word">VERALUNE</span>
    </span>
  );
}
