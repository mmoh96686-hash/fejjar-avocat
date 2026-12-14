"use client";

import { useEffect, useState } from "react";
import clsx from "clsx";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/routing";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";
import { Monogramme } from "@/components/ui/Monogramme";
import { CABINET } from "@/lib/constants";

/*
 * En-tête noir, commun à tout le site : le monogramme et le nom, la
 * navigation, les langues et le téléphone du cabinet en or.
 */
export function Header() {
  const [ouvert, setOuvert] = useState(false);
  const pathname = usePathname();
  const t = useTranslations("nav");
  const tHeader = useTranslations("header");
  const tNom = useTranslations("accueil.ouverture");

  const nom = `${tNom("maitre")} ${tNom("nomLigne1")} ${tNom("nomLigne2")}`;

  const NAV = [
    { href: "/cabinet", label: t("cabinet") },
    { href: "/domaines", label: t("domainesCourt") },
    { href: "/blog", label: t("blog") },
    { href: "/faq", label: t("faq") },
    { href: "/contact", label: t("contact") },
  ];

  const estActif = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  useEffect(() => {
    if (!ouvert) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOuvert(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [ouvert]);

  return (
    <header className="sur-noir sticky top-0 z-50 border-b border-trait-noir">
      <div className="mx-auto flex h-[var(--hauteur-entete)] w-full max-w-[90rem] items-center justify-between gap-6 px-5 sm:px-8 lg:px-12 xl:px-[4.5rem]">
        <Link href="/" onClick={() => setOuvert(false)} className="flex min-w-0 items-center gap-4" aria-label={nom}>
          <Monogramme />
          {/* Entre 1024 et 1279 px, le menu, les langues et le téléphone occupent toute la largeur : le nom n'y figure pas. */}
          <span className="capitales hidden truncate sm:inline lg:hidden">{nom}</span>
          <span className="capitales hidden flex-col leading-snug xl:flex">
            <span>{tNom("maitre")}</span>
            <span>
              {tNom("nomLigne1")} {tNom("nomLigne2")}
            </span>
          </span>
        </Link>

        <nav aria-label={tHeader("menu")} className="hidden lg:block">
          <ul className="flex items-center gap-7 min-[90rem]:gap-10">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={estActif(item.href) ? "page" : undefined}
                  className="capitales inline-flex min-h-11 items-center whitespace-nowrap"
                >
                  <span
                    className={clsx(
                      "border-b pb-1 transition-colors",
                      estActif(item.href) ? "border-or" : "border-transparent hover:border-ivoire"
                    )}
                  >
                    {item.label}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden items-center gap-6 lg:flex">
          <LanguageSwitcher compact />
          <a
            href={CABINET.telephoneHref}
            aria-label={tHeader("appelerAria", { numero: CABINET.telephone })}
            className="chiffres inline-flex min-h-11 items-center whitespace-nowrap text-lg tracking-[0.05em] text-or hover:underline"
          >
            <bdi dir="ltr">{CABINET.telephone}</bdi>
          </a>
        </div>

        <div className="flex items-center gap-1 lg:hidden">
          <a
            href={CABINET.telephoneHref}
            aria-label={tHeader("appelerAria", { numero: CABINET.telephone })}
            className="inline-flex size-11 items-center justify-center text-or"
          >
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25">
              <path d="M5 3.5h3.2l1.6 4.4-2.2 1.5a11.5 11.5 0 0 0 7 7l1.5-2.2 4.4 1.6V19a1.5 1.5 0 0 1-1.5 1.5A16.5 16.5 0 0 1 3.5 5 1.5 1.5 0 0 1 5 3.5Z" />
            </svg>
          </a>
          <button
            type="button"
            aria-label={ouvert ? tHeader("closeMenu") : tHeader("openMenu")}
            aria-expanded={ouvert}
            aria-controls="menu-mobile"
            onClick={() => setOuvert((v) => !v)}
            className="inline-flex size-11 items-center justify-center"
          >
            <span aria-hidden="true" className="relative block h-3 w-6">
              <span
                className={clsx(
                  "absolute inset-x-0 top-0 border-t border-current transition-transform duration-300",
                  ouvert && "translate-y-[5.5px] rotate-45"
                )}
              />
              <span
                className={clsx(
                  "absolute inset-x-0 bottom-0 border-t border-current transition-transform duration-300",
                  ouvert && "-translate-y-[5.5px] -rotate-45"
                )}
              />
            </span>
          </button>
        </div>
      </div>

      {ouvert && (
        <div id="menu-mobile" className="border-t border-trait-noir lg:hidden">
          <nav aria-label={tHeader("menu")} className="px-5 pb-8 pt-2 sm:px-8">
            <ul>
              {NAV.map((item) => (
                <li key={item.href} className="border-b border-trait-noir">
                  <Link
                    href={item.href}
                    onClick={() => setOuvert(false)}
                    aria-current={estActif(item.href) ? "page" : undefined}
                    className={clsx(
                      "font-display flex min-h-14 items-center text-[1.625rem]",
                      estActif(item.href) && "text-or"
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <LanguageSwitcher />
              <a
                href={CABINET.telephoneHref}
                aria-label={tHeader("appelerAria", { numero: CABINET.telephone })}
                className="chiffres inline-flex min-h-11 items-center text-lg tracking-[0.05em] text-or"
              >
                <bdi dir="ltr">{CABINET.telephone}</bdi>
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
