"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { useTranslations } from "next-intl";

/** Ce que le visiteur choisit ; gardé dans ce navigateur seulement (aucune donnée envoyée). */
type Prefs = { theme: "sombre" | "clair" | "systeme"; texte: "normal" | "grand"; anim: "on" | "off" };
const CLE = "fejjar-prefs";
const DEFAUT: Prefs = { theme: "systeme", texte: "normal", anim: "on" };

function lire(): Prefs {
  try {
    return { ...DEFAUT, ...JSON.parse(localStorage.getItem(CLE) || "{}") };
  } catch {
    return DEFAUT;
  }
}

/** Le même calcul que le script d'avant rendu (layout.tsx), pour un changement en direct. */
function appliquer(p: Prefs) {
  const d = document.documentElement;
  const clair = p.theme === "clair" || (p.theme === "systeme" && matchMedia("(prefers-color-scheme: light)").matches);
  d.dataset.theme = clair ? "light" : "dark";
  if (p.texte === "grand") d.dataset.texte = "grand";
  else delete d.dataset.texte;
  d.setAttribute("data-motion", p.anim === "off" ? "off" : "");
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", clair ? "#f4efe6" : "#181613");
}

/**
 * « Préférences », à côté des liens de la barre : le thème (sombre, clair ou celui du système, par défaut),
 * la taille du texte et les animations. Un panneau sous le mot sur grand écran, dans le menu sur téléphone.
 */
export function Preferences() {
  const t = useTranslations("site.prefs");
  const [ouvert, setOuvert] = useState(false);
  const [prefs, setPrefs] = useState<Prefs>(DEFAUT);
  const racine = useRef<HTMLDivElement>(null);
  const bouton = useRef<HTMLButtonElement>(null);
  const id = useId();

  // en mode « système », suivre le système quand il change (le choix est relu dans le navigateur)
  useEffect(() => {
    const p = lire();
    if (p.theme !== "systeme") return;
    const mq = matchMedia("(prefers-color-scheme: light)");
    const suivre = () => appliquer(p);
    mq.addEventListener("change", suivre);
    return () => mq.removeEventListener("change", suivre);
  }, [prefs]);

  // fermer d'un clic ailleurs ou avec Échap
  useEffect(() => {
    if (!ouvert) return;
    const dehors = (e: PointerEvent) => {
      if (racine.current && !racine.current.contains(e.target as Node)) setOuvert(false);
    };
    const echap = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOuvert(false);
        bouton.current?.focus();
      }
    };
    document.addEventListener("pointerdown", dehors);
    document.addEventListener("keydown", echap);
    return () => {
      document.removeEventListener("pointerdown", dehors);
      document.removeEventListener("keydown", echap);
    };
  }, [ouvert]);

  const choisir = useCallback(<K extends keyof Prefs>(cle: K, valeur: Prefs[K]) => {
    setPrefs((avant) => {
      const p = { ...avant, [cle]: valeur };
      try {
        localStorage.setItem(CLE, JSON.stringify(p));
      } catch {}
      appliquer(p);
      return p;
    });
  }, []);

  const groupe = <K extends keyof Prefs>(cle: K, titre: string, options: [Prefs[K], string][]) => (
    <fieldset>
      <legend>{titre}</legend>
      <div className="prefs__choix">
        {options.map(([v, libelle]) => (
          <label key={v}>
            <input type="radio" name={`${id}-${cle}`} value={v} checked={prefs[cle] === v} onChange={() => choisir(cle, v)} />
            {libelle}
          </label>
        ))}
      </div>
    </fieldset>
  );

  return (
    <div className="nav__item prefs" ref={racine}>
      <button
        ref={bouton}
        type="button"
        className="nav__link prefs__bouton"
        aria-expanded={ouvert}
        aria-controls={`${id}-panneau`}
        onClick={() => {
          // les choix gardés sont relus à l'ouverture (le rendu serveur ne les connaît pas)
          if (!ouvert) setPrefs(lire());
          setOuvert(!ouvert);
        }}
      >
        <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
          <path d="M2 4.5h7M12 4.5h2M2 11.5h2M7 11.5h7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="10.5" cy="4.5" r="1.6" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="5.5" cy="11.5" r="1.6" fill="none" stroke="currentColor" strokeWidth="1.5" />
        </svg>
        <span className="prefs__mot">{t("titre")}</span>
      </button>
      <div className="prefs__panneau" id={`${id}-panneau`} hidden={!ouvert}>
        {groupe("theme", t("theme"), [["sombre", t("sombre")], ["clair", t("clair")], ["systeme", t("systeme")]])}
        {groupe("texte", t("texte"), [["normal", t("normal")], ["grand", t("grand")]])}
        {groupe("anim", t("anim"), [["on", t("animOui")], ["off", t("animNon")]])}
      </div>
    </div>
  );
}
