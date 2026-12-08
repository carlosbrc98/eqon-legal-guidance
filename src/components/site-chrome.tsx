import { Link } from "@tanstack/react-router";
import { ArrowUpRight, ChevronDown, Mail, Menu, MessageCircle, Phone } from "lucide-react";

import { AreaIcon } from "@/components/area-icon";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { areas } from "@/data/catalog";
import { contact, whatsappLink } from "@/data/contact";

const navLink =
  "rounded-full px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary/70 hover:text-primary";
const navLinkActive = "rounded-full px-3 py-2 text-sm font-medium text-primary bg-secondary/80";

export function Logo() {
  return (
    <Link to="/" className="group flex items-center gap-2.5" aria-label="Eqon Legal, inicio">
      <img
        src="/logo.png"
        alt=""
        width={320}
        height={265}
        className="h-9 w-auto transition-transform duration-300 group-hover:scale-105"
      />
      <span className="flex flex-col leading-none">
        <span className="font-display text-xl font-semibold tracking-tight text-primary">eqon</span>
        <span className="mt-0.5 text-[0.6rem] font-semibold uppercase tracking-[0.32em] text-muted-foreground transition-colors group-hover:text-primary-glow">
          legal
        </span>
      </span>
    </Link>
  );
}

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/65">
      <div className="mx-auto flex h-[4.5rem] max-w-6xl items-center justify-between gap-3 px-5">
        <Logo />
        <nav className="hidden items-center gap-1 md:flex" aria-label="Navegación principal">
          <div className="group relative">
            <Link
              to="/servicios"
              className={`${navLink} inline-flex items-center gap-1`}
              activeProps={{ className: navLinkActive }}
            >
              Servicios
              <ChevronDown
                className="size-3.5 transition-transform duration-200 group-hover:rotate-180"
                aria-hidden
              />
            </Link>
            <div className="invisible absolute left-0 top-full w-[23rem] pt-3 opacity-0 transition duration-200 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
              <div className="overflow-hidden rounded-2xl border bg-popover p-2 shadow-lift">
                <p className="px-3 pb-2 pt-1 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                  Áreas de práctica
                </p>
                {areas.map((area) => (
                  <Link
                    key={area.slug}
                    to="/servicios/$area"
                    params={{ area: area.slug }}
                    className="flex items-start gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-secondary"
                  >
                    <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-lg bg-secondary text-primary">
                      <AreaIcon prefix={area.prefix} className="size-4" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm font-medium text-primary">{area.name}</span>
                      <span className="block text-xs text-muted-foreground">{area.authority}</span>
                    </span>
                  </Link>
                ))}
                <Link
                  to="/servicios"
                  className="mt-1 flex items-center justify-between rounded-xl bg-secondary/60 px-3 py-2.5 text-sm font-medium text-primary transition-colors hover:bg-secondary"
                >
                  Ver catálogo completo
                  <ArrowUpRight className="size-4" aria-hidden />
                </Link>
              </div>
            </div>
          </div>
          <Link to="/" hash="proceso" className={navLink}>
            Cómo trabajamos
          </Link>
          <Link to="/contacto" className={navLink} activeProps={{ className: navLinkActive }}>
            Contacto
          </Link>
          <Button asChild className="ml-3 rounded-full px-5 shadow-soft">
            <a
              href={whatsappLink("Hola Eqon Legal, quisiera una consulta.")}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle aria-hidden />
              Diagnóstico gratis
            </a>
          </Button>
        </nav>

        <Sheet>
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              aria-label="Abrir menú de navegación"
            >
              <Menu className="size-5" aria-hidden />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="flex w-[19.5rem] flex-col gap-0 p-0">
            <SheetHeader className="border-b px-5 py-5 text-left">
              <SheetTitle className="flex items-center gap-2 font-display text-lg text-primary">
                <img src="/logo.png" alt="" width={320} height={265} className="h-7 w-auto" />
                <span>
                  eqon <span className="text-brand italic">legal</span>
                </span>
              </SheetTitle>
              <SheetDescription className="text-xs">
                Asesoría legal digital · Ecuador
              </SheetDescription>
            </SheetHeader>
            <nav
              className="flex-1 space-y-0.5 overflow-y-auto px-3 py-4"
              aria-label="Navegación móvil"
            >
              <SheetClose asChild>
                <Link
                  to="/servicios"
                  className="flex items-center justify-between rounded-xl px-3 py-3 text-sm font-medium text-primary transition-colors hover:bg-secondary"
                >
                  Catálogo de servicios
                  <ArrowUpRight className="size-4 text-muted-foreground" aria-hidden />
                </Link>
              </SheetClose>
              <p className="px-3 pb-1 pt-4 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                Áreas de práctica
              </p>
              {areas.map((area) => (
                <SheetClose asChild key={area.slug}>
                  <Link
                    to="/servicios/$area"
                    params={{ area: area.slug }}
                    className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-foreground transition-colors hover:bg-secondary"
                  >
                    <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-secondary text-primary">
                      <AreaIcon prefix={area.prefix} className="size-4" />
                    </span>
                    <span className="min-w-0 flex-1">{area.name}</span>
                  </Link>
                </SheetClose>
              ))}
              <p className="px-3 pb-1 pt-4 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                Más
              </p>
              <SheetClose asChild>
                <Link
                  to="/"
                  hash="proceso"
                  className="block rounded-xl px-3 py-2.5 text-sm text-foreground transition-colors hover:bg-secondary"
                >
                  Cómo trabajamos
                </Link>
              </SheetClose>
              <SheetClose asChild>
                <Link
                  to="/contacto"
                  className="block rounded-xl px-3 py-2.5 text-sm text-foreground transition-colors hover:bg-secondary"
                >
                  Contacto
                </Link>
              </SheetClose>
            </nav>
            <div className="space-y-3 border-t p-4">
              <Button asChild className="w-full rounded-full">
                <a
                  href={whatsappLink("Hola Eqon Legal, quisiera una consulta.")}
                  target="_blank"
                  rel="noreferrer"
                >
                  <MessageCircle aria-hidden />
                  Escribir por WhatsApp
                </a>
              </Button>
              <a
                href={`mailto:${contact.email}`}
                className="flex items-center justify-center gap-2 text-xs text-muted-foreground"
              >
                <Mail className="size-3.5" aria-hidden />
                {contact.email}
              </a>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}

const footerHeading = "text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-white/45";

export function SiteFooter() {
  return (
    <footer className="mt-20 bg-ink text-ink-foreground">
      <div className="relative overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-brand-ink" />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-grid opacity-20 mix-blend-screen"
        />
        <div className="relative mx-auto max-w-6xl px-5 py-16">
          <div className="grid gap-12 md:grid-cols-[1.5fr_1fr_1fr_1.2fr]">
            <div>
              <Link
                to="/"
                aria-label="Eqon Legal, inicio"
                className="inline-flex rounded-2xl bg-white p-3 shadow-soft transition-transform duration-300 hover:-translate-y-0.5"
              >
                <img
                  src="/logo_title.png"
                  alt=""
                  width={600}
                  height={430}
                  loading="lazy"
                  decoding="async"
                  className="h-24 w-auto"
                />
              </Link>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/65">
                La línea legal del ecosistema{" "}
                <a
                  href={contact.parentSite}
                  className="underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-white"
                  target="_blank"
                  rel="noreferrer"
                >
                  EQON
                </a>
                . Asesoría jurídica 100% digital en Ecuador y movilidad internacional.
              </p>
              <a
                href={whatsappLink("Hola Eqon Legal, quisiera una consulta.")}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-medium ring-1 ring-inset ring-white/15 transition-colors hover:bg-white/15"
              >
                <MessageCircle className="size-4" aria-hidden />
                Hablar por WhatsApp
              </a>
            </div>
            <div>
              <p className={footerHeading}>Áreas</p>
              <ul className="mt-4 space-y-2.5 text-sm">
                {areas.map((area) => (
                  <li key={area.slug}>
                    <Link
                      to="/servicios/$area"
                      params={{ area: area.slug }}
                      className="text-white/70 transition-colors hover:text-white"
                    >
                      {area.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className={footerHeading}>Navegación</p>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <Link
                    to="/servicios"
                    className="text-white/70 transition-colors hover:text-white"
                  >
                    Catálogo y tarifas
                  </Link>
                </li>
                <li>
                  <Link
                    to="/"
                    hash="proceso"
                    className="text-white/70 transition-colors hover:text-white"
                  >
                    Cómo trabajamos
                  </Link>
                </li>
                <li>
                  <Link
                    to="/"
                    hash="faq"
                    className="text-white/70 transition-colors hover:text-white"
                  >
                    Preguntas frecuentes
                  </Link>
                </li>
                <li>
                  <Link to="/contacto" className="text-white/70 transition-colors hover:text-white">
                    Contacto
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <p className={footerHeading}>Contacto</p>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <a
                    href={whatsappLink("Hola Eqon Legal, quisiera una consulta.")}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 text-white/70 transition-colors hover:text-white"
                  >
                    <MessageCircle className="size-4 shrink-0" aria-hidden />
                    {contact.whatsappDisplay}
                  </a>
                </li>
                {contact.phones.map((phone) => (
                  <li key={phone}>
                    <a
                      href={`tel:${phone.replace(/\s/g, "")}`}
                      className="flex items-center gap-2 text-white/70 transition-colors hover:text-white"
                    >
                      <Phone className="size-4 shrink-0" aria-hidden />
                      {phone}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href={`mailto:${contact.email}`}
                    className="flex items-center gap-2 text-white/70 transition-colors hover:text-white"
                  >
                    <Mail className="size-4 shrink-0" aria-hidden />
                    {contact.email}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="relative border-t border-white/10">
          <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 pb-24 pt-5 text-xs text-white/45 md:flex-row md:items-center md:justify-between md:pb-5">
            <p>
              © {new Date().getFullYear()} Eqon Legal · Facturación electrónica autorizada por el
              SRI
            </p>
            <p className="max-w-xl md:text-right">
              La información de este sitio es referencial y no constituye asesoría legal
              personalizada.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

export function WhatsAppFab() {
  return (
    <a
      href={whatsappLink("Hola Eqon Legal, quisiera una consulta.")}
      target="_blank"
      rel="noreferrer"
      aria-label="Escribir a Eqon Legal por WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-emerald-600 px-4 py-3 text-sm font-semibold text-white shadow-lift transition-transform hover:scale-[1.03] md:hidden"
    >
      <MessageCircle className="size-5" aria-hidden />
      WhatsApp
    </a>
  );
}
