import { defineRouting } from "next-intl/routing";
import { createNavigation } from "next-intl/navigation";

// L'ordre des langues voulu par le propriétaire : français, anglais, arabe.
export const locales = ["fr", "en", "ar"] as const;
export type Locale = (typeof locales)[number];

export const routing = defineRouting({
  locales,
  defaultLocale: "fr",
  // La langue est celle de l'adresse ouverte : un lien français partagé s'ouvre en français,
  // même sur un téléphone réglé en arabe ou en anglais.
  localeDetection: false,
  // "as-needed" keeps French (the default) at the existing, unprefixed URLs
  // (e.g. /cabinet) so no previously indexed URL changes — zero SEO
  // regression. English pages live under /en, Arabic under /ar (e.g. /ar/cabinet).
  localePrefix: "as-needed",
});

export const { Link, redirect, usePathname, useRouter, getPathname } =
  createNavigation(routing);
