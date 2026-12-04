"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, MapPin, X } from "lucide-react";
import { serviceTitle, type Project } from "@/content/site";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { lockScroll, scrollToHash } from "@/lib/scroll";

export default function ProjectModal({ project, onClose }: { project: Project | null; onClose: () => void }) {
  const panel = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);
  const [shown, setShown] = useState<Project | null>(null);
  const [slide, setSlide] = useState(0);

  /* Mount → animate in; unmount after animating out */
  useEffect(() => {
    if (project) {
      lastFocus.current = document.activeElement as HTMLElement;
      setShown(project);
      setSlide(0);
      lockScroll(true);
    } else if (shown && panel.current) {
      const done = () => {
        setShown(null);
        lockScroll(false);
        lastFocus.current?.focus({ preventScroll: true });
      };
      if (prefersReducedMotion()) done();
      else gsap.to(panel.current, { clipPath: "inset(100% 0% 0% 0%)", duration: 0.8, ease: "expo.inOut", onComplete: done });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [project]);

  useEffect(() => {
    if (!shown || !panel.current) return;
    closeBtn.current?.focus({ preventScroll: true });
    if (prefersReducedMotion()) return;
    const q = gsap.utils.selector(panel);
    const tl = gsap.timeline();
    tl.fromTo(panel.current, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1, ease: "expo.inOut" })
      .from(q(".pm-img"), { scale: 1.2, duration: 1.6, ease: "expo.out" }, 0.3)
      .from(q(".pm-in"), { y: 30, autoAlpha: 0, duration: 1, stagger: 0.06, ease: "power3.out" }, 0.55);
    return () => {
      tl.kill();
    };
  }, [shown]);

  /* Keyboard: Escape, arrows, focus trap */
  useEffect(() => {
    if (!shown) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") setSlide((s) => (s + 1) % shown.gallery.length);
      if (e.key === "ArrowLeft") setSlide((s) => (s - 1 + shown.gallery.length) % shown.gallery.length);
      if (e.key === "Tab" && panel.current) {
        const f = panel.current.querySelectorAll<HTMLElement>("button, a[href]");
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [shown, onClose]);

  if (!shown) return null;
  const p = shown;
  const img = p.gallery[slide];

  const discuss = () => {
    window.dispatchEvent(new CustomEvent("enquiry:type", { detail: p.category }));
    onClose();
    window.setTimeout(() => scrollToHash("#contact"), 850);
  };

  return (
    <div
      ref={panel}
      role="dialog"
      aria-modal="true"
      aria-labelledby="pm-title"
      className="fixed inset-0 z-[80] overflow-y-auto overscroll-contain bg-ink text-ivory"
      data-lenis-prevent
    >
      {/* Top bar */}
      <div className="sticky top-0 z-10 flex items-center justify-between border-b border-ivory/10 bg-ink/85 px-5 py-4 backdrop-blur-md sm:px-8 lg:px-12">
        <p className="eyebrow text-ivory/60">
          {serviceTitle(p.category)} <span className="mx-2 text-bronze">/</span> {p.status}
        </p>
        <button ref={closeBtn} type="button" onClick={onClose} className="eyebrow flex items-center gap-3 py-2 hover:text-bronze" aria-label="Close project">
          Close <X className="h-4 w-4" strokeWidth={1.25} aria-hidden />
        </button>
      </div>

      {/* Gallery */}
      <div className="relative h-[62svh] min-h-[360px] w-full overflow-hidden md:h-[78svh]">
        {p.gallery.map((g, i) => (
          <div key={g.src} className="absolute inset-0 transition-opacity duration-1000 ease-[var(--ease-arch)]" style={{ opacity: i === slide ? 1 : 0 }} aria-hidden={i !== slide}>
            <Image src={g.src} alt={g.alt} fill sizes="120vw" className="pm-img object-cover" priority={i === 0} />
          </div>
        ))}
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-transparent" />
        {p.sample && (
          <span className="eyebrow absolute left-5 top-5 bg-ivory px-3 py-1.5 !text-[9px] text-charcoal sm:left-8 lg:left-12">
            Sample content — for layout demonstration
          </span>
        )}
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-6 px-5 pb-6 sm:px-8 lg:px-12">
          <h2 id="pm-title" className="pm-in display display-md max-w-3xl">
            {p.name}
          </h2>
          {p.gallery.length > 1 && (
            <div className="pm-in flex shrink-0 items-center gap-2">
              <span className="eyebrow mr-3 tabular-nums text-ivory/70">
                {String(slide + 1).padStart(2, "0")} / {String(p.gallery.length).padStart(2, "0")}
              </span>
              <button
                type="button"
                className="flex h-11 w-11 items-center justify-center border border-ivory/30 transition-colors hover:border-ivory hover:bg-ivory hover:text-ink"
                onClick={() => setSlide((s) => (s - 1 + p.gallery.length) % p.gallery.length)}
                aria-label="Previous image"
              >
                <ArrowLeft className="h-4 w-4" strokeWidth={1.25} aria-hidden />
              </button>
              <button
                type="button"
                className="flex h-11 w-11 items-center justify-center border border-ivory/30 transition-colors hover:border-ivory hover:bg-ivory hover:text-ink"
                onClick={() => setSlide((s) => (s + 1) % p.gallery.length)}
                aria-label="Next image"
              >
                <ArrowRight className="h-4 w-4" strokeWidth={1.25} aria-hidden />
              </button>
            </div>
          )}
        </div>
      </div>
      <p className="sr-only" aria-live="polite">
        {img.alt}
      </p>

      {/* Body */}
      <div className="mx-auto grid max-w-[1600px] gap-14 px-5 py-14 sm:px-8 md:grid-cols-12 md:py-20 lg:px-12">
        <div className="md:col-span-7">
          <p className="pm-in eyebrow text-bronze">Project overview</p>
          <p className="pm-in mt-6 font-serif text-[clamp(1.4rem,2.2vw,2rem)] font-light leading-snug text-ivory/90">{p.overview}</p>

          <div className="pm-in mt-12 grid grid-cols-3 gap-3 md:gap-4">
            {p.gallery.map((g, i) => (
              <button
                key={g.src}
                type="button"
                onClick={() => setSlide(i)}
                className={`relative aspect-[4/3] overflow-hidden transition-opacity ${i === slide ? "opacity-100 outline outline-1 outline-offset-4 outline-bronze" : "opacity-55 hover:opacity-100"}`}
                aria-label={`Show image ${i + 1}: ${g.alt}`}
              >
                <Image src={g.src} alt="" fill sizes="30vw" className="object-cover" />
              </button>
            ))}
          </div>
        </div>

        <aside className="md:col-span-4 md:col-start-9">
          <div className="pm-in">
            <p className="eyebrow text-bronze">Location</p>
            <p className="mt-3 flex items-start gap-2 text-ivory/85">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-bronze" strokeWidth={1.25} aria-hidden />
              {p.location}
            </p>
          </div>
          <div className="pm-in mt-10">
            <p className="eyebrow text-bronze">Specifications</p>
            <dl className="mt-3 divide-y divide-ivory/10 border-y border-ivory/10">
              {p.specs.map((s) => (
                <div key={s.label} className="flex justify-between gap-6 py-3 text-sm">
                  <dt className="text-ivory/55">{s.label}</dt>
                  <dd className="text-right text-ivory/90">{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="pm-in mt-10">
            <p className="eyebrow text-bronze">Scope of work</p>
            <ul className="mt-3 space-y-2 text-sm text-ivory/85">
              {p.scope.map((s) => (
                <li key={s} className="flex gap-3">
                  <span className="mt-[0.6em] h-px w-3 shrink-0 bg-bronze" aria-hidden />
                  {s}
                </li>
              ))}
            </ul>
          </div>
          <button type="button" onClick={discuss} className="pm-in btn btn-light mt-12 w-full">
            Discuss a similar project <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.25} aria-hidden />
          </button>
        </aside>
      </div>
    </div>
  );
}
