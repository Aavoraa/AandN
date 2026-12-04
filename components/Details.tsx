"use client";

import Image from "next/image";
import { useRef } from "react";
import { images } from "@/content/site";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { SectionLabel } from "./motion";

const plates = [
  { img: images.commFrame, label: "Facades", note: "Proportion, rhythm and the play of light across a building's face.", size: "w-[78vw] md:w-[34vw] aspect-[3/4]", y: "md:mt-0" },
  { img: images.buildSlabs, label: "Structure", note: "The frame beneath every finish — columns, slabs and the discipline of alignment.", size: "w-[70vw] md:w-[24vw] aspect-[4/5]", y: "md:mt-[18vh]" },
  { img: images.interiorKitchen, label: "Interiors", note: "Spaces planned around how they will be lived in.", size: "w-[86vw] md:w-[42vw] aspect-[16/11]", y: "md:mt-[6vh]" },
  { img: images.detailMarble, label: "Material finishes", note: "Stone, timber, glass and metal — selected and detailed with care.", size: "w-[66vw] md:w-[22vw] aspect-[3/4]", y: "md:mt-[26vh]" },
  { img: images.buildScaffold, label: "Construction", note: "Workmanship on site, coordinated day by day.", size: "w-[80vw] md:w-[30vw] aspect-[4/5]", y: "md:mt-[2vh]" },
  { img: images.detailCurve, label: "Texture", note: "Surfaces that age gracefully and reward a closer look.", size: "w-[72vw] md:w-[26vw] aspect-[3/4]", y: "md:mt-[16vh]" },
];

export default function Details() {
  const root = useRef<HTMLElement>(null);
  const rail = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion() || !rail.current) return;
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        const distance = () => rail.current!.scrollWidth - window.innerWidth;
        const tween = gsap.to(rail.current, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
          },
        });
        // Each plate's photo drifts against the scroll for depth
        gsap.utils.toArray<HTMLElement>(".dt-img").forEach((el) => {
          gsap.fromTo(
            el,
            { xPercent: -8 },
            { xPercent: 8, ease: "none", scrollTrigger: { trigger: el.parentElement, containerAnimation: tween, start: "left right", end: "right left", scrub: true } }
          );
        });
        gsap.to(".dt-word", {
          xPercent: -30,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: () => `+=${distance()}`, scrub: true },
        });
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} aria-labelledby="details-title" className="relative overflow-hidden bg-charcoal text-ivory lg:h-[100svh]">
      {/* Ghost word */}
      <p
        aria-hidden
        className="dt-word display pointer-events-none absolute bottom-[-0.12em] left-0 whitespace-nowrap text-[28vw] leading-none text-transparent [-webkit-text-stroke:1px_rgba(244,241,234,0.08)] lg:text-[22vw]"
      >
        Craft · Detail · Material
      </p>

      <div
        ref={rail}
        className="relative flex snap-x snap-mandatory scroll-px-5 sm:scroll-px-8 items-start gap-6 overflow-x-auto px-5 py-24 [scrollbar-width:none] sm:px-8 md:gap-10 lg:h-full lg:snap-none lg:items-center lg:overflow-visible lg:px-12 lg:py-0"
      >
        {/* Intro panel */}
        <div className="w-[82vw] shrink-0 snap-start self-center sm:w-[60vw] lg:w-[34vw] lg:pr-10">
          <SectionLabel no="06" className="text-ivory/60">
            Architectural details
          </SectionLabel>
          <h2 id="details-title" className="display display-lg mt-8">
            Details make <br />
            <span className="script text-[1.15em] normal-case text-bronze">the difference.</span>
          </h2>
          <p className="lede mt-8 max-w-sm text-ivory/70">
            A building is remembered for its whole, but it is made in its details. These are the things we pay attention to.
          </p>
          <p className="eyebrow mt-10 flex items-center gap-3 text-ivory/45">
            <span className="h-px w-8 bg-ivory/40" aria-hidden />
            <span className="lg:hidden">Swipe</span>
            <span className="hidden lg:inline">Scroll</span>
          </p>
        </div>

        {plates.map((p, i) => (
          <figure key={p.label} className={`group shrink-0 snap-start ${p.y}`}>
            <div className={`relative overflow-hidden bg-graphite ${p.size}`}>
              <div className="dt-img absolute -inset-x-[10%] inset-y-0">
                <Image src={p.img.src} alt={p.img.alt} fill sizes="(min-width: 1024px) 75vw, 160vw" className="object-cover transition-transform duration-[1.6s] ease-[var(--ease-out-soft)] group-hover:scale-[1.06]" />
              </div>
            </div>
            <figcaption className="mt-4 flex max-w-[22rem] gap-4">
              <span className="eyebrow pt-1 tabular-nums text-bronze transition-transform duration-700 ease-[var(--ease-arch)] group-hover:translate-x-1">{String(i + 1).padStart(2, "0")}</span>
              <span>
                <span className="block font-serif text-xl font-light uppercase tracking-wide">{p.label}</span>
                <span className="mt-1 block text-sm leading-relaxed text-ivory/55">{p.note}</span>
              </span>
            </figcaption>
          </figure>
        ))}
        <div className="w-px shrink-0 lg:w-[8vw]" aria-hidden />
      </div>
    </section>
  );
}
