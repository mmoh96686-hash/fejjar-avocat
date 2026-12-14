---
name: Cabinet Maître Abdelkader Fejjar
description: Un noir cassé parsemé de poussière d'or, trois vitres dépolies, une mise en page éditoriale entre filets.
colors:
  noir-casse: "#181613"
  surface: "#211e1a"
  pied: "#100f0d"
  encre: "#f6f2ea"
  doux: "#a9a296"
  or: "#d2ae62"
  clair-fond: "#f4efe6"
  clair-surface: "#ebe4d7"
  clair-encre: "#1c1a17"
  clair-doux: "#5b544a"
  clair-or: "#8a6a2a"
typography:
  display:
    fontFamily: "Source Serif 4, Georgia, serif"
    fontWeight: 400
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Libre Franklin, system-ui, sans-serif"
    fontWeight: 400
  label:
    fontFamily: "Libre Franklin, system-ui, sans-serif"
    letterSpacing: "0.08em"
    textTransform: "uppercase"
  display-ar:
    fontFamily: "Noto Naskh Arabic, Source Serif 4, serif"
    letterSpacing: "0"
    lineHeight: 1.35
  body-ar:
    fontFamily: "IBM Plex Sans Arabic, Libre Franklin, sans-serif"
    letterSpacing: "0"
rounded:
  vitre: "12px"
  aucun: "0"
components:
  button-primary-sombre:
    backgroundColor: "{colors.or}"
    textColor: "{colors.noir-casse}"
    rounded: "{rounded.aucun}"
  button-primary-clair:
    backgroundColor: "{colors.clair-encre}"
    textColor: "#ffffff"
    rounded: "{rounded.aucun}"
  vitre:
    rounded: "{rounded.vitre}"
    backdropFilter: "blur(12–16px) saturate(1.2)"
---

# Design System : Cabinet Maître Abdelkader Fejjar

Mis à jour le 14/12/2026 d'après le site tel qu'il est construit (`public/assets/site.css`, chargé
après le kit `system.css`, `ui/cards.css`, `motion/motion.css`, `layout/layout.css`). Ce document
décrit ce qui est livré ; l'ancien système « papier à en-tête » (Libre Caslon, angles vifs, sans
verre) est abandonné.

## Vue d'ensemble

**Idée directrice : « Le bureau du soir ».** Un noir cassé chaud, parsemé d'une fine poussière d'or,
sur lequel trois vitres dépolies portent ce qui compte : l'introduction, la barre du haut, le
formulaire de rendez-vous. Partout ailleurs, une mise en page éditoriale : titres en serif, texte en
sans-serif, listes tenues entre filets fins, or en touche.

Décisions du propriétaire (13/12/2026) : noir cassé et poussière d'or sur tout le site, verre dépoli
aux coins arrondis, logo FA (F blanc, A doré), pas de photographies tant que le client ne les a pas
fournies, mode clair et panneau « Préférences » (thème, taille du texte, animations), thème « Auto »
par défaut. Liberté de design laissée pour le reste.

Relecture « conseil » du 14/12/2026 : le site ne doit pas ressembler à un site généré. D'où les
règles ci-dessous (un seul rayon, l'or sur l'action, pas de cadre vide, pas de répétition).

## Couleurs

### Thème sombre (par défaut)
- **Noir cassé** `#181613` : fond de page, du héros, de la barre du haut.
- **Pied** `#100f0d` : fond du bas de page.
- **Encre** `#f6f2ea` : texte courant et titres.
- **Doux** `#a9a296` : texte secondaire, intitulés.
- **Or** `#d2ae62` : le bouton principal (texte noir cassé dessus, 8,6:1), l'état actif, la marque,
  le lien survolé, la poussière.

### Thème clair (choisi dans « Préférences » ou suivi du système)
- Fond `#f4efe6`, surface `#ebe4d7`, encre `#1c1a17`, doux `#5b544a`.
- Or foncé `#8a6a2a` : filets, état actif, poussière. **Jamais en petit texte** : il n'atteint que
  4,4:1 sur le fond clair.
- Les boutons principaux deviennent noirs (`#1c1a17`, texte blanc).

### Règles
- **L'or va à l'action.** Le bouton « Prendre rendez-vous » est doré sur le sombre. Les numéros
  d'étape, les décors et les fonds ne sont pas dorés.
- **Pas de couleur hors palette** (l'ancien vert du voyant « Ouvert » est remplacé par l'or).

## Typographie

- **Titres :** Source Serif 4, 400, approche -0,02em.
- **Texte :** Libre Franklin.
- **Intitulés de listes de faits :** capitales espacées de 0,08em, en `doux`.
- **Arabe :** Noto Naskh Arabic pour les titres, IBM Plex Sans Arabic pour le texte ; aucun
  espacement de lettres (`html[dir="rtl"] body * { letter-spacing: 0 }`), aucune capitale.
- « rendez‑vous » s'écrit avec un trait d'union insécable (U+2011) dans les titres, pour ne jamais
  être coupé en fin de ligne.
- Numéros de téléphone isolés (`U+2066…U+2069` dans le texte arabe, `.latin` ou `dir="ltr"` sur les
  liens).

## Matières

### La poussière d'or
- Pleine (`--poussiere-doree`) dans le héros seulement.
- Fine (`--poussiere-fine`, deux motifs de 347 et 523 px superposés : la répétition ne se voit pas)
  dans le bas de page et dans les marges des autres pages. **Jamais derrière la colonne de texte** :
  un voile de la couleur du fond couvre les 1 280 px centraux ; sur téléphone, il couvre tout.

### Le verre
- Réservé à **trois surfaces** : le panneau du héros (`.verre-panneau`), la barre du haut (`.nav`),
  le bloc du formulaire (`.verre-bloc`).
- Un dégradé très léger, un filet de 1 px, un reflet intérieur d'un pixel, une ombre portée, un flou
  de 12 à 16 px. Pas de lueur supplémentaire par-dessus.
- Le panneau « Préférences » et le bouton « haut de page » sont des surfaces **pleines**, sans verre.

## Formes

- **Un seul rayon : 12 px** (`--rayon`), pour tout ce qui est arrondi : vitres, portrait, boutons,
  champs, plan, panneau des préférences (`--r-sm`, `--r-md`, `--r-lg` et `--r-btn` en dérivent).
  Seuls les points et le bouton « haut de page » sont ronds ; un élément imbriqué prend
  `--rayon` moins sa marge intérieure.
- Les listes et les onglets sont à angles vifs.
- Pas de pastilles : les filtres du blog sont des onglets soulignés, comme la navigation.
- Les filets font 1 px ; une liste majeure s'ouvre sur un filet plus marqué (`--line-strong`).

## Mise en page

- **Héros : la plaque du cabinet.** Le titre est le nom, comme une plaque ou un papier à en-tête :
  « Maître Abdelkader Fejjar » en grand, « الأستاذ عبد القادر فجار » dessous (l'ordre s'inverse sur
  /ar), puis la qualité « Avocat au Barreau de Casablanca » en petites capitales sous un filet doré.
  Ensuite une phrase d'introduction et deux actions (« Prendre rendez-vous »,
  « Appeler »). À côté, l'emplacement du portrait. **Tant que la photo n'est pas déposée**
  (`public/assets/img/portrait-maitre.webp`), il porte les faits du cabinet (Barreau, adresse,
  horaires, langues ; le Barreau est déjà dans la plaque) en liste entre filets, jamais un cadre
  vide ; sur téléphone, ces faits passent sous les actions. Le dépôt de la photo suffit à la faire
  apparaître (`lib/portrait.ts`) ; les faits restent alors sur /contact.
- **Accueil :** les domaines en grande liste numérotée (01 à 07, nom en serif, matières concrètes,
  public à droite, masqué sur téléphone), la méthode en frise de trois étapes sous son titre sur
  grand écran (verticale sur téléphone), les questions, le rendez-vous (formulaire en verre, plan
  stylisé). Pas de section « Le cabinet » : elle répétait l'introduction.
- **Rien deux fois.** La méthode n'existe que sur l'accueil (la page Cabinet y renvoie) ; les faits
  n'apparaissent que dans l'introduction et sur /contact, avec un seul style d'intitulé (petites
  capitales espacées). La page Cabinet est une colonne de lecture, sans grille de « valeurs » ; elle
  accueillera le parcours du Maître.
- **Demande finale (bas de page) :** le titre et la ligne horaires-téléphone d'un côté, un bouton à sa
  taille de l'autre, jamais étiré sur la largeur.
- **Bas de page :** la demande de rendez-vous finale est masquée sur les pages qui ont déjà un
  formulaire (accueil, contact).

## Composants

- **Boutons :** principal plein (or sur le sombre, noir sur le clair) ; secondaire en lien souligné.
- **Barre du bas (téléphone) :** « Prendre rendez-vous » ; absente de /contact, ancre vers le
  formulaire sur l'accueil.
- **Barre du haut sur téléphone :** le logo et le menu ; le bouton « Prendre rendez-vous » y est
  masqué sous 640 px (la barre du bas le porte).
- **Bouton « haut de page » :** visible après le premier écran, à partir de 640 px seulement.
- **Voyant ouvert / fermé :** calculé à l'heure de Casablanca ; point doré, phrase en `doux` (en
  encre sur le clair).
- **WhatsApp :** lien direct uniquement ; ni bulle flottante, ni « En ligne », ni emoji.

## Mouvement

- Pas d'animation d'entrée du héros (`data-enter="off"`) : le titre s'affiche 2 s plus tôt sur un
  téléphone lent.
- Transitions d'état courtes uniquement ; tout est coupé par « Animations réduites » et par
  `prefers-reduced-motion`.

## À faire et à ne pas faire

### À faire
- N'afficher que des faits vérifiés, à visée informative (loi 66-23, art. 45) : pas de chiffres, de
  témoignages, de tarifs ni d'adjectifs flatteurs.
- Viser WCAG 2.2 AA dans les deux thèmes (contrastes, focus visible, cibles de 44 px sur téléphone).
- Concevoir chaque composant en français, anglais et arabe (RTL) ; ordre des langues : FR, EN, AR.

### À ne pas faire
- Un cadre vide « en attendant une image ».
- Un deuxième rayon d'angle, une pastille, une carte, une icône décorative.
- Le verre ailleurs que sur les trois surfaces prévues.
- Répéter la même demande de rendez-vous deux fois sur le même écran.
- Une bulle ou un assistant WhatsApp flottant, un chatbot.

## Questions ouvertes
- Portrait et photographies du cabinet : à fournir par le client.
- Parcours de Maître Fejjar (année d'inscription, diplômes) pour la page Cabinet.
- Adresse en arabe : à confirmer. (Nom arabe confirmé par le propriétaire le 14/12/2026 : « عبد القادر فجار », sans « ال ».)
