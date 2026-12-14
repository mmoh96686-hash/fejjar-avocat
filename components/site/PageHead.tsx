/** L'en-tête d'une page intérieure : un fil d'Ariane facultatif, le h1 et une phrase. */
export function PageHead({
  titre,
  lead,
  retour,
  children,
}: {
  titre: string;
  lead?: string;
  retour?: { href: string; label: string };
  children?: React.ReactNode;
}) {
  return (
    <header className="page-head">
      {retour && (
        <p className="crumb">
          <a href={retour.href}>{retour.label}</a>
        </p>
      )}
      <h1>{titre}</h1>
      {lead && <p>{lead}</p>}
      {children}
    </header>
  );
}
