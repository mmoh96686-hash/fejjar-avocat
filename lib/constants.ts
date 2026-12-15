// Données métier neutres, indépendantes de la langue. Les textes traduits
// (domaines, FAQ, pages, etc.) vivent dans messages/fr.json et messages/ar.json.
export const CABINET = {
  nom: "Maître Abdelkader Fejjar",
  // Nom affiché en contexte arabe (En-tête, métadonnées SEO Open Graph /
  // Schema.org). Le nom propre "Maître Abdelkader Fejjar" reste inchangé en
  // français.
  nomAr: "الأستاذ عبد القادر فجار",
  titre: "Avocat au Barreau de Casablanca",
  ville: "Casablanca",
  pays: "Maroc",
  adresse: "40, rue Abou Rakrak, 2e étage, porte 6, Benjdia, Casablanca",
  // la même adresse, écrite en arabe (une seule version sur /ar, relecture « conseil » du 15/12/2026)
  adresseAr: "40، زنقة أبو رقراق، الطابق الثاني، رقم 6، بنجدية، الدار البيضاء",
  adresseLignesAr: ["40، زنقة أبو رقراق، بنجدية", "الدار البيضاء"],
  // Requête de recherche Google Maps (adresse sans étage ni numéro de bureau,
  // pour un géocodage fiable).
  mapsQuery: "40 Rue Abou Rakrak Benjdia Casablanca",
  // Même adresse, découpée pour l'affichage (l'étage et la porte sont
  // traduits dans messages/*.json, clé common.etage).
  adresseLignes: ["40, Rue Abou Rakrak, Benjdia", "Casablanca"],
  telephone: "05 22 44 73 51",
  telephoneHref: "tel:+212522447351",
  // Numéro WhatsApp officiel du cabinet, au format international sans "+".
  whatsappNumber: "212661296502",
  email: "fejjar.abdelkader@gmail.com",
  // Le site est consultable en français et en arabe ; les dossiers du
  // cabinet sont traités en langue arabe devant les juridictions marocaines.
  langueTraitementDossiers: "Arabe",
  horaires: "Lundi – Vendredi · 9h00 – 17h00",
  // Domaine de production réel (sans « www », qui ne résout pas). Toutes les
  // URL absolues en dépendent : canonical, hreflang, Open Graph, sitemap,
  // robots.txt et données structurées.
  siteUrl: "https://avocat-fejjar.com",
} as const;

/** Returns the cabinet's display name for the given locale. */
export function getCabinetName(locale: string): string {
  return locale === "ar" ? CABINET.nomAr : CABINET.nom;
}

/** Lien Google Maps vers le cabinet (ouvre un nouvel onglet, aucune intégration). */
export const ITINERAIRE_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CABINET.mapsQuery)}`;
