import { ArrowUpRight } from "lucide-react";

import { about, aboutImage } from "@/lib/site-content";

import { LogoPlate } from "./LogoPlate";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { TiltCard } from "./TiltCard";

export function About() {
  return (
    <section id="about" className="relative overflow-hidden py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 -left-40 size-[36rem] -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--bronze)_45%,transparent),transparent)]"
      />
      <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-6 sm:px-10 lg:grid-cols-[1.05fr_1fr] lg:gap-20">
        <Reveal>
          <SectionHeading number="01" title={about.title} />
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground">{about.body}</p>
          <a href={about.href} target="_blank" rel="noreferrer" className="btn-gold mt-10">
            Know More
            <ArrowUpRight className="size-4" />
          </a>
        </Reveal>

        <Reveal depth delay={0.1}>
          <TiltCard max={10} className="relative mx-auto aspect-[5/4] w-full max-w-[34rem]">
            {/* back slab */}
            <div className="bg-panel-gradient shadow-deep absolute inset-[6%_0_0_10%] rounded-3xl border border-champagne/20" />
            <div className="absolute inset-[6%_0_0_10%] overflow-hidden rounded-3xl" aria-hidden="true">
              <div className="hall-floor absolute inset-x-[-40%] bottom-0 h-[70%] opacity-50" />
            </div>
            {/* gold bar */}
            <div className="bg-gold-gradient lift-1 shadow-gold absolute top-0 right-[8%] h-[38%] w-2 rounded-full" />
            {/* original stall photograph, at its own size and shape */}
            <figure className="lift-2 shadow-deep absolute top-[16%] left-0 w-[78%] max-w-[418px] rounded-2xl bg-gold-gradient p-[3px]">
              <img
                src={aboutImage.src}
                width={aboutImage.width}
                height={aboutImage.height}
                alt="An exhibition stall built by Builder Exhibitions"
                loading="lazy"
                decoding="async"
                className="block h-auto w-full rounded-[calc(var(--radius-2xl)-3px)]"
              />
            </figure>
            {/* logo card */}
            <div className="lift-3 absolute right-[2%] bottom-[4%] w-[58%]">
              <LogoPlate className="w-full [&>img]:h-auto [&>img]:w-full" />
            </div>
          </TiltCard>
        </Reveal>
      </div>
    </section>
  );
}
