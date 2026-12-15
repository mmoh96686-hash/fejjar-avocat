import { getLocale, getTranslations } from "next-intl/server";
import { CABINET, ITINERAIRE_URL } from "@/lib/constants";

/**
 * Le plan des rues autour du cabinet (fx-map du kit) : les rues viennent
 * d'OpenStreetMap, calculées une fois (cabinet-map.json) ; la page ne charge
 * aucun service de carte. Le repère est posé sur la rue Abou Rakrak.
 */
export async function CarteAcces() {
  const t = await getTranslations("home.rdv");
  const tc = await getTranslations("common");
  const ts = await getTranslations("site");
  const ar = (await getLocale()) === "ar";

  return (
    <div className="cx cx-map" data-cx-map="/assets/components/fx-map/cabinet-map.json">
      <link rel="stylesheet" href="/assets/components/base.css" precedence="kit" />
      <link rel="stylesheet" href="/assets/components/fx-map/component.css" precedence="kit" />
      <div className="cx-map__ground">
        <svg className="cx-map__svg" role="img" aria-label={t("carte")} />
        <div className="cx-map__pin" aria-hidden="true">
          <span className="cx-map__halo" />
          <span className="cx-map__dot" />
          <span className="cx-map__tag">{t("repere")}</span>
        </div>
        <div className="cx-map__scale" aria-hidden="true">
          <span />
          200 m
        </div>
      </div>
      <div className="cx-map__card">
        <h3 className="cx-title" id="acces-h">{t("acces")}</h3>
        <address className="cx-map__addr">
          {ar ? CABINET.adresseLignesAr[0] : <span className="latin" lang="fr">{CABINET.adresseLignes[0]}</span>}
          <br />
          {tc("etage")}
          <br />
          {ar ? CABINET.adresseLignesAr[1] : <span className="latin" lang="fr">{CABINET.adresseLignes[1]}</span>}
        </address>
        <div className="cx-map__actions">
          <a className="btn btn--secondary btn--sm" href={ITINERAIRE_URL} target="_blank" rel="noopener noreferrer">
            {t("itineraire")}
            <span className="sr-only"> ({ts("nouvelOnglet")})</span>
          </a>
        </div>
      </div>
    </div>
  );
}
