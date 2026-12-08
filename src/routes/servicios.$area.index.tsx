import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, MessageCircle } from "lucide-react";

import { AreaIcon } from "@/components/area-icon";
import { ServiceCard } from "@/components/service-card";
import { Button } from "@/components/ui/button";
import { areas, findArea, servicesByArea } from "@/data/catalog";
import { whatsappLink } from "@/data/contact";

export const Route = createFileRoute("/servicios/$area/")({
  loader: ({ params }) => {
    const area = findArea(params.area);
    if (!area) throw notFound();
    return { area };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.area.name} — Eqon Legal` },
          { name: "description", content: loaderData.area.description },
          { property: "og:title", content: `${loaderData.area.name} — Eqon Legal` },
          { property: "og:description", content: loaderData.area.description },
          { property: "og:type", content: "website" },
          { name: "twitter:card", content: "summary_large_image" },
        ]
      : [{ title: "Área no encontrada — Eqon Legal" }, { name: "robots", content: "noindex" }],
  }),
  notFoundComponent: () => (
    <div className="mx-auto max-w-2xl px-5 py-24 text-center">
      <p className="font-display text-5xl text-primary">404</p>
      <h1 className="mt-4 text-2xl font-semibold text-primary">Área no encontrada</h1>
      <p className="mt-2 text-muted-foreground">
        La página que buscas no existe o cambió de dirección.
      </p>
      <Button asChild className="mt-6 rounded-full">
        <Link to="/servicios">Ver todas las áreas</Link>
      </Button>
    </div>
  ),
  errorComponent: () => (
    <div className="mx-auto max-w-2xl px-5 py-24 text-center">
      <h1 className="text-2xl font-semibold text-primary">No se pudo cargar esta página</h1>
      <p className="mt-2 text-muted-foreground">Intenta de nuevo o vuelve al catálogo.</p>
      <Button asChild className="mt-6 rounded-full">
        <Link to="/servicios">Ir al catálogo</Link>
      </Button>
    </div>
  ),
  component: AreaPage,
});

function AreaPage() {
  const { area } = Route.useLoaderData();
  const services = servicesByArea(area.prefix);
  const otherAreas = areas.filter((item) => item.slug !== area.slug);

  return (
    <>
      <section className="relative overflow-hidden border-b border-border/60">
        <div aria-hidden className="bg-mesh absolute inset-0" />
        <div aria-hidden className="bg-grid absolute inset-0 opacity-60" />
        <div className="relative mx-auto max-w-6xl px-5 pb-12 pt-10 md:pb-16">
          <nav aria-label="Ruta de navegación" className="text-sm">
            <Link
              to="/servicios"
              className="inline-flex items-center gap-1.5 text-muted-foreground transition-colors hover:text-primary"
            >
              <ArrowLeft className="size-3.5" aria-hidden />
              Todos los servicios
            </Link>
          </nav>
          <div className="mt-8 grid gap-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
            <div>
              <div className="flex items-center gap-3">
                <span className="grid size-14 place-items-center rounded-2xl bg-primary text-primary-foreground shadow-soft">
                  <AreaIcon prefix={area.prefix} className="size-6" />
                </span>
                <span className="rounded-full border border-primary/10 bg-background/70 px-3 py-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-primary backdrop-blur">
                  {area.authority}
                </span>
              </div>
              <h1 className="mt-6 max-w-3xl text-[clamp(2.1rem,4.5vw,3.2rem)] font-semibold leading-[1.06] text-primary">
                {area.name}
              </h1>
              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">
                {area.description}
              </p>
            </div>
            <div className="rounded-2xl border bg-card/80 p-5 shadow-soft backdrop-blur md:w-64">
              <p className="font-display text-4xl font-semibold text-primary">{services.length}</p>
              <p className="mt-1 text-sm text-muted-foreground">
                {services.length === 1 ? "servicio publicado" : "servicios publicados"} con
                honorarios y tasas separadas.
              </p>
              <Button asChild size="sm" className="mt-4 w-full rounded-full">
                <a
                  href={whatsappLink(`Hola Eqon Legal, quisiera asesoría en ${area.name}.`)}
                  target="_blank"
                  rel="noreferrer"
                >
                  <MessageCircle aria-hidden />
                  Consultar
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-5 py-14 md:py-16">
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service) => (
            <ServiceCard key={service.code} service={service} areaSlug={area.slug} />
          ))}
        </div>

        <section className="mt-20" aria-labelledby="otras-areas">
          <h2 id="otras-areas" className="font-display text-2xl text-primary">
            Explora otras áreas
          </h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {otherAreas.map((item) => (
              <Link
                key={item.slug}
                to="/servicios/$area"
                params={{ area: item.slug }}
                className="card-hover group flex items-center gap-3 rounded-xl border bg-card p-4 hover:border-primary/20 hover:shadow-soft"
              >
                <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-secondary text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <AreaIcon prefix={item.prefix} className="size-4" />
                </span>
                <span className="min-w-0 flex-1 text-sm font-medium leading-snug text-primary">
                  {item.name.split(",")[0]}
                </span>
                <ArrowRight
                  className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary"
                  aria-hidden
                />
              </Link>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
