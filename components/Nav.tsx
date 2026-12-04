"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { company, nav, tel, whatsappHref } from "@/content/site";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { lockScroll } from "@/lib/scroll";
import { LogoLockup } from "./Logo";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#home");
  const [indicator, setIndicator] = useState({ left: 0, width: 0, visible: false });
  const listRef = useRef<HTMLUListElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const tl = useRef<gsap.core.Timeline>(null);

  /* Solid background after the hero, hide on scroll down, reveal on scroll up */
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > window.innerHeight * 0.75);
      setHidden(y > window.innerHeight && y > last + 4);
      if (y < last - 4) setHidden(false);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Active section tracking */
  useEffect(() => {
    const ids = nav.map((n) => n.href);
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(`#${e.target.id}`);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ids.forEach((id) => {
      const el = document.querySelector(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  /* Animated indicator under the active link */
  useEffect(() => {
    const update = () => {
      const el = listRef.current?.querySelector<HTMLAnchorElement>(`a[href="${active}"]`);
      if (!el || !listRef.current) return setIndicator((s) => ({ ...s, visible: false }));
      const base = listRef.current.getBoundingClientRect();
      const r = el.getBoundingClientRect();
      setIndicator({ left: r.left - base.left, width: r.width, visible: active !== "#home" });
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [active]);

  /* Mobile menu timeline */
  useGSAP(
    () => {
      if (!menuRef.current) return;
      const q = gsap.utils.selector(menuRef);
      tl.current = gsap
        .timeline({ paused: true, defaults: { ease: "expo.inOut" } })
        .set(menuRef.current, { visibility: "visible" })
        .fromTo(menuRef.current, { clipPath: "inset(0% 0% 100% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.9 })
        .from(q(".m-link"), { yPercent: 110, duration: 0.9, stagger: 0.06, ease: "expo.out" }, "-=0.35")
        .from(q(".m-fade"), { autoAlpha: 0, y: 16, duration: 0.6, stagger: 0.05, ease: "power2.out" }, "-=0.6");
    },
    { scope: menuRef }
  );

  useEffect(() => {
    if (!tl.current) return;
    const reduce = prefersReducedMotion();
    if (open) {
      lockScroll(true);
      reduce ? tl.current.progress(1) : tl.current.timeScale(1).play();
      const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
      window.addEventListener("keydown", onKey);
      menuRef.current?.querySelector<HTMLAnchorElement>("a")?.focus({ preventScroll: true });
      return () => window.removeEventListener("keydown", onKey);
    } else {
      lockScroll(false);
      reduce ? tl.current.progress(0) : tl.current.timeScale(1.6).reverse();
    }
  }, [open]);


  return (
    <>
    <header
      className={`fixed inset-x-0 top-0 z-[60] transition-[transform,background-color,border-color] duration-700 ease-[var(--ease-arch)] ${
        hidden && !open ? "-translate-y-full" : "translate-y-0"
      } ${scrolled && !open ? "border-b border-ivory/10 bg-ink/88 backdrop-blur-md" : "border-b border-transparent bg-transparent"}`}
    >
      <nav aria-label="Primary" className="mx-auto flex h-20 max-w-[1600px] items-center justify-between px-5 text-ivory sm:px-8 lg:h-24 lg:px-12">
        <a href="#home" className="relative z-[60]" aria-label="A&N Establishments — back to top" onClick={() => setOpen(false)}>
          <LogoLockup />
        </a>

        <ul ref={listRef} className="relative hidden items-center gap-9 xl:flex">
          {nav.map((n) => (
            <li key={n.href}>
              <a
                href={n.href}
                aria-current={active === n.href ? "true" : undefined}
                className={`eyebrow block py-2 transition-opacity duration-500 ${active === n.href ? "opacity-100" : "opacity-70 hover:opacity-100"}`}
              >
                {n.label}
              </a>
            </li>
          ))}
          <span
            aria-hidden
            className="absolute -bottom-1 h-px bg-bronze transition-all duration-700 ease-[var(--ease-arch)]"
            style={{ left: indicator.left, width: indicator.width, opacity: indicator.visible ? 1 : 0 }}
          />
        </ul>

        <div className="relative z-[60] flex items-center gap-4">
          <a href="#contact" className="btn btn-ghost hidden !min-h-11 !px-5 md:inline-flex" onClick={() => setOpen(false)}>
            Start your project
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.25} aria-hidden />
          </a>
          <button
            ref={toggleRef}
            type="button"
            className="group flex h-11 w-11 items-center justify-center xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            <span className="relative block h-3 w-7">
              <span
                className={`absolute left-0 h-px w-7 bg-current transition-transform duration-500 ease-[var(--ease-arch)] ${
                  open ? "top-1/2 rotate-45" : "top-0"
                }`}
              />
              <span
                className={`absolute left-0 h-px bg-current transition-all duration-500 ease-[var(--ease-arch)] ${
                  open ? "top-1/2 w-7 -rotate-45" : "top-full w-5 group-hover:w-7"
                }`}
              />
            </span>
          </button>
        </div>
      </nav>
    </header>

      {/* Mobile / tablet menu — outside the header so `fixed` is relative to the viewport */}
      <div
        ref={menuRef}
        id="mobile-menu"
        className="invisible fixed inset-0 z-[55] flex flex-col bg-ink text-ivory xl:hidden"
        aria-hidden={!open}
        inert={!open}
      >
        <div className="blueprint-grid pointer-events-none absolute inset-0 text-ivory opacity-40" aria-hidden />
        <div className="relative flex flex-1 flex-col justify-center px-6 pt-24 sm:px-12">
          <ul className="space-y-1 sm:space-y-2">
            {nav.map((n, i) => (
              <li key={n.href} className="overflow-hidden">
                <a
                  href={n.href}
                  onClick={() => setOpen(false)}
                  className="m-link group flex items-baseline gap-5 py-1 font-serif text-[clamp(2.4rem,9vw,4.5rem)] font-light uppercase leading-[1.05]"
                >
                  <span className="eyebrow w-6 text-bronze">{String(i + 1).padStart(2, "0")}</span>
                  <span className="transition-transform duration-700 ease-[var(--ease-arch)] group-hover:translate-x-3">{n.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="relative grid gap-6 border-t border-ivory/10 px-6 py-8 text-sm sm:grid-cols-3 sm:px-12">
          <div className="m-fade">
            <p className="eyebrow mb-2 text-concrete">Call</p>
            {company.phones.map((p) => (
              <a key={p} href={tel(p)} className="block py-0.5">
                {p}
              </a>
            ))}
          </div>
          <div className="m-fade">
            <p className="eyebrow mb-2 text-concrete">Write</p>
            <a href={`mailto:${company.email}`} className="break-all">
              {company.email}
            </a>
          </div>
          <div className="m-fade">
            <p className="eyebrow mb-2 text-concrete">WhatsApp</p>
            <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="link-line">
              Send an enquiry <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.25} aria-hidden />
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
