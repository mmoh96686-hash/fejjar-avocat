# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Trois publics, confirmés par le propriétaire (9 décembre 2026), sans hiérarchie mesurée entre eux :

- **Particuliers** confrontés à un problème juridique personnel : famille et divorce, travail, pénal, immobilier, civil.
- **Entreprises, dirigeants et commerçants** : recouvrement, droit commercial et des affaires, contrats.
- **Personnes recommandées** qui connaissent déjà le nom de Maître Fejjar (bouche-à-oreille) et viennent vérifier le sérieux du cabinet et retrouver ses coordonnées.

Leur tâche commune : comprendre qui est l'avocat, où il exerce, quelles matières il traite, puis le contacter.

## Product Purpose

Site du cabinet de Maître Abdelkader Fejjar, avocat au Barreau de Casablanca, exerçant à titre individuel. Le site présente l'avocat, ses domaines d'intervention et sa méthode, publie de l'information juridique générale, et donne les moyens de contacter le cabinet.

Réussite : un visiteur perçoit en quelques secondes le sérieux, la discrétion et la compétence du cabinet, trouve la matière qui le concerne et contacte le cabinet par le moyen qui lui convient.

## Positioning

Ce que le site affirme déjà et que le propriétaire confirme : rigueur, discrétion, écoute, accompagnement personnalisé, confidentialité ; un avocat unique qui suit lui-même chaque dossier. Les dossiers sont traités en arabe devant les juridictions marocaines ; les échanges préalables peuvent avoir lieu en français.

Aucune revendication comparative ou chiffrée n'est confirmée.

## Operating Context

- Cabinet : 40, Rue Abou Rakrak, 2ème étage, N°6, Benjdia, Casablanca. Du lundi au vendredi, 9h00–17h00.
- Contact : téléphone 05 22 44 73 51, e-mail fejjar.abdelkader@gmail.com, WhatsApp +212 6 61 29 65 02, formulaire de contact (Resend).
- Langues du site, par ordre de priorité décidé par le propriétaire : **français** (principale), **anglais** (à ajouter ; aucun contenu anglais n'existe encore), **arabe** (version complète existante, en RTL, sous `/ar`).

## Capabilities and Constraints

- Stack existante : Next.js 16 (App Router), Tailwind CSS v4, next-intl, contenus dans `messages/*.json` et `content/blog*/`. Hébergement Vercel, domaine avocat-fejjar.com.
- Pages : accueil, cabinet, domaines (7 matières + « autres »), FAQ, blog (3 articles), contact, mentions légales, politique de confidentialité.
- **Action principale** de la page d'accueil : contacter le cabinet (téléphone, e-mail, adresse). Le formulaire et WhatsApp restent sur la page Contact.
- **WhatsApp** : un lien direct vers le numéro du cabinet. Plus d'assistant de discussion scripté ni de bulle flottante.
- **Cadre déontologique** : la loi 66-23 (BO n° 7536 du 20 août 2026), art. 45 (texte officiel à vérifier), interdit la publicité et le démarchage. Elle limite le site au parcours, aux études, à la carrière, aux centres d'intérêt juridiques et aux travaux de l'avocat. Le propriétaire confirme disposer de l'autorisation. Toute fonction ou formulation promotionnelle nouvelle doit être signalée.
- Données personnelles : loi 09-08 / CNDP. Ne pas collecter plus que nécessaire.

## Brand Commitments

- Identité **noir, blanc et or**, à affiner, jamais à remplacer.
- Logo : médaillon « FA » noir et or. Le propriétaire autorise une **version simplifiée pour le web** qui garde les initiales FA et le noir et or.
- Ton : institutionnel, sobre, précis. Pas de langage marketing, d'urgence ou de superlatifs.
- Refus explicite de l'apparence « site généré par IA » ou gabarit.
- Polices à ne pas utiliser par défaut : Inter, Geist, Space Grotesk.

## Evidence on Hand

- Logo : `public/images/logo.png` (512 px, PNG, dégradé or métallique). Image de partage : `public/images/og-cover.jpg`.
- **À fournir par le propriétaire** : portrait professionnel de Maître Fejjar et photographies du cabinet. Elles ne sont pas encore dans le dépôt.
- **Non disponible** : faits biographiques (année d'inscription, formation, parcours), témoignages, chiffres, distinctions. Rien de cela ne doit être inventé.
- Les chiffres actuels de la page d'accueil (« 100 % », « 24h », « 1 interlocuteur ») sont des placeholders non confirmés.
- Les 3 articles du blog sont à faire relire par Maître Fejjar (exactitude juridique signalée dans l'audit).

## Product Principles

1. Informer, ne pas démarcher : chaque élément doit avoir une raison informative.
2. Prouver par la précision, jamais par l'affirmation : des faits vérifiables plutôt que des adjectifs.
3. Discrétion visible : la retenue de la forme exprime la confidentialité du métier.
4. Trois langues, une seule identité : français, anglais et arabe (RTL) sont conçus ensemble, pas traduits après coup.

## Accessibility & Inclusion

Cible WCAG 2.2 AA : contrastes (or compris), cibles tactiles ≥ 24 px, navigation clavier, `prefers-reduced-motion`. Lecture confortable en français et en arabe.
