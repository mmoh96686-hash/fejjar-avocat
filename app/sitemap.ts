import type { MetadataRoute } from "next";
import { CABINET } from "@/lib/constants";
import { getAllPosts } from "@/lib/blog";
import frMessages from "@/messages/fr.json";

/** Builds the fr (unprefixed), en (/en) and ar (/ar) URLs for a path, per the
 * "as-needed" locale prefix strategy used across the site. */
function localizedUrls(pathname: string) {
  const fr = `${CABINET.siteUrl}${pathname}`;
  const en = `${CABINET.siteUrl}/en${pathname}`;
  const ar = `${CABINET.siteUrl}/ar${pathname}`;
  return { fr, en, ar };
}

function entry(pathname: string, lastModified: Date): MetadataRoute.Sitemap {
  const { fr, en, ar } = localizedUrls(pathname);
  const languages = { fr, en, ar, "x-default": fr };
  return [
    { url: fr, lastModified, alternates: { languages } },
    { url: en, lastModified, alternates: { languages } },
    { url: ar, lastModified, alternates: { languages } },
  ];
}

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticPaths = [
    "",
    "/cabinet",
    "/domaines",
    "/faq",
    "/blog",
    "/contact",
    "/mentions-legales",
    "/politique-confidentialite",
  ];

  // la page Blog n'est annoncée qu'avec au moins un article publié
  const avecArticles = getAllPosts("fr").length > 0 || getAllPosts("ar").length > 0;
  const staticRoutes = staticPaths.filter((p) => p !== "/blog" || avecArticles).flatMap((p) => entry(p, now));

  const domaineRoutes = frMessages.domains.order.flatMap((slug) =>
    entry(`/domaines/${slug}`, now)
  );

  // Un article n'est annoncé dans une langue que s'il y est vraiment traduit et publié :
  // la version française servie sur /en ou /ar (avec un avis) n'est pas une page anglaise ou arabe.
  const traduits = (locale: "en" | "ar") =>
    new Set(getAllPosts(locale).filter((p) => !p.isFallback).map((p) => p.slug));
  const enOk = traduits("en");
  const arOk = traduits("ar");
  const blogRoutes = getAllPosts("fr").flatMap((p): MetadataRoute.Sitemap => {
    const chemin = `/blog/${p.slug}`;
    const urls: Record<string, string> = { fr: `${CABINET.siteUrl}${chemin}` };
    if (enOk.has(p.slug)) urls.en = `${CABINET.siteUrl}/en${chemin}`;
    if (arOk.has(p.slug)) urls.ar = `${CABINET.siteUrl}/ar${chemin}`;
    const languages = { ...urls, "x-default": urls.fr };
    const lastModified = new Date(p.updated ?? p.date);
    return Object.values(urls).map((url) => ({ url, lastModified, alternates: { languages } }));
  });

  // les articles écrits seulement en arabe (ou en anglais) : une seule adresse, sans autre langue
  const seulsRoutes = (["en", "ar"] as const).flatMap((l) =>
    getAllPosts(l)
      .filter((p) => p.sansFrancais)
      .map((p) => {
        const url = `${CABINET.siteUrl}/${l}/blog/${p.slug}`;
        return { url, lastModified: new Date(p.updated ?? p.date), alternates: { languages: { [l]: url, "x-default": url } } };
      })
  );

  return [...staticRoutes, ...domaineRoutes, ...blogRoutes, ...seulsRoutes];
}
