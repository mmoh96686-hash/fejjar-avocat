import { setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { Hero } from "@/components/accueil/Hero";
import { Domaines } from "@/components/accueil/Domaines";
import { Methode } from "@/components/accueil/Methode";
import { Cabinet } from "@/components/accueil/Cabinet";
import { Questions } from "@/components/accueil/Questions";
import { RendezVous } from "@/components/accueil/RendezVous";

/*
  type: service
  deal: hero photo, nav nav-centre, close close-type, footer footer-dark, rhythm dark-band (#cabinet),
        buttons block, mark ring, palette white-link-blue, pairing source-serif, radius soft
  moments: aucun (photos retirées) ; thème noir cassé, poussière dorée et verre sur tout le site
*/
export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);

  return (
    <>
      <Hero />
      <Domaines />
      <Methode />
      <Cabinet />
      <Questions />
      <RendezVous />
    </>
  );
}
