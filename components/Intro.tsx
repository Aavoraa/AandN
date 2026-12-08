import { images } from "@/content/site";
import { BrandTag, FadeUp, RevealImage, RevealText, SectionLabel } from "./motion";
import { ElevationDrawing, NorthPoint } from "./Blueprint";

const stages = ["Planning", "Design coordination", "Construction", "Execution", "Finishing", "Handover"];

export default function Intro() {
  return (
    <section id="about" aria-labelledby="about-title" className="grain relative overflow-hidden bg-paper py-24 text-charcoal md:py-36 lg:py-44">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
        <div className="flex items-start justify-between">
          <SectionLabel no="01">Who we are</SectionLabel>
          <div className="flex items-center gap-6">
            <BrandTag className="hidden text-charcoal/70 [--tag-gold:var(--color-gold-deep)] sm:flex" />
            <NorthPoint className="h-9 w-9 text-concrete" />
          </div>
        </div>

        {/* Headline with brand-script accent, echoing the identity */}
        <h2 id="about-title" className="relative mb-12 mt-10 sm:mb-0 md:mt-14">
          <RevealText as="span" className="display display-lg block">
            Building spaces.
          </RevealText>
          <RevealText as="span" className="display display-lg block" delay={0.08}>
            Shaping
          </RevealText>
          <span
            className="script pointer-events-none absolute -bottom-[0.7em] left-[20%] block text-[clamp(3.6rem,10vw,10.5rem)] text-mute sm:-bottom-[0.32em] sm:left-[36%] md:left-[44%] lg:left-[40%]"
            aria-hidden
          >
            possibilities
          </span>
          <span className="sr-only"> possibilities.</span>
        </h2>

        <div className="relative mt-24 grid gap-y-14 md:mt-32 md:grid-cols-12 md:gap-x-8 lg:gap-x-12">
          {/* Exterior — dominant */}
          <div className="md:col-span-6 lg:col-span-5">
            <RevealImage
              src={images.aptRising.src}
              alt={images.aptRising.alt}
              sizes="(min-width: 1024px) 70vw, (min-width: 768px) 80vw, 150vw"
              className="aspect-[4/5] w-full"
              parallax={14}
            />
            <p className="eyebrow mt-4 flex justify-between text-stone">
              <span>Exterior</span>
              <span>Fig. 01</span>
            </p>
          </div>

          {/* Construction detail — offset */}
          <div className="hidden md:col-span-2 md:block lg:col-span-2 md:pt-48">
            <RevealImage
              src={images.buildFrame.src}
              alt={images.buildFrame.alt}
              sizes="(min-width: 768px) 40vw, 90vw"
              className="aspect-[3/4] w-full"
              from="top"
              parallax={22}
            />
            <p className="eyebrow mt-4 text-stone">Form — Fig. 02</p>
          </div>

          {/* Text + interior */}
          <div className="relative md:col-span-4 lg:col-span-5 lg:pl-8">
            <ElevationDrawing className="pointer-events-none absolute -right-6 -top-24 hidden w-[78%] text-charcoal/25 lg:block" />
            <div className="relative lg:pt-[22rem]">
              <FadeUp>
                <p className="lede max-w-md text-charcoal/80">
                  At A&amp;N Establishments, we believe every building begins with an idea and becomes meaningful through thoughtful
                  execution. From residential developments to commercial spaces, we bring planning, craftsmanship and construction
                  together to create spaces built for life.
                </p>
              </FadeUp>
              <FadeUp delay={0.1} as="ul" className="mt-10 flex max-w-md flex-wrap gap-x-3 gap-y-2 text-[0.8rem] uppercase tracking-[0.18em] text-stone">
                {stages.map((s, i) => (
                  <li key={s} className="flex items-center gap-3">
                    {s}
                    {i < stages.length - 1 && <span className="h-px w-4 bg-accent" aria-hidden />}
                  </li>
                ))}
              </FadeUp>
            </div>
          </div>

          {/* Interior — wide, shifted */}
          <div className="md:col-span-7 md:col-start-6 lg:col-span-6 lg:col-start-7 lg:-mt-24">
            <RevealImage
              src={images.interiorLiving.src}
              alt={images.interiorLiving.alt}
              sizes="(min-width: 768px) 70vw, 130vw"
              className="aspect-[16/10] w-full"
              from="left"
              parallax={10}
            />
            <p className="eyebrow mt-4 flex justify-between text-stone">
              <span>Interior</span>
              <span>Fig. 03</span>
            </p>
          </div>

          {/* Mobile-only construction detail */}
          <div className="grid grid-cols-2 gap-5 md:hidden">
            <RevealImage src={images.buildFrame.src} alt={images.buildFrame.alt} sizes="(min-width: 768px) 70vw, 120vw" className="aspect-[3/4] w-full" parallax={0} />
            <div className="flex items-end">
              <ElevationDrawing className="w-full text-charcoal/40" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
