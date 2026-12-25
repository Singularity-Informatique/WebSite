# Singularity — Site vitrine

Site statique présentant les services informatiques de Singularity.
Aucun backend, aucune base de données, aucune clé API.

## Stack

- React 19 · TypeScript · Vite 7 · Tailwind CSS 4
- Routage par URL propres (`BrowserRouter`) ; au build, une copie de
  `index.html` est générée dans chaque route et dans `404.html` pour GitHub Pages
- Polices auto-hébergées : IBM Plex Mono et Inter (Fontsource)

## Démarrage

Prérequis : Node.js 24 ou plus récent.

```bash
npm install
npm run dev        # http://localhost:5173
npm run typecheck
npm run build      # → dist/
npm run preview
```

## Structure

```
public/                        images, vidéos, favicon, robots.txt, sitemap.xml
src/
  components/                  composants partagés
  pages/                       pages du site
  data/                        services, ressources, dimensions d'images
  config.ts                    coordonnées et informations de contact
  index.css                    thème (@theme), styles et animations
.github/workflows/deploy.yml   publication GitHub Pages
```

## Déploiement

1. **Settings → Pages → Source : GitHub Actions**
2. Pousser sur `main`

Le workflow vérifie les types, construit le site et calcule seul le chemin de
base (`/nom-du-depot/`, ou `/` pour un dépôt `utilisateur.github.io`).

## Informations à compléter

Ces informations ne peuvent pas être inventées. Tant qu'elles manquent, les
pages légales affichent un badge « À compléter » ou une mention explicite.

- `SITE.ownerName` (`src/config.ts`) : nom et prénom de l'entrepreneur
  individuel, éditeur du site et directeur de la publication.
- `SITE.address` (`src/config.ts`) : adresse professionnelle complète
  (mentions légales et politique de confidentialité).
- `src/pages/Cgps.tsx`, section 16 : médiateur de la consommation retenu
  (dénomination, adresse, modalités de saisine) — obligatoire pour les
  professionnels vendant à des consommateurs.
- Statut TVA de l'activité (franchise en base, art. 293 B du CGI, ou
  assujettissement) : à reporter sur les forfaits et dans les CGPS.
- Frais de déplacement : montant, unité (€/km ou forfait) et rayon
  d'application, à ajouter dans `INTERVENTION_CONDITIONS` et les CGPS.
- `SITE.siret` : renseigné avec le SIRET public de l'établissement ; à
  vérifier avant publication.

## SEO

- URL de production : `https://singularity-informatique.fr/` (domaine racine,
  base `/`). Si le domaine change, mettre à jour `index.html`
  (canonical, `og:url`, `og:image`, JSON-LD), `public/robots.txt` et
  `public/sitemap.xml`.
- Le routage utilise des URL propres (`BrowserRouter`). Le plugin Vite
  `spaRoutes` de `vite.config.ts` génère au build un `index.html` dans chaque
  dossier de route (services lus depuis `src/data/services.ts`, pages fixes) et
  un `404.html` de repli.
- `index.html` porte les balises par défaut (description, canonical, Open
  Graph, Twitter Card, JSON-LD `ProfessionalService`).
  `src/hooks/usePageMeta.ts` met à jour à chaque navigation le titre, la
  description, l'URL canonique, `og:url`, `og:title`, `og:description` et les
  équivalents Twitter. Les visiteurs venant d'un ancien lien `#/…` sont
  redirigés vers l'URL propre dans `src/main.tsx`.
- Les images et vidéos sont référencées en chemins relatifs (`images/…`) et
  résolues par une balise `<base>` posée dans `src/main.tsx` : conserver des
  chemins sans `/` initial pour ces fichiers.
- Les robots d'indexation et les réseaux sociaux ne lisent pas le JavaScript :
  les aperçus de partage par page (titre, image) nécessiteraient un prérendu
  statique ou un rendu serveur. Les pages sont actuellement toutes servies
  avec les balises par défaut de `index.html` dans le HTML initial.
- Lors de l'ajout d'une route ou d'un service, compléter `STATIC_ROUTES` dans
  `vite.config.ts` si nécessaire (services automatiques) et `public/sitemap.xml`.

## Crédits

Icônes [Lucide](https://lucide.dev) (ISC). Polices IBM Plex Mono et Inter (OFL),
auto-hébergées via [Fontsource](https://fontsource.org).
