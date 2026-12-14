/**
 * Où l'espace d'administration des articles enregistre son travail. Une seule règle, partagée
 * par la configuration Keystatic et par son API, pour qu'elles ne se contredisent jamais.
 *
 * Choix du propriétaire (14/12/2026) : Keystatic Cloud. Le Maître se connecte sur keystatic.cloud,
 * sans compte GitHub, et ne peut modifier que les articles ; l'accès se donne en l'invitant dans
 * l'équipe Keystatic Cloud. Renseigner ici le projet, sous la forme « equipe/projet » (affiché dans
 * les réglages du projet sur keystatic.cloud). Ce nom n'est pas un secret.
 * Tant qu'il est vide, l'administration ne fonctionne qu'en local (npm run dev) et reste fermée en ligne.
 */
export const PROJET_CLOUD: string = "cabinet-fejjar/fejjar-avocat";

export const adminCloud = PROJET_CLOUD !== "";

/** L'ancien mode GitHub (une GitHub App et quatre clés sur Vercel), gardé en secours. */
export const adminEnLigne =
  !adminCloud &&
  (process.env.NEXT_PUBLIC_KEYSTATIC_STORAGE === "github" || Boolean(process.env.NEXT_PUBLIC_KEYSTATIC_GITHUB_APP_SLUG));
