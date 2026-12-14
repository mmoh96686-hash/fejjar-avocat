import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { contactSchema } from "@/lib/schema";
import { CABINET } from "@/lib/constants";

/*
  Anti-spam sans service extérieur, en trois couches :
  1. le champ piège « societe » (invisible pour un visiteur) ;
  2. le temps de remplissage : moins de 3 secondes, c'est un robot ;
  3. au plus 5 demandes par adresse IP en 10 minutes (mémoire de l'instance :
     une protection de base, qui suffit pour le trafic d'un cabinet).
  Dans les cas 1 et 2, on répond « reçu » sans rien envoyer, pour ne pas
  apprendre au robot qu'il a été repéré.
*/
const DELAI_MIN_MS = 3000;
const FENETRE_MS = 10 * 60 * 1000;
const MAX_PAR_FENETRE = 5;
const envois = new Map<string, number[]>();

function tropDEnvois(ip: string): boolean {
  const maintenant = Date.now();
  const recents = (envois.get(ip) ?? []).filter((t) => maintenant - t < FENETRE_MS);
  if (recents.length >= MAX_PAR_FENETRE) {
    envois.set(ip, recents);
    return true;
  }
  recents.push(maintenant);
  envois.set(ip, recents);
  // ménage : la table ne grossit pas sans fin
  if (envois.size > 5000) {
    for (const [cle, liste] of envois) if (liste.every((t) => maintenant - t >= FENETRE_MS)) envois.delete(cle);
  }
  return false;
}

/**
 * L'e-mail de confirmation envoyé au visiteur, dans sa langue. Son texte est FIXE :
 * il ne reprend rien de ce que le visiteur a tapé, pour qu'un robot ne puisse pas
 * s'en servir pour faire passer son propre message à un tiers depuis l'adresse du cabinet.
 */
function confirmation(langue: "fr" | "en" | "ar") {
  const signature = [
    "",
    "—",
    `${CABINET.nom}`,
    langue === "en" ? "Lawyer at the Casablanca Bar" : langue === "ar" ? "محام بهيئة الدار البيضاء" : CABINET.titre,
    CABINET.adresse,
    `${CABINET.telephone} · ${CABINET.siteUrl.replace("https://", "")}`,
  ];
  if (langue === "en") {
    return {
      subject: `We have received your request — ${CABINET.nom}`,
      text: [
        "Hello,",
        "",
        `The firm of ${CABINET.nom} has received your request. The firm will contact you as soon as possible, usually within 24 working hours, to set the date of the first meeting.`,
        "",
        `If you need to add anything, you can call ${CABINET.telephone}, Monday to Friday, 9 a.m. to 5 p.m.`,
        "",
        "This email is sent automatically. Please do not reply to it with documents or confidential information: they will be reviewed during the meeting.",
        ...signature,
      ].join("\n"),
    };
  }
  if (langue === "ar") {
    return {
      subject: `تم استلام طلبكم — ${CABINET.nomAr}`,
      text: [
        "مرحبًا،",
        "",
        `توصّل مكتب ${CABINET.nomAr} بطلبكم. سيتصل بكم المكتب في أقرب الآجال، عادةً داخل 24 ساعة عمل، لتحديد موعد اللقاء الأول.`,
        "",
        `لأي إضافة، يمكنكم الاتصال بالرقم ${CABINET.telephone}، من الاثنين إلى الجمعة، من 9 صباحًا إلى 5 مساءً.`,
        "",
        "هذه الرسالة مرسلة آليًا. المرجو عدم الرد عليها بوثائق أو معلومات سرية: سيتم الاطلاع عليها خلال اللقاء.",
        ...signature,
      ].join("\n"),
    };
  }
  return {
    subject: `Votre demande a bien été reçue — ${CABINET.nom}`,
    text: [
      "Bonjour,",
      "",
      `Le cabinet de ${CABINET.nom} a bien reçu votre demande. Il vous recontactera dans les meilleurs délais, généralement sous 24 heures ouvrées, pour fixer la date du premier entretien.`,
      "",
      `Pour toute précision, vous pouvez appeler le ${CABINET.telephone}, du lundi au vendredi, de 9 h à 17 h.`,
      "",
      "Cet e-mail est envoyé automatiquement. Merci de ne pas y répondre avec des pièces ou des informations confidentielles : elles seront examinées lors de l'entretien.",
      ...signature,
    ].join("\n"),
  };
}

/** Un objet d'e-mail tient sur une ligne. */
const uneLigne = (s: string) => s.replace(/[\r\n]+/g, " ").slice(0, 150);

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      // pas de détail : il décrirait les règles du formulaire à un robot
      return NextResponse.json({ error: "Données invalides" }, { status: 400 });
    }

    // Seules les demandes bien formées comptent : un visiteur qui se trompe
    // plusieurs fois de suite n'est pas bloqué pour autant.
    const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || req.headers.get("x-real-ip") || "inconnue";
    if (tropDEnvois(ip)) {
      return NextResponse.json({ error: "Trop de demandes. Merci de réessayer plus tard." }, { status: 429 });
    }

    const { nom, email, telephone, objet, domaine, message, societe, langue, delai } = parsed.data;

    // Protection anti-spam : un champ honeypot rempli signale un robot.
    // On répond succès pour ne pas révéler la détection, sans envoyer d'e-mail.
    if (societe) {
      return NextResponse.json({ ok: true });
    }
    // Rempli trop vite, ou sans mesure de temps (le formulaire du site l'envoie
    // toujours) : un robot. Même réponse silencieuse.
    if (delai === undefined || delai < DELAI_MIN_MS) {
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
      ...(email ? { replyTo: email } : {}),
      subject: `Demande de rendez-vous — ${uneLigne(objet || domaine)} — ${uneLigne(nom)}`,
      text: [
        `Nom complet : ${nom}`,
        `Téléphone : ${telephone}`,
        `E-mail : ${email || "(non communiqué — rappeler par téléphone)"}`,
        `Objet : ${objet || "(non précisé)"}`,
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

    // L'accusé de réception au visiteur, dans sa langue. Son échec n'annule pas
    // la demande, déjà transmise au cabinet : on le note seulement.
    // Seulement si le visiteur a donné un e-mail.
    if (email) {
      const accuse = confirmation(langue ?? "fr");
      const { error: accuseError } = await resend.emails.send({
        from,
        to: email,
        replyTo: CABINET.email,
        subject: accuse.subject,
        text: accuse.text,
      });
      if (accuseError) {
        console.error("Accusé de réception non envoyé :", { name: accuseError.name, message: accuseError.message });
      }
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Erreur serveur." }, { status: 500 });
  }
}
