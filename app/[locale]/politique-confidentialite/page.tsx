import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { buildPageMetadata } from "@/lib/seo";
import { PageHead } from "@/components/site/PageHead";
import { FilAriane } from "@/components/site/FilAriane";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "politiqueConfidentialite" });
  return buildPageMetadata({
    locale,
    pathname: "/politique-confidentialite",
    title: t("title"),
    description: t("donneesText"),
    noIndex: true,
  });
}

export default async function PolitiqueConfidentialitePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);

  const t = await getTranslations("politiqueConfidentialite");
  const parties = ["donnees", "finalite", "destinataires", "duree", "droits", "whatsapp", "cookies", "securite"] as const;

  return (
    <div className="page">
      <FilAriane locale={locale} etapes={[{ cle: "footer.confidentialite", chemin: "/politique-confidentialite" }]} />
      <div className="wrap">
        <PageHead titre={t("title")} />
        <div className="prose">
          {parties.map((p) => (
            <section key={p}>
              <h2>{t(`${p}Title`)}</h2>
              <p>{t(`${p}Text`)}</p>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
