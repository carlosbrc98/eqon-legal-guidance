# Eqon Legal

Sitio de **Eqon Legal**, la línea legal del ecosistema [EQON EC](https://eqon.app/) (firma
electrónica y facturación electrónica en Ecuador). Presenta un catálogo de servicios jurídicos
para Ecuador y España —propiedad intelectual, corporativo, derecho digital, movilidad y visados,
familia— con honorarios, tasas oficiales, proceso y documentos, y convierte visitas en
conversaciones de WhatsApp.

## Stack

- **Framework**: TanStack Start + TanStack Router (rutas basadas en archivos), React 19, Vite 8.
- **Estilos**: Tailwind CSS v4 con tokens de diseño en `src/styles.css` y primitivas
  [shadcn/ui](https://ui.shadcn.com) (estilo _new-york_, iconos `lucide-react`).
- **Calidad**: TypeScript estricto, ESLint + Prettier, Vitest + Testing Library (jsdom).

## Requisitos

- Node.js LTS.
- [Bun](https://bun.sh) (recomendado: el lockfile del repo es `bun.lock`) o npm como alternativa.

## Puesta en marcha

```sh
git clone https://github.com/carterror/eqon-legal-guidance.git
cd eqon-legal-guidance
bun install      # o: npm install
bun run dev      # o: npm run dev
```

Abre la URL que imprime Vite. Si usas npm, no commitees el `package-lock.json`: el lockfile del
repositorio es `bun.lock`.

## Scripts

| Comando               | Descripción                                     |
| --------------------- | ----------------------------------------------- |
| `dev`                 | Servidor de desarrollo con HMR.                 |
| `build`               | Build de producción (Nitro, preset Cloudflare). |
| `build:dev`           | Build en modo development.                      |
| `preview`             | Vista previa del build.                         |
| `lint`                | ESLint sobre el proyecto.                       |
| `format`              | Formatea con Prettier.                          |
| `test` / `test:watch` | Pruebas con Vitest.                             |

## Estructura

```text
public/
  logo.png             # símbolo EQON (header, 404 y menú móvil)
  logo_title.png       # lockup Eqon Legal (footer)
  favicon.svg
src/
  routes/              # una ruta por archivo (TanStack Router)
    __root.tsx         # shell: header, footer, 404 y error
    index.tsx          # inicio
    servicios.index.tsx
    servicios.$area.index.tsx
    servicios.$area.$codigo.tsx
    contacto.tsx
  data/
    catalog.ts         # fuente única de verdad del catálogo
    contact.ts         # datos de contacto y whatsappLink()
  components/
    site-chrome.tsx    # Logo, SiteHeader, SiteFooter y WhatsAppFab
    area-icon.tsx
    section-heading.tsx
    service-card.tsx
    ui/                # primitivas shadcn/ui
  lib/utils.ts         # cn() y utilidades
  styles.css           # tokens de diseño Tailwind v4
  test/                # setup y pruebas
```

## Catálogo y contenido

- Todo precio, alcance, paso y documento vive en `src/data/catalog.ts`: `areas`, `services` y los
  helpers `servicesByArea`, `findArea` y `findService`. No dupliques datos en los componentes.
- Los datos de contacto están en `src/data/contact.ts`. Usa `contact` y `whatsappLink()` en lugar de
  escribir números, correos o enlaces de WhatsApp a mano.
- Honorarios y tasas oficiales van siempre separados, en USD, con el alcance indicado.
- No inventes tarifas, plazos ni normativa: si falta un dato, pregúntalo o verifícalo con una
  fuente y cítala.

## Rutas

| URL                        | Archivo                                  |
| -------------------------- | ---------------------------------------- |
| `/`                        | `src/routes/index.tsx`                   |
| `/servicios`               | `src/routes/servicios.index.tsx`         |
| `/servicios/$area`         | `src/routes/servicios.$area.index.tsx`   |
| `/servicios/$area/$codigo` | `src/routes/servicios.$area.$codigo.tsx` |
| `/contacto`                | `src/routes/contacto.tsx`                |

Cada ruta de contenido define su propio `head()` con `title`, `description`, `og:title`,
`og:description`, `og:type` y `twitter:card`. No añadas `og:image` en `__root.tsx`.

## Convenciones

- Todo el texto visible va en español (neutro, profesional, Ecuador); nombres de archivos,
  variables y tipos, en inglés.
- Reutiliza las primitivas de `src/components/ui/` y los tokens del tema (`bg-primary`,
  `text-primary-glow`, `font-display`, `shadow-soft`, …). Evita CSS ad-hoc y estilos inline.
- `src/routeTree.gen.ts` se autogenera con `dev`/`build`: no lo edites a mano.
- El sitio es estático y sin backend: los datos viven en código.

## Calidad

```sh
bun run lint     # ESLint + Prettier
bun run test     # Vitest
bun run build    # build de producción
```

Las pruebas de rutas siguen el patrón de `src/test/app-routing.test.tsx`: crea el router con
`createRouter` y valida con `matchRoutes`, sin ejecutar loaders ni renderizar páginas completas.

## Lovable

El proyecto se sincroniza con [Lovable](https://lovable.dev/projects/a29b0122-dbb1-4346-a603-2dd1a801d141):

- Los cambios hechos en Lovable se commitean directamente a este repositorio.
- No reescribas historia publicada: nada de force push, rebase, amend o squash de commits ya
  empujados. Deja la rama en estado funcional para que se sincronice de vuelta.
- Los secretos (`LOVABLE_API_KEY` y similares) se gestionan en Lovable y nunca se escriben en el
  repositorio ni en el navegador.

## Despliegue

`bun run build` genera la salida de Nitro en `.output/` con el preset Cloudflare
(`cloudflare-module`) y los artefactos de despliegue correspondientes.
