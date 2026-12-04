"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowRight, ArrowUpRight, Check, Loader2, Mail, MessageCircle, Phone } from "lucide-react";
import { budgetOptions, company, serviceTitle, tel, whatsappHref, type ServiceKey } from "@/content/site";
import { emptyEnquiry, PROJECT_TYPES, validateEnquiry, type Enquiry as EnquiryData, type EnquiryErrors } from "@/lib/enquiry";
import { BrandTag, FadeUp, RevealText, SectionLabel } from "./motion";

type Status = { kind: "idle" } | { kind: "loading" } | { kind: "success" } | { kind: "error"; message: string; fallback?: boolean };

export default function Enquiry() {
  const [data, setData] = useState<EnquiryData>(emptyEnquiry);
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof EnquiryData, boolean>>>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const formRef = useRef<HTMLFormElement>(null);
  const honeypot = useRef<HTMLInputElement>(null);

  /* Pre-select project type when arriving from a project ("Discuss a similar project") */
  useEffect(() => {
    const on = (e: Event) => {
      const t = serviceTitle((e as CustomEvent<ServiceKey>).detail) as EnquiryData["projectType"];
      setData((d) => ({ ...d, projectType: t }));
    };
    window.addEventListener("enquiry:type", on);
    return () => window.removeEventListener("enquiry:type", on);
  }, []);

  const set = (k: keyof EnquiryData) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const next = { ...data, [k]: e.target.value };
    setData(next);
    if (touched[k]) setErrors(validateEnquiry(next).errors);
  };
  const blur = (k: keyof EnquiryData) => () => {
    setTouched((t) => ({ ...t, [k]: true }));
    setErrors(validateEnquiry(data).errors);
  };
  const err = (k: keyof EnquiryData) => (touched[k] ? errors[k] : undefined);

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (status.kind === "loading") return;
    const v = validateEnquiry(data);
    setErrors(v.errors);
    setTouched({ name: true, phone: true, email: true, projectType: true, location: true, message: true });
    if (Object.keys(v.errors).length) {
      const first = Object.keys(v.errors)[0];
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setStatus({ kind: "loading" });
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...v.data, website: honeypot.current?.value ?? "" }),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.ok) {
        setStatus({ kind: "success" });
        setData(emptyEnquiry);
        setTouched({});
        return;
      }
      if (res.status === 422 && json.errors) {
        setErrors(json.errors);
        setStatus({ kind: "error", message: "Please review the highlighted fields." });
        return;
      }
      setStatus({
        kind: "error",
        message: json.message || "Something went wrong while sending your enquiry.",
        fallback: true,
      });
    } catch {
      setStatus({ kind: "error", message: "We couldn't reach the server. Please check your connection and try again.", fallback: true });
    }
  }

  const focusForm = () => formRef.current?.querySelector<HTMLInputElement>('[name="name"]')?.focus({ preventScroll: false });

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative overflow-hidden bg-ink py-24 text-ivory md:py-36">
      <div className="blueprint-grid pointer-events-none absolute inset-0 text-ivory opacity-30 [mask-image:linear-gradient(to_bottom,black,transparent_70%)]" aria-hidden />
      <div className="relative mx-auto grid max-w-[1600px] gap-16 px-5 sm:px-8 md:grid-cols-12 md:gap-8 lg:px-12">
        {/* Left — invitation and direct lines */}
        <div className="md:col-span-5">
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
            <SectionLabel no="07" className="text-ivory/60">
              Project enquiry
            </SectionLabel>
            <BrandTag className="text-ivory/70" />
          </div>
          <h2 id="contact-title" className="mt-10">
            <RevealText as="span" className="display block text-[clamp(2.5rem,4.7vw,5.25rem)]">
              Let&apos;s build something
            </RevealText>
            <RevealText as="span" className="display block text-[clamp(2.5rem,4.7vw,5.25rem)] text-bronze" delay={0.08}>
              meaningful.
            </RevealText>
          </h2>
          <FadeUp>
            <p className="lede mt-8 max-w-md text-ivory/70">
              Have a project in mind? Tell us what you envision. Let&apos;s take the first step towards bringing it to life.
            </p>
            <button type="button" onClick={focusForm} className="btn btn-light mt-10">
              Start your project <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.25} aria-hidden />
            </button>
          </FadeUp>

          <FadeUp delay={0.1} className="mt-16 grid gap-8 border-t border-ivory/10 pt-10 sm:grid-cols-2">
            {company.directors.map((d) => (
              <div key={d.name}>
                <p className="eyebrow text-ivory/45">{d.role}</p>
                <p className="mt-2 font-serif text-xl font-light uppercase tracking-wide">{d.name}</p>
                <a href={tel(d.phone)} className="mt-2 inline-flex items-center gap-2 text-ivory/80 hover:text-bronze">
                  <Phone className="h-3.5 w-3.5" strokeWidth={1.25} aria-hidden />
                  {d.phone}
                </a>
              </div>
            ))}
            <a href={`mailto:${company.email}`} className="flex items-center gap-2 break-all text-ivory/80 hover:text-bronze sm:col-span-2">
              <Mail className="h-3.5 w-3.5 shrink-0" strokeWidth={1.25} aria-hidden />
              {company.email}
            </a>
            <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="link-line eyebrow w-fit text-ivory sm:col-span-2">
              <MessageCircle className="h-4 w-4" strokeWidth={1.25} aria-hidden /> Enquire on WhatsApp
            </a>
          </FadeUp>
        </div>

        {/* Right — form */}
        <div className="md:col-span-7 md:col-start-6 lg:col-span-6 lg:col-start-7">
          {status.kind === "success" ? (
            <div className="flex min-h-[520px] flex-col justify-center border border-ivory/15 p-8 md:p-14" role="status" aria-live="polite">
              <span className="flex h-14 w-14 items-center justify-center border border-bronze text-bronze">
                <Check className="h-6 w-6" strokeWidth={1.25} aria-hidden />
              </span>
              <h3 className="display display-md mt-8">Thank you.</h3>
              <p className="lede mt-5 max-w-md text-ivory/75">
                Your enquiry has been received. The A&amp;N Establishments team will get in touch with you shortly to understand your project.
              </p>
              <button type="button" onClick={() => setStatus({ kind: "idle" })} className="link-line eyebrow mt-10 w-fit">
                Send another enquiry <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.25} aria-hidden />
              </button>
            </div>
          ) : (
            <form ref={formRef} onSubmit={submit} noValidate className="border border-ivory/12 bg-charcoal/40 p-6 backdrop-blur-sm sm:p-10 md:p-12" aria-describedby="form-note">
              <p className="eyebrow text-bronze">Tell us about your project</p>
              <p id="form-note" className="mt-2 text-xs text-ivory/45">
                Fields marked * are required.
              </p>

              <div className="mt-6 grid gap-x-8 gap-y-2 sm:grid-cols-2">
                <Field label="Full name *" name="name" value={data.name} onChange={set("name")} onBlur={blur("name")} error={err("name")} autoComplete="name" />
                <Field label="Phone number *" name="phone" type="tel" value={data.phone} onChange={set("phone")} onBlur={blur("phone")} error={err("phone")} autoComplete="tel" inputMode="tel" />
                <Field label="Email address *" name="email" type="email" value={data.email} onChange={set("email")} onBlur={blur("email")} error={err("email")} autoComplete="email" className="sm:col-span-2" />

                <SelectField label="Project type *" name="projectType" value={data.projectType} onChange={set("projectType")} onBlur={blur("projectType")} error={err("projectType")} options={[...PROJECT_TYPES]} />
                <Field label="Project location *" name="location" value={data.location} onChange={set("location")} onBlur={blur("location")} error={err("location")} autoComplete="address-level2" />
                <SelectField label="Approximate budget" name="budget" value={data.budget} onChange={set("budget")} options={budgetOptions} className="sm:col-span-2" />

                <label className="field sm:col-span-2">
                  <textarea
                    name="message"
                    rows={4}
                    placeholder=" "
                    value={data.message}
                    onChange={set("message")}
                    onBlur={blur("message")}
                    aria-invalid={!!err("message")}
                    aria-describedby={err("message") ? "message-err" : undefined}
                    className="field-input resize-none"
                  />
                  <span className="field-label">Project requirements / message *</span>
                  <FieldError id="message-err" msg={err("message")} />
                </label>
              </div>

              {/* Honeypot (hidden from people and assistive tech) */}
              <div className="absolute left-[-9999px] top-auto h-px w-px overflow-hidden" aria-hidden>
                <label>
                  Website
                  <input ref={honeypot} type="text" name="website" tabIndex={-1} autoComplete="off" />
                </label>
              </div>

              {status.kind === "error" && (
                <div role="alert" className="mt-8 border-l-2 border-[#d58b74] bg-[#d58b74]/10 px-4 py-3 text-sm text-ivory/90">
                  <p>{status.message}</p>
                  {status.fallback && (
                    <p className="mt-2 text-ivory/70">
                      Call <a className="underline underline-offset-4" href={tel(company.phones[0])}>{company.phones[0]}</a>, email{" "}
                      <a className="underline underline-offset-4" href={`mailto:${company.email}`}>{company.email}</a> or{" "}
                      <a className="underline underline-offset-4" href={whatsappHref} target="_blank" rel="noopener noreferrer">
                        message us on WhatsApp
                      </a>
                      .
                    </p>
                  )}
                </div>
              )}

              <div className="mt-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                <p className="max-w-xs text-xs leading-relaxed text-ivory/45">Your details are used only to respond to this enquiry.</p>
                <button type="submit" className="btn btn-light w-full sm:w-auto disabled:cursor-wait disabled:opacity-80" disabled={status.kind === "loading"} aria-busy={status.kind === "loading"}>
                  {status.kind === "loading" ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" strokeWidth={1.25} aria-hidden /> Sending…
                    </>
                  ) : (
                    <>
                      Submit project enquiry <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.25} aria-hidden />
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

function FieldError({ id, msg }: { id: string; msg?: string }) {
  return (
    <span id={id} className={`block min-h-5 pt-1.5 text-xs text-[#e4a48f] transition-opacity ${msg ? "opacity-100" : "opacity-0"}`} aria-live="polite">
      {msg}
    </span>
  );
}

type FieldProps = React.InputHTMLAttributes<HTMLInputElement> & { label: string; name: string; error?: string };
function Field({ label, name, error, className = "", ...rest }: FieldProps) {
  return (
    <label className={`field ${className}`}>
      <input name={name} placeholder=" " aria-invalid={!!error} aria-describedby={error ? `${name}-err` : undefined} className="field-input" {...rest} />
      <span className="field-label">{label}</span>
      <FieldError id={`${name}-err`} msg={error} />
    </label>
  );
}

type SelectProps = React.SelectHTMLAttributes<HTMLSelectElement> & { label: string; name: string; error?: string; options: string[] };
function SelectField({ label, name, error, options, className = "", value, ...rest }: SelectProps) {
  return (
    <label className={`field ${className}`}>
      <select
        name={name}
        value={value}
        data-filled={value ? "true" : "false"}
        aria-invalid={!!error}
        aria-describedby={error ? `${name}-err` : undefined}
        className="field-input cursor-pointer bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2212%22 height=%2212%22 fill=%22none%22 stroke=%22%23a88b65%22><path d=%22M2 4l4 4 4-4%22/></svg>')] bg-[length:12px] bg-[right_0.25rem_center] bg-no-repeat pr-8"
        {...rest}
      >
        <option value="" disabled hidden />
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
      <span className="field-label">{label}</span>
      <FieldError id={`${name}-err`} msg={error} />
    </label>
  );
}
