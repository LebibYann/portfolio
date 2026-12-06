# Portfolio de Yann Lebib

Site personnel de développeur, en français et en anglais : expérience, projets avec mon rôle exact, compétences, contact. Trois projets ont une petite simulation interactive dans leur fiche.

Site statique Astro, démos en îlots Preact, déployé sur Cloudflare Pages.

## Lancer en local

Node 24 ou plus récent (version fixée dans `.node-version`).

```sh
npm install
npm run dev          # http://localhost:4321
npm run build        # site statique dans dist/
npm run typecheck    # vérifie les types
npm run budget       # budget de performance, à partir du build
npm run lighthouse   # Lighthouse mobile sur le build (Chrome requis)
```

## Structure

```
src/
  data/          contenu du site, en fichiers typés (fr et en côte à côte)
    site.ts        nom, rôle, liens, chemin du CV
    experience.ts  postes et formation
    projects.ts    projets, mon rôle, liens, images
    skills.ts      compétences par groupe
    about.ts       texte « À propos » et ses sources
    measures.ts    page « Mesures et écoconception » et seuils du budget
  i18n/          textes d’interface et formatage des dates
  components/    sections de l’accueil et page des mesures (.astro, sans JavaScript)
  demos/         simulations interactives (Preact), une par dossier
    geneweb/       proxy de repli : une requête suit le nouveau front ou l’ancien moteur
    infra/         runners GitHub Actions qui suivent la file des jobs
    area/          applet dont les formulaires sont générés depuis la définition des actions
  lib/           génération de /profile.md et /llms.txt
  pages/         routes : /, /en/, /mesures/, /en/measures/, 404, profile.md, llms.txt, robots.txt
  assets/        images des projets, optimisées au build (AVIF et WebP)
public/          fichiers servis tels quels : police, favicon, images de partage, _redirects
scripts/         budget de performance, serveur de test, mesures du site en ligne, images de partage
.github/         CI et mesure du site en ligne
```

## Choix techniques

- **Astro en sortie statique.** Le contenu ne change qu’au déploiement : chaque page est du HTML produit une fois, servi par un CDN. Pas de serveur d’application.
- **Preact pour les démos, chargées à la demande.** Les simulations sont dans un bloc replié : leur code ne se charge que lorsqu’on l’ouvre (10 à 11 Ko compressés pour la première, 2 à 3 Ko pour les suivantes). Preact offre la même API que React pour une fraction du poids. Au chargement, la page n’exécute que de petits scripts intégrés au HTML (environ 2 Ko compressés).
- **CSS natif avec variables**, limité à chaque composant par Astro, et CSS Modules dans les démos. Pas de framework CSS : le site a peu de styles, et ils restent lisibles.
- **Contenu dans des fichiers TypeScript.** Le compilateur vérifie que chaque texte existe dans les deux langues. Les mêmes données produisent les pages, `/profile.md` et `/llms.txt`.
- **Une seule police web** (Alegreya, titres), réduite aux caractères latins et à une graisse. Le texte courant utilise la police du système.
- **Accessibilité.** HTML sémantique, navigation au clavier, contrastes AA, `prefers-reduced-motion` respecté (fondus gardés, déplacements supprimés). Sans JavaScript, tout le contenu reste lisible.
- **Pas de lien cassé.** Les boutons « Démo » et « Vidéo » et le lien vers le CV n’apparaissent que si l’URL ou le fichier existent.

## Budget de performance

La CI (`.github/workflows/ci.yml`) refuse une modification qui dépasse l’un de ces seuils :

| Indicateur | Seuil |
|---|---|
| Poids transféré pour l’accueil, compressé (images différées exclues) | 60 Ko |
| Requêtes au chargement | 4 |
| JavaScript chargé au départ, compressé | 5 Ko |
| Largest Contentful Paint, Lighthouse mobile | 2,5 s |
| Cumulative Layout Shift | 0,1 |
| Scores Lighthouse | 90 en performance, 95 ailleurs |

`scripts/check-budget.mjs` lit le build, Lighthouse CI (`lighthouserc.json`) mesure le reste sur le site servi compressé. Pour que le refus soit effectif, rendre le check « CI » obligatoire sur `main` (Settings › Branches).

Après chaque déploiement en production, `.github/workflows/measure-live.yml` mesure le site en ligne et enregistre les valeurs dans `src/data/measured.json`. Le tableau des mesures n’apparaît sur la page « Mesures et écoconception » qu’à partir de ce moment.

## Mettre à jour le contenu

Tout le texte est dans `src/data/` (et les libellés d’interface dans `src/i18n/ui.ts`), en français et en anglais côte à côte.

- **Un projet :** modifier son entrée dans `src/data/projects.ts`. `role` ne contient que ce que j’ai fait ; ce qu’ont fait les coéquipiers va dans `note`.
- **Un lien de démo ou une vidéo :** renseigner `demoUrl` ou `videoUrl` ; le bouton apparaît au build suivant.
- **Des images :** les déposer dans `src/assets/projects/` et les ajouter à `images` du projet, avec un texte alternatif dans les deux langues. Pour TrioSigno, des captures portrait s’affichent dans un cadre de téléphone.
- **Le CV :** déposer `public/cv-yann-lebib.pdf`. Le bouton apparaît, ainsi que le lien dans `/profile.md` et `/llms.txt`.
- **Les liens courts** (`/cv`, `/github`, `/geneweb`…) : `public/_redirects`. Quand une démo est en ligne, changer la cible ici : le lien imprimé sur le CV reste le même.
- **Les images de partage** (`public/og-fr.png`, `public/og-en.png`) : modèles dans `scripts/og/`, à ouvrir dans Chrome à 1200 × 630 pour une capture.

## Déployer sur Cloudflare Pages

1. Pousser le dépôt sur GitHub.
2. Dans Cloudflare : Workers & Pages › Create › Pages › Connect to Git, puis choisir le dépôt.
3. Réglages du build :
   - Framework preset : Astro
   - Build command : `npm run build`
   - Build output directory : `dist`
   - Variable d’environnement `SITE_URL` : l’adresse publique du site, par exemple `https://yannlebib.pages.dev` en attendant le domaine. Sans elle, le build s’arrête : les URL canoniques, le sitemap et `/profile.md` pointeraient vers localhost.
4. Domaine personnalisé : Custom domains › Set up a domain, puis mettre `SITE_URL` à jour avec le domaine et relancer un déploiement.
5. Dans GitHub, ajouter la variable de dépôt `SITE_URL` (Settings › Secrets and variables › Actions › Variables) pour la mesure du site en ligne.

`public/_redirects` est lu directement par Cloudflare Pages. Statistiques, si besoin : Cloudflare Web Analytics, sans cookie.
