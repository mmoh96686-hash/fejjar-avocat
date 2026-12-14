import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { buildPageMetadata } from "@/lib/seo";
import { lp } from "@/lib/paths";
import { PageHead } from "@/components/site/PageHead";
import { FilAriane } from "@/components/site/FilAriane";
import { Fleche } from "@/components/site/Fleche";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "faqPage" });
  return buildPageMetadata({
    locale,
    pathname: "/faq",
    title: t("title"),
    description: t("description"),
  });
}

export default async function FAQPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);

  const t = await getTranslations("faqPage");
  const ts = await getTranslations("site");
  const tRoot = await getTranslations();
  const items = tRoot.raw("faqItems") as { q: string; a: string }[];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <div className="page">
      <FilAriane locale={locale} etapes={[{ cle: "nav.questions", chemin: "/faq" }]} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <div className="wrap">
        <PageHead titre={t("title")} />
        <div className="page-split">
          <div className="main-col faq">
            {items.map((it) => (
              <div className="faq__item" key={it.q}>
                <h2>{it.q}</h2>
                <p>{it.a}</p>
              </div>
            ))}
          </div>
          <aside className="side-col">
            <p className="t-lead">{t("description")}</p>
            <div className="btn-row">
              <a className="btn btn--primary" href={lp(locale, "/contact")}>
                {ts("action")}
                <Fleche />
              </a>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
