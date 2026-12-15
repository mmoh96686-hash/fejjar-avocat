"use client";

import { useLocale, useTranslations } from "next-intl";
import { routing, usePathname } from "@/i18n/routing";
import { lp } from "@/lib/paths";
import { getCabinetName } from "@/lib/constants";
import { Preferences } from "@/components/site/Preferences";

const LIENS = [
  { href: "/cabinet", cle: "nav.cabinet" },
  { href: "/domaines", cle: "nav.domaines" },
  { href: "/blog", cle: "nav.articles" },
  { href: "/faq", cle: "nav.questions" },
  { href: "/contact", cle: "nav.contact" },
] as const;

/** Chaque langue s'annonce dans sa propre langue. */
const NOMS: Record<string, string> = { fr: "Français", en: "English", ar: "العربية" };

/**
 * La barre du site (nav-centre) : le nom à gauche, cinq mots au milieu,
 * la langue et l'action principale à droite. system.js en fait une feuille
 * plein écran sur téléphone.
 */
export function Header() {
  const locale = useLocale();
  const t = useTranslations("site");
  const pathname = usePathname();
  const autres = routing.locales.filter((l) => l !== locale);
  const actuel = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="nav nav--centre">
      <div className="wrap nav__bar">
        <a className="skip-link" href="#top">
          {t("skip")}
        </a>
        <a className="nav__logo" href={lp(locale, "/")}>
          <img className="logo-fa logo-fa--sombre" src="/assets/img/logo-fa.webp" width={48} height={30} alt="" />
          <img className="logo-fa logo-fa--clair" src="/assets/img/logo-fa-clair.webp" width={48} height={30} alt="" />
          {getCabinetName(locale)}
        </a>
        <nav className="nav__links" aria-label={t("nav.principal")}>
          {LIENS.map((l) => (
            <div className="nav__item" key={l.href}>
              <a
                className="nav__link"
                href={lp(locale, l.href)}
                aria-current={actuel(l.href) ? "page" : undefined}
              >
                {t(l.cle)}
              </a>
            </div>
          ))}
          <Preferences />
        </nav>
        <div className="nav__actions">
          {autres.map((autre) => (
            <a
              key={autre}
              // sur téléphone, la langue « de l'autre écriture » reste dans la barre (العربية, ou Français sur /ar)
              className={`nav__link nav__langue${autre === (locale === "ar" ? "fr" : "ar") ? " nav__langue--barre" : ""}`}
              href={lp(autre, pathname)}
              lang={autre}
              hrefLang={autre}
            >
              {NOMS[autre]}
            </a>
          ))}
          <a className="btn btn--primary" href={lp(locale, "/contact")}>
            {t("action")}
          </a>
        </div>
        <button className="nav__toggle" type="button" aria-expanded="false" aria-label={t("nav.menu")}>
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
            <path d="M2 5h14M2 13h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </button>
      </div>
    </header>
  );
}
