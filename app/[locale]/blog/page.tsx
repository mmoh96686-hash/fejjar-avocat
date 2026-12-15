import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { buildPageMetadata } from "@/lib/seo";
import { getAllPosts, formatDate } from "@/lib/blog";
import { lp } from "@/lib/paths";
import { PageHead } from "@/components/site/PageHead";
import { FilAriane } from "@/components/site/FilAriane";
import { FiltreArticles, type CarteArticle } from "@/components/site/FiltreArticles";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "blogPage" });
  return buildPageMetadata({
    locale,
    pathname: "/blog",
    title: t("eyebrow"),
    description: t("description"),
    // sans article publié, la page n'a rien à montrer à Google (relecture « conseil » du 15/12/2026)
    noIndex: getAllPosts(locale as Locale).length === 0,
  });
}

export default async function BlogPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);

  const t = await getTranslations("blogPage");
  const tous = getAllPosts(locale as Locale);
  const carte = (p: (typeof tous)[number]): CarteArticle => ({
    slug: p.slug,
    href: lp(locale, `/blog/${p.slug}`),
    title: p.title,
    excerpt: p.excerpt,
    domaine: p.domaine,
    date: p.date,
    dateTexte: formatDate(p.date, locale as Locale),
    isFallback: p.isFallback,
  });
  const guides = tous.filter((p) => p.type === "guide");
  const posts = tous.filter((p) => p.type !== "guide");

  return (
    <div className="page">
      <FilAriane locale={locale} etapes={[{ cle: "nav.articles", chemin: "/blog" }]} />
      <div className="wrap">
        <PageHead titre={t("title")} lead={t("description")} />
        {/* aucun article publié : une phrase, pas de filtre ni de liste vide */}
        {tous.length === 0 && <p className="t-lead">{t("vide")}</p>}
        {posts.length > 0 && <FiltreArticles articles={posts.map(carte)} tous={t("tous")} libelle={t("filtre")} />}
        {guides.length > 0 && (
          <section className="guides" aria-labelledby="guides-h">
            <h2 id="guides-h">{t("guidesTitre")}</h2>
            <p className="guides__lead">{t("guidesLead")}</p>
            <FiltreArticles articles={guides.map(carte)} tous={t("tous")} libelle={t("filtre")} />
          </section>
        )}
        {tous.some((p) => p.isFallback) && <p className="notice" style={{ marginTop: "var(--s-7)" }}>{t("frenchOnlyNotice")}</p>}
      </div>
    </div>
  );
}
