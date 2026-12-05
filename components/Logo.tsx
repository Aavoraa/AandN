import type { CSSProperties } from "react";

type Props = { className?: string; style?: CSSProperties };

const mask = (file: string): CSSProperties => ({
  WebkitMaskImage: `url(/brand/${file})`,
  maskImage: `url(/brand/${file})`,
});

/** Building mark from the official A&N Establishments identity. Inherits currentColor. */
export function LogoMark({ className = "h-9 w-10", style }: Props) {
  return <span role="img" aria-label="A&N Establishments" className={`brand-mask ${className}`} style={{ ...mask("logo-mark.svg"), ...style }} />;
}

/** Script wordmark with "AESTHETIC NIRVANA". Aspect ≈ 3.3 : 1. */
export function LogoWordmark({ className = "h-10 w-[8.25rem]", style }: Props) {
  return <span aria-hidden className={`brand-mask ${className}`} style={{ ...mask("logo-wordmark.svg"), ...style }} />;
}

/** Stacked full lockup (mark above wordmark). Aspect ≈ 1.8 : 1. */
export function LogoFull({ className = "h-28 w-[12.5rem]", style }: Props) {
  return <span role="img" aria-label="A&N Establishments — Aesthetic Nirvana" className={`brand-mask ${className}`} style={{ ...mask("logo-full.svg"), ...style }} />;
}

/** Horizontal lockup used in the navigation. */
export function LogoLockup({ className = "" }: { className?: string }) {
  return (
    <span className={`flex items-center gap-3 ${className}`}>
      <LogoMark className="h-8 w-9 md:h-9 md:w-10" />
      <span className="h-8 w-px bg-current opacity-25" aria-hidden />
      <LogoWordmark className="brand-gold h-10 w-[8.3rem] md:h-[3.1rem] md:w-[10.25rem]" />
      <span className="sr-only">A&N Establishments — Aesthetic Nirvana</span>
    </span>
  );
}
