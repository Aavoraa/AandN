"use client";

import { useRef } from "react";
import { useDrawOnScroll } from "./motion";

/**
 * Elevation of a slim contemporary apartment tower, in the spirit of the
 * exterior photo beside it: staggered cantilevered balconies with glass
 * railings and planters, a band of vertical fins, a rooftop pergola and a
 * double-height glass lobby. Drawn stroke-by-stroke as it enters the viewport.
 */
export function ElevationDrawing({ className = "" }: { className?: string }) {
  const ref = useRef<SVGSVGElement>(null);
  useDrawOnScroll(ref, { scrub: 1, start: "top 85%", end: "center 45%" });

  const ground = 360;
  const podium = 46; // double-height lobby
  const floors = 9;
  const fh = 26;
  const L = 140; // tower left edge
  const R = 280; // tower right edge
  const base = ground - podium; // top of podium
  const top = base - floors * fh; // roof level
  const finX = [196, 204, 212, 220, 228]; // vertical fin band
  const levels = Array.from({ length: floors }, (_, i) => base - (i + 1) * fh); // each floor's slab (top)

  return (
    <svg ref={ref} viewBox="0 0 400 392" fill="none" stroke="currentColor" strokeWidth="0.8" className={className} aria-hidden>
      {/* ground */}
      <line data-draw x1="20" y1={ground} x2="385" y2={ground} strokeWidth="1.1" />
      <line data-draw x1="20" y1={ground + 4} x2="385" y2={ground + 4} strokeDasharray="2 4" opacity="0.5" />

      {/* tower volume */}
      <path data-draw d={`M${L} ${base} V${top} H${R} V${base}`} strokeWidth="1.1" />

      {/* floor slabs, with balconies cantilevered alternately left and right */}
      {levels.map((y, i) => {
        const left = i % 2 === 0;
        const bx = left ? L - 26 : R + 26; // balcony outer edge
        return (
          <g key={i}>
            <path data-draw d={`M${L} ${y} H${R}`} opacity="0.55" />
            {/* balcony slab */}
            <path data-draw d={left ? `M${L} ${y + fh} H${bx} V${y + fh - 2.5} H${L}` : `M${R} ${y + fh} H${bx} V${y + fh - 2.5} H${R}`} strokeWidth="1" />
            {/* glass railing */}
            <path data-draw d={left ? `M${bx} ${y + fh - 2.5} V${y + fh - 11} H${L}` : `M${bx} ${y + fh - 2.5} V${y + fh - 11} H${R}`} opacity="0.7" />
            {/* planter shrub on the balcony edge */}
            <path
              data-draw
              d={
                left
                  ? `M${bx + 2} ${y + fh - 11} q3 -7 7 -2 q3 -6 7 0 q2 -4 5 1`
                  : `M${bx - 23} ${y + fh - 11} q3 -7 7 -2 q3 -6 7 0 q2 -4 5 1`
              }
              opacity="0.6"
            />
          </g>
        );
      })}

      {/* floor-to-ceiling glazing either side of the fins */}
      {levels.map((y, i) => (
        <g key={`w${i}`} opacity="0.45">
          <rect data-draw x={L + 10} y={y + 3} width="18" height={fh - 5} />
          <rect data-draw x={L + 32} y={y + 3} width="18" height={fh - 5} />
          <rect data-draw x={R - 50} y={y + 3} width="18" height={fh - 5} />
          <rect data-draw x={R - 28} y={y + 3} width="18" height={fh - 5} />
        </g>
      ))}

      {/* vertical fins running the full height */}
      {finX.map((x) => (
        <line key={x} data-draw x1={x} y1={top} x2={x} y2={base} opacity="0.6" />
      ))}

      {/* roof: parapet and pergola with slats */}
      <path data-draw d={`M${L - 6} ${top} H${R + 6}`} strokeWidth="1.1" />
      <path data-draw d={`M${L + 14} ${top} V${top - 18} M${R - 14} ${top} V${top - 18} M${L + 6} ${top - 18} H${R - 6}`} />
      {Array.from({ length: 9 }).map((_, i) => (
        <line key={i} data-draw x1={L + 20 + i * 12.5} y1={top - 18} x2={L + 20 + i * 12.5} y2={top - 13} opacity="0.6" />
      ))}

      {/* podium: double-height glass lobby with canopy */}
      <path data-draw d={`M${L - 10} ${ground} V${base} H${R + 10} V${ground}`} strokeWidth="1.1" />
      {Array.from({ length: 7 }).map((_, i) => (
        <line key={i} data-draw x1={L + 6 + i * 23} y1={base + 6} x2={L + 6 + i * 23} y2={ground} opacity="0.5" />
      ))}
      <path data-draw d={`M${L - 10} ${base + 20} H${R + 10}`} opacity="0.45" />
      <path data-draw d={`M${L - 34} ${base + 14} H${L + 70}`} strokeWidth="1.1" />

      {/* tree */}
      <path data-draw d={`M340 ${ground} V${ground - 35}`} opacity="0.6" />
      <path data-draw d={`M316 ${ground - 46} q-4 -20 14 -24 q6 -16 22 -8 q18 -2 16 16 q8 12 -6 20 q-4 12 -20 8 q-14 6 -22 -4 q-10 0 -4 -8 Z`} opacity="0.5" />

      {/* vertical dimension */}
      <path data-draw d={`M${L - 64} ${base} V${top} M${L - 70} ${base} H${L - 58} M${L - 70} ${top} H${L - 58}`} opacity="0.6" />

      <g fill="currentColor" stroke="none" fontSize="8" letterSpacing="1.5" fontFamily="var(--font-jost)" opacity="0.75">
        <text x={L - 80} y={(base + top) / 2} transform={`rotate(-90 ${L - 80} ${(base + top) / 2})`}>
          RESIDENTIAL TOWER
        </text>
        <text x={L - 10} y={ground + 22}>ELEVATION</text>
      </g>
    </svg>
  );
}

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
