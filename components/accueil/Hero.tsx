import { getLocale, getTranslations } from "next-intl/server";
import { CABINET } from "@/lib/constants";
import { Fleche } from "@/components/site/Fleche";
import { aPortrait, PORTRAIT } from "@/lib/portrait";

type Fait = { k: string; v: string; latin?: boolean };

/**
 * Le héros : sur le noir cassé parsemé d'or, un grand panneau de verre dépoli
 * aux coins arrondis (le fond doré se devine flouté à travers), qui porte les mots.
 */

export async function Hero() {
  const portrait = aPortrait();
  const locale = await getLocale();
  const t = await getTranslations("home.hero");
  const ts = await getTranslations("site");
  const tc = await getTranslations("home.cabinet");
  const faits = tc.raw("faits") as Fait[];

  // data-enter="off" : sans animation d'entrée, le titre s'affiche 2 s plus tôt sur un téléphone lent (audit du 13/12/2026).
  return (
    <section className="hero hero--verre" data-enter="off" aria-labelledby="hero-h">
      <div className="wrap">
        <div className="hero-text">
          <div className="verre-panneau">
            {/* la place du portrait : tant que la photo n'est pas arrivée, elle porte les faits du cabinet
                (relecture « conseil » du 14/12/2026 : un cadre vide avec un logo estompé se lisait « image manquante ») */}
            {portrait ? (
              <figure className="hero__portrait">
                <img src={PORTRAIT} alt={ts("portraitAlt")} width={800} height={1000} fetchPriority="high" />
              </figure>
            ) : (
              <dl className="hero__faits facts-list">
                {faits.map((f) => (
                  <div key={f.k}>
                    <dt>{f.k}</dt>
                    <dd>{f.latin ? <span className="latin" lang="fr">{f.v}</span> : f.v}</dd>
                  </div>
                ))}
              </dl>
            )}
            <div className="hero__text">
              {/* la plaque du cabinet : le nom en grand, le nom dans l'autre écriture dessous, puis la qualité
                  (relecture « conseil » du 14/12/2026 : le seul élément qu'aucun modèle ne peut reprendre) */}
              <h1 id="hero-h" className="plaque">
                <span className="plaque__nom">{locale === "ar" ? CABINET.nomAr : CABINET.nom}</span>{" "}
                {locale === "ar" ? (
                  <span className="plaque__autre latin" lang="fr" dir="ltr">{CABINET.nom}</span>
                ) : (
                  <span className="plaque__autre" lang="ar" dir="rtl">{CABINET.nomAr}</span>
                )}{" "}
                <span className="plaque__qualite">{t("h1")}</span>
              </h1>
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
