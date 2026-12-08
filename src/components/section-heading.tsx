import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow ? (
        <p className="flex items-center gap-3 text-[0.7rem] font-semibold uppercase tracking-[0.26em] text-primary-glow">
          {align === "left" ? <span className="h-px w-8 bg-primary-glow/50" aria-hidden /> : null}
          {eyebrow}
        </p>
      ) : null}
      <h2 className="mt-4 text-3xl font-semibold leading-tight text-primary md:text-[2.6rem]">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  );
}
