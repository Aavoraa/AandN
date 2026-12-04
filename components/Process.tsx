"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { images, process } from "@/content/site";
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { SectionLabel } from "./motion";

const STAGES = process.length;

/* ───────────── Plan view (stages 1–3) ───────────── */
function PlanDrawing() {
  return (
    <svg viewBox="0 0 600 460" fill="none" stroke="currentColor" strokeWidth="1" className="h-full w-full" aria-hidden>
      {/* 01 — site: plot boundary, setbacks, trees, north */}
      <g data-s="1">
        <path data-d d="M60 40 H540 V420 H60 Z" strokeWidth="1.4" />
        <path data-d d="M95 75 H505 V385 H95 Z" strokeDasharray="6 6" opacity="0.55" />
        {[
          [80, 60],
          [520, 60],
          [80, 400],
          [520, 400],
          [300, 405],
        ].map(([x, y], i) => (
          <circle key={i} data-d cx={x} cy={y} r="11" opacity="0.6" />
        ))}
        <path data-d d="M565 70 m0 -20 l6 22 l-6 -4 l-6 4 z" />
      </g>
      {/* 02 — plan: walls, rooms, doors */}
      <g data-s="2" strokeWidth="2.2">
        <path data-d d="M130 105 H470 V355 H130 Z" />
        <path data-d d="M130 215 H300 M300 105 V355 M300 260 H470 M390 260 V355 M210 215 V355" strokeWidth="1.6" />
        <g strokeWidth="1" opacity="0.8">
          <path data-d d="M300 165 A 30 30 0 0 1 270 195" />
          <path data-d d="M300 300 A 28 28 0 0 0 328 328" />
          <path data-d d="M210 285 A 26 26 0 0 1 236 311" />
          <path data-d d="M250 355 A 30 30 0 0 1 280 325" />
          <path data-d d="M390 300 A 24 24 0 0 0 414 324" />
        </g>
        <g strokeWidth="1" opacity="0.6">
          <path data-d d="M140 115 H200 V160 H140 Z" />
          <path data-d d="M320 120 H450 V200 H320 Z" />
          <path data-d d="M400 275 H455 V340 H400 Z" />
        </g>
      </g>
      {/* 03 — estimation: dimensions, grid bubbles, hatching */}
      <g data-s="3" strokeWidth="0.8" opacity="0.85">
        <path data-d d="M130 82 H470 M130 76 V88 M300 76 V88 M470 76 V88" />
        <path data-d d="M492 105 V355 M486 105 H498 M486 260 H498 M486 355 H498" />
        {[130, 210, 300, 390, 470].map((x) => (
          <g key={x}>
            <path data-d d={`M${x} 380 V398`} strokeDasharray="3 3" />
            <circle data-d cx={x} cy="408" r="9" />
          </g>
        ))}
        {Array.from({ length: 9 }).map((_, i) => (
          <path key={i} data-d d={`M${140 + i * 17} 345 L${160 + i * 17} 225`} opacity="0.35" />
        ))}
      </g>
      <g data-s="3" data-fade fill="currentColor" stroke="none" fontSize="10" letterSpacing="2" fontFamily="var(--font-jost)" opacity="0">
        <text x="200" y="72">12 000</text>
        <text x="370" y="72">10 500</text>
        <text x="505" y="185">9 000</text>
        {["1", "2", "3", "4", "5"].map((n, i) => (
          <text key={n} x={[130, 210, 300, 390, 470][i] - 3} y="412" fontSize="9">
            {n}
          </text>
        ))}
        <text x="150" y="160" fontSize="8">LIVING</text>
        <text x="345" y="235" fontSize="8">KITCHEN</text>
        <text x="315" y="315" fontSize="8">BED</text>
        <text x="140" y="300" fontSize="8">BED</text>
      </g>
    </svg>
  );
}

/* ───────────── Elevation (stages 4–5) ───────────── */
function ElevationBuild() {
  const g = 430; // ground
  const fh = 58;
  const floors = 5;
  const cols = [130, 202, 274, 346, 418, 490];
  return (
    <svg viewBox="0 0 600 460" fill="none" stroke="currentColor" strokeWidth="1.2" className="h-full w-full" aria-hidden>
      {/* 04 — structure: columns rise, slabs cast */}
      <g data-s="4">
        <path data-d d={`M40 ${g} H560`} strokeWidth="1.6" />
        {cols.map((x) => (
          <path key={x} data-d d={`M${x} ${g} V${g - floors * fh}`} strokeWidth="2.4" />
        ))}
        {Array.from({ length: floors }).map((_, i) => (
          <path key={i} data-d d={`M118 ${g - (i + 1) * fh} H502`} strokeWidth="3" />
        ))}
        <path data-d d={`M100 ${g - floors * fh - 26} H200 M150 ${g - floors * fh - 26} V${g - floors * fh}`} opacity="0.7" />
        <path data-d d={`M95 ${g - floors * fh - 26} V${g - floors * fh - 40} H205`} opacity="0.5" strokeDasharray="4 4" />
      </g>
      {/* 05 — finishing: glazing, balconies, parapet, landscape */}
      <g data-s="5" strokeWidth="0.9">
        {Array.from({ length: floors - 1 }).map((_, f) =>
          cols.slice(0, -1).map((x, c) => {
            const y = g - (f + 2) * fh + 10;
            return <rect key={`${f}-${c}`} data-d x={x + 10} y={y} width="52" height={fh - 18} />;
          })
        )}
        {Array.from({ length: floors - 1 }).map((_, f) => (
          <path key={f} data-d d={`M118 ${g - (f + 1) * fh - 14} H502 M118 ${g - (f + 1) * fh} V${g - (f + 1) * fh - 14} M502 ${g - (f + 1) * fh} V${g - (f + 1) * fh - 14}`} opacity="0.8" />
        ))}
        <path data-d d={`M110 ${g - floors * fh - 10} H510 M110 ${g - floors * fh} V${g - floors * fh - 10} M510 ${g - floors * fh} V${g - floors * fh - 10}`} />
        <path data-d d={`M262 ${g} V${g - 40} H358 V${g} M250 ${g - 44} H370`} strokeWidth="1.2" />
        {[70, 545].map((x) => (
          <g key={x}>
            <path data-d d={`M${x} ${g} V${g - 34}`} />
            <circle data-d cx={x} cy={g - 50} r="20" />
          </g>
        ))}
      </g>
      <g data-s="5" data-fade opacity="0">
        {Array.from({ length: floors - 1 }).map((_, f) =>
          cols.slice(0, -1).map((x, c) => (
            <rect key={`${f}-${c}`} x={x + 10} y={g - (f + 2) * fh + 10} width="52" height={fh - 18} fill="var(--color-bronze)" opacity={(f + c) % 3 === 0 ? 0.55 : 0.18} />
          ))
        )}
      </g>
    </svg>
  );
}

export default function Process() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const plan = useRef<HTMLDivElement>(null);
  const elev = useRef<HTMLDivElement>(null);
  const photo = useRef<HTMLDivElement>(null);
  const st = useRef<ScrollTrigger | null>(null);
  const [active, setActive] = useState(0);
  const [reduced, setReduced] = useState(false);

  useGSAP(
    () => {
      if (prefersReducedMotion()) {
        setReduced(true);
        return;
      }
      const q = gsap.utils.selector(root);
      const strokes = Array.from(root.current!.querySelectorAll<SVGGeometryElement>("[data-d]"));
      strokes.forEach((p) => {
        const len = p.getTotalLength();
        gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
      });

      const tl = gsap.timeline({ defaults: { ease: "none" } });
      const draw = (s: number, at: number, dur = 0.8) => {
        tl.to(q(`[data-s="${s}"] [data-d]`), { strokeDashoffset: 0, duration: dur, stagger: dur / 30 }, at);
        tl.to(q(`[data-s="${s}"][data-fade]`), { opacity: 1, duration: 0.3 }, at + dur * 0.6);
      };
      draw(1, 0.05);
      draw(2, 1);
      draw(3, 2);
      // 04: the plan lays down into the ground plane as the structure rises from it
      tl.to(plan.current, { rotateX: 64, yPercent: 30, scale: 0.92, opacity: 0.28, duration: 0.7, ease: "power2.inOut" }, 3);
      draw(4, 3.2, 0.75);
      draw(5, 4, 0.8);
      // 06: technical drawing gives way to architectural photography
      tl.fromTo(photo.current, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.7, ease: "power2.inOut" }, 5);
      tl.fromTo(photo.current!.querySelector("img"), { scale: 1.25 }, { scale: 1, duration: 0.9 }, 5);
      tl.to(elev.current, { opacity: 0.0, duration: 0.5 }, 5.3);
      tl.to({}, { duration: 0.15 }, 5.85);

      st.current = ScrollTrigger.create({
        trigger: track.current,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.6,
        animation: tl,
        onUpdate: (self) => setActive(Math.min(STAGES - 1, Math.floor(self.progress * STAGES * 0.999))),
      });
    },
    { scope: root }
  );

  const goTo = (i: number) => {
    const t = st.current;
    if (!t) return;
    const y = t.start + ((i + 0.55) / STAGES) * (t.end - t.start);
    if (window.__lenis) window.__lenis.scrollTo(y, { duration: 1.4 });
    else window.scrollTo({ top: y, behavior: "smooth" });
  };

  return (
    <section id="process" ref={root} aria-labelledby="process-title" className="relative bg-ink text-ivory">
      <div ref={track} className={reduced ? "" : "h-[260vh] md:h-[300vh]"}>
        <div className={`${reduced ? "py-24" : "sticky top-0 h-[100svh]"} overflow-hidden`}>
          <div className="blueprint-grid pointer-events-none absolute inset-0 text-ivory opacity-60" aria-hidden />
          <div className="relative mx-auto grid h-full max-w-[1600px] grid-rows-[auto_1fr_auto] gap-4 px-5 pb-6 pt-24 sm:px-8 md:grid-cols-12 md:grid-rows-1 md:gap-10 md:pb-10 md:pt-28 lg:px-12">
            {/* ── Heading (mobile on top, desktop inside right column) ── */}
            <div className="md:hidden">
              <SectionLabel no="04" className="text-ivory/60">
                Our process
              </SectionLabel>
              <h2 className="display mt-4 text-[2.1rem]">
                Every great space <span className="text-bronze">has a process.</span>
              </h2>
            </div>

            {/* ── Drawing stage ── */}
            <div className="relative min-h-0 md:col-span-7 md:self-center">
              <div className="relative mx-auto aspect-[600/460] max-h-full w-full max-w-[860px] [perspective:1400px]">
                {/* corner registration */}
                <span className="absolute -left-2 -top-2 h-4 w-4 border-l border-t border-bronze/70" aria-hidden />
                <span className="absolute -bottom-2 -right-2 h-4 w-4 border-b border-r border-bronze/70" aria-hidden />
                <div ref={plan} className="absolute inset-0 text-ivory/80 [transform-origin:50%_100%]">
                  <PlanDrawing />
                </div>
                <div ref={elev} className="absolute inset-0 text-ivory">
                  <ElevationBuild />
                </div>
                <div ref={photo} className="absolute inset-0 overflow-hidden" style={{ clipPath: reduced ? undefined : "inset(100% 0% 0% 0%)" }}>
                  <Image src={images.aptCurves.src} alt={`${images.aptCurves.alt} — the handover`} fill sizes="(min-width: 768px) 80vw, 130vw" quality={90} className="object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent" />
                  <p className="eyebrow absolute bottom-4 left-4 text-ivory/90">Handover — the finished space</p>
                </div>
                {/* stage caption */}
                <p className="eyebrow absolute -bottom-7 left-0 flex w-full justify-between text-ivory/45">
                  <span>{active < 3 ? "Plan view" : active < 5 ? "Front elevation" : "Photograph"}</span>
                  <span className="tabular-nums">Sheet {String(active + 1).padStart(2, "0")} / {String(STAGES).padStart(2, "0")}</span>
                </p>
              </div>
            </div>

            {/* ── Stages ── */}
            <div className="flex min-h-0 flex-col md:col-span-5 md:justify-center lg:col-span-4 lg:col-start-9">
              <div className="hidden md:block">
                <SectionLabel no="04" className="text-ivory/60">
                  Our process
                </SectionLabel>
                <h2 id="process-title" className="display mt-6 text-[clamp(2.2rem,3.4vw,3.75rem)]">
                  Every great space <br />
                  <span className="text-bronze">has a process.</span>
                </h2>
              </div>

              {/* Mobile: active stage only */}
              <div className="relative md:hidden" aria-live="polite">
                <div className="mb-3 flex gap-1.5" aria-hidden>
                  {process.map((_, i) => (
                    <span key={i} className={`h-px flex-1 transition-colors duration-500 ${i <= active ? "bg-bronze" : "bg-ivory/20"}`} />
                  ))}
                </div>
                <div key={active} className="animate-[fadeUp_.6s_var(--ease-out-soft)]">
                  <p className="eyebrow text-bronze">Stage {process[active].no}</p>
                  <h3 className="mt-2 font-serif text-[1.65rem] font-light uppercase leading-tight">{process[active].title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ivory/70">{process[active].text}</p>
                </div>
              </div>

              {/* Desktop: full list */}
              <ol className="relative mt-10 hidden border-l border-ivory/12 md:block">
                <span
                  aria-hidden
                  className="absolute -left-px top-0 w-px bg-bronze transition-[height] duration-500"
                  style={{ height: reduced ? "100%" : `${((active + 1) / STAGES) * 100}%` }}
                />
                {process.map((s, i) => {
                  const on = reduced || i === active;
                  return (
                    <li key={s.no}>
                      <button
                        type="button"
                        onClick={() => goTo(i)}
                        aria-current={i === active ? "step" : undefined}
                        className="group block w-full py-3 pl-7 text-left"
                      >
                        <span className="flex items-baseline gap-4">
                          <span className={`eyebrow tabular-nums transition-colors duration-500 ${on ? "text-bronze" : "text-ivory/35"}`}>{s.no}</span>
                          <span
                            className={`font-serif text-[1.35rem] font-light uppercase leading-tight transition-colors duration-500 lg:text-[1.5rem] ${
                              on ? "text-ivory" : "text-ivory/40 group-hover:text-ivory/70"
                            }`}
                          >
                            {s.title}
                          </span>
                        </span>
                        <span
                          className={`grid transition-[grid-template-rows,opacity] duration-700 ease-[var(--ease-arch)] ${on ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
                        >
                          <span className="overflow-hidden">
                            <span className="block max-w-sm pb-1 pl-[2.6rem] pt-2 text-sm leading-relaxed text-ivory/65">{s.text}</span>
                          </span>
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ol>
              <p className="mt-4 hidden text-xs leading-relaxed text-ivory/40 md:mt-8 md:block">
                The exact scope at each stage is agreed individually with every client.
              </p>
            </div>
          </div>
        </div>
      </div>
      <style>{`@keyframes fadeUp{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}`}</style>
    </section>
  );
}
