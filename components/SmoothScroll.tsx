"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/gsap";
import { scrollToHash } from "@/lib/scroll";

/** Lenis smooth scrolling synced to GSAP's ticker, plus smooth in-page anchors. */
export default function SmoothScroll() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey) return;
      const hash = a.getAttribute("href")!;
      if (hash.length < 2 || !document.querySelector(hash)) return;
      e.preventDefault();
      scrollToHash(hash);
    };
    document.addEventListener("click", onClick);

    // Recalculate trigger positions once fonts and late images have settled
    const refresh = () => ScrollTrigger.refresh();
    document.fonts.ready.then(refresh);
    window.addEventListener("load", refresh);

    if (prefersReducedMotion())
      return () => {
        document.removeEventListener("click", onClick);
        window.removeEventListener("load", refresh);
      };

    // Wheel input is routed through the pager below (defined once Lenis exists)
    let pageWheel: (e: WheelEvent) => boolean = () => true;
    const lenis = new Lenis({
      lerp: 0.1,
      wheelMultiplier: 0.9,
      smoothWheel: true,
      virtualScroll: ({ event }) => (event.type === "wheel" ? pageWheel(event as WheelEvent) : true),
    });
    window.__lenis = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2); // ease in-out: a calm start and landing
    const sections = () =>
      // a pinned section is moved into a pin spacer, so match it there too
      [...document.querySelectorAll<HTMLElement>("main > section, main > .pin-spacer > section, body footer")].map((s) => {
        // a pinned section is wrapped in a pin spacer: measure the wrapper
        const el = s.parentElement?.classList.contains("pin-spacer") ? s.parentElement : s;
        const r = el.getBoundingClientRect();
        return { top: r.top + window.scrollY, height: r.height };
      });
    const blocked = () =>
      lenis.isStopped ||
      document.documentElement.style.overflow === "hidden" ||
      !!document.querySelector('[role="dialog"][aria-modal="true"]');

    /*
     * Mouse-wheel paging: one wheel flick moves one step.
     *  - A section that fits the screen is one step: the flick goes to the next section.
     *  - A taller section (including the scroll-driven fly-through, process and details)
     *    is paged through a screen at a time, so nothing is skipped and its animation
     *    plays step by step; the last step of it leads into the next section.
     * A trackpad swipe and its inertia count as one flick. Touch, keyboard and the
     * scrollbar keep normal scrolling, with the gentle snap further down.
     */
    const stops = () => {
      const vh = window.innerHeight;
      const max = document.documentElement.scrollHeight - vh;
      const out: number[] = [];
      for (const { top, height } of sections()) {
        out.push(top);
        const extra = height - vh;
        if (extra > vh * 0.15) {
          const n = Math.ceil(extra / (vh * 0.9));
          for (let k = 1; k <= n; k++) out.push(top + (extra * k) / n);
        }
      }
      return [...new Set(out.map((v) => Math.round(Math.min(Math.max(v, 0), max))))].sort((a, b) => a - b);
    };

    let paging = false;
    let gestureUsed = false;
    let lastWheel = 0;
    let lastAbs = 0;
    pageWheel = (e) => {
      if (e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY) || e.deltaY === 0) return true;
      // scrollable overlays (project dialog, menu) keep their own wheel scrolling
      if (blocked() || e.composedPath().some((n) => n instanceof HTMLElement && n.hasAttribute("data-lenis-prevent"))) return true;
      e.preventDefault();

      const now = performance.now();
      const abs = Math.abs(e.deltaY);
      const gap = now - lastWheel;
      // a new flick: a pause in wheel events, or a clear surge during a trackpad's inertia
      const fresh = gap > 160 || (abs > 24 && abs > lastAbs * 1.8);
      lastWheel = now;
      lastAbs = abs;
      if (fresh) gestureUsed = false;
      if (paging || gestureUsed) return false;

      const y = window.scrollY;
      const list = stops();
      const target = e.deltaY > 0 ? list.find((s) => s > y + 4) : [...list].reverse().find((s) => s < y - 4);
      if (target === undefined) return false;

      gestureUsed = true;
      paging = true;
      const dist = Math.abs(target - y) / window.innerHeight;
      const duration = Math.min(1.9, 1.25 + dist * 0.4); // seconds: unhurried, a touch longer for longer trips
      lenis.scrollTo(target, {
        duration,
        easing: ease,
        force: true,
        onComplete: () => (paging = false),
      });
      window.setTimeout(() => (paging = false), duration * 1000 + 250);
      return false;
    };

    /*
     * Gentle snap for touch, keyboard and scrollbar: when scrolling stops within
     * half a screen of a section's start, glide the rest of the way.
     */
    const SNAP_RANGE = 0.5; // fraction of the viewport height
    let timer = 0;
    let snapping = false;
    const trySnap = () => {
      // wheel paging already lands exactly where it should
      if (snapping || paging || performance.now() - lastWheel < 2400 || blocked()) return;
      if (document.activeElement?.matches("input, textarea, select")) return;
      const y = window.scrollY;
      const vh = window.innerHeight;
      const max = document.documentElement.scrollHeight - vh;
      let best: number | null = null;
      for (const { top } of sections()) {
        const t = Math.min(top, max);
        const d = t - y;
        if (Math.abs(d) < 2) return; // already aligned
        if (Math.abs(d) <= vh * SNAP_RANGE && (best === null || Math.abs(d) < Math.abs(best - y))) best = t;
      }
      if (best === null) return;
      snapping = true;
      lenis.scrollTo(best, { duration: 0.9, easing: ease, onComplete: () => (snapping = false) });
      // a wheel/touch during the glide cancels it; never stay locked out
      window.setTimeout(() => (snapping = false), 1100);
    };
    const onScroll = () => {
      if (snapping || paging) return;
      // the smooth-wheel tail creeps on for a while: once it is nearly still, let the pending check run
      if (timer && Math.abs(lenis.velocity) < 0.6) return;
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        timer = 0;
        trySnap();
      }, 180);
    };
    lenis.on("scroll", onScroll);

    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("click", onClick);
      window.removeEventListener("load", refresh);
      gsap.ticker.remove(tick);
      lenis.destroy();
      delete window.__lenis;
    };
  }, []);

  return null;
}
