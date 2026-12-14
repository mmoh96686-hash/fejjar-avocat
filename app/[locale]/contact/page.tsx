import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { buildPageMetadata } from "@/lib/seo";
import { PageHead } from "@/components/site/PageHead";
import { FilAriane } from "@/components/site/FilAriane";
import { CoordonneesEtFormulaire } from "@/components/accueil/RendezVous";
import { MapEmbed } from "@/components/ui/MapEmbed";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "contactPage" });
  return buildPageMetadata({
    locale,
    pathname: "/contact",
    title: t("eyebrow"),
    description: t("description"),
  });
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);

  const t = await getTranslations("contactPage");

  return (
    <div className="page">
      <FilAriane locale={locale} etapes={[{ cle: "nav.contact", chemin: "/contact" }]} />
      <div className="wrap">
        <PageHead titre={t("title")} lead={t("description")} />
        <CoordonneesEtFormulaire entete={false} avecEmail idPrefix="c" />
        <section className="page-block" aria-labelledby="carte-h">
          <h2 id="carte-h">{t("mapTitle")}</h2>
          <MapEmbed />
        </section>
      </div>
    </div>
  );
}
