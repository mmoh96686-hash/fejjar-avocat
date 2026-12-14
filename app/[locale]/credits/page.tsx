import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { buildPageMetadata } from "@/lib/seo";
import { PageHead } from "@/components/site/PageHead";
import { FilAriane } from "@/components/site/FilAriane";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "site.credits" });
  return buildPageMetadata({
    locale,
    pathname: "/credits",
    title: t("title"),
    description: t("description"),
  });
}

/** Les auteurs et licences des photographies, et la source du plan des rues. */
export default async function CreditsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);

  const t = await getTranslations("site.credits");
  const ts = await getTranslations("site");

  return (
    <div className="page">
      <FilAriane locale={locale} etapes={[{ cle: "footer.creditsLien", chemin: "/credits" }]} />
      <div className="wrap">
        <PageHead titre={t("title")} lead={t("description")} />

        <section className="page-block" aria-labelledby="plan-h">
          <h2 id="plan-h">{t("plan")}</h2>
          <p className="t-lead" style={{ maxWidth: "62ch" }}>
            {t("planTexte")}{" "}
            <a className="link" href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">
              openstreetmap.org/copyright
              <span className="sr-only"> ({ts("nouvelOnglet")})</span>
            </a>
          </p>
        </section>
      </div>
    </div>
  );
}
