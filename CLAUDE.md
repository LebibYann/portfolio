# Portfolio de Yann Lebib

Site statique Astro, démos interactives en îlots Preact (pas React), déployé sur Cloudflare Workers (fichiers statiques, `wrangler.jsonc`). Français par défaut, anglais en second. Contenu dans des fichiers de données typés ; `/profile.md` et `/llms.txt` sont générés au build.

## Règles absolues

- N'invente rien : aucun chiffre, résultat, client, témoignage, fonctionnalité ou rôle absent du brief. Une info manque : `[À COMPLÉTER]`, listée à la fin.
- Rôles honnêtes : le modèle ML de TrioSigno, le proxy, l'auth et le backoffice de GeneWeb, l'OIDC d'InfraAsCode ont été faits par des coéquipiers.
- Aucun lien cassé : un bouton « Démo » ou « Vidéo » n'existe que si l'URL est renseignée.
- Git : commit et push uniquement sur demande, sans `Co-Authored-By`, sans mention de Claude ni lien de session.
- Interdit : écran d'intro, faux chargement, navigation gadget, barres de compétences en pourcentage, curseur custom, son, 3D lourde, formulaire de contact (mailto seulement), logos de marques (badges texte).

## Direction

- Thème clair, rien qui puisse ramer. Pas de gadget lié au scroll (barre de progression décorative, éléments sticky qui bougent).
- Avant de proposer un design : le critiquer du point de vue d'un recruteur (10 secondes), d'un dev senior et d'un visiteur lambda.
- Écologie : seulement des leviers réels et sourcés (durée de vie des appareils, infra dimensionnée au besoin, choix de l'outil, IA comprise) et des référentiels reconnus (RGESN, SCI ISO/IEC 21031, W3C WSG). Jamais de « carbone de la page » calculé à partir du poids : méthode contestée.
- Pas de section « éco » sur l'accueil : une ligne dans le pied de page mène à la page « Mesures et écoconception ».
- Budget de performance vérifié dans la CI, une modification qui le dépasse est refusée : accueil ≤ 60 Ko compressés (hors images différées), ≤ 4 requêtes, JS initial ≤ 5 Ko, LCP ≤ 2,5 s et CLS ≤ 0,1 (Lighthouse mobile), Lighthouse ≥ 90 en performance et ≥ 95 ailleurs. Le tableau des mesures est régénéré à chaque déploiement depuis le site en ligne. Ne rien afficher de ce budget tant que la vérification ne tourne pas.

## Animation

Skills du projet : `frontend-design` (Anthropic), `choreograph`, `review-animations`, `animation-performance` (Emil Kowalski, MIT). Passer `review-animations` sur toute animation avant de la montrer.

- Chaque animation doit expliquer quelque chose (état, trajet, cause et effet). Sinon, la supprimer.
- Un seul moment orchestré au chargement ; ensuite, du mouvement seulement en réponse à une action.
- Uniquement `transform` et `opacity` (exceptions : `clip-path`, tracé SVG `stroke-dashoffset` en une fois). Jamais `transition: all`.
- Interface : moins de 300 ms, courbe `cubic-bezier(0.23, 1, 0.32, 1)` en sortie, jamais `ease-in`.
- `prefers-reduced-motion` : garder les fondus, supprimer les déplacements. Survol animé seulement sous `@media (hover: hover) and (pointer: fine)`.
- Vérifier au moins à 60 images/s avec le processeur bridé ×4, ordinateur et mobile (Playwright).

## Commandes

- `npm run typecheck` : vérifie les types.
- `npm run budget` puis `npm run lighthouse` : budget de performance sur le build (le même que la CI).
