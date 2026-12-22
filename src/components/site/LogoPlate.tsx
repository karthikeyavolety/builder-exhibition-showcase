import { logoImage } from "@/lib/site-content";
import { cn } from "@/lib/utils";

/** The original logo artwork, shown whole on a light plate so it reads on the dark page. */
export function LogoPlate({ className, eager = false }: { className?: string; eager?: boolean }) {
  return (
    <span
      className={cn(
        "inline-block overflow-hidden rounded-lg bg-plate ring-1 ring-champagne/60 shadow-deep",
        className,
      )}
    >
      <img
        src={logoImage.src}
        width={logoImage.width}
        height={logoImage.height}
        alt="Builder Exhibitions Pvt. Ltd."
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        className="block h-full w-auto"
      />
    </span>
  );
}
