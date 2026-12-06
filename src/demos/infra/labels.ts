import type { LogEvent } from './model.ts';

/** Texts of the demo. Plain strings with {placeholders}: island props are serialized. */
export interface InfraLabels {
  readonly title: string;
  readonly simulation: string;
  readonly context: string;
  readonly launch: string;
  readonly done: string;
  readonly queueFull: string;
  readonly queue: string;
  readonly queueEmpty: string;
  readonly runners: string;
  readonly freeSlot: string;
  readonly runnerPending: string;
  readonly runnerRegistering: string;
  readonly runnerRunning: string;
  readonly job: string;
  readonly pool: string;
  readonly nodeNone: string;
  readonly nodeStarting: string;
  readonly nodeReady: string;
  readonly nodeIdle: string;
  readonly logTitle: string;
  readonly logEmpty: string;
  readonly events: Readonly<Record<LogEvent['kind'], string>>;
  readonly note: string;
}

export const INFRA_LABELS_FR: InfraLabels = {
  title: 'Des runners qui suivent la file',
  simulation: 'Simulation',
  context:
    'Les jobs GitHub Actions s’exécutent sur des runners éphémères dans le cluster. Le contrôleur crée un runner par job en attente, deux au plus en dev, et le pool de nœuds ne grandit que lorsqu’un runner a besoin de place. Sans job, tout redescend à zéro.',
  launch: 'Lancer un job',
  done: 'Jobs terminés : {count}',
  queueFull: 'File pleine pour la démo : attendez qu’un job se termine.',
  queue: 'File d’attente GitHub',
  queueEmpty: 'Vide',
  runners: 'Runners ({count} sur {max})',
  freeSlot: 'Place libre',
  runnerPending: 'attend un nœud',
  runnerRegistering: 's’enregistre',
  runnerRunning: 'exécute le job',
  job: 'Job {job}',
  pool: 'Pool de nœuds des runners',
  nodeNone: 'Aucun nœud : rien ne tourne',
  nodeStarting: 'Nœud en cours d’ajout',
  nodeReady: 'Nœud actif',
  nodeIdle: 'Nœud inutile, bientôt retiré',
  logTitle: 'Journal',
  logEmpty: 'Lancez un job, puis plusieurs à la suite pour voir la limite de deux runners.',
  events: {
    queued: 'Le job {job} entre dans la file.',
    runner: 'Le contrôleur crée un runner éphémère pour le job {job}.',
    full: 'Deux runners tournent déjà : le job {job} attend une place.',
    addNode: 'Le pool n’a pas de nœud : l’autoscaler en ajoute un.',
    reuseNode: 'Le nœud encore présent reprend du service.',
    nodeReady: 'Le nœud est prêt.',
    start: 'Le runner s’enregistre et exécute le job {job}.',
    end: 'Job {job} terminé : son runner disparaît.',
    nodeIdle: 'Plus aucun runner : le nœud ne sert plus.',
    removeNode: 'Le nœud inutile est retiré : retour à zéro.',
  },
  note: 'Temps accéléré, aucun appel réseau. Séquence et limites tirées du README et des valeurs du chart github-runners.',
};

export const INFRA_LABELS_EN: InfraLabels = {
  title: 'Runners that follow the queue',
  simulation: 'Simulation',
  context:
    'GitHub Actions jobs run on ephemeral runners inside the cluster. The controller creates one runner per queued job, two at most in dev, and the node pool only grows when a runner needs room. With no jobs, everything scales back to zero.',
  launch: 'Launch a job',
  done: 'Jobs done: {count}',
  queueFull: 'Queue full for the demo: wait for a job to finish.',
  queue: 'GitHub queue',
  queueEmpty: 'Empty',
  runners: 'Runners ({count} of {max})',
  freeSlot: 'Free slot',
  runnerPending: 'waiting for a node',
  runnerRegistering: 'registering',
  runnerRunning: 'running the job',
  job: 'Job {job}',
  pool: 'Runner node pool',
  nodeNone: 'No node: nothing running',
  nodeStarting: 'Node being added',
  nodeReady: 'Node active',
  nodeIdle: 'Idle node, removed soon',
  logTitle: 'Log',
  logEmpty: 'Launch a job, then several in a row to see the two-runner limit.',
  events: {
    queued: 'Job {job} enters the queue.',
    runner: 'The controller creates an ephemeral runner for job {job}.',
    full: 'Two runners are already busy: job {job} waits for a slot.',
    addNode: 'The pool has no node: the autoscaler adds one.',
    reuseNode: 'The node still there is put back to work.',
    nodeReady: 'The node is ready.',
    start: 'The runner registers and runs job {job}.',
    end: 'Job {job} done: its runner goes away.',
    nodeIdle: 'No runner left: the node is no longer needed.',
    removeNode: 'The idle node is removed: back to zero.',
  },
  note: 'Accelerated time, no network calls. Sequence and limits taken from the README and the github-runners chart values.',
};
