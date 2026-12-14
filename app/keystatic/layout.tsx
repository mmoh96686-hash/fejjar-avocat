import type { Metadata } from "next";
import KeystaticApp from "./keystatic";

export const metadata: Metadata = {
  title: "Administration des articles",
  robots: { index: false, follow: false },
};

/** Une mise en page à part : l'espace d'administration n'a ni l'en-tête ni le pied du site. */
export default function Layout() {
  return (
    <html lang="fr">
      <body>
        <KeystaticApp />
      </body>
    </html>
  );
}
