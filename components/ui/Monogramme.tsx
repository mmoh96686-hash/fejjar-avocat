/*
 * Monogramme FA, simplifié pour le web : les initiales en Caslon de titrage
 * dans un cadre d'un pixel, sans or (l'or reste réservé à l'action). Provisoire : à valider par le propriétaire.
 */
export function Monogramme() {
  return (
    <span
      aria-hidden="true"
      className="inline-grid size-10 flex-none place-items-center border border-doux font-[Libre_Caslon_Display] text-[1.0625rem] leading-none tracking-[0.04em] text-ivoire"
    >
      FA
    </span>
  );
}
