import type { PageId, ServerId } from './model.ts';

/**
 * Texts of the demo. Plain strings with {placeholders}: an Astro island
 * receives its props serialized, so they cannot be functions.
 */
export interface GenewebLabels {
  readonly title: string;
  readonly simulation: string;
  /** What GeneWeb is and why it is replaced page by page: for a reader who has never heard of it. */
  readonly context: readonly string[];
  readonly howToTitle: string;
  readonly steps: readonly string[];
  readonly hint: string;
  readonly pagesLegend: string;
  readonly pages: Record<PageId, string>;
  readonly badgeRewritten: string;
  readonly badgeLegacy: string;
  readonly servers: Record<ServerId, string>;
  readonly serverDetails: Record<ServerId, string>;
  readonly traceTitle: string;
  readonly traceEmpty: string;
  readonly hops: {
    readonly request: string;
    readonly tryNew: string;
    readonly newOk: string;
    readonly newMissing: string;
    readonly fallback: string;
    readonly legacyOk: string;
    readonly respond: string;
  };
  readonly resultNew: string;
  readonly resultLegacy: string;
  readonly migrate: string;
  readonly migrateLabel: string;
  readonly progress: string;
  readonly allMigrated: string;
  readonly reset: string;
  readonly note: string;
}

export const GENEWEB_LABELS_FR: GenewebLabels = {
  title: 'Remplacer GeneWeb sans l’éteindre',
  simulation: 'Simulation',
  context: [
    'Un proxy de repli reçoit chaque requête. Il demande d’abord la page au nouveau front ; si elle n’y existe pas encore, il se replie sur l’ancien moteur. Le visiteur ne voit pas la différence. C’est le principe du « figuier étrangleur » : le neuf pousse autour de l’ancien jusqu’à pouvoir le remplacer.',
  ],
  howToTitle: 'Comment lire la démo',
  steps: [
    'Choisissez une page de l’administration de GeneWeb.',
    'Suivez la requête sur le schéma, puis dans le trajet détaillé.',
    'Migrez une page encore servie par OCaml : la requête change de chemin.',
  ],
  hint: 'Pour commencer, essayez « Fusionner des bases » : elle n’est pas encore réécrite.',
  pagesLegend: 'Pages de l’administration',
  pages: {
    home: 'Accueil de l’administration',
    list: 'Liste des bases',
    merge: 'Fusionner des bases',
    save: 'Sauvegarder une base',
    rename: 'Renommer une base',
  },
  badgeRewritten: 'réécrite',
  badgeLegacy: 'OCaml',
  servers: { browser: 'Navigateur', proxy: 'Proxy de repli', svelte: 'Nouveau front', ocaml: 'Ancien moteur' },
  serverDetails: {
    browser: 'le visiteur',
    proxy: 'aiguille chaque requête',
    svelte: 'SvelteKit · pages réécrites',
    ocaml: 'OCaml · le GeneWeb d’origine',
  },
  traceTitle: 'Trajet de la requête',
  traceEmpty: 'Choisissez une page dans la liste pour lancer une requête.',
  hops: {
    request: 'Le navigateur demande la page {path}.',
    tryNew: 'Le proxy la demande d’abord au nouveau front.',
    newOk: 'Elle est réécrite : le nouveau front la renvoie (OK).',
    newMissing: 'Elle n’est pas encore réécrite : le nouveau front répond « introuvable ».',
    fallback: 'Le proxy se replie sur l’ancien moteur OCaml.',
    legacyOk: 'L’ancien moteur renvoie la page (OK).',
    respond: 'Le proxy transmet la page au navigateur.',
  },
  resultNew: '« {page} » est servie par le nouveau front.',
  resultLegacy: '« {page} » est servie par l’ancien moteur, via le proxy.',
  migrate: 'Migrer cette page',
  migrateLabel: 'Migrer « {page} » vers le nouveau front',
  progress: '{count} pages réécrites sur {total}',
  allMigrated: 'Toutes les pages passent par le nouveau front : l’ancien moteur pourrait être éteint.',
  reset: 'Revenir à l’état réel du projet',
  note: 'Simulation : aucune requête réelle n’est envoyée. Dans le projet, la migration en est à ses débuts : seuls l’accueil de l’administration et la liste des bases sont réécrits. Le proxy de repli a été écrit par un coéquipier.',
};

export const GENEWEB_LABELS_EN: GenewebLabels = {
  title: 'Replacing GeneWeb without switching it off',
  simulation: 'Simulation',
  context: [
    'A fallback proxy receives every request. It first asks the new front end for the page; if the page does not exist there yet, it falls back to the old engine. Visitors see no difference. This is the “strangler fig” pattern: the new system grows around the old one until it can replace it.',
  ],
  howToTitle: 'How to read the demo',
  steps: [
    'Pick a page from the GeneWeb administration.',
    'Follow the request on the diagram, then in the detailed route.',
    'Migrate a page still served by OCaml: the request takes a different route.',
  ],
  hint: 'To start, try “Merge databases”: it is not rewritten yet.',
  pagesLegend: 'Administration pages',
  pages: {
    home: 'Administration home',
    list: 'Database list',
    merge: 'Merge databases',
    save: 'Save a database',
    rename: 'Rename a database',
  },
  badgeRewritten: 'rewritten',
  badgeLegacy: 'OCaml',
  servers: { browser: 'Browser', proxy: 'Fallback proxy', svelte: 'New front end', ocaml: 'Old engine' },
  serverDetails: {
    browser: 'the visitor',
    proxy: 'routes every request',
    svelte: 'SvelteKit · rewritten pages',
    ocaml: 'OCaml · the original GeneWeb',
  },
  traceTitle: 'Route of the request',
  traceEmpty: 'Pick a page from the list to send a request.',
  hops: {
    request: 'The browser asks for the page {path}.',
    tryNew: 'The proxy first asks the new front end.',
    newOk: 'It has been rewritten: the new front end returns it (OK).',
    newMissing: 'It is not rewritten yet: the new front end answers “not found”.',
    fallback: 'The proxy falls back to the old OCaml engine.',
    legacyOk: 'The old engine returns the page (OK).',
    respond: 'The proxy passes the page on to the browser.',
  },
  resultNew: '“{page}” is served by the new front end.',
  resultLegacy: '“{page}” is served by the old engine, through the proxy.',
  migrate: 'Migrate this page',
  migrateLabel: 'Migrate “{page}” to the new front end',
  progress: '{count} of {total} pages rewritten',
  allMigrated: 'Every page goes through the new front end: the old engine could be switched off.',
  reset: 'Back to the real state of the project',
  note: 'Simulation: no real request is sent. In the project, the migration is at an early stage: only the administration home and the database list are rewritten. The fallback proxy was written by a teammate.',
};


export { format } from '../shared/format.ts';
