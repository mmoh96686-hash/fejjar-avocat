import { makeRouteHandler } from "@keystatic/next/route-handler";
import config from "../../../../keystatic.config";
import { adminEnLigne } from "@/lib/admin";

/*
  En production, l'administration n'écrit que par GitHub (connexion obligatoire).
  Tant que les clés KEYSTATIC_* ne sont pas posées sur Vercel, l'API reste fermée :
  personne ne peut écrire dans les fichiers du serveur en mode « local ».
*/
const ouvert = process.env.NODE_ENV !== "production" || adminEnLigne;

const handler = makeRouteHandler({ config });
const ferme = () => new Response("Not found", { status: 404 });

export const GET = ouvert ? handler.GET : ferme;
export const POST = ouvert ? handler.POST : ferme;
