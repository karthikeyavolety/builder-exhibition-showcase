import { ArrowLeft, ArrowRight, ArrowUpRight, Maximize2 } from "lucide-react";
import { useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";

import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { creative, works } from "@/lib/site-content";
import { cn } from "@/lib/utils";

import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const SWIPE = 40;

export function Works() {
  const [index, setIndex] = useState(3);
  const [zoomed, setZoomed] = useState(false);
  const startX = useRef<number | null>(null);
  const swiped = useRef(false);
  const total = works.length;
  const current = works[index];

  const go = (to: number) => setIndex(Math.min(Math.max(to, 0), total - 1));

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") go(index + 1);
    if (e.key === "ArrowLeft") go(index - 1);
  };

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    startX.current = e.clientX;
    swiped.current = false;
  };
  const onPointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (startX.current === null) return;
    const dx = e.clientX - startX.current;
    startX.current = null;
    if (Math.abs(dx) < SWIPE) return;
    swiped.current = true;
    go(index + (dx < 0 ? 1 : -1));
  };

  return (
    <section id="works" className="relative overflow-hidden py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        <Reveal className="grid items-end gap-8 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <SectionHeading number="03" title={creative.title} />
          <p className="text-lg leading-relaxed text-muted-foreground">{creative.body}</p>
        </Reveal>

        <Reveal className="mt-20 flex items-center justify-between gap-6">
          <h3 className="font-display text-2xl tracking-[0.2em] text-ivory uppercase sm:text-3xl">
            Our Works
          </h3>
          <span className="gold-rule hidden flex-1 sm:block" aria-hidden="true" />
          <p className="font-display text-lg tracking-[0.2em] text-champagne" aria-live="polite">
            {String(index + 1).padStart(2, "0")}
            <span className="text-ivory/40"> / {String(total).padStart(2, "0")}</span>
          </p>
        </Reveal>
      </div>

      {/* a walk-through row of the original photographs, each whole and in its own shape */}
      <div
        role="group"
        aria-roledescription="carousel"
        aria-label="Our Works"
        tabIndex={0}
        onKeyDown={onKeyDown}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={() => (startX.current = null)}
        className="relative mt-10 h-[clamp(15rem,46vw,30rem)] touch-pan-y outline-hidden select-none [--step:clamp(9rem,27vw,21rem)] [perspective:1600px] focus-visible:ring-1 focus-visible:ring-champagne/60"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-[radial-gradient(50%_100%_at_50%_100%,color-mix(in_oklab,var(--gold)_30%,transparent),transparent)]"
        />
        <div className="preserve-3d absolute inset-0">
          {works.map((w, i) => {
            const d = i - index;
            const abs = Math.abs(d);
            const sign = Math.sign(d);
            const spread = abs === 0 ? 0 : sign * (1 + (abs - 1) * 0.5);
            const isCurrent = d === 0;
            const style: CSSProperties = {
              width: `min(74vw, 40rem, ${Math.round(w.width * 1.15)}px)`,
              aspectRatio: `${w.width} / ${w.height}`,
              transform: `translate(-50%, -50%) translateX(calc(var(--step) * ${spread})) translateZ(${-abs * 190}px) rotateY(${-sign * 42}deg)`,
              zIndex: 50 - abs,
              opacity: abs > 3 ? 0 : 1,
              pointerEvents: abs > 3 ? "none" : "auto",
            };
            return (
              <button
                key={i}
                type="button"
                tabIndex={abs > 3 ? -1 : 0}
                aria-label={
                  isCurrent
                    ? `Enlarge photo ${i + 1} of ${total}`
                    : `Show photo ${i + 1} of ${total}`
                }
                aria-current={isCurrent}
                onClick={() => {
                  if (swiped.current) return;
                  if (isCurrent) setZoomed(true);
                  else go(i);
                }}
                style={style}
                className={cn(
                  "group shadow-deep absolute top-1/2 left-1/2 rounded-xl p-[2px] transition-[transform,opacity,filter] duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-champagne motion-reduce:transition-none",
                  isCurrent ? "bg-gold-gradient shadow-gold cursor-zoom-in" : "bg-bronze brightness-[0.55]",
                )}
              >
                <img
                  src={w.src}
                  width={w.width}
                  height={w.height}
                  alt={`Exhibition stall by Builder Exhibitions, photo ${i + 1}`}
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                  className="block size-full rounded-[calc(var(--radius-xl)-2px)]"
                />
                {isCurrent ? (
                  <span className="absolute right-3 bottom-3 grid size-9 place-items-center rounded-full bg-ink/70 text-champagne opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                    <Maximize2 className="size-4" />
                  </span>
                ) : null}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mx-auto mt-10 flex max-w-7xl flex-wrap items-center justify-center gap-5 px-6 sm:px-10">
        <button
          type="button"
          onClick={() => go(index - 1)}
          disabled={index === 0}
          aria-label="Previous photo"
          className="grid size-12 place-items-center rounded-full border border-champagne/40 text-champagne transition-colors hover:bg-champagne/15 focus-visible:outline-2 focus-visible:outline-champagne disabled:opacity-30"
        >
          <ArrowLeft className="size-5" />
        </button>
        <a href={creative.galleryHref} target="_blank" rel="noreferrer" className="btn-gold">
          Load More
          <ArrowUpRight className="size-4" />
        </a>
        <button
          type="button"
          onClick={() => go(index + 1)}
          disabled={index === total - 1}
          aria-label="Next photo"
          className="grid size-12 place-items-center rounded-full border border-champagne/40 text-champagne transition-colors hover:bg-champagne/15 focus-visible:outline-2 focus-visible:outline-champagne disabled:opacity-30"
        >
          <ArrowRight className="size-5" />
        </button>
      </div>

      <Dialog open={zoomed} onOpenChange={setZoomed}>
        <DialogContent className="w-[min(94vw,1280px)] max-w-none border-champagne/30 bg-ink p-3 sm:max-w-none">
          <DialogTitle className="sr-only">Our Works</DialogTitle>
          <DialogDescription className="sr-only">
            Photo {index + 1} of {total}
          </DialogDescription>
          {current ? (
            <img
              src={current.src}
              width={current.width}
              height={current.height}
              alt={`Exhibition stall by Builder Exhibitions, photo ${index + 1}`}
              className="mx-auto block h-auto max-h-[82vh] w-auto max-w-full rounded-md"
            />
          ) : null}
        </DialogContent>
      </Dialog>
    </section>
  );
}
