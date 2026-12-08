// Datos de contacto públicos de EQON EC (eqon.app), usados por Eqon Legal.
export const contact = {
  whatsappDisplay: "+593 98 123 2336",
  whatsappNumber: "593981232336",
  phones: ["02 227 4850", "099 945 4848"],
  email: "info@eqon.app",
  parentSite: "https://eqon.app/",
};
export const whatsappLink = (text?: string) =>
  `https://wa.me/${contact.whatsappNumber}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
