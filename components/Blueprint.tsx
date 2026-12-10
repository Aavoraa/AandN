"use client";

/** Thin compass / north-point used as a small architectural flourish. */
export function NorthPoint({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} fill="none" stroke="currentColor" strokeWidth="0.8" aria-hidden>
      <circle cx="20" cy="20" r="14" />
      <path d="M20 4 L24 20 L20 18 L16 20 Z" fill="currentColor" />
      <text x="17.5" y="3" fontSize="5" fill="currentColor" stroke="none" fontFamily="var(--font-jost)">
        N
      </text>
    </svg>
  );
}
