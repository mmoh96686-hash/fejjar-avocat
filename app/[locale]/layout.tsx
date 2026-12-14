import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { NextIntlClientProvider } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import "./globals.css";
import { Header } from "@/components/site/Header";
import { OG_LOCALE } from "@/lib/seo";
import { RetourHaut } from "@/components/site/RetourHaut";
import { BarreAction } from "@/components/site/BarreAction";
import { Analytics } from "@vercel/analytics/next";
import { Footer } from "@/components/site/Footer";
import { KitScripts } from "@/components/site/KitScripts";
import { CABINET, getCabinetName } from "@/lib/constants";
import { routing, type Locale } from "@/i18n/routing";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
  themeColor: "#181613",
  viewportFit: "cover",
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });

  const path = "";
  const languages = Object.fromEntries(
    routing.locales.map((l) => [
      l,
      `${CABINET.siteUrl}${l === routing.defaultLocale ? "" : `/${l}`}${path}`,
    ])
  );
  languages["x-default"] = `${CABINET.siteUrl}${path}`;

  return {
    metadataBase: new URL(CABINET.siteUrl),
    title: {
      default: t("titleDefault"),
      template: t("titleTemplate"),
    },
    description: t("description"),
    keywords: t.raw("keywords") as string[],
    authors: [{ name: getCabinetName(locale) }],
    icons: {
      icon: "/icon.png",
      apple: "/apple-icon.png",
    },
    // Le système visuel lit ces deux balises : un cabinet (service), photographies et aplats.
    other: { "site-kind": "other", "page-type": "service" },
    openGraph: {
      type: "website",
      locale: OG_LOCALE[locale] ?? "fr_MA",
      url: languages[locale],
      siteName: getCabinetName(locale),
      title: t("titleDefault"),
      description: t("ogDescription"),
    },
    twitter: {
      card: "summary_large_image",
      title: t("titleDefault"),
      description: t("ogDescription"),
    },
    alternates: {
      canonical: languages[locale],
      languages,
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

// L'entrée du héros (motion.js) et la garde des moments, posées avant le premier rendu :
// les mots du héros attendent le script, et s'affichent d'eux-mêmes après 700 ms s'il tarde.
const AVANT_RENDU =
  "document.documentElement.classList.add('m-enter','mo-js');" +
  "setTimeout(function(){document.documentElement.classList.add('m-enter-done')},700);" +
  "setTimeout(function(){document.documentElement.classList.add('mo-safe')},2500);" +
  // les préférences du visiteur (components/site/Preferences.tsx), posées avant le premier affichage
  "try{var p=JSON.parse(localStorage.getItem('fejjar-prefs')||'{}'),d=document.documentElement,th=p.theme||'systeme'," +
  "c=th==='clair'||(th==='systeme'&&matchMedia('(prefers-color-scheme: light)').matches);" +
  "d.setAttribute('data-theme',c?'light':'dark');if(p.texte==='grand')d.setAttribute('data-texte','grand');" +
  "if(p.anim==='off')d.setAttribute('data-motion','off');" +
  "if(c){var m=document.querySelector('meta[name=theme-color]');if(m)m.setAttribute('content','#f4efe6');}}catch(e){}";

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();

  // Enables static rendering for this locale's request-scoped content.
  setRequestLocale(locale as Locale);

  const dir = locale === "ar" ? "rtl" : "ltr";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Attorney",
    name: getCabinetName(locale),
    image: `${CABINET.siteUrl}/images/og-cover.jpg`,
    url: CABINET.siteUrl,
    telephone: CABINET.telephoneHref.replace("tel:", ""),
    email: CABINET.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: CABINET.adresse,
      addressLocality: "Casablanca",
      addressCountry: "MA",
    },
    areaServed: "Casablanca, Maroc",
    // les langues d'échange réelles du cabinet (pas de tarif : rien n'est indiqué sur le site)
    availableLanguage: ["ar", "fr"],
    logo: `${CABINET.siteUrl}/images/logo.png`,
  };

  return (
    <html
      lang={locale}
      dir={dir}
      data-type="service"
      data-radius="soft"
      data-buttons="block"
      data-motion=""
      suppressHydrationWarning
    >
      <body suppressHydrationWarning>
        {/* Le système visuel (public/assets), dans l'ordre du kit, puis la feuille du site. */}
        <link rel="stylesheet" href="/assets/system.css" precedence="kit" />
        <link rel="stylesheet" href="/assets/ui/cards.css" precedence="kit" />
        <link rel="stylesheet" href="/assets/motion/motion.css" precedence="kit" />
        <link rel="stylesheet" href="/assets/layout/layout.css" precedence="kit" />
        <link rel="stylesheet" href="/assets/site.css" precedence="site" />
        <script dangerouslySetInnerHTML={{ __html: AVANT_RENDU }} />
        <NextIntlClientProvider>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
          />
          <Header />
          <main id="top">{children}</main>
          <Footer />
          <RetourHaut />
        {/* mesure d'audience sans cookie ni donnée personnelle (activée dans le tableau de bord Vercel) */}
        <Analytics />
          <BarreAction />
          <KitScripts />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
