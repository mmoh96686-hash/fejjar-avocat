import { getTranslations } from "next-intl/server";

type Etape = { t: string; p: string };

/** La méthode : trois étapes le long d'un fil doré vertical, le titre à côté sur grand écran. */
export async function Methode() {
  const t = await getTranslations("home.methode");
  const etapes = t.raw("etapes") as Etape[];

  return (
    <section className="section" id="methode" aria-labelledby="methode-h">
      <div className="wrap methode-grille">
        <div className="section-head">
          <h2 id="methode-h">{t("h2")}</h2>
        </div>
        <ol className="fil-etapes">
          {etapes.map((e, i) => (
            <li key={e.t}>
              <span className="fil-etapes__num" aria-hidden="true">{i + 1}</span>
              <div className="fil-etapes__texte">
                <h3>{e.t}</h3>
                <p>{e.p}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
