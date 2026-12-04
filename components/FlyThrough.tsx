"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { images, type Img } from "@/content/site";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";

/**
 * Scroll-driven camera move:
 *  1. a street of buildings — framed photo panels either side of a centre building,
 *  2. the camera moves forward BETWEEN them (near panels part faster than far ones),
 *  3. the centre building opens out to fill the screen as we approach it,
 *  4. the camera drives INTO it and arrives in the interior.
 */
const DEST = images.aptAvenue;
const INSIDE = images.interiorLiving;

type Panel = { img: Img; pos: string; cls: string; side: "l" | "r"; depth: "near" | "far" };

/*
 * A symmetric street: tall outer buildings, shorter inner ones, the centre building between them.
 * Every frame shares one centre line (58vh) and a 2vw gap, so the row reads as one composition.
 * Each photo has its own calm colour: sky blue, sage green, a new tree-lined block, white, warm beige.
 */
const PANELS: Panel[] = [
  { img: images.aptRising, pos: "50% 50%", side: "l", depth: "near", cls: "left-[-14vw] top-[20vh] h-[70vh] w-[32vw] sm:left-[2vw] sm:w-[17vw]" },
  { img: images.aptForest, pos: "50% 50%", side: "l", depth: "far", cls: "left-[21vw] top-[29vh] h-[52vh] w-[12vw]" },
  { img: images.aptStacked, pos: "60% 50%", side: "r", depth: "far", cls: "right-[21vw] top-[29vh] h-[52vh] w-[12vw]" },
  { img: images.aptBeigeTower, pos: "50% 50%", side: "r", depth: "near", cls: "right-[-14vw] top-[20vh] h-[70vh] w-[32vw] sm:right-[2vw] sm:w-[17vw]" },
];

/** A soft shared grade: colours stay distinct but muted and warm, never punchy. */
const GRADE = "[filter:saturate(.8)_contrast(.96)_sepia(.06)]";

/** The centre building's frame, as clip-path insets (top right bottom left). */
const frame = () =>
  window.innerWidth < 640 ? "inset(30% 22% 20% 22% round 14px)" : "inset(26% 35% 16% 35% round 14px)";

export default function FlyThrough() {
  const root = useRef<HTMLElement>(null);
  const [reduced, setReduced] = useState(false);

  useGSAP(
    () => {
      if (prefersReducedMotion()) {
        setReduced(true);
        return;
      }
      const q = gsap.utils.selector(root);

      // 0 — as the section arrives, the street rises into place: centre first, then outwards, the same on both sides
      gsap
        .timeline({ scrollTrigger: { trigger: root.current, start: "top 90%", end: "top 10%", scrub: true } })
        .fromTo(q(".ft-far"), { clipPath: "inset(100% 0% 0% 0% round 14px)" }, { clipPath: "inset(0% 0% 0% 0% round 14px)", duration: 1, ease: "power2.out" }, 0)
        .fromTo(q(".ft-near"), { clipPath: "inset(100% 0% 0% 0% round 14px)" }, { clipPath: "inset(0% 0% 0% 0% round 14px)", duration: 1, ease: "power2.out" }, 0.25)
        .fromTo(q(".ft-img"), { scale: 1.25 }, { scale: 1, duration: 1.25, ease: "power2.out" }, 0);

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom bottom", scrub: 1, invalidateOnRefresh: true },
      });

      // 1–2 — move between the buildings: near panels part fastest, far panels follow and fade
      tl.to(q(".ft-t1"), { autoAlpha: 0, y: -40, duration: 0.8 }, 0.2)
        .to(q(".ft-near.ft-l"), { xPercent: -170, scale: 1.35, autoAlpha: 0, duration: 2.2, ease: "power1.in" }, 0)
        .to(q(".ft-near.ft-r"), { xPercent: 170, scale: 1.35, autoAlpha: 0, duration: 2.2, ease: "power1.in" }, 0)
        .to(q(".ft-far.ft-l"), { xPercent: -160, scale: 1.2, autoAlpha: 0, duration: 2.0, ease: "power1.in" }, 0.25)
        .to(q(".ft-far.ft-r"), { xPercent: 160, scale: 1.2, autoAlpha: 0, duration: 2.0, ease: "power1.in" }, 0.25)
        // the photo drifts inside each frame as we pass it, mirrored left and right
        .to(q(".ft-l .ft-img"), { xPercent: 7, duration: 2.2 }, 0)
        .to(q(".ft-r .ft-img"), { xPercent: -7, duration: 2.2 }, 0)

        // 3 — the centre building (top layer, so it always covers the side panels) opens to fill the screen as the camera keeps moving forward
        .fromTo(q(".ft-dest"), { clipPath: frame }, { clipPath: "inset(0% 0% 0% 0% round 0px)", duration: 2.6, ease: "power2.inOut" }, 0.4)
        .fromTo(q(".ft-dest-img"), { scale: 1 }, { scale: 1.08, duration: 2.6 }, 0.4)

        // 4 — drive in through the entrance and arrive inside
        .to(q(".ft-dest-img"), { scale: 1.7, duration: 1.8, ease: "power2.in" }, 3.1)
        .fromTo(q(".ft-dest-shade"), { opacity: 0 }, { opacity: 0.55, duration: 1.8, ease: "power2.in" }, 3.1)
        .fromTo(q(".ft-inside"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.7 }, 4.4)
        .fromTo(q(".ft-inside-img"), { scale: 1.15 }, { scale: 1, duration: 1.6, ease: "power2.out" }, 4.4)
        .fromTo(q(".ft-t2"), { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.7 }, 5.1)
        .to({}, { duration: 0.8 }, 5.8);
    },
    { scope: root }
  );

  if (reduced) {
    return (
      <section aria-label="Spaces built for life" className="relative h-[100svh] overflow-hidden">
        <Image src={INSIDE.src} alt={INSIDE.alt} fill sizes="(min-width: 768px) 150vw, 360vw" quality={90} className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/15 to-ink/20" />
        <div className="absolute inset-x-0 bottom-[12vh] px-6 text-center text-ivory">
          <p className="eyebrow text-ivory/90">Step inside</p>
          <p className="display mt-4 text-[clamp(2.2rem,5vw,5rem)]">Spaces built for life.</p>
        </div>
      </section>
    );
  }

  return (
    <section ref={root} aria-label="A journey into the building" className="relative h-[440vh] bg-ivory">
      <div className="sticky top-0 h-[100svh] overflow-hidden bg-ivory">
        {/* Soft ground and light */}
        <div
          className="absolute inset-0"
          style={{ background: "radial-gradient(60% 55% at 50% 62%, #fbf9f4, transparent 75%), linear-gradient(180deg,#efebe3 0%,#f4f1ea 55%,#e6e1d7 100%)" }}
          aria-hidden
        />

        {/* Street of buildings either side */}
        {PANELS.map((p) => (
          <div
            key={p.img.src}
            className={`ft-${p.depth} ft-${p.side} absolute ${p.cls} ${p.depth === "near" ? "z-[3]" : "z-[1]"} ${
              p.side === "l" ? "origin-right" : "origin-left"
            } overflow-hidden rounded-[14px] shadow-[0_28px_60px_-24px_rgba(16,17,16,.35)] ${p.depth === "far" ? "hidden sm:block" : ""}`}
            aria-hidden
          >
            <div className="ft-img absolute inset-y-0 -inset-x-[9%]">
              <Image src={p.img.src} alt="" fill loading="eager" sizes={p.depth === "near" ? "(min-width: 640px) 80vw, 240vw" : "60vw"} quality={90} className={`object-cover ${GRADE}`} style={{ objectPosition: p.pos }} />
            </div>
          </div>
        ))}

        {/* The building we fly towards, then into */}
        <div className="ft-dest absolute inset-0 z-[4] [clip-path:inset(26%_35%_16%_35%_round_14px)] max-sm:[clip-path:inset(30%_22%_20%_22%_round_14px)] [will-change:clip-path]">
          <div className="ft-dest-img absolute inset-0 origin-[58%_68%]">
            <Image src={DEST.src} alt="" fill loading="eager" sizes="(min-width: 768px) 200vw, 450vw" quality={90} className={`object-cover object-[45%_50%] ${GRADE}`} />
          </div>
          <div className="ft-dest-shade absolute inset-0 bg-ink opacity-0" />
        </div>

        {/* Arrival: inside the building */}
        <div className="ft-inside invisible absolute inset-0 z-[5]">
          <div className="ft-inside-img absolute inset-0">
            <Image src={INSIDE.src} alt={INSIDE.alt} fill sizes="(min-width: 768px) 150vw, 360vw" quality={90} className="object-cover" />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/15 to-ink/20" />
        </div>

        {/* Copy */}
        <div className="ft-t1 pointer-events-none absolute inset-x-0 top-[9vh] z-[6] px-6 text-center text-charcoal sm:top-[7vh]">
          <p className="eyebrow text-bronze-deep">Between vision and reality</p>
          <p className="script mt-1 text-[clamp(3rem,6.5vw,6.5rem)] leading-[1] text-bronze-deep">craftsmanship</p>
        </div>
        <div className="ft-t2 invisible pointer-events-none absolute inset-x-0 bottom-[12vh] z-[6] px-6 text-center text-ivory">
          <p className="eyebrow text-ivory/90">Step inside</p>
          <p className="display mt-4 text-[clamp(2.2rem,5vw,5rem)]">Spaces built for life.</p>
        </div>
      </div>
    </section>
  );
}
