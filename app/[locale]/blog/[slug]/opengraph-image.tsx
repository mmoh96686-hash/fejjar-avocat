import { imagePartage, OG_SIZE, OG_TYPE } from "@/lib/og";
import type { Locale } from "@/i18n/routing";
import { getPostBySlug } from "@/lib/blog";
export const size = OG_SIZE;
export const contentType = OG_TYPE;
export const alt = "Maître Abdelkader Fejjar — Avocat au Barreau de Casablanca";

export default async function Image({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  const post = getPostBySlug(locale as Locale, slug);
  // un article servi en français sur /en ou /ar garde son titre français
  return imagePartage(post?.isFallback ? "fr" : locale, post?.title ?? slug);
}
