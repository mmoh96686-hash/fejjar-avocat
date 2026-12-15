import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { buildPageMetadata } from "@/lib/seo";
import { CABINET } from "@/lib/constants";
import { getAllPosts, getPostBySlug, getRelated, renderMarkdown, formatDate, existeAilleurs } from "@/lib/blog";
import { lp } from "@/lib/paths";
import { PageHead } from "@/components/site/PageHead";
import { FilAriane } from "@/components/site/FilAriane";

// du haut vers le bas : chaque langue a ses articles (ceux écrits seulement en arabe compris)
export async function generateStaticParams({ params }: { params: { locale: string } }) {
  return getAllPosts(params.locale as Locale).map((p) => ({ slug: p.slug }));
}

const ANCIENS_ARTICLES: Record<string, string> = {
  "divorce-consentement-mutuel-maroc": "droit-de-la-famille",
  "licenciement-droits-salarie-maroc": "droit-du-travail",
  "securiser-achat-immobilier-casablanca": "droit-immobilier",
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const post = getPostBySlug(locale as Locale, slug);
  if (!post) return {};
  const base = buildPageMetadata({
    locale,
    pathname: `/blog/${slug}`,
    title: post.title,
    description: post.excerpt,
  });

  // Article écrit seulement dans cette langue : il est sa propre référence, sans autre langue.
  if (post.sansFrancais) {
    const ici = `${CABINET.siteUrl}/${locale}/blog/${slug}`;
    return {
      ...base,
      alternates: { canonical: ici, languages: { [locale]: ici, "x-default": ici } },
      openGraph: { ...base.openGraph, type: "article", url: ici },
    };
  }

  // Article servi en français sur /en ou /ar faute de traduction : la page de référence est
  // la française, et cette copie n'est pas indexée (pas de contenu en double pour Google).
  if (post.isFallback) {
    const fr = `${CABINET.siteUrl}/blog/${slug}`;
    return {
      ...base,
      alternates: { canonical: fr, languages: { fr, "x-default": fr } },
      robots: { index: false, follow: true },
      openGraph: { ...base.openGraph, type: "article", locale: "fr_MA", url: fr },
    };
  }

  return {
    ...base,
    openGraph: { ...base.openGraph, type: "article" },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale as Locale);

  const post = getPostBySlug(locale as Locale, slug);
  // depuis le sélecteur de langue, un article sans version ici renvoie à la liste des articles
  if (!post) {
    if (existeAilleurs(slug)) redirect(lp(locale, "/blog"));
    // les trois articles retirés le 14/12/2026 : leurs anciennes adresses mènent au domaine voisin
    // (redirection temporaire, qui cesse d'elle-même si un article republié reprend l'adresse)
    const domaine = ANCIENS_ARTICLES[slug];
    if (domaine) redirect(lp(locale, `/domaines/${domaine}`));
    notFound();
  }

  const t = await getTranslations("blogPage");
  const ts = await getTranslations("site");
  const html = renderMarkdown(post.content);
  const lies = getRelated(locale as Locale, post);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    ...(post.updated ? { dateModified: post.updated } : {}),
    inLanguage: post.isFallback ? "fr" : locale,
    author: { "@type": "Person", name: "Maître Abdelkader Fejjar" },
  };
  const langue = post.isFallback ? { lang: "fr", dir: "ltr" as const } : {};

  return (
    <div className="page">
      <FilAriane locale={locale} etapes={[{ cle: "nav.articles", chemin: "/blog" }, { nom: post.title, chemin: `/blog/${slug}` }]} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <div className="wrap">
        {post.isFallback && <p className="notice" style={{ marginBottom: "var(--s-7)" }}>{t("frenchOnlyNotice")}</p>}
        <div {...langue}>
          <PageHead titre={post.title} lead={post.excerpt} retour={{ href: lp(locale, "/blog"), label: ts("nav.articles") }}>
            <p className="article-meta">
              <span>{post.domaine}</span>
              <time dateTime={post.date}>{formatDate(post.date, locale as Locale)}</time>
              <span>{t("lecture", { n: post.minutes })}</span>
              {post.updated && (
                <span>
                  {t("misAJour")} <time dateTime={post.updated}>{formatDate(post.updated, locale as Locale)}</time>
                </span>
              )}
            </p>
          </PageHead>
          <article className="prose" dangerouslySetInnerHTML={{ __html: html }} />
        </div>
        {lies.length > 0 && (
          <aside className="articles-lies" aria-labelledby="lies-h">
            <h2 id="lies-h">{t("aLire")}</h2>
            <ul className="post-list">
              {lies.map((p) => (
                <li key={p.slug}>
                  <a className="post-card" href={lp(locale, `/blog/${p.slug}`)} lang={p.isFallback ? "fr" : undefined} dir={p.isFallback ? "ltr" : undefined}>
                    <span className="t-label">{p.domaine}</span>
                    <h3>{p.title}</h3>
                    <p>{p.excerpt}</p>
                  </a>
                </li>
              ))}
            </ul>
          </aside>
        )}
      </div>
    </div>
  );
}
