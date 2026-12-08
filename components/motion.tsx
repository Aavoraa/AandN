"use client";

import Image, { type ImageProps } from "next/image";
import { memo, useRef, type ElementType, type ReactNode } from "react";
import { gsap, ScrollTrigger, SplitText, useGSAP, prefersReducedMotion } from "@/lib/gsap";

/* ───────────── Section label: "01 / WHO WE ARE" ───────────── */
export function SectionLabel({ no, children, className = "" }: { no: string; children: ReactNode; className?: string }) {
  return (
    <p className={`eyebrow flex items-center gap-4 ${className}`}>
      <span className="tabular-nums">{no}</span>
      <span className="h-px w-10 bg-current opacity-40" aria-hidden />
      <span>{children}</span>
    </p>
  );
}

/* ───────────── Line-by-line masked text reveal ─────────────
   Memoised: SplitText restructures the DOM, so React must never re-render
   the split content after mount (copy is static by design). */
export const RevealText = memo(RevealTextImpl, () => true);

function RevealTextImpl({
  as: Tag = "div",
  children,
  className = "",
  delay = 0,
  stagger = 0.09,
  start = "top 85%",
  immediate = false,
}: {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  delay?: number;
  stagger?: number;
  start?: string;
  immediate?: boolean;
}) {
  const ref = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      if (!ref.current || prefersReducedMotion()) return;
      let ctx: gsap.Context | undefined;
      let cancelled = false;
      document.fonts.ready.then(() => {
        if (cancelled || !ref.current) return;
        ctx = gsap.context(() => {
          SplitText.create(ref.current!, {
            type: "lines",
            mask: "lines",
            linesClass: "reveal-line",
            autoSplit: true,
            onSplit: (self) =>
              gsap.from(self.lines, {
                yPercent: 110,
                duration: 1.25,
                ease: "expo.out",
                stagger,
                delay,
                scrollTrigger: immediate ? undefined : { trigger: ref.current, start, once: true },
              }),
          });
        }, ref);
      });
      return () => {
        cancelled = true;
        ctx?.revert();
      };
    },
    { scope: ref }
  );
  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}

/* ───────────── Fade-up for small groups ───────────── */
export function FadeUp({
  children,
  className = "",
  delay = 0,
  y = 28,
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  as?: ElementType;
}) {
  const ref = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      if (!ref.current || prefersReducedMotion()) return;
      gsap.from(ref.current, {
        y,
        autoAlpha: 0,
        duration: 1.2,
        delay,
        ease: "power3.out",
        scrollTrigger: { trigger: ref.current, start: "top 88%", once: true },
      });
    },
    { scope: ref }
  );
  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}

/* ───────────── Image with clip reveal + scroll parallax ───────────── */
type RevealImageProps = Omit<ImageProps, "fill" | "className"> & {
  className?: string;
  imgClassName?: string;
  /** Parallax travel in percent of the image height (0 disables). */
  parallax?: number;
  /** Direction the mask opens from. */
  from?: "bottom" | "top" | "left" | "right" | "center";
  hoverZoom?: boolean;
};

export function RevealImage({
  className = "",
  imgClassName = "",
  parallax = 10,
  from = "bottom",
  hoverZoom = true,
  alt,
  ...img
}: RevealImageProps) {
  const wrap = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!wrap.current || !inner.current || prefersReducedMotion()) return;
      const clip = {
        bottom: "inset(100% 0% 0% 0%)",
        top: "inset(0% 0% 100% 0%)",
        left: "inset(0% 100% 0% 0%)",
        right: "inset(0% 0% 0% 100%)",
        center: "inset(18% 18% 18% 18%)",
      }[from];
      gsap.fromTo(
        wrap.current,
        { clipPath: clip },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 1.6,
          ease: "expo.inOut",
          scrollTrigger: { trigger: wrap.current, start: "top 88%", once: true },
        }
      );
      gsap.fromTo(inner.current, { scale: 1.25 }, {
        scale: 1,
        duration: 2,
        ease: "expo.out",
        scrollTrigger: { trigger: wrap.current, start: "top 88%", once: true },
      });
      if (parallax) {
        gsap.fromTo(
          inner.current.firstElementChild,
          { yPercent: -parallax / 2 },
          {
            yPercent: parallax / 2,
            ease: "none",
            scrollTrigger: { trigger: wrap.current, start: "top bottom", end: "bottom top", scrub: true },
          }
        );
      }
    },
    { scope: wrap }
  );

  return (
    <div ref={wrap} className={`group relative overflow-hidden ${className}`}>
      <div ref={inner} className="absolute inset-0">
        <div className="absolute inset-x-0 -inset-y-[8%]">
          <Image
            fill
            alt={alt}
            sizes={img.sizes ?? "(min-width: 1024px) 70vw, 130vw"}
            className={`object-cover ${hoverZoom ? "transition-transform duration-[1.6s] ease-[var(--ease-out-soft)] group-hover:scale-[1.06]" : ""} ${imgClassName}`}
            {...img}
          />
        </div>
      </div>
    </div>
  );
}

/* ───────────── Scroll-drawn SVG strokes ───────────── */
/** Draws every [data-draw] path/line inside the scope as it scrolls into view. */
export function useDrawOnScroll(scope: React.RefObject<HTMLElement | SVGSVGElement | null>, opts?: { scrub?: boolean | number; start?: string; end?: string }) {
  useGSAP(
    () => {
      const root = scope.current;
      if (!root) return;
      const paths = root.querySelectorAll<SVGGeometryElement>("[data-draw]");
      if (prefersReducedMotion()) return;
      paths.forEach((p) => {
        const len = p.getTotalLength();
        gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
      });
      gsap.to(paths, {
        strokeDashoffset: 0,
        ease: opts?.scrub ? "none" : "power2.inOut",
        duration: 2.2,
        stagger: 0.04,
        scrollTrigger: {
          trigger: root,
          start: opts?.start ?? "top 80%",
          end: opts?.end ?? "bottom 40%",
          scrub: opts?.scrub ?? false,
          once: !opts?.scrub,
        },
      });
    },
    { scope }
  );
}

export { ScrollTrigger };

/* ───────────── Small brand tag: "— AESTHETIC Nirvana —" ─────────────
   The identity line in miniature, for section headers. Inherits currentColor. */
export function BrandTag({ className = "" }: { className?: string }) {
  return (
    <p className={`flex select-none items-center gap-3 ${className}`}>
      <span className="h-px w-6 bg-[var(--tag-gold,var(--color-gold))] opacity-70 sm:w-8" aria-hidden />
      <span className="flex items-baseline gap-2.5">
        <span className="text-[0.62rem] font-light uppercase tracking-[0.5em] [margin-right:-0.5em]">Aesthetic</span>
        <span className="font-script text-[1.9rem] leading-none text-[var(--tag-gold,var(--color-gold))]">Nirvana</span>
      </span>
      <span className="h-px w-6 bg-[var(--tag-gold,var(--color-gold))] opacity-70 sm:w-8" aria-hidden />
    </p>
  );
}
