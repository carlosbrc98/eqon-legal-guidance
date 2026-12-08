import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Clock3,
  FileText,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";

import { AreaIcon } from "@/components/area-icon";
import { Button } from "@/components/ui/button";
import { findArea, findService, servicesByArea } from "@/data/catalog";
import { whatsappLink } from "@/data/contact";

export const Route = createFileRoute("/servicios/$area/$codigo")({
  loader: ({ params }) => {
    const area = findArea(params.area);
    const service = findService(params.codigo);
    if (!area || !service || service.area !== area.prefix) throw notFound();
    return { area, service };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.service.title} — Eqon Legal` },
          { name: "description", content: loaderData.service.scope.slice(0, 155) },
          { property: "og:title", content: loaderData.service.title },
          { property: "og:description", content: loaderData.service.scope.slice(0, 155) },
          { property: "og:type", content: "article" },
          { name: "twitter:card", content: "summary_large_image" },
        ]
      : [{ title: "Servicio no encontrado — Eqon Legal" }, { name: "robots", content: "noindex" }],
  }),
  notFoundComponent: () => (
    <div className="mx-auto max-w-2xl px-5 py-24 text-center">
      <p className="font-display text-5xl text-primary">404</p>
      <h1 className="mt-4 text-2xl font-semibold text-primary">Servicio no encontrado</h1>
      <p className="mt-2 text-muted-foreground">
        Puede que el enlace haya cambiado. Revisa el catálogo completo.
      </p>
      <Button asChild className="mt-6 rounded-full">
        <Link to="/servicios">Ir al catálogo</Link>
      </Button>
    </div>
  ),
  errorComponent: () => (
    <div className="mx-auto max-w-2xl px-5 py-24 text-center">
      <h1 className="text-2xl font-semibold text-primary">No se pudo cargar este servicio</h1>
      <p className="mt-2 text-muted-foreground">Intenta de nuevo o vuelve al catálogo.</p>
      <Button asChild className="mt-6 rounded-full">
        <Link to="/servicios">Ir al catálogo</Link>
      </Button>
    </div>
  ),
  component: ServicePage,
});

function ServicePage() {
  const { area, service: s } = Route.useLoaderData();
  const related = servicesByArea(area.prefix).filter((item) => item.code !== s.code);

  return (
    <>
      <section className="relative overflow-hidden border-b border-border/60">
        <div aria-hidden className="bg-mesh absolute inset-0" />
        <div aria-hidden className="bg-grid absolute inset-0 opacity-60" />
        <div className="relative mx-auto max-w-6xl px-5 pb-12 pt-10 md:pb-14">
          <nav aria-label="Ruta de navegación">
            <ol className="flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground">
              <li>
                <Link to="/servicios" className="transition-colors hover:text-primary">
                  Servicios
                </Link>
              </li>
              <li aria-hidden>
                <ChevronRight className="size-3.5" />
              </li>
              <li>
                <Link
                  to="/servicios/$area"
                  params={{ area: area.slug }}
                  className="transition-colors hover:text-primary"
                >
                  {area.name.split(",")[0]}
                </Link>
              </li>
              <li aria-hidden>
                <ChevronRight className="size-3.5" />
              </li>
              <li className="font-medium text-primary">{s.code}</li>
            </ol>
          </nav>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/10 bg-background/70 px-3 py-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-primary backdrop-blur">
              <AreaIcon prefix={area.prefix} className="size-3.5" />
              {s.code} · {area.authority}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1.5 text-[0.68rem] font-medium text-secondary-foreground">
              <ShieldCheck className="size-3.5 text-primary-glow" aria-hidden />
              Honorarios y tasas por separado
            </span>
          </div>
          <h1 className="mt-5 max-w-4xl text-[clamp(2rem,4.4vw,3.1rem)] font-semibold leading-[1.08] text-primary">
            {s.title}
          </h1>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-muted-foreground">{s.scope}</p>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-5 py-12 md:py-16">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_21rem] lg:gap-14">
          <div className="min-w-0">
            <section aria-labelledby="proceso">
              <div className="flex items-center gap-2.5">
                <Clock3 className="size-5 text-primary-glow" aria-hidden />
                <h2 id="proceso" className="font-display text-2xl text-primary">
                  Proceso paso a paso
                </h2>
              </div>
              <ol className="relative mt-7 space-y-8">
                <span
                  aria-hidden
                  className="absolute bottom-3 left-[1.125rem] top-3 w-px bg-border"
                />
                {s.steps.map((step, index) => (
                  <li key={step.title} className="relative flex gap-5">
                    <span className="relative z-10 grid size-9 shrink-0 place-items-center rounded-full border bg-background font-display text-sm font-semibold text-primary shadow-sm">
                      {index + 1}
                    </span>
                    <div className="pt-1">
                      <h3 className="text-base font-semibold leading-snug text-primary">
                        {step.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                        {step.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>

            <section aria-labelledby="documentos" className="mt-14">
              <div className="flex items-center gap-2.5">
                <FileText className="size-5 text-primary-glow" aria-hidden />
                <h2 id="documentos" className="font-display text-2xl text-primary">
                  Documentos necesarios
                </h2>
              </div>
              <ul className="mt-6 space-y-3 rounded-2xl border bg-card p-6">
                {s.documents.map((document) => (
                  <li key={document} className="flex items-start gap-3 text-sm leading-relaxed">
                    <CheckCircle2
                      className="mt-0.5 size-4 shrink-0 text-primary-glow"
                      aria-hidden
                    />
                    <span className="text-muted-foreground">{document}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-xs text-muted-foreground">
                Si algún documento no aplica a tu caso, lo revisamos juntos en el diagnóstico.
              </p>
            </section>

            <section aria-labelledby="dudas" className="mt-14">
              <div className="relative overflow-hidden rounded-2xl bg-ink p-7 text-ink-foreground md:p-9">
                <div aria-hidden className="absolute inset-0 bg-brand-ink" />
                <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h2 id="dudas" className="font-display text-2xl leading-snug">
                      ¿Tienes dudas sobre este trámite?
                    </h2>
                    <p className="mt-2 max-w-md text-sm text-white/65">
                      Te explicamos el alcance real de tu caso en 15 minutos, sin compromiso.
                    </p>
                  </div>
                  <Button
                    asChild
                    className="shrink-0 rounded-full bg-background px-5 text-primary hover:bg-background/90"
                  >
                    <a
                      href={whatsappLink(
                        `Hola Eqon Legal, tengo dudas sobre el servicio ${s.code} – ${s.title}.`,
                      )}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <MessageCircle aria-hidden />
                      Preguntar por WhatsApp
                    </a>
                  </Button>
                </div>
              </div>
            </section>
          </div>

          <aside className="h-fit lg:sticky lg:top-28">
            <div className="overflow-hidden rounded-2xl border bg-card shadow-soft">
              <div className="relative overflow-hidden bg-ink px-6 py-5 text-ink-foreground">
                <div aria-hidden className="absolute inset-0 bg-brand-ink" />
                <div className="relative">
                  <p className="text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-white/60">
                    Ficha del servicio
                  </p>
                  <p className="mt-1 font-display text-lg">{s.code}</p>
                </div>
              </div>
              <div className="space-y-5 p-6">
                <div>
                  <p className="text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                    Dirigido a
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-foreground">{s.audience}</p>
                </div>
                <div>
                  <p className="text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                    Honorarios
                  </p>
                  <p className="mt-1 font-display text-2xl text-primary">{s.fees}</p>
                </div>
                <div>
                  <p className="text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                    Tasa oficial
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-foreground">{s.officialFee}</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Se paga directamente a la entidad correspondiente.
                  </p>
                </div>
                <Button asChild className="w-full rounded-full">
                  <a
                    href={whatsappLink(
                      `Hola Eqon Legal, me interesa el servicio ${s.code} – ${s.title}.`,
                    )}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <MessageCircle aria-hidden />
                    Solicitar este servicio
                  </a>
                </Button>
                <Button asChild variant="outline" className="w-full rounded-full border-primary/15">
                  <Link to="/servicios/$area" params={{ area: area.slug }}>
                    <ArrowLeft aria-hidden />
                    Volver al área
                  </Link>
                </Button>
                <p className="flex items-start gap-2 text-xs leading-relaxed text-muted-foreground">
                  <ShieldCheck className="mt-0.5 size-3.5 shrink-0 text-primary-glow" aria-hidden />
                  Diagnóstico inicial de 15 minutos sin costo y confidencialidad garantizada.
                </p>
              </div>
            </div>
          </aside>
        </div>

        {related.length > 0 ? (
          <section className="mt-20" aria-labelledby="relacionados">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <h2 id="relacionados" className="font-display text-2xl text-primary">
                Más de {area.name.split(",")[0]}
              </h2>
              <Link
                to="/servicios/$area"
                params={{ area: area.slug }}
                className="group inline-flex items-center gap-1.5 text-sm font-medium text-primary"
              >
                Ver el área completa
                <ArrowRight
                  className="size-4 transition-transform group-hover:translate-x-1"
                  aria-hidden
                />
              </Link>
            </div>
            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <Link
                  key={item.code}
                  to="/servicios/$area/$codigo"
                  params={{ area: area.slug, codigo: item.slug }}
                  className="card-hover group flex h-full flex-col rounded-xl border bg-card p-5 hover:border-primary/20 hover:shadow-soft"
                >
                  <span className="text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-primary-glow">
                    {item.code}
                  </span>
                  <span className="mt-2 text-sm font-medium leading-snug text-primary">
                    {item.title}
                  </span>
                  <span className="mt-auto flex items-center justify-between gap-2 pt-4 text-xs text-muted-foreground">
                    {item.fees}
                    <ArrowRight
                      className="size-3.5 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:text-primary"
                      aria-hidden
                    />
                  </span>
                </Link>
              ))}
            </div>
          </section>
        ) : null}
      </div>
    </>
  );
}
