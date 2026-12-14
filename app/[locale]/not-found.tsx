import { getLocale, getTranslations } from "next-intl/server";
import { lp } from "@/lib/paths";
import { CABINET } from "@/lib/constants";
import { Fleche } from "@/components/site/Fleche";

/** La page 404, dans le thème du site, avec l'en-tête et le pied de page. */
export default async function Introuvable() {
  const locale = await getLocale();
  const t = await getTranslations("site.introuvable");
  return (
    <div className="page introuvable">
      <div className="wrap">
        <p className="introuvable__code" aria-hidden="true">404</p>
        <h1>{t("titre")}</h1>
        <p className="introuvable__texte">{t("texte")}</p>
        <div className="btn-row">
          <a className="btn btn--primary" href={lp(locale, "/")}>
            {t("accueil")} <Fleche />
          </a>
          <a className="btn btn--secondary" href={lp(locale, "/blog")}>
            {t("blog")}
          </a>
          <a className="btn btn--secondary" href={CABINET.telephoneHref} dir="ltr">
            {CABINET.telephone}
          </a>
        </div>
      </div>
    </div>
  );
}
