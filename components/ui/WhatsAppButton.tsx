import { useTranslations } from "next-intl";
import clsx from "clsx";
import { CABINET } from "@/lib/constants";

/*
 * Lien direct vers la messagerie WhatsApp du cabinet (décision du
 * propriétaire, décembre 2026) : ni assistant scripté, ni bulle flottante.
 * Le message prérempli ne contient que la salutation et, sur une page de
 * domaine, la matière concernée. Aucune donnée n'est collectée par le site.
 */

const TONES = {
  /** Sur fond ivoire. */
  light: "text-noir",
  /** Sur fond noir. */
  ghost: "text-ivoire",
} as const;

export function WhatsAppButton({
  domainSlug,
  tone = "light",
  className,
}: {
  /** Ajoute la matière concernée au message prérempli (page d'un domaine). */
  domainSlug?: string;
  tone?: keyof typeof TONES;
  /** Mise en page uniquement (marges, largeur…) : la couleur passe par `tone`. */
  className?: string;
}) {
  const t = useTranslations("whatsapp");
  const td = useTranslations("domains");

  const lines = [t("message.greeting")];
  if (domainSlug) {
    const items = td.raw("items") as Record<string, { nom: string }>;
    const nom = items[domainSlug]?.nom;
    if (nom) lines.push("", `${t("message.domainLabel")} ${nom}`);
  }
  const href = `https://wa.me/${CABINET.whatsappNumber}?text=${encodeURIComponent(lines.join("\n"))}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={clsx("lien-trait capitales gap-2", TONES[tone], className)}
    >
      {t("buttonLabel")}
      <span className="sr-only"> ({t("nouvelOnglet")})</span>
      <svg aria-hidden="true" width="11" height="11" viewBox="0 0 11 11" className="rtl:-scale-x-100">
        <path d="M2 9L9 2M3.5 2H9V7.5" fill="none" stroke="currentColor" strokeWidth="1" />
      </svg>
    </a>
  );
}
