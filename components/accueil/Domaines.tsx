import { getLocale, getTranslations } from "next-intl/server";
import { lp } from "@/lib/paths";

const ORDRE = [
  "droit-du-travail",
  "recouvrement",
  "droit-de-la-famille",
  "droit-commercial-affaires",
  "droit-penal",
  "droit-civil",
  "droit-immobilier",
] as const;

/** services-list : les sept domaines en rangées liées à leur page, séparées par de fins filets. */
export async function Domaines() {
  const locale = await getLocale();
  const t = await getTranslations("home.domaines");

  return (
    <section className="section" id="domaines" aria-labelledby="domaines-h">
      <div className="wrap">
        <div className="section-head">
          <h2 id="domaines-h">{t("h2")}</h2>
          <p>{t("lead")}</p>
        </div>
        <div className="domaines-liste">
          <ul className="rows">
            {ORDRE.map((d) => (
              <li key={d}>
                <a href={lp(locale, `/domaines/${d}`)}>
                  <span className="rows__name">{t(`rows.${d}.n`)}</span>
                  <p>{t(`rows.${d}.l`)}</p>
                  <span className="rows__value">{t(`rows.${d}.v`)}</span>
                </a>
              </li>
            ))}
          </ul>
          <p className="domaines__autre">
            <a className="link" href={lp(locale, "/domaines/autre")}>{t("autre")}</a>
          </p>
        </div>
      </div>
    </section>
  );
}
