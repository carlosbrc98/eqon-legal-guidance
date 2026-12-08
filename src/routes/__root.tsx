import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { SiteFooter, SiteHeader, WhatsAppFab } from "../components/site-chrome";

function NotFoundComponent() {
  return (
    <div className="relative flex min-h-[70vh] items-center justify-center overflow-hidden px-5 py-24">
      <div aria-hidden className="bg-mesh absolute inset-0" />
      <div className="relative max-w-md text-center">
        <img
          src="/logo.png"
          alt="Eqon Legal"
          width={320}
          height={265}
          className="mx-auto mb-6 h-14 w-auto"
        />
        <p className="text-brand font-display text-7xl font-semibold">404</p>
        <h1 className="mt-4 text-2xl font-semibold text-primary">Página no encontrada</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          La página que buscas no existe o cambió de dirección.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-2">
          <Link
            to="/"
            className="inline-flex h-10 items-center justify-center rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground shadow-soft transition-colors hover:bg-primary/90"
          >
            Volver al inicio
          </Link>
          <Link
            to="/servicios"
            className="inline-flex h-10 items-center justify-center rounded-full border border-primary/15 bg-background px-5 text-sm font-medium text-primary transition-colors hover:bg-secondary"
          >
            Ver servicios
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="relative flex min-h-[70vh] items-center justify-center overflow-hidden px-5 py-24">
      <div aria-hidden className="bg-mesh absolute inset-0" />
      <div className="relative max-w-md text-center">
        <img
          src="/logo.png"
          alt="Eqon Legal"
          width={320}
          height={265}
          className="mx-auto mb-6 h-14 w-auto"
        />
        <p className="text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-primary-glow">
          Error inesperado
        </p>
        <h1 className="mt-3 text-2xl font-semibold text-primary">Esta página no cargó</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Algo falló de nuestro lado. Puedes intentar de nuevo o volver al inicio.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex h-10 items-center justify-center rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground shadow-soft transition-colors hover:bg-primary/90"
          >
            Intentar de nuevo
          </button>
          <a
            href="/"
            className="inline-flex h-10 items-center justify-center rounded-full border border-primary/15 bg-background px-5 text-sm font-medium text-primary transition-colors hover:bg-secondary"
          >
            Ir al inicio
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    // Replace these placeholders with the app's name and description when first building the app.
    // Each content route, / included, must still set its own head(). Never add og:image or
    // twitter:image here: every page without its own would inherit the root's preview image.
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "theme-color", content: "#0c1424" },
      { title: "Eqon Legal — Servicios legales digitales en Ecuador" },
      {
        name: "description",
        content:
          "Propiedad intelectual, empresas, contratos, protección de datos, visados Ecuador–España y familia. Gestión 100% digital con honorarios cerrados.",
      },
      { name: "author", content: "Eqon Legal" },
      { property: "og:title", content: "Eqon Legal" },
      {
        property: "og:description",
        content:
          "Propiedad intelectual, empresas, contratos, protección de datos, visados Ecuador–España y familia. Gestión 100% digital con honorarios cerrados.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400..700;1,9..144,400..700&family=Inter:wght@400;500;600&display=swap",
      },
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="es">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <a
        href="#contenido"
        className="sr-only rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50"
      >
        Saltar al contenido
      </a>
      <SiteHeader />
      <main id="contenido">
        <Outlet />
      </main>
      <SiteFooter />
      <WhatsAppFab />
    </QueryClientProvider>
  );
}
