import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

import { navLinks } from "@/lib/site-content";
import { cn } from "@/lib/utils";

import { LogoPlate } from "./LogoPlate";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500",
        scrolled || open
          ? "border-b border-champagne/15 bg-ink/75 backdrop-blur-xl"
          : "border-b border-transparent",
      )}
    >
      <div className="mx-auto grid h-20 max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-6 sm:px-10">
        <a href="#home" aria-label="Builder Exhibitions home" className="justify-self-start">
          <LogoPlate eager className="h-12 sm:h-14" />
        </a>

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {navLinks.map((l, i) =>
            i === navLinks.length - 1 ? (
              <a key={l.href} href={l.href} className="btn-line ml-4 px-5! py-2.5!">
                {l.label}
              </a>
            ) : (
              <a
                key={l.href}
                href={l.href}
                className="rounded-full px-4 py-2 text-[0.72rem] font-bold tracking-[0.22em] text-ivory/80 uppercase transition-colors hover:text-champagne focus-visible:outline-2 focus-visible:outline-champagne"
              >
                {l.label}
              </a>
            ),
          )}
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          className="grid size-11 place-items-center rounded-full border border-champagne/40 text-champagne lg:hidden"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {open ? (
        <nav id="mobile-nav" aria-label="Main" className="border-t border-champagne/15 px-6 pb-6 lg:hidden">
          <ul className="flex flex-col">
            {navLinks.map((l) => (
              <li key={l.href} className="border-b border-champagne/10">
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block py-4 font-display text-xl tracking-widest text-ivory uppercase"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
