# Web de Eqon Legal

Sitio en español para presentar el catálogo de servicios legales (Ecuador–España) del PDF, con tarifas, procesos y documentos de cada servicio.

## Contexto de EQON
Eqon Legal se presenta como la línea legal de EQON EC (firma electrónica Ecuafirma y facturación Tu Facturero): mismo enfoque de soluciones digitales, cumplimiento normativo y atención personalizada. Se incluirá una sección "Parte del ecosistema EQON" con enlace a eqon.app, y se reutilizan sus datos de contacto públicos: WhatsApp +593 98 123 2336, teléfonos 02 227 4850 y 099 945 4848, info@eqon.app.

## Páginas
- **Inicio**: titular de Eqon Legal, modelo LegalTech (100% digital, honorarios cerrados, facturación SRI), las 5 áreas de práctica, cómo trabajamos (protocolo), llamada a contacto.
- **Servicios**: tabla resumen de servicios y tarifas, filtrable por área (Propiedad Intelectual, Corporativo, Digital, Movilidad/Visados, Familia), con la nota sobre tasas oficiales.
- **Página por área** (5): descripción del área y sus servicios.
- **Página por servicio** (PI-01, CO-01, MV-01…): a quién va dirigido, honorarios, tasa oficial, alcance, pasos del proceso y documentos necesarios, con botón "Solicitar este servicio".
- **Contacto**: WhatsApp y correo (enlaces directos), sin formulario por ahora.

## Diseño
Estilo sobrio y profesional alineado con la marca EQON: fondo claro, azul profundo con el degradado de EQON como acento, tipografía serif para titulares y sans limpia para texto. Logo tipográfico "eqon legal". Adaptado a móvil.

## Detalles técnicos
- Contenido del catálogo en un archivo de datos tipado (áreas → servicios con código, perfil, honorarios, tasa, alcance, pasos, documentos), extraído del PDF completo.
- Rutas TanStack: `/`, `/servicios`, `/servicios/$area`, `/servicios/$area/$codigo`, `/contacto`, cada una con su head() (título y descripción SEO).
- Sin base de datos.

## Datos pendientes
Si Eqon Legal tendrá contacto propio (otro WhatsApp o correo), se cambia después; por ahora se usan los de EQON.

## Ideas opcionales
- Formulario de contacto que guarde solicitudes (requiere Lovable Cloud).
- Versión en inglés para clientes extranjeros de visados.
