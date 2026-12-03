import type { Lang } from "@/lib/i18n";

/** Language-specific section anchors on the home page. German ids stay as legacy fallback. */
const ANCHORS = {
  de: { services: "leistungen", packages: "pakete", stories: "referenzen", about: "ueber-mich", faq: "faq", contact: "kontakt" },
  en: { services: "services", packages: "packages", stories: "use-cases", about: "about-me", faq: "faq", contact: "contact" },
  es: { services: "servicios", packages: "paquetes", stories: "casos-de-exito", about: "sobre-mi", faq: "faq", contact: "contacto" },
} as const;

export type AnchorKey = keyof typeof ANCHORS.de;

export function anchors(lang: Lang) {
  return ANCHORS[lang] ?? ANCHORS.de;
}

/** German id to keep as an invisible target so old links like /es/#ueber-mich still work. */
export function legacyAnchor(lang: Lang, key: AnchorKey): string | null {
  const id = ANCHORS.de[key];
  return anchors(lang)[key] === id ? null : id;
}
