import { createFileRoute } from "@tanstack/react-router";
import { contact, whatsappLink } from "@/data/contact";

export const Route = createFileRoute("/contacto")({
  head: () => ({
    meta: [
      { title: "Contacto — Eqon Legal" },
      { name: "description", content: "Agenda un diagnóstico legal gratuito de 15 minutos por WhatsApp, teléfono o correo." },
      { property: "og:title", content: "Contacto — Eqon Legal" },
      { property: "og:description", content: "Agenda tu diagnóstico legal gratuito." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Contacto,
});

function Contacto() {
  const card = "rounded-xl border bg-card p-7 transition hover:shadow-soft";
  return (
    <div className="mx-auto max-w-4xl px-5 py-16">
      <h1 className="text-4xl font-semibold text-primary md:text-5xl">Hablemos de tu caso</h1>
      <p className="mt-4 text-lg text-muted-foreground">Diagnóstico inicial de 15 minutos por videollamada, sin compromiso.</p>
      <div className="mt-10 grid gap-5 md:grid-cols-3">
        <a href={whatsappLink("Hola Eqon Legal, quisiera una consulta.")} target="_blank" rel="noreferrer" className={card}>
          <p className="text-xs uppercase tracking-widest text-muted-foreground">WhatsApp</p>
          <p className="mt-2 font-display text-xl text-primary">{contact.whatsappDisplay}</p>
        </a>
        <a href={`mailto:${contact.email}`} className={card}>
          <p className="text-xs uppercase tracking-widest text-muted-foreground">Correo</p>
          <p className="mt-2 font-display text-xl text-primary">{contact.email}</p>
        </a>
        <div className={card}>
          <p className="text-xs uppercase tracking-widest text-muted-foreground">Teléfonos</p>
          {contact.phones.map((p) => (
            <a key={p} href={`tel:${p.replace(/\s/g, "")}`} className="mt-2 block font-display text-xl text-primary">{p}</a>
          ))}
        </div>
      </div>
    </div>
  );
}
