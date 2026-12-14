"use client";

import { useEffect } from "react";

const SCRIPTS = [
  "/assets/system.js",
  "/assets/motion/motion.js",
  "/assets/layout/layout.js",
  "/assets/components/fx-map/mount.js",
];

/**
 * Charge les scripts du système visuel (navigation, survols, entrée du héros,
 * moments) une fois React hydraté : ils modifient le DOM, et les lancer avant
 * l'hydratation ferait diverger le rendu serveur et le rendu client.
 */
export function KitScripts() {
  useEffect(() => {
    for (const src of SCRIPTS) {
      if (document.querySelector(`script[src="${src}"]`)) continue;
      const s = document.createElement("script");
      s.type = "module";
      s.src = src;
      document.body.appendChild(s);
    }
  }, []);
  return null;
}
