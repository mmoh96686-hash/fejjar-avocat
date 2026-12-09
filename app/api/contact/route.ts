import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { contactSchema } from "@/lib/schema";
import { CABINET } from "@/lib/constants";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Données invalides", issues: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const { nom, email, telephone, objet, domaine, message, societe } = parsed.data;

    // Protection anti-spam : un champ honeypot rempli signale un robot.
    // On répond succès pour ne pas révéler la détection, sans envoyer d'e-mail.
    if (societe) {
      return NextResponse.json({ ok: true });
    }

    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      // Fail gracefully in environments without an API key configured yet.
      console.error("RESEND_API_KEY manquante — email non envoyé.");
      return NextResponse.json(
        { error: "Configuration serveur incomplète." },
        { status: 500 }
      );
    }

    const resend = new Resend(apiKey);

    // The sender's domain must be verified in the Resend account (DNS
    // records), otherwise Resend rejects the message. Overridable without a
    // code change through CONTACT_FROM_EMAIL.
    const from =
      process.env.CONTACT_FROM_EMAIL ??
      "Site Cabinet Fejjar <site@avocat-fejjar.com>";

    // Resend does not throw on failure: it returns `{ error }`. Ignoring it
    // would show the visitor a success message for an e-mail never sent.
    const { error: sendError } = await resend.emails.send({
      from,
      to: CABINET.email,
      replyTo: email,
      subject: `Demande de rendez-vous — ${objet} — ${nom}`,
      text: [
        `Nom complet : ${nom}`,
        `Téléphone : ${telephone}`,
        `E-mail : ${email}`,
        `Objet : ${objet}`,
        `Domaine juridique : ${domaine}`,
        "",
        "Message :",
        message,
      ].join("\n"),
    });

    if (sendError) {
      // Log the provider's error only, never the visitor's data.
      console.error("Envoi Resend refusé :", {
        name: sendError.name,
        message: sendError.message,
      });
      return NextResponse.json(
        { error: "Envoi impossible pour le moment." },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Erreur serveur." }, { status: 500 });
  }
}
