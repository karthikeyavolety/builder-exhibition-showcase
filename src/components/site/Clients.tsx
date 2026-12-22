import { testimonials } from "@/lib/site-content";
import { cn } from "@/lib/utils";

import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Clients() {
  return (
    <section id="clients" className="relative overflow-hidden py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent,var(--charcoal)_25%,var(--charcoal)_75%,transparent)]"
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-[55%] overflow-hidden">
        <div className="hall-floor absolute inset-x-[-30%] bottom-0 h-full opacity-40" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 sm:px-10">
        <Reveal>
          <SectionHeading number="04" title="Happy Clients" align="center" />
        </Reveal>

        <ul className="mt-16 grid gap-10 [perspective:1800px] lg:grid-cols-2 lg:gap-6">
          {testimonials.map((t, i) => (
            <li key={t.name}>
              <Reveal depth delay={i * 0.12} className="h-full">
                <figure
                  className={cn(
                    "bg-panel-gradient shadow-deep relative flex h-full flex-col rounded-3xl border border-champagne/25 p-8 transition-transform duration-700 ease-out hover:[transform:none] motion-reduce:[transform:none] sm:p-12",
                    i % 2 === 0
                      ? "lg:origin-right lg:[transform:rotateY(9deg)]"
                      : "lg:origin-left lg:[transform:rotateY(-9deg)]",
                  )}
                >
                  <span
                    aria-hidden="true"
                    className="text-gold-gradient font-display text-8xl leading-[0.6] select-none"
                  >
                    “
                  </span>
                  <blockquote className="mt-4 flex-1 font-display text-xl leading-relaxed text-ivory sm:text-2xl">
                    {t.quote}
                  </blockquote>
                  <span className="gold-rule mt-10 w-full" aria-hidden="true" />
                  <figcaption className="mt-6 flex items-center gap-4">
                    <span
                      aria-hidden="true"
                      className="bg-gold-gradient grid size-12 shrink-0 place-items-center rounded-full font-display text-lg text-ink"
                    >
                      {t.name.charAt(0)}
                    </span>
                    <span className="min-w-0">
                      <span className="block font-bold tracking-wide text-ivory">{t.name}</span>
                      <span className="block text-sm text-muted-foreground">{t.role}</span>
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
