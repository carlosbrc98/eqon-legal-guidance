import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CreditCard,
  FileCheck2,
  FileSignature,
  Globe2,
  Lock,
  MessageCircle,
  ReceiptText,
  Scale,
  ShieldCheck,
} from "lucide-react";

import { AreaIcon } from "@/components/area-icon";
import { SectionHeading } from "@/components/section-heading";
import { ServiceCard } from "@/components/service-card";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { areas, findService, services, servicesByArea } from "@/data/catalog";
import { contact, whatsappLink } from "@/data/contact";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Eqon Legal — Abogados digitales en Ecuador" },
      {
        name: "description",
        content:
          "Marcas, empresas, contratos, protección de datos, visados Ecuador–España y divorcios. Honorarios cerrados y gestión 100% digital.",
      },
      { property: "og:title", content: "Eqon Legal" },
      {
        property: "og:description",
        content: "Asesoría jurídica 100% digital con honorarios cerrados.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const steps = [
  [
    "Diagnóstico inicial",
    "Videollamada de 15 minutos, sin compromiso, para definir la ruta exacta.",
  ],
  [
    "Propuesta cerrada",
    "Cotización con alcance, tiempos, honorarios y tasas oficiales por separado.",
  ],
  ["Expediente digital", "Documentos por enlace seguro y poderes listos para firma electrónica."],
  ["Reportes de hito", "Te avisamos en cada avance clave de tu trámite."],
  ["Entrega y cierre", "Título, escritura, visa o acta, con recomendaciones futuras."],
];

const stats = [
  { value: String(services.length), label: "servicios con honorarios publicados" },
  { value: String(areas.length), label: "áreas de práctica especializadas" },
  { value: "100%", label: "del proceso gestionado en digital" },
  { value: "SRI", label: "facturación electrónica autorizada" },
];

const faqs = [
  {
    question: "¿Los honorarios incluyen las tasas oficiales?",
    answer:
      "No. Los honorarios profesionales y las tasas oficiales van separados: las tasas de SENADI, notariales, consulares o de registro se pagan directamente a cada entidad y las mostramos de forma referencial en cada servicio.",
  },
  {
    question: "¿Cómo se paga el servicio?",
    answer:
      "50% al inicio y 50% contra comprobante de ingreso o borradores finales, según el alcance que acordemos en la propuesta cerrada.",
  },
  {
    question: "¿Necesito acudir a una oficina?",
    answer:
      "La mayor parte del proceso es digital: reuniones por videollamada, documentos por enlace seguro y firma electrónica. Cuando el trámite exige comparecencia notarial, coordinamos contigo la forma de firmar.",
  },
  {
    question: "¿Atienden a personas que viven fuera de Ecuador?",
    answer:
      "Sí. Gestionamos trámites de movilidad internacional Ecuador–España y procesos locales para clientes en el exterior, con seguimiento por canales digitales.",
  },
  {
    question: "¿El diagnóstico tiene algún costo?",
    answer:
      "El diagnóstico inicial es una videollamada de 15 minutos sin compromiso. Salimos de ella con una ruta clara y, si decides avanzar, con una propuesta cerrada por escrito.",
  },
  {
    question: "¿Emiten factura electrónica?",
    answer:
      "Sí. Emitimos factura electrónica autorizada por el SRI, deducible para empresas y personas naturales.",
  },
];

const highlights = [
  {
    title: "Firma electrónica",
    detail: "Poderes y contratos listos para suscribir en línea.",
    icon: FileSignature,
  },
  {
    title: "Facturación electrónica",
    detail: "Comprobantes válidos y deducibles ante el SRI.",
    icon: ReceiptText,
  },
  {
    title: "Asesoría legal",
    detail: "Criterio jurídico aplicado a tu operación digital.",
    icon: Scale,
  },
];

function Index() {
  const heroService = findService("pi-02");
  const heroSteps = (heroService?.steps ?? []).slice(0, 4);
  const featured = ["pi-02", "co-01", "mv-01"].flatMap((slug) => {
    const service = findService(slug);
    const area = service ? areas.find((item) => item.prefix === service.area) : undefined;
    return service && area ? [{ service, area }] : [];
  });

  return (
    <>
      <section className="relative overflow-hidden border-b border-border/60">
        <div aria-hidden className="bg-mesh absolute inset-0" />
        <div aria-hidden className="bg-grid absolute inset-0 opacity-70" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 pb-20 pt-16 lg:grid-cols-[1.04fr_0.96fr] lg:pb-28 lg:pt-24">
          <div>
            <p className="animate-fade-up inline-flex items-center gap-2.5 rounded-full border border-primary/10 bg-background/70 py-1.5 pl-2.5 pr-4 text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-primary backdrop-blur">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary-glow opacity-70" />
                <span className="relative inline-flex size-2 rounded-full bg-primary-glow" />
              </span>
              LegalTech · Ecuador – España
            </p>
            <h1 className="animate-fade-up mt-6 max-w-2xl text-[clamp(2.7rem,6vw,4.5rem)] font-semibold leading-[1.02] text-primary [animation-delay:80ms]">
              Derecho sin fricciones, <span className="text-brand italic">sin burocracia.</span>
            </h1>
            <p className="animate-fade-up mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground [animation-delay:160ms]">
              Protegemos tu marca, constituimos tu empresa, blindamos tus contratos y gestionamos tu
              visado. Todo en línea, con firma electrónica y honorarios cerrados.
            </p>
            <div className="animate-fade-up mt-9 flex flex-wrap items-center gap-3 [animation-delay:240ms]">
              <Button asChild size="lg" className="h-12 rounded-full px-6 text-base shadow-soft">
                <a
                  href={whatsappLink("Hola Eqon Legal, quisiera un diagnóstico.")}
                  target="_blank"
                  rel="noreferrer"
                >
                  <MessageCircle aria-hidden />
                  Diagnóstico gratis por WhatsApp
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-12 rounded-full border-primary/15 bg-background/60 px-6 text-base"
              >
                <Link to="/servicios">
                  Ver servicios y tarifas
                  <ArrowRight aria-hidden />
                </Link>
              </Button>
            </div>
            <ul className="animate-fade-up mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm text-muted-foreground [animation-delay:320ms]">
              <li className="inline-flex items-center gap-2">
                <ShieldCheck className="size-4 text-primary-glow" aria-hidden />
                Secreto profesional
              </li>
              <li className="inline-flex items-center gap-2">
                <FileCheck2 className="size-4 text-primary-glow" aria-hidden />
                Factura SRI
              </li>
              <li className="inline-flex items-center gap-2">
                <Globe2 className="size-4 text-primary-glow" aria-hidden />
                Ecuador – España
              </li>
            </ul>
          </div>

          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div
              aria-hidden
              className="absolute -inset-6 rounded-[2.75rem] bg-gradient-to-br from-primary-glow/25 via-accent/10 to-transparent blur-2xl"
            />
            <div className="relative rounded-[1.85rem] border border-border/70 bg-card/80 p-2 shadow-glow backdrop-blur">
              <div className="rounded-[1.4rem] border border-border/60 bg-card p-6">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                    Expediente digital
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[0.62rem] font-semibold text-emerald-700 ring-1 ring-inset ring-emerald-600/15">
                    <span className="size-1.5 rounded-full bg-emerald-500" aria-hidden />
                    En curso
                  </span>
                </div>
                <p className="mt-5 font-display text-xl leading-snug text-primary">
                  {heroService?.title ?? "Registro de Marca"}
                </p>
                <p className="mt-1 text-[0.68rem] uppercase tracking-[0.18em] text-muted-foreground">
                  SENADI · {heroService?.code ?? "PI-02"}
                </p>
                <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-secondary">
                  <div className="h-full w-3/4 rounded-full bg-brand" />
                </div>
                <ul className="mt-6 space-y-3">
                  {heroSteps.map((step, index) => {
                    const done = index < heroSteps.length - 1;
                    return (
                      <li key={step.title} className="flex items-start gap-3 text-sm">
                        <span
                          className={
                            done
                              ? "mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground"
                              : "mt-0.5 grid size-5 shrink-0 place-items-center rounded-full border border-primary-glow/40 bg-primary-glow/10"
                          }
                        >
                          {done ? (
                            <Check className="size-3" aria-hidden />
                          ) : (
                            <span
                              className="size-1.5 animate-pulse rounded-full bg-primary-glow"
                              aria-hidden
                            />
                          )}
                        </span>
                        <span
                          className={done ? "text-muted-foreground" : "font-medium text-primary"}
                        >
                          {step.title}
                        </span>
                      </li>
                    );
                  })}
                </ul>
                <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-border/70 pt-5">
                  <div>
                    <dt className="text-[0.6rem] uppercase tracking-[0.16em] text-muted-foreground">
                      Honorarios
                    </dt>
                    <dd className="mt-1 font-display text-base text-primary">
                      {heroService?.fees ?? "—"}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[0.6rem] uppercase tracking-[0.16em] text-muted-foreground">
                      Tasa oficial
                    </dt>
                    <dd className="mt-1 text-xs leading-snug text-foreground">
                      {heroService?.officialFee ?? "—"}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
            <div className="animate-float-slow absolute -bottom-6 -left-3 hidden rounded-2xl border bg-card/95 px-4 py-3 shadow-soft backdrop-blur sm:flex sm:items-center sm:gap-3">
              <span className="grid size-9 place-items-center rounded-xl bg-secondary text-primary">
                <Lock className="size-4" aria-hidden />
              </span>
              <div>
                <p className="text-xs font-semibold text-primary">Confidencialidad</p>
                <p className="text-[0.68rem] text-muted-foreground">
                  Protegida por secreto profesional
                </p>
              </div>
            </div>
            <div className="absolute -right-2 -top-5 hidden rounded-full border bg-card/95 px-4 py-2 text-xs font-medium text-primary shadow-soft backdrop-blur sm:inline-flex">
              Documentos por enlace seguro
            </div>
          </div>
        </div>
      </section>

      <section className="border-b bg-surface">
        <dl className="mx-auto grid max-w-6xl grid-cols-2 divide-x divide-border px-5 md:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="px-4 py-7 first:pl-0 md:px-7 md:py-8">
              <dt className="sr-only">{stat.label}</dt>
              <dd>
                <span className="font-display text-3xl font-semibold text-primary md:text-4xl">
                  {stat.value}
                </span>
                <span className="mt-1 block text-xs leading-snug text-muted-foreground">
                  {stat.label}
                </span>
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="areas" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-20 md:py-24">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Áreas de práctica"
            title="Criterio jurídico para cada etapa de tu negocio"
            description="Cinco frentes de trabajo con procesos, documentos y tarifas definidos desde el primer día."
          />
          <Link
            to="/servicios"
            className="group inline-flex shrink-0 items-center gap-2 text-sm font-medium text-primary"
          >
            Ver catálogo y tarifas
            <ArrowRight
              className="size-4 transition-transform group-hover:translate-x-1"
              aria-hidden
            />
          </Link>
        </div>
        <div className="reveal mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {areas.map((area) => (
            <Link
              key={area.slug}
              to="/servicios/$area"
              params={{ area: area.slug }}
              className="card-hover group relative flex h-full flex-col rounded-2xl border bg-card p-7 hover:-translate-y-1 hover:border-primary/20 hover:shadow-lift"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="grid size-11 place-items-center rounded-xl bg-secondary text-primary ring-1 ring-inset ring-primary/5 transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                  <AreaIcon prefix={area.prefix} />
                </span>
                <span className="text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-primary-glow">
                  {area.authority}
                </span>
              </div>
              <h3 className="mt-6 font-display text-[1.35rem] leading-snug text-primary">
                {area.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {area.description}
              </p>
              <div className="mt-auto flex items-center justify-between pt-6 text-sm font-medium text-primary">
                <span>{servicesByArea(area.prefix).length} servicios</span>
                <span className="inline-flex items-center gap-1">
                  Ver área
                  <ArrowRight
                    className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden
                  />
                </span>
              </div>
            </Link>
          ))}
          <a
            href={whatsappLink("Hola Eqon Legal, tengo un caso que no aparece en el catálogo.")}
            target="_blank"
            rel="noreferrer"
            className="card-hover group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl bg-ink p-7 text-ink-foreground hover:-translate-y-1 hover:shadow-lift"
          >
            <div aria-hidden className="absolute inset-0 bg-brand-ink" />
            <div className="relative flex items-center justify-between gap-3">
              <span className="text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-white/50">
                ¿Otro caso?
              </span>
              <ArrowUpRight
                className="size-4 text-white/60 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white"
                aria-hidden
              />
            </div>
            <div className="relative mt-10">
              <h3 className="font-display text-2xl leading-snug">Cuéntanos qué necesitas</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/65">
                Evaluamos tu situación en el diagnóstico inicial de 15 minutos.
              </p>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium">
                Escribir por WhatsApp
                <ArrowRight
                  className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden
                />
              </span>
            </div>
          </a>
        </div>
      </section>

      <section className="border-y bg-surface">
        <div className="mx-auto max-w-6xl px-5 py-20 md:py-24">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              eyebrow="Servicios destacados"
              title="Empieza por lo que más resuelve"
              description="Honorarios y tasas oficiales publicados. La propuesta final se ajusta al alcance de tu caso."
            />
            <Link
              to="/servicios"
              className="group inline-flex shrink-0 items-center gap-2 text-sm font-medium text-primary"
            >
              Explorar los {services.length} servicios
              <ArrowRight
                className="size-4 transition-transform group-hover:translate-x-1"
                aria-hidden
              />
            </Link>
          </div>
          <div className="reveal mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {featured.map(({ service, area }) => (
              <ServiceCard key={service.code} service={service} areaSlug={area.slug} />
            ))}
          </div>
        </div>
      </section>

      <section id="proceso" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-20 md:py-24">
        <div className="grid gap-14 lg:grid-cols-[0.92fr_1.08fr]">
          <div>
            <SectionHeading
              eyebrow="Método EQON"
              title="Un proceso claro, de principio a fin"
              description="Sin sorpresas: sabes qué haremos, cuándo y cuánto cuesta antes de empezar."
            />
            <div className="mt-8 rounded-2xl border bg-card p-6 shadow-soft">
              <div className="flex items-start gap-3">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-secondary text-primary">
                  <CreditCard className="size-5" aria-hidden />
                </span>
                <div>
                  <p className="font-medium text-primary">Pago 50% al inicio y 50% contra avance</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    El segundo pago se activa con el comprobante de ingreso o los borradores
                    finales, según el trámite.
                  </p>
                </div>
              </div>
              <p className="mt-5 flex items-center gap-2 border-t border-border/70 pt-4 text-xs text-muted-foreground">
                <Lock className="size-3.5 text-primary-glow" aria-hidden />
                Confidencialidad protegida por secreto profesional.
              </p>
            </div>
          </div>
          <ol className="relative space-y-9">
            <span aria-hidden className="absolute bottom-3 left-[1.125rem] top-3 w-px bg-border" />
            {steps.map(([title, detail], index) => (
              <li key={title} className="relative flex gap-5">
                <span className="relative z-10 grid size-9 shrink-0 place-items-center rounded-full border bg-background font-display text-sm font-semibold text-primary shadow-sm">
                  {index + 1}
                </span>
                <div className="pt-1">
                  <h3 className="text-lg font-semibold leading-snug text-primary">{title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-4">
        <div className="relative overflow-hidden rounded-3xl bg-ink px-7 py-12 text-ink-foreground md:px-14 md:py-16">
          <div aria-hidden className="absolute inset-0 bg-brand-ink" />
          <div aria-hidden className="absolute inset-0 bg-grid opacity-20 mix-blend-screen" />
          <div className="relative grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
            <div>
              <p className="text-[0.65rem] font-semibold uppercase tracking-[0.26em] text-white/50">
                Parte del ecosistema EQON
              </p>
              <h2 className="mt-4 max-w-xl text-3xl font-semibold leading-tight md:text-[2.5rem]">
                Firma electrónica, facturación y asesoría legal, en un mismo lugar.
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/65">
                Eqon Legal comparte la infraestructura digital de EQON para que tu operación
                jurídica y tributaria avance sin salir de la nube.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Button
                  asChild
                  className="rounded-full bg-background px-5 text-primary hover:bg-background/90"
                >
                  <Link to="/contacto">Hablar con nosotros</Link>
                </Button>
                <a
                  href={contact.parentSite}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-white/80 ring-1 ring-inset ring-white/15 transition-colors hover:bg-white/10 hover:text-white"
                >
                  Visitar eqon.app
                  <ArrowUpRight className="size-4" aria-hidden />
                </a>
              </div>
            </div>
            <ul className="space-y-3">
              {highlights.map(({ title, detail, icon: Icon }) => (
                <li
                  key={title}
                  className="flex items-start gap-3 rounded-2xl bg-white/[0.06] p-4 ring-1 ring-inset ring-white/10 backdrop-blur"
                >
                  <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-white/10 text-white">
                    <Icon className="size-4" aria-hidden />
                  </span>
                  <div>
                    <p className="text-sm font-medium text-white">{title}</p>
                    <p className="mt-0.5 text-xs leading-relaxed text-white/55">{detail}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="faq" className="mx-auto max-w-4xl scroll-mt-24 px-5 py-20 md:py-24">
        <SectionHeading
          align="center"
          eyebrow="Preguntas frecuentes"
          title="Lo que suelen preguntarnos antes de empezar"
          description="Si tu duda no está aquí, el diagnóstico inicial de 15 minutos es el mejor punto de partida."
        />
        <Accordion
          type="single"
          collapsible
          className="mt-10 rounded-2xl border bg-card px-6 shadow-soft"
        >
          {faqs.map((faq, index) => (
            <AccordionItem
              key={faq.question}
              value={`faq-${index}`}
              className={index === faqs.length - 1 ? "border-b-0" : undefined}
            >
              <AccordionTrigger className="py-5 text-left text-base font-medium text-primary hover:no-underline">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="pb-5 pr-8 text-sm leading-relaxed text-muted-foreground">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
        <div className="mt-10 flex flex-col items-center justify-between gap-4 rounded-2xl bg-secondary/70 px-6 py-5 sm:flex-row">
          <p className="text-sm text-muted-foreground">
            ¿Prefieres contarnos tu caso directamente?
          </p>
          <Button
            asChild
            variant="outline"
            className="rounded-full border-primary/15 bg-background"
          >
            <Link to="/contacto">
              Ir a contacto
              <ArrowRight aria-hidden />
            </Link>
          </Button>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5">
        <div className="relative overflow-hidden rounded-3xl border bg-card px-7 py-14 text-center shadow-soft md:px-14">
          <div aria-hidden className="bg-mesh absolute inset-0 opacity-80" />
          <div className="relative">
            <p className="text-[0.65rem] font-semibold uppercase tracking-[0.26em] text-primary-glow">
              Diagnóstico sin costo
            </p>
            <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-semibold text-primary md:text-[2.6rem] md:leading-tight">
              Tu caso merece una ruta clara desde el primer día.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
              Agenda 15 minutos por videollamada: definimos el trámite, los documentos y los
              honorarios antes de cualquier compromiso.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Button asChild size="lg" className="h-12 rounded-full px-6 text-base shadow-soft">
                <a
                  href={whatsappLink("Hola Eqon Legal, quisiera agendar un diagnóstico.")}
                  target="_blank"
                  rel="noreferrer"
                >
                  <MessageCircle aria-hidden />
                  Agendar por WhatsApp
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-12 rounded-full border-primary/15 bg-background/70 px-6 text-base"
              >
                <Link to="/contacto">Ver canales de contacto</Link>
              </Button>
            </div>
            <p className="mt-5 text-xs text-muted-foreground">
              15 minutos · Sin compromiso · Confidencialidad garantizada
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
