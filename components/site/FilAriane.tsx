import { getTranslations } from "next-intl/server";
import { CABINET, getCabinetName } from "@/lib/constants";
import { lp } from "@/lib/paths";

type Etape = { chemin: string } & ({ nom: string } | { cle: string });

/**
 * Le fil d'Ariane pour les moteurs de recherche (schema.org BreadcrumbList) :
 * l'accueil, puis chaque niveau jusqu'à la page. `cle` est une clé de site.*
 * (ex. « nav.cabinet »), `nom` un texte déjà traduit.
 */
export async function FilAriane({ locale, etapes }: { locale: string; etapes: Etape[] }) {
  const t = await getTranslations({ locale, namespace: "site" });
  const liste = [{ nom: getCabinetName(locale), chemin: "/" }, ...etapes.map((e) => ({ nom: "nom" in e ? e.nom : t(e.cle), chemin: e.chemin }))];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: liste.map((e, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: e.nom,
      item: `${CABINET.siteUrl}${lp(locale, e.chemin) === "/" ? "" : lp(locale, e.chemin)}`,
    })),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />;
}
