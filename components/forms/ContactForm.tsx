"use client";

import { useState } from "react";
import type { BaseSyntheticEvent } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useLocale, useTranslations } from "next-intl";
import { buildContactSchema, ContactFormValues } from "@/lib/schema";
import { buildDomaines } from "@/lib/domains";
import { lp } from "@/lib/paths";

/** L'horloge, lue seulement dans les gestionnaires d'événements (jamais au rendu). */
const maintenant = () => Date.now();

/**
 * Le formulaire de rendez-vous : il envoie à /api/contact (inchangé).
 * Mise en forme du système (.form, .field) ; la balise <form> ne porte pas la
 * classe .form, que system.js prendrait en charge à la place de React.
 */
export function ContactForm({ idPrefix = "f" }: { idPrefix?: string }) {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const locale = useLocale();
  const t = useTranslations("contactForm");
  const ts = useTranslations("site");
  const tr = useTranslations("home.rdv");
  const td = useTranslations("domains");
  const domaines = buildDomaines(
    td.raw("order") as string[],
    td.raw("items") as Record<string, { nom: string; resume: string; description: string; prestations: string[] }>
  );

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(buildContactSchema((key) => t(`errors.${key}`))),
  });

  async function onSubmit(values: ContactFormValues, e?: BaseSyntheticEvent) {
    // le moment de la première saisie, gardé sur le formulaire : l'anti-robots mesure le temps de remplissage
    const debut = Number((e?.target as HTMLFormElement | undefined)?.dataset.debut);
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          langue: locale,
          // sans mesure possible (aucun champ touché), le serveur ne juge pas sur le temps
          delai: debut ? Math.max(0, Math.round(maintenant() - debut)) : undefined,
        }),
      });
      if (!res.ok) throw new Error("Échec de l'envoi");
      setStatus("success");
      reset();
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="form-done" role="status">
        <h3>{t("successTitle")}</h3>
        <p>{t("successText")}</p>
      </div>
    );
  }

  const id = (name: string) => `${idPrefix}-${name}`;
  const champ = (name: keyof ContactFormValues) => ({
    id: id(name),
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? id(`${name}-err`) : undefined,
  });
  const erreur = (name: keyof ContactFormValues) =>
    errors[name] ? (
      <p className="field__error" id={id(`${name}-err`)}>
        {errors[name]?.message as string}
      </p>
    ) : null;

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      onFocus={(e) => {
        if (!e.currentTarget.dataset.debut) e.currentTarget.dataset.debut = String(maintenant());
      }}
      noValidate
      aria-label={ts("action")}
    >
      {/* Champ piège anti-robots : invisible pour les visiteurs. */}
      <div hidden aria-hidden="true">
        <label htmlFor={id("societe")}>Société</label>
        <input id={id("societe")} tabIndex={-1} autoComplete="off" {...register("societe")} />
      </div>

      <div className="form">
        <div className="field">
          <label htmlFor={id("nom")}>{t("nom")}</label>
          <input type="text" autoComplete="name" maxLength={100} {...champ("nom")} {...register("nom")} />
          {erreur("nom")}
        </div>
        <div className="field">
          <label htmlFor={id("telephone")}>{t("telephone")}</label>
          <input type="tel" inputMode="tel" autoComplete="tel" dir="ltr" {...champ("telephone")} {...register("telephone")} />
          {erreur("telephone")}
        </div>
        <div className="field">
          <label htmlFor={id("email")}>
            {t("email")} <span className="field__optionnel">{t("facultatif")}</span>
          </label>
          <input type="email" inputMode="email" autoComplete="email" dir="ltr" {...champ("email")} {...register("email")} />
          {erreur("email")}
        </div>
        <div className="field">
          <label htmlFor={id("domaine")}>{t("domaine")}</label>
          <select defaultValue="" {...champ("domaine")} {...register("domaine")}>
            <option value="" disabled>
              {t("domaineSelect")}
            </option>
            {domaines.map((d) => (
              <option key={d.slug} value={d.nom}>
                {d.nom}
              </option>
            ))}
          </select>
          {erreur("domaine")}
        </div>
        <div className="field field--full">
          <label htmlFor={id("objet")}>
            {t("objet")} <span className="field__optionnel">{t("facultatif")}</span>
          </label>
          <input type="text" autoComplete="off" maxLength={150} {...champ("objet")} {...register("objet")} />
          {erreur("objet")}
        </div>
        <div className="field field--full">
          <label htmlFor={id("message")}>{t("message")}</label>
          <span className="field__hint" id={id("message-hint")}>
            {tr("note")}
          </span>
          <textarea
            rows={4}
            maxLength={5000}
            {...champ("message")}
            aria-describedby={[id("message-hint"), errors.message ? id("message-err") : null].filter(Boolean).join(" ")}
            {...register("message")}
          />
          {erreur("message")}
        </div>
        <div className="field field--full">
          <label className="consent" htmlFor={id("consentement")}>
            <input type="checkbox" {...champ("consentement")} {...register("consentement")} />
            <span>
              {t("consent")} <a href={lp(locale, "/politique-confidentialite")}>{t("consentLink")}</a>.
            </span>
          </label>
          {erreur("consentement")}
        </div>
        <div className="btn-row">
          <button className="btn btn--primary" type="submit" disabled={status === "loading"}>
            {status === "loading" ? t("sending") : ts("action")}
          </button>
        </div>
        <p className="form__status" role="status">
          {status === "error" ? t("errorText") : ""}
        </p>
      </div>
    </form>
  );
}
