"use client";

import { useLocale, useTranslations } from "next-intl";
import { usePathname } from "@/i18n/routing";
import { lp } from "@/lib/paths";

/**
 * La barre « Prendre rendez-vous » collée en bas de l'écran sur téléphone.
 * - Sur la page Contact, elle disparaît : le formulaire est déjà là, et la barre
 *   (même libellé que le bouton d'envoi) rechargeait la page en effaçant la saisie.
 * - Sur l'accueil, elle descend jusqu'au formulaire de la page au lieu de recharger.
 */
export function BarreAction() {
  const locale = useLocale();
  const t = useTranslations("site");
  const chemin = usePathname();
  if (chemin === "/contact") return null;
  const href = chemin === "/" ? "#rendez-vous" : lp(locale, "/contact");
  return (
    <nav className="actionbar" aria-label={t("action")}>
      <a className="btn btn--primary" href={href}>
        {t("action")}
      </a>
    </nav>
  );
}
