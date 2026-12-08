import { Link } from "@tanstack/react-router";
import { contact, whatsappLink } from "@/data/contact";
import { areas } from "@/data/catalog";

export function Logo() {
  return (
    <Link to="/" className="flex items-baseline gap-1.5" aria-label="Eqon Legal, inicio">
      <span className="font-display text-2xl font-semibold text-primary">eqon</span>
      <span className="text-brand font-display text-2xl italic">legal</span>
    </Link>
  );
}

export function SiteHeader() {
  const link = "text-sm font-medium text-muted-foreground transition-colors hover:text-primary";
  return (
    <header className="sticky top-0 z-30 border-b bg-background/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5">
        <Logo />
        <nav className="flex items-center gap-5">
          <Link to="/servicios" className={link} activeProps={{ className: "text-primary" }}>
            Servicios
          </Link>
          <Link to="/contacto" className={link} activeProps={{ className: "text-primary" }}>
            Contacto
          </Link>
          <a
            href={whatsappLink("Hola Eqon Legal, quisiera una consulta.")}
            target="_blank"
            rel="noreferrer"
            className="hidden rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground sm:inline-block"
          >
            Agendar diagnóstico
          </a>
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-24 bg-ink text-ink-foreground">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-3">
        <div>
          <p className="font-display text-2xl">
            eqon <span className="italic opacity-80">legal</span>
          </p>
          <p className="mt-3 text-sm opacity-70">
            La línea legal del ecosistema{" "}
            <a href={contact.parentSite} className="underline" target="_blank" rel="noreferrer">
              EQON
            </a>
            . Asesoría jurídica 100% digital en Ecuador y movilidad internacional.
          </p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest opacity-60">Áreas</p>
          <ul className="mt-3 space-y-2 text-sm">
            {areas.map((a) => (
              <li key={a.slug}>
                <Link to="/servicios/$area" params={{ area: a.slug }} className="opacity-80 hover:opacity-100">
                  {a.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="text-sm">
          <p className="text-xs font-semibold uppercase tracking-widest opacity-60">Contacto</p>
          <ul className="mt-3 space-y-2 opacity-80">
            <li>WhatsApp {contact.whatsappDisplay}</li>
            {contact.phones.map((p) => (
              <li key={p}>Tel. {p}</li>
            ))}
            <li>{contact.email}</li>
          </ul>
        </div>
      </div>
      <p className="border-t border-ink-foreground/10 py-5 text-center text-xs opacity-50">
        © {new Date().getFullYear()} Eqon Legal · Facturación electrónica autorizada por el SRI
      </p>
    </footer>
  );
}
