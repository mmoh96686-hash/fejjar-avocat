---
version: 1
slug: "app-locale-page-tsx"
primary_target: "app/[locale]/page.tsx"
related_targets: []
---

## Portée

Page d'accueil (`app/[locale]/page.tsx`), mode Persuade. Les mêmes en-tête et pied de page servent à tout le site. Les autres pages passeront dans ce monde lors de tâches ultérieures.

Cette direction remplace la « Façade Art déco » (refusée par le propriétaire le 9 décembre 2026 : concept, ornement, manque de prestige, typographie et couleurs). La version refusée est sauvegardée dans `_prive/sauvegarde-facade-art-deco/`.

## Direction contract

THESIS: Solennel. Le site se présente comme le papier à en-tête d'une étude d'avocat : le nom en grand caractère classique sur fond noir, le titre en français et en arabe, et rien qui ne soit nécessaire. Le prestige vient de l'échelle, du noir et de la retenue, pas d'un décor ni d'un thème.

OWN-WORLD: Noir #0C0C0C dominant, ivoire #F4F2ED pour les sections de lecture, or #C2A165 sur noir. Les gris sont des teintes opaques (#B8B3A8 sur noir, #57534B sur ivoire), jamais de transparence. Libre Caslon Display pour le nom et les titres, Libre Caslon Text pour le texte et les capitales espacées des libellés. En arabe, Amiri pour les titres et Noto Naskh Arabic pour le texte. Filets d'un pixel seulement. Ni carte, ni ombre, ni dégradé, ni icône décorative, ni ornement. L'or sert à l'action principale (« Appeler le cabinet »), à l'état actif, au filet sous le nom et au téléphone de l'en-tête.

STORY: Le visiteur voit d'abord qui (Maître Abdelkader Fejjar, avocat au Barreau de Casablanca), puis comment joindre le cabinet, puis les domaines traités ; il lit ensuite le cabinet, la méthode, les questions et les publications, et termine sur les coordonnées.

FIRST VIEWPORT: En-tête noir : monogramme FA, nom en capitales espacées, navigation, langues, téléphone en or. Dessous, sur fond noir, deux colonnes :
- **à gauche,** le nom « Maître / Abdelkader Fejjar » en Caslon Display d'environ 92 px, un court filet or, « Avocat au Barreau de Casablanca » et sa version arabe, une phrase d'accueil sobre, puis le bouton or « Appeler le cabinet » avec le numéro et le lien « Écrire au cabinet » ;
- **à droite,** l'emplacement du portrait en noir et blanc. Tant que le portrait n'est pas fourni, cet emplacement porte la fiche du cabinet (adresse et étage, horaires, e-mail, langues), sans texte d'attente.

Au bas de l'écran, un bandeau noir liste les domaines d'intervention en liens.

Interaction signature : aucune animation de décor. L'unique moment est l'apparition du nom à l'ouverture (fondu court, sans déplacement), désactivée en mouvement réduit.

FORM: Solennel, papier à en-tête d'étude d'avocat. Tour de relance 1, registre « plus classique », piste A choisie par le propriétaire. seed:d23e673907b5c28f

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Décisions du propriétaire (9 décembre 2026)

- **Direction :** piste A « Solennel », choisie parmi trois maquettes (A Solennel, B Institutionnel, C Partagé).
- **Action principale :** contacter le cabinet. Le formulaire et WhatsApp restent sur la page Contact.
- **WhatsApp :** un lien direct, sans assistant scripté ni bulle flottante.
- **Langues :** français, puis anglais (à créer plus tard), puis arabe.
- **Contenus retirés de l'accueil :** les chiffres non vérifiés.
- **Formules sobres :** pas de « Ce qui distingue », pas de « 24 heures ouvrées », pas de « dès aujourd'hui ».

## Questions ouvertes

- Portrait noir et blanc et photos du cabinet : à fournir.
- Monogramme FA simplifié : à valider.
- Textes de présentation du cabinet (about.p1, whyUs) : reformulation sobre proposée, en attente de validation.
