"use client";

import Image from "next/image";
import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { services, type ServiceKey } from "@/content/site";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { FadeUp, RevealImage, RevealText, SectionLabel } from "./motion";

/** Ask the portfolio to pre-filter when a service CTA is used. */
const filterTo = (key: ServiceKey) => window.dispatchEvent(new CustomEvent("portfolio:filter", { detail: key }));

function ServiceCta({ k, label, light = true }: { k: ServiceKey; label: string; light?: boolean }) {
  return (
    <a href="#projects" onClick={() => filterTo(k)} className={`link-line eyebrow ${light ? "text-ivory" : "text-charcoal"}`}>
      {label}
      <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.25} aria-hidden />
    </a>
  );
}

function Outline({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      aria-hidden
      data-drift="0.18"
      className={`display pointer-events-none select-none leading-none text-transparent [-webkit-text-stroke:1px_rgba(244,241,234,0.28)] ${className}`}
    >
      {children}
    </span>
  );
}

export default function Expertise() {
  const [apt, houses, villas, commercial] = services; // order is fixed by content
  const root = useRef<HTMLElement>(null);
  const aptFrame = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion() || !aptFrame.current) return;
      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px)", () => {
        // Apartments image opens from an inset frame to full-bleed as it scrolls
        gsap.fromTo(
          aptFrame.current,
          { clipPath: "inset(6% 9% 6% 9%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            ease: "none",
            scrollTrigger: { trigger: aptFrame.current, start: "top 85%", end: "top 15%", scrub: true },
          }
        );
        gsap.fromTo(
          aptFrame.current!.querySelector("img"),
          { scale: 1.2 },
          { scale: 1, ease: "none", scrollTrigger: { trigger: aptFrame.current, start: "top bottom", end: "bottom top", scrub: true } }
        );
      });
      gsap.from(".apt-title-char", {
        yPercent: 100,
        stagger: 0.04,
        duration: 1.3,
        ease: "expo.out",
        scrollTrigger: { trigger: ".apt-title", start: "top 85%", once: true },
      });
    },
    { scope: root }
  );

  return (
    <section id="services" ref={root} aria-labelledby="services-title" className="relative bg-charcoal pt-24 text-ivory md:pt-36">
      {/* ── Header ── */}
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-7">
            <SectionLabel no="02" className="text-ivory/70">
              Our expertise
            </SectionLabel>
            <RevealText as="h2" className="display display-lg mt-10" >
              <span id="services-title">What we build.</span>
            </RevealText>
          </div>
          <FadeUp className="flex items-end md:col-span-4 md:col-start-9">
            <p className="lede text-ivory/70">
              Four building types, one approach: plan carefully, build with care and hand over spaces that are ready for life.
            </p>
          </FadeUp>
        </div>
      </div>

      {/* ── 01 APARTMENTS — primary, largest ── */}
      <article aria-labelledby="svc-apartments" className="relative mt-20 md:mt-32">
        <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
          <div className="flex items-end justify-between gap-6 border-t border-ivory/15 pt-6">
            <p className="eyebrow text-bronze">
              {apt.no} — Primary discipline
            </p>
            <p className="eyebrow hidden text-ivory/50 sm:block">Residential · Multi-storey</p>
          </div>
          <h3 id="svc-apartments" className="apt-title display mt-6 overflow-hidden whitespace-nowrap text-[clamp(2.6rem,11.6vw,13.5rem)] leading-[0.86]">
            {apt.title.split("").map((c, i) => (
              <span key={i} className="apt-title-char inline-block">
                {c}
              </span>
            ))}
          </h3>
        </div>

        <div ref={aptFrame} className="relative mt-8 h-[78svh] min-h-[520px] w-full overflow-hidden md:mt-10 md:h-[92svh]" data-cursor="Explore">
          <Image src={apt.images[0].src} alt={apt.images[0].alt} fill sizes="(min-width: 768px) 120vw, 260vw" quality={90} className="object-cover object-[50%_45%]" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 mx-auto max-w-[1600px] px-5 pb-8 sm:px-8 md:pb-14 lg:px-12">
            <div className="max-w-xl border border-ivory/15 bg-ink/55 p-6 backdrop-blur-md md:p-10">
              <p className="lede text-ivory/90">{apt.description}</p>
              <ul data-stagger className="mt-6 grid grid-cols-2 gap-x-6 gap-y-2 text-[0.8rem] uppercase tracking-[0.16em] text-ivory/60">
                {apt.scope.map((s) => (
                  <li key={s} className="group/li flex gap-2 transition-colors duration-500 hover:text-ivory">
                    <span className="mt-[0.6em] h-px w-3 shrink-0 bg-bronze transition-[width] duration-500 ease-[var(--ease-arch)] group-hover/li:w-6" aria-hidden />
                    {s}
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <ServiceCta k={apt.key} label={apt.cta} />
              </div>
            </div>
          </div>
        </div>

        {/* Supporting apartment frames */}
        <div className="mx-auto mt-5 grid max-w-[1600px] grid-cols-2 gap-3 px-5 sm:px-8 md:mt-8 md:grid-cols-12 md:gap-6 lg:px-12">
          <RevealImage src={apt.images[1].src} alt={apt.images[1].alt} sizes="(min-width:768px) 60vw, 100vw" className="aspect-[3/4] md:col-span-4" hoverZoom />
          <RevealImage src={apt.images[2].src} alt={apt.images[2].alt} sizes="(min-width:768px) 55vw, 100vw" className="aspect-[3/4] md:col-span-3 md:mt-24" hoverZoom from="top" />
          <RevealImage src={apt.images[3].src} alt={apt.images[3].alt} sizes="(min-width:768px) 55vw, 130vw" className="col-span-2 aspect-[16/10] md:col-span-5 md:mt-48" hoverZoom from="left" />
        </div>
      </article>

      {/* ── 02 INDIVIDUAL HOUSES ── */}
      <article aria-labelledby="svc-houses" className="relative mx-auto mt-28 max-w-[1600px] px-5 sm:px-8 md:mt-44 lg:px-12">
        <div className="grid items-end gap-10 md:grid-cols-12 md:gap-8">
          <div className="relative md:col-span-7">
            <RevealImage src={houses.images[0].src} alt={houses.images[0].alt} sizes="(min-width:768px) 75vw, 130vw" className="aspect-[4/3] w-full" hoverZoom parallax={12} />
          </div>
          <div className="relative md:col-span-5 md:pl-6 lg:col-span-4 lg:col-start-9 lg:pl-0">
            <Outline className="absolute -top-[8.5rem] right-0 text-[8rem] md:-top-[13rem] md:text-[12rem]">{houses.no}</Outline>
            <p className="eyebrow text-bronze">{houses.no} — Residential</p>
            <RevealText as="h3" className="display display-md mt-5">
              <span id="svc-houses">{houses.title}</span>
            </RevealText>
            <FadeUp>
              <p className="lede mt-6 text-ivory/75">{houses.description}</p>
              <ul className="hover-list mt-6 space-y-2 text-[0.8rem] uppercase tracking-[0.16em] text-ivory/55">
                {houses.scope.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
              <div className="mt-8">
                <ServiceCta k={houses.key} label={houses.cta} />
              </div>
            </FadeUp>
          </div>
        </div>
      </article>

      {/* ── 03 VILLAS ── */}
      <article aria-labelledby="svc-villas" className="relative mx-auto mt-28 max-w-[1600px] px-5 sm:px-8 md:mt-44 lg:px-12">
        <div className="grid gap-10 md:grid-cols-12 md:gap-8">
          <div className="relative order-2 md:order-1 md:col-span-4 md:self-center">
            <Outline className="absolute -top-[8.5rem] left-0 text-[8rem] md:-top-[13rem] md:text-[12rem]">{villas.no}</Outline>
            <p className="eyebrow text-bronze">{villas.no} — Residential</p>
            <RevealText as="h3" className="display display-md mt-5">
              <span id="svc-villas">{villas.title}</span>
            </RevealText>
            <FadeUp>
              <p className="lede mt-6 text-ivory/75">{villas.description}</p>
              <ul className="hover-list mt-6 space-y-2 text-[0.8rem] uppercase tracking-[0.16em] text-ivory/55">
                {villas.scope.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
              <div className="mt-8">
                <ServiceCta k={villas.key} label={villas.cta} />
              </div>
            </FadeUp>
          </div>
          <div className="relative order-1 md:order-2 md:col-span-8 md:col-start-5 lg:col-span-7 lg:col-start-6">
            <RevealImage src={villas.images[0].src} alt={villas.images[0].alt} sizes="(min-width:768px) 75vw, 130vw" className="aspect-[16/10] w-full" from="right" hoverZoom />
            <RevealImage
              src={villas.images[1].src}
              alt={villas.images[1].alt}
              sizes="(min-width:768px) 45vw, 90vw"
              className="absolute -bottom-12 -left-3 aspect-square w-[42%] border-[6px] border-charcoal md:-bottom-20 md:-left-24 md:w-[34%] md:border-[10px]"
              parallax={18}
              from="top"
            />
          </div>
        </div>
      </article>

      {/* ── 04 COMMERCIAL BUILDINGS ── */}
      <article aria-labelledby="svc-commercial" className="relative mt-32 pb-24 md:mt-52 md:pb-36">
        <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
          <div className="relative">
            <RevealImage
              src={commercial.images[0].src}
              alt={commercial.images[0].alt}
              sizes="(min-width: 768px) 120vw, 160vw"
              className="aspect-[4/5] w-full sm:aspect-[16/9] lg:aspect-[21/9]"
              from="center"
              parallax={16}
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ink/80 via-ink/30 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 md:p-12 lg:max-w-2xl">
              <p className="eyebrow text-bronze">{commercial.no} — Commercial</p>
              <h3 id="svc-commercial" className="display display-md mt-4">
                {commercial.title}
              </h3>
              <p className="lede mt-5 max-w-lg text-ivory/80">{commercial.description}</p>
              <p className="mt-4 text-[0.8rem] uppercase tracking-[0.16em] text-ivory/55">{commercial.scope.join(" · ")}</p>
              <div className="pointer-events-auto mt-7">
                <ServiceCta k={commercial.key} label={commercial.cta} />
              </div>
            </div>
          </div>
        </div>
      </article>
    </section>
  );
}
