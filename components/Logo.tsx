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

/** Stacked full lockup (mark above wordmark). Aspect ≈ 1.8 : 1.
 *  Two layers, like the navigation lockup: the hairline script gets the thickening halo
 *  (.brand-bold), the mark and the capitals keep their fine weight. */
export function LogoFull({ className = "h-28 w-[12.5rem]" }: Props) {
  return (
    <span role="img" aria-label="A&N Establishments — Aesthetic Nirvana" className={`relative block ${className}`}>
      <span className="brand-bold absolute inset-0">
        <span className="brand-mask brand-gold h-full w-full" style={mask("logo-full-script.svg")} />
      </span>
      <span className="brand-mask brand-gold absolute inset-0" style={mask("logo-full-rest.svg")} />
    </span>
  );
}

/** Horizontal lockup used in the navigation. */
export function LogoLockup({ className = "" }: { className?: string }) {
  return (
    <span className={`flex items-center gap-3 ${className}`}>
      <LogoMark className="brand-gold h-9 w-10 md:h-11 md:w-12" />
      <span className="h-9 w-px bg-gold/40 md:h-10" aria-hidden />
      <span aria-hidden className="relative block h-11 w-[9.1rem] md:h-14 md:w-[11.5rem]">
        {/* the hairline script gets a thickening halo; the capitals keep their fine weight */}
        <span className="brand-bold absolute inset-0">
          <span className="brand-mask brand-gold h-full w-full" style={mask("logo-wordmark-script.svg")} />
        </span>
        <span className="brand-mask brand-gold absolute inset-0" style={mask("logo-wordmark-caps.svg")} />
      </span>
      <span className="sr-only">A&N Establishments — Aesthetic Nirvana</span>
    </span>
  );
}
