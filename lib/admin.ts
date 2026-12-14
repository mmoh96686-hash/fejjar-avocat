/**
 * L'espace d'administration est « en ligne » (enregistrement dans GitHub) dès que l'une de
 * ces variables est posée. Une seule règle, partagée par la configuration Keystatic et
 * par son API, pour qu'elles ne se contredisent jamais.
 */
export const adminEnLigne =
  process.env.NEXT_PUBLIC_KEYSTATIC_STORAGE === "github" || Boolean(process.env.NEXT_PUBLIC_KEYSTATIC_GITHUB_APP_SLUG);
