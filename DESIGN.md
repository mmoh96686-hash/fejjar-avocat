---
name: Cabinet Maître Abdelkader Fejjar
description: Solennel — le papier à en-tête d'une étude d'avocat, en noir, ivoire et or.
colors:
  noir: "#0c0c0c"
  panneau: "#151515"
  ivoire: "#f4f2ed"
  or: "#c2a165"
  or-clair: "#d3b77e"
  or-sombre: "#7a5e28"
  doux: "#b8b3a8"
  gris: "#57534b"
  trait-noir: "#3a3833"
  trait-ivoire: "#cbc6bb"
typography:
  display:
    fontFamily: "Libre Caslon Display, Libre Caslon Text, Georgia, serif"
    fontSize: "clamp(3.25rem, min(7.4vw, 10.5vh), 5.75rem)"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "Libre Caslon Display, Libre Caslon Text, Georgia, serif"
    fontSize: "clamp(2.25rem, 4.2vw, 4rem)"
    fontWeight: 400
    lineHeight: 1.05
    letterSpacing: "-0.005em"
  title:
    fontFamily: "Libre Caslon Display, Libre Caslon Text, Georgia, serif"
    fontSize: "clamp(1.375rem, 2vw, 1.75rem)"
    fontWeight: 400
    lineHeight: 1.3
  body:
    fontFamily: "Libre Caslon Text, Georgia, serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.7
  label:
    fontFamily: "Libre Caslon Text, Georgia, serif"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: "0.16em"
  figure:
    fontFamily: "Libre Caslon Text, Georgia, serif"
    fontWeight: 400
    fontFeature: "\"tnum\", \"lnum\""
  display-ar:
    fontFamily: "Amiri, Noto Naskh Arabic, serif"
    fontWeight: 700
    lineHeight: 1.35
    letterSpacing: "0em"
  body-ar:
    fontFamily: "Noto Naskh Arabic, Amiri, serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.9
  label-ar:
    fontFamily: "Noto Naskh Arabic, Amiri, serif"
    fontSize: "0.9375rem"
    fontWeight: 600
    letterSpacing: "0em"
rounded:
  none: "0"
spacing:
  gouttiere-mobile: "1.25rem"
  gouttiere-sm: "2rem"
  gouttiere-lg: "3rem"
  gouttiere-xl: "4.5rem"
  section: "6rem"
  section-lg: "8rem"
  conteneur: "90rem"
  entete: "4.5rem"
  entete-lg: "5rem"
components:
  button-primary:
    backgroundColor: "{colors.or}"
    textColor: "{colors.noir}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0.75rem 1.75rem"
    height: "3.5rem"
  button-primary-hover:
    backgroundColor: "{colors.or-clair}"
    textColor: "{colors.noir}"
  link-trait:
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0 0 0.125rem"
    height: "2.75rem"
  fiche-portrait:
    backgroundColor: "{colors.panneau}"
    textColor: "{colors.ivoire}"
    rounded: "{rounded.none}"
    padding: "1.75rem"
---

# Design System: Cabinet Maître Abdelkader Fejjar

## Overview

**Creative North Star: "Le papier à en-tête de l'étude"**

Le site se présente comme le papier à en-tête d'une étude d'avocat : le nom en grand caractère classique sur fond noir, le titre en français et en arabe, et rien qui ne soit nécessaire. Le prestige vient de l'échelle, du noir et de la retenue, jamais d'un décor ni d'un thème. Le noir domine (en-tête, premier écran, méthode, pied de page) ; l'ivoire porte les sections de lecture ; l'or est une signature rare.

La densité est celle d'une page imprimée : une grille de douze colonnes, des titres à gauche et le texte à droite, des listes tenues entre filets d'un pixel, des intitulés en capitales espacées. Aucun arrondi, aucune ombre, aucune carte, aucun dégradé, aucun ornement. La hiérarchie vient de la taille du caractère et des filets ; les teintes secondaires sont des couleurs opaques, jamais une transparence.

Rejets confirmés par le propriétaire : l'apparence de site généré ou de gabarit, l'ornement et le concept décoratif (la « Façade Art déco » a été refusée le 9 décembre 2026), les grilles de cartes, les ombres, les dégradés et effets métalliques, les icônes décoratives, les éléments flottants (bulle WhatsApp comprise), les animations de décor, les polices Inter, Geist et Space Grotesk.

**Key Characteristics:**
- Trois teintes d'identité, non négociables : noir, ivoire, or.
- Le nom du cabinet en Libre Caslon Display, très grand, une fois par page.
- L'or ne sert qu'à quatre usages : l'action principale, l'état actif, le court filet sous le nom, le téléphone de l'en-tête.
- Filets d'un pixel seulement ; angles vifs ; aucune profondeur simulée.
- Une seule animation : l'apparition du nom à l'ouverture, en fondu, sans déplacement.
- Français et arabe (RTL) conçus ensemble : chaque classe typographique a sa variante arabe.

## Colors

Une palette d'étude : un noir profond, un ivoire de papier vergé, un or mat, et des gris opaques accordés à chaque fond.

### Primary
- **Or mat** (#c2a165) : aplat du bouton « Appeler le cabinet » (texte noir dessus, 7,99:1), filet sous l'état actif de la navigation et des langues, court filet sous le nom, téléphone de l'en-tête. Texte sur noir à 7,99:1. Couleur de la sélection de texte.
- **Or clair** (#d3b77e) : survol du bouton or uniquement (texte noir dessus, 10,10:1).
- **Or sombre** (#7a5e28) : la seule nuance d'or lisible sur ivoire (5,43:1). Sert au contour de focus et au curseur de saisie sur ivoire ; jamais à décorer.

### Neutral
- **Noir d'encre** (#0c0c0c) : fond dominant (en-tête, premier écran, méthode, pied de page) et texte sur ivoire.
- **Panneau** (#151515) : fond de l'emplacement du portrait, posé sur le noir ; seul second plan du système.
- **Ivoire** (#f4f2ed) : fond des sections de lecture et texte sur noir (17,48:1).
- **Doux** (#b8b3a8) : texte secondaire sur noir (9,36:1) et sur panneau (8,74:1) ; cadre du monogramme.
- **Gris** (#57534b) : texte secondaire sur ivoire (6,84:1).
- **Trait noir** (#3a3833) : filets sur noir.
- **Trait ivoire** (#cbc6bb) : filets sur ivoire.

### Named Rules
**La règle des quatre ors.** L'or ne paraît qu'à quatre endroits : le bouton de l'action principale, l'état actif (filet sous la page ou la langue courante, entrée active du menu mobile), le court filet sous le nom, le téléphone de l'en-tête. Ni le monogramme, ni les chiffres, ni les intitulés, ni les titres, ni les fonds de section.

**La règle des teintes opaques.** Aucun gris par transparence (`/55`, `opacity`, `color-mix` avec `transparent`). Un texte secondaire prend `doux` sur noir ou `gris` sur ivoire.

**La règle de la nuance par fond.** Or sur noir, or sombre sur ivoire, or en aplat sous un texte noir. L'or moyen n'est jamais une couleur de texte sur ivoire.

## Typography

**Display Font:** Libre Caslon Display (repli Libre Caslon Text, Georgia)
**Body Font:** Libre Caslon Text 400/700 (repli Georgia)
**Arabe :** Amiri 400/700 pour les titres, Noto Naskh Arabic 400/600 pour le texte (Fontsource, sous-ensemble arabe)

**Character:** un Caslon de titrage aux contrastes fins pour le nom et les titres, son cousin de labeur pour la lecture ; en arabe, un naskh classique qui tient le même registre. Une seule famille, deux corps.

### Hierarchy
- **Display** (400, clamp(3,25rem ; 7,4vw / 10,5vh ; 5,75rem), interligne 1) : le nom « Maître / Abdelkader Fejjar », une fois, au premier écran.
- **Headline** (400, clamp(2,25rem ; 4,2vw ; 4rem), interligne 1,05) : titre de chaque section, colonne de gauche.
- **Title** (400, clamp(1,375rem ; 2vw ; 1,75rem), interligne 1,3) : titres d'articles. Les titres d'éléments de liste (principes, étapes, questions) sont en Caslon Display de 1,3125 à 1,5rem.
- **Body** (400, 1,0625rem, interligne 1,7) : texte courant, mesure 34 à 40em. Les textes de présentation montent à 1,25–1,375rem.
- **Label** (400, 0,8125rem, espacement 0,16em, capitales) : navigation, boutons, intitulés de listes de définitions, nom du cabinet dans l'en-tête.
- **Chiffres** (tabulaires et alignés) : téléphone, horaires, numéros d'étape, dates.

### Named Rules
**La règle de l'arabe sans capitales.** L'arabe n'a ni capitales ni espacement des lettres. Sous `html[lang="ar"]` : le texte passe à 1,125rem / 1,9 ; les capitales deviennent du Noto Naskh 600 à 0,9375rem sans espacement ; les titres passent en Amiri 700, espacement 0, interligne 1,35 (nom), 1,4 (section) ou 1,6 (courant).

**La règle des chiffres alignés.** Téléphone, horaires, étapes et dates portent toujours les chiffres tabulaires et alignés ; numéros et téléphones sont isolés en `bdi dir="ltr"`.

**La règle des chiffres au corps du texte.** Un numéro d'étape se compose dans le titre de l'étape, au même corps, en `doux` ; jamais en grand chiffre décoratif.

## Layout

Conteneur de 90rem centré, gouttières de 1,25rem (mobile), 2rem (≥ 640 px), 3rem (≥ 1024 px) et 4,5rem (≥ 1280 px). Grille de douze colonnes à partir de 1024 px : titre de section sur 5 colonnes à gauche, contenu sur 6 colonnes à partir de la septième. Sections de 6rem de haut et de bas, 8rem à partir de 1024 px.

En-tête collant de 4,5rem (5rem à partir de 1024 px) ; l'ancre de défilement en tient compte. Le nom du cabinet figure dans l'en-tête sur une ligne entre 640 et 1023 px, sur deux lignes à partir de 1280 px, et disparaît entre 1024 et 1279 px pour laisser la place à la navigation, aux langues et au téléphone.

Le premier écran occupe la hauteur de la fenêtre moins l'en-tête à partir de 1024 px : le bloc du nom sur 7 colonnes, l'emplacement du portrait sur 4 colonnes (de la neuvième à la douzième) à la hauteur du bloc du nom, puis, au bas de l'écran, un bandeau des domaines sur une seule ligne de libellés courts. Les espacements verticaux du premier écran suivent la hauteur de fenêtre (`clamp` en `vh`).

La page ne défile jamais horizontalement ; l'arabe inverse la grille par propriétés logiques (`ps`, `pe`, `border-s`, `text-end`).

## Elevation & Depth

Le système est plat. Aucune ombre, aucun flou d'arrière-plan, aucun dégradé. La profondeur ne vient que de l'alternance des fonds noir et ivoire et d'un seul second plan, le panneau (#151515) cerné d'un filet `trait-noir`, réservé à l'emplacement du portrait.

### Named Rules
**La règle de la page imprimée.** Rien ne flotte : pas d'ombre, pas de bouton ni de bulle fixés au-dessus du contenu. Seul l'en-tête reste collé en haut.

## Shapes

Angles vifs partout (rayon 0). Les filets font un pixel, toujours : `trait-noir` sur noir, `trait-ivoire` sur ivoire, `noir` pour ouvrir une liste majeure sur ivoire. Le seul cadre fermé est celui du monogramme (filet `doux` d'un pixel) et celui de l'emplacement du portrait. Les seuls tracés vectoriels sont fonctionnels, au trait de 1 à 1,25 px : flèche d'article, flèche de lien externe, téléphone de l'en-tête mobile, plus et moins de l'accordéon, deux traits du menu.

## Components

### Buttons
Rares et graves : un seul bouton plein par contexte.
- **Shape :** angles vifs (0), hauteur minimale 3,5rem.
- **Primary (bouton or) :** aplat or, texte noir en capitales espacées, marges 0,75rem × 1,75rem. Réservé à « Appeler le cabinet » ; peut porter le numéro en chiffres tabulaires.
- **Hover / Focus :** l'aplat passe en or clair (0,25 s) ; focus en contour de 2 px, décalé de 3 px, or sur noir et or sombre sur ivoire.
- **Lien-trait (secondaire) :** capitales espacées soulignées d'un filet d'un pixel de la couleur du texte, qui passe à 2 px au survol ; cible de 2,75rem. « Écrire au cabinet », « Tous les articles », etc.

### Emplacement du portrait
Destiné au portrait en noir et blanc. Tant que la photographie n'est pas fournie, il porte la fiche du cabinet : intitulé en capitales `doux`, puis adresse et étage, horaires, e-mail et langues, séparés de filets `trait-noir`, sur fond panneau. Aucun texte d'attente. Il s'étire à la hauteur du bloc du nom.

### Listes entre filets
Remplacent les cartes. Principes, étapes de la méthode, questions et articles se tiennent en lignes ou colonnes séparées par un filet supérieur d'un pixel ; chaque ligne d'article est un lien entier (date, domaine en capitales `gris`, titre souligné au survol, flèche).

### Accordéon des questions
Questions en Caslon Display de 1,3125rem entre filets `trait-ivoire`, signe plus/moins dessiné en deux traits, réponse en `gris` ; la première question est ouverte. Ouverture par `grid-template-rows` en 0,3 s.

### Navigation
- **En-tête :** bande noire collante, filet `trait-noir` en bas ; monogramme FA, nom en capitales, navigation en capitales, langues, téléphone en or.
- **États :** repos sans filet ; survol, filet ivoire sous le libellé ; page courante, filet or (`aria-current`).
- **Langues :** FR en capitales espacées, عربي en Amiri ; la langue courante soulignée d'or. Ordre prévu : français, anglais, arabe.
- **Mobile (< 1024 px) :** téléphone en or (pictogramme) et bouton à deux traits ; menu déroulant en Caslon Display de 1,625rem entre filets, entrée active en or, langues et téléphone en pied de menu.

### Monogramme
Initiales FA en Libre Caslon Display ivoire, dans un carré de 2,5rem cerné d'un filet `doux` d'un pixel. Sans or. Provisoire.

### Pied de page
Noir. Titre de section et phrase `doux` à gauche ; à droite, le téléphone en Caslon Display de grande taille (ivoire), le bouton or et le lien-trait « Écrire au cabinet », puis adresse (avec « Itinéraire » en lien simple), horaires et e-mail en liste de définitions. Dessous, monogramme et nom, domaines, plan du site, mentions légales.

### Lien WhatsApp
Un lien direct en lien-trait avec une flèche de lien externe, ivoire sur noir ou noir sur ivoire. Il vit sur la page Contact ; jamais de bulle flottante ni d'assistant scripté.

## Do's and Don'ts

### Do:
- **Do** n'employer que les tokens opaques noir, panneau, ivoire, or, or-clair, or-sombre, doux, gris, trait-noir et trait-ivoire dans tout nouveau composant.
- **Do** réserver l'or aux quatre usages : bouton « Appeler le cabinet », état actif, filet sous le nom, téléphone de l'en-tête.
- **Do** tenir les listes entre filets d'un pixel, chaque cible faisant au moins 2,75rem.
- **Do** donner à chaque classe typographique sa variante `html[lang="ar"]` et isoler téléphones et numéros en `bdi dir="ltr"`.
- **Do** limiter le mouvement à l'apparition du nom (fondu de 0,9 s, sans déplacement) et aux transitions d'état courtes ; tout est neutralisé par `prefers-reduced-motion`.
- **Do** viser WCAG 2.2 AA : cibles d'au moins 44 px pour les liens principaux, focus visible adapté au fond.
- **Do** n'afficher que des faits vérifiés, à visée informative (loi 66-23, art. 45) ; une place vide vaut mieux qu'un chiffre inventé ; ne collecter aucune donnée au-delà du nécessaire (loi 09-08).

### Don't:
- **Don't** utiliser l'or comme couleur de texte sur ivoire, ni sur le monogramme, les chiffres ou les intitulés.
- **Don't** créer de gris par transparence (`text-noir/55`, `opacity`, `color-mix` avec `transparent`).
- **Don't** employer de carte, d'ombre, de dégradé, d'arrondi, d'icône décorative ni d'ornement.
- **Don't** placer un sur-titre au-dessus d'un titre de section, ni une phrase d'accroche qui répète le titre.
- **Don't** employer Inter, Geist ou Space Grotesk, ni une police système pour les titres.
- **Don't** ajouter d'animation de décor, d'entrée au défilement ou de boucle.
- **Don't** reprendre l'Art déco refusé : frise, porte, pilastres, cadran, stuc, ferronnerie, laiton.
- **Don't** faire flotter un bouton WhatsApp ou un assistant scripté au-dessus du contenu.

## Questions ouvertes

Points en attente, à ne pas traiter comme des règles :
- Portrait noir et blanc et photographies du cabinet : non fournis ; l'emplacement porte la fiche du cabinet en attendant.
- Monogramme FA : provisoire, à valider par le propriétaire.
- Textes de présentation du cabinet (`about.p1`, `whyUs`) : reformulation sobre proposée, en attente de validation.
- Pages cabinet, domaines, blog, FAQ, contact et pages légales : encore sur les anciens corps et les alias `anthracite`, `dore`, `dore-fonce`, `blanc-casse`, `gris-clair` (et `.hairline-solid`) ; à migrer, puis supprimer ces alias.
- Version anglaise : non construite.
- Provenance des images : cette refonte n'a produit aucune image matricielle (tout est CSS et SVG). `public/images/logo.png`, `public/images/og-cover.jpg` et les icônes de l'application lui sont antérieurs et ne relèvent pas de ce système.
