import { ArrowUpRight, MapPin, MessageCircle } from "lucide-react";
import { company, mapsEmbed, mapsLink, nav, services, tel, whatsappHref } from "@/content/site";
import { LogoFull } from "./Logo";
import { RevealText } from "./motion";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden bg-ink text-ivory" aria-labelledby="footer-title">
      <h2 id="footer-title" className="sr-only">
        A&amp;N Establishments — contact and site information
      </h2>

      {/* Closing statement */}
      <div className="mx-auto max-w-[1600px] border-t border-ivory/10 px-5 pb-16 pt-20 sm:px-8 md:pb-24 md:pt-32 lg:px-12">
        <RevealText as="p" className="display max-w-[18ch] text-[clamp(2.4rem,6.6vw,6.75rem)] text-ivory">
          Building spaces. <span className="text-bronze">Shaping possibilities.</span>
        </RevealText>
      </div>

      <div className="mx-auto grid max-w-[1600px] gap-14 border-t border-ivory/10 px-5 py-16 sm:px-8 md:grid-cols-12 md:gap-8 lg:px-12">
        {/* Brand */}
        <div className="md:col-span-4">
          <LogoFull className="h-[6.5rem] w-[11.7rem] text-ivory" />
          <p className="mt-8 max-w-sm text-sm leading-relaxed text-ivory/60">{company.intro}</p>
          <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="btn btn-ghost mt-8 text-ivory">
            <MessageCircle className="h-4 w-4" strokeWidth={1.25} aria-hidden /> WhatsApp enquiry
          </a>
        </div>

        {/* Navigation + services */}
        <nav aria-label="Footer" className="grid grid-cols-2 gap-8 md:col-span-4 lg:col-span-3">
          <div>
            <p className="eyebrow text-ivory/40">Explore</p>
            <ul data-stagger className="mt-5 space-y-3 text-sm">
              {nav.map((n) => (
                <li key={n.href}>
                  <a href={n.href} className="hover-slide text-ivory/75 hover:text-bronze">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow text-ivory/40">Services</p>
            <ol data-stagger className="mt-5 space-y-3 text-sm">
              {services.map((s) => (
                <li key={s.key}>
                  <a href="#services" className="hover-slide text-ivory/75 hover:text-bronze">
                    <span className="mr-2 text-[10px] text-bronze">{s.no}</span>
                    {s.title}
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </nav>

        {/* Contact */}
        <div className="md:col-span-4 lg:col-span-5">
          <div className="grid gap-8 sm:grid-cols-2">
            <div>
              <p className="eyebrow text-ivory/40">Call</p>
              <ul className="mt-5 space-y-2 text-sm">
                {company.directors.map((d) => (
                  <li key={d.name}>
                    <a href={tel(d.phone)} className="hover-slide text-ivory/80 hover:text-bronze">
                      {d.phone}
                    </a>
                    <span className="block text-xs text-ivory/40">
                      {d.name}, {d.role}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="eyebrow mt-8 text-ivory/40">Email</p>
              <a href={`mailto:${company.email}`} className="mt-3 block break-all text-sm text-ivory/80 hover:text-bronze">
                {company.email}
              </a>
            </div>
            <div>
              <p className="eyebrow text-ivory/40">Office</p>
              <address className="mt-5 text-sm not-italic leading-relaxed text-ivory/80">
                {company.address.lines.map((l) => (
                  <span key={l} className="block">
                    {l}
                  </span>
                ))}
              </address>
              <a href={mapsLink} target="_blank" rel="noopener noreferrer" className="link-line eyebrow mt-5 text-ivory/80">
                <MapPin className="h-3.5 w-3.5" strokeWidth={1.25} aria-hidden /> Directions <ArrowUpRight className="h-3 w-3" strokeWidth={1.25} aria-hidden />
              </a>
            </div>
          </div>
          <div className="relative mt-10 aspect-[16/9] w-full overflow-hidden border border-ivory/10 bg-charcoal">
            <iframe
              title="A&N Establishments office location on Google Maps"
              src={mapsEmbed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 h-full w-full [filter:grayscale(1)_invert(0.92)_contrast(0.9)]"
            />
          </div>
        </div>
      </div>

      <div className="mx-auto flex max-w-[1600px] flex-col gap-3 border-t border-ivory/10 px-5 py-8 text-xs text-ivory/40 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
        <p>
          © {year} {company.name}. All rights reserved.
        </p>
        <p className="eyebrow !text-[10px]">{company.brand}</p>
        <a href="https://www.freepik.com" target="_blank" rel="noopener noreferrer" className="eyebrow !text-[10px] hover:text-ivory">
          Some images by Freepik
        </a>
        <a href="#home" className="eyebrow !text-[10px] hover:text-ivory">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
