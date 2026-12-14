"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";

/**
 * Le bouton « Retour en haut » : une petite vitre ronde dans le coin bas, qui n'apparaît qu'une fois
 * le premier écran passé. Le défilement est doux, sauf si le visiteur a réduit les animations.
 */
export function RetourHaut() {
  const t = useTranslations("site");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const voir = () => setVisible(window.scrollY > window.innerHeight * 0.8);
    voir();
    window.addEventListener("scroll", voir, { passive: true });
    return () => window.removeEventListener("scroll", voir);
  }, []);

  const monter = () => {
    const calme =
      document.documentElement.getAttribute("data-motion") === "off" ||
      matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: calme ? "auto" : "smooth" });
    // le clavier repart du haut de la page, comme le regard
    document.querySelector<HTMLElement>(".nav__logo")?.focus({ preventScroll: true });
  };

  return (
    <button
      type="button"
      className="retour-haut"
      data-visible={visible ? "" : undefined}
      aria-label={t("retourHaut")}
      title={t("retourHaut")}
      tabIndex={visible ? 0 : -1}
      aria-hidden={visible ? undefined : true}
      onClick={monter}
    >
      <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
        <path d="M9 14.5V4M4.5 8.5 9 4l4.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  );
}
