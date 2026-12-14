import { z } from "zod";

/**
 * Builds the contact-form validation schema. Pass a translator scoped to
 * the `contactForm.errors` namespace to localize validation messages
 * client-side; omitted on the server, where messages are never surfaced
 * to the visitor (client-side validation already ran).
 */
export function buildContactSchema(t?: (key: string) => string) {
  const msg = (key: string, fallback: string) => (t ? t(key) : fallback);

  return z.object({
    // Des longueurs maximales partout : un robot ne peut pas faire transiter un long texte par le site.
    nom: z.string().trim().min(2, msg("nom", "Veuillez indiquer votre nom complet.")).max(100),
    // L'e-mail est facultatif : beaucoup de visiteurs préfèrent être rappelés au téléphone.
    email: z
      .string()
      .trim()
      .max(254)
      .email(msg("email", "Adresse e-mail invalide."))
      .optional()
      .or(z.literal("")),
    telephone: z
      .string()
      .trim()
      .min(8, msg("telephone", "Veuillez indiquer un numéro valide."))
      .max(30)
      .regex(/^[+0-9 ().\-]+$/, msg("telephone", "Veuillez indiquer un numéro valide.")),
    // Facultatif : le domaine et le message disent déjà l'essentiel.
    objet: z.string().trim().max(150).optional().or(z.literal("")),
    domaine: z.string().min(1, msg("domaine", "Veuillez sélectionner un domaine.")).max(100),
    message: z
      .string()
      .trim()
      .min(10, msg("message", "Merci de décrire brièvement votre demande (10 caractères minimum)."))
      .max(5000),
    consentement: z.literal(true, {
      message: msg("consentement", "Le consentement est requis pour être recontacté."),
    }),
    // Champ piège anti-robots : accepté ici, puis écarté en silence par l'API s'il est rempli
    // (refuser la demande dirait au robot quel champ l'a trahi).
    societe: z.string().max(200).optional(),
    // Langue du visiteur (pour l'e-mail de confirmation) et temps passé sur le
    // formulaire en millisecondes (un robot le remplit en moins de 3 secondes).
    langue: z.enum(["fr", "en", "ar"]).optional(),
    delai: z.number().int().nonnegative().optional(),
  });
}

export const contactSchema = buildContactSchema();
export type ContactFormValues = z.infer<typeof contactSchema>;
