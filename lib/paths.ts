/**
 * Chemin d'une page dans la langue donnée : le français reste sans préfixe
 * (localePrefix "as-needed"), l'anglais vit sous /en et l'arabe sous /ar. Les liens du site sont
 * de simples <a> : chaque page se charge en entier, ce qui laisse les scripts
 * du système visuel (public/assets) s'initialiser sur chaque page.
 */
export function lp(locale: string, path: string): string {
  if (locale === "fr") return path;
  if (path === "/") return `/${locale}`;
  if (path.startsWith("/#")) return `/${locale}${path.slice(1)}`;
  return `/${locale}${path}`;
}
