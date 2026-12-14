import { getTranslations } from "next-intl/server";
import { imagePartage, OG_SIZE, OG_TYPE } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = OG_TYPE;
export const alt = "Maître Abdelkader Fejjar — Avocat au Barreau de Casablanca";

export default async function Image({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "politiqueConfidentialite" });
  return imagePartage(locale, t("title"));
}
