"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from "@/lib/gsap";

/**
 * Site-wide hover and scroll effects, opted into with data attributes:
 *  - scroll progress line under the top edge of the window
 *  - `.btn` and `[data-magnetic]`: drift towards the pointer (fine pointers only)
 *  - `[data-tilt]`: gentle 3D tilt with a soft light sheen (fine pointers only)
 *  - `[data-stagger]`: the element's children fade up one after another on scroll
 *  - `[data-drift="0.2"]`: moves against the scroll by that fraction, for depth
 * GSAP only sets inline transforms/opacity on these elements; none of them has a
 * React-owned style, and no other tween animates the same property on them.
 */
export default function Effects() {
  const bar = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (prefersReducedMotion()) return;

    // ── Scroll progress
    gsap.fromTo(
      bar.current,
      { scaleX: 0 },
      { scaleX: 1, ease: "none", scrollTrigger: { trigger: document.documentElement, start: "top top", end: "bottom bottom", scrub: 0.3 } }
    );

    // ── Staggered children
    gsap.utils.toArray<HTMLElement>("[data-stagger]").forEach((group) => {
      gsap.from(group.children, {
        y: 22,
        autoAlpha: 0,
        duration: 0.9,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: { trigger: group, start: "top 90%", once: true },
      });
    });

    // ── Depth drift
    gsap.utils.toArray<HTMLElement>("[data-drift]").forEach((el) => {
      const f = parseFloat(el.dataset.drift || "0.15");
      gsap.fromTo(
        el,
        { y: () => window.innerHeight * f * 0.5 },
        {
          y: () => -window.innerHeight * f * 0.5,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true, invalidateOnRefresh: true },
        }
      );
    });

    // Pointer effects: fine pointers only
    if (!window.matchMedia("(pointer: fine)").matches) return;

    // ── Magnetic buttons (delegated, so buttons rendered later work too)
    const mag = new WeakMap<HTMLElement, { x: gsap.QuickToFunc; y: gsap.QuickToFunc }>();
    const getMag = (el: HTMLElement) => {
      let m = mag.get(el);
      if (!m) {
        m = {
          x: gsap.quickTo(el, "x", { duration: 0.6, ease: "power3.out" }),
          y: gsap.quickTo(el, "y", { duration: 0.6, ease: "power3.out" }),
        };
        mag.set(el, m);
      }
      return m;
    };

    // ── Tilt
    const tilt = new WeakMap<HTMLElement, { rx: gsap.QuickToFunc; ry: gsap.QuickToFunc }>();
    const getTilt = (el: HTMLElement) => {
      let t = tilt.get(el);
      if (!t) {
        gsap.set(el, { transformPerspective: 1100 });
        t = {
          rx: gsap.quickTo(el, "rotationX", { duration: 0.8, ease: "power3.out" }),
          ry: gsap.quickTo(el, "rotationY", { duration: 0.8, ease: "power3.out" }),
        };
        tilt.set(el, t);
      }
      return t;
    };

    let magEl: HTMLElement | null = null;
    let tiltEl: HTMLElement | null = null;

    const onMove = (e: PointerEvent) => {
      const target = e.target as Element | null;
      const m = target?.closest<HTMLElement>(".btn, [data-magnetic]") ?? null;
      if (magEl && magEl !== m) {
        getMag(magEl).x(0);
        getMag(magEl).y(0);
      }
      magEl = m;
      if (m) {
        const r = m.getBoundingClientRect();
        const s = parseFloat(m.dataset.magnetic || "0.22");
        getMag(m).x((e.clientX - (r.left + r.width / 2)) * s);
        getMag(m).y((e.clientY - (r.top + r.height / 2)) * s * 1.4);
      }

      const t = target?.closest<HTMLElement>("[data-tilt]") ?? null;
      if (tiltEl && tiltEl !== t) {
        getTilt(tiltEl).rx(0);
        getTilt(tiltEl).ry(0);
      }
      tiltEl = t;
      if (t) {
        const r = t.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        getTilt(t).ry((px - 0.5) * 7);
        getTilt(t).rx((0.5 - py) * 5);
        t.style.setProperty("--mx", `${px * 100}%`);
        t.style.setProperty("--my", `${py * 100}%`);
      }
    };
    const onLeaveWindow = () => onMove({ target: null } as unknown as PointerEvent);

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeaveWindow);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeaveWindow);
    };
  });

  // Recalculate positions once late images/fonts have settled
  useGSAP(() => {
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 1200);
    return () => window.clearTimeout(id);
  });

  return (
    <div
      ref={bar}
      aria-hidden
      className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[2px] origin-left scale-x-0 bg-gradient-to-r from-bronze/60 via-bronze to-[#e2cca6] motion-reduce:hidden"
    />
  );
}
