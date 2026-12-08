import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarCheck,
  ClipboardCheck,
  Mail,
  MessageCircle,
  Phone,
  ReceiptText,
  ShieldCheck,
  Video,
} from "lucide-react";

import { AreaIcon } from "@/components/area-icon";
import { SectionHeading } from "@/components/section-heading";
import { areas } from "@/data/catalog";
import { contact, whatsappLink } from "@/data/contact";

export const Route = createFileRoute("/contacto")({
  head: () => ({
    meta: [
      { title: "Contacto — Eqon Legal" },
      {
        name: "description",
        content:
          "Agenda un diagnóstico legal gratuito de 15 minutos por WhatsApp, teléfono o correo.",
      },
      { property: "og:title", content: "Contacto — Eqon Legal" },
      { property: "og:description", content: "Agenda tu diagnóstico legal gratuito." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Contacto,
});

const nextSteps = [
  {
    title: "Nos escribes",
    detail: "Cuéntanos qué trámite necesitas y, si los tienes, comparte los documentos clave.",
    icon: MessageCircle,
  },
  {
    title: "Agendamos el diagnóstico",
    detail: "Videollamada de 15 minutos, sin compromiso, por el canal que prefieras.",
    icon: Video,
  },
  {
    title: "Recibes una propuesta cerrada",
    detail: "Alcance, tiempos, honorarios y tasas oficiales por separado, por escrito.",
    icon: ClipboardCheck,
  },
];

const cardBase = "relative flex h-full flex-col overflow-hidden rounded-2xl border bg-card p-6";
const cardClass = `${cardBase} card-hover group hover:-translate-y-1 hover:border-primary/20 hover:shadow-lift`;

function Contacto() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-border/60">
        <div aria-hidden className="bg-mesh absolute inset-0" />
        <div aria-hidden className="bg-grid absolute inset-0 opacity-60" />
        <div className="relative mx-auto max-w-6xl px-5 pb-14 pt-14 md:pb-20 md:pt-20">
          <p className="text-[0.68rem] font-semibold uppercase tracking-[0.26em] text-primary-glow">
            Hablemos
          </p>
          <h1 className="mt-4 max-w-3xl text-[clamp(2.4rem,5vw,3.6rem)] font-semibold leading-[1.04] text-primary">
            Hablemos de tu caso
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            Diagnóstico inicial de 15 minutos por videollamada, sin compromiso. Elige el canal que
            te resulte más cómodo.
          </p>
          <div className="mt-7 flex flex-wrap gap-2.5 text-xs">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/10 bg-background/70 px-3 py-1.5 font-medium text-primary backdrop-blur">
              <ShieldCheck className="size-3.5 text-primary-glow" aria-hidden />
              Confidencialidad garantizada
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/10 bg-background/70 px-3 py-1.5 font-medium text-primary backdrop-blur">
              <ReceiptText className="size-3.5 text-primary-glow" aria-hidden />
              Factura electrónica SRI
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/10 bg-background/70 px-3 py-1.5 font-medium text-primary backdrop-blur">
              Ecuador – España
            </span>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-5 py-12 md:py-16">
        <div className="grid gap-5 md:grid-cols-3">
          <a
            href={whatsappLink("Hola Eqon Legal, quisiera una consulta.")}
            target="_blank"
            rel="noreferrer"
            className={cardClass}
          >
            <div className="flex items-center justify-between gap-3">
              <span className="grid size-11 place-items-center rounded-xl bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-600/15">
                <MessageCircle className="size-5" aria-hidden />
              </span>
              <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[0.62rem] font-semibold text-emerald-700 ring-1 ring-inset ring-emerald-600/15">
                Canal más rápido
              </span>
            </div>
            <p className="mt-6 text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
              WhatsApp
            </p>
            <p className="mt-1 font-display text-2xl text-primary">{contact.whatsappDisplay}</p>
            <span className="mt-auto flex items-center gap-1.5 pt-6 text-sm font-medium text-primary">
              Escribir ahora
              <ArrowUpRight
                className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden
              />
            </span>
          </a>

          <a href={`mailto:${contact.email}`} className={cardClass}>
            <span className="grid size-11 place-items-center rounded-xl bg-secondary text-primary ring-1 ring-inset ring-primary/5">
              <Mail className="size-5" aria-hidden />
            </span>
            <p className="mt-6 text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
              Correo
            </p>
            <p className="mt-1 break-all font-display text-2xl text-primary">{contact.email}</p>
            <span className="mt-auto flex items-center gap-1.5 pt-6 text-sm font-medium text-primary">
              Enviar correo
              <ArrowUpRight
                className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden
              />
            </span>
          </a>

          <div className={cardBase}>
            <span className="grid size-11 place-items-center rounded-xl bg-secondary text-primary ring-1 ring-inset ring-primary/5">
              <Phone className="size-5" aria-hidden />
            </span>
            <p className="mt-6 text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
              Teléfonos
            </p>
            <div className="mt-1 space-y-1">
              {contact.phones.map((phone) => (
                <a
                  key={phone}
                  href={`tel:${phone.replace(/\s/g, "")}`}
                  className="block font-display text-xl text-primary transition-colors hover:text-primary-glow"
                >
                  {phone}
                </a>
              ))}
            </div>
            <p className="mt-auto pt-6 text-xs text-muted-foreground">
              También atendemos desde el ecosistema EQON.
            </p>
          </div>
        </div>

        <div className="mt-20 grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <section aria-label="Primer contacto">
            <SectionHeading
              eyebrow="Primer contacto"
              title="Qué pasa después de escribirnos"
              description="Sin formularios interminables ni esperas: vamos directo a entender tu caso."
            />
            <ol className="mt-8 space-y-6">
              {nextSteps.map(({ title, detail, icon: Icon }, index) => (
                <li key={title} className="flex gap-4">
                  <span className="relative grid size-11 shrink-0 place-items-center rounded-full border bg-card text-primary shadow-sm">
                    <Icon className="size-5" aria-hidden />
                    <span className="absolute -right-1.5 -top-1.5 grid size-5 place-items-center rounded-full bg-primary text-[0.6rem] font-semibold text-primary-foreground">
                      {index + 1}
                    </span>
                  </span>
                  <div className="pt-1">
                    <h3 className="font-semibold text-primary">{title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <aside className="rounded-2xl border bg-surface p-6">
            <p className="flex items-center gap-2 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              <CalendarCheck className="size-4 text-primary-glow" aria-hidden />
              Explora antes de escribir
            </p>
            <ul className="mt-4 space-y-1">
              {areas.map((area) => (
                <li key={area.slug}>
                  <Link
                    to="/servicios/$area"
                    params={{ area: area.slug }}
                    className="group flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-card"
                  >
                    <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-card text-primary ring-1 ring-inset ring-primary/5">
                      <AreaIcon prefix={area.prefix} className="size-4" />
                    </span>
                    <span className="min-w-0 flex-1 text-sm font-medium leading-snug text-primary">
                      {area.name.split(",")[0]}
                    </span>
                    <ArrowRight
                      className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary"
                      aria-hidden
                    />
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-5 rounded-xl border bg-card p-4">
              <p className="text-sm font-medium text-primary">¿Ya sabes qué servicio necesitas?</p>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                El catálogo muestra honorarios, tasas oficiales, proceso y documentos de cada
                trámite.
              </p>
              <Link
                to="/servicios"
                className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-primary"
              >
                Abrir catálogo
                <ArrowRight className="size-4" aria-hidden />
              </Link>
            </div>
          </aside>
        </div>

        <div className="relative mt-20 overflow-hidden rounded-3xl bg-ink px-7 py-10 text-ink-foreground md:px-12">
          <div aria-hidden className="absolute inset-0 bg-brand-ink" />
          <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-[0.65rem] font-semibold uppercase tracking-[0.24em] text-white/50">
                Ecosistema EQON
              </p>
              <h2 className="mt-2 max-w-xl font-display text-2xl leading-snug">
                Firma electrónica y facturación tributaria para completar tu operación.
              </h2>
            </div>
            <a
              href={contact.parentSite}
              target="_blank"
              rel="noreferrer"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white/10 px-4 py-2.5 text-sm font-medium ring-1 ring-inset ring-white/15 transition-colors hover:bg-white/15"
            >
              Conocer EQON
              <ArrowUpRight className="size-4" aria-hidden />
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
