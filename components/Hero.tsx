"use client";

import Image from "next/image";
import { useRef } from "react";
import { ArrowDownRight, ArrowRight } from "lucide-react";
import { hero, company } from "@/content/site";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";

const WORD_1 = "Aesthetic";
const WORD_2 = "Nirvana";

/** Letters are rendered by React (not SplitText), so GSAP never rewrites React-owned DOM. */
function Letters({ text }: { text: string }) {
  return (
    <>
      {text.split("").map((c, i) => (
        <span key={i} className="hw-ch inline-block">
          {c}
        </span>
      ))}
    </>
  );
}

/**
 * Hero: "AESTHETIC" in spaced capitals over "Nirvana" in the brand script.
 * The building rises from the bottom edge of the hero and is shown whole;
 * on desktop the copy sits in the open sky either side of the tall tower.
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
        .from(q(".hw-rule"), { scaleX: 0, duration: 1.6, ease: "expo.inOut" }, 0.2)
        .from(q(".hw-1 .hw-ch"), { y: 18, opacity: 0, duration: 1.4, stagger: { each: 0.05, from: "center" } }, 0.3)
        .fromTo(q(".hw-2"), { clipPath: "inset(-20% 100% -30% 0%)" }, { clipPath: "inset(-20% 0% -30% 0%)", duration: 2.2, ease: "power2.inOut" }, 0.55)
        .from(q(".h-build-inner"), { yPercent: 35, duration: 2.4 }, 0.5)
        .from(q(".h-fade"), { y: 20, autoAlpha: 0, duration: 1.1, stagger: 0.08, ease: "power3.out" }, 1.3);

      // Scroll: the name drifts back, the building comes slightly forward
      const st = { trigger: el, start: "top top", end: "bottom top", scrub: true } as const;
      gsap.to(q(".h-word"), { yPercent: 40, opacity: 0.2, ease: "none", scrollTrigger: st });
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
        const layers = [
          { sel: ".h-word-inner", d: -8 },
          { sel: ".h-build-inner", d: 14 },
        ].map((l) => ({ d: l.d, x: gsap.quickTo(q(l.sel), "x", { duration: 1.2, ease: "power3.out" }) }));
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
            "radial-gradient(60% 48% at 50% 74%, rgba(168,139,101,.16), transparent 72%), radial-gradient(40% 30% at 50% 40%, rgba(244,241,234,.04), transparent 70%), linear-gradient(180deg, #101110 0%, #171817 40%, #1b1c1a 100%)",
        }}
        aria-hidden
      />
      <div className="grain pointer-events-none absolute inset-0 -z-10 opacity-30" aria-hidden />

      {/* ── Wordmark ── */}
      <h1
        aria-label={`${company.name} — ${company.brand}`}
        className="h-word h-in invisible pointer-events-none relative z-0 m-0 select-none pt-[96px] text-center md:pt-[104px]"
      >
        <span className="h-word-inner block">
          <span className="flex items-center justify-center gap-4 sm:gap-8">
            <span className="hw-rule h-px w-10 origin-right bg-bronze sm:w-24" aria-hidden />
            <span className="hw-1 font-sans text-[clamp(0.95rem,2.2vw,2.2rem)] font-light uppercase tracking-[0.55em] text-ivory [margin-right:-0.55em]">
              <Letters text={WORD_1} />
            </span>
            <span className="hw-rule h-px w-10 origin-left bg-bronze sm:w-24" aria-hidden />
          </span>
          <span className="hw-2 hw-script mt-1 block font-script text-[clamp(5.4rem,12.5vw,12.5rem)] leading-[0.95] sm:-mt-2">
            {WORD_2}
          </span>
        </span>
      </h1>

      {/* ── Copy: stacked on phones, either side of the tower on desktop ── */}
      <div className="h-content relative z-[2] mx-auto w-full max-w-[1600px] px-5 pt-5 sm:px-8 lg:absolute lg:inset-x-0 lg:top-[45%] lg:flex lg:items-start lg:justify-between lg:px-12 lg:pt-0">
        <div className="h-fade max-w-md text-center lg:max-w-[19rem] lg:text-left xl:max-w-[22rem]">
          <p className="eyebrow mb-3 flex items-center justify-center gap-3 text-bronze lg:justify-start">
            <span className="h-px w-8 bg-bronze" aria-hidden />
            Construction &amp; Building Development
          </p>
          <p className="text-[0.98rem] leading-relaxed text-ivory/75">{hero.statement}</p>
        </div>
        <div className="h-fade mt-6 flex flex-col items-stretch gap-3 xs:flex-row xs:justify-center lg:mt-0 lg:flex-col lg:items-end">
          <a href={hero.primaryCta.href} className="btn btn-light">
            {hero.primaryCta.label}
            <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.25} aria-hidden />
          </a>
          <a href={hero.secondaryCta.href} className="btn btn-ghost text-ivory">
            {hero.secondaryCta.label}
            <ArrowDownRight className="h-3.5 w-3.5" strokeWidth={1.25} aria-hidden />
          </a>
        </div>
      </div>

      {/* ── Building: rises from the bottom edge, always shown whole ── */}
      <div className="h-build h-in invisible pointer-events-none relative z-[1] mt-auto flex origin-bottom justify-center pt-6 sm:min-h-0 sm:flex-1 lg:pt-4">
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
            className="block h-auto max-h-[42svh] w-auto max-w-full origin-bottom sm:max-h-full sm:scale-[1.07]"
          />
        </div>
      </div>
    </section>
  );
}
