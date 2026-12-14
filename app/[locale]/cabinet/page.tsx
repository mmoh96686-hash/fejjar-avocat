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
  const tm = await getTranslations("method");
  const th = await getTranslations("home.cabinet");
  const ts = await getTranslations("site");
  const valeurs = t.raw("valeurs") as { t: string; d: string }[];
  const etapes = tm.raw("steps") as { num: string; title: string; text: string }[];
  const faits = th.raw("faits") as { k: string; v: string; latin?: boolean }[];

  return (
    <div className="page">
      <FilAriane locale={locale} etapes={[{ cle: "nav.cabinet", chemin: "/cabinet" }]} />
      <div className="wrap">
        <PageHead titre={t("heroTitle")} lead={t("heroDescription")} />

        <div className="page-split">
          <div className="main-col stack-5">
            <h2 className="h-section">{t("parcoursTitle")}</h2>
            <p className="t-lead">{t("p1")}</p>
            <p>{t("p2")}</p>
            <p>{t("p3")}</p>
          </div>
          <aside className="side-col">
            <dl className="facts-list facts-list--one">
              {faits.map((f) => (
                <div key={f.k}>
                  <dt>{f.k}</dt>
                  <dd>{f.latin ? <span className="latin" lang="fr">{f.v}</span> : f.v}</dd>
                </div>
              ))}
            </dl>
            <div className="btn-row">
              <a className="btn btn--primary" href={lp(locale, "/contact")}>
                {ts("action")}
                <Fleche />
              </a>
            </div>
          </aside>
        </div>

        <section className="page-block" aria-labelledby="valeurs-h">
          <h2 id="valeurs-h">{t("valeursTitle")}</h2>
          <dl className="duo-list">
            {valeurs.map((v) => (
              <div key={v.t}>
                <dt>{v.t}</dt>
                <dd>{v.d}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="page-block" aria-labelledby="methode-h">
          <h2 id="methode-h">{tm("title")}</h2>
          <ol className="steps-list">
            {etapes.map((e) => (
              <li key={e.num}>
                <span className="num">{e.num}</span>
                <h3>{e.title}</h3>
                <p>{e.text}</p>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </div>
  );
}
