"use client";

import Image from "next/image";
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { projects, services, serviceTitle, type Project, type ServiceKey } from "@/content/site";
import { Flip, gsap, prefersReducedMotion } from "@/lib/gsap";
import { FadeUp, RevealText, SectionLabel } from "./motion";
import ProjectModal from "./ProjectModal";

type Filter = "all" | ServiceKey;

/* Asymmetric rhythm, repeated every four projects */
const layout = [
  { col: "md:col-span-7", aspect: "aspect-[4/3]", offset: "" },
  { col: "md:col-span-5", aspect: "aspect-[4/5]", offset: "md:mt-40" },
  { col: "md:col-span-5", aspect: "aspect-[4/5]", offset: "" },
  { col: "md:col-span-7", aspect: "aspect-[16/11]", offset: "md:mt-28" },
];

export default function Portfolio() {
  const [filter, setFilter] = useState<Filter>("all");
  const [openSlug, setOpenSlug] = useState<string | null>(null);
  const grid = useRef<HTMLDivElement>(null);
  const flipState = useRef<Flip.FlipState | null>(null);
  const filterBar = useRef<HTMLDivElement>(null);
  const [ind, setInd] = useState({ left: 0, width: 0 });

  const filters: { key: Filter; label: string; count: number }[] = useMemo(
    () => [
      { key: "all", label: "All Projects", count: projects.length },
      ...services.map((s) => ({ key: s.key, label: s.title, count: projects.filter((p) => p.category === s.key).length })),
    ],
    []
  );

  const visible = useMemo(() => projects.filter((p) => filter === "all" || p.category === filter), [filter]);

  const applyFilter = useCallback((f: Filter) => {
    if (grid.current && !prefersReducedMotion()) flipState.current = Flip.getState(grid.current.querySelectorAll(".p-card"));
    setFilter(f);
  }, []);

  /* Animate layout changes */
  useLayoutEffect(() => {
    if (!flipState.current || !grid.current) return;
    Flip.from(flipState.current, {
      duration: 0.9,
      ease: "expo.inOut",
      absolute: true,
      nested: true,
      prune: true,
      onEnter: (els) => gsap.fromTo(els, { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.8, delay: 0.25, stagger: 0.06 }),
      onLeave: (els) => gsap.to(els, { autoAlpha: 0, duration: 0.4 }),
    });
    flipState.current = null;
  }, [filter]);

  /* Filter indicator */
  useEffect(() => {
    const update = () => {
      const btn = filterBar.current?.querySelector<HTMLButtonElement>(`[data-f="${filter}"]`);
      if (!btn || !filterBar.current) return;
      setInd({ left: btn.offsetLeft, width: btn.offsetWidth });
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [filter]);

  /* Service CTAs elsewhere on the page can pre-select a category */
  useEffect(() => {
    const on = (e: Event) => applyFilter((e as CustomEvent<ServiceKey>).detail);
    window.addEventListener("portfolio:filter", on);
    return () => window.removeEventListener("portfolio:filter", on);
  }, [applyFilter]);

  const open = projects.find((p) => p.slug === openSlug) ?? null;
  const order = new Map(visible.map((p, i) => [p.slug, i]));

  return (
    <section id="projects" aria-labelledby="projects-title" className="grain relative bg-paper-deep py-24 text-charcoal md:py-36">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-8">
            <SectionLabel no="03">Project portfolio</SectionLabel>
            <h2 id="projects-title" className="mt-10">
              <RevealText as="span" className="display display-lg block">
                Spaces that speak
              </RevealText>
              <RevealText as="span" className="display display-lg block" delay={0.08}>
                <span className="font-serif italic normal-case text-bronze-deep">for</span> themselves.
              </RevealText>
            </h2>
          </div>
          <FadeUp className="flex items-end md:col-span-4">
            <p className="border-l border-bronze/50 pl-5 text-sm leading-relaxed text-stone">
              <span className="eyebrow mb-2 block text-bronze-deep">Sample content</span>
              The projects below are placeholders that demonstrate how the portfolio will present work. They will be replaced with A&amp;N
              Establishments projects as they are supplied.
            </p>
          </FadeUp>
        </div>

        {/* Filters */}
        <div className="mt-16 overflow-x-auto [scrollbar-width:none] md:mt-20">
          <div ref={filterBar} role="group" aria-label="Filter projects by category" className="relative flex min-w-max gap-8 border-b border-charcoal/15 pb-4">
            {filters.map((f) => (
              <button
                key={f.key}
                type="button"
                data-f={f.key}
                aria-pressed={filter === f.key}
                onClick={() => applyFilter(f.key)}
                className={`eyebrow flex items-baseline gap-2 py-1 transition-colors duration-500 ${
                  filter === f.key ? "text-charcoal" : "text-stone hover:text-charcoal"
                }`}
              >
                {f.label}
                <sup className="text-[9px] tracking-normal text-bronze-deep">{String(f.count).padStart(2, "0")}</sup>
              </button>
            ))}
            <span
              aria-hidden
              className="absolute -bottom-px h-px bg-charcoal transition-all duration-700 ease-[var(--ease-arch)]"
              style={{ left: ind.left, width: ind.width }}
            />
          </div>
        </div>
        <p className="sr-only" aria-live="polite">
          Showing {visible.length} {visible.length === 1 ? "project" : "projects"}
        </p>

        {/* Grid */}
        <div ref={grid} className="mt-12 grid gap-x-8 gap-y-16 md:mt-16 md:grid-cols-12 md:gap-y-24">
          {projects.map((p) => {
            const i = order.get(p.slug);
            const shown = i !== undefined;
            const l = layout[(i ?? 0) % layout.length];
            return (
              <div key={p.slug} data-flip-id={p.slug} className={`p-card ${shown ? "" : "hidden"} ${l.col} ${l.offset}`}>
                <ProjectCard project={p} aspect={l.aspect} onOpen={() => setOpenSlug(p.slug)} />
              </div>
            );
          })}
        </div>
      </div>

      <ProjectModal project={open} onClose={() => setOpenSlug(null)} />
    </section>
  );
}

function ProjectCard({ project: p, aspect, onOpen }: { project: Project; aspect: string; onOpen: () => void }) {
  return (
    <button type="button" onClick={onOpen} className="group block w-full text-left" data-cursor="View" aria-haspopup="dialog">
      <div data-tilt className={`relative w-full overflow-hidden bg-sand ${aspect}`}>
        <Image
          src={p.cover.src}
          alt={p.cover.alt}
          fill
          sizes="(min-width: 768px) 90vw, 200vw"
          className="object-cover transition-[transform,filter] duration-[1.6s] ease-[var(--ease-out-soft)] group-hover:scale-[1.06] group-focus-visible:scale-[1.06]"
        />
        <div className="absolute inset-0 bg-ink/0 transition-colors duration-700 group-hover:bg-ink/25" />
        {p.sample && (
          <span className="eyebrow absolute left-4 top-4 bg-ivory/90 px-3 py-1.5 !text-[9px] text-charcoal">Sample project</span>
        )}
        <span className="absolute bottom-4 right-4 flex h-12 w-12 translate-y-3 items-center justify-center bg-ivory text-charcoal opacity-0 transition-all duration-700 ease-[var(--ease-arch)] group-hover:translate-y-0 group-hover:opacity-100 lg:hidden">
          <ArrowUpRight className="h-4 w-4" strokeWidth={1.25} aria-hidden />
        </span>
      </div>
      <div className="mt-5 grid grid-cols-[1fr_auto] items-start gap-x-6 gap-y-2">
        <p className="eyebrow text-stone">
          {serviceTitle(p.category)} <span className="mx-2 text-bronze">/</span> {p.status}
        </p>
        <p className="eyebrow text-right text-stone">{p.location.split("—")[0].trim()}</p>
        <h3 className="col-span-2 font-serif text-[clamp(1.6rem,2.4vw,2.4rem)] font-light uppercase leading-tight">
          <span className="bg-gradient-to-r from-current to-current bg-[length:0%_1px] bg-left-bottom bg-no-repeat transition-[background-size] duration-700 ease-[var(--ease-arch)] group-hover:bg-[length:100%_1px]">
            {p.name}
          </span>
        </h3>
        <p className="col-span-2 max-w-lg text-sm leading-relaxed text-stone">{p.summary}</p>
      </div>
    </button>
  );
}
