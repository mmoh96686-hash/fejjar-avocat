import { getTranslations, getLocale } from "next-intl/server";
import { Link } from "@/i18n/routing";
import { Monogramme } from "@/components/ui/Monogramme";
import { CABINET, ITINERAIRE_URL, getCabinetName } from "@/lib/constants";
import { buildDomaines } from "@/lib/domains";

/*
 * Pied de page noir, commun à toutes les pages : les coordonnées complètes
 * du cabinet, puis le plan du site.
 */
export async function Footer() {
  const locale = await getLocale();
  const t = await getTranslations("footer");
  const tNav = await getTranslations("nav");
  const tHeader = await getTranslations("header");
  const tCommon = await getTranslations("common");
  const tDomains = await getTranslations("domains");

  const domaines = buildDomaines(tDomains.raw("order"), tDomains.raw("items")).slice(0, 7); // sans « Autre »

  const pages = [
    { href: "/cabinet", label: tNav("cabinet") },
    { href: "/domaines", label: tNav("domaines") },
    { href: "/blog", label: tNav("blog") },
    { href: "/faq", label: tNav("faq") },
    { href: "/contact", label: tNav("contact") },
  ];

  return (
    <footer className="sur-noir">
      <div className="mx-auto w-full max-w-[90rem] px-5 sm:px-8 lg:px-12 xl:px-[4.5rem]">
        <section aria-labelledby="coordonnees-titre" className="grid gap-12 py-20 lg:grid-cols-12 lg:gap-0 lg:py-28">
          <div className="lg:col-span-5 lg:pe-12">
            <h2 id="coordonnees-titre" className="titre-section">
              {t("coordonneesTitre")}
            </h2>
            <p className="mt-7 max-w-[30rem] text-doux">{t("coordonneesTexte")}</p>
          </div>

          <div className="lg:col-span-7 lg:border-s lg:border-trait-noir lg:ps-12">
            <a
              href={CABINET.telephoneHref}
              aria-label={tHeader("appelerAria", { numero: CABINET.telephone })}
              className="chiffres font-display inline-block text-[clamp(2.5rem,5.5vw,4.5rem)] leading-none hover:underline"
            >
              <bdi dir="ltr">{CABINET.telephone}</bdi>
            </a>

            <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
              <a href={CABINET.telephoneHref} className="bouton-or capitales">
                {tCommon("appeler")}
              </a>
              <Link href="/contact" className="lien-trait capitales">
                {tCommon("ecrire")}
              </Link>
            </div>

            <dl className="mt-14 grid gap-8 border-t border-trait-noir pt-8 sm:grid-cols-2">
              <div>
                <dt className="capitales text-doux">{tCommon("adresse")}</dt>
                <dd className="mt-3 leading-relaxed">
                  <span lang="fr" dir="ltr" className="inline-block rtl:text-right">
                    {CABINET.adresseLignes[0]}
                  </span>
                  <br />
                  {tCommon("etage")}
                  <br />
                  <span lang="fr" dir="ltr" className="inline-block rtl:text-right">
                    {CABINET.adresseLignes[1]}
                  </span>
                  <br />
                  <a
                    href={ITINERAIRE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex min-h-10 items-center underline"
                  >
                    {tCommon("itineraire")}
                    <span className="sr-only"> ({tCommon("nouvelOnglet")})</span>
                  </a>
                </dd>
              </div>
              <div>
                <dt className="capitales text-doux">{tCommon("horairesTitre")}</dt>
                <dd className="chiffres mt-3 leading-relaxed">{tCommon("hours")}</dd>
              </div>
              <div>
                <dt className="capitales text-doux">{tCommon("email")}</dt>
                <dd className="mt-3 leading-relaxed">
                  <a href={`mailto:${CABINET.email}`} className="underline [overflow-wrap:anywhere]">
                    {CABINET.email}
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </section>

        <div className="grid gap-10 border-t border-trait-noir py-14 sm:grid-cols-2 lg:grid-cols-12">
          <div className="flex items-start gap-4 sm:col-span-2 lg:col-span-5">
            <Monogramme />
            <div>
              <p className="font-display text-xl leading-snug">{getCabinetName(locale)}</p>
              <p className="mt-1 text-doux">{tHeader("tagline")}</p>
            </div>
          </div>

          <nav aria-labelledby="pied-domaines" className="lg:col-span-4">
            <h2 id="pied-domaines" className="capitales text-doux">
              {t("domainesTitle")}
            </h2>
            <ul className="mt-4">
              {domaines.map((d) => (
                <li key={d.slug}>
                  <Link href={`/domaines/${d.slug}`} className="inline-flex min-h-10 items-center hover:underline">
                    {d.nom}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-labelledby="pied-site" className="lg:col-span-3">
            <h2 id="pied-site" className="capitales text-doux">
              {t("siteTitre")}
            </h2>
            <ul className="mt-4">
              {pages.map((p) => (
                <li key={p.href}>
                  <Link href={p.href} className="inline-flex min-h-10 items-center hover:underline">
                    {p.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="flex flex-col gap-2 border-t border-trait-noir py-6 text-[0.9375rem] text-doux sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {getCabinetName(locale)}. {t("rights")}
          </p>
          <ul className="flex flex-wrap gap-x-6">
            <li>
              <Link href="/mentions-legales" className="inline-flex min-h-10 items-center hover:underline">
                {t("mentionsLegales")}
              </Link>
            </li>
            <li>
              <Link href="/politique-confidentialite" className="inline-flex min-h-10 items-center hover:underline">
                {t("politiqueConfidentialite")}
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
