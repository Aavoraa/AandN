"use client";

import Image from "next/image";
import { useRef } from "react";
import { ArrowDownRight, ArrowRight, MapPin } from "lucide-react";
import { hero, company, services } from "@/content/site";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";

/**
 * Hero: the intro copy and buttons across the top, and the whole building
 * rising from the bottom edge beneath them. (The "Aesthetic Nirvana" line is
 * shown as a small BrandTag in later sections.)
 */
export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current!;
      const q = gsap.utils.selector(el);
      if (prefersReducedMotion()) {
        gsap.set(q(".h-in"), { autoAlpha: 1 });
        return;
      }

      // Intro: capitals settle, the script is drawn left → right, the building rises
      const tl = gsap.timeline({ defaults: { ease: "expo.out" }, delay: 0.1 });
      tl.set(q(".h-in"), { autoAlpha: 1 }, 0)
        .fromTo(q(".h-sky"), { scale: 1.12, opacity: 0 }, { scale: 1, opacity: 1, duration: 2.2 }, 0)
        .from(q(".h-build-inner"), { yPercent: 35, duration: 2.4 }, 0.2)
        .from(q(".h-fade"), { y: 20, autoAlpha: 0, duration: 1.1, stagger: 0.08, ease: "power3.out" }, 0.9);

      // Scroll: the building comes slightly forward
      const st = { trigger: el, start: "top top", end: "bottom top", scrub: true } as const;
      gsap.to(q(".h-build"), { scale: 1.08, ease: "none", scrollTrigger: st });
      gsap.to(q(".h-sky"), { yPercent: 10, ease: "none", scrollTrigger: st });
      gsap.to(q(".h-content"), {
        yPercent: -30,
        autoAlpha: 0,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top top", end: "bottom 45%", scrub: true },
      });

      // Pointer depth (fine pointers only)
      if (window.matchMedia("(pointer: fine)").matches) {
        const layers = [{ sel: ".h-build-inner", d: 14 }].map((l) => ({ d: l.d, x: gsap.quickTo(q(l.sel), "x", { duration: 1.2, ease: "power3.out" }) }));
        const onMove = (e: PointerEvent) => {
          const nx = e.clientX / window.innerWidth - 0.5;
          layers.forEach((l) => l.x(nx * l.d * 2));
        };
        window.addEventListener("pointermove", onMove);
        return () => window.removeEventListener("pointermove", onMove);
      }
    },
    { scope: root }
  );

  return (
    <section
      id="home"
      ref={root}
      aria-label="Introduction"
      className="relative isolate flex min-h-[100svh] w-full flex-col sm:h-[100svh] sm:min-h-[640px] overflow-hidden bg-charcoal text-ivory"
    >
      {/* ── Sky: charcoal black, with a soft warm glow behind the building ── */}
      <div
        className="h-sky absolute inset-[-6%_0_0_0] -z-10"
        style={{
          background:
            "radial-gradient(60% 48% at 50% 74%, rgba(255,255,255,.07), transparent 72%), radial-gradient(40% 30% at 50% 40%, rgba(245,245,244,.04), transparent 70%), linear-gradient(180deg, #0f0f0f 0%, #171717 40%, #1c1c1c 100%)",
        }}
        aria-hidden
      />
      <div className="grain pointer-events-none absolute inset-0 -z-10 opacity-30" aria-hidden />

      {/* Faint drafting grid, strongest around the building */}
      <div
        className="blueprint-grid pointer-events-none absolute inset-0 -z-10 text-ivory opacity-[0.35] [mask-image:radial-gradient(70%_60%_at_50%_70%,#000,transparent_75%)]"
        aria-hidden
      />

      {/* ── Copy: stacked on phones; on desktop a headline column left and actions right, either side of the tower ── */}
      <div className="h-content relative z-[2] mx-auto w-full max-w-[1600px] px-5 pt-[112px] sm:px-8 md:pt-[128px] lg:absolute lg:inset-x-0 lg:top-0 lg:flex lg:items-start lg:justify-between lg:px-12 lg:pt-[19svh]">
        <div className="h-fade mx-auto max-w-md text-center sm:max-w-2xl lg:mx-0 lg:max-w-[40rem] lg:text-left">
          <p className="eyebrow mb-5 flex items-center justify-center gap-3 text-accent lg:justify-start">
            <span className="h-px w-8 bg-accent" aria-hidden />
            Construction &amp; Building Development
            <span className="hidden items-center gap-2 text-ivory/50 lg:inline-flex">
              <span className="text-accent/60">·</span>
              <MapPin className="h-3 w-3 text-accent" strokeWidth={1.25} aria-hidden />
              {company.address.city}
            </span>
          </p>
          <h1 className="display whitespace-nowrap text-[6.8vw] leading-[1.04] sm:text-[clamp(2rem,4.4vw,2.9rem)] lg:text-[clamp(2rem,3.4vw,3.8rem)]">
            <span className="sr-only">
              {company.name} — {company.brand}.{" "}
            </span>
            <span className="block">{hero.headline[0]}</span>
            <span className="hero-accent block">{hero.headline[1]}</span>
          </h1>
          <blockquote className="mx-auto mt-6 max-w-[25rem] border-accent/60 font-serif text-[1.05rem] font-light italic leading-snug text-ivory/75 lg:mx-0 lg:mt-6 lg:border-l lg:pl-4 lg:text-[1.1rem]">
            “{hero.quote}”
          </blockquote>
          <div className="mt-6 flex flex-col items-stretch gap-3 xs:flex-row xs:justify-center lg:justify-start">
            <a href={hero.primaryCta.href} className="btn btn-light !min-h-[2.85rem] !px-6 !text-[0.625rem]">
              {hero.primaryCta.label}
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.25} aria-hidden />
            </a>
            <a href={hero.secondaryCta.href} className="btn btn-ghost !min-h-[2.85rem] !px-6 !text-[0.625rem] text-ivory">
              {hero.secondaryCta.label}
              <ArrowDownRight className="h-3.5 w-3.5" strokeWidth={1.25} aria-hidden />
            </a>
          </div>
        </div>

        {/* What we build, in the brief's order */}
        <div className="h-fade hidden lg:flex lg:flex-col lg:items-end lg:pt-14">
          <p className="eyebrow mb-5 text-right text-ivory/45">What we build</p>
          <ol className="space-y-3 text-right">
            {services.map((sv) => (
              <li key={sv.key}>
                <a href="#services" className="group inline-flex items-baseline gap-4 font-serif text-[1.45rem] font-light uppercase leading-none text-ivory/85 transition-colors duration-500 hover:text-accent">
                  <span className="font-sans text-[0.62rem] tracking-[0.2em] text-accent">{sv.no}</span>
                  {sv.title}
                </a>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* ── Building: rises from the bottom edge, always shown whole ── */}
      <div className="h-build h-in invisible pointer-events-none relative z-[1] mt-auto flex origin-bottom justify-center pt-6 sm:min-h-0 sm:flex-1 lg:pt-[11svh]">
        <div className="h-build-inner flex h-full w-full items-end justify-center">
          <Image
            src={hero.building.src}
            alt={hero.building.alt}
            width={1598}
            height={919}
            sizes="(min-width: 1024px) 1600px, 110vw"
            quality={90}
            priority
            fetchPriority="high"
            className="block h-auto max-h-[42svh] w-auto max-w-full sm:max-h-full lg:max-w-[min(74%,116svh)] hero-building"
          />
        </div>
      </div>

      {/* ── Bottom right: a cue to scroll ── */}
      <div className="h-fade pointer-events-none absolute inset-x-0 bottom-0 z-[2] mx-auto hidden max-w-[1600px] items-end justify-between px-12 pb-8 lg:flex">
        <span aria-hidden />
        <p className="eyebrow flex items-center gap-4 text-ivory/55">
          Scroll
          <span className="relative block h-10 w-px overflow-hidden bg-ivory/15" aria-hidden>
            <span className="hero-scroll-cue absolute inset-x-0 top-0 h-1/2 bg-accent" />
          </span>
        </p>
      </div>
    </section>
  );
}
