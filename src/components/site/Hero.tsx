import { ClientOnly } from "@tanstack/react-router";
import { ArrowDown, Pause, Play } from "lucide-react";
import { lazy, Suspense, useCallback, useEffect, useRef, useState, type PointerEvent } from "react";

import { heroSlides } from "@/lib/site-content";
import { cn } from "@/lib/utils";

import type { SceneInput } from "./HeroScene";

const HeroScene = lazy(() => import("./HeroScene"));

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const input = useRef<SceneInput>({ pointerX: 0, pointerY: 0, dragDelta: 0, dragVelocity: 0 });
  const drag = useRef<{ x: number; t: number } | null>(null);
  const [ready, setReady] = useState(false);
  const [active, setActive] = useState(true);
  const [autoTurn, setAutoTurn] = useState(true);

  // Visitors who ask for less motion start with the pavilion still.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setAutoTurn(false);
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setActive(entry?.isIntersecting ?? true), {
      threshold: 0.02,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const onReady = useCallback(() => setReady(true), []);

  const onPointerMove = (e: PointerEvent<HTMLElement>) => {
    const io = input.current;
    if (e.pointerType === "mouse") {
      io.pointerX = (e.clientX / window.innerWidth) * 2 - 1;
      io.pointerY = (e.clientY / window.innerHeight) * 2 - 1;
    }
    const d = drag.current;
    if (!d) return;
    const now = performance.now();
    const dx = e.clientX - d.x;
    const dt = Math.max(now - d.t, 1);
    const turn = dx * 0.006;
    io.dragDelta += turn;
    io.dragVelocity = (turn / dt) * 1000 * 0.6;
    drag.current = { x: e.clientX, t: now };
  };

  const onPointerDown = (e: PointerEvent<HTMLElement>) => {
    if ((e.target as HTMLElement).closest("a,button")) return;
    drag.current = { x: e.clientX, t: performance.now() };
    input.current.dragVelocity = 0;
  };

  const endDrag = () => {
    drag.current = null;
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      onPointerMove={onPointerMove}
      onPointerDown={onPointerDown}
      onPointerUp={endDrag}
      onPointerLeave={endDrag}
      onPointerCancel={endDrag}
      className="relative isolate flex min-h-svh touch-pan-y flex-col overflow-hidden bg-ink select-none"
    >
      {/* hall atmosphere */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20 bg-[radial-gradient(120%_80%_at_70%_100%,color-mix(in_oklab,var(--bronze)_55%,transparent),transparent_60%),radial-gradient(60%_50%_at_75%_30%,color-mix(in_oklab,var(--gold)_22%,transparent),transparent_70%),linear-gradient(180deg,var(--ink),var(--charcoal)_60%,var(--ink))]"
      />

      {/* the 3D pavilion */}
      <div
        data-scene-ready={ready ? "" : undefined}
        className={cn(
          "absolute inset-0 -z-10 cursor-grab transition-opacity duration-[1400ms] active:cursor-grabbing",
          ready ? "opacity-100" : "opacity-0",
        )}
      >
        <ClientOnly fallback={null}>
          <Suspense fallback={null}>
            <HeroScene
              slides={heroSlides}
              input={input}
              autoTurn={autoTurn}
              active={active}
              onReady={onReady}
            />
          </Suspense>
        </ClientOnly>
      </div>

      {/* keeps the headline readable over the photographs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(180deg,var(--ink)_0%,color-mix(in_oklab,var(--ink)_70%,transparent)_32%,transparent_58%)] lg:bg-[linear-gradient(90deg,var(--ink)_0%,color-mix(in_oklab,var(--ink)_82%,transparent)_30%,transparent_62%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-40 bg-linear-to-t from-ink to-transparent"
      />

      <div className="pointer-events-none mx-auto flex w-full max-w-7xl flex-1 flex-col px-6 pt-32 pb-10 sm:px-10 lg:justify-center lg:pt-24">
        <div className="max-w-2xl">
          <div className="flex items-center gap-4" aria-hidden="true">
            <span className="gold-rule w-16" />
            <span className="eyebrow">Pvt. Ltd.</span>
          </div>
          <h1 className="mt-6 font-display uppercase">
            <span className="block text-lg tracking-[0.5em] text-ivory/85 sm:text-2xl">
              Welcome to
            </span>
            <span className="text-gold-gradient animate-sheen mt-3 block text-[clamp(2.9rem,9.5vw,7rem)] leading-[0.95] tracking-wide">
              Builder
              <br />
              Exhibitions
            </span>
          </h1>
          <div className="pointer-events-auto mt-10 flex flex-wrap items-center gap-4">
            <a href="#contact" className="btn-gold">
              Contact Us
            </a>
            <button
              type="button"
              onClick={() => setAutoTurn((v) => !v)}
              aria-pressed={!autoTurn}
              className="btn-line"
            >
              {autoTurn ? <Pause className="size-3.5" /> : <Play className="size-3.5" />}
              {autoTurn ? "Pause motion" : "Play motion"}
            </button>
          </div>
        </div>

        <div className="mt-auto flex items-end justify-between pt-10 lg:mt-16">
          <a
            href="#about"
            className="pointer-events-auto inline-flex items-center gap-3 text-[0.7rem] font-bold tracking-[0.3em] text-ivory/70 uppercase transition-colors hover:text-champagne"
          >
            <span className="grid size-10 place-items-center rounded-full border border-champagne/40">
              <ArrowDown className="size-4" />
            </span>
            Scroll
          </a>
          <p className="text-right text-[0.7rem] font-bold tracking-[0.3em] text-ivory/60 uppercase">
            Drag to turn the pavilion
          </p>
        </div>
      </div>
    </section>
  );
}
