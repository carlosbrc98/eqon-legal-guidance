import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { findArea, findService } from "@/data/catalog";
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
  notFoundComponent: () => <p className="p-16 text-center">Servicio no encontrado.</p>,
  errorComponent: () => <p className="p-16 text-center">No se pudo cargar esta página.</p>,
  component: ServicePage,
});

function ServicePage() {
  const { area, service: s } = Route.useLoaderData();
  return (
    <div className="mx-auto max-w-6xl px-5 py-16">
      <Link to="/servicios/$area" params={{ area: area.slug }} className="text-sm text-muted-foreground">← {area.name}</Link>
      <div className="mt-6 grid gap-12 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <div className="min-w-0">
          <span className="text-sm font-semibold text-primary-glow">{s.code}</span>
          <h1 className="mt-2 text-4xl font-semibold text-primary md:text-5xl">{s.title}</h1>
          <p className="mt-6 text-lg text-muted-foreground">{s.scope}</p>
          <h2 className="mt-12 text-2xl font-semibold text-primary">Proceso</h2>
          <ol className="mt-6 space-y-5">
            {s.steps.map((st, i) => (
              <li key={st.title} className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-3">
                <span className="text-brand font-display text-3xl font-semibold">{i + 1}</span>
                <div><p className="font-medium text-primary">{st.title}</p><p className="text-sm text-muted-foreground">{st.detail}</p></div>
              </li>
            ))}
          </ol>
          <h2 className="mt-12 text-2xl font-semibold text-primary">Documentos necesarios</h2>
          <ul className="mt-5 list-disc space-y-2 pl-5 text-muted-foreground">
            {s.documents.map((d) => <li key={d}>{d}</li>)}
          </ul>
        </div>
        <aside className="h-fit rounded-xl border bg-card p-7 shadow-soft lg:sticky lg:top-24">
          <p className="text-xs uppercase tracking-widest text-muted-foreground">Dirigido a</p>
          <p className="mt-1 text-sm">{s.audience}</p>
          <p className="mt-5 text-xs uppercase tracking-widest text-muted-foreground">Honorarios</p>
          <p className="mt-1 font-display text-2xl text-primary">{s.fees}</p>
          <p className="mt-5 text-xs uppercase tracking-widest text-muted-foreground">Tasa oficial</p>
          <p className="mt-1 text-sm">{s.officialFee}</p>
          <a href={whatsappLink(`Hola Eqon Legal, me interesa el servicio ${s.code} – ${s.title}.`)} target="_blank" rel="noreferrer" className="mt-7 block rounded-md bg-primary px-5 py-3 text-center font-medium text-primary-foreground">
            Solicitar este servicio
          </a>
        </aside>
      </div>
    </div>
  );
}
