import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { buildPageMetadata } from "@/lib/seo";
import { buildDomaines } from "@/lib/domains";
import { lp } from "@/lib/paths";
import { PageHead } from "@/components/site/PageHead";
import { FilAriane } from "@/components/site/FilAriane";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "domainesPage" });
  const tNav = await getTranslations({ locale, namespace: "nav" });
  return buildPageMetadata({
    locale,
    pathname: "/domaines",
    title: tNav("domaines"),
    description: t("heroDescription"),
  });
}

export default async function DomainesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);

  const t = await getTranslations("domainesPage");
  const td = await getTranslations("domains");
  const tha = await getTranslations("home.domaines");
  const domaines = buildDomaines(
    td.raw("order") as string[],
    td.raw("items") as Record<string, { nom: string; resume: string; description: string; prestations: string[] }>
  );

  return (
    <div className="page">
      <FilAriane locale={locale} etapes={[{ cle: "nav.domaines", chemin: "/domaines" }]} />
      <div className="wrap">
        <PageHead titre={t("heroTitle")} lead={t("heroDescription")} />
        <ul className="index-list">
          {domaines.filter((d) => d.slug !== "autre").map((d) => (
            <li key={d.slug}>
              <a href={lp(locale, `/domaines/${d.slug}`)}>
                <h2 className="index-list__name">{d.nom}</h2>
                <p className="index-list__text">{d.resume}</p>
              </a>
            </li>
          ))}
        </ul>
        {/* « Autre » n'est pas un domaine : une phrase sous la liste, comme sur l'accueil */}
        <p className="domaines__autre">
          <a className="link" href={lp(locale, "/domaines/autre")}>{tha("autre")}</a>
        </p>
      </div>
    </div>
  );
}
