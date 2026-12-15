import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { Marked } from "marked";
import type { Locale } from "@/i18n/routing";

const DIRS: Record<Locale, string> = {
  fr: path.join(process.cwd(), "content/blog"),
  en: path.join(process.cwd(), "content/blog-en"),
  ar: path.join(process.cwd(), "content/blog-ar"),
};

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  domaine: string;
  /** Date de la dernière mise à jour du contenu, si elle diffère de la publication. */
  updated?: string;
  /** « guide » pour un guide pratique, « article » sinon. */
  type: "article" | "guide";
  /** Durée de lecture estimée, en minutes (200 mots par minute). */
  minutes: number;
  content: string;
  /** True when this post is served in French because no translation exists yet in this language. */
  isFallback: boolean;
  /** Écrit directement dans cette langue, sans version française (souhait du 14/12/2026 : le Maître
   *  peut publier un article en arabe seulement). */
  sansFrancais?: boolean;
};

function readDir(dir: string) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).filter((f) => f.endsWith(".mdx"));
}

/** Keystatic écrit les dates sans guillemets : gray-matter en fait des objets Date. */
function jour(v: unknown): string {
  return v instanceof Date ? v.toISOString().slice(0, 10) : String(v);
}

function readPost(dir: string, file: string) {
  const slug = file.replace(/\.mdx$/, "");
  const raw = fs.readFileSync(path.join(dir, file), "utf-8");
  const { data, content } = matter(raw);
  const mots = content.split(/\s+/).filter(Boolean).length;
  return {
    slug,
    title: data.title as string,
    excerpt: data.excerpt as string,
    date: jour(data.date),
    domaine: data.domaine as string,
    updated: data.updated ? jour(data.updated) : undefined,
    type: (data.type === "guide" ? "guide" : "article") as "article" | "guide",
    minutes: Math.max(1, Math.round(mots / 200)),
    // un brouillon (draft: true) reste invisible sur le site tant qu'il n'est pas relu et publié
    draft: data.draft === true,
    content,
  };
}

/** All posts for a locale. Falls back to the French post (flagged) when missing in Arabic. */
export function getAllPosts(locale: Locale): BlogPost[] {
  const frFiles = readDir(DIRS.fr);
  const traduits = new Set(locale === "fr" ? [] : readDir(DIRS[locale]).map((f) => f.replace(/\.mdx$/, "")));

  const posts: (ReturnType<typeof readPost> & { isFallback: boolean; sansFrancais?: boolean })[] = frFiles.flatMap((file) => {
    const slug = file.replace(/\.mdx$/, "");
    const fr = readPost(DIRS.fr, file);
    if (fr.draft) return [];
    if (locale !== "fr" && traduits.has(slug)) {
      const traduit = readPost(DIRS[locale], `${slug}.mdx`);
      // une traduction en brouillon : on garde le français, signalé
      if (!traduit.draft) return [{ ...traduit, isFallback: false }];
    }
    return [{ ...fr, isFallback: locale !== "fr" }];
  });

  // les articles écrits seulement dans cette langue (aucun fichier français de même adresse)
  const frSlugs = new Set(frFiles.map((f) => f.replace(/\.mdx$/, "")));
  if (locale !== "fr") {
    for (const file of readDir(DIRS[locale])) {
      if (frSlugs.has(file.replace(/\.mdx$/, ""))) continue;
      const seul = readPost(DIRS[locale], file);
      if (!seul.draft) posts.push({ ...seul, isFallback: false, sansFrancais: true });
    }
  }

  return posts
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    .map(({ draft, ...p }) => p)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

/** Un article publié dans une autre langue, sans version dans celle-ci (pour renvoyer vers la liste). */
export function existeAilleurs(slug: string): boolean {
  return (["en", "ar"] as const).some((l) => getAllPosts(l).some((p) => p.slug === slug && p.sansFrancais));
}

export function getPostBySlug(locale: Locale, slug: string): BlogPost | undefined {
  return getAllPosts(locale).find((p) => p.slug === slug);
}

/** Jusqu'à trois articles à lire ensuite : le même domaine d'abord, puis les plus récents. */
export function getRelated(locale: Locale, post: BlogPost, max = 3): BlogPost[] {
  const autres = getAllPosts(locale).filter((p) => p.slug !== post.slug);
  const proches = autres.filter((p) => p.domaine === post.domaine);
  return [...proches, ...autres.filter((p) => p.domaine !== post.domaine)].slice(0, max);
}

/**
 * Le rendu des articles : le Markdown normal (titres, gras, listes, liens), mais tout HTML
 * brut est affiché comme du texte, et un lien ou une image n'est gardé que s'il mène vers
 * https, mailto, tel ou une page du site (pas de javascript: ni de data:, relecture « conseil »
 * du 15/12/2026). Un article modifié depuis l'admin ne peut donc pas glisser de script sur le site.
 */
const echapper = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const ADRESSE_SURE = /^(https?:\/\/|mailto:|tel:|\/(?!\/)|#)/i;
const sure = (url: string) => ADRESSE_SURE.test(url.trim());
const rendu = new Marked({
  renderer: {
    html(token) {
      return echapper(token.text);
    },
    link(token) {
      const texte = this.parser.parseInline(token.tokens);
      if (!sure(token.href)) return texte;
      const externe = /^https?:\/\//i.test(token.href.trim());
      const titre = token.title ? ` title="${echapper(token.title)}"` : "";
      const cible = externe ? ' target="_blank" rel="noopener noreferrer"' : "";
      return `<a href="${echapper(token.href.trim())}"${titre}${cible}>${texte}</a>`;
    },
    image(token) {
      if (!sure(token.href)) return echapper(token.text);
      return `<img src="${echapper(token.href.trim())}" alt="${echapper(token.text)}" loading="lazy">`;
    },
  },
});

export function renderMarkdown(md: string): string {
  return rendu.parse(md, { async: false }) as string;
}

export function formatDate(date: string, locale: Locale): string {
  return new Date(date).toLocaleDateString(locale === "ar" ? "ar-MA" : locale === "en" ? "en-GB" : "fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
