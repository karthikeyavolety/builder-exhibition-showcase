import { ArrowUpRight } from "lucide-react";

import { industries } from "@/lib/site-content";

import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { TiltCard } from "./TiltCard";

export function Industries() {
  return (
    <section id="industries" className="relative py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent,var(--charcoal)_18%,var(--charcoal)_82%,transparent)]"
      />
      <div className="relative mx-auto max-w-7xl px-6 sm:px-10">
        <Reveal>
          <SectionHeading number="02" title="Industries Served" align="center" />
        </Reveal>

        <ul className="mt-16 grid gap-x-7 gap-y-10 sm:grid-cols-2 xl:grid-cols-4">
          {industries.map((item, i) => (
            <li key={item.name}>
              <Reveal depth delay={(i % 4) * 0.08} className="h-full">
                <TiltCard className="group bg-panel-gradient shadow-deep relative flex h-full flex-col rounded-2xl border border-champagne/20 p-4">
                  <div className="tilt-glare pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  <div className="lift-2 bg-gold-gradient shadow-deep rounded-xl p-[2px]">
                    <img
                      src={item.image}
                      width={1280}
                      height={720}
                      alt={`${item.name} exhibition stalls by Builder Exhibitions`}
                      loading="lazy"
                      decoding="async"
                      className="block h-auto w-full rounded-[calc(var(--radius-xl)-2px)]"
                    />
                  </div>
                  <div className="lift-1 flex flex-1 flex-col px-2 pt-6 pb-2">
                    <div className="flex items-baseline gap-3">
                      <span className="text-gold-gradient font-display text-sm tracking-[0.3em]">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <h3 className="font-display text-xl tracking-wider text-ivory uppercase">
                        {item.name}
                      </h3>
                    </div>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                      {item.text}
                    </p>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Know More about ${item.name}`}
                      className="mt-5 inline-flex items-center gap-2 self-start border-b border-champagne/40 pb-1 text-[0.7rem] font-bold tracking-[0.25em] text-champagne uppercase transition-colors hover:border-champagne hover:text-ivory focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-champagne"
                    >
                      Know More
                      <ArrowUpRight className="size-3.5" />
                    </a>
                  </div>
                </TiltCard>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
