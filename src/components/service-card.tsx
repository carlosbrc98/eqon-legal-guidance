import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import type { Service } from "@/data/catalog";
import { cn } from "@/lib/utils";

type ServiceCardProps = {
  service: Service;
  areaSlug: string;
  className?: string;
};

export function ServiceCard({ service, areaSlug, className }: ServiceCardProps) {
  return (
    <Link
      to="/servicios/$area/$codigo"
      params={{ area: areaSlug, codigo: service.slug }}
      className={cn(
        "card-hover group relative flex h-full flex-col overflow-hidden rounded-2xl border bg-card p-6",
        "hover:-translate-y-1 hover:border-primary/20 hover:shadow-lift",
        className,
      )}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute -right-12 -top-12 size-28 rounded-full bg-primary-glow/0 blur-2xl transition-colors duration-500 group-hover:bg-primary-glow/15"
      />
      <div className="flex items-center justify-between gap-3">
        <span className="rounded-full border border-primary/10 bg-secondary px-2.5 py-1 text-[0.65rem] font-semibold tracking-[0.16em] text-primary">
          {service.code}
        </span>
        <ArrowUpRight
          className="size-4 text-muted-foreground transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
          aria-hidden
        />
      </div>
      <h3 className="mt-4 text-lg font-semibold leading-snug text-primary">{service.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{service.audience}</p>
      <div className="mt-auto pt-6">
        <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-2 border-t border-border/70 pt-4">
          <div>
            <p className="text-[0.65rem] font-medium uppercase tracking-[0.16em] text-muted-foreground">
              Honorarios
            </p>
            <p className="mt-1 font-display text-lg text-primary">{service.fees}</p>
          </div>
          <p className="max-w-[11rem] text-right text-xs leading-snug text-muted-foreground">
            Tasa: {service.officialFee}
          </p>
        </div>
      </div>
    </Link>
  );
}
