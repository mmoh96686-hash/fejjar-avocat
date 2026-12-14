import { notFound } from "next/navigation";

/** Toute adresse inconnue sous une langue mène à la page 404 du site (next-intl). */
export default function PageInconnue() {
  notFound();
}
