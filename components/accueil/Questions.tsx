import { getTranslations } from "next-intl/server";

type Question = { q: string; a: string };

/** faq : les questions d'avant un premier rendez-vous, toutes les réponses ouvertes. */
export async function Questions() {
  const t = await getTranslations("home.questions");
  const items = t.raw("items") as Question[];

  return (
    <section className="section" id="questions" aria-labelledby="questions-h">
      <div className="wrap grid grid--top">
        <div className="span-5 stack-5">
          <h2 id="questions-h">{t("h2")}</h2>
          <p className="t-lead muted">{t("lead")}</p>
          <p>
            <a className="link" href="#rendez-vous">{t("lien")}</a>
          </p>
        </div>
        <div className="faq span-6 start-7">
          {items.map((it) => (
            <div className="faq__item" key={it.q}>
              <h3>{it.q}</h3>
              <p>{it.a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
