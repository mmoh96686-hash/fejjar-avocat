import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { buildPageMetadata } from "@/lib/seo";
import { lp } from "@/lib/paths";
import { PageHead } from "@/components/site/PageHead";
import { FilAriane } from "@/components/site/FilAriane";
import { Fleche } from "@/components/site/Fleche";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "cabinetPage" });
  const tNav = await getTranslations({ locale, namespace: "nav" });
  return buildPageMetadata({
    locale,
    pathname: "/cabinet",
    title: tNav("cabinet"),
    description: t("heroDescription"),
  });
}

export default async function CabinetPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);

  const t = await getTranslations("cabinetPage");
  const tm = await getTranslations("home.methode");
  const ts = await getTranslations("site");
  const attentes = t.raw("valeursTexte") as string[];

  // une seule fois sur le site : les faits sont dans l'introduction de l'accueil et sur /contact,
  // la méthode sur l'accueil (relecture « conseil » du 14/12/2026). Le parcours viendra ici.
  return (
    <div className="page">
      <FilAriane locale={locale} etapes={[{ cle: "nav.cabinet", chemin: "/cabinet" }]} />
      <div className="wrap">
        <PageHead titre={t("heroTitle")} lead={t("heroDescription")} />

        <div className="lecture stack-5">
          <h2 className="h-section">{t("parcoursTitle")}</h2>
          <p className="t-lead">{t("p1")}</p>
          <p>{t("p2")}</p>
          <p>{t("p3")}</p>

          <h2 className="h-section" id="valeurs-h">{t("valeursTitle")}</h2>
          {attentes.map((a) => (
            <p key={a}>{a}</p>
          ))}
          <p>
            <a className="link" href={lp(locale, "/#methode")}>{tm("h2")}</a>
          </p>
          <div className="btn-row">
            <a className="btn btn--primary" href={lp(locale, "/contact")}>
              {ts("action")}
              <Fleche />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
