import { existsSync } from "node:fs";
import path from "node:path";

/** Le portrait professionnel du Maître : il suffit de déposer ce fichier pour qu'il s'affiche. */
export const PORTRAIT = "/assets/img/portrait-maitre.webp";

/** Vrai dès que la photo du Maître est déposée dans public/. */
export function aPortrait(): boolean {
  return existsSync(path.join(process.cwd(), "public", PORTRAIT));
}
