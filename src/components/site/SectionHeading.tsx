import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type Props = {
  number: string;
  title: ReactNode;
  className?: string;
  align?: "left" | "center";
  as?: "h2" | "h3";
};

export function SectionHeading({ number, title, className, align = "left", as: Tag = "h2" }: Props) {
  return (
    <div className={cn(align === "center" && "text-center", className)}>
      <div
        className={cn("flex items-center gap-4", align === "center" && "justify-center")}
        aria-hidden="true"
      >
        <span className="eyebrow">{number}</span>
        <span className="gold-rule w-20" />
      </div>
      <Tag className="mt-5 font-display text-4xl leading-[1.05] tracking-wide uppercase text-ivory sm:text-5xl lg:text-6xl">
        {title}
      </Tag>
    </div>
  );
}
