import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";

import { contact, socials } from "@/lib/site-content";

import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { TiltCard } from "./TiltCard";

const tile =
  "bg-panel-gradient shadow-deep group relative flex h-full flex-col rounded-2xl border border-champagne/20 p-7";
const chip =
  "lift-2 bg-gold-gradient shadow-gold grid size-14 place-items-center rounded-2xl text-ink";

export function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-1/2 size-[44rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--gold)_22%,transparent),transparent)]"
      />
      <div className="relative mx-auto max-w-7xl px-6 sm:px-10">
        <Reveal>
          <SectionHeading number="05" title="Contact Us" align="center" />
        </Reveal>

        <div className="mt-16 grid gap-7 lg:grid-cols-3">
          <Reveal depth>
            <TiltCard className={tile}>
              <div className="tilt-glare pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity group-hover:opacity-100" />
              <span className={chip}>
                <MapPin className="size-6" />
              </span>
              <h3 className="eyebrow lift-1 mt-8">Address</h3>
              <address className="lift-1 mt-3 text-lg leading-relaxed text-ivory not-italic">
                {contact.address}
              </address>
            </TiltCard>
          </Reveal>
          <Reveal depth delay={0.1}>
            <TiltCard className={tile}>
              <div className="tilt-glare pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity group-hover:opacity-100" />
              <span className={chip}>
                <Phone className="size-6" />
              </span>
              <h3 className="eyebrow lift-1 mt-8">Phone</h3>
              <a
                href={contact.phoneHref}
                className="lift-1 mt-3 font-display text-3xl tracking-wide text-ivory transition-colors hover:text-champagne"
              >
                {contact.phone}
              </a>
            </TiltCard>
          </Reveal>
          <Reveal depth delay={0.2}>
            <TiltCard className={tile}>
              <div className="tilt-glare pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity group-hover:opacity-100" />
              <span className={chip}>
                <Mail className="size-6" />
              </span>
              <h3 className="eyebrow lift-1 mt-8">Email</h3>
              <a
                href={`mailto:${contact.email}`}
                className="lift-1 mt-3 font-display text-xl tracking-wide break-all text-ivory transition-colors hover:text-champagne sm:text-2xl"
              >
                {contact.email}
              </a>
            </TiltCard>
          </Reveal>
        </div>

        <Reveal className="mt-14 flex flex-col items-center gap-7 text-center">
          <p className="font-display text-2xl tracking-[0.2em] text-ivory uppercase">Get in touch</p>
          <ul className="flex flex-wrap justify-center gap-3">
            {socials.map((s) => (
              <li key={s.name}>
                <a href={s.href} target="_blank" rel="noreferrer" className="btn-line">
                  {s.name}
                  <ArrowUpRight className="size-3.5" />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
