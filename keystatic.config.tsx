import { config, collection, fields } from "@keystatic/core";
import { adminCloud, adminEnLigne, PROJET_CLOUD } from "./lib/admin";

/*
  L'espace d'administration des articles (/admin, qui mène à /keystatic).
  - En local (npm run dev), Keystatic écrit directement dans les fichiers du dossier content/.
  - En ligne, avec Keystatic Cloud (lib/admin.ts, PROJET_CLOUD) : le Maître se connecte sur
    keystatic.cloud sans compte GitHub ; chaque article enregistré devient un commit dans le dépôt,
    et Vercel republie le site (voir _prive/OWNER-TODO.md).
  Un article coché « Brouillon » reste invisible sur le site.
*/
const enLigne = adminEnLigne;

function articles(label: string, dossier: string) {
  return collection({
    label,
    slugField: "title",
    path: `${dossier}/*`,
    format: { contentField: "content" },
    entryLayout: "content",
    columns: ["title", "date"],
    schema: {
      title: fields.slug({
        name: { label: "Titre", validation: { isRequired: true } },
        slug: {
          label: "Adresse de la page",
          description: "Pour une traduction, reprendre exactement l'adresse de l'article français. Pour un article écrit seulement en arabe, garder l'adresse proposée.",
        },
      }),
      excerpt: fields.text({ label: "Résumé (une ou deux phrases)", multiline: true, validation: { isRequired: true } }),
      date: fields.date({ label: "Date de publication", validation: { isRequired: true } }),
      updated: fields.date({ label: "Date de mise à jour (facultative)" }),
      domaine: fields.text({ label: "Domaine (ex. Droit du travail)", validation: { isRequired: true } }),
      type: fields.select({
        label: "Type",
        options: [
          { label: "Article", value: "article" },
          { label: "Guide pratique", value: "guide" },
        ],
        defaultValue: "article",
      }),
      draft: fields.checkbox({
        label: "Brouillon",
        description: "Coché : l'article n'apparaît pas sur le site. Décocher pour publier.",
        // coché par défaut (relecture « conseil » du 15/12/2026) : un nouvel article n'est publié que
        // lorsque le Maître décoche la case ; chaque fichier existant porte déjà sa valeur.
        defaultValue: true,
      }),
      // pas d'images pour l'instant : elles seraient enregistrées hors du dossier public et s'afficheraient cassées
      content: fields.mdx({ label: "Texte de l'article", extension: "mdx", options: { image: false } }),
    },
  });
}

export default config({
  storage: adminCloud
    ? { kind: "cloud" }
    : enLigne
      ? { kind: "github", repo: "mmoh96686-hash/fejjar-avocat" }
      : { kind: "local" },
  ...(adminCloud ? { cloud: { project: PROJET_CLOUD } } : {}),
  ui: { brand: { name: "Cabinet Fejjar — articles" } },
  collections: {
    articlesFr: articles("Articles en français", "content/blog"),
    articlesEn: articles("Articles en anglais", "content/blog-en"),
    articlesAr: articles("Articles en arabe", "content/blog-ar"),
  },
});
