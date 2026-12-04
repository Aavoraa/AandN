"use client";

import { useRef } from "react";
import { useDrawOnScroll } from "./motion";

/**
 * Elevation drawing of a multi-storey residential building with dimension
 * lines — drawn stroke-by-stroke as it enters the viewport.
 */
export function ElevationDrawing({ className = "" }: { className?: string }) {
  const ref = useRef<SVGSVGElement>(null);
  useDrawOnScroll(ref, { scrub: 1, start: "top 85%", end: "center 45%" });

  const floors = 8;
  const fh = 34;
  const x0 = 70;
  const w = 220;
  const ground = 360;
  const top = ground - floors * fh;

  return (
    <svg ref={ref} viewBox="0 0 400 420" fill="none" stroke="currentColor" strokeWidth="0.8" className={className} aria-hidden>
      {/* ground line */}
      <line data-draw x1="10" y1={ground} x2="390" y2={ground} strokeWidth="1.1" />
      <line data-draw x1="10" y1={ground + 4} x2="390" y2={ground + 4} strokeDasharray="2 4" opacity="0.5" />
      {/* main volume */}
      <path data-draw d={`M${x0} ${ground} V${top} H${x0 + w} V${ground}`} strokeWidth="1.1" />
      {/* parapet & roof */}
      <path data-draw d={`M${x0 - 8} ${top} H${x0 + w + 8} M${x0 + 40} ${top} V${top - 22} H${x0 + 120} V${top}`} />
      {/* floor slabs with balcony projection */}
      {Array.from({ length: floors - 1 }).map((_, i) => {
        const y = ground - (i + 1) * fh;
        return <path key={i} data-draw d={`M${x0} ${y} H${x0 + w} M${x0 + w} ${y} H${x0 + w + 18} V${y - 12}`} opacity="0.85" />;
      })}
      {/* windows */}
      {Array.from({ length: floors - 1 }).map((_, f) =>
        [0, 1, 2, 3].map((c) => {
          const y = ground - (f + 1) * fh + 8;
          const x = x0 + 16 + c * 50;
          return <rect key={`${f}-${c}`} data-draw x={x} y={y} width="30" height="20" opacity="0.6" />;
        })
      )}
      {/* entrance */}
      <path data-draw d={`M${x0 + 90} ${ground} V${ground - 26} H${x0 + 130} V${ground}`} />
      {/* vertical dimension */}
      <path data-draw d={`M${x0 - 34} ${ground} V${top} M${x0 - 40} ${ground} H${x0 - 28} M${x0 - 40} ${top} H${x0 - 28}`} opacity="0.7" />
      {/* horizontal dimension */}
      <path data-draw d={`M${x0} ${ground + 26} H${x0 + w} M${x0} ${ground + 20} V${ground + 32} M${x0 + w} ${ground + 20} V${ground + 32}`} opacity="0.7" />
      {/* grid axes */}
      {[0, 1, 2, 3, 4].map((i) => (
        <line key={i} data-draw x1={x0 + i * (w / 4)} y1={top - 40} x2={x0 + i * (w / 4)} y2={top - 10} strokeDasharray="3 3" opacity="0.5" />
      ))}
      <g fill="currentColor" stroke="none" fontSize="8" letterSpacing="1.5" fontFamily="var(--font-jost)" opacity="0.75">
        {["A", "B", "C", "D", "E"].map((l, i) => (
          <text key={l} x={x0 + i * (w / 4) - 2.5} y={top - 46}>
            {l}
          </text>
        ))}
        <text x={x0 + w / 2 - 24} y={ground + 44}>FRONT ELEVATION</text>
        <text x={x0 - 50} y={(ground + top) / 2} transform={`rotate(-90 ${x0 - 50} ${(ground + top) / 2})`}>
          G + 7
        </text>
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
