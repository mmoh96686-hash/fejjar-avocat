import { getLocale, getTranslations } from "next-intl/server";
import { CABINET, ITINERAIRE_URL } from "@/lib/constants";
import { ContactForm } from "@/components/forms/ContactForm";
import { CarteAcces } from "./CarteAcces";
import { EtatOuverture } from "@/components/site/EtatOuverture";

/**
 * booking-form : à gauche ce qui se passe et les coordonnées du cabinet,
 * à droite le formulaire. Sur l'accueil, l'adresse passe sur le plan des
 * rues (second écran de la section) ; la page Contact
 * reprend le bloc entier sous son propre h1 (entete={false}), avec l'e-mail.
 */
export async function CoordonneesEtFormulaire({
  entete = true,
  avecEmail = false,
  avecAdresse = true,
  idPrefix = "f",
}: {
  entete?: boolean;
  avecEmail?: boolean;
  avecAdresse?: boolean;
  idPrefix?: string;
}) {
  const t = await getTranslations("home.rdv");
  const tc = await getTranslations("common");
  const ts = await getTranslations("site");
  const wa = `https://wa.me/${CABINET.whatsappNumber}`;
  const ar = (await getLocale()) === "ar";

  return (
    <div className="grid grid--top">
      <div className="span-5 stack-6">
        {entete && (
          <div className="section-head" style={{ marginBottom: 0 }}>
            <h2 id="rendez-vous-h">{t("h2")}</h2>
            <p>{t("lead")}</p>
          </div>
        )}
        <dl className="contact-list">
          <div>
            <dt>{t("telephone")}</dt>
            <dd><a href={CABINET.telephoneHref} className="latin">{CABINET.telephone}</a></dd>
          </div>
          <div>
            <dt>{t("whatsapp")}</dt>
            <dd>
              <a href={wa} target="_blank" rel="noopener noreferrer">
                {t("whatsappLien")}
                <span className="sr-only"> ({ts("nouvelOnglet")})</span>
              </a>
            </dd>
          </div>
          {avecEmail && (
            <div>
              <dt>{tc("email")}</dt>
              <dd><a href={`mailto:${CABINET.email}`} className="latin">{CABINET.email}</a></dd>
            </div>
          )}
          {avecAdresse && (<div>
            <dt>{t("adresse")}</dt>
            <dd>
              {ar ? `${CABINET.adresseLignesAr[0]}، ${CABINET.adresseLignesAr[1]}` : <span className="latin" lang="fr">{CABINET.adresseLignes[0]}, {CABINET.adresseLignes[1]}</span>}
              <br />
              {tc("etage")}
              <br />
              <a href={ITINERAIRE_URL} target="_blank" rel="noopener noreferrer">
                {t("itineraire")}
                <span className="sr-only"> ({ts("nouvelOnglet")})</span>
              </a>
            </dd>
          </div>)}
          <div>
            <dt>{t("horaires")}</dt>
            <dd>
              {tc("hours")}
              <br />
              <EtatOuverture />
            </dd>
          </div>
        </dl>
        <p>
          <a className="link" href="/maitre-abdelkader-fejjar.vcf" download>
            {t("vcard")}
          </a>
        </p>
      </div>
      <div className="form-panel verre-bloc span-6 start-7">
        <ContactForm idPrefix={idPrefix} />
      </div>
    </div>
  );
}

export async function RendezVous() {
  return (
    <section className="section g2" id="rendez-vous" aria-labelledby="rendez-vous-h">
      <div className="wrap">
        <div className="group">
          <CoordonneesEtFormulaire avecEmail avecAdresse={false} />
        </div>
        <div className="group">
          <CarteAcces />
        </div>
      </div>
    </section>
  );
}
