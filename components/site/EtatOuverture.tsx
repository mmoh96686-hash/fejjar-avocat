"use client";

import { useSyncExternalStore } from "react";
import { useTranslations } from "next-intl";

type Etat = "ouvert" | "aujourdhui" | "demain" | "lundi";

/** L'heure du cabinet (Casablanca), quelle que soit celle du visiteur. */
function etatMaintenant(): Etat {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Africa/Casablanca",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date());
  const v = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  const jour = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(v("weekday"));
  const minutes = Number(v("hour")) * 60 + Number(v("minute"));
  const semaine = jour >= 1 && jour <= 5;
  if (semaine && minutes >= 9 * 60 && minutes < 17 * 60) return "ouvert";
  if (semaine && minutes < 9 * 60) return "aujourdhui";
  if (jour >= 1 && jour <= 4) return "demain";
  return "lundi";
}

// relu chaque minute ; rien au rendu serveur (l'heure n'y est pas celle du visiteur)
const abonner = (relire: () => void) => {
  const id = window.setInterval(relire, 60_000);
  return () => window.clearInterval(id);
};

/**
 * « Ouvert en ce moment » ou « Fermé, réouverture… », d'après les horaires habituels
 * (du lundi au vendredi, de 9 h à 17 h). Les jours fériés ne sont pas connus du site.
 */
export function EtatOuverture() {
  const t = useTranslations("site.ouverture");
  const etat = useSyncExternalStore(abonner, etatMaintenant, () => null);
  if (!etat) return null;
  return (
    <span className="etat-ouverture" data-etat={etat === "ouvert" ? "ouvert" : "ferme"}>
      <span className="etat-ouverture__point" aria-hidden="true" />
      {etat === "ouvert" ? t("ouvert") : t("ferme", { quand: t(etat) })}
    </span>
  );
}
