import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { findArea, servicesByArea } from "@/data/catalog";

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
  notFoundComponent: () => <p className="p-16 text-center">Área no encontrada.</p>,
  errorComponent: () => <p className="p-16 text-center">No se pudo cargar esta página.</p>,
  component: AreaPage,
});

function AreaPage() {
  const { area } = Route.useLoaderData();
  return (
    <div className="mx-auto max-w-6xl px-5 py-16">
      <Link to="/servicios" className="text-sm text-muted-foreground">← Todos los servicios</Link>
      <p className="mt-6 text-xs font-semibold uppercase tracking-widest text-primary-glow">{area.authority}</p>
      <h1 className="mt-2 text-4xl font-semibold text-primary md:text-5xl">{area.name}</h1>
      <p className="mt-4 max-w-2xl text-lg text-muted-foreground">{area.description}</p>
      <div className="mt-12 grid gap-5 md:grid-cols-2">
        {servicesByArea(area.prefix).map((s) => (
          <Link key={s.code} to="/servicios/$area/$codigo" params={{ area: area.slug, codigo: s.slug }} className="rounded-xl border bg-card p-7 transition hover:shadow-soft">
            <span className="text-xs font-semibold text-primary-glow">{s.code}</span>
            <h2 className="mt-2 text-xl font-semibold text-primary">{s.title}</h2>
            <p className="mt-2 text-sm text-muted-foreground">{s.audience}</p>
            <p className="mt-4 font-semibold text-primary">{s.fees}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
