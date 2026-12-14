import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { getTranslations } from "next-intl/server";
import { getCabinetName } from "@/lib/constants";

/** Le format des images de partage (Facebook, LinkedIn, WhatsApp, X). */
export const OG_SIZE = { width: 1200, height: 630 };
export const OG_TYPE = "image/png";

const police = (paquet: string, fichier: string) =>
  readFile(path.join(process.cwd(), "node_modules/@fontsource", paquet, "files", fichier));

/**
 * Le moteur d'images (Satori) ne sait pas ordonner un texte de droite à gauche :
 * en arabe, on place nous-mêmes chaque mot, du premier à droite au dernier à gauche.
 */
function Texte({ texte, ar, style }: { texte: string; ar: boolean; style?: React.CSSProperties }) {
  if (!ar) return <div style={{ display: "flex", ...style }}>{texte}</div>;
  // découpe en lignes dans l'ordre de lecture (environ 0,5 em par lettre), puis chaque
  // ligne est écrite mots inversés : à l'écran, le premier mot se retrouve à droite.
  const taille = typeof style?.fontSize === "number" ? style.fontSize : 26;
  const largeur = typeof style?.maxWidth === "number" ? style.maxWidth : 1040;
  const parLigne = Math.max(8, Math.floor(largeur / (taille * 0.5)));
  const lignes: string[][] = [[]];
  for (const mot of texte.split(/\s+/)) {
    const ligne = lignes[lignes.length - 1];
    if (ligne.length && [...ligne, mot].join(" ").length > parLigne) lignes.push([mot]);
    else ligne.push(mot);
  }
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", ...style }}>
      {lignes.map((l, i) => (
        <div key={i} style={{ display: "flex" }}>
          {[...l].reverse().join(" ")}
        </div>
      ))}
    </div>
  );
}

/**
 * L'image de partage d'une page : le noir cassé du site, le monogramme FA, le titre
 * de la page et la mention « Avocat au Barreau de Casablanca ». Construite au moment
 * du build, à partir des textes du site (rien n'est inventé).
 */
export async function imagePartage(locale: string, titre: string) {
  const ar = locale === "ar";
  const t = await getTranslations({ locale, namespace: "header" });
  const [serif, sans, arabe, logo] = await Promise.all([
    police("source-serif-4", "source-serif-4-latin-600-normal.woff"),
    police("libre-franklin", "libre-franklin-latin-500-normal.woff"),
    police("ibm-plex-sans-arabic", "ibm-plex-sans-arabic-arabic-500-normal.woff"),
    readFile(path.join(process.cwd(), "public/assets/img/logo-fa-og.png"), "base64"),
  ]);
  const long = titre.length > 60;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#181613",
          backgroundImage: "radial-gradient(circle at 85% 15%, rgba(210,174,98,0.18), rgba(24,22,19,0) 55%)",
          color: "#f6f2ea",
        }}
      >
        <div style={{ display: "flex", flexDirection: ar ? "row-reverse" : "row", alignItems: "center", gap: 24 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`data:image/png;base64,${logo}`} width={113} height={72} alt="" />
          <div style={{ display: "flex", width: 2, height: 56, background: "rgba(210,174,98,0.5)" }} />
          <Texte texte={t("tagline")} ar={ar} style={{ fontFamily: ar ? "Arabe" : "Sans", fontSize: ar ? 30 : 26, color: "#d2ae62" }} />
        </div>
        <Texte
          texte={titre}
          ar={ar}
          style={{
            fontFamily: ar ? "Arabe" : "Serif",
            fontSize: long ? 56 : 72,
            lineHeight: ar ? 1.5 : 1.15,
            maxWidth: 1000,
            alignSelf: ar ? "flex-end" : "flex-start",
          }}
        />
        <div style={{ display: "flex", flexDirection: ar ? "row-reverse" : "row", justifyContent: "space-between", fontFamily: ar ? "Arabe" : "Sans", fontSize: 26, color: "#a9a296" }}>
          <Texte texte={getCabinetName(locale)} ar={ar} />
          <span style={{ fontFamily: "Sans" }}>avocat-fejjar.com</span>
        </div>
      </div>
    ),
    {
      ...OG_SIZE,
      fonts: [
        { name: "Serif", data: serif, weight: 600, style: "normal" },
        { name: "Sans", data: sans, weight: 500, style: "normal" },
        { name: "Arabe", data: arabe, weight: 500, style: "normal" },
      ],
    }
  );
}
