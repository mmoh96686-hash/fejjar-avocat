import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { buildPageMetadata } from "@/lib/seo";
import { buildDomaines, type Domaine } from "@/lib/domains";
import { CABINET } from "@/lib/constants";
import { lp } from "@/lib/paths";
import { PageHead } from "@/components/site/PageHead";
import { FilAriane } from "@/components/site/FilAriane";
import { Fleche } from "@/components/site/Fleche";
import frMessages from "@/messages/fr.json";

// Slugs are identical across locales, so any single locale's message file
// is enough to enumerate them for static generation.
export function generateStaticParams() {
  return frMessages.domains.order.map((slug) => ({ slug }));
}

async function getDomaine(locale: string, slug: string): Promise<{ domaine: Domaine | undefined; all: Domaine[] }> {
  const td = await getTranslations({ locale, namespace: "domains" });
  const all = buildDomaines(
    td.raw("order") as string[],
    td.raw("items") as Record<string, { nom: string; resume: string; description: string; prestations: string[] }>
  );
  return { domaine: all.find((d) => d.slug === slug), all };
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const { domaine } = await getDomaine(locale, slug);
  if (!domaine) return {};
  return buildPageMetadata({
    locale,
    pathname: `/domaines/${slug}`,
    title: domaine.nom,
    description: domaine.resume,
  });
}

export default async function DomainePage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale as Locale);

  const { domaine, all } = await getDomaine(locale, slug);
  if (!domaine) notFound();

  const t = await getTranslations("domainePage");
  const tn = await getTranslations("site");
  const tw = await getTranslations("whatsapp");
  const autres = all.filter((d) => d.slug !== slug);

  // Le message WhatsApp prérempli nomme le domaine, comme avant.
  const texte = [tw("message.greeting"), "", `${tw("message.domainLabel")} ${domaine.nom}`].join("\n");
  const wa = `https://wa.me/${CABINET.whatsappNumber}?text=${encodeURIComponent(texte)}`;

  return (
    <div className="page">
      <FilAriane locale={locale} etapes={[{ cle: "nav.domaines", chemin: "/domaines" }, { nom: domaine.nom, chemin: `/domaines/${slug}` }]} />
      <div className="wrap">
        <PageHead
          titre={domaine.nom}
          lead={domaine.resume}
          retour={{ href: lp(locale, "/domaines"), label: tn("nav.domaines") }}
        />

        <div className="page-split">
          <div className="main-col stack-6">
            <p className="t-lead">{domaine.description}</p>
            <div className="btn-row">
              <a className="btn btn--primary" href={lp(locale, "/contact")}>
                {tn("action")}
                <Fleche />
              </a>
              <a className="btn btn--secondary" href={wa} target="_blank" rel="noopener noreferrer">
                {tn("footer.whatsapp")}
                <span className="sr-only"> ({tn("nouvelOnglet")})</span>
              </a>
            </div>
          </div>
          <aside className="side-col">
            <h2 className="side-title">{t("prestationsTitle")}</h2>
            <ul className="rows rows--spec">
              {domaine.prestations.map((p) => (
                <li key={p}>
                  <span className="rows__name">{p}</span>
                </li>
              ))}
            </ul>
          </aside>
        </div>

        <section className="page-block" aria-labelledby="autres-h">
          <h2 id="autres-h">{t("autresDomainesTitle")}</h2>
          <ul className="index-list">
            {autres.map((d) => (
              <li key={d.slug}>
                <a href={lp(locale, `/domaines/${d.slug}`)}>
                  <h3 className="index-list__name">{d.nom}</h3>
                  <p className="index-list__text">{d.resume}</p>
                </a>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
