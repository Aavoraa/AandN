"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { images, principles } from "@/content/site";
import { FadeUp, RevealText, SectionLabel } from "./motion";

const visuals = [images.detailSteps, images.buildSlabs, images.detailLight, images.detailMarble, images.buildScaffold, images.detailShadow];

export default function Principles() {
  const [active, setActive] = useState(0);
  const list = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const items = list.current?.querySelectorAll<HTMLElement>("[data-i]");
    if (!items) return;
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(Number((e.target as HTMLElement).dataset.i))),
      { rootMargin: "-48% 0px -48% 0px" }
    );
    items.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <section id="why" aria-labelledby="why-title" className="grain relative bg-paper py-24 text-charcoal md:py-36">
      <div className="mx-auto grid max-w-[1600px] gap-14 px-5 sm:px-8 md:grid-cols-12 md:gap-8 lg:px-12">
        {/* Sticky visual column */}
        <div className="md:col-span-5">
          <div className="md:sticky md:top-28">
            <SectionLabel no="05">Why A&amp;N Establishments</SectionLabel>
            <h2 id="why-title" className="mt-10">
              <RevealText as="span" className="display display-md block">
                Built on trust.
              </RevealText>
              <RevealText as="span" className="display display-md block text-bronze-deep" delay={0.08}>
                Defined by execution.
              </RevealText>
            </h2>

            <div className="relative mt-10 hidden aspect-[4/5] w-full max-w-md overflow-hidden bg-sand md:block lg:mt-14">
              {visuals.map((v, i) => (
                <div
                  key={v.src}
                  className="absolute inset-0 transition-[opacity,transform] duration-[1200ms] ease-[var(--ease-arch)]"
                  style={{ opacity: i === active ? 1 : 0, transform: i === active ? "scale(1)" : "scale(1.08)" }}
                  aria-hidden={i !== active}
                >
                  <Image src={v.src} alt={i === active ? v.alt : ""} fill sizes="(min-width: 768px) 70vw, 0px" className="object-cover" />
                </div>
              ))}
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-ink/70 to-transparent p-5 text-ivory">
                <span className="eyebrow">{principles[active].title}</span>
                <span className="eyebrow tabular-nums">{String(active + 1).padStart(2, "0")} / 06</span>
              </div>
            </div>
          </div>
        </div>

        {/* Principles list */}
        <ol ref={list} className="md:col-span-7 md:col-start-6 md:pt-40 lg:col-span-6 lg:col-start-7">
          {principles.map((p, i) => (
            <li
              key={p.title}
              data-i={i}
              onMouseEnter={() => setActive(i)}
              className="group relative border-t border-charcoal/15 py-9 last:border-b md:py-12"
            >
              <span
                aria-hidden
                className={`absolute left-0 top-0 h-px bg-bronze transition-[width] duration-1000 ease-[var(--ease-arch)] ${i === active ? "w-full" : "w-0"}`}
              />
              <FadeUp className="grid grid-cols-[3.5rem_1fr] gap-x-4 sm:grid-cols-[5rem_1fr]">
                <span
                  className={`font-serif text-[2.6rem] font-light leading-none tabular-nums transition-colors duration-700 sm:text-[3.4rem] ${
                    i === active ? "text-bronze-deep" : "text-charcoal/25"
                  }`}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-serif text-[clamp(1.6rem,2.6vw,2.6rem)] font-light uppercase leading-[1.05]">{p.title}</h3>
                  <p className="mt-4 max-w-md text-[0.95rem] leading-relaxed text-stone">{p.text}</p>
                </div>
              </FadeUp>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
