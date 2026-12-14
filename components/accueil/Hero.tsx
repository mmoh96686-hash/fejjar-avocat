import { existsSync } from "node:fs";
import path from "node:path";
import { getLocale, getTranslations } from "next-intl/server";
import { CABINET } from "@/lib/constants";
import { Fleche } from "@/components/site/Fleche";

/**
 * Le héros : sur le noir cassé parsemé d'or, un grand panneau de verre dépoli
 * aux coins arrondis (le fond doré se devine flouté à travers), qui porte les mots.
 */
/** Le portrait professionnel du Maître : il suffit de déposer ce fichier pour qu'il s'affiche. */
const PORTRAIT = "/assets/img/portrait-maitre.webp";

export async function Hero() {
  const portrait = existsSync(path.join(process.cwd(), "public", PORTRAIT));
  const locale = await getLocale();
  const t = await getTranslations("home.hero");
  const ts = await getTranslations("site");

  // data-enter="off" : sans animation d'entrée, le titre s'affiche 2 s plus tôt sur un téléphone lent (audit du 13/12/2026).
  return (
    <section className="hero hero--verre" data-enter="off" aria-labelledby="hero-h">
      <div className="wrap">
        <div className="hero-text">
          <div className="verre-panneau">
            {/* la place du portrait : vide, elle porte le monogramme FA en attendant la vraie photo */}
            <figure className={portrait ? "hero__portrait" : "hero__portrait hero__portrait--vide"} aria-hidden={portrait ? undefined : true}>
              {portrait ? (
                <img src={PORTRAIT} alt={ts("portraitAlt")} width={800} height={1000} fetchPriority="high" />
              ) : (
                <>
                  <img className="logo-fa--sombre" src="/assets/img/logo-fa.webp" alt="" width={96} height={61} />
                  <img className="logo-fa--clair" src="/assets/img/logo-fa-clair.webp" alt="" width={96} height={61} />
                </>
              )}
            </figure>
            <div className="hero__text">
              <h1 id="hero-h">{t("h1")}</h1>
              <p className="hero__lead">{t("lead")}</p>
              <div className="btn-row">
                <a className="btn btn--primary" href="#rendez-vous">
                  {ts("action")}
                  <Fleche />
                </a>
                <a className="btn btn--secondary" href={CABINET.telephoneHref} dir={locale === "ar" ? "rtl" : undefined}>
                  {t("appeler")}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
