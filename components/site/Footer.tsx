import { getLocale, getTranslations } from "next-intl/server";
import { lp } from "@/lib/paths";
import { CABINET, ITINERAIRE_URL, getCabinetName } from "@/lib/constants";
import { Fleche } from "./Fleche";

const DOMAINES = [
  "droit-du-travail",
  "recouvrement",
  "droit-de-la-famille",
  "droit-commercial-affaires",
  "droit-penal",
  "droit-civil",
  "droit-immobilier",
] as const;

/**
 * footer.closing sur fond sombre (footer-dark) : la dernière demande de
 * rendez-vous (close-type), puis le nom, les colonnes de liens et la ligne
 * légale avec les crédits des photographies.
 */
export async function Footer() {
  const locale = await getLocale();
  const t = await getTranslations("site");
  const td = await getTranslations("home.domaines.rows");
  const nom = getCabinetName(locale);
  const wa = `https://wa.me/${CABINET.whatsappNumber}`;

  return (
    <footer className="footer closing footer--dark ground-inverse" id="contact" aria-labelledby="close-h">
      <div className="wrap">
        <div className="closing__cta close--type">
          <div className="section-head">
            <h2 id="close-h">{t("close.h2")}</h2>
            <p className="t-lead">{t("close.ligne")}</p>
          </div>
          <a className="btn btn--primary" href={lp(locale, "/contact")}>
            {t("action")}
            <Fleche />
          </a>
        </div>
        <div className="closing__links">
          <div className="grid">
            <div className="span-4 stack-5">
              <a className="nav__logo" href={lp(locale, "/")}>
                <img className="logo-fa logo-fa--sombre" src="/assets/img/logo-fa.webp" width={48} height={30} alt="" />
                <img className="logo-fa logo-fa--clair" src="/assets/img/logo-fa-clair.webp" width={48} height={30} alt="" />
                {nom}
              </a>
              <p className="footer__lede">{t("footer.lede")}</p>
            </div>
            <div className="span-2 footer__col">
              <h3>{t("footer.colCabinet")}</h3>
              <ul>
                <li><a href={lp(locale, "/cabinet")}>{t("footer.presentation")}</a></li>
                <li><a href={lp(locale, "/#methode")}>{t("footer.methode")}</a></li>
                <li><a href={lp(locale, "/faq")}>{t("footer.questions")}</a></li>
                <li><a href={lp(locale, "/blog")}>{t("footer.articles")}</a></li>
              </ul>
            </div>
            <div className="span-2 footer__col">
              <h3>{t("footer.colDomaines")}</h3>
              <ul>
                {DOMAINES.map((d) => (
                  <li key={d}><a href={lp(locale, `/domaines/${d}`)}>{td(`${d}.n`)}</a></li>
                ))}
              </ul>
            </div>
            <div className="span-2 footer__col">
              <h3>{t("footer.colContact")}</h3>
              <ul>
                <li><a href={CABINET.telephoneHref}>{t("footer.appeler")}</a></li>
                <li><a href={wa} target="_blank" rel="noopener noreferrer">{t("footer.whatsapp")}<span className="sr-only"> ({t("nouvelOnglet")})</span></a></li>
                <li><a href={`mailto:${CABINET.email}`}>{t("footer.email")}</a></li>
                <li><a href={ITINERAIRE_URL} target="_blank" rel="noopener noreferrer">{t("footer.itineraire")}<span className="sr-only"> ({t("nouvelOnglet")})</span></a></li>
              </ul>
            </div>
            <div className="span-2 footer__col">
              <h3>{t("footer.colInfos")}</h3>
              <ul>
                <li><a href={lp(locale, "/mentions-legales")}>{t("footer.mentions")}</a></li>
                <li><a href={lp(locale, "/politique-confidentialite")}>{t("footer.confidentialite")}</a></li>
              </ul>
            </div>
          </div>
          <div className="footer__legal">
            <span>© 2026 {nom}. {t("footer.droits")}</span>
            <span>{t("footer.credits")}</span>
            <a href={lp(locale, "/credits")}>{t("footer.creditsLien")}</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
