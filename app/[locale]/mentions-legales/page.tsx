import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { buildPageMetadata } from "@/lib/seo";
import { CABINET } from "@/lib/constants";
import { PageHead } from "@/components/site/PageHead";
import { FilAriane } from "@/components/site/FilAriane";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "mentionsLegales" });
  return buildPageMetadata({
    locale,
    pathname: "/mentions-legales",
    title: t("title"),
    description: t("editeurText"),
    noIndex: true,
  });
}

export default async function MentionsLegalesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);

  const t = await getTranslations("mentionsLegales");

  return (
    <div className="page">
      <FilAriane locale={locale} etapes={[{ cle: "footer.mentions", chemin: "/mentions-legales" }]} />
      <div className="wrap">
        <PageHead titre={t("title")} />
        <div className="prose">
          <h2>{t("editeurTitle")}</h2>
          <p>{t("editeurText")}</p>
          <p>
            {locale === "ar" ? CABINET.adresseAr : <span className="latin" lang="fr">{CABINET.adresse}</span>}
            <br />
            <bdi dir="ltr">{CABINET.telephone}</bdi>
            <br />
            <bdi dir="ltr">{CABINET.email}</bdi>
          </p>
          <h2>{t("directeurTitle")}</h2>
          <p>{t("directeurText")}</p>
          <h2>{t("hebergementTitle")}</h2>
          <p>{t("hebergementText")}</p>
          <h2>{t("propriteTitle")}</h2>
          <p>{t("proprieteText")}</p>
          <h2>{t("responsabiliteTitle")}</h2>
          <p>{t("responsabiliteText")}</p>
          <h2>{t("litigesTitle")}</h2>
          <p>{t("litigesText")}</p>
        </div>
      </div>
    </div>
  );
}
