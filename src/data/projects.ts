import type { ImageMetadata } from 'astro';
import type { Localized } from '../i18n/lang.ts';
import genewebAdmin from '../assets/projects/geneweb-backoffice_home.png';
import genewebDatabases from '../assets/projects/geneweb-database_list.png';
import genewebTree from '../assets/projects/geneweb-legacy_tree.png';
import infraArchitecture from '../assets/projects/infra-architecture.png';

export interface ProjectImage {
  readonly src: ImageMetadata;
  readonly alt: Localized;
}

export interface ProjectLink {
  readonly href: string;
  readonly label: Localized;
}

export interface Project {
  readonly id: 'triosigno' | 'geneweb' | 'infra' | 'area';
  readonly title: Localized;
  /** One or two sentences: what the project does. */
  readonly summary: Localized;
  readonly frame: Localized;
  readonly team?: Localized;
  readonly period: Localized;
  /** What I did, and only that. */
  readonly role: Localized<readonly string[]>;
  /** What teammates did, or the honest status of the project. */
  readonly note?: Localized;
  /** A choice that saves resources, only when the brief states it. */
  readonly sober?: Localized;
  readonly stack: readonly string[];
  readonly codeUrl: string;
  readonly otherLinks?: readonly ProjectLink[];
  /** Buttons only appear when these are filled in: no broken links. */
  readonly demoUrl?: string;
  readonly videoUrl?: string;
  readonly apkUrl?: string;
  readonly images?: readonly ProjectImage[];
}

/** In the order of the brief. */
export const projects: readonly Project[] = [
  {
    id: 'triosigno',
    title: { fr: 'TrioSigno', en: 'TrioSigno' },
    summary: {
      fr: 'Application d’apprentissage de la langue des signes française, avec reconnaissance des signes en temps réel par la caméra, sur web et mobile.',
      en: 'An app for learning French Sign Language, with real-time sign recognition through the camera, on web and mobile.',
    },
    frame: { fr: 'Projet de fin d’études Epitech (EIP), en équipe', en: 'Epitech final-year project (EIP), team project' },
    period: { fr: '2024 – 2025', en: '2024 – 2025' },
    role: {
      fr: [
        'Développeur principal de l’application mobile.',
        'Parcours d’authentification (connexion, inscription, gestion des jetons), changement de mot de passe et suppression de compte.',
        'Écrans de leçons, d’exercices et de dictionnaire, connectés à l’API par des modules de service typés.',
        'Reconnaissance des signes par la caméra dans les exercices et le dictionnaire.',
        'Composants UI réutilisables, configuration ESLint et lint en CI.',
      ],
      en: [
        'Lead developer of the mobile app.',
        'Authentication flow (sign-in, sign-up, token management), password change and account deletion.',
        'Lesson, exercise and dictionary screens, connected to the API through typed service modules.',
        'Sign recognition through the camera in the exercises and the dictionary.',
        'Reusable UI components, ESLint configuration and lint in CI.',
      ],
    },
    note: {
      fr: 'Le modèle de reconnaissance (Python, PyTorch) a été fait par un autre membre de l’équipe.',
      en: 'The recognition model (Python, PyTorch) was built by another team member.',
    },
    stack: ['React Native', 'Expo', 'TypeScript', 'NativeWind'],
    codeUrl: 'https://github.com/LebibYann/TrioSignoMobile',
    // [À FOURNIR] captures de l'application (portrait) : les ajouter dans `images`, elles s'affichent dans un cadre de téléphone.
    // [À FOURNIR] courte vidéo : renseigner `videoUrl`, le bouton « Vidéo » apparaît.
    otherLinks: [{ href: 'https://github.com/EIP-TEK89', label: { fr: 'Autres parties du projet', en: 'Other parts of the project' } }],
  },
  {
    id: 'geneweb',
    title: { fr: 'Modernisation de GeneWeb', en: 'Modernising GeneWeb' },
    summary: {
      fr: 'GeneWeb est une application de généalogie écrite en OCaml depuis les années 1990. Le projet commence à la remplacer par un back end FastAPI et des front ends SvelteKit, sans éteindre l’ancien moteur : un proxy de repli sert les pages réécrites et renvoie toutes les autres vers le GeneWeb d’origine.',
      en: 'GeneWeb is a genealogy application written in OCaml since the 1990s. The project starts replacing it with a FastAPI back end and SvelteKit front ends, without switching off the old engine: a fallback proxy serves the rewritten pages and sends all the others to the original GeneWeb.',
    },
    frame: { fr: 'Projet Epitech', en: 'Epitech project' },
    team: { fr: 'quatre personnes', en: 'four people' },
    period: { fr: 'septembre 2025 – février 2026', en: 'September 2025 – February 2026' },
    role: {
      fr: [
        'Socle du back end FastAPI : structure, configuration, SQLAlchemy async et Alembic, image Docker, linting et typage, CI.',
        'Contrat d’API : premières routes, schémas Pydantic, couche service, tests et documentation Swagger.',
        'Suite de tests pytest qui exécute les binaires OCaml d’origine, et premiers workflows CI.',
        'Squelettes SvelteKit : TypeScript, Tailwind, lint d’accessibilité, Lighthouse CI.',
      ],
      en: [
        'Foundation of the FastAPI back end: structure, configuration, async SQLAlchemy and Alembic, Docker image, linting and typing, CI.',
        'API contract: first routes, Pydantic schemas, service layer, tests and Swagger documentation.',
        'A pytest suite that runs the original OCaml binaries, and the first CI workflows.',
        'SvelteKit skeletons: TypeScript, Tailwind, accessibility lint, Lighthouse CI.',
      ],
    },
    note: {
      fr: 'Le proxy de repli, l’authentification et les pages du backoffice ont été faits par des coéquipiers. Migration à ses débuts : projet d’école livré tel quel.',
      en: 'The fallback proxy, authentication and back-office pages were built by teammates. The migration is at an early stage: a school project delivered as is.',
    },
    sober: {
      fr: 'L’existant reste en service et il est remplacé page par page, au lieu d’être jeté et réécrit d’un bloc.',
      en: 'The existing system stays in service and is replaced page by page, instead of being thrown away and rewritten in one go.',
    },
    stack: ['Python', 'FastAPI', 'SvelteKit', 'TypeScript', 'PostgreSQL', 'Docker', 'OCaml'],
    codeUrl: 'https://github.com/LebibYann/Legacy',
    images: [
      { src: genewebAdmin, alt: { fr: 'Accueil de l’administration de GeneWeb', en: 'GeneWeb administration home page' } },
      { src: genewebDatabases, alt: { fr: 'Liste des bases généalogiques', en: 'List of genealogy databases' } },
      { src: genewebTree, alt: { fr: 'Accueil d’une base généalogique, avec la recherche', en: 'Home page of a genealogy database, with search' } },
    ],
  },
  {
    id: 'infra',
    title: { fr: 'InfraAsCode', en: 'InfraAsCode' },
    summary: {
      fr: 'Plateforme Google Cloud décrite en Terraform et Helm : cluster GKE privé, base Cloud SQL privée, runners GitHub Actions auto-hébergés qui suivent la file des jobs, et une API NestJS de tâches comme application déployée.',
      en: 'A Google Cloud platform described in Terraform and Helm: private GKE cluster, private Cloud SQL database, self-hosted GitHub Actions runners that follow the job queue, and a NestJS task API as the deployed application.',
    },
    frame: { fr: 'Projet Epitech', en: 'Epitech project' },
    team: { fr: 'quatre personnes', en: 'four people' },
    period: { fr: 'septembre – novembre 2025', en: 'September – November 2025' },
    role: {
      fr: [
        'Réseau : sous-réseaux, pare-feu, Cloud Router et Cloud NAT.',
        'Cluster GKE et pools de nœuds autoscalés.',
        'Réorganisation de Terraform en modules et environnements.',
        'Runners : Actions Runner Controller, pool dédié, chart Helm.',
        'Workflows plan / apply / destroy par environnement.',
        'Permissions en code : stacks IAM Google Cloud et GitHub.',
        'API NestJS et sa configuration Docker.',
        'Diagramme d’architecture.',
      ],
      en: [
        'Network: subnets, firewall, Cloud Router and Cloud NAT.',
        'GKE cluster and autoscaled node pools.',
        'Reorganised Terraform into modules and environments.',
        'Runners: Actions Runner Controller, dedicated pool, Helm chart.',
        'plan / apply / destroy workflows per environment.',
        'Permissions as code: Google Cloud and GitHub IAM stacks.',
        'The NestJS API and its Docker setup.',
        'The architecture diagram.',
      ],
    },
    note: {
      fr: 'L’authentification OIDC entre GitHub Actions et Google Cloud a été faite par un coéquipier.',
      en: 'OIDC authentication between GitHub Actions and Google Cloud was built by a teammate.',
    },
    sober: {
      fr: 'Des pools de nœuds autoscalés et des runners qui suivent la file des jobs. Pas de démo en ligne : un cluster GKE coûte cher à laisser tourner ; le diagramme et la simulation en tiennent lieu.',
      en: 'Autoscaled node pools and runners that follow the job queue. No live demo: a GKE cluster is expensive to leave running, so the diagram and the simulation stand in for it.',
    },
    stack: ['Terraform', 'Google Cloud (GKE, Cloud SQL)', 'Kubernetes', 'Helm', 'GitHub Actions', 'NestJS'],
    codeUrl: 'https://github.com/LebibYann/InfraAsCode',
    images: [
      {
        src: infraArchitecture,
        alt: {
          fr: 'Diagramme d’architecture : GitHub Actions s’authentifie auprès de Google Cloud ; dans le réseau privé, un cluster GKE avec trois pools de nœuds (runners, application, supervision) et une base Cloud SQL PostgreSQL privée.',
          en: 'Architecture diagram: GitHub Actions authenticates with Google Cloud; inside the private network, a GKE cluster with three node pools (runners, application, monitoring) and a private Cloud SQL PostgreSQL database.',
        },
      },
    ],
  },
  {
    id: 'area',
    title: { fr: 'AREA', en: 'AREA' },
    summary: {
      fr: 'Plateforme d’automatisation entre services en ligne, dans l’esprit d’IFTTT ou Zapier. Quand une action se produit sur un service, une réaction s’exécute sur un autre. Sept services intégrés (GitHub, Discord, Google, Spotify, Twitter, Météo, Minuteur), un client web et un client mobile Flutter.',
      en: 'An automation platform between online services, in the spirit of IFTTT or Zapier. When an action happens on one service, a reaction runs on another. Seven integrated services (GitHub, Discord, Google, Spotify, Twitter, Weather, Timer), a web client and a Flutter mobile client.',
    },
    frame: { fr: 'Projet Epitech', en: 'Epitech project' },
    team: { fr: 'quatre personnes', en: 'four people' },
    period: { fr: 'novembre 2023 – janvier 2024', en: 'November 2023 – January 2024' },
    role: {
      fr: [
        'L’essentiel du client web.',
        'Gestion générique des retours OAuth2 partagée par tous les services, et flux OAuth2 de Spotify.',
        'Pages liste des services, détail d’un service et création d’applet, avec des paramètres générés à partir de la définition de chaque action.',
        'Pages de connexion, d’inscription et de réglages, interface et styles.',
        'Configuration ESLint et documentation du front.',
      ],
      en: [
        'Most of the web client.',
        'Generic OAuth2 callback handling shared by all services, and the Spotify OAuth2 flow.',
        'Service list, service detail and applet creation pages, with parameters generated from each action’s definition.',
        'Sign-in, sign-up and settings pages, interface and styles.',
        'ESLint configuration and front-end documentation.',
      ],
    },
    stack: ['React', 'TypeScript', 'Vite', 'NestJS', 'Flutter', 'MySQL', 'Docker'],
    codeUrl: 'https://github.com/LebibYann/Area',
  },
];

/** "Other repositories": one discreet line under the projects. */
export const otherRepos: readonly { name: string; href: string; what: Localized }[] = [
  {
    name: 'Arcade',
    href: 'https://github.com/LebibYann/Arcade',
    what: { fr: 'plateforme d’arcade modulaire en C++', en: 'modular arcade platform in C++' },
  },
  {
    name: 'Zappy',
    href: 'https://github.com/LebibYann/Zappy',
    what: { fr: 'jeu en réseau, j’ai fait le client IA', en: 'networked game, I built the AI client' },
  },
  {
    name: 'deep-ml',
    href: 'https://github.com/LebibYann/deep-ml',
    what: { fr: 'exercices de machine learning écrits à la main en Python', en: 'machine learning exercises written by hand in Python' },
  },
];
