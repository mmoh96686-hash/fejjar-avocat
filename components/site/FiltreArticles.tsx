"use client";

import { useState } from "react";

export type CarteArticle = {
  slug: string;
  href: string;
  title: string;
  excerpt: string;
  domaine: string;
  date: string;
  dateTexte: string;
  isFallback: boolean;
};

/**
 * La liste des articles avec un filtre par domaine. Sans JavaScript, tous les
 * articles restent affichés (le filtre n'est qu'un raccourci de lecture).
 */
export function FiltreArticles({ articles, tous, libelle }: { articles: CarteArticle[]; tous: string; libelle: string }) {
  const domaines = [...new Set(articles.map((a) => a.domaine))];
  const [choix, setChoix] = useState<string | null>(null);
  const visibles = choix ? articles.filter((a) => a.domaine === choix) : articles;

  return (
    <>
      {domaines.length > 1 && (
        <div className="filtre-articles" role="group" aria-label={libelle}>
          {[null, ...domaines].map((d) => (
            <button
              key={d ?? "tous"}
              type="button"
              className="filtre-articles__choix"
              aria-pressed={choix === d}
              onClick={() => setChoix(d)}
            >
              {d ?? tous}
            </button>
          ))}
        </div>
      )}
      <ul className="post-list" aria-live="polite">
        {visibles.map((post) => (
          <li key={post.slug}>
            <a className="post-card" href={post.href} lang={post.isFallback ? "fr" : undefined} dir={post.isFallback ? "ltr" : undefined}>
              <span className="t-label">{post.domaine}</span>
              <h2>{post.title}</h2>
              <p>{post.excerpt}</p>
              <time dateTime={post.date}>{post.dateTexte}</time>
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}
