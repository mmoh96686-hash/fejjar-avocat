import { getLocale, getTranslations } from "next-intl/server";
import { lp } from "@/lib/paths";
import { aPortrait } from "@/lib/portrait";

type Fait = { k: string; v: string; latin?: boolean };

/**
 * Le cabinet : qui reçoit, où, en quelles langues ; les faits en rangées.
 */
export async function Cabinet() {
  const locale = await getLocale();
  const t = await getTranslations("home.cabinet");
  const faits = t.raw("faits") as Fait[];
  // sans photo, les faits sont déjà dans le héros : on ne les répète pas ici
  const avecFaits = aPortrait();

  return (
    <section className="section" id="cabinet" aria-labelledby="cabinet-h">
      <div className="wrap grid grid--top">
        <div className="span-6 stack-6">
          <h2 id="cabinet-h">{t("h2")}</h2>
          <div className="stack-4">
            <p className="t-lead">{t("p1")}</p>
            <p>{t("p2")}</p>
          </div>
          <p>
            <a className="link" href={lp(locale, "/cabinet")}>{t("lien")}</a>
          </p>
        </div>
        {avecFaits && (
        <div className="cabinet-faits span-5 start-8">
          <dl className="facts-list">
            {faits.map((f) => (
              <div key={f.k}>
                <dt>{f.k}</dt>
                <dd>{f.latin ? <span className="latin" lang="fr">{f.v}</span> : f.v}</dd>
              </div>
            ))}
          </dl>
        </div>
        )}
      </div>
    </section>
  );
}
