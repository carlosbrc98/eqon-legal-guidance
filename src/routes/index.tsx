import { createFileRoute, Link } from "@tanstack/react-router";
import { areas, servicesByArea } from "@/data/catalog";
import { whatsappLink } from "@/data/contact";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Eqon Legal — Abogados digitales en Ecuador" },
      { name: "description", content: "Marcas, empresas, contratos, protección de datos, visados Ecuador–España y divorcios. Honorarios cerrados y gestión 100% digital." },
      { property: "og:title", content: "Eqon Legal" },
      { property: "og:description", content: "Asesoría jurídica 100% digital con honorarios cerrados." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const steps = [
  ["Diagnóstico inicial", "Videollamada de 15 minutos, sin compromiso, para definir la ruta exacta."],
  ["Propuesta cerrada", "Cotización con alcance, tiempos, honorarios y tasas oficiales por separado."],
  ["Expediente digital", "Documentos por enlace seguro y poderes listos para firma electrónica."],
  ["Reportes de hito", "Te avisamos en cada avance clave de tu trámite."],
  ["Entrega y cierre", "Título, escritura, visa o acta, con recomendaciones futuras."],
];

function Index() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="bg-brand absolute -right-40 -top-40 h-[30rem] w-[30rem] rounded-full opacity-15 blur-3xl" />
        <div className="relative mx-auto max-w-6xl px-5 pb-20 pt-20 md:pt-28">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary-glow">LegalTech · Ecuador – España</p>
          <h1 className="mt-5 max-w-3xl text-5xl font-semibold leading-[1.05] text-primary md:text-7xl">
            Derecho sin fricciones <span className="text-brand italic">ni burocracia.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted-foreground">
            Protegemos tu marca, constituimos tu empresa, blindamos tus contratos y gestionamos tu visado. Todo en línea, con firma electrónica y honorarios cerrados.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href={whatsappLink("Hola Eqon Legal, quisiera un diagnóstico.")} target="_blank" rel="noreferrer" className="rounded-md bg-primary px-6 py-3 font-medium text-primary-foreground shadow-soft">
              Diagnóstico gratis por WhatsApp
            </a>
            <Link to="/servicios" className="rounded-md border border-primary/20 px-6 py-3 font-medium text-primary">
              Ver servicios y tarifas
            </Link>
          </div>
          <dl className="mt-16 grid max-w-3xl grid-cols-1 gap-6 border-t pt-8 sm:grid-cols-3">
            {[["100% digital", "SENADI, Supercias, e-VISAS y SRI en línea"], ["Honorarios cerrados", "Separados de las tasas oficiales"], ["Factura SRI", "Deducible para empresas y personas"]].map(([t, d]) => (
              <div key={t}><dt className="font-display text-xl text-primary">{t}</dt><dd className="mt-1 text-sm text-muted-foreground">{d}</dd></div>
            ))}
          </dl>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16">
        <h2 className="text-3xl font-semibold text-primary md:text-4xl">Áreas de práctica</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {areas.map((a, i) => (
            <Link key={a.slug} to="/servicios/$area" params={{ area: a.slug }} className="group rounded-xl border bg-card p-7 transition hover:-translate-y-1 hover:shadow-soft">
              <span className="font-display text-sm text-primary-glow">0{i + 1} · {a.authority}</span>
              <h3 className="mt-3 text-2xl font-semibold text-primary">{a.name}</h3>
              <p className="mt-3 text-sm text-muted-foreground">{a.description}</p>
              <p className="mt-5 text-sm font-medium text-primary">{servicesByArea(a.prefix).length} servicios →</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-secondary">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <h2 className="text-3xl font-semibold text-primary md:text-4xl">Cómo trabajamos</h2>
          <ol className="mt-10 grid gap-6 md:grid-cols-5">
            {steps.map(([t, d], i) => (
              <li key={t}>
                <span className="text-brand font-display text-4xl font-semibold">{i + 1}</span>
                <p className="mt-2 font-medium text-primary">{t}</p>
                <p className="mt-1 text-sm text-muted-foreground">{d}</p>
              </li>
            ))}
          </ol>
          <p className="mt-10 text-sm text-muted-foreground">Pago 50% al inicio y 50% contra comprobante de ingreso o borradores finales. Confidencialidad protegida por secreto profesional.</p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pt-20">
        <div className="bg-brand rounded-2xl px-8 py-14 text-primary-foreground md:px-14">
          <p className="text-xs font-semibold uppercase tracking-widest opacity-80">Parte del ecosistema EQON</p>
          <h2 className="mt-3 max-w-2xl text-3xl font-semibold md:text-4xl">Firma electrónica, facturación y ahora asesoría legal, en un mismo lugar.</h2>
          <Link to="/contacto" className="mt-8 inline-block rounded-md bg-background px-6 py-3 font-medium text-primary">Hablar con nosotros</Link>
        </div>
      </section>
    </>
  );
}
