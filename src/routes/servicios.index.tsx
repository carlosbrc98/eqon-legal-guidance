import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ArrowRight, MessageCircle, Search, ShieldCheck, X } from "lucide-react";

import { AreaIcon } from "@/components/area-icon";
import { ServiceCard } from "@/components/service-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { areas, services } from "@/data/catalog";
import { whatsappLink } from "@/data/contact";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/servicios/")({
  head: () => ({
    meta: [
      { title: "Servicios y tarifas — Eqon Legal" },
      {
        name: "description",
        content:
          "Tarifario de honorarios y tasas oficiales para marcas, empresas, contratos, LOPDP, visados y divorcios en Ecuador.",
      },
      { property: "og:title", content: "Servicios y tarifas — Eqon Legal" },
      {
        property: "og:description",
        content: "Honorarios cerrados y tasas oficiales por servicio.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Servicios,
});

function Servicios() {
  const [query, setQuery] = useState("");
  const [activeArea, setActiveArea] = useState("todas");

  const groups = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return areas
      .map((area) => ({
        area,
        items: services.filter((service) => {
          if (service.area !== area.prefix) return false;
          if (normalized === "") return true;
          const haystack =
            `${service.code} ${service.title} ${service.audience} ${service.scope}`.toLowerCase();
          return haystack.includes(normalized);
        }),
      }))
      .filter((group) => group.items.length > 0);
  }, [query]);

  const visibleGroups = groups.filter(
    (group) => activeArea === "todas" || group.area.slug === activeArea,
  );
  const resultCount = visibleGroups.reduce((total, group) => total + group.items.length, 0);

  return (
    <>
      <section className="relative overflow-hidden border-b border-border/60">
        <div aria-hidden className="bg-mesh absolute inset-0" />
        <div aria-hidden className="bg-grid absolute inset-0 opacity-60" />
        <div className="relative mx-auto max-w-6xl px-5 pb-12 pt-14 md:pb-16 md:pt-20">
          <p className="text-[0.68rem] font-semibold uppercase tracking-[0.26em] text-primary-glow">
            Catálogo Eqon Legal
          </p>
          <h1 className="mt-4 max-w-3xl text-[clamp(2.3rem,5vw,3.4rem)] font-semibold leading-[1.05] text-primary">
            Servicios y tarifas claras, sin letra pequeña
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            Honorarios profesionales referenciales en USD, sin IVA, y tasas oficiales aproximadas.
            Cada ficha detalla alcance, proceso y documentos.
          </p>
          <div className="mt-7 flex flex-wrap gap-2.5 text-xs">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/10 bg-background/70 px-3 py-1.5 font-medium text-primary backdrop-blur">
              <ShieldCheck className="size-3.5 text-primary-glow" aria-hidden />
              {services.length} servicios publicados
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/10 bg-background/70 px-3 py-1.5 font-medium text-primary backdrop-blur">
              Honorarios y tasas separados
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/10 bg-background/70 px-3 py-1.5 font-medium text-primary backdrop-blur">
              Factura electrónica SRI
            </span>
          </div>
        </div>
      </section>

      <div className="sticky top-[4.5rem] z-30 border-b border-border/60 bg-background/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-xs">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden
            />
            <Input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Buscar por servicio o trámite…"
              aria-label="Buscar servicios"
              className="h-11 rounded-full bg-card pl-10 pr-10 shadow-sm [&::-webkit-search-cancel-button]:hidden"
            />
            {query ? (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Limpiar búsqueda"
                className="absolute right-3.5 top-1/2 grid size-5 -translate-y-1/2 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-primary"
              >
                <X className="size-3.5" aria-hidden />
              </button>
            ) : null}
          </div>
          <div className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 lg:mx-0 lg:px-0 lg:pb-0">
            <button
              type="button"
              onClick={() => setActiveArea("todas")}
              aria-pressed={activeArea === "todas"}
              className={cn(
                "shrink-0 rounded-full border px-3.5 py-2 text-xs font-medium transition-colors",
                activeArea === "todas"
                  ? "border-transparent bg-primary text-primary-foreground"
                  : "border-border bg-card text-muted-foreground hover:border-primary/20 hover:text-primary",
              )}
            >
              Todas
            </button>
            {areas.map((area) => (
              <button
                key={area.slug}
                type="button"
                onClick={() => setActiveArea(area.slug)}
                aria-pressed={activeArea === area.slug}
                className={cn(
                  "inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-medium transition-colors",
                  activeArea === area.slug
                    ? "border-transparent bg-primary text-primary-foreground"
                    : "border-border bg-card text-muted-foreground hover:border-primary/20 hover:text-primary",
                )}
              >
                <AreaIcon prefix={area.prefix} className="size-3.5" />
                {area.name.split(",")[0]}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-5 py-12 md:py-16">
        <p aria-live="polite" className="text-sm text-muted-foreground">
          {resultCount} {resultCount === 1 ? "servicio" : "servicios"} en esta selección
        </p>

        {visibleGroups.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-dashed bg-card px-6 py-14 text-center">
            <span className="mx-auto grid size-12 place-items-center rounded-full bg-secondary text-primary">
              <Search className="size-5" aria-hidden />
            </span>
            <p className="mt-4 font-display text-xl text-primary">No encontramos ese servicio</p>
            <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
              Prueba con otra palabra o cuéntanos tu caso por WhatsApp: evaluamos si podemos
              ayudarte.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Button
                type="button"
                variant="outline"
                className="rounded-full border-primary/15"
                onClick={() => {
                  setQuery("");
                  setActiveArea("todas");
                }}
              >
                Limpiar filtros
              </Button>
              <Button asChild className="rounded-full">
                <a
                  href={whatsappLink("Hola Eqon Legal, no encuentro mi servicio en el catálogo.")}
                  target="_blank"
                  rel="noreferrer"
                >
                  <MessageCircle aria-hidden />
                  Consultar mi caso
                </a>
              </Button>
            </div>
          </div>
        ) : (
          <div className="mt-6 space-y-14">
            {visibleGroups.map(({ area, items }) => (
              <section key={area.slug} aria-labelledby={`area-${area.slug}`}>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="grid size-10 place-items-center rounded-xl bg-secondary text-primary ring-1 ring-inset ring-primary/5">
                      <AreaIcon prefix={area.prefix} />
                    </span>
                    <div>
                      <h2
                        id={`area-${area.slug}`}
                        className="font-display text-xl leading-snug text-primary md:text-2xl"
                      >
                        {area.name}
                      </h2>
                      <p className="text-xs uppercase tracking-[0.16em] text-muted-foreground">
                        {area.authority} · {items.length}{" "}
                        {items.length === 1 ? "servicio" : "servicios"}
                      </p>
                    </div>
                  </div>
                  <Link
                    to="/servicios/$area"
                    params={{ area: area.slug }}
                    className="group inline-flex items-center gap-1.5 text-sm font-medium text-primary"
                  >
                    Ver área
                    <ArrowRight
                      className="size-4 transition-transform group-hover:translate-x-1"
                      aria-hidden
                    />
                  </Link>
                </div>
                <div className="mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                  {items.map((service) => (
                    <ServiceCard key={service.code} service={service} areaSlug={area.slug} />
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}

        <p className="mt-14 rounded-2xl bg-secondary/70 px-6 py-5 text-sm leading-relaxed text-muted-foreground">
          *Los honorarios varían según la complejidad del caso, clases de Niza, dependientes
          migratorios o carga procesal. Las tasas gubernamentales o consulares se pagan directamente
          a cada entidad.
        </p>
      </div>
    </>
  );
}
