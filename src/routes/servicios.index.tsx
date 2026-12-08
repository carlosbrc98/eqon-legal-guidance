import { createFileRoute, Link } from "@tanstack/react-router";
import { areas, servicesByArea } from "@/data/catalog";

export const Route = createFileRoute("/servicios/")({
  head: () => ({
    meta: [
      { title: "Servicios y tarifas — Eqon Legal" },
      { name: "description", content: "Tarifario de honorarios y tasas oficiales para marcas, empresas, contratos, LOPDP, visados y divorcios en Ecuador." },
      { property: "og:title", content: "Servicios y tarifas — Eqon Legal" },
      { property: "og:description", content: "Honorarios cerrados y tasas oficiales por servicio." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Servicios,
});

function Servicios() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-16">
      <h1 className="text-4xl font-semibold text-primary md:text-5xl">Servicios y tarifas</h1>
      <p className="mt-4 max-w-2xl text-muted-foreground">Honorarios profesionales referenciales en USD, sin IVA, y tasas oficiales aproximadas.</p>
      {areas.map((a) => (
        <section key={a.slug} className="mt-14">
          <Link to="/servicios/$area" params={{ area: a.slug }} className="font-display text-2xl text-primary hover:underline">{a.name}</Link>
          <div className="mt-4 divide-y rounded-xl border bg-card">
            {servicesByArea(a.prefix).map((s) => (
              <Link key={s.code} to="/servicios/$area/$codigo" params={{ area: a.slug, codigo: s.slug }} className="grid gap-2 p-5 transition hover:bg-muted md:grid-cols-[minmax(0,1fr)_12rem_14rem]">
                <span className="min-w-0"><span className="mr-2 text-xs font-semibold text-primary-glow">{s.code}</span><span className="font-medium">{s.title}</span></span>
                <span className="text-sm font-semibold text-primary">{s.fees}</span>
                <span className="text-sm text-muted-foreground">Tasa: {s.officialFee}</span>
              </Link>
            ))}
          </div>
        </section>
      ))}
      <p className="mt-10 text-sm text-muted-foreground">*Los honorarios varían según la complejidad del caso, clases de Niza, dependientes migratorios o carga procesal. Las tasas gubernamentales o consulares se pagan directamente a cada entidad.</p>
    </div>
  );
}
