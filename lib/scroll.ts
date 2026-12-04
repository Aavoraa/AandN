"use client";

import type Lenis from "lenis";

declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

/** Smoothly scroll to an in-page anchor such as "#contact". */
export function scrollToHash(hash: string) {
  const el = document.querySelector<HTMLElement>(hash);
  if (!el) return;
  const lenis = window.__lenis;
  // A link inside a scroll-locked overlay (mobile menu) must unlock first
  document.documentElement.style.overflow = "";
  if (lenis) {
    if (lenis.isStopped) lenis.start();
    lenis.scrollTo(el, { duration: 1.6, easing: (t) => 1 - Math.pow(1 - t, 4), force: true });
  } else el.scrollIntoView({ behavior: "smooth" });
  history.replaceState(null, "", hash);
}

export function lockScroll(lock: boolean) {
  const lenis = window.__lenis;
  if (lock) {
    lenis?.stop();
    document.documentElement.style.overflow = "hidden";
  } else {
    // start() resets in-flight scrolls, so only call it when actually stopped
    if (lenis?.isStopped) lenis.start();
    document.documentElement.style.overflow = "";
  }
}
